// The all-in-one `apiCompare` and `detectSpec` of the package root: every engine is passed. `detectSpec` reads only the
// detect modules, so a consumer of `detectSpec` alone bundles no compare code.
import type { CompareEngine, CompareEngineName, CompareOptions, DetectedSpec } from "./types"
import { createApiCompare, createDetectSpec, type EngineDetector } from "./core/engines"
import { detectOpenApi } from "./openapi/openapi.detect"
import { detectAsyncApi } from "./asyncapi/asyncapi.detect"
import { detectGraphApi } from "./graphapi/graphapi.detect"
import { detectProtoApi } from "./protoapi/protoapi.detect"
import { detectDbApi } from "./dbapi/dbapi.detect"
import { detectJsonSchema } from "./jsonSchema/jsonschema.detect"
import { openapiEngine } from "./openapi/openapi.engine"
import { asyncapiEngine } from "./asyncapi/asyncapi.engine"
import { graphapiEngine } from "./graphapi/graphapi.engine"
import { protoapiEngine } from "./protoapi/protoapi.engine"
import { dbapiEngine } from "./dbapi/dbapi.engine"
import { jsonschemaEngine } from "./jsonSchema/jsonschema.engine"

export type { DetectedSpec } from "./types"

const detectors: Record<CompareEngineName, EngineDetector> = {
  openapi: detectOpenApi,
  asyncapi: detectAsyncApi,
  graphapi: detectGraphApi,
  protoapi: detectProtoApi,
  dbapi: detectDbApi,
  jsonschema: detectJsonSchema,
}

const all = /*#__PURE__*/ createApiCompare([
  openapiEngine,
  asyncapiEngine,
  graphapiEngine,
  protoapiEngine,
  dbapiEngine,
  jsonschemaEngine,
])

/**
 * Detects the specification of a document. Objects without a specification marker are JSON Schemas; documents of a
 * recognized but unsupported specification (Swagger 2, OpenAPI 4+, AsyncAPI 1.x/4+, GraphApi versions other than
 * 1.x (0.1.2 included), unknown ProtoApi versions, DBAPI versions other than 0.1.x) throw `UnsupportedSpecError`.
 */
export const detectSpec: (document: unknown) => DetectedSpec = /*#__PURE__*/ createDetectSpec(
  (engine) => detectors[engine],
)

/** The compare engine for a document (throws `UnsupportedSpecError` for unsupported specifications). */
export const discoverCompareEngine = (data: unknown): CompareEngine => {
  const { engine } = detectSpec(data)
  const descriptors = [openapiEngine, asyncapiEngine, graphapiEngine, protoapiEngine, dbapiEngine, jsonschemaEngine]
  return descriptors.find(({ name }) => name === engine)!.compare
}

/**
 * Compares two API documents with the engine detected from them (`options.engine` forces one). Both documents must
 * belong to the same specification; the engines check the version compatibility themselves.
 */
export const apiCompare = (before: unknown, after: unknown, options: CompareOptions = {}) =>
  all.apiCompare(before, after, options)
