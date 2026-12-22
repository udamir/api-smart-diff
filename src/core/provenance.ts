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
  // keys (joined paths) of the `$ref` targets resolved on the way
  targets: Set<string>
}

const pathKey = (path: JsonPath) => path.join("\u0000")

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
  const targets = new Set<string>()
  let current: SourceLocation[] = [{ path: [], document: root, hop: SourceHop.none, target: undefined, merged: false }]
  const values = new Map<SourceLocation, unknown>([[current[0], root]])
  for (let step = 0; step < path.length; step++) {
    const key = path[step]
    const last = step === path.length - 1
    const next: SourceLocation[] = []
    const seen = new Set<string>()
    const push = (location: SourceLocation, child: unknown) => {
      const id = pathKey(location.path)
      if (!seen.has(id)) {
        seen.add(id)
        next.push(location)
        values.set(location, child)
      }
    }
    const visit = (location: SourceLocation, node: unknown, hops: number) => {
      if (next.length > MAX_CANDIDATES || hops > MAX_HOPS) {
        return
      }
      if (Array.isArray(node)) {
        const index = typeof key === "number" ? key : Number(key)
        if (location.merged && last && value !== undefined) {
          // an item of a list merged from several sources is found by its value
          const found = node.findIndex((item) => deepEqual(item, value))
          if (found >= 0) {
            push({ ...location, path: [...location.path, found] }, node[found])
          }
        } else if (Number.isInteger(index) && index >= 0 && index < node.length) {
          push({ ...location, path: [...location.path, index] }, node[index])
        }
        return
      }
      if (!isPlainObject(node)) {
        return
      }
      if (typeof key === "string" && hasOwnKey(node, key)) {
        push({ ...location, path: [...location.path, key] }, node[key])
      }
      // `allOf` and `$ref` named by the path are read as written only
      if (key === "allOf" || key === "$ref") {
        return
      }
      if (isRefNode(node)) {
        const target = session.resolveRef(side, location.document, node.$ref)
        if (target) {
          targets.add(pathKey(target.path))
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
    for (const location of current) {
      visit(location, values.get(location), 0)
    }
    if (!next.length || next.length > MAX_CANDIDATES) {
      return next.length ? undefined : { locations: [], targets }
    }
    current = next
  }
  return { locations: current, targets }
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
  return replay?.targets.has(pathKey(other.target as JsonPath)) ? other.path : undefined
}
