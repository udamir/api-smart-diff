import type { EngineDescriptor } from "../types"
import { compareOpenApi } from "./openapi3.compare"
import { detectOpenApi } from "./openapi.detect"

/** The OpenAPI engine for `createApiCompare`: its `compare` is `compareOpenApi`. */
export const openapiEngine: EngineDescriptor = { name: "openapi", detect: detectOpenApi, compare: compareOpenApi }
