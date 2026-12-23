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
  PROVIDER_LABELS,
} from "./dbapi.const"
import { isMemberPosition, isRefDirective } from "./dbapi.resolver"

/** `database.type` of a document (`database` may be the type itself). */
export const providerOf = (root: unknown): string | undefined => {
  if (!isPlainObject(root)) {
    return
  }
  const database = root.database
  const type = isPlainObject(database) ? database.type : database
  return typeof type === "string" ? type : undefined
}

/** The provider's name in descriptions: its label (`PostgreSQL`), or `database.type` as written. */
export const providerLabel = (root: unknown): string | undefined => {
  const provider = providerOf(root)
  return provider === undefined ? undefined : (PROVIDER_LABELS[provider] ?? provider)
}

const kindWord = (collection: string): string => COLLECTION_KIND_WORDS[collection] ?? componentKindWord(collection)

/** `PostgreSQL table \`orders\``, `function \`net_amount\``: a declaration named with its kind (and provider). */
const declarationName = (collection: string, key: string | number, root: unknown): string => {
  const label = DATA_COLLECTIONS.has(collection) ? providerLabel(root) : undefined
  return `${label ? `${label} ` : ""}${kindWord(collection)} \`${String(key)}\``
}

const COLLECTIONS: ReadonlySet<string | number> = new Set(DBAPI_COLLECTIONS)
const isCollection = (key: string | number) => COLLECTIONS.has(key)

/**
 * Named containers of a DBAPI document (D-31 locator): a column, field or index of a declaration, the declaration, an
 * extension entry, the database and the document info.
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
    at: [isCollection, "*", (key) => key === "properties" || key === "systemFields", "*"],
    name: ([collection, key, , member], root) =>
      `${MEMBER_WORDS[String(collection)] ?? "property"} \`${String(member)}\` of ${declarationName(String(collection), key, root)}`,
  },
  {
    at: [isCollection, "*", "indexes", "*"],
    name: ([collection, key, index], root) =>
      `index \`${String(index)}\` of ${declarationName(String(collection), key, root)}`,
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

/**
 * Descriptions of DBAPI diffs (D-31): the `$ref` directive templates (D-41), else the generated description with the
 * DBAPI container locator, so every diff names the object it changes (provider, kind, name) and never reads as a bare
 * pointer.
 */
export const dbApiAnnotateHook: AnnotateHook = (diff, ctx) =>
  directiveDescription(diff, ctx) ?? fallbackAnnotation(diff, ctx, locateDbApiContainer)
