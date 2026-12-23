// The documents of the case-matrix cases that come from tests of other diff tools, rewritten as asd's own
// (minimal pairs with asd-chosen names and texts that report the same diffs); keyed by <tool>/<test>.

export const DOCS: Record<string, [unknown, unknown]> = {
  "fork/bugs.real-data-ref-with-array-to-self-cycled-path": [
    {
      openapi: "3.0.1",
      paths: {
        "/amber/birch/cedar/delta/ember": {
          get: {
            responses: {
              "200": {
                description: "Text 1",
                content: { "*/*": { schema: { items: { $ref: "#/components/schemas/DictionaryItem" } } } },
              },
            },
          },
        },
      },
      components: {
        schemas: {
          DictionaryItem: { $ref: "#/components/schemas/Garnet" },
          Garnet: {
            title: "DictionaryItem",
            required: ["id"],
            type: "object",
            properties: { ember: { type: "array", items: { $ref: "#/components/schemas/Garnet" } } },
          },
        },
      },
    },
    {
      openapi: "3.0.1",
      paths: {
        "/amber/birch/cedar/delta/ember": {
          get: {
            responses: {
              "200": {
                description: "Text 1",
                content: { "*/*": { schema: { items: { $ref: "#/components/schemas/DictionaryItem" } } } },
              },
            },
          },
        },
      },
      components: {
        schemas: {
          DictionaryItem: {
            title: "DictionaryItem",
            "x-harbor": "DictionaryItem",
            required: ["id"],
            type: "object",
            properties: { ember: { type: "array", items: { $ref: "#/components/schemas/DictionaryItem" } } },
          },
        },
      },
    },
  ],
  "fork/json-schema.array-of-types.null-moves-in-combiner-hierarchy": [
    {
      openapi: "3.1.0",
      paths: {
        "/example": {
          post: {
            responses: {
              "200": {
                description: "Text 1",
                content: {
                  "application/json": { schema: { allOf: [{ allOf: [{ type: "null" }, {}] }, { allOf: [{}, {}] }] } },
                },
              },
            },
          },
        },
      },
    },
    {
      openapi: "3.1.0",
      paths: {
        "/example": {
          post: {
            responses: {
              "200": {
                description: "Text 1",
                content: {
                  "application/json": { schema: { allOf: [{ allOf: [{}] }, { allOf: [{ type: "null" }, {}, {}] }] } },
                },
              },
            },
          },
        },
      },
    },
  ],
  "libopenapi/path_item_test.TestComparePathItem_V3_AddParamRequired": [
    { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": {} } },
    {
      openapi: "3.1.0",
      info: { title: "Text 1", version: "1.0.0" },
      paths: { "/x": { parameters: [{ in: "head", name: "amber", required: true }] } },
    },
  ],
  "libopenapi/schema_composition_wrap_test.TestCompareSchemas_InlineObjectWrappedInOneOfRefIsNotBreaking": [
    {
      openapi: "3.1.0",
      components: {
        schemas: {
          Amber: {
            properties: {
              birch: {
                type: ["object", "null"],
                required: ["cedar", "items"],
                properties: {
                  cedar: { type: "integer", enum: [1, 2] },
                  items: {
                    type: "array",
                    items: { type: "object", required: ["delta"], properties: { delta: { type: "string" } } },
                  },
                },
              },
            },
          },
        },
      },
      paths: {
        "/x": {
          post: {
            requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
          },
          get: {
            responses: {
              "200": {
                description: "Text 1",
                content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } },
              },
            },
          },
        },
      },
    },
    {
      openapi: "3.1.0",
      components: {
        schemas: {
          Amber: { properties: { birch: { oneOf: [{ $ref: "#/components/schemas/Birch" }, { type: "null" }] } } },
          Birch: {
            type: "object",
            required: ["cedar", "items"],
            properties: {
              cedar: { type: "integer", enum: [1, 2] },
              items: {
                type: "array",
                items: { type: "object", required: ["delta"], properties: { delta: { type: "string" } } },
              },
            },
          },
        },
      },
      paths: {
        "/x": {
          post: {
            requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
          },
          get: {
            responses: {
              "200": {
                description: "Text 1",
                content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } },
              },
            },
          },
        },
      },
    },
  ],
  "libopenapi/schema_test.TestCompareSchemas_CheckRefChangeCircular_Left": [
    {
      openapi: 3,
      components: { schemas: { Amber: {}, OK: { $ref: "#/components/schemas/OK" } } },
      paths: {
        "/x": {
          post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
          get: {
            responses: { "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
          },
        },
      },
    },
    {
      openapi: 3,
      components: { schemas: { Amber: {}, OK: { $ref: "#/components/schemas/Amber" } } },
      paths: {
        "/x": {
          post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
          get: {
            responses: { "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
          },
        },
      },
    },
  ],
  "libopenapi/schema_test.TestCompareSchemas_Schema_AddExamplesArray": [
    {
      openapi: 3,
      components: { schemas: { Amber: { type: "object", oneOf: [{ items: {}, example: ["a", "b", "c"] }] } } },
    },
    {
      openapi: 3,
      components: {
        schemas: { Amber: { type: "object", oneOf: [{ items: {}, example: ["a", "b", "c", "d", "e"] }] } },
      },
    },
  ],
  "libopenapi/schema_test.TestCompareSchemas_Schema_AddExamplesArray_AllOf": [
    {
      openapi: 3,
      components: {
        schemas: { Amber: { type: "object", allOf: [{ type: "array", items: {}, example: ["a", "b", "c"] }] } },
      },
    },
    {
      openapi: 3,
      components: {
        schemas: {
          Amber: { type: "object", allOf: [{ type: "array", items: {}, example: ["a", "b", "c", "d", "e"] }] },
        },
      },
    },
  ],
  "libopenapi/schema_test.TestCompareSchemas_Schema_AddExamplesMap": [
    {
      openapi: 3,
      components: { schemas: { Amber: { type: "object", oneOf: [{ items: {}, example: { birch: "cedar" } }] } } },
    },
    {
      openapi: 3,
      components: { schemas: { Amber: { type: "object", oneOf: [{ items: {}, example: { birch: "delta" } }] } } },
    },
  ],
  "oasdiff/media-type.media-type-schema-added-as-true": [
    {
      openapi: "3.1.0",
      info: { title: "Text 1", version: "1.0" },
      paths: {
        "/items": {
          post: {
            requestBody: { content: { "application/json": {} } },
            responses: { "200": { description: "Text 2", content: { "application/json": {} } } },
          },
        },
      },
    },
    {
      openapi: "3.1.0",
      info: { title: "Text 1", version: "1.0" },
      paths: {
        "/items": {
          post: {
            requestBody: { content: { "application/json": { schema: true } } },
            responses: { "200": { description: "Text 2", content: { "application/json": { schema: true } } } },
          },
        },
      },
    },
  ],
  "oasdiff/media-type.media-type-schema-true-removed": [
    {
      openapi: "3.1.0",
      info: { title: "Text 1", version: "1.0" },
      paths: {
        "/items": {
          post: {
            requestBody: { content: { "application/json": { schema: true } } },
            responses: { "200": { description: "Text 2", content: { "application/json": { schema: true } } } },
          },
        },
      },
    },
    {
      openapi: "3.1.0",
      info: { title: "Text 1", version: "1.0" },
      paths: {
        "/items": {
          post: {
            requestBody: { content: { "application/json": {} } },
            responses: { "200": { description: "Text 2", content: { "application/json": {} } } },
          },
        },
      },
    },
  ],
  "oasdiff/openapi31_test.TestOpenAPI31_UnevaluatedPropertiesBool": [
    {
      openapi: "3.1.0",
      info: { title: "Text 1", version: "1.0" },
      paths: {
        "/amber": {
          post: {
            requestBody: {
              content: {
                "application/json": {
                  schema: { additionalProperties: true, allOf: [{ $ref: "#/components/schemas/Birch" }] },
                },
              },
            },
            responses: {
              "200": {
                description: "Text 2",
                content: {
                  "application/json": {
                    schema: {
                      type: "object",
                      additionalProperties: true,
                      allOf: [{ $ref: "#/components/schemas/Birch" }],
                    },
                  },
                },
              },
            },
          },
        },
      },
      components: { schemas: { Birch: {} } },
    },
    {
      openapi: "3.1.0",
      info: { title: "Text 1", version: "1.0" },
      paths: {
        "/amber": {
          post: {
            requestBody: {
              content: {
                "application/json": {
                  schema: {
                    additionalProperties: true,
                    unevaluatedProperties: false,
                    allOf: [{ $ref: "#/components/schemas/Birch" }],
                  },
                },
              },
            },
            responses: {
              "200": {
                description: "Text 2",
                content: {
                  "application/json": {
                    schema: {
                      type: "object",
                      additionalProperties: true,
                      unevaluatedProperties: false,
                      allOf: [{ $ref: "#/components/schemas/Birch" }],
                    },
                  },
                },
              },
            },
          },
        },
      },
      components: { schemas: { Birch: {} } },
    },
  ],
  "oasdiff/parameters.optional-request-parameters-added": [
    {
      info: { title: "Text 1", version: "1.0.0" },
      openapi: "3.0.3",
      paths: {
        "/amber/birch": {
          parameters: [{ in: "query", name: "cedar", required: true, schema: { type: "string" } }],
          get: { responses: {} },
          post: { responses: {} },
        },
        "/amber/delta": {
          parameters: [{ in: "query", name: "ember", required: false, schema: { type: "string" } }],
          get: { responses: {} },
        },
        "/amber/fable": { get: { responses: {} } },
        "/amber/garnet": { parameters: [{ in: "query", name: "harbor", required: false, schema: { type: "string" } }] },
      },
    },
    {
      info: { title: "Text 1", version: "1.0.0" },
      openapi: "3.0.3",
      paths: {
        "/amber/birch": {
          get: {
            parameters: [{ in: "header", name: "X-Indigo", required: false, schema: { type: "string" } }],
            responses: {},
          },
          post: { responses: {} },
        },
        "/amber/delta": {
          get: {
            parameters: [{ in: "query", name: "jasper", required: false, schema: { type: "string" } }],
            responses: {},
          },
        },
        "/amber/fable": {
          get: {
            parameters: [{ in: "cookie", name: "kestrel-lagoon", required: false, schema: { type: "string" } }],
            responses: {},
          },
        },
      },
    },
  ],
  "oasdiff/prefix-items.body-prefix-items-same-as-items": [
    {
      openapi: "3.1.0",
      info: { title: "Text 1", version: "1.0.0" },
      paths: {
        "/amber": {
          post: {
            requestBody: { content: { "application/json": { schema: { items: { type: "string" } } } } },
            responses: {
              "200": {
                description: "Text 2",
                content: { "application/json": { schema: { items: { type: "string" } } } },
              },
            },
          },
        },
      },
    },
    {
      openapi: "3.1.0",
      info: { title: "Text 1", version: "1.0.0" },
      paths: {
        "/amber": {
          post: {
            requestBody: {
              content: {
                "application/json": { schema: { items: { type: "string" }, prefixItems: [{ type: "string" }] } },
              },
            },
            responses: {
              "200": {
                description: "Text 2",
                content: {
                  "application/json": { schema: { items: { type: "string" }, prefixItems: [{ type: "string" }] } },
                },
              },
            },
          },
        },
      },
    },
  ],
  "oasdiff/properties.request-property-one-of-wrapping-is-breaking": [
    {
      openapi: "3.0.0",
      info: { title: "Text 1", version: "1.0" },
      paths: {
        "/example": {
          post: {
            requestBody: {
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    required: ["amber", "birch"],
                    properties: { amber: { type: "string" }, birch: { type: "string" }, cedar: { type: "string" } },
                  },
                },
              },
            },
            responses: {},
          },
        },
      },
    },
    {
      openapi: "3.0.0",
      info: { title: "Text 1", version: "1.0" },
      paths: {
        "/example": {
          post: {
            requestBody: {
              content: {
                "application/json": {
                  schema: {
                    oneOf: [
                      {
                        type: "object",
                        required: ["amber"],
                        properties: { amber: { type: "string" }, birch: { type: "string" }, cedar: { type: "string" } },
                      },
                      {
                        type: "object",
                        required: ["birch"],
                        properties: { amber: { type: "string" }, birch: { type: "string" }, cedar: { type: "string" } },
                      },
                    ],
                  },
                },
              },
            },
            responses: {},
          },
        },
      },
    },
  ],
  "oasdiff/request_parameter_positions_test.TestRequestParameterWebhookPathLevel": [
    {
      openapi: "3.0.3",
      info: { title: "Text 1", version: "1" },
      paths: {},
      webhooks: {
        amber: { post: { responses: {} }, parameters: [{ name: "birch", in: "query", required: false, schema: {} }] },
      },
    },
    {
      openapi: "3.0.3",
      info: { title: "Text 1", version: "1" },
      paths: {},
      webhooks: {
        amber: { post: { responses: {} }, parameters: [{ name: "birch", in: "query", required: true, schema: {} }] },
      },
    },
  ],
  "oasdiff/security.component-security-api-key-header-name-case-changed": [
    {
      openapi: "3.0.3",
      info: { title: "Text 1", version: "1.0.0" },
      security: [{ amber: [] }],
      paths: {},
      components: { securitySchemes: { amber: { type: "apiKey", in: "header", name: "X-BIRCH-Key" } } },
    },
    {
      components: { securitySchemes: { amber: { in: "header", name: "x-birch-key", type: "apiKey" } } },
      info: { title: "Text 1", version: "1.0.0" },
      openapi: "3.0.3",
      paths: {},
      security: [{ amber: [] }],
    },
  ],
  "oasdiff/type.request-path-param-type-integer-to-number": [
    {
      components: { schemas: { Amber: { properties: { birch: { properties: { id: { readOnly: true } } } } } } },
      info: { title: "Text 1", version: "2.0" },
      openapi: "3.0.1",
      paths: {
        "/cedar/delta.0/ember": {
          post: {
            parameters: [{ in: "path", name: "groupId", required: true, schema: { type: ["integer"] } }],
            requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
            responses: {
              "409": {
                content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } },
                description: "Text 2",
              },
            },
          },
        },
      },
    },
    {
      components: { schemas: { Amber: { properties: { birch: { properties: { id: { readOnly: true } } } } } } },
      info: { title: "Text 1", version: "2.0" },
      openapi: "3.0.1",
      paths: {
        "/cedar/delta.0/ember": {
          post: {
            parameters: [{ in: "path", name: "groupId", required: true, schema: { type: ["number"] } }],
            requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
            responses: {
              "409": {
                content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } },
                description: "Text 2",
              },
            },
          },
        },
      },
    },
  ],
  "oasdiff/type.request-query-param-scalar-to-constrained-array-breaking": [
    {
      openapi: "3.1.0",
      info: { title: "Text 1", version: "1.0.0" },
      paths: {
        "/amber/birch.0/cedar": { post: { parameters: [{ in: "query", name: "delta", schema: { type: "string" } }] } },
      },
    },
    {
      openapi: "3.1.0",
      info: { title: "Text 1", version: "1.0.0" },
      paths: {
        "/amber/birch.0/cedar": {
          post: {
            parameters: [
              { in: "query", name: "delta", schema: { type: "array", items: { type: "string", pattern: "^[a-z]+$" } } },
            ],
          },
        },
      },
    },
  ],
  "openapitools/OneOfDiffTest.testComposedSchema": [
    {
      openapi: "3.0.0",
      info: { version: "1.0.0", title: "Text 1" },
      paths: {
        "/amber/birch": {
          get: {
            parameters: [{ name: "cedar", in: "query", schema: { items: { enum: ["delta"] } } }],
            responses: {
              "200": {
                description: "Text 2",
                content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } },
              },
            },
            security: [{ ember: [] }],
          },
        },
      },
      components: {
        schemas: {
          Amber: { type: "object", required: ["fable"], properties: { fable: { type: "string" } } },
          Garnet: {
            allOf: [{ $ref: "#/components/schemas/Amber" }],
            type: "object",
            properties: { name: { type: "string" } },
          },
          Harbor: {
            allOf: [{ $ref: "#/components/schemas/Amber" }],
            type: "object",
            properties: { indigo: { type: "string" } },
          },
          Jasper: {
            allOf: [{ $ref: "#/components/schemas/Amber" }],
            type: "object",
            properties: { kestrel: { type: "boolean" } },
          },
        },
      },
    },
    {
      openapi: "3.0.0",
      info: { version: "1.0.0", title: "Text 1" },
      paths: {
        "/amber/birch": {
          get: {
            parameters: [{ name: "cedar", in: "query", schema: { items: { enum: ["delta"] } } }],
            responses: {
              "200": {
                description: "Text 2",
                content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } },
              },
            },
            security: [{ ember: [] }],
          },
        },
      },
      components: {
        schemas: {
          Amber: {
            type: "object",
            required: ["fable"],
            properties: { fable: { type: "string" } },
            oneOf: [
              { $ref: "#/components/schemas/Garnet" },
              { $ref: "#/components/schemas/Harbor" },
              { $ref: "#/components/schemas/Jasper" },
            ],
            discriminator: { propertyName: "fable" },
          },
          Garnet: {
            allOf: [{ $ref: "#/components/schemas/Amber" }],
            type: "object",
            properties: { name: { type: "string" } },
          },
          Harbor: {
            allOf: [{ $ref: "#/components/schemas/Amber" }],
            type: "object",
            properties: { indigo: { type: "string" } },
          },
          Jasper: {
            allOf: [{ $ref: "#/components/schemas/Amber" }],
            type: "object",
            properties: { kestrel: { type: "boolean" } },
          },
        },
      },
    },
  ],
  "openapitools/OneOfDiffTest.testDiffDifferentMapping": [
    {
      openapi: "3.0.0",
      info: { version: "1.0.0", title: "Text 1" },
      paths: {
        "/amber/birch": {
          get: {
            parameters: [{ name: "cedar", in: "query", schema: { items: { enum: ["delta"] } } }],
            responses: {
              "200": {
                description: "Text 2",
                content: {
                  "application/json": {
                    schema: { properties: { ember: { items: { $ref: "#/components/schemas/Amber" } } } },
                  },
                },
              },
            },
            security: [{ fable: [] }],
          },
        },
      },
      components: {
        schemas: {
          Amber: {
            properties: {},
            oneOf: [
              { $ref: "#/components/schemas/Garnet" },
              { $ref: "#/components/schemas/Harbor" },
              { $ref: "#/components/schemas/Indigo" },
            ],
            discriminator: { propertyName: "jasper" },
          },
          Garnet: { allOf: [{ $ref: "#/components/schemas/Amber" }] },
          Harbor: { allOf: [{ $ref: "#/components/schemas/Amber" }] },
          Indigo: { allOf: [{ $ref: "#/components/schemas/Amber" }], properties: {} },
        },
      },
    },
    {
      openapi: "3.0.0",
      info: { version: "1.0.0", title: "Text 1" },
      paths: {
        "/amber/birch": {
          get: {
            parameters: [{ name: "cedar", in: "query", schema: { items: { enum: ["delta"] } } }],
            responses: {
              "200": {
                description: "Text 2",
                content: {
                  "application/json": {
                    schema: { properties: { ember: { items: { $ref: "#/components/schemas/Amber" } } } },
                  },
                },
              },
            },
            security: [{ fable: [] }],
          },
        },
      },
      components: {
        schemas: {
          Amber: {
            properties: {},
            oneOf: [
              { $ref: "#/components/schemas/Garnet" },
              { $ref: "#/components/schemas/Harbor" },
              { $ref: "#/components/schemas/Indigo" },
            ],
            discriminator: { propertyName: "jasper", mapping: { harbor: "#/components/schemas/Harbor" } },
          },
          Garnet: { allOf: [{ $ref: "#/components/schemas/Amber" }] },
          Harbor: { allOf: [{ $ref: "#/components/schemas/Amber" }] },
          Indigo: { allOf: [{ $ref: "#/components/schemas/Amber" }], properties: {} },
        },
      },
    },
  ],
  "openapitools/OneOfDiffTest.testDiffSameWithOneOf": [
    {
      openapi: "3.0.0",
      info: { version: "1.0.0", title: "Text 1" },
      paths: {
        "/amber/birch": {
          get: {
            parameters: [{ name: "cedar", in: "query", schema: { items: { enum: ["delta"] } } }],
            responses: {
              "200": {
                description: "Text 2",
                content: {
                  "application/json": {
                    schema: { properties: { ember: { items: { $ref: "#/components/schemas/Amber" } } } },
                  },
                },
              },
            },
            security: [{ fable: [] }],
          },
        },
      },
      components: {
        schemas: {
          Amber: {
            properties: {},
            oneOf: [{}, { $ref: "#/components/schemas/Garnet" }, {}],
            discriminator: { propertyName: "harbor" },
          },
          Garnet: {
            allOf: [{ $ref: "#/components/schemas/Amber" }],
            type: "object",
            properties: { indigo: { type: "string" } },
          },
        },
      },
    },
    {
      openapi: "3.0.0",
      info: { version: "1.0.0", title: "Text 1" },
      paths: {
        "/amber/birch": {
          get: {
            parameters: [{ name: "cedar", in: "query", schema: { items: { enum: ["delta"] } } }],
            responses: {
              "200": {
                description: "Text 2",
                content: {
                  "application/json": {
                    schema: { properties: { ember: { items: { $ref: "#/components/schemas/Amber" } } } },
                  },
                },
              },
            },
            security: [{ fable: [] }],
          },
        },
      },
      components: {
        schemas: {
          Amber: {
            properties: {},
            oneOf: [{}, { $ref: "#/components/schemas/Jasper" }, {}],
            discriminator: { propertyName: "harbor" },
          },
          Jasper: {
            allOf: [{ $ref: "#/components/schemas/Amber" }],
            type: "object",
            properties: { indigo: { type: "string" } },
          },
        },
      },
    },
  ],
}
