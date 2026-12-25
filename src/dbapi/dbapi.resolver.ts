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
  afterKeyPath,
  allRisky,
  annotation,
  breaking,
  nonBreaking,
  risky,
  compareNested,
  convertDiffToMeta,
  createChildContext,
  diffFactory,
  documentEntryRenames,
  lastPointerKey,
  mergedValue,
  mostSevere,
  pointerOfPath,
  renamedReference,
  repointedStringResolver,
  resolveNodeRules,
} from "../core"
import { copySourcePaths } from "../core/sourcePaths"
import { deepCopy, getKeyValue, isPlainObject } from "../utils"
import { providerOf } from "./dbapi.annotate"
import { DBAPI_COLLECTIONS, NAMED_MAPS } from "./dbapi.const"
import { expandCached } from "./dbapi.expand"
import { carryListPairs, equalItemsMapping } from "./dbapi.mapping"
import { recompactOwner } from "./dbapi.merge"
import { COLUMN_MAPS } from "./dbapi.names"
import {
  opaqueType,
  type ParsedType,
  type TypeModel,
  type TypeRelation,
  typeModelOf,
  wrapperChanges,
} from "./dbapi.typemodel"

const COLLECTIONS: ReadonlySet<string | number> = /*#__PURE__*/ new Set(DBAPI_COLLECTIONS)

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
const repointedPointerResolver: CompareResolver = /*#__PURE__*/ repointedStringResolver(pointerTarget)

// lists of local member names (D-15) and the member maps of the owner they name: index `keys` and `include`, constraint
// `fields`, FK `deleteFields`, primary key lists, layout and partitioning terms, `temporal.period`, a lifecycle rule's
// `groupBy` (columns); a routine's or key pattern's `parameterOrder` (parameters); a term written as `{field: x}` holds
// the column name under `field`
const COLUMN_GROUPS = COLUMN_MAPS
const LOCAL_NAME_LISTS: ReadonlyMap<string | number, readonly string[]> = /*#__PURE__*/ new Map<
  string,
  readonly string[]
>([
  ["keys", COLUMN_GROUPS],
  ["fields", COLUMN_GROUPS],
  ["deleteFields", COLUMN_GROUPS],
  ["include", COLUMN_GROUPS],
  ["primaryKey", COLUMN_GROUPS],
  ["orderBy", COLUMN_GROUPS],
  ["clusterBy", COLUMN_GROUPS],
  ["shardBy", COLUMN_GROUPS],
  ["terms", COLUMN_GROUPS],
  ["period", COLUMN_GROUPS],
  ["groupBy", COLUMN_GROUPS],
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
const localNameResolver: CompareResolver = (ctx) => {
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
// Redis key pattern addresses (the classification table, Redis rows)

const PLACEHOLDER = /\{([^{}]*)\}/g

/** Whether a path is the address template of a key pattern (`address` written as a string, or `address.template`). */
const isAddressTemplate = (path: JsonPath): boolean =>
  path[0] === "keyPatterns" &&
  path[2] === "address" &&
  (path.length === 3 || (path.length === 4 && path[3] === "template"))

/** The address template of a key pattern as written (`address` as a string or `{template}`). */
const addressTemplate = (keyPattern: unknown): string | undefined => {
  const address = isPlainObject(keyPattern) ? keyPattern.address : undefined
  const template = isPlainObject(address) ? address.template : address
  return typeof template === "string" ? template : undefined
}

/**
 * An address template with its placeholder names normalized: trimmed and, for a before template (`owner` given), each
 * one renamed with its parameter (`cart:{buyer}` is `cart:{user}` when the parameter `buyer` of the key pattern at
 * `owner` was renamed to `user`).
 */
const normalizedAddress = (ctx: CompareContext, template: string, owner?: JsonPath): string => {
  const renames = owner ? documentEntryRenames(ctx) : undefined
  return template.replace(PLACEHOLDER, (_text, name: string) => {
    const trimmed = name.trim()
    return `{${owner && renames?.size ? renamedMemberName(renames, owner, ["parameters"], trimmed) : trimmed}}`
  })
}

/**
 * Whether the address of the key pattern that owns a node changed, once placeholders renamed with their parameters are
 * normalized (the Redis rows: a parameter added or removed is rated by the address).
 */
export const addressChanged = (ctx: CompareContext): boolean => {
  const bOwner = ownerOf(ctx.before.path)
  const b = addressTemplate(getKeyValue(ctx.before.root, ...bOwner))
  const a = addressTemplate(getKeyValue(ctx.after.root, ...ownerOf(ctx.after.path)))
  if (b === undefined || a === undefined) {
    return b !== a
  }
  return normalizedAddress(ctx, b, bOwner) !== normalizedAddress(ctx, a)
}

/**
 * A key pattern address template (Redis rows): when it differs only by placeholders renamed together with their
 * parameters, it is unchanged (the parameter rename is reported); any other pair is compared by the node's rules.
 */
const addressResolver: CompareResolver = (ctx) => {
  const b = ctx.before.value
  const a = ctx.after.value
  if (typeof b !== "string" || typeof a !== "string" || b === a || !isAddressTemplate(ctx.before.path)) {
    return
  }
  if (normalizedAddress(ctx, b, ownerOf(ctx.before.path)) !== normalizedAddress(ctx, a)) {
    return
  }
  return { diffs: [], merged: mergedValue(ctx, ctx.after, a) }
}

// ---------------------------------------------------------------------------------------------------------------
// durations of lifecycle rules (D-22)

// unit → milliseconds; a Map, so a unit named like an `Object.prototype` member (`constructor`) is unknown
const DURATION_UNITS: ReadonlyMap<string, number> = /*#__PURE__*/ new Map([
  ["ms", 1],
  ["millisecond", 1],
  ["milliseconds", 1],
  ["s", 1000],
  ["second", 1000],
  ["seconds", 1000],
  ["m", 60_000],
  ["minute", 60_000],
  ["minutes", 60_000],
  ["h", 3_600_000],
  ["hour", 3_600_000],
  ["hours", 3_600_000],
  ["d", 86_400_000],
  ["day", 86_400_000],
  ["days", 86_400_000],
  ["w", 604_800_000],
  ["week", 604_800_000],
  ["weeks", 604_800_000],
])

/**
 * A duration `{value, unit}` in milliseconds (D-22), or `undefined` when it is not comparable: a calendar or unknown
 * unit (`months`), a value that is not a finite non-negative number, or another shape.
 */
export const durationMs = (value: unknown): number | undefined => {
  if (!isPlainObject(value) || typeof value.value !== "number" || typeof value.unit !== "string") {
    return
  }
  const factor = DURATION_UNITS.get(value.unit.trim().toLowerCase())
  return factor === undefined || !Number.isFinite(value.value) || value.value < 0 ? undefined : value.value * factor
}

/** Whether a path is the `duration` of a lifecycle rule (`…/lifecycle/<rule>/duration`). */
const isRuleDuration = (path: JsonPath): boolean => path.length >= 5 && path[path.length - 3] === "lifecycle"

/**
 * The `duration` of a lifecycle rule (D-22): durations with fixed units are compared in milliseconds (equal ones give no
 * diff, whatever their units); any other change is one `replace` of the duration, classified by the node rule (shorter
 * or calendar units risky, longer non-breaking).
 */
export const durationResolver: CompareResolver = (ctx) => {
  const b = ctx.before.value
  const a = ctx.after.value
  if (!isPlainObject(b) || !isPlainObject(a) || !isRuleDuration(ctx.before.path)) {
    return dbApiGenericResolver(ctx)
  }
  const bMs = durationMs(b)
  const aMs = durationMs(a)
  if (bMs !== undefined && bMs === aMs) {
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

// a copy of an owner without the keys of its alternative slots (`side` 0: the before keys, 1: the after keys)
const withoutKeys = (owner: Record<string, unknown>, slots: Array<[string, string]>, side: 0 | 1) => {
  const rest = { ...owner }
  for (const slot of slots) {
    delete rest[slot[side]]
  }
  return rest
}

// keys whose values are literal data or vendor payloads (D-41): nothing below them is an owner of alternatives (a
// member of a named map called `default` is a member)
const LITERAL_KEYS: ReadonlySet<string | number> = /*#__PURE__*/ new Set(["default", "$default", "$ext"])
const NAMED_MAP_KEYS: ReadonlySet<string | number> = /*#__PURE__*/ new Set(NAMED_MAPS)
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
const alternativesResolver: CompareResolver = (ctx) => {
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
  const bRest = withoutKeys(b, slots, 0)
  const aRest = withoutKeys(a, slots, 1)
  const nested = compareNested(ctx, bRest, aRest, { rules: nestedRules(ctx.rules) })
  const bWritten = written(before)
  const aWritten = written(after)
  const target = deepCopy(isPlainObject(aWritten) ? aWritten : a) as MetaHolder
  const { metaKey, arrayMeta, normalized } = ctx.session
  let nestedMerged = nested.merged
  let rootMergeMeta = nested.rootMergeMeta
  if (!normalized) {
    // the nested merged value is expanded: its meta below members the written owner holds in compact form is lifted
    // to those members (D-12), as the post-pass does for the whole document; the list pairs the nested comparison
    // recorded for the copies are carried over to the written lists
    const bOwner = withoutKeys(isPlainObject(bWritten) ? bWritten : b, slots, 0)
    const aOwner = withoutKeys(isPlainObject(aWritten) ? aWritten : a, slots, 1)
    carryListPairs(bRest, aRest, bOwner, aOwner)
    const owner = recompactOwner(nestedMerged, bOwner, aOwner, { metaKey, arrayMeta }, rootMergeMeta)
    nestedMerged = owner.merged
    rootMergeMeta = owner.meta
  }
  overlayMeta(nestedMerged, target, metaKey)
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
    ...(rootMergeMeta ? { rootMergeMeta } : {}),
  } as CompareResult
}

// ---------------------------------------------------------------------------------------------------------------
// identity conflict (D-14)

/**
 * Equal keys whose members have different `id`s (D-14): core cannot report a removal and an addition under one key, so
 * the member is one `replace` of the whole declaration, classed as a removal of that kind (`removal`), with the before
 * and after values as written; the merged value is the after member as written with one meta entry on its parent.
 */
const identityConflictResolver =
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
const orderListResolver =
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
export const propertyOrderResolver: CompareResolver = /*#__PURE__*/ orderListResolver(COLUMN_GROUPS, true)

/** `lifecycleOrder` (D-27): any change of the common sequence of rules is one diff. */
export const lifecycleOrderResolver: CompareResolver = /*#__PURE__*/ orderListResolver(["lifecycle"], false)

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

/**
 * The `keys` of an index (T-12): the same terms in another order are one `replace` of the list (classified by the node
 * rule: an index change is non-breaking); any other change is compared item by item.
 */
export const termsOrderResolver: CompareResolver = (ctx) => {
  const b = ctx.before.value
  const a = ctx.after.value
  const path = ctx.before.path
  if (!Array.isArray(b) || !Array.isArray(a) || b.length !== a.length || path[path.length - 3] !== "indexes") {
    return dbApiGenericResolver(ctx)
  }
  const { mapped } = equalItemsMapping(b, a, ctx)
  let reordered = false
  for (let i = 0; i < b.length; i++) {
    const j = mapped[i]
    if (j === undefined) {
      return
    }
    reordered ||= j !== i
  }
  if (!reordered) {
    return
  }
  const diff = diffFactory.replaced(path, written(ctx.before), written(ctx.after), ctx)
  return {
    diffs: [diff],
    merged: mergedValue(ctx, ctx.after, a),
    rootMergeMeta: convertDiffToMeta(diff),
    contexts: [ctx],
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
// types (D-16, D-21): the type model of the provider, local type pointers resolved first

// descriptor positions of a `type` key: a member of `properties` / `systemFields` / `parameters`, a nested descriptor
// (`items`, `subtype`, `keyType`, `valueType`), a routine's `returns` or aggregate `inputs` item, a domain, sequence or
// type declaration; never `database.type`, `components` (JSON Schema) or a vendor payload (`$ext`, `$definition`, …)
const DESCRIPTOR_MAPS: ReadonlySet<string | number> = /*#__PURE__*/ new Set([
  "properties",
  "systemFields",
  "parameters",
])
const NESTED_DESCRIPTORS: ReadonlySet<string | number> = /*#__PURE__*/ new Set([
  "items",
  "subtype",
  "keyType",
  "valueType",
  "returns",
])
const TYPE_DECLARATIONS: ReadonlySet<string | number> = /*#__PURE__*/ new Set(["domains", "sequences", "types"])

/** Whether a path is the `type` of a type descriptor (D-16). */
const isTypePosition = (path: JsonPath): boolean => {
  const n = path.length
  if (n < 3 || path[n - 1] !== "type" || path[0] === "components" || path[0] === "database") {
    return false
  }
  for (let i = 1; i < n - 1; i++) {
    const key = path[i]
    if (typeof key === "string" && key.startsWith("$") && !DESCRIPTOR_MAPS.has(path[i - 1])) {
      return false
    }
  }
  const owner = path[n - 2]
  const holder = path[n - 3]
  return (
    (n >= 4 && DESCRIPTOR_MAPS.has(holder)) ||
    NESTED_DESCRIPTORS.has(owner) ||
    holder === "inputs" ||
    (n === 3 && TYPE_DECLARATIONS.has(path[0]))
  )
}

// a domain whose base is another domain: at most this many hops (D-18 recursion guard)
const MAX_POINTER_DEPTH = 8
const REF_ERRORS = "dbapi.typeRefErrors"

// one `ref` error per unresolvable pointer and document (D-16, § Error handling)
const reportMissingPointer = (ctx: CompareContext, side: "before" | "after", pointer: string) => {
  const { session } = ctx
  let reported = session.caches.get(REF_ERRORS) as Set<string> | undefined
  if (!reported) {
    reported = new Set()
    session.caches.set(REF_ERRORS, reported)
  }
  const key = `${side}\u0000${pointer}`
  if (reported.has(key)) {
    return
  }
  reported.add(key)
  session.report({
    kind: "ref",
    message: `Cannot resolve type pointer: ${pointer}`,
    path: ctx[side].path,
    scope: ctx.scope,
  })
}

/**
 * The parsed type of one side: a local pointer (`#/…`) is resolved first, to the label set of an enum, the base type
 * of a domain (through chains of domains), or an opaque type for any other declaration (a composite type, compared by
 * pointer); an unresolvable local pointer is reported once and compared as text. An external pointer (with a file
 * part) is text (D-36, D-41).
 */
const sideType = (
  ctx: CompareContext,
  side: "before" | "after",
  model: TypeModel,
  text: string,
  depth = 0,
): ParsedType | undefined => {
  if (!text.startsWith("#/")) {
    return model.parse(text)
  }
  const { root } = ctx[side]
  const target = ctx.session.resolveRef(side, root, text)
  if (!target) {
    reportMissingPointer(ctx, side, text)
    return
  }
  const [collection] = target.path
  if (target.path.length !== 2 || (collection !== "enums" && collection !== "domains")) {
    return opaqueType(text)
  }
  let expanded: unknown
  try {
    expanded = expandCached(ctx.session, root, target.path, target.value)
  } catch {
    return opaqueType(text)
  }
  if (collection === "enums") {
    return model.parse(expanded) ?? opaqueType(text)
  }
  const base = isPlainObject(expanded) ? expanded.type : undefined
  return typeof base === "string" && depth < MAX_POINTER_DEPTH
    ? sideType(ctx, side, model, base, depth + 1)
    : opaqueType(text)
}

// classes of the relations (§ Type model, D-17): widen non-breaking; narrow, shift, unknown risky; cross breaking
export const RELATION_CLASS: Record<Exclude<TypeRelation, "equal">, DiffType> = {
  widen: nonBreaking,
  narrow: risky,
  shift: risky,
  unknown: risky,
  cross: breaking,
}

// the words of the relations in descriptions (D-31)
const RELATION_WORDS: Record<Exclude<TypeRelation, "equal">, string> = {
  widen: "widened",
  narrow: "narrowed",
  shift: "converted",
  cross: "different type family",
  unknown: "unknown type",
}

// the relation word of each type diff, by the context it was created with (read by the annotate hook)
const typeWords = new WeakMap<CompareContext, string>()

/** The relation word of a type diff (`widened`, `different type family`, …), by the context of the diff. */
export const typeChangeWord = (ctx: CompareContext): string | undefined => typeWords.get(ctx)

// the word of a ClickHouse wrapper change with an equal inner type (D-21)
const wrapperWord = (b: ParsedType, a: ParsedType): string => {
  const changes = wrapperChanges(b, a)
  if (changes.topNullableRemoved || changes.nestedNullableRemoved) {
    return "Nullable removed"
  }
  if (changes.topNullableAdded || changes.nestedNullableAdded) {
    return "Nullable added"
  }
  return "storage encoding changed"
}

// the `nullable` flag of the descriptor that holds a `type`
const nullableFlag = (node: NodeContext): boolean => {
  const owner = node.up?.value
  return isPlainObject(owner) && owner.nullable === true
}

const stricter = (a: DiffType | undefined, b: DiffType | undefined): DiffType | undefined =>
  a === undefined ? b : b === undefined ? a : mostSevere([a, b])

/**
 * ClickHouse wrappers (D-21) at every nesting level: `LowCardinality` added or removed is non-breaking (storage
 * encoding only); `Nullable` added is non-breaking (D-34), removed is risky (stored NULLs become default values, D-09).
 * A top-level `Nullable` change whose descriptor `nullable` flag changes with it is reported by the flag (no class
 * here). `undefined` when no wrapper changed.
 */
const wrapperClass = (ctx: CompareContext, b: ParsedType, a: ParsedType): DiffType | undefined => {
  const changes = wrapperChanges(b, a)
  const byFlag = nullableFlag(ctx.before) !== nullableFlag(ctx.after)
  let type: DiffType | undefined
  if (changes.lowCardinality || changes.nestedNullableAdded || (changes.topNullableAdded && !byFlag)) {
    type = nonBreaking
  }
  if (changes.nestedNullableRemoved || (changes.topNullableRemoved && !byFlag)) {
    type = risky
  }
  return type
}

// both texts are written types (no pointer): the model's cached relation of the texts (D-33)
const isTypeText = (text: string): boolean => !text.includes("#/")

// ---------------------------------------------------------------------------------------------------------------
// shared-type fan-out (D-18, R-06)

// a pointer at an enum, a domain or a composite type of the same document (no file part, D-36)
const TYPE_POINTER = /^#\/(?:enums|domains|types)\//
const TYPE_COLLECTIONS: ReadonlySet<string | number> = /*#__PURE__*/ new Set(["enums", "domains", "types"])

/**
 * The root rule's `stringReference` (D-18): a string naming an enum, a domain or a type of the same document, whatever
 * its key (`type: "#/enums/x"`, a compact column `state: "#/enums/x"`, `items: "#/domains/d"`, a compact domain), so
 * a subtree that uses a changed declaration is walked. Other pointers are not followed.
 */
export const typePointer = (_key: string | number, value: string): string | undefined =>
  // the first character first: this runs for every equal string of every subtree the unchanged check scans
  value.charCodeAt(0) === 35 && TYPE_POINTER.test(value) ? value : undefined

const FAN_OUT = "dbapi.fanOut"

// a declaration compared at its own position, once per pointer pair and session (unless a cycle was cut inside it)
interface DeclarationResult {
  diffs: Diff[]
  contexts: CompareContext[]
}

interface FanOutState {
  // per pointer pair and remaining depth
  results: Map<string, DeclarationResult>
  // comparisons ended by the cycle guard: a result computed while one happened depends on the declarations being
  // compared higher up, and is not cached (a depth cut depends only on the remaining depth, which is in the key)
  cutoffs: number
  // the pointer hops from the usage the walk is at (0) to the declaration being compared
  depth: number
}

const fanOutState = (ctx: CompareContext): FanOutState => {
  let state = ctx.session.caches.get(FAN_OUT) as FanOutState | undefined
  if (!state) {
    state = { results: new Map(), cutoffs: 0, depth: 0 }
    ctx.session.caches.set(FAN_OUT, state)
  }
  return state
}

// the declaration a type pointer names (`#/enums/x`, `#/domains/d`, `#/types/t`), resolved in the side's document
const declarationTarget = (ctx: CompareContext, side: "before" | "after", pointer: string) => {
  if (!TYPE_POINTER.test(pointer)) {
    return
  }
  const target = ctx.session.resolveRef(side, ctx[side].root, pointer)
  return target && target.path.length === 2 && TYPE_COLLECTIONS.has(target.path[0]) ? target : undefined
}

// the pointer of the type declaration a node is in (a domain based on another domain), if any
const enclosingDeclaration = (path: JsonPath): string | undefined =>
  path.length > 2 && TYPE_COLLECTIONS.has(path[0]) ? pointerOfPath(path.slice(0, 2)) : undefined

// the declaration node of one side: the target at its own position, as the walk of its collection reaches it
const declarationNode = (
  ctx: CompareContext,
  side: "before" | "after",
  path: JsonPath,
  value: unknown,
): NodeContext => {
  const { root } = ctx[side]
  return {
    path,
    key: path[path.length - 1],
    value,
    parent: getKeyValue(root, ...path.slice(0, -1)),
    root,
    up: undefined,
    scope: ctx.scope,
    source: value,
    origin: undefined,
    kind: undefined,
  }
}

/**
 * The comparison of a declaration at its own position, with its own rules (expansion, identity, alternatives): the
 * diffs it reports there, with its classes and descriptions. A declaration written as a list (a compact enum) is
 * compared in its expanded form, as its collection's transform gives it.
 */
const compareDeclaration = (
  ctx: CompareContext,
  bTarget: { path: JsonPath; value: unknown; document: unknown; ref: string },
  aTarget: { path: JsonPath; value: unknown; document: unknown; ref: string },
): DeclarationResult => {
  const { session } = ctx
  const [collection] = bTarget.path
  const rootRules = ctx.options.rules as CompareRules | undefined
  const collectionRules = resolveNodeRules(rootRules, collection, [collection], undefined)
  const rules = resolveNodeRules(collectionRules, bTarget.path[1], bTarget.path, bTarget.value) ?? ctx.rules
  const side = (node: "before" | "after", target: typeof bTarget) =>
    Array.isArray(target.value) ? expandCached(session, ctx[node].root, target.path, target.value) : target.value
  const bValue = side("before", bTarget)
  const aValue = side("after", aTarget)
  const declCtx: CompareContext = {
    ...ctx,
    before: declarationNode(ctx, "before", bTarget.path, bValue),
    after: declarationNode(ctx, "after", aTarget.path, aValue),
    rules,
  }
  const nested = compareNested(declCtx, bValue, aValue, {
    rules,
    targets: session.sourcePaths ? { before: bTarget, after: aTarget } : undefined,
  })
  return { diffs: nested.diffs, contexts: nested.contexts }
}

/**
 * A declaration's diffs reported at a usage (D-18, R-06, as the `$ref` result cache re-bases a target's diffs onto a
 * usage): each diff of the declaration (`depth` = the length of its path) gets the usage path, the declaration path as
 * `origin`, the same class, and the declaration's description followed by the usage (`dbApiAnnotateHook`); its context
 * stays the declaration's, so `sourcePaths` point at the written declaration (the enum label). Annotations are reported
 * at the declaration only (POLICY-57). The usage node keeps the pointer as written and one `replace` meta entry with
 * the most severe class.
 */
const reportAtUsage = (ctx: CompareContext, result: DeclarationResult, depth: number, merged: unknown) => {
  const { session } = ctx
  const { annotateHook } = session
  const prefix = afterKeyPath(ctx.before.path, ctx.before.path, ctx.after.path) ?? ctx.before.path
  const diffs: Diff[] = []
  const contexts: CompareContext[] = []
  const types: DiffType[] = []
  for (let i = 0; i < result.diffs.length; i++) {
    const diff = result.diffs[i]
    if (diff.type === annotation) {
      continue
    }
    const dctx = result.contexts[i]
    // a diff this declaration reports for a declaration it uses in turn: already at a usage path inside it (longer
    // than its origin, see `dbApiAnnotateHook`), after keys included; else a diff of this declaration (its path at
    // the declaration with before keys, the after keys of a renamed entry in its `origin` or from its context)
    const nested = diff.origin !== undefined && diff.path.length > diff.origin.before.length
    const origin = diff.origin ?? {
      before: diff.path,
      after: afterKeyPath(diff.path, dctx.before.path, dctx.after.path) ?? diff.path,
    }
    const tail = nested ? diff.path.slice(depth) : origin.after.slice(depth)
    const { description: _description, ...rest } = diff
    const usage: Diff = { ...rest, path: [...prefix, ...tail], origin }
    if (session.sourcePaths) {
      copySourcePaths(session, diff, usage)
    }
    const description = annotateHook?.(usage, dctx)
    if (description) {
      usage.description = description
    }
    session.diffCount++
    diffs.push(usage)
    contexts.push(dctx)
    types.push(diff.type)
  }
  if (!diffs.length) {
    return { diffs, merged }
  }
  return {
    diffs,
    contexts,
    merged,
    rootMergeMeta: { action: "replace", type: mostSevere(types) },
  } as CompareResult
}

/**
 * The pointer branch of the `type` resolver (D-18): a pointer that names the same enum, domain or composite type on
 * both sides (or a renamed one, D-07) is compared through the declaration's content, reported at this usage
 * (`reportAtUsage`). Recursion guard: a declaration already being compared higher up (a cycle of domains) or the
 * declaration this node is in ends with no diff here; so does a declaration more than `MAX_POINTER_DEPTH` pointer hops
 * from the usage the walk is at (counted from each usage, so the result does not depend on the order of the walk). `undefined` when the
 * pointers name different declarations or no declaration (the type model relates them).
 */
const typeFanOut = (ctx: CompareContext, b: string, a: string): CompareResult | undefined => {
  if (b !== a && renamedReference(ctx, b) !== a) {
    return
  }
  const bTarget = declarationTarget(ctx, "before", b)
  const aTarget = declarationTarget(ctx, "after", a)
  if (!bTarget || !aTarget || bTarget.path[0] !== aTarget.path[0]) {
    return
  }
  const { session } = ctx
  const state = fanOutState(ctx)
  const merged = mergedValue(ctx, ctx.after, a)
  const bRef = pointerOfPath(bTarget.path)
  const aRef = pointerOfPath(aTarget.path)
  const stack = session.refStack
  const bOuter = enclosingDeclaration(ctx.before.path)
  const aOuter = enclosingDeclaration(ctx.after.path)
  if (stack.before.has(bRef) || stack.after.has(aRef) || bOuter === bRef || aOuter === aRef) {
    state.cutoffs++
    return { diffs: [], merged }
  }
  if (state.depth >= MAX_POINTER_DEPTH) {
    return { diffs: [], merged }
  }
  const key = `${bRef}|${aRef}|${state.depth}`
  let result = state.results.get(key)
  if (!result) {
    const pushed: Array<["before" | "after", string]> = []
    const push = (side: "before" | "after", ref: string | undefined) => {
      if (ref !== undefined && !stack[side].has(ref)) {
        stack[side].add(ref)
        pushed.push([side, ref])
      }
    }
    push("before", bRef)
    push("after", aRef)
    push("before", bOuter)
    push("after", aOuter)
    const cutoffs = state.cutoffs
    state.depth++
    try {
      result = compareDeclaration(ctx, bTarget, aTarget)
    } finally {
      state.depth--
      for (const [side, ref] of pushed) {
        stack[side].delete(ref)
      }
    }
    if (state.cutoffs === cutoffs) {
      state.results.set(key, result)
    }
  }
  return reportAtUsage(ctx, result, bTarget.path.length, merged)
}

/**
 * The `type` of a descriptor (D-16): a pointer that names the same enum, domain or composite type on both sides (or a
 * renamed one) reports the declaration's changes here (D-18); another pointer that follows a rename is unchanged (D-07);
 * otherwise both texts are parsed by the provider's type model (pointers resolved first) and related: `equal` gives no
 * diff, any other relation one `replace` classified by the relation. Any other node keeps the generic resolver.
 */
export const typeCompareResolver: CompareResolver = (ctx) => {
  const b = ctx.before.value
  const a = ctx.after.value
  if (
    typeof b !== "string" ||
    typeof a !== "string" ||
    (b === a && !TYPE_POINTER.test(b)) ||
    !isTypePosition(ctx.before.path)
  ) {
    return dbApiGenericResolver(ctx)
  }
  const fanOut = typeFanOut(ctx, b, a)
  if (fanOut) {
    return fanOut
  }
  if (b === a) {
    return dbApiGenericResolver(ctx)
  }
  const repointed = repointedPointerResolver(ctx)
  if (repointed) {
    return repointed
  }
  const model = typeModelOf(providerOf(ctx.before.root))
  const bType = sideType(ctx, "before", model, b)
  const aType = sideType(ctx, "after", model, a)
  const relation =
    isTypeText(b) && isTypeText(a) ? model.relateText(b, a) : bType && aType ? model.relate(bType, aType) : "unknown"
  // the class of the relation, raised by a wrapper change (D-09: data loss never lowers a class)
  const type = stricter(
    relation === "equal" ? undefined : RELATION_CLASS[relation],
    bType && aType ? wrapperClass(ctx, bType, aType) : undefined,
  )
  if (!type) {
    return { diffs: [], merged: mergedValue(ctx, ctx.after, a) }
  }
  const scoped: CompareContext = { ...ctx, rules: { ...ctx.rules, $: [nonBreaking, breaking, type] } }
  typeWords.set(
    scoped,
    relation !== "equal"
      ? RELATION_WORDS[relation]
      : bType && aType
        ? wrapperWord(bType, aType)
        : RELATION_WORDS.unknown,
  )
  const diff = diffFactory.replaced(ctx.before.path, b, a, scoped)
  return {
    diffs: [diff],
    merged: mergedValue(ctx, ctx.after, a),
    rootMergeMeta: convertDiffToMeta(diff),
    contexts: [scoped],
  } as CompareResult
}

// ---------------------------------------------------------------------------------------------------------------
// composed `compare` slots (a rule has one)

/**
 * Every generic node: pointers, local names and key pattern address placeholders follow renames (strings),
 * alternatives (objects).
 */
export const dbApiGenericResolver: CompareResolver = (ctx) => {
  const b = ctx.before.value
  if (typeof b === "string") {
    return repointedPointerResolver(ctx) ?? localNameResolver(ctx) ?? addressResolver(ctx)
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
