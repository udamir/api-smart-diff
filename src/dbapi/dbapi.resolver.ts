import type { JsonPath } from "json-crawl"
import type { CompareContext, CompareResolver, CompareResult } from "../types"
import { allRisky, convertDiffToMeta, diffFactory, mergedValue } from "../core"
import { isPlainObject } from "../utils"
import { DBAPI_COLLECTIONS } from "./dbapi.const"

const COLLECTIONS: ReadonlySet<string | number> = new Set(DBAPI_COLLECTIONS)

/**
 * Whether a path is a member position, where the spec accepts a `$ref` directive (D-41): a member of an entity
 * collection (`/<collection>/<key>`) or a grouped extension member (`/extensions/<kind>/<key>`).
 */
export const isMemberPosition = (path: JsonPath): boolean =>
  path.length === 2 ? COLLECTIONS.has(path[0]) : path.length === 3 && path[0] === "extensions"

/** A `$ref` directive: a map whose only key is `$ref`, with a string value (a file part and an optional fragment). */
export const isRefDirective = (value: unknown): value is { $ref: string } => {
  if (!isPlainObject(value) || typeof value.$ref !== "string") {
    return false
  }
  for (const key in value) {
    if (key !== "$ref") {
      return false
    }
  }
  return true
}

/** A value at a member position of its document that is a `$ref` directive (D-41). */
export const isDirectiveAt = (path: JsonPath, value: unknown): value is { $ref: string } =>
  isMemberPosition(path) && isRefDirective(value)

// the written value of a side: a member transform may have expanded it
const written = (side: CompareContext["before"]): unknown => (side.source !== undefined ? side.source : side.value)

/**
 * Uncomposed `$ref` directives at member positions (D-36, D-41): the engine cannot see the referenced content, so a
 * directive is never read as a removal or an addition of content.
 *
 * - both sides directives: nothing here (`undefined`); the walk compares the `$ref` strings: equal values give no diff,
 *   different values one risky `replace` at `<member>/$ref`;
 * - a directive on one side and an inline declaration on the other: one risky `replace` at the member, the merged value
 *   is the after member as written with one meta entry on its parent.
 *
 * Added and removed directive members are ordinary declaration adds and removals (the member key appears or
 * disappears); they never reach a `compare` resolver.
 */
export const refDirectiveResolver: CompareResolver = (ctx) => {
  const { before, after } = ctx
  const bWritten = written(before)
  const aWritten = written(after)
  const bDirective = isDirectiveAt(before.path, bWritten)
  const aDirective = isDirectiveAt(after.path, aWritten)
  if (bDirective === aDirective) {
    return
  }
  const scoped: CompareContext = { ...ctx, rules: { ...ctx.rules, $: allRisky } }
  const diff = diffFactory.replaced(before.path, bWritten, aWritten, scoped)
  return {
    diffs: [diff],
    merged: mergedValue(ctx, after, after.value),
    rootMergeMeta: convertDiffToMeta(diff),
    contexts: [scoped],
  } as CompareResult
}

/**
 * The `compare` resolver of every declaration (a top-level member and a grouped extension member). A declaration rule
 * has one `compare` slot, so the resolvers run in a fixed order (D-19): `refDirectiveResolver` first; a pair with a
 * directive on either side ends here (both directives: the walk compares the `$ref` strings and nothing else runs).
 * Phase 3 adds `identityConflictResolver` and `alternativesResolver` after it.
 */
export const dbApiOwnerResolver: CompareResolver = (ctx) => {
  if (isDirectiveAt(ctx.before.path, written(ctx.before)) || isDirectiveAt(ctx.after.path, written(ctx.after))) {
    return refDirectiveResolver(ctx)
  }
  return
}
