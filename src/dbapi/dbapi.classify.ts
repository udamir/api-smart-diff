import type { ClassifyTuple, CompareContext, DiffType } from "../types"
import { annotation, breaking, nonBreaking, risky } from "../core"
import { isPlainObject } from "../utils"
import { providerGroup } from "./dbapi.annotate"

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
const READ_NAMED: ReadonlySet<string | number> = new Set([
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
// of another provider is an ordinary index
const isNamedIndex = (ctx: CompareContext): boolean => {
  if (ctx.before.path[0] === "keyPatterns") {
    return true
  }
  if (providerGroup(ctx.before.root) !== "mongodb") {
    return false
  }
  const text = (value: unknown) => isPlainObject(value) && value.method === "text"
  return text(ctx.before.value) || text(ctx.after.value)
}

// a multi-prefix Redis search index (`extensions.searchIndexes`, SPEC; `FT.SEARCH` names it, D-35)
const isSearchIndexExtension = (ctx: CompareContext): boolean =>
  ctx.before.path[0] === "extensions" && ctx.before.path[1] === "searchIndexes"

// the effective physical name of a member: `name`, else its key
const physicalName = (value: unknown, key: string | number): string =>
  isPlainObject(value) && typeof value.name === "string" ? value.name : String(key)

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
 * The classify tuple of a member of a named map: add and remove keep the generic fallback (D-26, phases 5 and 6 rate
 * them per kind); the replace slot, which core also reads for a `rename` (a member paired under another key), gives the
 * rename class: non-breaking when the effective physical name (`name ?? key`) is the same on both sides, whatever the
 * pairing method (SPEC item 2: a key-only change, G3), else per kind; a replace under the same key stays risky.
 */
export const memberClassify = (kind: MemberKind): ClassifyTuple => [
  nonBreaking,
  breaking,
  (ctx) => {
    const { before, after } = ctx
    if (before.key === after.key) {
      return risky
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
