import type { JsonPath } from "json-crawl"

import type { CompareContext, CompareSession, CompareSide, Diff, NodeContext } from "../types"
import { hasOwnKey, isRefNode } from "../own"
import { isPlainObject } from "../utils"
import { deepEqual } from "./mapping"

/**
 * Source provenance of compared nodes: where in the input documents the value of a node comes from when the compared
 * value was merged from several places (an `allOf` merged by allof-merge, a `$ref` with sibling keywords, keywords
 * lifted into combinator branches). The node's path is replayed through the original documents from the root, reading
 * `$ref`s and `allOf` items the way the merge does; the result names the single location that holds the value, or none
 * when several do (a `required` item contributed by two allOf items). Used for `origin` (ISSUE-427); kept apart from
 * it so a source-path feature can reuse the replay.
 */

/** How the replay reached a location: through no indirection, a `$ref` target, or an inline allOf item. */
export const SourceHop = { none: 0, ref: 1, inline: 2 } as const
export type SourceHop = (typeof SourceHop)[keyof typeof SourceHop]

/** A location in a source document that holds the value of a compared node. */
export interface SourceLocation {
  // the path of the value in `document`
  path: JsonPath
  document: unknown
  // the last indirection on the way to it
  hop: SourceHop
  // the path of the last `$ref` target on the way (`undefined` without one)
  target: JsonPath | undefined
  // the way to it entered allOf items that the compared path does not name (a merged allOf)
  merged: boolean
}

// the most locations followed per path step: a wider fan-out is reported as no single location
const MAX_CANDIDATES = 8
// the most `$ref` / allOf indirections followed for one path step (reference cycles)
const MAX_HOPS = 32

interface Replay {
  locations: SourceLocation[]
  // the paths of the `$ref` targets resolved on the way
  targets: JsonPath[]
}

const samePath = (a: JsonPath, b: JsonPath) => {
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

// one step of the replay of a path, memoized per session, side and document in a trie of path keys: the diffs of a
// changed subtree share the steps above them
interface ReplayStep {
  // the locations after the step (empty: none; `undefined`: more than `MAX_CANDIDATES`)
  locations: SourceLocation[] | undefined
  // the values at those locations
  values: unknown[]
  // the paths of the `$ref` targets resolved in this step
  targets: JsonPath[]
  // the steps below, created on the first one
  children: Map<string | number, ReplayStep> | undefined
}

const NO_TARGETS: JsonPath[] = []

const REPLAY_CACHE_KEY = "source-replay"

const replayRoot = (session: CompareSession, side: CompareSide, root: unknown): ReplayStep => {
  let bySide = session.caches.get(REPLAY_CACHE_KEY) as Record<CompareSide, Map<unknown, ReplayStep>> | undefined
  if (!bySide) {
    bySide = { before: new Map(), after: new Map() }
    session.caches.set(REPLAY_CACHE_KEY, bySide)
  }
  let step = bySide[side].get(root)
  if (!step) {
    const start: SourceLocation = { path: [], document: root, hop: SourceHop.none, target: undefined, merged: false }
    step = { locations: [start], values: [root], targets: NO_TARGETS, children: undefined }
    bySide[side].set(root, step)
  }
  return step
}

// the locations one path step below `from`; `value` (the compared value of the node at the last step) matches an item
// of a merged list by value, which makes the step depend on it (`byValue`)
const replayStep = (
  session: CompareSession,
  side: CompareSide,
  from: ReplayStep,
  key: string | number,
  value: unknown,
): { step: ReplayStep; byValue: boolean } => {
  const next: SourceLocation[] = []
  const values: unknown[] = []
  let targets = NO_TARGETS
  let byValue = false
  // a location reached twice (through two allOf items naming the same reference) counts once
  const push = (location: SourceLocation, child: unknown) => {
    for (let i = 0; i < next.length; i++) {
      if (next[i].document === location.document && samePath(next[i].path, location.path)) {
        return
      }
    }
    next.push(location)
    values.push(child)
  }
  const below = (location: SourceLocation, step: string | number): SourceLocation => ({
    path: [...location.path, step],
    document: location.document,
    hop: location.hop,
    target: location.target,
    merged: location.merged,
  })
  const visit = (location: SourceLocation, node: unknown, hops: number) => {
    if (next.length > MAX_CANDIDATES || hops > MAX_HOPS) {
      return
    }
    if (Array.isArray(node)) {
      const index = typeof key === "number" ? key : Number(key)
      if (location.merged && value !== undefined) {
        // an item of a list merged from several sources is found by its value
        byValue = true
        const found = node.findIndex((item) => deepEqual(item, value))
        if (found >= 0) {
          push(below(location, found), node[found])
        }
      } else if (Number.isInteger(index) && index >= 0 && index < node.length) {
        push(below(location, index), node[index])
      }
      return
    }
    if (!isPlainObject(node)) {
      return
    }
    if (typeof key === "string" && hasOwnKey(node, key)) {
      push(below(location, key), node[key])
    }
    // `allOf` and `$ref` named by the path are read as written only
    if (key === "allOf" || key === "$ref") {
      return
    }
    if (isRefNode(node)) {
      const target = session.resolveRef(side, location.document, node.$ref)
      if (target) {
        if (targets === NO_TARGETS) {
          targets = []
        }
        targets.push(target.path)
        const at: SourceLocation = {
          path: target.path,
          document: target.document,
          hop: SourceHop.ref,
          target: target.path,
          merged: location.merged,
        }
        visit(at, target.value, hops + 1)
      }
    }
    const allOf = (node as Record<string, unknown>).allOf
    if (Array.isArray(allOf)) {
      for (let i = 0; i < allOf.length; i++) {
        const item = allOf[i]
        const at: SourceLocation = {
          path: [...location.path, "allOf", i],
          document: location.document,
          hop: isRefNode(item) ? location.hop : SourceHop.inline,
          target: location.target,
          merged: true,
        }
        visit(at, item, hops + 1)
      }
    }
  }
  const locations = from.locations as SourceLocation[]
  for (let i = 0; i < locations.length; i++) {
    visit(locations[i], from.values[i], 0)
  }
  const step: ReplayStep = {
    locations: next.length > MAX_CANDIDATES ? undefined : next,
    values,
    targets,
    children: undefined,
  }
  return { step, byValue }
}

/**
 * The source locations of the node at `path` of a side's document (`root`): the path replayed step by step through the
 * original values, where a step into an object also reads the targets of its `$ref` and its allOf items (as the merge
 * does). `value` is the compared value of the node: an array item reached through a merged allOf is matched by value,
 * its index in the merged list being no index of any source list. `undefined` when a step has more than
 * `MAX_CANDIDATES` locations.
 */
export const replaySourcePath = (
  session: CompareSession,
  side: CompareSide,
  root: unknown,
  path: JsonPath,
  value?: unknown,
): Replay | undefined => {
  const targets: JsonPath[] = []
  let current = replayRoot(session, side, root)
  for (let i = 0; i < path.length; i++) {
    const key = path[i]
    let next = current.children?.get(key)
    if (!next) {
      const last = i === path.length - 1
      const result = replayStep(session, side, current, key, last ? value : undefined)
      next = result.step
      if (!result.byValue) {
        current.children ??= new Map()
        current.children.set(key, next)
      }
    }
    for (const target of next.targets) {
      targets.push(target)
    }
    if (!next.locations) {
      return
    }
    if (!next.locations.length) {
      return { locations: [], targets }
    }
    current = next
  }
  return { locations: current.locations as SourceLocation[], targets }
}

// a node whose compared value was merged from several places: an allOf (written, or built by the normalization for a
// `$ref` with sibling keywords and for a combinator branch with lifted keywords), or a `$ref` with sibling keywords
const isMergedSource = (source: unknown): boolean => {
  if (!isPlainObject(source)) {
    return false
  }
  if (Array.isArray(source.allOf)) {
    return true
  }
  if (!isRefNode(source)) {
    return false
  }
  for (const key in source) {
    if (key !== "$ref") {
      return true
    }
  }
  return false
}

/** The node or one of its ancestors was compared as a merged value (see `isMergedSource`). */
export const hasMergedAncestor = (node: NodeContext): boolean => {
  for (let n: NodeContext | undefined = node; n; n = n.up) {
    if (isMergedSource(n.source)) {
      return true
    }
  }
  return false
}

// the single location of a side's node reached through a `$ref` (the declaration of a referenced component)
const declarationOf = (session: CompareSession, side: CompareSide, node: NodeContext): SourceLocation | undefined => {
  const replay = replaySourcePath(session, side, node.root, node.path, node.value)
  const location = replay?.locations.length === 1 ? replay.locations[0] : undefined
  return location?.hop === SourceHop.ref ? location : undefined
}

/**
 * The declaration paths of a diff whose value was merged from an allOf (or another merge of the normalization) and
 * comes from a single `$ref` target (ISSUE-427), per side; `undefined` for a side where no single declaration holds it
 * (several allOf items, an inline item: the caller keeps its own origin). A side on which the node does not exist (the
 * before side of an added node) and that is not inside a `$ref` target takes the other side's declaration when its
 * document has the same target on the way.
 */
export const mergedDeclarationPaths = (
  action: Diff["action"],
  ctx: CompareContext,
): { before: JsonPath | undefined; after: JsonPath | undefined } | undefined => {
  const { session } = ctx
  if (!hasMergedAncestor(ctx.before) && !hasMergedAncestor(ctx.after)) {
    return
  }
  const bLocation = action !== "add" ? declarationOf(session, "before", ctx.before) : undefined
  const aLocation = action !== "remove" ? declarationOf(session, "after", ctx.after) : undefined
  let before = bLocation?.path
  let after = aLocation?.path
  // (a side already inside a `$ref` target keeps the location the walk gives it: a branch paired with a branch at
  // another index is not at the other side's index)
  if (action === "add" && aLocation?.target && !ctx.before.origin) {
    before = mirrored(session, "before", ctx.before, aLocation)
  } else if (action === "remove" && bLocation?.target && !ctx.after.origin) {
    after = mirrored(session, "after", ctx.after, bLocation)
  }
  return before || after ? { before, after } : undefined
}

// the other side's declaration path for a side without the node, when that side reaches the same `$ref` target
const mirrored = (
  session: CompareSession,
  side: CompareSide,
  node: NodeContext,
  other: SourceLocation,
): JsonPath | undefined => {
  const replay = replaySourcePath(session, side, node.root, node.path.slice(0, -1))
  const target = other.target as JsonPath
  return replay?.targets.some((path) => samePath(path, target)) ? other.path : undefined
}
