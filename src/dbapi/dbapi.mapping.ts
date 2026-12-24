import type { CompareContext, MapKeysResult, MappingResolver } from "../types"
import { createUniqueItemsMappingResolver, deepEqual, objectMappingResolver, renameMappingResolver } from "../core"

/**
 * Mapping of every keyed map whose members may be renamed (collections, `extensions/<kind>`, columns, indexes, named
 * constraints, rules, parameters; D-14): by key, and a renamed member (by `id`, physical name or an identical match,
 * `dbApiRenames`) mapped to its new key, so the rename is one `rename` diff and the definitions are then compared.
 */
export const dbApiMapping: MappingResolver<string> = /*#__PURE__*/ renameMappingResolver(objectMappingResolver)

/** Equal items first (in their order), then the remaining items paired by position; the rest is added or removed. */
const equalThenOrdinal: MappingResolver<number> = /*#__PURE__*/ createUniqueItemsMappingResolver(deepEqual, true)

/** Items paired by equality only (the pairs whose relative order `labelListResolver` checks). */
export const equalItemsMapping: MappingResolver<number> = /*#__PURE__*/ createUniqueItemsMappingResolver(
  deepEqual,
  false,
)

// the pairs of the last comparison of each written after list (keyed by the written list), so the merged post-pass
// (D-12) reads the before value of a list item through its pairing, not by its after index
const listPairs = /*#__PURE__*/ new WeakMap<object, { before: unknown; mapped: Record<number, number> }>()

const recordPairs =
  (resolver: MappingResolver<number>): MappingResolver<number> =>
  (before: unknown[], after: unknown[], ctx: CompareContext): MapKeysResult<number> => {
    const result = resolver(before, after, ctx)
    const source = ctx.after.source
    if (Array.isArray(source)) {
      listPairs.set(source, { before: ctx.before.source, mapped: result.mapped })
    }
    return result
  }

/**
 * The before index of the item at `index` of a written after list compared with the written before list `before`:
 * through the recorded pairing, or by position for a list no DBAPI list mapping compared (core pairs those by
 * position); `undefined` for an item without a before pair.
 */
export const pairedIndex = (after: unknown[], before: unknown[], index: number): number | undefined => {
  const pairs = listPairs.get(after)
  if (!pairs) {
    return index < before.length ? index : undefined
  }
  if (pairs.before !== before) {
    return
  }
  for (const key of Object.keys(pairs.mapped)) {
    if (pairs.mapped[key as unknown as number] === index) {
      return Number(key)
    }
  }
  return
}

const isContainer = (value: unknown): value is Record<string | number, unknown> =>
  typeof value === "object" && value !== null

/**
 * Carries the list pairs recorded for compared copies (a nested comparison whose sources are the expanded copies, D-19)
 * over to the written lists at the same positions, so the merged post-pass of the written owner finds them.
 */
export const carryListPairs = (bCopy: unknown, aCopy: unknown, bWritten: unknown, aWritten: unknown): void => {
  if (!isContainer(aCopy) || !isContainer(aWritten) || !isContainer(bCopy) || !isContainer(bWritten)) {
    return
  }
  if (Array.isArray(aCopy)) {
    const pairs = listPairs.get(aCopy)
    if (!pairs || pairs.before !== bCopy || !Array.isArray(aWritten) || !Array.isArray(bWritten)) {
      return
    }
    listPairs.set(aWritten, { before: bWritten, mapped: pairs.mapped })
    for (const key of Object.keys(pairs.mapped)) {
      const i = Number(key)
      const j = pairs.mapped[i]
      carryListPairs(bCopy[i], aCopy[j], bWritten[i], aWritten[j])
    }
    return
  }
  if (Array.isArray(aWritten)) {
    return
  }
  for (const key of Object.keys(aCopy)) {
    if (key in aWritten && key in bWritten) {
      carryListPairs(bCopy[key], aCopy[key], bWritten[key], aWritten[key])
    }
  }
}

/**
 * Unnamed checks (`checks: [{$check}, …]`): equal text first, then by position, so a reordered list is no change and an
 * edited check is one change of that check. A `checks` map (named checks) is mapped by key.
 */
const checkItemsMapping = /*#__PURE__*/ recordPairs(equalThenOrdinal)
export const checkListMapping = ((before: unknown, after: unknown, ctx: CompareContext) =>
  Array.isArray(before) && Array.isArray(after)
    ? checkItemsMapping(before, after, ctx)
    : objectMappingResolver(
        before as Record<string, unknown>,
        after as Record<string, unknown>,
        ctx,
      )) as MappingResolver<string | number>

/**
 * Enum labels: by value first, then the remaining labels paired by position (a label edited in place is one change of
 * that label); a reorder of the common labels is reported once by `labelListResolver`.
 */
export const labelListMapping: MappingResolver<number> = /*#__PURE__*/ recordPairs(equalThenOrdinal)
