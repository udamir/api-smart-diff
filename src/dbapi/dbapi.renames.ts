import type { JsonPath } from "json-crawl"
import type { CompareContext, CompareSession } from "../types"
import { deepEqual, findRenames, pointerOfPath, type RenameableMap, rewriteRenamedPointer } from "../core"
import { isPlainObject } from "../utils"
import { providerOf } from "./dbapi.annotate"
import { DBAPI_COLLECTIONS, NAMED_MAPS } from "./dbapi.const"
import { expandCached } from "./dbapi.expand"
import { isDirectiveAt } from "./dbapi.resolver"
import { type TypeModel, typeModelOf } from "./dbapi.typemodel"

/** How a renamed member was paired (SPEC "Comparison and preservation" item 2, D-14). */
export type RenameMethod = "id" | "key-only" | "inferred"

/** A rename of the finder: its method, the `id` it was matched by, or the physical name that did not change. */
export interface RenameInfo {
  method: RenameMethod
  id?: string
  name?: string
}

/** The renames of one comparison: before pointer -> after pointer (core's `referenceRenames` form) and their methods. */
export interface DbApiRenames {
  pairs: Map<string, string>
  info: Map<string, RenameInfo>
}

// named maps inside a declaration whose members may be renamed (D-14) are `NAMED_MAPS`; `constraints` holds three more
const CONSTRAINT_MAPS = ["unique", "checks", "primaryKey"] as const
// keys of a member left out of its fingerprint (G4): at its top level, and anywhere below except as a member name
const FINGERPRINT_TOP = new Set(["name", "id", "description", "comment"])
const FINGERPRINT_DEEP = new Set(["description", "comment"])
const NAMED_KEYS: ReadonlySet<string> = new Set(NAMED_MAPS)
// inference rounds per batch: a pair found in one round can make another pair's pointers equal in the next
const MAX_ROUNDS = 8

type Members = Record<string, unknown>

// a keyed map of a before and an after declaration (or of the documents): its paths and its members (expanded)
interface MapPair {
  bPath: JsonPath
  aPath: JsonPath
  before: Members
  after: Members
}

// a top-level map pair, with its members as written
interface TopMapPair extends MapPair {
  written: { b: Members; a: Members }
}

/**
 * The fingerprint of an expanded member (G4): its definition without `name`, `id`, `description` and `comment` (free
 * text anywhere below), object keys in a fixed order, types in the canonical spelling of the provider's type model, and
 * local pointers rewritten through the pairs found so far, so a
 * member that points into a renamed declaration still matches. Two members are an identical match when their
 * fingerprints are equal.
 */
const fingerprint = (value: unknown, pairs: ReadonlyMap<string, string>, model: TypeModel): string => {
  const write = (node: unknown, top: boolean, names: boolean, type = false): string => {
    if (typeof node === "string") {
      if (node.startsWith("#/")) {
        return JSON.stringify(pairs.size ? rewriteRenamedPointer(node, pairs) : node)
      }
      // a type in its canonical spelling (`int8` and `bigint` match, D-14 step 4)
      return JSON.stringify(type ? model.canonical(node) : node)
    }
    if (Array.isArray(node)) {
      let text = "["
      for (let i = 0; i < node.length; i++) {
        text += `${i ? "," : ""}${write(node[i], false, false)}`
      }
      return `${text}]`
    }
    if (isPlainObject(node)) {
      const skip = names ? undefined : top ? FINGERPRINT_TOP : FINGERPRINT_DEEP
      let text = "{"
      let first = true
      for (const key of Object.keys(node).sort()) {
        if (skip?.has(key)) {
          continue
        }
        const child = node[key]
        const named = !names && NAMED_KEYS.has(key)
        text += `${first ? "" : ","}${JSON.stringify(key)}:${write(child, false, named, !names && key === "type")}`
        first = false
      }
      return `${text}}`
    }
    return node === undefined ? "null" : JSON.stringify(node)
  }
  return write(value, true, false)
}

const idOf = (value: unknown): string | undefined =>
  isPlainObject(value) && typeof value.id === "string" ? value.id : undefined

// the effective physical name of a member: `name`, else its key
const physicalName = (value: unknown, key: string): string =>
  isPlainObject(value) && typeof value.name === "string" ? value.name : key

// two members whose ids differ are different members, whatever else they share
const conflictingIds = (b: unknown, a: unknown): boolean => {
  const bId = idOf(b)
  const aId = idOf(a)
  return bId !== undefined && aId !== undefined && bId !== aId
}

// the values of `keys` by a property of each; a property found twice selects nothing (ambiguous)
const uniqueBy = (map: Members, keys: string[], read: (value: unknown, key: string) => string | undefined) => {
  const result = new Map<string, string | null>()
  for (const key of keys) {
    const property = read(map[key], key)
    if (property !== undefined) {
      result.set(property, result.has(property) ? null : key)
    }
  }
  return result
}

class RenameFinder {
  readonly pairs = new Map<string, string>()
  readonly info = new Map<string, RenameInfo>()

  constructor(private readonly model: TypeModel) {}

  private record(map: MapPair, bKey: string, aKey: string, info: RenameInfo) {
    const from = pointerOfPath([...map.bPath, bKey])
    this.pairs.set(from, pointerOfPath([...map.aPath, aKey]))
    this.info.set(from, info)
  }

  /**
   * Pairs the removed and added members of the maps (D-14): (1) by `id`; (2) by the same effective physical name
   * (G3, key only); (3) by a single identical match in both directions (G4), through core `findRenames` on the
   * fingerprints (a fingerprint pair is equal or not, so its field-share rule never applies), repeated while a round
   * finds pairs. Returns the member pairs of every map (equal keys and renames, before key -> after key).
   */
  pairMaps<M extends MapPair>(maps: M[]): Array<{ map: M; pairs: Array<[string, string]> }> {
    const open: Array<{ map: M; removed: string[]; added: string[] }> = []
    for (const map of maps) {
      const removed = Object.keys(map.before).filter((key) => !(key in map.after))
      const added = Object.keys(map.after).filter((key) => !(key in map.before))
      if (removed.length && added.length) {
        open.push({ map, ...this.pairByProperty(map, removed, added) })
      }
    }
    for (let round = 0; round < MAX_ROUNDS; round++) {
      const candidates = open.filter(({ removed, added }) => removed.length && added.length)
      if (!candidates.length) {
        break
      }
      const renameable: RenameableMap[] = candidates.map(({ map, removed, added }) => ({
        path: map.bPath,
        afterPath: map.aPath,
        before: Object.fromEntries(removed.map((key) => [key, fingerprint(map.before[key], this.pairs, this.model)])),
        after: Object.fromEntries(added.map((key) => [key, fingerprint(map.after[key], this.pairs, this.model)])),
      }))
      const found = findRenames(renameable, [], [])
      let added = 0
      for (const entry of candidates) {
        const { map } = entry
        for (const bKey of entry.removed.slice()) {
          const to = found.get(pointerOfPath([...map.bPath, bKey]))
          const aKey =
            to === undefined ? undefined : entry.added.find((key) => pointerOfPath([...map.aPath, key]) === to)
          if (aKey === undefined || conflictingIds(map.before[bKey], map.after[aKey])) {
            continue
          }
          this.record(map, bKey, aKey, { method: "inferred" })
          entry.removed.splice(entry.removed.indexOf(bKey), 1)
          entry.added.splice(entry.added.indexOf(aKey), 1)
          added++
        }
      }
      if (!added) {
        break
      }
    }
    return maps.map((map) => {
      const pairs: Array<[string, string]> = []
      for (const key of Object.keys(map.before)) {
        if (key in map.after) {
          pairs.push([key, key])
          continue
        }
        const to = this.pairs.get(pointerOfPath([...map.bPath, key]))
        if (to !== undefined) {
          const aKey = Object.keys(map.after).find((k) => pointerOfPath([...map.aPath, k]) === to)
          if (aKey !== undefined) {
            pairs.push([key, aKey])
          }
        }
      }
      return { map, pairs }
    })
  }

  // steps (1) and (2): pairs by `id` and by physical name; returns the members left for inference
  private pairByProperty(map: MapPair, removed: string[], added: string[]) {
    for (const [read, method] of [
      [(value: unknown) => idOf(value), "id"],
      [(value: unknown, key: string) => physicalName(value, key), "key-only"],
    ] as const) {
      const bBy = uniqueBy(map.before, removed, read)
      const aBy = uniqueBy(map.after, added, read)
      for (const [property, bKey] of bBy) {
        const aKey = aBy.get(property)
        if (!bKey || !aKey || (method === "key-only" && conflictingIds(map.before[bKey], map.after[aKey]))) {
          continue
        }
        this.record(map, bKey, aKey, method === "id" ? { method, id: property } : { method, name: property })
        removed = removed.filter((key) => key !== bKey)
        added = added.filter((key) => key !== aKey)
      }
    }
    return { removed, added }
  }

  /** The renames inside a declaration pair (and, recursively, inside its member pairs, e.g. a column's foreign keys). */
  visitMember(bPath: JsonPath, aPath: JsonPath, before: unknown, after: unknown) {
    if (!isPlainObject(before) || !isPlainObject(after) || conflictingIds(before, after) || deepEqual(before, after)) {
      return
    }
    const maps: MapPair[] = []
    const add = (keys: string[], b: unknown, a: unknown) => {
      if (isPlainObject(b) && isPlainObject(a)) {
        maps.push({ bPath: [...bPath, ...keys], aPath: [...aPath, ...keys], before: b, after: a })
      }
    }
    for (const key of NAMED_MAPS) {
      add([key], before[key], after[key])
    }
    const bConstraints = before.constraints
    const aConstraints = after.constraints
    if (isPlainObject(bConstraints) && isPlainObject(aConstraints)) {
      for (const key of CONSTRAINT_MAPS) {
        // a single primary key (`{fields: [...]}`) is one constraint, not a map of named ones
        const single = (value: unknown) => isPlainObject(value) && Array.isArray(value.fields)
        if (key !== "primaryKey" || (!single(bConstraints[key]) && !single(aConstraints[key]))) {
          add(["constraints", key], bConstraints[key], aConstraints[key])
        }
      }
    }
    for (const { map, pairs } of this.pairMaps(maps)) {
      for (const [bKey, aKey] of pairs) {
        this.visitMember([...map.bPath, bKey], [...map.aPath, aKey], map.before[bKey], map.after[aKey])
      }
    }
  }
}

// a member expanded (D-11, through the session cache, so the walk expands each declaration once); a member whose
// expansion throws is used as written (it can still pair by `id` or key, and never breaks the finder: the walk reports
// the error once)
const expandedMember = (session: CompareSession, root: unknown, path: JsonPath, value: unknown): unknown => {
  try {
    return expandCached(session, root, path, value)
  } catch {
    return value
  }
}

// a top-level map (a collection, `extensions/<kind>`): the written members, the removed and added ones expanded (only
// they take part in pairing; a changed pair is expanded when it is visited). A `$ref` directive member has no visible
// definition (D-41): it is left out, so it pairs by key only
const topMap = (
  session: CompareSession,
  bRoot: unknown,
  aRoot: unknown,
  path: JsonPath,
  b: unknown,
  a: unknown,
): TopMapPair | undefined => {
  if (!isPlainObject(b) || !isPlainObject(a)) {
    return
  }
  const members = (root: unknown, map: Members, other: Members): Members => {
    const result: Members = {}
    for (const key of Object.keys(map)) {
      const value = map[key]
      if (!isDirectiveAt([...path, key], value)) {
        result[key] = key in other ? value : expandedMember(session, root, [...path, key], value)
      }
    }
    return result
  }
  return { bPath: path, aPath: path, before: members(bRoot, b, a), after: members(aRoot, a, b), written: { b, a } }
}

const findDbApiRenames = (session: CompareSession, bRoot: unknown, aRoot: unknown): DbApiRenames => {
  const finder = new RenameFinder(typeModelOf(providerOf(bRoot)))
  if (!isPlainObject(bRoot) || !isPlainObject(aRoot)) {
    return finder
  }
  const tops: TopMapPair[] = []
  const push = (path: JsonPath, b: unknown, a: unknown) => {
    const map = topMap(session, bRoot, aRoot, path, b, a)
    if (map) {
      tops.push(map)
    }
  }
  for (const collection of DBAPI_COLLECTIONS) {
    push([collection], bRoot[collection], aRoot[collection])
  }
  const bExtensions = bRoot.extensions
  const aExtensions = aRoot.extensions
  if (isPlainObject(bExtensions) && isPlainObject(aExtensions)) {
    for (const kind of Object.keys(bExtensions)) {
      push(["extensions", kind], bExtensions[kind], aExtensions[kind])
    }
  }
  for (const { map, pairs } of finder.pairMaps(tops)) {
    const { written } = map
    for (const [bKey, aKey] of pairs) {
      // an unchanged declaration has no renames inside (the written values are compared first: cheap, and the
      // expansion of an unchanged declaration is never needed)
      if (bKey === aKey && deepEqual(written.b[bKey], written.a[aKey])) {
        continue
      }
      const bPath = [...map.bPath, bKey]
      const aPath = [...map.aPath, aKey]
      const before = bKey === aKey ? expandedMember(session, bRoot, bPath, written.b[bKey]) : map.before[bKey]
      const after = bKey === aKey ? expandedMember(session, aRoot, aPath, written.a[aKey]) : map.after[aKey]
      finder.visitMember(bPath, aPath, before, after)
    }
  }
  return finder
}

const CACHE_KEY = "dbapi.renames"

/** The renames of the compared documents (D-14), found once per session. */
export const dbApiRenameState = (ctx: CompareContext): DbApiRenames => {
  const { session } = ctx
  let byRoot = session.caches.get(CACHE_KEY) as Map<unknown, DbApiRenames> | undefined
  if (!byRoot) {
    byRoot = new Map()
    session.caches.set(CACHE_KEY, byRoot)
  }
  let state = byRoot.get(ctx.before.root)
  if (!state) {
    state = findDbApiRenames(session, ctx.before.root, ctx.after.root)
    byRoot.set(ctx.before.root, state)
  }
  return state
}

/** The root rule's `referenceRenames` (D-14): before pointer -> after pointer of every renamed member. */
export const dbApiRenames = (ctx: CompareContext): ReadonlyMap<string, string> => dbApiRenameState(ctx).pairs

/** How the member at a before path was renamed, or `undefined` when it was not renamed. */
export const renameInfoOf = (ctx: CompareContext, beforePath: JsonPath): RenameInfo | undefined =>
  dbApiRenameState(ctx).info.get(pointerOfPath(beforePath))
