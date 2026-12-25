import type { CompareContext } from "../types"
import { isPlainObject } from "../utils"
import { NAMED_MAPS } from "./dbapi.const"

type Value = Record<string, unknown>

// maps of named members (and the unnamed `checks` list) whose members are reported one by one when the whole map is
// added or removed: each member is named and classified by its own kind (a foreign key, an index, a check)
const MEMBER_MAPS: readonly string[] = /*#__PURE__*/ (NAMED_MAPS as readonly string[]).concat("constraints")

// a copy of `value` with `key` set (made once per side)
const withKey = (value: Value, copy: Value | undefined, key: string, set: unknown): Value => {
  const result = copy ?? { ...value }
  result[key] = set
  return result
}

/**
 * The compared shape of a declaration or a member (a column, an index, a domain):
 *
 * - a map of named members (`foreignKeys`, `indexes`, `constraints`, …) or the unnamed `checks` list written on one side
 *   only is compared with an empty one on the other side, so each member is one diff, named and classified by its kind;
 * - a `nullable` flag written on one side only is `false` on the other (expansion drops `nullable: false`), so a
 *   nullability change is one `replace` (from NOT NULL to nullable);
 * - the `unique` flag of an index likewise (from non-unique to unique).
 *
 * The merged value keeps the written form (D-12).
 */
export const memberShapeTransform = (before: unknown, after: unknown, ctx?: CompareContext): [unknown, unknown] => {
  if (!isPlainObject(before) || !isPlainObject(after)) {
    return [before, after]
  }
  let b: Value | undefined
  let a: Value | undefined
  for (const key of MEMBER_MAPS) {
    const bValue = before[key]
    const aValue = after[key]
    if (isPlainObject(bValue) && aValue === undefined) {
      a = withKey(after, a, key, {})
    } else if (isPlainObject(aValue) && bValue === undefined) {
      b = withKey(before, b, key, {})
    }
  }
  if (Array.isArray(before.checks) && after.checks === undefined) {
    a = withKey(after, a, "checks", [])
  } else if (Array.isArray(after.checks) && before.checks === undefined) {
    b = withKey(before, b, "checks", [])
  }
  const flags = ctx?.before.path[ctx.before.path.length - 2] === "indexes" ? ["nullable", "unique"] : ["nullable"]
  for (const flag of flags) {
    if (typeof before[flag] === "boolean" && after[flag] === undefined) {
      a = withKey(after, a, flag, false)
    } else if (typeof after[flag] === "boolean" && before[flag] === undefined) {
      b = withKey(before, b, flag, false)
    }
  }
  return [b ?? before, a ?? after]
}

// a single primary key (`{fields: [...]}`) is one constraint, not a map of named ones
const isSingle = (value: unknown): boolean => isPlainObject(value) && Array.isArray(value.fields)

/**
 * `constraints`: a group of named constraints (`unique`, `checks`, a map of named primary keys) written on one side
 * only is compared with an empty group, so each constraint is one diff (a single primary key stays one constraint).
 */
export const constraintGroupsTransform = (before: unknown, after: unknown): [unknown, unknown] => {
  if (!isPlainObject(before) || !isPlainObject(after)) {
    return [before, after]
  }
  let b: Value | undefined
  let a: Value | undefined
  for (const key of ["unique", "checks", "primaryKey"]) {
    const bValue = before[key]
    const aValue = after[key]
    if (isPlainObject(bValue) && aValue === undefined && !isSingle(bValue)) {
      a = withKey(after, a, key, {})
    } else if (isPlainObject(aValue) && bValue === undefined && !isSingle(aValue)) {
      b = withKey(before, b, key, {})
    }
  }
  return [b ?? before, a ?? after]
}
