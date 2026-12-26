import type { EngineDescriptor } from "../types"
import { compareDbApi } from "./dbapi.compare"
import { detectDbApi } from "./dbapi.detect"

/** The DBAPI engine for `createApiCompare`: its `compare` is `compareDbApi`. */
export const dbapiEngine: EngineDescriptor = { name: "dbapi", detect: detectDbApi, compare: compareDbApi }
