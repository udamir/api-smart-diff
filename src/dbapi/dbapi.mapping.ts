import type { MappingResolver } from "../types"
import { createUniqueItemsMappingResolver, deepEqual, objectMappingResolver, renameMappingResolver } from "../core"

/**
 * Mapping of every keyed map whose members may be renamed (collections, `extensions/<kind>`, columns, indexes, named
 * constraints, rules, parameters; D-14): by key, and a renamed member (by `id`, physical name or an identical match,
 * `dbApiRenames`) mapped to its new key, so the rename is one `rename` diff and the definitions are then compared.
 */
export const dbApiMapping: MappingResolver<string> = renameMappingResolver(objectMappingResolver)

/** Equal items first (in their order), then the remaining items paired by position; the rest is added or removed. */
const equalThenOrdinal: MappingResolver<number> = createUniqueItemsMappingResolver(deepEqual, true)

/** Items paired by equality only (the pairs whose relative order `labelListResolver` checks). */
export const equalItemsMapping: MappingResolver<number> = createUniqueItemsMappingResolver(deepEqual, false)

/**
 * Unnamed checks (`checks: [{$check}, …]`): equal text first, then by position, so a reordered list is no change and an
 * edited check is one change of that check. A `checks` map (named checks) is mapped by key.
 */
export const checkListMapping = ((before: unknown, after: unknown, ctx: never) =>
  Array.isArray(before) && Array.isArray(after)
    ? equalThenOrdinal(before, after, ctx)
    : objectMappingResolver(
        before as Record<string, unknown>,
        after as Record<string, unknown>,
        ctx,
      )) as MappingResolver<string | number>

/**
 * Enum labels: by value first, then the remaining labels paired by position (a label edited in place is one change of
 * that label); a reorder of the common labels is reported once by `labelListResolver`.
 */
export const labelListMapping: MappingResolver<number> = equalThenOrdinal
