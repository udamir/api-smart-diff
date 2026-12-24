import type { JsonPath } from "json-crawl"
import type {
  ClassifyRule,
  CompareContext,
  CompareResolver,
  CompareResult,
  CompareRules,
  Diff,
  DiffType,
  NodeContext,
} from "../types"
import {
  allRisky,
  breaking,
  compareNested,
  convertDiffToMeta,
  createChildContext,
  diffFactory,
  documentEntryRenames,
  lastPointerKey,
  mergedValue,
  pointerOfPath,
  repointedStringResolver,
} from "../core"
import { deepCopy, isPlainObject } from "../utils"
import { DBAPI_COLLECTIONS, NAMED_MAPS } from "./dbapi.const"
import { equalItemsMapping } from "./dbapi.mapping"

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
const written = (side: NodeContext): unknown => (side.source !== undefined ? side.source : side.value)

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

// ---------------------------------------------------------------------------------------------------------------
// pointers and local names that follow a rename (D-07, D-15)

/** A string that names a declaration or a member through a pointer (`#/tables/orders`, `./types.yaml#/domains/x`). */
const POINTER = /^[^#\s]*#\//

/**
 * The `$ref` value of a directive position (a `$ref` key directly under a member position, D-41): a file reference,
 * never repointed. A member called `$ref` (a column) is a member key: its pointers are repointed as usual.
 */
const isDirectiveValue = (node: NodeContext): boolean => node.key === "$ref" && isMemberPosition(node.path.slice(0, -1))

const pointerTarget = (side: "before" | "after", value: string, ctx: CompareContext): string | undefined =>
  POINTER.test(value) && !isDirectiveValue(ctx[side]) ? value : undefined

/**
 * A global pointer string (`references`, `dependsOn` items, `target`, `via`, `type` pointers, any string matching
 * `^[^#\s]*#/`) repointed from a renamed declaration or member to its new key: unchanged (D-07). A `$ref` directive value
 * is never repointed (D-41).
 */
export const repointedPointerResolver: CompareResolver = repointedStringResolver(pointerTarget)

// lists of local member names (D-15) and the member maps of the owner they name: index `keys` and `include`, constraint
// `fields`, FK `deleteFields`, primary key lists, layout and partitioning terms, `temporal.period`, a lifecycle rule's
// `groupBy` (columns); a routine's or key pattern's `parameterOrder` (parameters); a term written as `{field: x}` holds
// the column name under `field`
const COLUMN_GROUPS = ["properties", "systemFields"] as const
const LOCAL_NAME_LISTS: ReadonlyMap<string | number, readonly string[]> = new Map<string, readonly string[]>([
  ...[
    "keys",
    "fields",
    "deleteFields",
    "include",
    "primaryKey",
    "orderBy",
    "clusterBy",
    "shardBy",
    "terms",
    "period",
    "groupBy",
  ].map((key) => [key, COLUMN_GROUPS] as [string, readonly string[]]),
  ["parameterOrder", ["parameters"]],
])

// the declaration that owns a node (`/<collection>/<key>`, `/extensions/<kind>/<key>`)
const ownerOf = (path: JsonPath): JsonPath => path.slice(0, path[0] === "extensions" ? 3 : 2)

// the member maps a local name names, or `undefined` when the node is not a local name (an item of a listed list, of
// a list in a `unique` list, or a `field` term)
const localNameGroups = (node: NodeContext): readonly string[] | undefined => {
  if (node.key === "field") {
    return COLUMN_GROUPS
  }
  const list = node.up
  if (typeof node.key !== "number" || list === undefined) {
    return
  }
  return typeof list.key === "number" && list.up?.key === "unique" ? COLUMN_GROUPS : LOCAL_NAME_LISTS.get(list.key)
}

// the after name of a member of `owner` (in the `group` maps) renamed from `name`, or `name` itself
const renamedMemberName = (
  renames: ReadonlyMap<string, string>,
  owner: JsonPath,
  groups: readonly string[],
  name: string,
): string => {
  for (const group of groups) {
    const to = renames.get(pointerOfPath([...owner, group, name]))
    if (to !== undefined) {
      return lastPointerKey(to)
    }
  }
  return name
}

/**
 * A local member name (an item of an index, constraint, primary key, layout, partitioning, period, `groupBy` or
 * `parameterOrder` list, or a `field` term) equal to a renamed member of its declaration: unchanged (D-15). Any other pair is compared by the node's rules.
 */
export const localNameResolver: CompareResolver = (ctx) => {
  const b = ctx.before.value
  const a = ctx.after.value
  if (typeof b !== "string" || typeof a !== "string" || b === a) {
    return
  }
  const groups = localNameGroups(ctx.before)
  if (!groups) {
    return
  }
  const renames = documentEntryRenames(ctx)
  if (!renames.size || renamedMemberName(renames, ownerOf(ctx.before.path), groups, b) !== a) {
    return
  }
  return { diffs: [], merged: mergedValue(ctx, ctx.after, a) }
}

// ---------------------------------------------------------------------------------------------------------------
// alternatives in one slot (SPEC item 3, D-19)

const DEFAULT_SLOT: readonly string[] = ["default", "$default", "defaultSequence"]

// the key of the after owner that holds the alternative of the before key `key`, when the owners use different ones
const alternativeOf = (key: string, b: Record<string, unknown>, a: Record<string, unknown>): string | undefined => {
  if (key in a || key === "$ref" || key === "ref") {
    return
  }
  const group = DEFAULT_SLOT.includes(key) ? DEFAULT_SLOT : [key.startsWith("$") ? key.slice(1) : `$${key}`]
  for (const alt of group) {
    if (alt !== key && alt !== "$ref" && alt in a && !(alt in b)) {
      return alt
    }
  }
  return
}

// the rules of a nested comparison of an owner: the owner's rules without its transforms (its values are already
// transformed), one object per rule object so the rule memoization still works
const withoutTransforms = new WeakMap<object, CompareRules>()
const nestedRules = (rules: CompareRules): CompareRules => {
  if (!(rules as { transform?: unknown }).transform) {
    return rules
  }
  let result = withoutTransforms.get(rules)
  if (!result) {
    result = { ...rules, transform: undefined } as CompareRules
    withoutTransforms.set(rules, result)
  }
  return result
}

type MetaHolder = Record<string | symbol, unknown>

// the meta of a nested merged value copied onto the keys of the written value that hold it (D-19: the nested merged
// value is built from the expanded copies and is discarded)
const overlayMeta = (nested: unknown, target: unknown, metaKey: string | symbol) => {
  if (!isPlainObject(nested) || !isPlainObject(target)) {
    return
  }
  const meta = (nested as MetaHolder)[metaKey]
  if (isPlainObject(meta)) {
    const holder = target as MetaHolder
    for (const key of Object.keys(meta)) {
      if (key in target) {
        holder[metaKey] = { ...(holder[metaKey] as object | undefined), [key]: meta[key] }
      }
    }
  }
  for (const key of Object.keys(nested)) {
    if (key in target) {
      overlayMeta(nested[key], target[key], metaKey)
    }
  }
}

// keys whose values are literal data or vendor payloads (D-41): nothing below them is an owner of alternatives (a
// member of a named map called `default` is a member)
const LITERAL_KEYS: ReadonlySet<string | number> = new Set(["default", "$default", "$ext"])
const NAMED_MAP_KEYS: ReadonlySet<string | number> = new Set(NAMED_MAPS)
const inLiteral = (path: JsonPath): boolean => {
  for (let i = 2; i < path.length; i++) {
    if (LITERAL_KEYS.has(path[i]) && !NAMED_MAP_KEYS.has(path[i - 1])) {
      return true
    }
  }
  return false
}

/**
 * Alternatives in one slot (D-19): `default` / `$default` / `defaultSequence`, and every `x` / `$x` pair (never
 * `$ref`, D-41). When both owners use the same alternative, nothing here (the walk compares the slot). Otherwise the
 * owner is compared without the slot keys, and the slot is one `replace` diff whose path has the after key (the before
 * key in `origin.before`); the merged value is the after owner as written, with the nested meta on its written keys.
 * Not inside `components` (JSON Schema keywords such as `$id` / `id` are not alternatives) and not inside literal
 * values (`default`, `$default`, `$ext` payloads), whose keys are data.
 */
export const alternativesResolver: CompareResolver = (ctx) => {
  const { before, after } = ctx
  const b = before.value
  const a = after.value
  if (!isPlainObject(b) || !isPlainObject(a) || before.path[0] === "components" || inLiteral(before.path)) {
    return
  }
  let slots: Array<[string, string]> | undefined
  for (const key of Object.keys(b)) {
    const alt = alternativeOf(key, b, a)
    if (alt !== undefined) {
      slots ??= []
      slots.push([key, alt])
    }
  }
  if (!slots) {
    return
  }
  const bRest = { ...b }
  const aRest = { ...a }
  for (const [bKey, aKey] of slots) {
    delete bRest[bKey]
    delete aRest[aKey]
  }
  const nested = compareNested(ctx, bRest, aRest, { rules: nestedRules(ctx.rules) })
  const bWritten = written(before)
  const aWritten = written(after)
  const target = deepCopy(isPlainObject(aWritten) ? aWritten : a) as MetaHolder
  const { metaKey } = ctx.session
  overlayMeta(nested.merged, target, metaKey)
  const diffs: Diff[] = []
  const contexts: CompareContext[] = []
  const slotMeta: Record<string, unknown> = {}
  for (const [bKey, aKey] of slots) {
    const child = createChildContext(ctx, bKey, aKey)
    const bValue = isPlainObject(bWritten) && bKey in bWritten ? bWritten[bKey] : b[bKey]
    const aValue = isPlainObject(aWritten) && aKey in aWritten ? aWritten[aKey] : a[aKey]
    const diff = diffFactory.replaced([...before.path, bKey], bValue, aValue, child)
    diffs.push(diff)
    contexts.push(child)
    slotMeta[aKey] = convertDiffToMeta(diff)
  }
  target[metaKey] = { ...(target[metaKey] as object | undefined), ...slotMeta }
  return {
    diffs: [...diffs, ...nested.diffs],
    contexts: [...contexts, ...nested.contexts],
    merged: target,
  } as CompareResult
}

// ---------------------------------------------------------------------------------------------------------------
// identity conflict (D-14)

/**
 * Equal keys whose members have different `id`s (D-14): core cannot report a removal and an addition under one key, so
 * the member is one `replace` of the whole declaration, classed as a removal of that kind (`removal`), with the before
 * and after values as written; the merged value is the after member as written with one meta entry on its parent.
 */
export const identityConflictResolver =
  (removal: (ctx: CompareContext) => DiffType): CompareResolver =>
  (ctx) => {
    const b = ctx.before.value
    const a = ctx.after.value
    if (
      !isPlainObject(b) ||
      !isPlainObject(a) ||
      typeof b.id !== "string" ||
      typeof a.id !== "string" ||
      b.id === a.id
    ) {
      return
    }
    const type = removal(ctx)
    const rule: ClassifyRule = [type, type, type]
    const scoped: CompareContext = { ...ctx, rules: { ...ctx.rules, $: rule } }
    const diff = diffFactory.replaced(ctx.before.path, written(ctx.before), written(ctx.after), scoped)
    return {
      diffs: [diff],
      merged: mergedValue(ctx, ctx.after, a),
      rootMergeMeta: convertDiffToMeta(diff),
      contexts: [scoped],
    } as CompareResult
  }

// ---------------------------------------------------------------------------------------------------------------
// order (D-27)

/**
 * `propertyOrder` / `lifecycleOrder` (D-27): the before names are mapped through the renames of the owner's `groups`
 * members, names on one side only are left out; a different common sequence, or (`inserts`) an added name before the
 * last common one, is one `replace` of the list (classified by the node rule). Appending, removing and renaming give no
 * order diff.
 */
export const orderListResolver =
  (groups: readonly string[], inserts: boolean): CompareResolver =>
  (ctx) => {
    const b = ctx.before.value
    const a = ctx.after.value
    if (!Array.isArray(b) || !Array.isArray(a)) {
      return
    }
    const renames = documentEntryRenames(ctx)
    const owner = ctx.before.path.slice(0, -1)
    const mapped = renames.size
      ? b.map((name) => (typeof name === "string" ? renamedMemberName(renames, owner, groups, name) : name))
      : b
    const inBefore = new Set(mapped)
    const inAfter = new Set(a)
    const bCommon = mapped.filter((name) => inAfter.has(name))
    const aCommon = a.filter((name) => inBefore.has(name))
    let changed = bCommon.length !== aCommon.length || bCommon.some((name, i) => name !== aCommon[i])
    if (!changed && inserts && aCommon.length) {
      const last = a.lastIndexOf(aCommon[aCommon.length - 1])
      changed = a.some((name, i) => i < last && !inBefore.has(name))
    }
    if (!changed) {
      return { diffs: [], merged: mergedValue(ctx, ctx.after, a) }
    }
    const diff = diffFactory.replaced(ctx.before.path, written(ctx.before), written(ctx.after), ctx)
    return {
      diffs: [diff],
      merged: mergedValue(ctx, ctx.after, a),
      rootMergeMeta: convertDiffToMeta(diff),
      contexts: [ctx],
    } as CompareResult
  }

/** `propertyOrder` (D-04, D-27): appending is no diff, a move, swap or middle insert is one diff. */
export const propertyOrderResolver: CompareResolver = orderListResolver(COLUMN_GROUPS, true)

/** `lifecycleOrder` (D-27): any change of the common sequence of rules is one diff. */
export const lifecycleOrderResolver: CompareResolver = orderListResolver(["lifecycle"], false)

/**
 * Enum labels (D-27): mapped by value, then by position (`labelListMapping`). When the labels both lists hold keep
 * their relative order, nothing here (the walk reports added, removed and edited labels); otherwise one `replace` of
 * the list for the reorder (classified by the node rule), next to the label diffs of `rules()` (the label rules
 * without this resolver).
 */
export const labelListResolver =
  (rules: () => CompareRules): CompareResolver =>
  (ctx) => {
    const b = ctx.before.value
    const a = ctx.after.value
    if (!Array.isArray(b) || !Array.isArray(a)) {
      return
    }
    const { mapped } = equalItemsMapping(b, a, ctx)
    let last = -1
    let reordered = false
    for (let i = 0; i < b.length && !reordered; i++) {
      const j = mapped[i]
      if (j !== undefined) {
        reordered = j < last
        last = j
      }
    }
    if (!reordered) {
      return
    }
    const nested = compareNested(ctx, b, a, { rules: rules() })
    const diff = diffFactory.replaced(ctx.before.path, written(ctx.before), written(ctx.after), ctx)
    return {
      diffs: [diff, ...nested.diffs],
      contexts: [ctx, ...nested.contexts],
      merged: nested.merged,
      rootMergeMeta: convertDiffToMeta(diff),
    } as CompareResult
  }

// ---------------------------------------------------------------------------------------------------------------
// transforms of members

/**
 * A member paired under another key (a rename) whose physical `name` is written on one side only: the other side gets
 * its own key as `name`, so a key-only change (G3, `customerId: {name: customer_id}` to `customer_id`) compares equal,
 * and a physical rename is reported once, by the rename.
 */
export const physicalNameTransform = (before: unknown, after: unknown, ctx?: CompareContext): [unknown, unknown] => {
  if (!ctx || ctx.before.key === ctx.after.key || !isPlainObject(before) || !isPlainObject(after)) {
    return [before, after]
  }
  if (typeof before.name === "string" && after.name === undefined) {
    return [before, { ...after, name: String(ctx.after.key) }]
  }
  if (typeof after.name === "string" && before.name === undefined) {
    return [{ ...before, name: String(ctx.before.key) }, after]
  }
  return [before, after]
}

const ORDER_KEYS = ["propertyOrder", "lifecycleOrder"] as const

/**
 * `propertyOrder` or `lifecycleOrder` written on one side only (G5, D-27; also the one-column order that expansion
 * adds) gives no diff: it is left out of the compared value of the side that has it (the merged value keeps it as
 * written).
 */
export const orderListTransform = (before: unknown, after: unknown): [unknown, unknown] => {
  if (!isPlainObject(before) || !isPlainObject(after)) {
    return [before, after]
  }
  let b = before
  let a = after
  for (const key of ORDER_KEYS) {
    const bOrder = Array.isArray(b[key])
    if (bOrder !== Array.isArray(a[key])) {
      const rest = { ...(bOrder ? b : a) }
      delete rest[key]
      if (bOrder) {
        b = rest
      } else {
        a = rest
      }
    }
  }
  return [b, a]
}

// ---------------------------------------------------------------------------------------------------------------
// composed `compare` slots (a rule has one)

/** Every generic node: pointers and local names follow renames (strings), alternatives (objects). */
export const dbApiGenericResolver: CompareResolver = (ctx) => {
  const b = ctx.before.value
  if (typeof b === "string") {
    return repointedPointerResolver(ctx) ?? localNameResolver(ctx)
  }
  return isPlainObject(b) ? alternativesResolver(ctx) : undefined
}

/** A member of a named map (a column, an index, a constraint): an `id` conflict first, then alternatives (D-19). */
export const dbApiMemberResolver = (removal: (ctx: CompareContext) => DiffType): CompareResolver => {
  const identity = identityConflictResolver(removal)
  return (ctx) => identity(ctx) ?? alternativesResolver(ctx)
}

/**
 * The `compare` resolver of every declaration (a top-level member and a grouped extension member). A declaration rule
 * has one `compare` slot, so the resolvers run in a fixed order (D-19): `refDirectiveResolver` first (a pair with a
 * directive on either side ends there; both directives: the walk compares the `$ref` strings and nothing else runs),
 * then `identityConflictResolver` (an `id` conflict ends the comparison with one `replace`), then
 * `alternativesResolver`.
 */
export const dbApiOwnerResolver = (removal: (ctx: CompareContext) => DiffType = () => breaking): CompareResolver => {
  const identity = identityConflictResolver(removal)
  return (ctx) => {
    if (isDirectiveAt(ctx.before.path, written(ctx.before)) || isDirectiveAt(ctx.after.path, written(ctx.after))) {
      return refDirectiveResolver(ctx)
    }
    return identity(ctx) ?? alternativesResolver(ctx)
  }
}
