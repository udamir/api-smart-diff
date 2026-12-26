// `api-smart-diff/jsonschema`: the JSON Schema engine, its rules and the schema building blocks other rule sets reuse
// (D-04). Core helpers are imported from `api-smart-diff/core`.

export { compareJsonSchema } from "../jsonSchema/jsonSchema.compare"
export { jsonSchemaRules } from "../jsonSchema/jsonSchema.rules"
export { jsonSchemaAnnotationHook } from "../jsonSchema/jsonSchema.annotate"
export { fixed, nonDirectional } from "../jsonSchema/jsonSchema.classify"
export { enumMappingResolver } from "../jsonSchema/jsonSchema.mapping"
export { createRefsCompareResolver } from "../jsonSchema/jsonSchema.resolver"
export { jsonschemaEngine } from "../jsonSchema/jsonschema.engine"

export type {
  JsonSchemaCompareCache,
  JsonSchemaCompareOptions,
  JsonSchemaDraft,
  JsonSchemaRulesOptions,
} from "../jsonSchema/jsonSchema.types"
