import type { EngineDescriptor } from "../types"
import { compareProtoApi } from "./protoapi.compare"
import { detectProtoApi } from "./protoapi.detect"

/** The ProtoApi engine for `createApiCompare`: its `compare` is `compareProtoApi`. */
export const protoapiEngine: EngineDescriptor = { name: "protoapi", detect: detectProtoApi, compare: compareProtoApi }
