// `api-smart-diff/protoapi`: the ProtoApi (Protocol Buffers / gRPC) engine, its rules and description hook.

export { compareProtoApi } from "../protoapi/protoapi.compare"
export { protoApiRules } from "../protoapi/protoapi.rules"
export { protoApiAnnotateHook } from "../protoapi/protoapi.annotate"
export { protoapiEngine } from "../protoapi/protoapi.engine"

export type {
  ProtoApiCompareOptions,
  ProtoApiCompatibility,
  ProtoApiDocument,
  ProtoApiRulesOptions,
} from "../protoapi/protoapi.types"
