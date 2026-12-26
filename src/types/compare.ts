import type { JsonPath } from "json-crawl"

import type { CompareContext, CompareExtensionRules, CompareRules } from "./rules"
import type { ClassifierType, DiffAction } from "../core/constants"

export type ActionType = keyof typeof DiffAction
export type DiffType = (typeof ClassifierType)[keyof typeof ClassifierType]

// Scope is explicit state carried in the compare context; the built-in scope names are listed in `CompareScopes`
export type CompareScope = string

export type Diff = {
  type: DiffType
  action: ActionType
  path: JsonPath
  before?: any
  after?: any
  description?: string
  // the direction of the node's location (always present; inside `not` the classification reads the opposite one)
  scope: CompareScope
  // declaration paths of the value when they differ from `path` (inside $ref targets)
  origin?: { before: JsonPath; after: JsonPath }
  // with `sourcePaths: true`: where the before / after value is written in the input documents, as a URI reference
  // (`#/components/schemas/Pet/allOf/1/properties/name`, or `<externalSources key>#/...` for an external document);
  // a value that is not written on a side (added, removed, a default) points at its nearest written ancestor there
  beforePath?: string
  afterPath?: string
}

export type DiffMeta = {
  action: ActionType
  type: DiffType
  replaced?: any
}

export type CompareErrorKind = "classify" | "annotate" | "ref" | "transform" | "mapping" | "compare"

export interface CompareError {
  kind: CompareErrorKind
  message: string
  path: JsonPath
  scope: CompareScope
  error?: unknown
}

export interface CompareResult {
  diffs: Diff[]
  merged: any
  rootMergeMeta?: MergeMeta
  // errors collected while comparing (present only when `onError` is not set and at least one error occurred)
  errors?: CompareError[]
}

export type MergeMeta = DiffMeta | MergeArrayMeta
export type MergeArrayMeta = { array: Record<number, MergeMeta> }

export type SourceContext = {
  before?: {
    source: unknown
    jsonPath: JsonPath
  }
  after?: {
    source: unknown
    jsonPath: JsonPath
  }
}

export type CompareEngineName = "openapi" | "asyncapi" | "graphapi" | "protoapi" | "dbapi" | "jsonschema"

export type CompareOptions = {
  // custom rules for compare
  rules?: CompareRules

  // custom prefix rules for specification extensions (`x-*`), merged key-wise over the built-in `x-` rule of the
  // OpenAPI / AsyncAPI / JSON Schema rule sets (ignored when `rules` is given: spread `extensionRules` yourself)
  extensions?: CompareExtensionRules

  // metakey for merge changes
  metaKey?: string | symbol
  // add changes to arrays via metakey
  arrayMeta?: boolean
  // custom format hook
  annotateHook?: AnnotateHook

  externalSources?: {
    // external $ref sources: { [absoluteUri]: document }
    before?: Record<string, unknown>
    after?: Record<string, unknown>
  }

  // receives classifier / annotation / $ref resolution errors; when absent they are collected in `result.errors`
  onError?: (error: CompareError) => void

  // classification of `components.*` diffs: derived from the scopes that reference the component (default) or unclassified
  components?: "usage" | "unclassified"

  // walk structurally equal subtrees too (default false: a subtree that is structurally equal, with unchanged `$ref`
  // targets, is written to `merged` without invoking any rule). Set it for custom rule sets whose `compare` resolvers,
  // transforms or mapping resolvers report diffs on equal values (POLICY-58). The built-in rule sets give the same
  // result either way; the option only costs time.
  compareUnchanged?: boolean

  // force an engine in `apiCompare` instead of detecting it from the documents
  engine?: CompareEngineName

  // add `beforePath` / `afterPath` to every diff: where its values are written in the input documents (default false)
  sourcePaths?: boolean
}

export type CompareEngine = (
  before: unknown,
  after: unknown,
  options?: CompareOptions,
  context?: SourceContext,
) => CompareResult

export type AnnotateHook = (diff: Diff, ctx: CompareContext) => string
export type KeyMapping = Record<string | number, string | number>

export type MergeMetaRecord = Record<string | number, MergeMeta>

export interface DiffFactory {
  added: (path: JsonPath, after: unknown, ctx: CompareContext) => Diff
  removed: (path: JsonPath, before: unknown, ctx: CompareContext) => Diff
  replaced: (path: JsonPath, before: unknown, after: unknown, ctx: CompareContext) => Diff
  renamed: (path: JsonPath, before: unknown, after: unknown, ctx: CompareContext) => Diff
}

export type { CompareRules }

/** The specification of a document, as `detectSpec` reports it. */
export interface DetectedSpec {
  engine: CompareEngineName
  // specification version as written in the document (e.g. "3.1.0", "2.6.0", "1.0", "0.1")
  version?: string
}

/**
 * An engine for `createApiCompare`: detection and comparison of one specification. Each built-in engine entry exports
 * one (`openapiEngine`, `asyncapiEngine`, `graphapiEngine`, `protoapiEngine`, `dbapiEngine`, `jsonschemaEngine`).
 */
export interface EngineDescriptor {
  readonly name: CompareEngineName
  /** called only for a document whose marker names this engine: its version, or throws `UnsupportedSpecError` */
  detect(document: Record<string, unknown>): { version?: string }
  /** the engine's compare function (the same function object as `compareOpenApi`, `compareAsyncApi`, …) */
  readonly compare: CompareEngine
}
