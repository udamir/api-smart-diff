import type { JsonPath } from "json-crawl"
import type { AnnotateHook, CompareContext, Diff } from "../types"
import {
  type ContainerLocator,
  componentKindWord,
  createContainerLocator,
  fallbackAnnotation,
  formatValue,
} from "../core"
import { isPlainObject } from "../utils"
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
import { isMemberPosition, isRefDirective, typeChangeWord } from "./dbapi.resolver"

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
export const providerLabel = (root: unknown): string | undefined => {
  const provider = providerOf(root)
  return provider === undefined ? undefined : (PROVIDER_LABELS[provider] ?? provider)
}

const kindWord = (collection: string): string => COLLECTION_KIND_WORDS[collection] ?? componentKindWord(collection)

/** `PostgreSQL table`, `function`: the kind of a collection's declarations (with the provider for data objects). */
const declarationKind = (collection: string, root: unknown): string => {
  const label = DATA_COLLECTIONS.has(collection) ? providerLabel(root) : undefined
  return `${label ? `${label} ` : ""}${kindWord(collection)}`
}

// the written value at a path of a document
const valueAt = (root: unknown, path: JsonPath): unknown => {
  let node = root
  for (const key of path) {
    if (typeof node !== "object" || node === null) {
      return
    }
    node = (node as Record<string | number, unknown>)[key]
  }
  return node
}

// the effective physical name of the member at `path` (`name ?? key`, D-31)
const physicalAt = (root: unknown, path: JsonPath, key: string | number): string => {
  const value = valueAt(root, path)
  return isPlainObject(value) && typeof value.name === "string" ? value.name : String(key)
}

/** `PostgreSQL table \`orders\``, `function \`net_amount\``: a declaration named with its kind (and provider). */
const declarationName = (collection: string, key: string | number, root: unknown): string =>
  `${declarationKind(collection, root)} \`${physicalAt(root, [collection, key], key)}\``

const COLLECTIONS: ReadonlySet<string | number> = new Set(DBAPI_COLLECTIONS)
const isCollection = (key: string | number) => COLLECTIONS.has(key)
const isColumnMap = (key: string | number) => key === "properties" || key === "systemFields"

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
export const locateDbApiContainer: ContainerLocator = createContainerLocator([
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
  { at: [isCollection, "*", "indexes", "*"], name: memberOf("index") },
  { at: [isCollection, "*", "policies", "*"], name: memberOf("policy") },
  { at: [isCollection, "*", "lifecycle", "*"], name: memberOf("lifecycle rule") },
  { at: [isCollection, "*", "triggers", "*"], name: memberOf("trigger") },
  { at: [isCollection, "*", "parameters", "*"], name: memberOf("parameter") },
  {
    at: [isCollection, "*", "properties", "*", "foreignKeys", "*"],
    name: ([collection, key, , fk], root) =>
      `foreign key \`${String(fk)}\` of ${declarationName(String(collection), key, root)}`,
  },
  {
    at: [isCollection, "*", "constraints", "primaryKey"],
    name: ([collection, key], root, path) =>
      isSinglePrimaryKey(valueAt(root, path))
        ? `primary key of ${declarationName(String(collection), key, root)}`
        : undefined,
  },
  {
    at: [isCollection, "*", "constraints", (key) => key in CONSTRAINT_WORDS, "*"],
    name: ([collection, key, group, name], root, path) =>
      group === "primaryKey" && isSinglePrimaryKey(valueAt(root, path.slice(0, -1)))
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
  } else if (map === "properties" || map === "systemFields") {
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
const foreignKeySources = (owner: string, fk: unknown): string[] => {
  const references = isPlainObject(fk) ? fk.references : fk
  if (typeof references === "string") {
    return [owner]
  }
  const items = Array.isArray(references) ? references : [references]
  return items.flatMap((item) => (isPlainObject(item) ? Object.keys(item) : []))
}

/**
 * A change inside an expression object (`$default`, `$check`, `$query`, `$body`, … expanded to `{language,
 * expression}`): the text is described as the expression key itself.
 */
const expressionDiff = (diff: Diff): Diff => {
  const { path } = diff
  const n = path.length
  return n > 1 && path[n - 1] === "expression" && String(path[n - 2]).startsWith("$")
    ? { ...diff, path: path.slice(0, -1) }
    : diff
}

const DEFAULT_SLOT: ReadonlySet<string | number> = new Set(["default", "$default", "defaultSequence"])
const isColumnMapKey = (key: string | number | undefined) => key === "properties" || key === "systemFields"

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
  const descriptorAt = isColumnMapKey(path[2]) && n === 5 ? 4 : collection === "domains" && n === 3 ? 2 : -1
  const descriptor = descriptorAt > 0 ? name(path.slice(0, descriptorAt)) : undefined

  // a column, field or hash field added or removed
  if (n === 4 && isColumnMapKey(path[2]) && action !== "replace") {
    const value = action === "add" ? diff.after : diff.before
    const column = `${memberWord(collection)} \`${isPlainObject(value) && typeof value.name === "string" ? value.name : String(key)}\``
    return action === "add" ? `[Added] ${column} to ${decl}` : `[Removed] ${column} from ${decl}`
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
  if (isColumnMapKey(path[2]) && path[4] === "foreignKeys") {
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
  if (typeof key === "number" && (path[n - 2] === "fields" || path[n - 2] === "keys")) {
    const owner = name(path.slice(0, n - 2))
    const word = path[n - 2] === "keys" ? "key" : "column"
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
      const text = `${unique}index \`${String(key)}\`${onColumns(isPlainObject(value) ? value.keys : undefined)}`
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
  (diff.action === "rename"
    ? renameDescription(diff, ctx)
    : (directiveDescription(diff, ctx) ?? identityDescription(diff, ctx) ?? templateDescription(diff, ctx))) ??
  facetDescription(diff, ctx)

const isScalarValue = (value: unknown): boolean => value === null || typeof value !== "object"

// a value with its expressions (`{language, expression}`) shown as their text, for a short quote
const compactExpressions = (value: unknown): unknown => {
  if (Array.isArray(value)) {
    return value.map(compactExpressions)
  }
  if (!isPlainObject(value)) {
    return value
  }
  if (typeof value.expression === "string" && Object.keys(value).every((k) => k === "expression" || k === "language")) {
    return value.expression
  }
  const result: Record<string, unknown> = {}
  for (const key of Object.keys(value)) {
    result[key] = compactExpressions(value[key])
  }
  return result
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
    return `${text} from ${formatValue(before)} to ${formatValue(after)}`
  }
  return text
}
