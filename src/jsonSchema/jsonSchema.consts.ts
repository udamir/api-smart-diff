export const jsonSchemaTypes = ["any", "string", "number", "integer", "boolean", "null", "array", "object"] as const

export const jsonSchemaNodeMetaProps = ["deprecated", "readOnly", "writeOnly", "externalDocs"] as const

export const jsonSchemaCommonProps = [
  "type",
  "description",
  "title",
  "enum",
  "default",
  "examples",
  "format",
  "const",
] as const

export const jsonSchemaDefinitionsPath = ["$defs", "definitions"]

export const jsonSchemaValidators = {
  any: [],
  boolean: [],
  null: [],
  string: ["minLength", "maxLength", "pattern"],
  number: ["multipleOf", "minimum", "exclusiveMinimum", "maximum", "exclusiveMaximum"],
  integer: ["multipleOf", "minimum", "exclusiveMinimum", "maximum", "exclusiveMaximum"],
  object: [
    "required",
    "minProperties",
    "maxProperties",
    "propertyNames",
    "properties",
    "patternProperties",
    "additionalProperties",
  ],
  array: ["minItems", "maxItems", "uniqueItems", "items", "additionalItems"],
}

export const jsonSchemaTypeProps: Record<string, string[]> = {
  any: [...jsonSchemaValidators.any, ...jsonSchemaCommonProps, ...jsonSchemaNodeMetaProps],
  boolean: [...jsonSchemaValidators.boolean, ...jsonSchemaCommonProps, ...jsonSchemaNodeMetaProps],
  null: [...jsonSchemaValidators.null, ...jsonSchemaCommonProps, ...jsonSchemaNodeMetaProps],
  string: [...jsonSchemaValidators.string, ...jsonSchemaCommonProps, ...jsonSchemaNodeMetaProps],
  number: [...jsonSchemaValidators.number, ...jsonSchemaCommonProps, ...jsonSchemaNodeMetaProps],
  integer: [...jsonSchemaValidators.integer, ...jsonSchemaCommonProps, ...jsonSchemaNodeMetaProps],
  object: [...jsonSchemaValidators.object, ...jsonSchemaCommonProps, ...jsonSchemaNodeMetaProps],
  array: [...jsonSchemaValidators.array, ...jsonSchemaCommonProps, ...jsonSchemaNodeMetaProps],
}

export const jsonSchemaAllowedSibling = ["$defs", "definitions", "$schema", "$id"]

/**
 * The keywords of every supported schema dialect (JSON Schema draft-04 to 2020-12 and the OpenAPI / AsyncAPI schema
 * object). A key next to a combinator, a `$ref` or an allOf is lifted into the compared conjunction only when it is
 * one of these: any other key (an extension, a container of declarations such as `defs`) has no meaning for the
 * values a branch accepts and stays where it is written (ISSUE-424).
 */
export const jsonSchemaKeywords: ReadonlySet<string> = new Set([
  // core
  "$schema",
  "$id",
  "id",
  "$ref",
  "$anchor",
  "$dynamicRef",
  "$dynamicAnchor",
  "$recursiveRef",
  "$recursiveAnchor",
  "$vocabulary",
  "$comment",
  "$defs",
  "definitions",
  // applicators
  "allOf",
  "anyOf",
  "oneOf",
  "not",
  "if",
  "then",
  "else",
  "dependentSchemas",
  "dependencies",
  "prefixItems",
  "items",
  "additionalItems",
  "contains",
  "properties",
  "patternProperties",
  "additionalProperties",
  "propertyNames",
  "unevaluatedItems",
  "unevaluatedProperties",
  // validation
  "type",
  "enum",
  "const",
  "multipleOf",
  "maximum",
  "exclusiveMaximum",
  "minimum",
  "exclusiveMinimum",
  "maxLength",
  "minLength",
  "pattern",
  "maxItems",
  "minItems",
  "uniqueItems",
  "maxContains",
  "minContains",
  "maxProperties",
  "minProperties",
  "required",
  "dependentRequired",
  // format, content, meta-data
  "format",
  "contentEncoding",
  "contentMediaType",
  "contentSchema",
  "title",
  "description",
  "default",
  "deprecated",
  "readOnly",
  "writeOnly",
  "examples",
  // OpenAPI / AsyncAPI schema object
  "nullable",
  "discriminator",
  "xml",
  "externalDocs",
  "example",
])

/** A key that is a schema keyword of some supported dialect (`jsonSchemaKeywords`). */
export const isSchemaKeyword = (key: string): boolean => jsonSchemaKeywords.has(key)
