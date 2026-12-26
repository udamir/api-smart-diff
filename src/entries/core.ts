// `api-smart-diff/core`: the generic compare engine, the engine factory, errors, constants and the building blocks of
// custom rule sets, plus every shared type. No specification engine is reachable from this entry (D-03, D-15).

// --- comparison ---------------------------------------------------------------------------------------------------

export { compare } from "../core/compare"
export { createApiCompare } from "../core/engines"
export { MissingEngineError, UnsupportedSpecError } from "../core/errors"

// --- constants and classifier shorthands --------------------------------------------------------------------------

export {
  ClassifierType,
  CompareScopes,
  DIFF_META_KEY,
  DiffAction,
  addNonBreaking,
  allAnnotation,
  allBreaking,
  allDeprecated,
  allNonBreaking,
  allRisky,
  allUnclassified,
  annotation,
  breaking,
  deprecated,
  nonBreaking,
  onlyAddBreaking,
  risky,
  unclassified,
} from "../core/constants"

// --- custom rules: mapping resolvers, specification extensions, rule transformations ------------------------------

export {
  arrayMappingResolver,
  caseInsensitiveKeyMappingResolver,
  createKeyMappingResolver,
  objectMappingResolver,
} from "../core/mapping"
export { EXTENSION_PREFIX, excludeExtensions, extensionRule, extensionRules, isExtensionKey } from "../core/extensions"
export { reverseClassifyRuleTransformer, transformCompareRules } from "../core/rules"

// --- types: results -----------------------------------------------------------------------------------------------

export type {
  ActionType,
  CompareError,
  CompareErrorKind,
  CompareResult,
  CompareScope,
  Diff,
  DiffMeta,
  DiffType,
  MergeArrayMeta,
  MergeMeta,
} from "../types/compare"

// --- types: options and engines -----------------------------------------------------------------------------------

export type {
  CompareEngine,
  CompareEngineName,
  CompareOptions,
  DetectedSpec,
  EngineDescriptor,
  SourceContext,
} from "../types/compare"

// --- types: custom rules ------------------------------------------------------------------------------------------

export type { AnnotateHook } from "../types/compare"
export type {
  AnnotateTemplate,
  ChangeAnnotationResolver,
  ClassifyRule,
  ClassifyTuple,
  ClassifyTuple6,
  CompareContext,
  CompareExtensionRules,
  CompareResolver,
  CompareRule,
  CompareRules,
  CompareRulesFunc,
  CompareRulesTransformer,
  CompareTransformResolver,
  DiffTypeClassifier,
  MapKeysResult,
  MappingArrayResolver,
  MappingObjectResolver,
  MappingResolver,
  NodeContext,
  RuleDiffType,
  ScopeContext,
  ScopeResolver,
  ScopedClassifyRule,
} from "../types/rules"
export type { ExtensionAnnotationResolver } from "../core/extensions"
