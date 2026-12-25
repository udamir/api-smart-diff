import type { EngineDescriptor } from "../types"
import { compareJsonSchema } from "./jsonSchema.compare"
import { detectJsonSchema } from "./jsonschema.detect"

/** The JSON Schema engine for `createApiCompare`: its `compare` is `compareJsonSchema`. */
export const jsonschemaEngine: EngineDescriptor = {
  name: "jsonschema",
  detect: detectJsonSchema,
  compare: compareJsonSchema,
}
