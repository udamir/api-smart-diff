import type { CompareResult, CompareRules, SourceContext } from "../types"
import { compare, keepOriginalMerged, UnsupportedSpecError, withDefaults } from "../core"
import { isPlainObject } from "../utils"
import { dbApiAnnotateHook, providerGroup, providerOf } from "./dbapi.annotate"
import { DBAPI_VERSION_PATTERN } from "./dbapi.const"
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
  const rules = options.rules ?? dbApiRules()
  // a changed effective language changes every expression, also in declarations written the same (D-28): no
  // unchanged-subtree fast path for this comparison
  const languageChanged = effectiveLanguage(before) !== effectiveLanguage(after)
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
