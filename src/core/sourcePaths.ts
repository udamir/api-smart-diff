import type { JsonPath } from "json-crawl"
import type { Merger } from "allof-merge"

import type { CompareContext, CompareSession, CompareSide, Diff, NodeContext, RefTarget } from "../types"
import { hasOwnKey, isRefNode } from "../own"
import { deepEqual } from "./mapping"

/**
 * Source paths (`options.sourcePaths`): where the value of each side of a diff is written in the input documents, as a
 * URI reference (`#/paths/~1pets/get`, `schemas/pet.yaml#/Pet/type`). Computed lazily, for the nodes that produce a
 * diff only, from the chain of node contexts: every node has a location (`Frame`) derived from its parent's by the
 * key of the node on that side, so the diffs of a changed subtree share the steps above them. A location follows the
 * normalizations of the compared values back to what is written (a renamed keyword, a value wrapped into a list, a
 * container or a default the normalization created, keywords lifted into combinator branches), the targets of `$ref`s
 * (also in other documents) and, below an allOf merged by allof-merge, the source map of the merge. A value that is
 * not written on a side (an added or removed value, a default the normalization fills in) has the location of its
 * nearest written ancestor on that side.
 */

/**
 * An allOf merge of a node: the value passed to it (asd's normalized copy of the node) and its output. The merge runs
 * without a source map; when a location below it is needed, the passed value is merged again by a merger that records
 * one (`mapped`), whose output is the same value.
 */
interface MergeRecord extends NodeEntry {
  // returns the merger that records a source map, for the same document, rules and options
  mapMerger: MapMerger
  rules: unknown
  passed: unknown
  mapped: { merger: Merger; output: unknown } | undefined
  // the merge output (before a contradiction becomes `false`)
  output: unknown
  // the document the merge resolves references against (the merger's source)
  document: unknown
  // the node whose value was merged, and its location before the merge (set when the node is located)
  node: NodeContext
  base: Frame | undefined
  // the locations of paths in the passed value, walked from `base` (a trie memo: lookups share their prefixes)
  walks: Walk | undefined
}

interface Walk {
  frame: Frame
  value: unknown
  next: Map<string | number, Walk> | undefined
}

/**
 * The location of a node on one side: in a document (`document`, `path`) or, below an allOf merge, in the merge output
 * (`record`, `path` relative to the output). `value` is what is there: the written value, or the value of the output.
 */
interface Frame {
  document: unknown
  record: MergeRecord | undefined
  // the path (of a root frame, or once computed: see `pathOf`), else the frame is `key` below `up` (or, virtual, at the
  // location of `up`)
  path: JsonPath | undefined
  key: string | number | undefined
  // the formatted pointer of the path, once computed
  pointer: string | undefined
  value: unknown
  up: Frame | undefined
  // false: the node's value is not written on this side; the frame is its nearest written ancestor
  written: boolean
  // the frame stands for a container the normalization created around written values (the location of `up`)
  virtual: boolean
}

/** What the engine records of a node context while comparing: the `$ref` target it is the root of, its merge. */
interface NodeEntry {
  state: SourcePathState
  anchor: Frame | undefined
  record: MergeRecord | undefined
}

// what is known of a node context is kept on the node itself under symbols (a WeakMap lookup per located node costs
// more than the location step): its location, once computed (node contexts belong to one comparison), and its entry
// (which names its session's state, so a node seen by another comparison is not misread)
const FRAME = Symbol("sourcePaths.frame")
const ENTRY = Symbol("sourcePaths.entry")

type Holder = NodeContext & { [FRAME]?: Frame; [ENTRY]?: NodeEntry }

const getEntry = (state: SourcePathState, node: NodeContext): NodeEntry | undefined => {
  const entry = (node as Holder)[ENTRY]
  return entry && entry.state === state ? entry : undefined
}

const entryOf = (state: SourcePathState, node: NodeContext): NodeEntry => {
  let entry = getEntry(state, node)
  if (!entry) {
    entry = { state, anchor: undefined, record: undefined }
    ;(node as Holder)[ENTRY] = entry
  }
  return entry
}

export interface SourcePathState {
  // values passed to a merge -> their record (a location in such a value is rebased through the node it was made of)
  copies: WeakMap<object, MergeRecord>
  // per side: document -> its name (`""` for the root document, the `externalSources` key otherwise)
  names: Record<CompareSide, Map<unknown, string> | undefined>
  // the root documents
  roots: Record<CompareSide, unknown>
  // encoded pointer segments
  segments: Map<string, string>
  // merge output values -> the written locations of the value (key "") or of its primitive children (by key)
  merged: WeakMap<object, Map<string | number, Place[] | undefined>>
  // diffs whose paths are not computed yet -> their context
  pending: WeakMap<Diff, CompareContext>
}

// documents an engine compares in place of an input (a copy with values filled in) -> the input document
const shadows = new WeakMap<object, unknown>()

/** Registers a copy of an input document that an engine compares instead of the input (for source paths). */
export const registerShadowDocument = (shadow: unknown, input: unknown): void => {
  if (shadow !== input && isContainer(shadow)) {
    shadows.set(shadow, input)
  }
}

// the input document of a compared document, and the value at a path in it
const inputOf = (document: unknown): unknown =>
  isContainer(document) && shadows.has(document) ? shadows.get(document) : document

export const createSourcePathState = (): SourcePathState => ({
  copies: new WeakMap(),
  names: { before: undefined, after: undefined },
  roots: { before: undefined, after: undefined },
  segments: new Map(),
  merged: new WeakMap(),
  pending: new WeakMap(),
})

// the most indirections followed for one step (`$ref` chains, copies of copies)
const MAX_HOPS = 32
// the ancestors searched for a value the normalization moved or copied
const SEARCH_DEPTH = 6

const isContainer = (value: unknown): value is Record<string | number, unknown> =>
  typeof value === "object" && value !== null

const ownChild = (value: unknown, key: string | number): boolean =>
  isContainer(value) &&
  (Array.isArray(value)
    ? typeof key === "number" || /^\d+$/.test(key)
      ? Number(key) < value.length
      : false
    : hasOwnKey(value, String(key)))

const childOf = (value: unknown, key: string | number): unknown =>
  isContainer(value) ? (value as Record<string | number, unknown>)[key] : undefined

const frameOf = (
  document: unknown,
  record: MergeRecord | undefined,
  path: JsonPath,
  value: unknown,
  up: Frame | undefined,
): Frame => ({
  document,
  record,
  path,
  key: undefined,
  pointer: undefined,
  value,
  up,
  written: true,
  virtual: false,
})

// the location of `key` below a frame (its path is built only when needed)
const child = (frame: Frame, key: string | number): Frame => {
  const step = Array.isArray(frame.value) ? Number(key) : key
  return {
    document: frame.document,
    record: frame.record,
    path: undefined,
    key: step,
    pointer: undefined,
    value: childOf(frame.value, step),
    up: frame,
    written: true,
    virtual: false,
  }
}

const pathOf = (frame: Frame): JsonPath => {
  if (frame.path) {
    return frame.path
  }
  const keys: (string | number)[] = []
  let f: Frame = frame
  while (!f.path) {
    if (!f.virtual) {
      keys.push(f.key as string | number)
    }
    f = f.up as Frame
  }
  const path = [...f.path]
  for (let i = keys.length - 1; i >= 0; i--) {
    path.push(keys[i])
  }
  frame.path = path
  return path
}

// the last key of a frame's path
const lastKey = (frame: Frame): string | number | undefined =>
  frame.path ? (frame.path.length ? frame.path[frame.path.length - 1] : undefined) : frame.key

// (a virtual frame keeps its location: its path is set, as it is no longer read from `up`)
const notWritten = (frame: Frame): Frame =>
  frame.written ? { ...frame, path: frame.virtual ? pathOf(frame) : frame.path, written: false, virtual: false } : frame

const virtualOf = (frame: Frame): Frame => ({ ...frame, up: frame, virtual: true })

/**
 * Keywords the normalization renames: the compared keyword -> the written keywords it is made of, with whether the
 * written value matches the compared one (`const` read as `enum: [const]`, `example` appended to `examples`, the draft-04
 * boolean `exclusiveMinimum` read as the numeric bound, `nullable` read as `"null"` in a type list, …).
 */
const RENAMES: Record<string, string[]> = {
  enum: ["const"],
  examples: ["example"],
  prefixItems: ["items"],
  items: ["additionalItems"],
  additionalItems: ["items"],
  exclusiveMinimum: ["minimum"],
  exclusiveMaximum: ["maximum"],
  type: ["nullable"],
  dataValue: ["value"],
  nodeType: ["attribute", "wrapped"],
}

// whether the written value of `written` (a keyword `RENAMES` lists for `key`) is the compared value `compared`
const renamedMatch = (key: string, written: string, value: unknown, compared: unknown): boolean => {
  if (written === "nullable") {
    return value === true
  }
  if (written === "attribute" || written === "wrapped") {
    return value === true && compared === (written === "attribute" ? "attribute" : "element")
  }
  if (Array.isArray(compared) && !Array.isArray(value)) {
    // a value wrapped into a list (`const` -> `enum`, `example` -> `examples`)
    return compared.some((item) => deepEqual(item, value))
  }
  return compared === undefined || deepEqual(value, compared) || (key === "items" && isContainer(value))
}

/**
 * Whether a value the normalization built (`copy`) stands for the written `value`: an own key of the copy that the
 * written value has holds the same value (by identity or as an equal primitive), and none holds another one (keys the
 * normalization renamed or added are not in the written value).
 */
const mirrors = (copy: unknown, value: unknown): boolean => {
  if (copy === value) {
    return true
  }
  if (!isContainer(copy) || !isContainer(value) || Array.isArray(copy) || Array.isArray(value)) {
    return false
  }
  let same = 0
  for (const key of Object.keys(copy)) {
    if (!hasOwnKey(value, key)) {
      continue
    }
    const a = copy[key]
    const b = value[key]
    if (a === b || (!isContainer(a) && !isContainer(b) && deepEqual(a, b))) {
      same++
    } else if (!(isContainer(a) && isContainer(b) && Array.isArray(a) === Array.isArray(b))) {
      return false
    }
  }
  return same > 0
}

// a written value of `frame` or of an ancestor that is the compared value itself (a value the normalization moved: a
// path-level parameter attributed to an operation, a target the normalization inlined next to its `$ref`, …)
// per written container: its child and grandchild values (by identity) -> the keys leading to them, built on first use
const movedIndexes = new WeakMap<object, Map<unknown, [string | number, (string | number)?]>>()

const movedIndex = (written: object): Map<unknown, [string | number, (string | number)?]> => {
  let index = movedIndexes.get(written)
  if (index) {
    return index
  }
  index = new Map()
  const list = Array.isArray(written)
  for (const key of list ? written.keys() : Object.keys(written)) {
    const item = (written as Record<string | number, unknown>)[key]
    if (!isContainer(item)) {
      continue
    }
    if (!index.has(item)) {
      index.set(item, [key])
    }
    if (!list) {
      for (const inner of Array.isArray(item) ? item.keys() : Object.keys(item)) {
        const value = (item as Record<string | number, unknown>)[inner]
        if (isContainer(value) && !index.has(value)) {
          index.set(value, [key, inner])
        }
      }
    }
  }
  movedIndexes.set(written, index)
  return index
}

const findMoved = (frame: Frame, value: object): Frame | undefined => {
  let f: Frame | undefined = frame
  for (let depth = 0; f && depth < SEARCH_DEPTH; depth++, f = f.up) {
    const written = f.value
    if (written === value) {
      return f
    }
    if (!isContainer(written)) {
      continue
    }
    const keys = movedIndex(written).get(value)
    if (keys) {
      return keys.length === 1 ? child(f, keys[0]) : child(child(f, keys[0]), keys[1] as string | number)
    }
  }
  return
}

// the nearest frame (this one or an ancestor) whose value `copy` stands for (keywords lifted into an allOf item or a
// combinator branch, the copy of a node the normalization made)
const findMirrored = (frame: Frame, copy: unknown): Frame | undefined => {
  let f: Frame | undefined = frame
  for (let depth = 0; f && depth < SEARCH_DEPTH; depth++, f = f.up) {
    if (!f.virtual && mirrors(copy, f.value)) {
      return f
    }
  }
  return
}

/**
 * The location of the compared value `compared` at `key` below the location `frame` of its parent (the keys are those
 * of the compared parent; `frame.value` is the written counterpart of the compared parent before its normalization).
 */
const step = (
  session: CompareSession,
  side: CompareSide,
  frame: Frame,
  key: string | number,
  compared: unknown,
  hops = 0,
): Frame => {
  if (!frame.written) {
    return frame
  }
  const written = frame.value
  const primitive = !isContainer(compared)

  // the same key is written
  if (!frame.virtual && ownChild(written, key)) {
    const value = childOf(written, Array.isArray(written) ? Number(key) : key)
    if (primitive && compared !== undefined && !deepEqual(value, compared)) {
      if (Array.isArray(written)) {
        // an item of a list the normalization reordered or deduplicated
        const index = written.findIndex((item) => deepEqual(item, compared))
        if (index >= 0) {
          return child(frame, index)
        }
        // an item lifted from the node into its combinator branches (`required` of the node merged into a branch)
        const listKey = lastKey(frame)
        const lifted =
          frame.up && typeof listKey === "string" ? liftedFrom(frame.up, listKey, compared, includes) : undefined
        if (lifted) {
          return child(
            lifted,
            (lifted.value as unknown[]).findIndex((item) => deepEqual(item, compared)),
          )
        }
        return notWritten(frame)
      } else {
        const renamed = renamedStep(frame, String(key), compared)
        if (renamed) {
          return renamed
        }
      }
    }
    return child(frame, key)
  }

  // a written list the normalization wrapped into an object (`{ keys: [...] }`, `{ enum: [...] }`): the compared child
  // at `key` is the written list itself, so `keys/1` maps to the written element (the container counterpart of the
  // scalar rule below)
  if (!frame.virtual && Array.isArray(written) && Array.isArray(compared) && deepEqual(written, compared)) {
    return frame
  }

  // a value wrapped into a list (`const` in `enum`, a type in a type list): the item is the value itself
  if (!isContainer(written) && written !== undefined) {
    if (deepEqual(written, compared)) {
      return frame
    }
    const owner = frame.up
    if (compared === "null" && owner && isContainer(owner.value) && owner.value.nullable === true) {
      return child(owner, "nullable")
    }
    return notWritten(frame)
  }

  // an item appended to a list from another keyword (`example` -> the last of `examples`)
  const listKey = Array.isArray(written) && frame.up ? lastKey(frame) : undefined
  if (typeof listKey === "string") {
    const renamed = renamedStep(frame.up as Frame, listKey, compared)
    if (renamed) {
      return renamed
    }
  }

  // a written value the normalization moved here (a path-level parameter, an inlined target)
  if (!primitive) {
    const moved = findMoved(frame, compared as object)
    if (moved) {
      return moved
    }
  }

  // a renamed keyword
  if (!frame.virtual && typeof key === "string") {
    const renamed = renamedStep(frame, key, compared)
    if (renamed) {
      return renamed
    }
  }

  // a `$ref` the normalization replaced by its target (a reference with a summary / description override, a
  // parameter compared by content): the key is read in the target
  if (!frame.virtual && frame.record === undefined && isRefNode(written) && hops < MAX_HOPS) {
    const target = resolveIn(session, side, frame, written.$ref)
    if (target) {
      const found = step(session, side, targetFrame(target, frame), key, compared, hops + 1)
      if (found.written) {
        return found
      }
    }
  }

  if (!primitive) {
    // keywords lifted into an allOf item or a combinator branch, a copy of a written node
    const mirrored = findMirrored(frame, compared)
    if (mirrored) {
      return mirrored
    }
    // a type list collapsed from combinator branches: the branch of each type
    const branches = !frame.virtual && !Array.isArray(compared) ? combinatorOf(written) : undefined
    if (branches && typeof key === "string") {
      for (let i = 0; i < branches.list.length; i++) {
        if (ownChild(branches.list[i], key)) {
          return child(child(child(frame, branches.key), i), key)
        }
      }
    }
    // a container the normalization created around written values (an allOf of lifted keywords, an empty list)
    return virtualOf(frame)
  }

  // a keyword of a combinator branch the normalization collapsed into the node
  const branches = !frame.virtual ? combinatorOf(written) : undefined
  if (branches && typeof key === "string") {
    for (let i = 0; i < branches.list.length; i++) {
      const branch = branches.list[i]
      if (ownChild(branch, key) && deepEqual(childOf(branch, key), compared)) {
        return child(child(child(frame, branches.key), i), key)
      }
    }
  }
  // a keyword lifted from a node into its combinator branches: written at the node
  if (typeof key === "string") {
    const lifted = liftedFrom(frame, key, compared)
    if (lifted) {
      return lifted
    }
  }
  if (frame.virtual && frame.up && typeof key === "number") {
    // an item of a type list collapsed from branches: the branch that writes the type
    const owner = frame.up
    const ownerBranches = combinatorOf(owner.value)
    if (ownerBranches) {
      for (let i = 0; i < ownerBranches.list.length; i++) {
        const branch = ownerBranches.list[i]
        if (isContainer(branch) && (deepEqual(branch.type, compared) || includes(branch.type, compared))) {
          return child(child(child(owner, ownerBranches.key), i), "type")
        }
      }
    }
  }
  return notWritten(frame)
}

const COMBINATORS = new Set(["allOf", "anyOf", "oneOf"])

// the frame of `key` at the node whose combinator branch `frame` is (or a branch of a branch), when it is written there
// with the compared value
const includes = (value: unknown, compared: unknown): boolean =>
  Array.isArray(value) && value.some((item) => deepEqual(item, compared))

const liftedFrom = (
  frame: Frame,
  key: string,
  compared: unknown,
  match: (value: unknown, compared: unknown) => boolean = deepEqual,
): Frame | undefined => {
  let f = frame
  while (!f.virtual && f.up && f.up.up && typeof lastKey(f) === "number") {
    const list = f.up
    const name = lastKey(list)
    if (typeof name !== "string" || !COMBINATORS.has(name)) {
      return
    }
    const owner = list.up as Frame
    if (ownChild(owner.value, key) && match(childOf(owner.value, key), compared)) {
      return child(owner, key)
    }
    f = owner
  }
  return
}

const combinatorOf = (value: unknown): { key: string; list: unknown[] } | undefined => {
  if (!isContainer(value) || Array.isArray(value)) {
    return
  }
  for (const key of ["anyOf", "oneOf"]) {
    const list = value[key]
    if (Array.isArray(list)) {
      return { key, list }
    }
  }
  return
}

// the written keyword a compared keyword is renamed from (see `RENAMES`)
const renamedStep = (frame: Frame, key: string, compared: unknown): Frame | undefined => {
  const written = frame.value
  const candidates = RENAMES[key]
  if (!candidates || !isContainer(written) || Array.isArray(written)) {
    return
  }
  for (const name of candidates) {
    if (hasOwnKey(written, name) && renamedMatch(key, name, written[name], compared)) {
      return child(frame, name)
    }
  }
  return
}

// a `$ref` written at a location, resolved against the location's document
const resolveIn = (session: CompareSession, side: CompareSide, frame: Frame, ref: string): RefTarget | undefined => {
  const file = documentName(session, side, frame.document)
  if (file === undefined) {
    return
  }
  const root = (session.sourcePaths as SourcePathState).roots[side]
  return session.resolveRef(side, root, file && ref.charAt(0) === "#" ? `${file}${ref}` : ref)
}

// ---- node locations ----

// the chain of node contexts being located (reused: locating does not nest)
const chain: NodeContext[] = []

/** The location of a node on its side (memoized per node context). */
const locate = (session: CompareSession, side: CompareSide, node: NodeContext): Frame => {
  const state = session.sourcePaths as SourcePathState
  const known = (node as Holder)[FRAME]
  if (known) {
    return known
  }
  // the chain above the node, located from the nearest located ancestor down (iteratively: chains can be deep)
  let frame: Frame | undefined
  const start = chain.length
  for (let n: NodeContext | undefined = node; n; n = n.up) {
    const located = (n as Holder)[FRAME]
    if (located) {
      frame = located
      break
    }
    chain.push(n)
  }
  for (let i = chain.length - 1; i >= start; i--) {
    const n = chain[i]
    const entry = (n as Holder)[ENTRY] ? getEntry(state, n) : undefined
    const base =
      entry?.anchor ?? (frame && n.up ? step(session, side, frame, n.key, childOf(n.up.value, n.key)) : rootFrame(n))
    const record = entry?.record
    if (record) {
      record.base = base
      frame = frameOf(undefined, record, [], record.output, base)
    } else {
      frame = base
    }
    ;(n as Holder)[FRAME] = frame
  }
  chain.length = start
  return frame as Frame
}

// the location of a comparison root: its path in the input document
const rootFrame = (n: NodeContext): Frame => {
  const document = inputOf(n.root)
  const value = document !== n.root ? valueAt(document, n.path) : n.source !== undefined ? n.source : n.value
  return frameOf(document, undefined, [...n.path], value, undefined)
}

const targetFrame = (target: RefTarget, up: Frame | undefined): Frame => {
  const document = inputOf(target.document)
  const value = document !== target.document ? valueAt(document, target.path) : target.value
  return frameOf(document, undefined, [...target.path], value, up)
}

/** A written location: a document and a path in it. */
interface Place {
  document: unknown
  // the path, or the frame it is read from
  path: JsonPath | undefined
  frame: Frame | undefined
  value: unknown
  // the location stands for the nearest written ancestor of the value
  ancestor: boolean
  // the formatted location, per side (once computed)
  text: Record<CompareSide, string | undefined> | undefined
}

const placeOfFrame = (frame: Frame): Place => {
  let f = frame
  // a virtual frame stands for the location of the written value it was made around
  while (f.virtual && f.up) {
    f = f.up
  }
  return {
    document: f.document,
    path: undefined,
    frame: f,
    value: f.value,
    ancestor: !frame.written || frame.virtual,
    text: undefined,
  }
}

/**
 * The written locations a frame stands for: itself in a document, or, in a merge output, the locations the merge's
 * source map gives (rebased onto the documents where they are in a value asd passed to the merge).
 */
const placesOf = (session: CompareSession, side: CompareSide, frame: Frame, hops = 0): Place[] => {
  const { record } = frame
  if (!record) {
    return [placeOfFrame(frame)]
  }
  const base = record.base as Frame
  const ancestor = !frame.written || frame.virtual
  let f = frame
  while (f.virtual && f.up && f.up.record === record) {
    f = f.up
  }
  if (f.path?.length === 0) {
    return placesOf(session, side, base, hops + 1)
  }
  const found = mergedPlaces(session, side, record, f, hops)
  if (!found) {
    return placesOf(session, side, base, hops + 1).map((place) => ({ ...place, ancestor: true, text: undefined }))
  }
  return ancestor
    ? found.map((place) => (place.ancestor ? place : { ...place, ancestor: true, text: undefined }))
    : found
}

/**
 * The written locations of the value at `path` in a merge output (undefined when the source map has none). Memoized
 * per output value: merged values the merger shares between outputs (the same `$ref` target merged into several
 * nodes) are located once.
 */
const mergedPlaces = (
  session: CompareSession,
  side: CompareSide,
  record: MergeRecord,
  frame: Frame,
  hops: number,
): Place[] | undefined => {
  const state = session.sourcePaths as SourcePathState
  // the memo key: the container at the frame's path, or its parent and the last key for a primitive (read from the
  // frame, whose value is the value of the output at its path: the path is built on a miss only)
  let owner: unknown
  let memoKey: string | number = ""
  if (isContainer(frame.value)) {
    owner = frame.value
  } else if (!frame.path && !frame.virtual && frame.up) {
    owner = isContainer(frame.up.value) ? frame.up.value : undefined
    memoKey = frame.key as string | number
  } else {
    ;[owner, memoKey] = memoKeyAt(record, pathOf(frame))
  }
  if (checkRemerge) {
    const [atOwner, atKey] = memoKeyAt(record, pathOf(frame))
    if (atOwner !== owner || (owner !== undefined && atKey !== memoKey)) {
      throw new Error("sourcePaths: a frame's value is not the value of the merge output at its path")
    }
  }
  let memo = owner ? state.merged.get(owner as object) : undefined
  if (memo?.has(memoKey)) {
    return memo.get(memoKey)
  }
  const places = computeMergedPlaces(session, side, record, pathOf(frame), hops)
  if (owner) {
    if (!memo) {
      memo = new Map()
      state.merged.set(owner as object, memo)
    }
    memo.set(memoKey, places)
  }
  return places
}

// the memo key of the value at a path of a merge output
const memoKeyAt = (record: MergeRecord, path: JsonPath): [unknown, string | number] => {
  let parent: unknown = record.output
  for (let i = 0; i < path.length - 1 && isContainer(parent); i++) {
    parent = childOf(parent, path[i])
  }
  const last = path[path.length - 1]
  const target = childOf(parent, last)
  return isContainer(target) ? [target, ""] : [isContainer(parent) ? parent : undefined, last]
}

const computeMergedPlaces = (
  session: CompareSession,
  side: CompareSide,
  record: MergeRecord,
  full: JsonPath,
  hops: number,
): Place[] | undefined => {
  let rel = full
  const { merger, output } = mappedMerge(session, record)
  let locations = merger.sourcesOf(output, rel)
  while (!locations.length && rel.length) {
    rel = rel.slice(0, -1)
    locations = rel.length ? merger.sourcesOf(output, rel) : []
  }
  if (!locations.length) {
    return
  }
  const lost = rel.length < full.length
  const out: Place[] = []
  for (const location of locations) {
    const owner = session.sourcePaths?.copies.get(location.document as object)
    if (owner && hops < MAX_HOPS) {
      // a location in a value asd passed to a merge: walked from the node that value was made of
      locate(session, side, owner.node)
      let walk = (owner.walks ??= { frame: owner.base as Frame, value: location.document, next: undefined })
      for (const key of location.path) {
        let next = walk.next?.get(key)
        if (!next) {
          const value = childOf(walk.value, key)
          next = { frame: step(session, side, walk.frame, key, value), value, next: undefined }
          ;(walk.next ??= new Map()).set(key, next)
        }
        walk = next
      }
      for (const place of placesOf(session, side, walk.frame, hops + 1)) {
        out.push(lost ? { ...place, ancestor: true, text: undefined } : place)
      }
    } else if (documentName(session, side, location.document) !== undefined) {
      const document = inputOf(location.document)
      const path = location.path
      out.push({ document, path, frame: undefined, value: valueAt(document, path), ancestor: lost, text: undefined })
    }
  }
  return out.length ? out : undefined
}

const valueAt = (document: unknown, path: JsonPath): unknown => {
  let value = document
  for (const key of path) {
    value = childOf(value, key)
  }
  return value
}

// the name of a document of a side: `""` for the root, the `externalSources` key of an external one
const documentName = (session: CompareSession, side: CompareSide, document: unknown): string | undefined => {
  const state = session.sourcePaths as SourcePathState
  if (document === state.roots[side] || document === inputOf(state.roots[side])) {
    return ""
  }
  let names = state.names[side]
  if (!names) {
    names = new Map()
    const sources = session.options.externalSources?.[side]
    if (sources) {
      for (const key of Object.keys(sources)) {
        if (!names.has(sources[key])) {
          names.set(sources[key], key)
        }
      }
    }
    state.names[side] = names
  }
  return names.get(document)
}

// RFC 6901 §6: a JSON pointer in a URI fragment, its characters outside the fragment set percent-encoded (memoized per
// session: keys repeat)
const SAFE_SEGMENT = /^[A-Za-z0-9\-._!$&'()*+,;=:@]*$/
const encodeSegment = (state: SourcePathState, key: string | number): string => {
  if (typeof key === "number") {
    return String(key)
  }
  if (SAFE_SEGMENT.test(key)) {
    return key
  }
  let encoded = state.segments.get(key)
  if (encoded === undefined) {
    encoded = key
      .replace(/~/g, "~0")
      .replace(/\//g, "~1")
      .replace(/[^A-Za-z0-9\-._~!$&'()*+,;=:@]/gu, (c) => encodeURIComponent(c))
    state.segments.set(key, encoded)
  }
  return encoded
}

const pointerOfPath = (state: SourcePathState, path: JsonPath): string => {
  let pointer = ""
  for (const key of path) {
    pointer += `/${encodeSegment(state, key)}`
  }
  return pointer
}

// the pointer of a frame, built from the nearest frame whose pointer is known (memoized per frame)
const pointerOf = (state: SourcePathState, frame: Frame): string => {
  const chain: Frame[] = []
  let f: Frame = frame
  while (f.pointer === undefined && !f.path && f.up) {
    chain.push(f)
    f = f.up
  }
  if (f.pointer === undefined) {
    f.pointer = pointerOfPath(state, pathOf(f))
  }
  let pointer = f.pointer
  for (let i = chain.length - 1; i >= 0; i--) {
    if (!chain[i].virtual) {
      pointer += `/${encodeSegment(state, chain[i].key as string | number)}`
    }
    chain[i].pointer = pointer
  }
  return pointer
}

const placePath = (place: Place): JsonPath => place.path ?? pathOf(place.frame as Frame)

// (memoized per place and side: the places in merge outputs are shared by the diffs below the same merged value)
const formatPlace = (session: CompareSession, side: CompareSide, place: Place): string => {
  const known = place.text?.[side]
  if (known !== undefined) {
    return known
  }
  const state = session.sourcePaths as SourcePathState
  const name = documentName(session, side, place.document) ?? ""
  const pointer = place.frame ? pointerOf(state, place.frame) : pointerOfPath(state, place.path as JsonPath)
  const text = `${name}#${pointer}`
  ;(place.text ??= { before: undefined, after: undefined })[side] = text
  return text
}

const samePath = (a: JsonPath, b: JsonPath): boolean => {
  if (a.length !== b.length) {
    return false
  }
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) {
      return false
    }
  }
  return true
}

// several locations of one value: the one whose value is the compared value, else the first in merge order
const pick = (places: Place[], compared: unknown): Place => {
  if (places.length > 1 && compared !== undefined) {
    for (const place of places) {
      if (!place.ancestor && deepEqual(place.value, compared)) {
        return place
      }
    }
  }
  return places[0]
}

// the location of a side where the value is not written: the location of the other side's parent when this side has
// it (the place where the value would be), else the first
const pickAbsent = (places: Place[], other: Place | undefined): Place => {
  if (places.length > 1 && other) {
    const parent = placePath(other).slice(0, -1)
    for (const place of places) {
      const path = placePath(place)
      if (samePath(path, parent) && path.length && documentsAlike(place, other)) {
        return place
      }
    }
  }
  return places[0]
}

const documentsAlike = (a: Place, b: Place): boolean => a.document === b.document || isContainer(a.value)

/**
 * Marks a diff for its source paths (with `sourcePaths: true`). They are computed by `finishSourcePaths` for the diffs
 * of the result only: the trial comparisons of combinator branch pairs and the usage diffs left to their declaration
 * emit many diffs that are dropped.
 */
export const deferSourcePaths = (diff: Diff, ctx: CompareContext): void => {
  if (checkRemerge) {
    ;(ctx.session.sourcePaths as SourcePathState).pending.set(diff, ctx)
  }
}

/** A copy of a diff (the diff reported at another path) gets the source paths of the diff. */
export const copySourcePaths = (session: CompareSession, from: Diff, to: Diff): void => {
  const state = checkRemerge ? session.sourcePaths : undefined
  const ctx = state?.pending.get(from)
  if (ctx) {
    ;(state as SourcePathState).pending.set(to, ctx)
  }
}

/** Adds `beforePath` / `afterPath` to the diffs of a result (with `sourcePaths: true`). */
export const finishSourcePaths = (session: CompareSession, diffs: Diff[], contexts: CompareContext[]): void => {
  const { pending } = session.sourcePaths as SourcePathState
  for (let i = 0; i < diffs.length; i++) {
    const diff = diffs[i]
    addSourcePaths(diff, contexts[i])
    if (checkRemerge) {
      const ctx = pending.get(diff)
      if (ctx !== contexts[i]) {
        const expected = { ...diff }
        if (ctx) {
          addSourcePaths(expected, ctx)
        }
        if (!ctx || expected.beforePath !== diff.beforePath || expected.afterPath !== diff.afterPath) {
          throw new Error(`sourcePaths: the result context of a diff gives other paths (${diff.path.join("/")})`)
        }
      }
    }
  }
}

/** Fills in `beforePath` / `afterPath` of a diff. */
const addSourcePaths = (diff: Diff, ctx: CompareContext): void => {
  const { session } = ctx
  const bAbsent = diff.action === "add"
  const aAbsent = diff.action === "remove"
  const bNode = bAbsent ? (ctx.before.up ?? ctx.before) : ctx.before
  const aNode = aAbsent ? (ctx.after.up ?? ctx.after) : ctx.after
  const bPlaces = placesOf(session, "before", locate(session, "before", bNode))
  const aPlaces = placesOf(session, "after", locate(session, "after", aNode))
  const bValue = diff.action === "rename" ? undefined : diff.before
  const aValue = diff.action === "rename" ? undefined : diff.after
  const bPlace = bAbsent ? undefined : pick(bPlaces, bValue)
  const aPlace = aAbsent ? undefined : pick(aPlaces, aValue)
  diff.beforePath = formatPlace(session, "before", bPlace ?? pickAbsent(bPlaces, aPlace))
  diff.afterPath = formatPlace(session, "after", aPlace ?? pickAbsent(aPlaces, bPlace))
}

/** Records the location of the root of a nested comparison of `$ref` targets (with `sourcePaths: true`). */
export const anchorRefTargets = (
  session: CompareSession,
  root: CompareContext,
  before: RefTarget | undefined,
  after: RefTarget | undefined,
): void => {
  const state = session.sourcePaths
  if (!state) {
    return
  }
  if (before) {
    entryOf(state, root.before).anchor = targetFrame(before, undefined)
  }
  if (after) {
    entryOf(state, root.after).anchor = targetFrame(after, undefined)
  }
}

// checks that a merge run again with a source map returns the value of the first merge (tests)
let checkRemerge = false

/** Turns on the check that a merge run again for its source map returns the value of the first merge (for tests). */
export const setSourcePathChecks = (on: boolean): void => {
  checkRemerge = on
}

// the merge of a record run again with a source map (once, on the first location needed below it)
const mappedMerge = (session: CompareSession, record: MergeRecord): { merger: Merger; output: unknown } => {
  if (!record.mapped) {
    const merger = record.mapMerger(session, record.document, record.rules)
    const output = merger.merge(record.passed, { source: record.document })
    if (checkRemerge && !deepEqual(output, record.output)) {
      throw new Error("sourcePaths: the merge run again for its source map returned another value")
    }
    record.mapped = { merger, output }
  }
  return record.mapped
}

/** Returns the merger for a document and merge rules that records a source map. */
export type MapMerger = (session: CompareSession, document: unknown, rules: unknown) => Merger

/**
 * Records an allOf merge of a node's value (with `sourcePaths: true`): `mapMerger` returns a merger for the same
 * document, rules and options that records a source map (called only when a location below the node is needed).
 */
export const recordMerge = (
  session: CompareSession,
  node: NodeContext,
  mapMerger: MapMerger,
  rules: unknown,
  passed: unknown,
  output: unknown,
  document: unknown,
): void => {
  const state = session.sourcePaths
  if (!state) {
    return
  }
  // the record is the node's entry, unless the node has one already (a `$ref` target root)
  const entry = getEntry(state, node)
  const record: MergeRecord = {
    state,
    anchor: undefined,
    record: undefined,
    mapMerger,
    rules,
    passed,
    mapped: undefined,
    output,
    document,
    node,
    base: undefined,
    walks: undefined,
  }
  if (entry) {
    entry.record = record
  } else {
    record.record = record
    ;(node as Holder)[ENTRY] = record
  }
  if (isContainer(passed) && !state.copies.has(passed)) {
    state.copies.set(passed, record)
  }
}
