import type { EngineDescriptor } from "../types"
import { compareAsyncApi } from "./asyncapi.compare"
import { detectAsyncApi } from "./asyncapi.detect"

/** The AsyncAPI engine for `createApiCompare`: its `compare` is `compareAsyncApi`. */
export const asyncapiEngine: EngineDescriptor = { name: "asyncapi", detect: detectAsyncApi, compare: compareAsyncApi }
