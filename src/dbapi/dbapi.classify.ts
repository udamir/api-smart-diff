import type { JsonPath } from "json-crawl"
import type { ClassifyTuple, CompareContext, DiffType, NodeContext } from "../types"
import { annotation, breaking, mostSevere, nonBreaking, risky } from "../core"
import { isPlainObject } from "../utils"
import { providerGroup, providerOf } from "./dbapi.annotate"
import { DBAPI_COLLECTIONS, NAMED_MAPS } from "./dbapi.const"
import { foreignKeyMove } from "./dbapi.fk"
import { expressionPayload, isColumnMap, physicalName, valueAtDepth } from "./dbapi.names"
import { addressChanged, durationMs, RELATION_CLASS } from "./dbapi.resolver"
import { type TypeRelation, typeModelOf } from "./dbapi.typemodel"

/**
 * What a member of a named map is, for the rename and the identity-conflict classes (D-05, D-25, D-35): a top-level
 * declaration, an extension entry, a column or field, an index, a constraint (unique, check, primary key, foreign key),
 * a lifecycle rule, a policy, a parameter, or another member (generic).
 */
export type MemberKind =
  | "declaration"
  | "extension"
  | "property"
  | "index"
  | "constraint"
  | "lifecycle"
  | "policy"
  | "parameter"
  | "other"

/** Collections of objects that reads name (D-25): their removal and rename are breaking (D-02, D-05). */
const READ_NAMED: ReadonlySet<string | number> = /*#__PURE__*/ new Set([
  "tables",
  "views",
  "materializedViews",
  "foreignTables",
  "collections",
  "keyPatterns",
  "enums",
  "domains",
  "types",
  "namespaces",
])

// a MongoDB text index or a Redis search index (an index under a key pattern): queries name it (D-35); a `text` method
// of another provider is an ordinary index. `depth` is the path length of the index (default: the node itself)
const isNamedIndex = (ctx: CompareContext, depth = ctx.before.path.length): boolean => {
  if (ctx.before.path[0] === "keyPatterns") {
    return true
  }
  if (providerGroup(ctx.before.root) !== "mongodb") {
    return false
  }
  const text = (value: unknown) => isPlainObject(value) && value.method === "text"
  return text(valueAtDepth(ctx.before, depth)) || text(valueAtDepth(ctx.after, depth))
}

// a multi-prefix Redis search index (`extensions.searchIndexes`, SPEC; `FT.SEARCH` names it, D-35)
const isSearchIndexExtension = (ctx: CompareContext): boolean =>
  ctx.before.path[0] === "extensions" && ctx.before.path[1] === "searchIndexes"

/** The class of a rename of a member of this kind, paired by `id` or inferred (D-05, D-25, D-35). */
const renameClass = (kind: MemberKind, ctx: CompareContext): DiffType => {
  switch (kind) {
    case "declaration":
      return READ_NAMED.has(ctx.before.path[0]) ? breaking : risky
    case "extension":
      return isSearchIndexExtension(ctx) ? breaking : risky
    case "property":
      return breaking
    case "index":
      return isNamedIndex(ctx) ? breaking : nonBreaking
    case "constraint":
    case "lifecycle":
    case "policy":
      return nonBreaking
    case "parameter":
      // a Redis key pattern parameter renamed with its placeholder: the keys stay the same
      return ctx.before.path[0] === "keyPatterns" ? nonBreaking : risky
    default:
      return risky
  }
}

/**
 * The class of a member of this kind replaced by another with the same key and a different `id` (D-14): a removal of
 * that kind (breaking for objects reads name, D-02; by role otherwise, D-35).
 */
export const removalClass =
  (kind: MemberKind) =>
  (ctx: CompareContext): DiffType => {
    switch (kind) {
      case "index":
        return isNamedIndex(ctx) ? breaking : nonBreaking
      case "constraint":
      case "lifecycle":
      case "policy":
        return nonBreaking
      default:
        return breaking
    }
  }

/**
 * The classify tuple of a member of a named map: add and remove are rated per kind and position (`dbApiClassify`); the
 * replace slot, which core also reads for a `rename` (a member paired under another key), gives the rename class:
 * non-breaking when the effective physical name (`name ?? key`) is the same on both sides, whatever the pairing method
 * (SPEC item 2: a key-only change, G3), else per kind; a replace under the same key is rated per position.
 */
export const memberClassify = (kind: MemberKind): ClassifyTuple => [
  (ctx) => facetClass("add", ctx),
  (ctx) => facetClass("remove", ctx),
  (ctx) => {
    const { before, after } = ctx
    if (before.key === after.key) {
      return facetClass("replace", ctx)
    }
    return physicalName(before.value, before.key) === physicalName(after.value, after.key)
      ? nonBreaking
      : renameClass(kind, ctx)
  },
]

/**
 * `propertyOrder` (D-04, D-27): a move, swap or middle insert changes `SELECT *` positions (risky); collections and key
 * patterns have no positional reads (annotation).
 */
export const propertyOrderClassify: ClassifyTuple = [
  nonBreaking,
  breaking,
  (ctx) => (ctx.before.path[0] === "collections" || ctx.before.path[0] === "keyPatterns" ? annotation : risky),
]

/** `lifecycleOrder` (D-27): which rule applies first changes (risky). */
export const lifecycleOrderClassify: ClassifyTuple = [nonBreaking, breaking, risky]

// ---------------------------------------------------------------------------------------------------------------
// the reader classes of the classification table (D-01, D-09, D-17, D-34, D-35, D-37, D-38)

/**
 * The class of a change from its reader effect and whether it can lose data (D-17): data loss raises the reader class
 * to at least risky and never lowers it (D-09).
 */
export const readerClass = (reader: DiffType, loss: boolean): DiffType => (loss ? mostSevere([reader, risky]) : reader)

type Action = "add" | "remove" | "replace"

// the value a change leaves: the after value of an add or replace, nothing for a removal
const afterOf = (action: Action, ctx: CompareContext): unknown => (action === "remove" ? undefined : ctx.after.value)

/** The generic fallback (D-08, D-26): added non-breaking, removed breaking, changed risky. */
const fallback = (action: Action): DiffType => (action === "add" ? nonBreaking : action === "remove" ? breaking : risky)

// adding a constraint makes existing rows validate (data loss, D-37); removing one lets more values be read (D-34)
const constraintClass = (action: Action): DiffType =>
  action === "remove" ? readerClass(nonBreaking, false) : readerClass(nonBreaking, true)

// a flag that makes existing rows validate when it becomes true (`unique`, `primaryKey`, `nullsNotDistinct`)
const tighteningFlag = (action: Action, ctx: CompareContext): DiffType =>
  readerClass(nonBreaking, afterOf(action, ctx) === true)

// `nullable`: NULLs may be read when it becomes true (D-34); setting NOT NULL makes stored NULLs change (D-09)
const nullableClass = (action: Action, ctx: CompareContext): DiffType =>
  readerClass(nonBreaking, afterOf(action, ctx) !== true)

const DATA_LOSS_ACTIONS: ReadonlySet<string> = /*#__PURE__*/ new Set(["CASCADE", "SET NULL", "SET DEFAULT"])
// `onDelete` / `onUpdate`: an action that deletes or clears child rows on a parent change (D-09)
const referentialAction = (action: Action, ctx: CompareContext): DiffType => {
  const value = afterOf(action, ctx)
  return readerClass(nonBreaking, typeof value === "string" && DATA_LOSS_ACTIONS.has(value.trim().toUpperCase()))
}

// `persistence`: unlogged and temporary data does not survive a crash or the session (D-09)
const persistenceClass = (value: unknown): DiffType =>
  readerClass(nonBreaking, typeof value === "string" && value !== "permanent" && value !== "logged")

// `rowSecurity` (`{mode}` expanded): enabled or forced may hide rows from reads (risky); disabled shows more (D-34)
const rowSecurityClass = (value: unknown): DiffType => {
  const mode = isPlainObject(value) ? value.mode : value
  return mode === undefined || mode === "disabled" || mode === false ? nonBreaking : risky
}

// a computed `generation` replaces stored values (D-09); an identity changes only later writes
const isComputed = (value: unknown): boolean => isPlainObject(value) && value.kind === "computed"
const generationClass = (action: Action, ctx: CompareContext, inner: JsonPath): DiffType => {
  if (!inner.length) {
    return action === "remove" ? nonBreaking : readerClass(nonBreaking, isComputed(ctx.after.value))
  }
  const generation = (side: NodeContext): unknown => {
    let node: NodeContext | undefined = side
    for (let i = 0; i < inner.length && node; i++) {
      node = node.up
    }
    return node?.value
  }
  const computed = isComputed(generation(ctx.before)) || isComputed(generation(ctx.after))
  return readerClass(nonBreaking, computed)
}

const DATABASE_RISKY: ReadonlySet<string | number> = /*#__PURE__*/ new Set([
  "encoding",
  "collation",
  "type",
  "language",
])
const MATERIALIZATION_KEYS: ReadonlySet<string | number> = /*#__PURE__*/ new Set([
  "withData",
  "refresh",
  "materialization",
])
const FK_OPTIONS: ReadonlySet<string | number> = /*#__PURE__*/ new Set([
  "match",
  "deferrable",
  "initially",
  "name",
  "id",
])
const COLLECTION_SET: ReadonlySet<string | number> = /*#__PURE__*/ new Set(DBAPI_COLLECTIONS)

// `defaultNamespace` moves every declaration without its own `namespace` (D-38); a namespace declaration is not inside
// a namespace, so the `namespaces` collection never counts
const unqualified = (root: unknown): boolean => {
  if (!isPlainObject(root)) {
    return false
  }
  for (const collection of READ_NAMED) {
    if (collection === "namespaces") {
      continue
    }
    const map = root[collection as string]
    if (!isPlainObject(map)) {
      continue
    }
    for (const key of Object.keys(map)) {
      const member = map[key]
      if (!isPlainObject(member) || typeof member.namespace !== "string") {
        return true
      }
    }
  }
  return false
}

/** `database` facets (D-10, D-28, D-38). */
const databaseClass = (action: Action, ctx: CompareContext, rest: JsonPath): DiffType => {
  const key = rest[0]
  if (key === undefined) {
    return fallback(action)
  }
  if (key === "name" || key === "catalog") {
    return breaking
  }
  if (key === "defaultNamespace") {
    return unqualified(ctx.before.root) || unqualified(ctx.after.root) ? breaking : nonBreaking
  }
  if (key === "version") {
    return nonBreaking
  }
  if (DATABASE_RISKY.has(key)) {
    return risky
  }
  return fallback(action)
}

// the constraint a node of `constraints` belongs to: `constraints/primaryKey` for a single primary key
// (`{fields: [...]}` expanded), `constraints/<group>/<name>` otherwise
const constraintDepth = (ctx: CompareContext, at: number): number => {
  const path = ctx.before.path
  if (path[at + 1] !== "primaryKey") {
    return at + 3
  }
  // the `primaryKey` node of either side
  const single = (side: NodeContext): boolean => {
    let node: NodeContext | undefined = side
    while (node && node.path.length > at + 2) {
      node = node.up
    }
    return (
      node !== undefined && node.path.length === at + 2 && isPlainObject(node.value) && Array.isArray(node.value.fields)
    )
  }
  return single(ctx.before) || single(ctx.after) ? at + 2 : at + 3
}

/** Facets of a constraint (primary key, unique, check) inside `constraints` (D-34, D-35, D-37). */
const constraintFacet = (action: Action, ctx: CompareContext, at: number): DiffType => {
  const path = ctx.before.path
  const depth = constraintDepth(ctx, at)
  if (path.length <= depth) {
    return constraintClass(action)
  }
  const key = path[path.length - 1]
  if (path.length === depth + 1 && key === "nullsNotDistinct") {
    return tighteningFlag(action, ctx)
  }
  if (path.length === depth + 1 && (key === "name" || key === "id")) {
    return nonBreaking
  }
  // members, expressions and other options: existing rows may violate the changed constraint (D-09)
  return risky
}

/** Facets of a foreign key under `foreignKeys/<name>` (D-29, D-35). */
const foreignKeyFacet = (action: Action, ctx: CompareContext, at: number): DiffType => {
  const path = ctx.before.path
  if (path.length <= at + 1) {
    // the whole map: one class for its members
    return constraintClass(action)
  }
  if (path.length === at + 2) {
    if (action === "replace") {
      return risky
    }
    return foreignKeyMove(ctx, action === "add" ? "after" : "before") ? nonBreaking : constraintClass(action)
  }
  const key = path[at + 2]
  if (key === "onDelete" || key === "onUpdate") {
    return path.length === at + 3 ? referentialAction(action, ctx) : risky
  }
  if (FK_OPTIONS.has(key)) {
    return nonBreaking
  }
  // targets, sources, `deleteFields`: existing rows may violate the changed constraint
  return risky
}

// a MongoDB index with a TTL (`$ext.expireAfterSeconds`, D-20)
const hasTtl = (ctx: CompareContext, index: Record<string, unknown>): boolean => {
  const ext = expressionPayload(index.$ext)
  return providerGroup(ctx.before.root) === "mongodb" && isPlainObject(ext) && ext.expireAfterSeconds !== undefined
}

/** Facets of an index under `indexes/<name>` (D-35): performance only, unless it becomes unique or deletes data. */
const indexFacet = (action: Action, ctx: CompareContext, at: number): DiffType => {
  const path = ctx.before.path
  if (path.length <= at + 1) {
    const map = afterOf(action, ctx)
    const unique =
      isPlainObject(map) && Object.values(map).some((index) => isPlainObject(index) && index.unique === true)
    return action === "remove" ? nonBreaking : readerClass(nonBreaking, unique)
  }
  if (path.length === at + 2) {
    if (action === "add") {
      // a unique index build, or a MongoDB TTL index that deletes documents (D-09, D-37)
      const index = ctx.after.value
      return readerClass(nonBreaking, isPlainObject(index) && (index.unique === true || hasTtl(ctx, index)))
    }
    return action === "remove" ? removalClass("index")(ctx) : nonBreaking
  }
  const key = path[at + 2]
  if (path.length === at + 3 && (key === "unique" || key === "nullsNotDistinct")) {
    return tighteningFlag(action, ctx)
  }
  // the keys of a MongoDB text index or a Redis search index: searches read other fields
  if ((key === "keys" || key === "$keys") && isNamedIndex(ctx, at + 2)) {
    return risky
  }
  return nonBreaking
}

/** Facets of a column, field or domain descriptor (`rest` after the descriptor). */
const descriptorFacet = (action: Action, ctx: CompareContext, rest: JsonPath): DiffType | undefined => {
  const key = rest[0]
  switch (key) {
    case "nullable":
      return rest.length === 1 ? nullableClass(action, ctx) : risky
    case "unique":
    case "primaryKey":
      return rest.length === 1 ? tighteningFlag(action, ctx) : risky
    case "default":
    case "$default":
    case "defaultSequence":
      return nonBreaking
    case "generation":
      return generationClass(action, ctx, rest.slice(1))
    case "collation":
      return risky
    case "required":
      // a field made optional may be absent (D-34); made required, later writes are rejected (D-37)
      return rest.length === 1 ? nonBreaking : risky
    case "serialization":
      return serializationClass(ctx, ctx.before.path.length - rest.length)
    case "foreignKeys":
      return foreignKeyFacet(action, ctx, ctx.before.path.length - rest.length)
    default:
      return
  }
}

const NAMED_MAP_KEYS: ReadonlySet<string | number> = /*#__PURE__*/ new Set(NAMED_MAPS)
const CONSTRAINT_GROUPS: ReadonlySet<string | number> = /*#__PURE__*/ new Set(["unique", "checks", "primaryKey"])

// the first position of the field `key` in a declaration path: a segment that is not the name of a member of a named
// map (a column called `checks` is a column)
const fieldIndex = (path: JsonPath, key: string): number => {
  for (let i = 2; i < path.length; i++) {
    if (path[i] === key && !NAMED_MAP_KEYS.has(path[i - 1])) {
      return i
    }
  }
  return -1
}

// a member of a named map: a column, an index, a foreign key, a named constraint, a rule, a parameter
const isNamedMemberPath = (path: JsonPath): boolean => {
  const n = path.length
  return (
    n >= 4 && (NAMED_MAP_KEYS.has(path[n - 2]) || (CONSTRAINT_GROUPS.has(path[n - 2]) && path[n - 3] === "constraints"))
  )
}

// ---------------------------------------------------------------------------------------------------------------
// ClickHouse, MongoDB and Redis rows of the classification table

// the class of a type relation (§ Type model): equal values give nothing to rate
const classOfRelation = (relation: TypeRelation): DiffType =>
  relation === "equal" ? nonBreaking : RELATION_CLASS[relation]

/**
 * `layout` (ClickHouse rows): the sorting key `orderBy` decides which rows merge engines merge (risky); the
 * `primaryKey` is a sparse index (non-breaking); other layout keys keep the fallback.
 */
const layoutClass = (action: Action, ctx: CompareContext, at: number): DiffType => {
  const key = ctx.before.path[at + 1]
  if (key === undefined || key === "orderBy") {
    return risky
  }
  return key === "primaryKey" ? nonBreaking : fallback(action)
}

// lifecycle actions that delete or rewrite stored data (D-09, D-37)
const DATA_LOSS_RULES: ReadonlySet<unknown> = /*#__PURE__*/ new Set(["delete", "expire", "aggregate"])
/** Whether a lifecycle rule deletes or rewrites data (`action: delete`, `expire`, `aggregate`). */
const isDataLossRule = (rule: unknown): boolean => isPlainObject(rule) && DATA_LOSS_RULES.has(rule.action)

/**
 * A duration changed (D-22): shorter, or not comparable (a calendar or unknown unit), is risky (data expires
 * earlier); longer is non-breaking. `depth` is the path length of the duration.
 */
const durationClass = (ctx: CompareContext, depth: number): DiffType => {
  const b = durationMs(valueAtDepth(ctx.before, depth))
  const a = durationMs(valueAtDepth(ctx.after, depth))
  return b !== undefined && a !== undefined && a >= b ? nonBreaking : risky
}

/**
 * Lifecycle rules (`…/lifecycle/<rule>`, ClickHouse TTL and move rules, Redis expiry; D-09, D-22, D-35): rules are
 * never read, so they are rated by data loss. A rule that deletes (or rewrites) data added is risky, any rule removed is
 * non-breaking; an action changed to a deleting one is risky; `$at` changed or added is risky; a duration of a deleting
 * rule shortened is risky, lengthened non-breaking; a destination change is non-breaking; any other facet is risky on a
 * deleting rule, else non-breaking. `at` is the position of `lifecycle` in the path.
 */
const lifecycleClass = (action: Action, ctx: CompareContext, at: number): DiffType => {
  const path = ctx.before.path
  const depth = at + 2
  if (path.length < depth) {
    const map = afterOf(action, ctx)
    return action === "remove"
      ? nonBreaking
      : readerClass(nonBreaking, isPlainObject(map) && Object.values(map).some(isDataLossRule))
  }
  if (path.length === depth) {
    return action === "add"
      ? readerClass(nonBreaking, isDataLossRule(ctx.after.value))
      : action === "remove"
        ? nonBreaking
        : risky
  }
  const bRule = valueAtDepth(ctx.before, depth)
  const aRule = valueAtDepth(ctx.after, depth)
  const deletes = isDataLossRule(bRule) || isDataLossRule(aRule)
  switch (path[depth]) {
    case "action":
      return action === "remove"
        ? nonBreaking
        : // to an action that loses data, also from another one that does (`delete` to `aggregate`): what happens to
          // the stored data changes (D-09)
          readerClass(
            nonBreaking,
            isDataLossRule(aRule) &&
              (!isPlainObject(bRule) || bRule.action !== (aRule as Record<string, unknown>).action),
          )
    case "destination":
    case "name":
    case "id":
      return nonBreaking
    case "$at":
      return action === "remove" ? nonBreaking : risky
    case "duration":
    case "$duration":
      if (!deletes || action === "remove") {
        return nonBreaking
      }
      return action === "add" || path[depth] === "$duration" ? risky : durationClass(ctx, depth + 1)
    default:
      return readerClass(nonBreaking, deletes)
  }
}

const VALIDATION_KEYS: ReadonlySet<string> = /*#__PURE__*/ new Set(["validator", "validationLevel", "validationAction"])
const onlyValidation = (payload: unknown): boolean =>
  isPlainObject(payload) && Object.keys(payload).every((key) => VALIDATION_KEYS.has(key))

const RELATION_ORDER: readonly TypeRelation[] = ["equal", "widen", "narrow", "shift", "unknown", "cross"]
const bestRelation = (relations: readonly TypeRelation[]): TypeRelation =>
  relations.reduce<TypeRelation>(
    (best, relation) => (RELATION_ORDER.indexOf(relation) < RELATION_ORDER.indexOf(best) ? relation : best),
    "cross",
  )

/**
 * A validator `bsonType` changed (D-23, D-24): breaking only when no before type keeps its family in the after type
 * (or type list): readers decode another family; risky when the closest match is an unknown type; otherwise
 * non-breaking (narrowing, widening, alternatives added or removed, D-34, D-37).
 */
const bsonTypeClass = (b: unknown, a: unknown): DiffType => {
  const list = (value: unknown): string[] =>
    (Array.isArray(value) ? value : [value]).filter((item): item is string => typeof item === "string")
  const bTypes = list(b)
  const aTypes = list(a)
  if (!bTypes.length || !aTypes.length) {
    return nonBreaking
  }
  const model = typeModelOf("mongodb")
  // the before type that keeps its family best in the after list (D-23)
  const relation = bestRelation(bTypes.map((x) => bestRelation(aTypes.map((y) => model.relateText(x, y)))))
  return relation === "cross" ? breaking : relation === "unknown" ? risky : nonBreaking
}

/**
 * A MongoDB validator (`$ext.validator`, D-23, D-37): it applies to later writes only, so it is non-breaking when added,
 * removed, tightened or loosened; a `bsonType` changed to another family is breaking. `inner` is the path inside
 * `$ext` (`validator/…`).
 */
const validatorClass = (action: Action, ctx: CompareContext, inner: JsonPath): DiffType => {
  const at = inner.lastIndexOf("bsonType")
  if (at < 1 || inner[at - 1] === "properties") {
    return nonBreaking
  }
  if (at === inner.length - 1 && action !== "replace") {
    return nonBreaking
  }
  const depth = ctx.before.path.length - inner.length + at + 1
  return bsonTypeClass(valueAtDepth(ctx.before, depth), valueAtDepth(ctx.after, depth))
}

/**
 * The `$ext` of a MongoDB collection (D-20, D-23): the validator and `validationLevel` / `validationAction` apply to
 * later writes only (D-37); any other native option is opaque (risky).
 */
const mongoCollectionExtClass = (action: Action, ctx: CompareContext, inner: JsonPath): DiffType => {
  if (!inner.length) {
    const values =
      action === "replace"
        ? [ctx.before.value, ctx.after.value]
        : [action === "add" ? ctx.after.value : ctx.before.value]
    return values.every((value) => onlyValidation(expressionPayload(value))) ? nonBreaking : risky
  }
  const key = inner[0]
  if (key === "validationLevel" || key === "validationAction") {
    return nonBreaking
  }
  return key === "validator" ? validatorClass(action, ctx, inner) : risky
}

/**
 * The `$ext` of a MongoDB index (D-20, D-35, D-37): a TTL (`expireAfterSeconds`) added or shortened deletes documents
 * (risky), removed or lengthened is non-breaking; a `partialFilterExpression` changed on a unique index may need
 * duplicates removed (risky), on another index it is non-breaking; any other option is non-breaking (an index never
 * changes what a read returns). `depth` is the path length of the index.
 */
const mongoIndexExtClass = (action: Action, ctx: CompareContext, depth: number, inner: JsonPath): DiffType => {
  const unique = [ctx.before, ctx.after].some((side) => {
    const index = valueAtDepth(side, depth)
    return isPlainObject(index) && index.unique === true
  })
  if (!inner.length) {
    if (action === "replace") {
      return risky
    }
    const payload = expressionPayload(action === "add" ? ctx.after.value : ctx.before.value)
    const has = (key: string) => isPlainObject(payload) && payload[key] !== undefined
    const partial = unique && has("partialFilterExpression")
    return readerClass(nonBreaking, partial || (action === "add" && has("expireAfterSeconds")))
  }
  switch (inner[0]) {
    case "expireAfterSeconds": {
      if (inner.length > 1 || action === "add") {
        return risky
      }
      if (action === "remove") {
        return nonBreaking
      }
      const b = ctx.before.value
      const a = ctx.after.value
      return typeof b === "number" && typeof a === "number" && a >= b ? nonBreaking : risky
    }
    case "partialFilterExpression":
      return readerClass(nonBreaking, unique)
    default:
      return nonBreaking
  }
}

/**
 * A native clause or vendor payload (D-20): opaque text is risky, except inside an index (non-breaking: an index never
 * changes what a read returns); MongoDB index options and the collection validator are rated by their facts (D-23).
 * `ext` is the position of `$ext` in the path.
 */
const extClass = (action: Action, ctx: CompareContext, ext: number): DiffType => {
  const path = ctx.before.path
  const inner = path.slice(ext + 1)
  if (inner[0] === "expression") {
    inner.shift()
  }
  const mongo = providerGroup(ctx.before.root) === "mongodb"
  const indexes = fieldIndex(path, "indexes")
  if (indexes >= 0 && indexes < ext) {
    return mongo && ext === indexes + 2 ? mongoIndexExtClass(action, ctx, ext, inner) : nonBreaking
  }
  return mongo && ext === 2 && path[0] === "collections" ? mongoCollectionExtClass(action, ctx, inner) : risky
}

/**
 * The serialization of a Redis hash field (D-16, D-17, F8): rated through the Redis type model on the descriptor at
 * path length `depth`: an encoding or format change is breaking, a precision wider non-breaking, narrower risky.
 * `undefined` for other providers (the fallback applies).
 */
const serializationClass = (ctx: CompareContext, depth: number): DiffType | undefined => {
  if (providerGroup(ctx.before.root) !== "redis") {
    return
  }
  const model = typeModelOf(providerOf(ctx.before.root))
  const b = model.parse(valueAtDepth(ctx.before, depth))
  const a = model.parse(valueAtDepth(ctx.after, depth))
  return b && a ? classOfRelation(model.relate(b, a)) : risky
}

/**
 * The key pattern rows (Redis, Valkey): the address template (placeholders normalized first) and `storageType` decide
 * which keys reads build and their type (breaking, WRONGTYPE, F8); a parameter added or removed is rated by the address
 * it changes; a parameter's serialization changes the keys built (breaking); its `required` flag changes which lookups
 * need other keys (risky). `undefined` for other positions.
 */
const keyPatternClass = (action: Action, ctx: CompareContext, rest: JsonPath): DiffType | undefined => {
  switch (rest[0]) {
    case "address":
      return breaking
    case "storageType": {
      if (action !== "replace" || rest.length > 1) {
        return breaking
      }
      const model = typeModelOf(providerOf(ctx.before.root))
      const b = model.parse({ storageType: ctx.before.value })
      const a = model.parse({ storageType: ctx.after.value })
      return b && a ? classOfRelation(model.relate(b, a)) : breaking
    }
    case "parameters":
      if (rest.length < 3) {
        return action === "replace" || addressChanged(ctx) ? breaking : nonBreaking
      }
      if (rest[2] === "serialization") {
        return breaking
      }
      return rest[2] === "required" && rest.length === 3 ? risky : undefined
    default:
      return
  }
}

/**
 * The class of a change by its position in the document (D-17, the classification table): PostgreSQL and shared rows;
 * every other position keeps the generic fallback (D-08, D-26).
 */
const facetClass = (action: Action, ctx: CompareContext): DiffType => {
  const path = ctx.before.path
  const n = path.length
  const head = path[0]
  if (head === "database") {
    return databaseClass(action, ctx, path.slice(1))
  }
  // the terms of a multi-prefix Redis search index (`extensions.searchIndexes`): search results change
  if (head === "extensions" && path[1] === "searchIndexes" && (path[3] === "$keys" || path[3] === "keys")) {
    return risky
  }
  if (!COLLECTION_SET.has(head) || n < 3) {
    return fallback(action)
  }
  const last = path[n - 1]
  // the language of an expression (D-28): expressions read differently
  if (last === "language" && typeof path[n - 2] === "string" && String(path[n - 2]).startsWith("$")) {
    return risky
  }
  const rest = path.slice(2)
  const top = rest[0]
  // a native clause or vendor payload (D-20, D-23)
  const ext = fieldIndex(path, "$ext")
  if (ext >= 0) {
    return extClass(action, ctx, ext)
  }
  // `additionalProperties` either way: extra fields may be read (D-34), or later writes are rejected (D-37)
  if (last === "additionalProperties" && !NAMED_MAP_KEYS.has(path[n - 2])) {
    return nonBreaking
  }
  const layout = fieldIndex(path, "layout")
  if (layout >= 0) {
    return layoutClass(action, ctx, layout)
  }
  // `id` added or removed on a declaration or a named member (the same key): an annotation
  if (last === "id" && action !== "replace" && (n === 3 || isNamedMemberPath(path.slice(0, -1)))) {
    return annotation
  }
  if (head === "keyPatterns") {
    const keyPattern = keyPatternClass(action, ctx, rest)
    if (keyPattern) {
      return keyPattern
    }
  }
  switch (top) {
    case "lifecycle":
      return lifecycleClass(action, ctx, 2)
    case "namespace":
      return breaking
    case "owner":
    case "dependsOn":
      return nonBreaking
    case "partitioning":
    case "partitionOf":
    case "policies":
    case "security":
    case "$query":
      return risky
    case "rowSecurity":
      return rowSecurityClass(afterOf(action, ctx))
    case "storage":
      if (rest.length === 1) {
        const storage = afterOf(action, ctx)
        return persistenceClass(isPlainObject(storage) ? storage.persistence : undefined)
      }
      return rest[1] === "persistence" ? persistenceClass(afterOf(action, ctx)) : fallback(action)
    default:
      break
  }
  if (head === "materializedViews" && MATERIALIZATION_KEYS.has(top)) {
    return risky
  }
  // enum labels: an added label may be read (D-34); a removed or edited one must be changed in stored rows (D-09); a
  // reorder changes `ORDER BY` (risky)
  if (head === "enums" && top === "enum") {
    return rest.length === 1 ? risky : action === "add" ? nonBreaking : risky
  }
  const constraints = fieldIndex(path, "constraints")
  if (constraints >= 0) {
    return n === constraints + 1 ? constraintClass(action) : constraintFacet(action, ctx, constraints)
  }
  // unnamed checks (table, column or domain): added risky, removed non-breaking, changed risky
  const checks = fieldIndex(path, "checks")
  if (checks >= 0) {
    return n <= checks + 2 && action !== "replace" ? constraintClass(action) : risky
  }
  const indexes = fieldIndex(path, "indexes")
  if (indexes >= 0) {
    return indexFacet(action, ctx, indexes)
  }
  // a column or field (`properties/<name>/…`), a domain (`domains/<name>/…`)
  if (isColumnMap(top) && rest.length > 2) {
    return descriptorFacet(action, ctx, rest.slice(2)) ?? fallback(action)
  }
  if (head === "domains" && rest.length) {
    return descriptorFacet(action, ctx, rest) ?? fallback(action)
  }
  return fallback(action)
}

/** The tuple of every DBAPI node without a more specific rule: classes by position (`facetClass`). */
export const dbApiClassify: ClassifyTuple = [
  (ctx) => facetClass("add", ctx),
  (ctx) => facetClass("remove", ctx),
  (ctx) => facetClass("replace", ctx),
]
