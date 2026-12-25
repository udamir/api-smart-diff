import type { EngineDescriptor } from "../types"
import { compareGraphApi } from "./graphapi.compare"
import { detectGraphApi } from "./graphapi.detect"

/** The GraphApi engine for `createApiCompare`: its `compare` is `compareGraphApi`. */
export const graphapiEngine: EngineDescriptor = { name: "graphapi", detect: detectGraphApi, compare: compareGraphApi }
