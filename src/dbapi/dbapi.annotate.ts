import type { JsonPath } from "json-crawl"
import type { AnnotateHook, CompareContext, Diff } from "../types"
import {
  type ContainerLocator,
  componentKindWord,
  createContainerLocator,
  fallbackAnnotation,
  formatValue,
} from "../core"
import { getKeyValue, isPlainObject } from "../utils"
import {
  COLLECTION_KIND_WORDS,
  DBAPI_COLLECTIONS,
  DATA_COLLECTIONS,
  MEMBER_WORDS,
  PROVIDER_GROUPS,
  PROVIDER_LABELS,
} from "./dbapi.const"
import { renameInfoOf, type RenameInfo } from "./dbapi.renames"
import { foreignKeyMove } from "./dbapi.fk"
import { foreignKeyPairs, isColumnMap, physicalName } from "./dbapi.names"
import { durationMs, isMemberPosition, isRefDirective, typeChangeWord } from "./dbapi.resolver"

/** `database.type` of a document (`database` may be the type itself). */
export const providerOf = (root: unknown): string | undefined => {
  if (!isPlainObject(root)) {
    return
  }
  const database = root.database
  const type = isPlainObject(database) ? database.type : database
  return typeof type === "string" ? type : undefined
}

/** The type-model group of a document's provider (D-10); `undefined` without `database` (generic model). */
export const providerGroup = (root: unknown): string | undefined => {
  const provider = providerOf(root)
  return provider === undefined ? undefined : (PROVIDER_GROUPS[provider] ?? provider)
}

/** The provider's name in descriptions: its label (`PostgreSQL`), or `database.type` as written. */
const providerLabel = (root: unknown): string | undefined => {
  const provider = providerOf(root)
  return provider === undefined ? undefined : (PROVIDER_LABELS[provider] ?? provider)
}

const kindWord = (collection: string): string => COLLECTION_KIND_WORDS[collection] ?? componentKindWord(collection)

/** `PostgreSQL table`, `function`: the kind of a collection's declarations (with the provider for data objects). */
const declarationKind = (collection: string, root: unknown): string => {
  const label = DATA_COLLECTIONS.has(collection) ? providerLabel(root) : undefined
  return `${label ? `${label} ` : ""}${kindWord(collection)}`
}

// the effective physical name of the member at `path` (`name ?? key`, D-31)
const physicalAt = (root: unknown, path: JsonPath, key: string | number): string =>
  physicalName(getKeyValue(root, ...path), key)

/** `PostgreSQL table \`orders\``, `function \`net_amount\``: a declaration named with its kind (and provider). */
const declarationName = (collection: string, key: string | number, root: unknown): string =>
  `${declarationKind(collection, root)} \`${physicalAt(root, [collection, key], key)}\``

const COLLECTIONS: ReadonlySet<string | number> = /*#__PURE__*/ new Set(DBAPI_COLLECTIONS)
const isCollection = (key: string | number) => COLLECTIONS.has(key)

// the word of a member of `properties` / `systemFields` per collection: column, field, hash field
const memberWord = (collection: string | number): string => MEMBER_WORDS[String(collection)] ?? "property"

// a member of a named map of a declaration, named with its kind (`index \`by_total\` of PostgreSQL table \`orders\``)
const memberOf =
  (word: string) =>
  ([collection, key, member]: (string | number)[], root: unknown): string =>
    `${word} \`${String(member)}\` of ${declarationName(String(collection), key, root)}`

const CONSTRAINT_WORDS: Record<string, string> = {
  unique: "unique constraint",
  checks: "check",
  primaryKey: "primary key",
}

// a single primary key (`{fields: [...]}` or a list) is one constraint, not a map of named ones
const isSinglePrimaryKey = (value: unknown): boolean =>
  Array.isArray(value) || (isPlainObject(value) && Array.isArray(value.fields))

/**
 * Named containers of a DBAPI document (D-31 locator): a column, field or index of a declaration, a foreign key, a
 * named constraint, a policy, a rule or a parameter, the declaration, an extension entry, the database and the
 * document info. Declarations and columns are named by their physical name (`name ?? key`).
 */
const locateDbApiContainer: ContainerLocator = /*#__PURE__*/ createContainerLocator([
  { at: ["info"], name: () => "document info" },
  {
    at: ["database"],
    name: (_keys, root) => {
      const label = providerLabel(root)
      return label ? `${label} database` : "database"
    },
  },
  { at: ["extensions", "*", "*"], name: ([kind, key]) => `extension \`${String(key)}\` of kind \`${String(kind)}\`` },
  { at: [isCollection, "*"], name: ([collection, key], root) => declarationName(String(collection), key, root) },
  {
    at: [isCollection, "*", isColumnMap, "*"],
    name: ([collection, key, , member], root, path) =>
      `${memberWord(collection)} \`${physicalAt(root, path, member)}\` of ${declarationName(String(collection), key, root)}`,
  },
  { at: [isCollection, "*", "indexes", "*"], name: /*#__PURE__*/ memberOf("index") },
  { at: [isCollection, "*", "policies", "*"], name: /*#__PURE__*/ memberOf("policy") },
  { at: [isCollection, "*", "lifecycle", "*"], name: /*#__PURE__*/ memberOf("lifecycle rule") },
  { at: [isCollection, "*", "triggers", "*"], name: /*#__PURE__*/ memberOf("trigger") },
  { at: [isCollection, "*", "parameters", "*"], name: /*#__PURE__*/ memberOf("parameter") },
  {
    at: [isCollection, "*", "properties", "*", "foreignKeys", "*"],
    name: ([collection, key, , fk], root) =>
      `foreign key \`${String(fk)}\` of ${declarationName(String(collection), key, root)}`,
  },
  {
    at: [isCollection, "*", "constraints", "primaryKey"],
    name: ([collection, key], root, path) =>
      isSinglePrimaryKey(getKeyValue(root, ...path))
        ? `primary key of ${declarationName(String(collection), key, root)}`
        : undefined,
  },
  {
    at: [isCollection, "*", "constraints", (key) => key in CONSTRAINT_WORDS, "*"],
    name: ([collection, key, group, name], root, path) =>
      group === "primaryKey" && isSinglePrimaryKey(getKeyValue(root, ...path.slice(0, -1)))
        ? undefined
        : `${CONSTRAINT_WORDS[String(group)]} \`${String(name)}\` of ${declarationName(String(collection), key, root)}`,
  },
])

// the declaration at a member position, named as the locator names it (`PostgreSQL table \`orders\``)
const memberName = (diff: Diff, ctx: CompareContext, member: JsonPath): string | undefined =>
  locateDbApiContainer({ ...diff, path: member }, ctx)?.name

/**
 * D-41 templates of `$ref` directives at member positions: a changed file reference, a directive replaced by an inline
 * declaration (or the reverse), and an added or removed directive member, named by its member key (never by the file
 * tail that `fallbackAnnotation` takes from `$ref`).
 */
const directiveDescription = (diff: Diff, ctx: CompareContext): string | undefined => {
  const { action, path } = diff
  if (action === "replace" && path[path.length - 1] === "$ref") {
    const member = path.slice(0, -1)
    const name =
      isMemberPosition(member) && isRefDirective(ctx.before.parent) ? memberName(diff, ctx, member) : undefined
    return name && `[Replaced] file reference of ${name} from ${formatValue(diff.before)} to ${formatValue(diff.after)}`
  }
  if (!isMemberPosition(path)) {
    return
  }
  const bDirective = isRefDirective(diff.before)
  const aDirective = isRefDirective(diff.after)
  if (!bDirective && !aDirective) {
    return
  }
  const name = memberName(diff, ctx, path)
  if (!name) {
    return
  }
  if (action === "add" && aDirective) {
    return `[Added] ${name} (file reference ${formatValue(diff.after.$ref)})`
  }
  if (action === "remove" && bDirective) {
    return `[Removed] ${name} (file reference ${formatValue(diff.before.$ref)})`
  }
  if (action === "replace" && bDirective !== aDirective) {
    return bDirective
      ? `[Replaced] ${name} from file reference ${formatValue(diff.before.$ref)} to an inline declaration`
      : `[Replaced] ${name} from an inline declaration to file reference ${formatValue(diff.after.$ref)}`
  }
  return
}

// the kind word of a member of a named map (the map key), per collection for columns and fields
const MAP_MEMBER_WORDS: Record<string, string> = {
  indexes: "index",
  foreignKeys: "foreign key",
  unique: "unique constraint",
  checks: "check",
  primaryKey: "primary key",
  lifecycle: "lifecycle rule",
  policies: "policy",
  triggers: "trigger",
  parameters: "parameter",
  members: "member",
}

const renameMethod = (info: RenameInfo): string =>
  info.method === "id"
    ? `matched by id \`${info.id}\``
    : info.method === "key-only"
      ? `key only, physical name \`${info.name}\` unchanged`
      : "inferred from an identical definition"

/**
 * A rename (D-31): `[Renamed] PostgreSQL table \`orders\` to \`purchases\` (matched by id \`sales-orders\`)`, `[Renamed]
 * column \`name\` to \`full_name\` of PostgreSQL table \`customers\` (inferred from an identical definition)`: the kind
 * of the member, its owner and how it was paired (D-14).
 */
const renameDescription = (diff: Diff, ctx: CompareContext): string | undefined => {
  const { path } = diff
  const info = renameInfoOf(ctx, ctx.before.path)
  if (!info || !path.length) {
    return
  }
  const root = ctx.before.root
  const map = String(path[path.length - 1])
  let kind: string
  if (path.length === 1 && isCollection(map)) {
    kind = declarationKind(map, root)
  } else if (path.length === 2 && path[0] === "extensions") {
    kind = `extension of kind \`${map}\``
  } else if (isColumnMap(map)) {
    kind = MEMBER_WORDS[String(path[0])] ?? "property"
  } else {
    kind = MAP_MEMBER_WORDS[map] ?? "member"
  }
  const owner = path.length > 1 ? locateDbApiContainer(diff, ctx)?.name : undefined
  return `[Renamed] ${kind} ${formatValue(String(diff.before))} to ${formatValue(String(diff.after))}${
    owner ? ` of ${owner}` : ""
  } (${renameMethod(info)})`
}

// ---------------------------------------------------------------------------------------------------------------
// templates per kind and facet (D-31)

// an expression object (`{language, expression}`) is described by its text
const textOf = (value: unknown): unknown =>
  isPlainObject(value) && typeof value.expression === "string" ? value.expression : value

// `\`a, b\``: a list of names or terms
const formatList = (value: unknown): string =>
  Array.isArray(value)
    ? formatValue(value.map((item) => String(termName(item) ?? JSON.stringify(item))).join(", "))
    : formatValue(value)

// the column name of an index or constraint term (`x`, `{field: x}`)
const termName = (item: unknown): string | undefined =>
  typeof item === "string" ? item : isPlainObject(item) && typeof item.field === "string" ? item.field : undefined

// ` on (a, b)`: the columns of an index or constraint, when they are names
const onColumns = (names: unknown): string => {
  if (!Array.isArray(names) || !names.length) {
    return ""
  }
  const list = names.map(termName)
  return list.every((name) => name !== undefined) ? ` on (${list.join(", ")})` : ""
}

// the source columns of a foreign key declared on `owner`
const foreignKeySources = (owner: string, fk: unknown): string[] =>
  foreignKeyPairs(owner, fk)?.map(([source]) => source) ?? []

/**
 * A change inside an expression object (`$default`, `$check`, `$query`, `$body`, … expanded to `{language,
 * expression}`): the text is described as the expression key itself.
 */
const expressionDiff = (diff: Diff): Diff => {
  const { path } = diff
  let stripped: JsonPath | undefined
  // the `expression` key that expansion adds below `$x` keys (`$ext`, `$keys`, …) is not in the written document (N2)
  for (let i = 1; i < path.length; i++) {
    if (path[i] === "expression" && String(path[i - 1]).startsWith("$")) {
      stripped ??= path.slice(0, i)
    } else if (stripped) {
      stripped.push(path[i])
    }
  }
  return stripped ? { ...diff, path: stripped } : diff
}

const DEFAULT_SLOT: ReadonlySet<string | number> = /*#__PURE__*/ new Set(["default", "$default", "defaultSequence"])

const NESTED_WORDS: Record<string, string> = {
  items: "items",
  keyType: "keys",
  valueType: "values",
  subtype: "subtype",
}

// a lifecycle rule as written in a description: `TTL rule \`Purge\` (delete at \`…\`)`, `lifecycle rule \`Archive\` (move
// at \`…\` to volume \`cold\`)`, `TTL rule \`IdleTimeout\` (expire after 1800 seconds)`
const ruleText = (key: string | number, rule: unknown): string => {
  if (!isPlainObject(rule)) {
    return `lifecycle rule \`${String(key)}\``
  }
  const action = typeof rule.action === "string" ? rule.action : undefined
  const ttl = action === "delete" || action === "expire"
  const details: string[] = []
  if (action) {
    details.push(action)
  }
  if (rule.$at !== undefined) {
    details.push(`at ${formatValue(textOf(rule.$at))}`)
  }
  if (rule.duration !== undefined) {
    details.push(`after ${durationText(rule.duration)}`)
  }
  const destination = rule.destination
  if (isPlainObject(destination) && typeof destination.name === "string") {
    details.push(`to ${typeof destination.kind === "string" ? `${destination.kind} ` : ""}\`${destination.name}\``)
  }
  return `${ttl ? "TTL rule" : "lifecycle rule"} \`${String(key)}\`${details.length ? ` (${details.join(" ")})` : ""}`
}

// `1800 seconds`: a duration `{value, unit}`, else the value quoted
const durationText = (value: unknown): string =>
  isPlainObject(value) && typeof value.value === "number" && typeof value.unit === "string"
    ? `${value.value} ${value.unit}`
    : formatValue(textOf(value))

// the words of a duration change (D-22): shorter or longer when both have fixed units
const durationWord = (before: unknown, after: unknown): string => {
  const b = durationMs(before)
  const a = durationMs(after)
  return b === undefined || a === undefined || a === b ? "" : a < b ? " (shorter)" : " (longer)"
}

// the location inside a MongoDB validator (`$ext/validator/$jsonSchema/…`, D-23): the nested property names, and the
// keyword path that remains
const validatorLocation = (inner: JsonPath): { property: string; rest: JsonPath } => {
  const names: string[] = []
  let rest = inner[0] === "$jsonSchema" ? inner.slice(1) : inner
  while (rest.length >= 2 && (rest[0] === "properties" || rest[0] === "items")) {
    if (rest[0] === "items") {
      names.push("[items]")
      rest = rest.slice(1)
    } else {
      names.push(String(rest[1]))
      rest = rest.slice(2)
    }
  }
  return { property: names.join(".").replace(/\.\[items\]/g, "[items]"), rest }
}

/**
 * The provider rows of § Descriptions (D-31): ClickHouse layout terms (N1) and lifecycle rules, Redis expiry, MongoDB
 * TTL indexes and the validator (D-23; described by property, never by the expansion keys, N2). `undefined` for any
 * other change.
 */
const providerDescription = (diff: Diff, ctx: CompareContext): string | undefined => {
  const { action, path } = expressionDiff(diff)
  const n = path.length
  if (!isCollection(path[0]) || n < 3) {
    return
  }
  const name = (sub: JsonPath): string | undefined => locateDbApiContainer({ ...diff, path: sub }, ctx)?.name
  const decl = name(path.slice(0, 2))
  if (!decl) {
    return
  }
  const tag = action === "add" ? "[Added]" : action === "remove" ? "[Removed]" : "[Replaced]"
  const key = path[n - 1]

  // layout terms: `orderBy`, `primaryKey`, … (N1)
  const layout = path.indexOf("layout", 2)
  if (layout > 0 && typeof path[layout + 1] === "string" && typeof path[layout + 2] === "number" && n <= layout + 4) {
    const list = `layout.${String(path[layout + 1])}`
    const owner = decl
    const term = (value: unknown): string =>
      termName(value) !== undefined ? `column \`${termName(value)}\`` : `term ${formatValue(textOf(value))}`
    if (action === "replace") {
      const b = n === layout + 4 ? diff.before : (termName(diff.before) ?? textOf(diff.before))
      const a = n === layout + 4 ? diff.after : (termName(diff.after) ?? textOf(diff.after))
      return `[Replaced] term of ${list} of ${owner} from ${formatValue(b)} to ${formatValue(a)}`
    }
    return action === "add"
      ? `[Added] ${term(diff.after)} to ${list} of ${owner}`
      : `[Removed] ${term(diff.before)} from ${list} of ${owner}`
  }

  // lifecycle rules (ClickHouse TTL and move rules, Redis expiry)
  if (path[2] === "lifecycle" && n >= 4) {
    if (n === 4 && action !== "replace") {
      const text = ruleText(key, action === "add" ? diff.after : diff.before)
      return action === "add" ? `[Added] ${text} to ${decl}` : `[Removed] ${text} from ${decl}`
    }
    if (n === 5 && key === "duration" && action === "replace") {
      const rule = name(path.slice(0, 4))
      return (
        rule &&
        `[Replaced] expiry of ${rule} from ${durationText(diff.before)} to ${durationText(diff.after)}${durationWord(diff.before, diff.after)}`
      )
    }
    return
  }

  // the native options of a MongoDB collection or index (D-20, D-23)
  if (providerGroup(ctx.before.root) !== "mongodb") {
    return
  }
  const ext = path.indexOf("$ext", 2)
  if (ext < 0) {
    return
  }
  const inner = path.slice(ext + 1)
  const quote = (value: unknown) => formatValue(compactExpressions(value))
  if (path[2] === "indexes" && ext === 4 && inner[0] === "expireAfterSeconds" && inner.length === 1) {
    const index = name(path.slice(0, 4))
    const seconds = (value: unknown) => `${String(value)} s`
    const word =
      typeof diff.before === "number" && typeof diff.after === "number" && diff.before !== diff.after
        ? diff.after < diff.before
          ? " (shorter)"
          : " (longer)"
        : ""
    return (
      index &&
      (action === "replace"
        ? `[Replaced] TTL of ${index} from ${seconds(diff.before)} to ${seconds(diff.after)}${word}`
        : action === "add"
          ? `[Added] TTL ${seconds(diff.after)} to ${index}`
          : `[Removed] TTL ${seconds(diff.before)} from ${index}`)
    )
  }
  if (ext !== 2 || path[0] !== "collections" || !inner.length) {
    return
  }
  if (inner[0] !== "validator") {
    return inner.length === 1
      ? action === "replace"
        ? `[Replaced] \`${String(key)}\` of ${decl} from ${quote(diff.before)} to ${quote(diff.after)}`
        : `${tag} \`${String(key)}\` ${quote(action === "add" ? diff.after : diff.before)} ${action === "add" ? "to" : "from"} ${decl}`
      : undefined
  }
  const { property, rest } = validatorLocation(inner.slice(1))
  const subject = property ? `property \`${property}\` in the validator of ${decl}` : `the validator of ${decl}`
  if (!rest.length) {
    if (!property) {
      return action === "replace"
        ? `[Replaced] validator of ${decl} from ${quote(diff.before)} to ${quote(diff.after)}`
        : `${tag} validator ${action === "add" ? "to" : "from"} ${decl}`
    }
    return `${tag} property \`${property}\` ${action === "add" ? "to" : action === "remove" ? "from" : "in"} the validator of ${decl}`
  }
  const keyword = rest.filter((item) => typeof item === "string").join(".")
  const item = typeof key === "number"
  if (action === "replace") {
    return `[Replaced] ${item ? "item of " : ""}\`${keyword}\` of ${subject} from ${quote(diff.before)} to ${quote(diff.after)}`
  }
  const value = quote(action === "add" ? diff.after : diff.before)
  return item
    ? `${tag} ${value} ${action === "add" ? "to" : "from"} \`${keyword}\` of ${subject}`
    : `${tag} \`${keyword}\` ${value} ${action === "add" ? "to" : "from"} ${subject}`
}

/**
 * The templates of § Descriptions (D-31): columns, types with their relation word, nullability, defaults, column
 * order, constraints, foreign keys (and their moves, D-29), indexes, enum labels. `undefined` for any other change (the
 * generated description with the DBAPI locator applies).
 */
const templateDescription = (diff: Diff, ctx: CompareContext): string | undefined => {
  const exprDiff = expressionDiff(diff)
  const path = exprDiff.path
  const n = path.length
  const collection = path[0]
  if (!isCollection(collection) || n < 3) {
    return
  }
  const { action } = diff
  const key = path[n - 1]
  const name = (sub: JsonPath): string | undefined => locateDbApiContainer({ ...diff, path: sub }, ctx)?.name
  const decl = name(path.slice(0, 2))
  if (!decl) {
    return
  }
  const before = textOf(diff.before)
  const after = textOf(diff.after)
  // the descriptor that holds a facet: a column (`properties/<name>`) or a domain
  const descriptorAt = isColumnMap(path[2]) && n === 5 ? 4 : collection === "domains" && n === 3 ? 2 : -1
  const descriptor = descriptorAt > 0 ? name(path.slice(0, descriptorAt)) : undefined

  // a column, field or hash field added or removed
  if (n === 4 && isColumnMap(path[2]) && action !== "replace") {
    const value = action === "add" ? diff.after : diff.before
    const column = `${memberWord(collection)} \`${isPlainObject(value) && typeof value.name === "string" ? value.name : String(key)}\``
    return action === "add" ? `[Added] ${column} to ${decl}` : `[Removed] ${column} from ${decl}`
  }
  // the type of a nested descriptor (`items`, `keyType`, `valueType`, `subtype`) of a column or field (N3)
  if (key === "type" && action === "replace" && n === 6 && isColumnMap(path[2]) && typeof path[4] === "string") {
    const word = typeChangeWord(ctx)
    const column = name(path.slice(0, 4))
    if (word && column && NESTED_WORDS[path[4]]) {
      return `[Replaced] type of ${NESTED_WORDS[path[4]]} of ${column} from ${formatValue(before)} to ${formatValue(after)} (${word})`
    }
  }
  if (descriptor) {
    if (key === "type" && action === "replace") {
      const word = typeChangeWord(ctx)
      return word && `[Replaced] type of ${descriptor} from ${formatValue(before)} to ${formatValue(after)} (${word})`
    }
    if (key === "nullable" && action === "replace" && typeof before === "boolean" && typeof after === "boolean") {
      const state = (nullable: boolean) => (nullable ? "nullable" : "NOT NULL")
      return `[Replaced] ${descriptor} from ${state(before)} to ${state(after)}`
    }
    if (DEFAULT_SLOT.has(key)) {
      return action === "replace"
        ? `[Replaced] default of ${descriptor} from ${formatValue(before)} to ${formatValue(after)}`
        : action === "add"
          ? `[Added] default ${formatValue(after)} to ${descriptor}`
          : `[Removed] default ${formatValue(before)} from ${descriptor}`
    }
  }
  if (n === 3 && key === "propertyOrder" && action === "replace") {
    return `[Replaced] ${memberWord(collection)} order of ${decl} from ${formatList(before)} to ${formatList(after)}`
  }
  // a foreign key added or removed (or moved between columns, D-29), and its referential actions
  if (isColumnMap(path[2]) && path[4] === "foreignKeys") {
    if (n === 6 && action !== "replace") {
      const value = action === "add" ? diff.after : diff.before
      const fk = `foreign key \`${String(key)}\`${onColumns(foreignKeySources(String(path[3]), value))}`
      const moved = foreignKeyMove(ctx, action === "add" ? "after" : "before")
      return action === "add"
        ? `[Added] ${fk} to ${decl}${moved ? ` (moved from column \`${moved}\`)` : ""}`
        : `[Removed] ${fk} from ${decl}${moved ? ` (moved to column \`${moved}\`)` : ""}`
    }
    if (n === 7 && (key === "onDelete" || key === "onUpdate")) {
      const word = key === "onDelete" ? "ON DELETE" : "ON UPDATE"
      const fk = name(path.slice(0, 6))
      return (
        fk &&
        (action === "replace"
          ? `[Replaced] ${word} of ${fk} from ${formatValue(before)} to ${formatValue(after)}`
          : action === "add"
            ? `[Added] ${word} ${formatValue(after)} to ${fk}`
            : `[Removed] ${word} ${formatValue(before)} from ${fk}`)
      )
    }
  }
  // a constraint added or removed, and the columns of a constraint or an index
  if (path[2] === "constraints" && action !== "replace") {
    const value = action === "add" ? diff.after : diff.before
    const fields = isPlainObject(value) ? value.fields : value
    if (n === 5 && typeof path[3] === "string" && path[3] in CONSTRAINT_WORDS) {
      const text = `${CONSTRAINT_WORDS[path[3]]} \`${String(key)}\`${onColumns(fields)}`
      return action === "add" ? `[Added] ${text} to ${decl}` : `[Removed] ${text} from ${decl}`
    }
    if (n === 4 && key === "primaryKey" && isSinglePrimaryKey(value)) {
      const text = `primary key${onColumns(fields)}`
      return action === "add" ? `[Added] ${text} to ${decl}` : `[Removed] ${text} from ${decl}`
    }
  }
  if (typeof key === "number" && (path[n - 2] === "fields" || path[n - 2] === "keys" || path[n - 2] === "$keys")) {
    const owner = name(path.slice(0, n - 2))
    const word = path[n - 2] === "fields" ? "column" : "key"
    if (owner && owner !== decl) {
      return action === "replace"
        ? `[Replaced] ${word} of ${owner} from ${formatValue(termName(before) ?? before)} to ${formatValue(termName(after) ?? after)}`
        : action === "add"
          ? `[Added] ${word} ${formatValue(termName(after) ?? after)} to ${owner}`
          : `[Removed] ${word} ${formatValue(termName(before) ?? before)} from ${owner}`
    }
  }
  // unnamed checks
  if (n === 4 && path[2] === "checks" && typeof key === "number" && action !== "replace") {
    const value = action === "add" ? diff.after : diff.before
    const text = `check ${formatValue(textOf(isPlainObject(value) ? value.$check : value))}`
    return action === "add" ? `[Added] ${text} to ${decl}` : `[Removed] ${text} from ${decl}`
  }
  // indexes
  if (path[2] === "indexes") {
    if (n === 4 && action !== "replace") {
      const value = action === "add" ? diff.after : diff.before
      const unique = isPlainObject(value) && value.unique === true ? "unique " : ""
      const ext = isPlainObject(value) ? compactExpressions(value.$ext) : undefined
      const ttl =
        isPlainObject(ext) && ext.expireAfterSeconds !== undefined
          ? ` with TTL ${formatValue(ext.expireAfterSeconds)} s`
          : ""
      const text = `${unique}index \`${String(key)}\`${onColumns(isPlainObject(value) ? value.keys : undefined)}${ttl}`
      return action === "add" ? `[Added] ${text} to ${decl}` : `[Removed] ${text} from ${decl}`
    }
    const index = name(path.slice(0, 4))
    if (
      n === 5 &&
      key === "unique" &&
      action === "replace" &&
      typeof before === "boolean" &&
      typeof after === "boolean"
    ) {
      const state = (unique: boolean) => (unique ? "unique" : "non-unique")
      return index && `[Replaced] ${index} from ${state(before)} to ${state(after)}`
    }
    if (n === 5 && key === "keys" && action === "replace") {
      return index && `[Replaced] key order of ${index} from ${formatList(before)} to ${formatList(after)}`
    }
  }
  // enum labels and their order
  if (collection === "enums" && path[2] === "enum") {
    if (n === 3 && action === "replace") {
      return `[Replaced] label order of ${decl} from ${formatList(before)} to ${formatList(after)}`
    }
    if (n === 4) {
      return action === "replace"
        ? `[Replaced] label of ${decl} from ${formatValue(before)} to ${formatValue(after)}`
        : action === "add"
          ? `[Added] label ${formatValue(after)} to ${decl}`
          : `[Removed] label ${formatValue(before)} from ${decl}`
    }
  }
  return
}

/**
 * Descriptions of DBAPI diffs (D-31): the `$ref` directive templates (D-41), else the generated description with the
 * DBAPI container locator, so every diff names the object it changes (provider, kind, name) and never reads as a bare
 * pointer.
 */
export const dbApiAnnotateHook: AnnotateHook = (diff, ctx) =>
  usageDescription(diff, ctx) ?? declarationDescription(diff, ctx)

/**
 * A change of an enum, domain or composite type reported at a usage (D-18): the description of the change at the
 * declaration (`origin`), followed by the object that uses it: "[Added] label \`refunded\` to enum \`order_state\` used
 * by column \`state\` of PostgreSQL table \`orders\`". A usage path is longer than its origin; a renamed entry's diff
 * (the other kind of diff with an `origin`) has a path of the same length.
 */
const usageDescription = (diff: Diff, ctx: CompareContext): string | undefined => {
  const origin = diff.origin
  if (!origin || diff.path.length <= origin.before.length) {
    return
  }
  const declared = declarationDescription({ ...diff, path: origin.before, origin: undefined }, ctx)
  const usage = locateDbApiContainer(diff, ctx)?.name
  return usage ? `${declared} used by ${usage}` : declared
}

const declarationDescription: AnnotateHook = (diff, ctx) =>
  (diff.action === "rename"
    ? renameDescription(diff, ctx)
    : (directiveDescription(diff, ctx) ??
      identityDescription(diff, ctx) ??
      slotDescription(diff, ctx) ??
      providerDescription(diff, ctx) ??
      templateDescription(diff, ctx))) ?? facetDescription(diff, ctx)

const isScalarValue = (value: unknown): boolean => value === null || typeof value !== "object"

// a value with its expressions (`{language, expression}`) shown as their text, for a short quote
const compactExpressions = (value: unknown): unknown => {
  if (Array.isArray(value)) {
    return value.map(compactExpressions)
  }
  if (!isPlainObject(value)) {
    return value
  }
  if ("expression" in value && Object.keys(value).every((k) => k === "expression" || k === "language")) {
    return compactExpressions(value.expression)
  }
  const result: Record<string, unknown> = {}
  for (const key of Object.keys(value)) {
    result[key] = compactExpressions(value[key])
  }
  return result
}

// whether two keys are alternatives of one slot (D-19): `default` / `$default` / `defaultSequence`, or `x` / `$x`
const isAlternative = (bKey: string, aKey: string): boolean =>
  (DEFAULT_SLOT.has(bKey) && DEFAULT_SLOT.has(aKey)) || bKey === `$${aKey}` || aKey === `$${bKey}`

/**
 * A slot whose alternative differs (D-19, D-31): one `replace` that names both forms, and the values when their texts
 * differ: "[Replaced] \`query\` with \`$query\` of PostgreSQL view \`v\`".
 */
const slotDescription = (diff: Diff, ctx: CompareContext): string | undefined => {
  const bKey = ctx.before.key
  const aKey = ctx.after.key
  if (diff.action !== "replace" || typeof bKey !== "string" || typeof aKey !== "string" || bKey === aKey) {
    return
  }
  if (!isAlternative(bKey, aKey)) {
    return
  }
  const owner = locateDbApiContainer({ ...diff, path: diff.path.slice(0, -1) }, ctx)?.name
  if (!owner) {
    return
  }
  const b = formatValue(compactExpressions(diff.before))
  const a = formatValue(compactExpressions(diff.after))
  return `[Replaced] \`${bKey}\` with \`${aKey}\` of ${owner}${b === a ? "" : ` from ${b} to ${a}`}`
}

/**
 * An `id` conflict (D-14): one `replace` of a declaration or member whose `id` differs on the two sides; the description
 * names the object and both ids.
 */
const identityDescription = (diff: Diff, ctx: CompareContext): string | undefined => {
  const b = ctx.before.value
  const a = ctx.after.value
  if (diff.action !== "replace" || !isPlainObject(b) || !isPlainObject(a)) {
    return
  }
  if (typeof b.id !== "string" || typeof a.id !== "string" || b.id === a.id) {
    return
  }
  const name = locateDbApiContainer(diff, ctx)?.name
  return name && `[Replaced] ${name} by another object: \`id\` from ${formatValue(b.id)} to ${formatValue(a.id)}`
}

/**
 * The generated description with the DBAPI locator; an object-valued facet (storage, row security, partitioning,
 * generation, a native clause or query added or removed) also quotes its value, shortened (D-20, D-31), so the class
 * reads with its reason.
 */
const facetDescription = (diff: Diff, ctx: CompareContext): string => {
  const exprDiff = expressionDiff(diff)
  const text = fallbackAnnotation(exprDiff, ctx, locateDbApiContainer)
  const key = exprDiff.path[exprDiff.path.length - 1]
  // a facet of a declaration only: an unknown root key keeps the generated text (D-26)
  if (typeof key !== "string" || exprDiff.path.length < 3 || !isCollection(exprDiff.path[0])) {
    return text
  }
  const head = `[${diff.action === "add" ? "Added" : diff.action === "remove" ? "Removed" : "Replaced"}] \`${key}\``
  if (!text.startsWith(head) || text.startsWith(`${head} \``)) {
    return text
  }
  const before = compactExpressions(diff.before)
  const after = compactExpressions(diff.after)
  if (diff.action === "add" || diff.action === "remove") {
    const value = diff.action === "add" ? after : before
    return value === undefined || isScalarValue(diff.action === "add" ? diff.after : diff.before)
      ? text
      : `${head} ${formatValue(value)}${text.slice(head.length)}`
  }
  if (
    diff.action === "replace" &&
    !(isScalarValue(diff.before) && isScalarValue(diff.after)) &&
    !text.includes(" from ")
  ) {
    // when only the expression language differs, the compact texts are equal: quote the values as compared
    const [b, a] = [formatValue(before), formatValue(after)]
    return b === a
      ? `${text} from ${formatValue(diff.before)} to ${formatValue(diff.after)}`
      : `${text} from ${b} to ${a}`
  }
  return text
}
