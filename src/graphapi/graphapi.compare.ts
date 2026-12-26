import type { CompareOptions, CompareResult, CompareRules, SourceContext } from "../types"
import { graphApiAnnotateHook } from "./graphapi.annotate"
import { graphApiRules } from "./graphapi.rules"
import { compare, UnsupportedSpecError, withDefaults } from "../core"
import { isObject } from "../utils"
import { GRAPHAPI_VERSION_PATTERN, LEGACY_GRAPHAPI_VERSION_PATTERN, legacyGraphApiMessage } from "./graphapi.detect"

const graphApiVersionOf = (document: unknown): string | undefined => {
  const value = isObject(document) ? document.graphapi : undefined
  return typeof value === "string" || typeof value === "number" ? String(value) : undefined
}

/** Throws `UnsupportedSpecError` unless both documents are GraphApi 1.x. */
const assertGraphApi1 = (before: unknown, after: unknown) => {
  const bVersion = graphApiVersionOf(before)
  const aVersion = graphApiVersionOf(after)
  for (const [document, version] of [
    [before, bVersion],
    [after, aVersion],
  ] as const) {
    const absent = isObject(document) && (document.graphapi === undefined || document.graphapi === null)
    if (absent || (version !== undefined && LEGACY_GRAPHAPI_VERSION_PATTERN.test(version))) {
      throw new UnsupportedSpecError(legacyGraphApiMessage(version), bVersion, aVersion)
    }
  }
  if (!bVersion || !aVersion || !GRAPHAPI_VERSION_PATTERN.test(bVersion) || !GRAPHAPI_VERSION_PATTERN.test(aVersion)) {
    throw new UnsupportedSpecError("Unsupported GraphApi version", String(bVersion), String(aVersion))
  }
}

// the built-in rule tree, shared by every comparison
let builtInRules: CompareRules | undefined

/** Compares two GraphApi 1.x documents (GraphApi 0.1.2 documents throw `UnsupportedSpecError`). */
export const compareGraphApi = (
  before: unknown,
  after: unknown,
  options: CompareOptions = {},
  context: SourceContext = {},
): CompareResult => {
  assertGraphApi1(before, after)

  // set default options
  const _options = withDefaults(
    options,
    options.rules ?? (builtInRules ??= graphApiRules()),
    options.annotateHook ?? graphApiAnnotateHook,
  )

  return compare(before, after, _options, context)
}
