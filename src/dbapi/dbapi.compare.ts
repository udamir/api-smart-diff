import type { CompareResult, CompareRule, CompareRules, SourceContext } from "../types"
import { compare, deepEqual, keepOriginalMerged, UnsupportedSpecError, withDefaults } from "../core"
import { isPlainObject } from "../utils"
import { dbApiAnnotateHook, providerGroup, providerOf } from "./dbapi.annotate"
import { DBAPI_VERSION_PATTERN } from "./dbapi.detect"
import { expandDatabase } from "./dbapi.expand"
import { recompactMerged } from "./dbapi.merge"
import { dbApiRules } from "./dbapi.rules"
import type { DbApiCompareOptions } from "./dbapi.types"

const rawVersion = (document: unknown): string | undefined => {
  if (!isPlainObject(document) || !document.dbapi) {
    return
  }
  const value = document.dbapi
  return typeof value === "string" || typeof value === "number" ? String(value) : JSON.stringify(value)
}

/**
 * The DBAPI version written in a document (`"0.1"` for the YAML number `0.1`), when it is one the engine compares;
 * `undefined` for any other value and for a document without the marker.
 */
export const getDbApiVersion = (document: unknown): string | undefined => {
  const version = rawVersion(document)
  return version !== undefined && DBAPI_VERSION_PATTERN.test(version) ? version : undefined
}

const checkDocuments = (before: unknown, after: unknown) => {
  // a document without the marker is accepted (an engine forced with `options.engine`); a marker of another version
  // is not (D-10)
  for (const document of [before, after]) {
    const version = rawVersion(document)
    if (version !== undefined && !DBAPI_VERSION_PATTERN.test(version)) {
      throw new UnsupportedSpecError(`Unsupported DBAPI version: ${version}`, rawVersion(before), rawVersion(after))
    }
  }
  const bGroup = providerGroup(before)
  const aGroup = providerGroup(after)
  if (bGroup !== undefined && aGroup !== undefined && bGroup !== aGroup) {
    throw new UnsupportedSpecError(
      `Cannot compare a ${providerOf(before)} database with a ${providerOf(after)} database`,
      providerOf(before),
      providerOf(after),
    )
  }
}

// the effective `database.language` of a document (written, else the provider's default as `normalize` adds it)
const effectiveLanguage = (document: unknown): unknown => {
  if (!isPlainObject(document) || document.database === undefined) {
    return
  }
  try {
    const database = expandDatabase(document, document.database)
    return isPlainObject(database) ? database.language : undefined
  } catch {
    return
  }
}

// rule trees marked to keep the written values in `merged` (`keepOriginalMerged` marks the root object only, so a
// spread copy of `dbApiRules()` passed as `options.rules` gets the same merged form as the built-in tree)
const writtenRules = new WeakMap<object, CompareRules>()

const withWrittenMerged = (rules: CompareRules): CompareRules => {
  if (!isPlainObject(rules)) {
    return rules
  }
  let marked = writtenRules.get(rules)
  if (!marked) {
    marked = keepOriginalMerged({ ...rules } as CompareRules)
    writtenRules.set(rules, marked)
  }
  return marked
}

// the variant of each rule tree without the `stringReference` hook (D-18), for a pair whose enums, domains and types
// are equal: a type pointer names a declaration of its own document (D-36), so no target of an equal pointer can have
// changed and the unchanged-subtree check needs no string test (one test per string costs about 7 % on an identical
// 500-table pair, more with pointers)
const withoutStringReferences = new WeakMap<object, CompareRules>()

const withoutTypePointers = (rules: CompareRules): CompareRules => {
  if (!isPlainObject(rules) || !(rules as CompareRule).stringReference) {
    return rules
  }
  let variant = withoutStringReferences.get(rules)
  if (!variant) {
    // a copy of the root rule only: the child rules are the same objects, so their memoized views are shared
    variant = { ...rules, stringReference: undefined } as CompareRules
    withoutStringReferences.set(rules, variant)
  }
  return variant
}

const TYPE_DECLARATIONS = ["enums", "domains", "types"] as const

// whether the enums, domains or types of the two documents differ (as written)
const typeDeclarationsChanged = (before: unknown, after: unknown): boolean =>
  !isPlainObject(before) ||
  !isPlainObject(after) ||
  TYPE_DECLARATIONS.some((key) => !deepEqual(before[key], after[key]))

/**
 * Compares two DBAPI 0.1 documents. Declarations are compared in their expanded form (compact and expanded writings
 * are equal) and `merged` keeps each declaration as it is written in the after document (`options.merged:
 * "normalized"` gives the expanded form).
 */
export const compareDbApi = (
  before: unknown,
  after: unknown,
  options: DbApiCompareOptions = {},
  context: SourceContext = {},
): CompareResult => {
  checkDocuments(before, after)

  const normalized = options.merged === "normalized"
  const allRules = options.rules ?? dbApiRules()
  // the document roots: a sub-node compared with a `SourceContext` reads its type declarations and its language there
  const bRoot = context.before ? context.before.source : before
  const aRoot = context.after ? context.after.source : after
  const rules = typeDeclarationsChanged(bRoot, aRoot) ? allRules : withoutTypePointers(allRules)
  // a changed effective language changes every expression, also in declarations written the same (D-28): no
  // unchanged-subtree fast path for this comparison
  const languageChanged = effectiveLanguage(bRoot) !== effectiveLanguage(aRoot)
  const _options = withDefaults(
    languageChanged ? { ...options, compareUnchanged: true } : options,
    normalized ? rules : withWrittenMerged(rules),
    options.annotateHook ?? dbApiAnnotateHook,
  )
  const result = compare(before, after, _options, context)
  if (normalized || !result.diffs.length) {
    return result
  }
  const merged = recompactMerged(result.merged, before, after, options)
  return merged === result.merged ? result : { ...result, merged }
}
