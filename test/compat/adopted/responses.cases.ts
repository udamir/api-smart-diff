// Adopted cases, responses: 42 asd-authored cases covering 98 original tests of other diff tools
// (compat-suites 11, criteo-comparator 15, fork 2, libopenapi 20, oasdiff 5, openapitools 38, optic 7); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-RESPONSES-001",
    title: "API version from `1.0.0` to `2.0.0` (+7 more)",
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(added_property_in_response)"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { items: { $ref: "#/components/schemas/Birch" } } } },
                },
                "404": { description: "Text 3", content: { "application/json": { schema: { properties: {} } } } },
                "500": { $ref: "#/components/responses/Cedar" },
              },
            },
          },
        },
        components: {
          schemas: { Birch: { properties: {} } },
          responses: {
            Cedar: { description: "Text 4", content: { "application/json": { schema: { properties: {} } } } },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "2.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { items: { $ref: "#/components/schemas/Birch" } } } },
                },
                "404": {
                  description: "Text 3",
                  content: {
                    "application/json": { schema: { properties: { message: { required: true, type: "string" } } } },
                  },
                },
                "500": { $ref: "#/components/responses/Cedar" },
              },
            },
          },
        },
        components: {
          schemas: { Birch: { properties: { delta: { type: "string" }, ember: { type: "integer" } } } },
          responses: {
            Cedar: {
              description: "Text 4",
              content: {
                "application/json": { schema: { properties: { message: { required: true, type: "string" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/get/responses/200/content/application~1json/schema/items/properties/delta", "add", "N", 1],
      ["paths/~1amber/get/responses/200/content/application~1json/schema/items/properties/ember", "add", "N", 1],
      ["paths/~1amber/get/responses/404/content/application~1json/schema/properties/message", "add", "N", 1],
      ["paths/~1amber/get/responses/500/content/application~1json/schema/properties/message", "add", "N", 1],
      ["components/schemas/Birch/properties/delta", "add", "N", 1],
      ["components/schemas/Birch/properties/ember", "add", "N", 1],
      ["components/responses/Cedar/content/application~1json/schema/properties/message", "add", "N", 1],
    ],
  },
  {
    id: "AD-RESPONSES-002",
    title: "API version from `1.0.0` to `2.0.0` (+5 more)",
    covers: [
      "cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(added_readOnly_property_in_response)",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { items: { $ref: "#/components/schemas/Birch" } } } },
                },
                "404": { description: "Text 3", content: { "application/json": { schema: { properties: {} } } } },
                "500": { $ref: "#/components/responses/Cedar" },
              },
            },
          },
        },
        components: {
          schemas: { Birch: { properties: {} } },
          responses: {
            Cedar: { description: "Text 4", content: { "application/json": { schema: { properties: {} } } } },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "2.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { items: { $ref: "#/components/schemas/Birch" } } } },
                },
                "404": {
                  description: "Text 3",
                  content: {
                    "application/json": { schema: { properties: { message: { readOnly: true, type: "string" } } } },
                  },
                },
                "500": { $ref: "#/components/responses/Cedar" },
              },
            },
          },
        },
        components: {
          schemas: { Birch: { properties: { delta: { readOnly: true, type: "string" } } } },
          responses: {
            Cedar: {
              description: "Text 4",
              content: {
                "application/json": { schema: { properties: { message: { readOnly: true, type: "string" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/get/responses/200/content/application~1json/schema/items/properties/delta", "add", "N", 1],
      ["paths/~1amber/get/responses/404/content/application~1json/schema/properties/message", "add", "N", 1],
      ["paths/~1amber/get/responses/500/content/application~1json/schema/properties/message", "add", "N", 1],
      ["components/schemas/Birch/properties/delta", "add", "N", 1],
      ["components/responses/Cedar/content/application~1json/schema/properties/message", "add", "N", 1],
    ],
  },
  {
    id: "AD-RESPONSES-003",
    title: 'API version from `"1.0"` to `"2.0"` (+2 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(added_response_code)"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/Operations": { post: { responses: {} } },
          "/amber/Parameters/{a}": { get: { responses: {} } },
          "/amber/Responses": { get: { responses: {} } },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/Operations": { post: { responses: { "200": { description: null } } } },
          "/amber/Parameters/{a}": { get: { responses: {} } },
          "/amber/Responses": { get: { responses: { "202": { description: null } } } },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1Operations/post/responses/200", "add", "N", 1],
      ["paths/~1amber~1Responses/get/responses/202", "add", "N", 1],
    ],
  },
  {
    id: "AD-RESPONSES-004",
    title: 'API version from `"1.0"` to `"2.0"` (+1 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(added_schema_in_response)"],
    notes: ["TE-openapitools-response-schema-added-incompatible"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: { "/amber/Parameters": { put: { responses: { "200": { content: { "application/json": {} } } } } } },
        components: {
          schemas: { Birch: { discriminator: { propertyName: "cedar" }, properties: { cedar: { enum: ["delta"] } } } },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/Parameters": {
            put: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
              },
            },
          },
        },
        components: {
          schemas: { Birch: { discriminator: { propertyName: "cedar" }, properties: { cedar: { enum: ["delta"] } } } },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1Parameters/put/responses/200/content/application~1json/schema", "add", "N", 1],
    ],
  },
  {
    id: "AD-RESPONSES-005",
    title: 'API version from `"1.0"` to `"2.0"` (+4 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(constant_status_has_changed)"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/Parameters": {
            put: { parameters: [{ $ref: "#/components/parameters/birch" }, { $ref: "#/components/parameters/cedar" }] },
          },
        },
        components: {
          parameters: {
            birch: { name: "birch", in: "query", schema: {} },
            cedar: { name: "cedar", in: "query", schema: { enum: ["delta"] } },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/Parameters": {
            put: { parameters: [{ $ref: "#/components/parameters/birch" }, { $ref: "#/components/parameters/cedar" }] },
          },
        },
        components: {
          parameters: {
            birch: { name: "birch", in: "query", schema: {} },
            cedar: { name: "cedar", in: "query", schema: { enum: ["delta", "ember", "fable"] } },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1Parameters/put/parameters/1/schema/enum/1", "add", "N", 1],
      ["paths/~1amber~1Parameters/put/parameters/1/schema/enum/2", "add", "N", 1],
      ["components/parameters/cedar/schema/enum/1", "add", "N", 1],
      ["components/parameters/cedar/schema/enum/2", "add", "N", 1],
    ],
  },
  {
    id: "AD-RESPONSES-006",
    title: "API version from `0.1.0` to `0.2.0` (+1 more)",
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(enum_direction_path_remove)"],
    notes: ["CONV-criteo-warning-scale"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber/{path}": {
            post: {
              parameters: [{ name: "path", in: "path", required: true, schema: { enum: ["birch", "cedar"] } }],
              responses: {},
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.2.0" },
        paths: {
          "/amber/{path}": {
            post: {
              parameters: [{ name: "path", in: "path", required: true, schema: { enum: ["birch"] } }],
              responses: {},
            },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1{path}/post/parameters/0/schema/enum/1", "remove", "B", 1],
    ],
  },
  {
    id: "AD-RESPONSES-007",
    title: "API version from `0.1.0` to `0.2.0` (+1 more)",
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(enum_direction_response_add)"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber/{path}": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { birch: { enum: ["cedar"] } } } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.2.0" },
        paths: {
          "/amber/{path}": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { birch: { enum: ["cedar", "delta"] } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      [
        "paths/~1amber~1{path}/post/responses/200/content/application~1json/schema/properties/birch/enum/1",
        "add",
        "R",
        1,
      ],
    ],
  },
  {
    id: "AD-RESPONSES-008",
    title: "API version from `0.1.0` to `0.2.0` (+2 more)",
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(enum_direction_response_ref_add)"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber/{path}": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { properties: { birch: { $ref: "#/components/schemas/Cedar" } } } },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          birch: { $ref: "#/components/schemas/Cedar" },
                          delta: { $ref: "#/components/schemas/Ember" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        components: { schemas: { Ember: { enum: ["fable", "garnet"] }, Cedar: {} } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.2.0" },
        paths: {
          "/amber/{path}": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { properties: { birch: { $ref: "#/components/schemas/Cedar" } } } },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          birch: { $ref: "#/components/schemas/Cedar" },
                          delta: { $ref: "#/components/schemas/Ember" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        components: { schemas: { Ember: { enum: ["fable", "garnet", "harbor"] }, Cedar: {} } },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      [
        "paths/~1amber~1{path}/post/responses/200/content/application~1json/schema/properties/delta/enum/2",
        "add",
        "R",
        1,
      ],
      ["components/schemas/Ember/enum/2", "add", "R", 1],
    ],
  },
  {
    id: "AD-RESPONSES-009",
    title: "API version from `0.1.0` to `0.2.0` (+2 more)",
    covers: [
      "cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(enum_direction_response_ref_remove)",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber/{path}": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { properties: { birch: { $ref: "#/components/schemas/Cedar" } } } },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          birch: { $ref: "#/components/schemas/Cedar" },
                          delta: { $ref: "#/components/schemas/Ember" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        components: { schemas: { Ember: { enum: ["fable", "garnet"] }, Cedar: {} } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.2.0" },
        paths: {
          "/amber/{path}": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { properties: { birch: { $ref: "#/components/schemas/Cedar" } } } },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          birch: { $ref: "#/components/schemas/Cedar" },
                          delta: { $ref: "#/components/schemas/Ember" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        components: { schemas: { Ember: { enum: ["garnet"] }, Cedar: {} } },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      [
        "paths/~1amber~1{path}/post/responses/200/content/application~1json/schema/properties/delta/enum/0",
        "remove",
        "N",
        1,
      ],
      ["components/schemas/Ember/enum/0", "remove", "N", 1],
    ],
  },
  {
    id: "AD-RESPONSES-010",
    title: "API version from `0.1.0` to `0.2.0` (+1 more)",
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(enum_direction_response_remove)"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber/{path}": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { birch: { enum: ["cedar", "delta"] } } } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.2.0" },
        paths: {
          "/amber/{path}": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { birch: { enum: ["delta"] } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      [
        "paths/~1amber~1{path}/post/responses/200/content/application~1json/schema/properties/birch/enum/0",
        "remove",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-RESPONSES-011",
    title: 'API version from `"1.0"` to `"2.0"` (+2 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(removed_response_code)"],
    notes: ["CONV-criteo-warning-scale"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/Operations": { post: { responses: { "200": { description: null } } } },
          "/amber/Parameters/{a}": { get: { responses: {} } },
          "/amber/Responses": { get: { responses: { "202": { description: null } } } },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/Operations": { post: { responses: {} } },
          "/amber/Parameters/{a}": { get: { responses: {} } },
          "/amber/Responses": { get: { responses: {} } },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1Operations/post/responses/200", "remove", "B", 1],
      ["paths/~1amber~1Responses/get/responses/202", "remove", "B", 1],
    ],
  },
  {
    id: "AD-RESPONSES-012",
    title: 'API version from `"1.0"` to `"2.0"` (+1 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(removed_schema_in_response)"],
    notes: ["CONV-criteo-warning-scale"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/Parameters": {
            put: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
              },
            },
          },
        },
        components: {
          schemas: { Birch: { discriminator: { propertyName: "cedar" }, properties: { cedar: { enum: ["delta"] } } } },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: { "/amber/Parameters": { put: { responses: { "200": { content: { "application/json": {} } } } } } },
        components: {
          schemas: { Birch: { discriminator: { propertyName: "cedar" }, properties: { cedar: { enum: ["delta"] } } } },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1Parameters/put/responses/200/content/application~1json/schema", "remove", "B", 1],
    ],
  },
  {
    id: "AD-RESPONSES-013",
    title: "API version from `1.0.0` to `2.0.0` (+4 more)",
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(required_status_changed)"],
    notes: ["CONV-criteo-warning-scale"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            get: {
              parameters: [
                { name: "tags", in: "query", required: true, schema: {} },
                { $ref: "#/components/parameters/birch" },
              ],
              requestBody: { content: {} },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { items: { $ref: "#/components/schemas/Cedar" } } } },
                },
              },
            },
          },
        },
        components: {
          schemas: { Cedar: {} },
          parameters: { birch: { name: "birch", in: "query", required: true, schema: {} } },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "2.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            get: {
              parameters: [
                { name: "tags", in: "query", required: false, schema: {} },
                { $ref: "#/components/parameters/birch" },
              ],
              requestBody: { content: {}, required: true },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { items: { $ref: "#/components/schemas/Cedar" } } } },
                },
              },
            },
          },
        },
        components: {
          schemas: { Cedar: {} },
          parameters: { birch: { name: "birch", in: "query", required: false, schema: {} } },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/get/parameters/0/required", "remove", "N", 1],
      ["paths/~1amber/get/parameters/1/required", "remove", "N", 1],
      ["paths/~1amber/get/requestBody/required", "add", "B", 1],
      ["components/parameters/birch/required", "remove", "N", 1],
    ],
  },
  {
    id: "AD-RESPONSES-014",
    title: 'API version from `"1.0"` to `"2.0"` (+5 more)',
    covers: [
      "cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(response_body_format_now_supported)",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  content: { "application/json": { schema: { items: { $ref: "#components/schemas/Birch" } } } },
                },
              },
            },
          },
          "/amber/{id}": {
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
                "404": { $ref: "#/components/responses/Cedar" },
              },
            },
          },
        },
        components: {
          schemas: { Birch: { properties: { delta: { enum: ["ember"] } } } },
          responses: { Cedar: { content: {} } },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  content: {
                    "application/json": { schema: { items: { $ref: "#components/schemas/Birch" } } },
                    "application/xml": { schema: { type: "array", items: { $ref: "#components/schemas/Birch" } } },
                  },
                },
              },
            },
          },
          "/amber/{id}": {
            get: {
              responses: {
                "200": {
                  content: {
                    "text/plain": { schema: { type: "integer" } },
                    "application/json": { schema: { $ref: "#/components/schemas/Birch" } },
                    "application/xml": { schema: { $ref: "#/components/schemas/Birch" } },
                  },
                },
                "404": { $ref: "#/components/responses/Cedar" },
              },
            },
          },
        },
        components: {
          schemas: { Birch: { properties: { delta: { enum: ["ember"] } } } },
          responses: { Cedar: { content: { "text/plain": { schema: { type: "string" } } } } },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/get/responses/200/content/application~1xml", "add", "N", 1],
      ["paths/~1amber~1{id}/get/responses/200/content/text~1plain", "add", "N", 1],
      ["paths/~1amber~1{id}/get/responses/200/content/application~1xml", "add", "N", 1],
      ["paths/~1amber~1{id}/get/responses/404/content/text~1plain", "add", "N", 1],
      ["components/responses/Cedar/content/text~1plain", "add", "N", 1],
    ],
  },
  {
    id: "AD-RESPONSES-015",
    title: 'API version from `"1.0"` to `"2.0"` (+3 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(x-ms-paths)"],
    notes: ["CONV-criteo-warning-scale"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {},
        "x-amber-paths": {
          "/birch/query-cedar?delta=ember": {
            get: { parameters: [{ name: "id", in: "query", required: false, schema: {} }], responses: {} },
          },
          "/birch/query-cedar?delta=file": {
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } } },
              },
            },
          },
        },
        components: { schemas: { Fable: { properties: { garnet: { type: "integer" } } } } },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {},
        "x-amber-paths": {
          "/birch/query-cedar?delta=ember": {
            get: { parameters: [{ name: "id", in: "query", required: true, schema: {} }], responses: {} },
          },
        },
        components: { schemas: { Fable: { properties: { garnet: { type: "string" } } } } },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["x-amber-paths/~1birch~1query-cedar?delta=file", "remove", "A", 1],
      ["x-amber-paths/~1birch~1query-cedar?delta=ember/get/parameters/0/required", "replace", "A", 1],
      ["components/schemas/Fable/properties/garnet/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-RESPONSES-016",
    title: "OpenAPI version from `3.0.4` to `3.1.0` (+1 more)",
    covers: [
      "cmx:fork:test/oas-30-to-31.test.ts::OpenAPI 3.0 to 3.1 Comparison Tests could compare overridden description via reference object",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        openapi: "3.0.4",
        info: { title: "Text 1", version: "1.0.12" },
        paths: { "/amber": { post: { responses: { "200": { $ref: "#/components/responses/birch" } } } } },
        components: { responses: { birch: { description: "Text 2" } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": { post: { responses: { "200": { $ref: "#/components/responses/birch", description: "Text 3" } } } },
        },
        components: { responses: { birch: { description: "Text 2" } } },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["paths/~1amber/post/responses/200/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-RESPONSES-017",
    title: "annotation (description) of Response 200 from `Text 1` to `Text 2`",
    covers: [
      "cmx:fork:test/pathItems.rules.test.ts::Openapi3.1 Components PathItems Rules reports changes to path items in components",
    ],
    docs: [
      {
        openapi: "3.1.0",
        components: { pathItems: { amber: { post: { responses: { "200": { description: "Text 1" } } } } } },
      },
      {
        openapi: "3.1.0",
        components: { pathItems: { amber: { post: { responses: { "200": { description: "Text 2" } } } } } },
      },
    ],
    expect: [["components/pathItems/amber/post/responses/200/description", "replace", "A", 1]],
  },
  {
    id: "AD-RESPONSES-018",
    title: "possible value `ember` from `cedar` in Request Body content (application/json) (+6 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestPartialOneOfRivalCannotProveAnUnchangedResponse#1",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestPartialOneOfRivalCannotProveAnUnchangedResponse#2",
      "cmx:libopenapi:what-changed/model/schema_usage_test.go::TestRequiredNewReadOnlyResponseProperty",
    ],
    notes: ["POLICY-160", "ISSUE-476"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [
                        { $ref: "#/components/schemas/Birch" },
                        { type: "object", properties: { cedar: { enum: ["ember"] }, indigo: { type: "integer" } } },
                        { type: "object", properties: { cedar: { enum: ["ember"] }, harbor: { type: "integer" } } },
                      ],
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
                        oneOf: [
                          { $ref: "#/components/schemas/Birch" },
                          { type: "object", properties: { cedar: { enum: ["ember"] }, indigo: { type: "integer" } } },
                          { type: "object", properties: { cedar: { enum: ["ember"] }, harbor: { type: "integer" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/fable": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Garnet" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: {
              type: "object",
              properties: {
                cedar: { enum: ["delta", "ember"] },
                harbor: { type: "string" },
                indigo: { type: "string" },
              },
            },
            Garnet: { required: ["name"], properties: {} },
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
                  "application/json": {
                    schema: {
                      oneOf: [
                        { $ref: "#/components/schemas/Birch" },
                        { type: "object", properties: { cedar: { enum: ["ember"] }, indigo: { type: "integer" } } },
                        { type: "object", properties: { cedar: { enum: ["ember"] }, harbor: { type: "integer" } } },
                      ],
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
                        oneOf: [
                          { $ref: "#/components/schemas/Birch" },
                          { type: "object", properties: { cedar: { enum: ["ember"] }, indigo: { type: "integer" } } },
                          { type: "object", properties: { cedar: { enum: ["ember"] }, harbor: { type: "integer" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/fable": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Garnet" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: {
              type: "object",
              properties: { cedar: { enum: ["delta"] }, harbor: { type: "string" }, indigo: { type: "string" } },
            },
            Garnet: { required: ["name", "id"], properties: { id: { type: "string", readOnly: true } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1fable/post/responses/200/content/application~1json/schema/required/1", "add", "N", 1],
      ["paths/~1fable/post/responses/200/content/application~1json/schema/properties/id", "add", "N", 1],
      ["components/schemas/Birch/properties/cedar/enum/1", "remove", "B", 1],
      ["components/schemas/Garnet/required/1", "add", "N", 1],
      ["components/schemas/Garnet/properties/id", "add", "N", 1],
      [
        "paths/~1amber/post/requestBody/content/application~1json/schema/oneOf/0/properties/cedar/enum/1",
        "remove",
        "B",
        1,
      ],
      [
        "paths/~1amber/post/responses/200/content/application~1json/schema/oneOf/0/properties/cedar/enum/1",
        "remove",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-RESPONSES-019",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/response_test.go::TestCompareResponse_V3"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "200": { description: "Text 2", links: {}, "x-amber": "birch" } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "200": { description: "Text 2", links: {}, "x-amber": "birch" } } } } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-RESPONSES-020",
    title: "extension `x-summary` from Response 200 (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/response_test.go::TestCompareResponse_V3_BreakingExtensionRemovalCounted",
      "cmx:libopenapi:what-changed/model/responses_test.go::TestCompareResponses_V3_BreakingNestedResponseExtensionRemovalCounted",
      "cmx:libopenapi:what-changed/reports/summary_test.go::TestCreateSummary_OverallReport_CountsBreakingResponseExtensions",
    ],
    notes: ["RC-conv-extensions-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": { get: { responses: { "200": { description: "Text 2", "x-summary": "Text 3" } } } },
          "/amber": { get: { responses: { "500": { description: "Text 2", "x-summary": "Text 3" } } } },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": { get: { responses: { "200": { description: "Text 2" } } } },
          "/amber": { get: { responses: { "500": { description: "Text 2" } } } },
        },
      },
    ],
    expect: [
      ["paths/~1x/get/responses/200/x-summary", "remove", "A", 1],
      ["paths/~1amber/get/responses/500/x-summary", "remove", "A", 1],
    ],
  },
  {
    id: "AD-RESPONSES-021",
    title: "annotation (server) from Response 200 (+5 more)",
    covers: ["cmx:libopenapi:what-changed/model/response_test.go::TestCompareResponse_V3_Modify"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { type: "string" } } },
                  headers: { amber: { description: "Text 3" } },
                  links: { birch: { operationId: "cedar" } },
                  server: { url: "https://delta.ember" },
                  "x-fable": "garnet",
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
          "/x": {
            get: {
              responses: {
                "200": {
                  links: { birch: { operationId: "harbor" } },
                  content: { "application/json": { schema: { type: "int" } } },
                  description: "Text 4",
                  headers: { amber: { description: "Text 5" } },
                  "x-fable": "indigo",
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/get/responses/200/server", "remove", "A", 1],
      ["paths/~1x/get/responses/200/description", "replace", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/type", "replace", "B", 1],
      ["paths/~1x/get/responses/200/headers/amber/description", "replace", "A", 1],
      ["paths/~1x/get/responses/200/links/birch/operationId", "replace", "B", 1],
      ["paths/~1x/get/responses/200/x-fable", "replace", "A", 1],
    ],
  },
  {
    id: "AD-RESPONSES-022",
    title: "annotation (summary) of Response 200 from `Text 2` to `Text 4`",
    covers: ["cmx:libopenapi:what-changed/model/response_test.go::TestCompareResponse_V3_OpenAPI32_Summary"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "200": { summary: "Text 2", description: "Text 3" } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "200": { summary: "Text 4", description: "Text 3" } } } } },
      },
    ],
    expect: [["paths/~1x/get/responses/200/summary", "replace", "A", 1]],
  },
  {
    id: "AD-RESPONSES-023",
    title: "annotation (summary) `Text 3` to Response 200",
    covers: ["cmx:libopenapi:what-changed/model/response_test.go::TestCompareResponse_V3_OpenAPI32_Summary_Add"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "200": { description: "Text 2" } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "200": { summary: "Text 3", description: "Text 2" } } } } },
      },
    ],
    expect: [["paths/~1x/get/responses/200/summary", "add", "A", 1]],
  },
  {
    id: "AD-RESPONSES-024",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/responses_test.go::TestCompareResponses_V3"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "x-amber": "birch", default: { description: "Text 2" } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "x-amber": "birch", default: { description: "Text 2" } } } } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-RESPONSES-025",
    title: "Response default",
    covers: ["cmx:libopenapi:what-changed/model/responses_test.go::TestCompareResponses_V3_AddDefault"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "x-amber": "birch" } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "x-amber": "birch", default: { description: "Text 2" } } } } },
      },
    ],
    expect: [["paths/~1x/get/responses/default", "add", "N", 1]],
  },
  {
    id: "AD-RESPONSES-026",
    title: "media type `application/json` from Response 200 (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/responses_test.go::TestCompareResponses_V3_AddRemoveMediaType"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": { get: { responses: { "200": { content: { "application/json": { schema: { type: "int" } } } } } } },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": { get: { responses: { "200": { content: { "application/xml": { schema: { type: "int" } } } } } } },
        },
      },
    ],
    expect: [
      ["paths/~1x/get/responses/200/content/application~1json", "remove", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1xml", "add", "N", 1],
    ],
  },
  {
    id: "AD-RESPONSES-027",
    title: "extension `x-summary` from operation `GET /x`",
    covers: [
      "cmx:libopenapi:what-changed/model/responses_test.go::TestCompareResponses_V3_BreakingExtensionRemovalCounted",
    ],
    notes: ["RC-conv-extensions-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "x-summary": "Text 2" } } } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: { responses: {} } } } },
    ],
    expect: [["paths/~1x/get/responses/x-summary", "remove", "A", 1]],
  },
  {
    id: "AD-RESPONSES-028",
    title: "Response 404 (+2 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/responses_test.go::TestCompareResponses_V3_ConfigurableCodesBreaking#1",
      "cmx:libopenapi:what-changed/model/responses_test.go::TestCompareResponses_V3_ConfigurableCodesBreaking#2",
      "cmx:libopenapi:what-changed/model/responses_test.go::TestCompareResponses_V3_ConfigurableCodesBreaking#3",
    ],
    notes: ["RC-harness-custom-rule-config"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "404": { description: "Text 2" }, "500": { description: "Text 3" } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "418": { description: "Text 4" } } } } },
      },
    ],
    expect: [
      ["paths/~1x/get/responses/404", "remove", "N", 1],
      ["paths/~1x/get/responses/500", "remove", "N", 1],
      ["paths/~1x/get/responses/418", "add", "N", 1],
    ],
  },
  {
    id: "AD-RESPONSES-029",
    title: "annotation (description) of Response 200 from `Text 2` to `Text 5` (+3 more)",
    covers: ["cmx:libopenapi:what-changed/model/responses_test.go::TestCompareResponses_V3_ModifyCode"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": { description: "Text 2" },
                "404": { description: "Text 3" },
                "x-amber": "birch",
                default: { description: "Text 4" },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": { description: "Text 5" },
                "404": { description: "Text 6" },
                default: { description: "Text 7" },
                "x-amber": "cedar",
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/get/responses/200/description", "replace", "A", 1],
      ["paths/~1x/get/responses/404/description", "replace", "A", 1],
      ["paths/~1x/get/responses/default/description", "replace", "A", 1],
      ["paths/~1x/get/responses/x-amber", "replace", "A", 1],
    ],
  },
  {
    id: "AD-RESPONSES-030",
    title: "annotation (description) of Response default from `Text 2` to `Text 3`",
    covers: ["cmx:libopenapi:what-changed/model/responses_test.go::TestCompareResponses_V3_ModifyDefault"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "x-amber": "birch", default: { description: "Text 2" } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "x-amber": "birch", default: { description: "Text 3" } } } } },
      },
    ],
    expect: [["paths/~1x/get/responses/default/description", "replace", "A", 1]],
  },
  {
    id: "AD-RESPONSES-031",
    title: "Response default",
    covers: ["cmx:libopenapi:what-changed/model/responses_test.go::TestCompareResponses_V3_RemoveDefault"],
    notes: ["RC-conv-loosening-non-breaking"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "x-amber": "birch", default: { description: "Text 2" } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "x-amber": "birch" } } } },
      },
    ],
    expect: [["paths/~1x/get/responses/default", "remove", "N", 1]],
  },
  {
    id: "AD-RESPONSES-032",
    title: "possible value `enum-birch-cedar-3` to `enum-birch` in Response 200 content (application/json) (+29 more)",
    covers: [
      "cmx:openapitools:backcompat/ApiResponseBCTest.java::changedButCompatible",
      "cmx:openapitools:backcompat/ApiResponseBCTest.java::decreased",
      "cmx:openapitools:backcompat/EnumBCTest.java::responseIncreased",
      "cmx:openapitools:backcompat/MaxLengthBCTest.java::responseMaxLengthIncreased",
      "cmx:openapitools:backcompat/MinLengthBCTest.java::responseMinLengthDecreasedButCompatible",
      "cmx:openapitools:backcompat/MinLengthBCTest.java::responseMinLengthIncreased",
      "cmx:openapitools:backcompat/NumericRangeBCTest.java::responseExclusiveMaxDeleted",
      "cmx:openapitools:backcompat/NumericRangeBCTest.java::responseExclusiveMaxUnset",
      "cmx:openapitools:backcompat/NumericRangeBCTest.java::responseExclusiveMinDeleted",
      "cmx:openapitools:backcompat/NumericRangeBCTest.java::responseExclusiveMinUnset",
      "cmx:openapitools:backcompat/NumericRangeBCTest.java::responseMaxDeleted",
      "cmx:openapitools:backcompat/NumericRangeBCTest.java::responseMaxIncreased",
      "cmx:openapitools:backcompat/NumericRangeBCTest.java::responseMaxIncreasedIsIncompatibleByDefault",
      "cmx:openapitools:backcompat/NumericRangeBCTest.java::responseMinDecreased",
      "cmx:openapitools:backcompat/NumericRangeBCTest.java::responseMinDeleted",
      "cmx:openapitools:backcompat/RequiredBCTest.java::responseRequiredDecreased",
      "cmx:openapitools:backcompat/WriteOnlyBCTest.java::responseWriteOnlyIncreased",
      "cmx:openapitools:backcompat/WriteOnlyBCTest.java::responseWriteOnlyRequiredDecreased",
    ],
    notes: ["CONV-openapitools-optin-prop-rules", "CONV-response-bound-loosened-risky"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { "enum-birch": { enum: ["enum-birch-cedar-1", "enum-birch-cedar-2"] } } },
                    },
                  },
                },
              },
            },
          },
          "/delta": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { properties: { ember: { writeOnly: true }, fable: {} } } },
                  },
                },
              },
            },
          },
          "/garnet": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { harbor: { writeOnly: true } } } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { harbor: { writeOnly: true } } } } },
                },
              },
            },
          },
          "/indigo": { get: { responses: {} } },
          "/indigo/jasper": { post: { description: "Text 2" } },
          "/kestrel": { get: { responses: { "400": { description: "Text 2" } } } },
          "/lagoon": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { maxLength: 16 } }, "application/xml": { schema: {} } },
                },
              },
            },
          },
          "/maple": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { minLength: 5 } }, "application/xml": { schema: {} } },
                },
              },
            },
          },
          "/nectar": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { minLength: 5 } }, "application/xml": { schema: {} } },
                },
              },
            },
          },
          "/onyx": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/xml": { schema: { maximum: 20, exclusiveMaximum: true } } },
                },
              },
            },
          },
          "/pepper": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/xml": { schema: { maximum: 20, exclusiveMaximum: true } } },
                },
              },
            },
          },
          "/quartz": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/xml": { schema: { minimum: 10, exclusiveMinimum: true } } },
                },
              },
            },
          },
          "/raven": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/xml": { schema: { minimum: 10, exclusiveMinimum: true } } },
                },
              },
            },
          },
          "/saffron": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/text": { schema: { maximum: 20 } },
                    "application/xml": { schema: { maximum: 20, exclusiveMaximum: true } },
                  },
                },
              },
            },
          },
          "/timber": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/text": { schema: { maximum: 20 } },
                    "application/xml": { schema: { maximum: 20, exclusiveMaximum: true } },
                  },
                },
              },
            },
          },
          "/umber": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/text": { schema: { minimum: 10 } },
                    "application/xml": { schema: { minimum: 10, exclusiveMinimum: true } },
                  },
                },
              },
            },
          },
          "/velvet": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/text": { schema: { minimum: 10 } },
                    "application/xml": { schema: { minimum: 10, exclusiveMinimum: true } },
                  },
                },
              },
            },
          },
          "/willow": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { properties: { yarrow: {} }, required: ["zephyr", "yarrow"] } },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          "enum-birch": { enum: ["enum-birch-cedar-1", "enum-birch-cedar-2", "enum-birch-cedar-3"] },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
          "/delta": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { ember: { writeOnly: true }, fable: { writeOnly: true } } },
                    },
                  },
                },
              },
            },
          },
          "/garnet": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { harbor: { writeOnly: true } } } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { harbor: {} } } } },
                },
              },
            },
          },
          "/indigo": { get: { responses: { "201": { description: "Text 3" } } } },
          "/indigo/jasper": { post: { responses: { "200": { description: "Text 4" } } } },
          "/kestrel": { get: { responses: {} } },
          "/lagoon": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { maxLength: 20 } },
                    "application/xml": { schema: { maxLength: 20 } },
                  },
                },
              },
            },
          },
          "/maple": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { minLength: 3 } },
                    "application/xml": { schema: { minLength: 3 } },
                  },
                },
              },
            },
          },
          "/nectar": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { minLength: 10 } },
                    "application/xml": { schema: { minLength: 10 } },
                  },
                },
              },
            },
          },
          "/onyx": {
            post: {
              responses: {
                "200": { description: "Text 2", content: { "application/xml": { schema: { maximum: 20 } } } },
              },
            },
          },
          "/pepper": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/xml": { schema: { maximum: 20, exclusiveMaximum: false } } },
                },
              },
            },
          },
          "/quartz": {
            post: {
              responses: {
                "200": { description: "Text 2", content: { "application/xml": { schema: { minimum: 10 } } } },
              },
            },
          },
          "/raven": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/xml": { schema: { minimum: 10, exclusiveMinimum: false } } },
                },
              },
            },
          },
          "/saffron": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/text": { schema: {} },
                    "application/xml": { schema: { exclusiveMaximum: true } },
                  },
                },
              },
            },
          },
          "/timber": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/text": { schema: { maximum: 21 } },
                    "application/xml": { schema: { maximum: 21, exclusiveMaximum: true } },
                  },
                },
              },
            },
          },
          "/umber": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/text": { schema: { minimum: 9 } },
                    "application/xml": { schema: { minimum: 9, exclusiveMinimum: true } },
                  },
                },
              },
            },
          },
          "/velvet": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/text": { schema: {} },
                    "application/xml": { schema: { exclusiveMinimum: true } },
                  },
                },
              },
            },
          },
          "/willow": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { yarrow: {} }, required: ["zephyr"] } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/responses/200/content/application~1json/schema/properties/enum-birch/enum/2", "add", "R", 1],
      ["paths/~1delta/post/responses/200/content/application~1json/schema/properties/fable/writeOnly", "add", "N", 1],
      [
        "paths/~1garnet/post/responses/200/content/application~1json/schema/properties/harbor/writeOnly",
        "remove",
        "N",
        1,
      ],
      ["paths/~1indigo/get/responses/201", "add", "N", 1],
      ["paths/~1indigo~1jasper/post/description", "remove", "A", 1],
      ["paths/~1indigo~1jasper/post/responses", "add", "N", 1],
      ["paths/~1kestrel/get/responses/400", "remove", "N", 1],
      ["paths/~1lagoon/post/responses/200/content/application~1json/schema/maxLength", "replace", "B", 1],
      ["paths/~1lagoon/post/responses/200/content/application~1xml/schema/maxLength", "add", "N", 1],
      ["paths/~1maple/post/responses/200/content/application~1json/schema/minLength", "replace", "B", 1],
      ["paths/~1maple/post/responses/200/content/application~1xml/schema/minLength", "add", "N", 1],
      ["paths/~1nectar/post/responses/200/content/application~1json/schema/minLength", "replace", "N", 1],
      ["paths/~1nectar/post/responses/200/content/application~1xml/schema/minLength", "add", "N", 1],
      ["paths/~1onyx/post/responses/200/content/application~1xml/schema/exclusiveMaximum", "remove", "N", 1],
      ["paths/~1onyx/post/responses/200/content/application~1xml/schema/maximum", "add", "R", 1],
      ["paths/~1pepper/post/responses/200/content/application~1xml/schema/exclusiveMaximum", "remove", "N", 1],
      ["paths/~1pepper/post/responses/200/content/application~1xml/schema/maximum", "add", "R", 1],
      ["paths/~1quartz/post/responses/200/content/application~1xml/schema/exclusiveMinimum", "remove", "N", 1],
      ["paths/~1quartz/post/responses/200/content/application~1xml/schema/minimum", "add", "R", 1],
      ["paths/~1raven/post/responses/200/content/application~1xml/schema/exclusiveMinimum", "remove", "N", 1],
      ["paths/~1raven/post/responses/200/content/application~1xml/schema/minimum", "add", "R", 1],
      ["paths/~1saffron/post/responses/200/content/application~1text/schema/maximum", "remove", "R", 1],
      ["paths/~1saffron/post/responses/200/content/application~1xml/schema/exclusiveMaximum", "remove", "R", 1],
      ["paths/~1timber/post/responses/200/content/application~1text/schema/maximum", "replace", "R", 1],
      ["paths/~1timber/post/responses/200/content/application~1xml/schema/exclusiveMaximum", "replace", "R", 1],
      ["paths/~1umber/post/responses/200/content/application~1text/schema/minimum", "replace", "R", 1],
      ["paths/~1umber/post/responses/200/content/application~1xml/schema/exclusiveMinimum", "replace", "R", 1],
      ["paths/~1velvet/post/responses/200/content/application~1text/schema/minimum", "remove", "R", 1],
      ["paths/~1velvet/post/responses/200/content/application~1xml/schema/exclusiveMinimum", "remove", "R", 1],
      ["paths/~1willow/post/responses/200/content/application~1json/schema/required/1", "remove", "R", 1],
    ],
  },
  {
    id: "AD-RESPONSES-033",
    title: "no change",
    covers: [
      "cmx:openapitools:backcompat/ApiResponseBCTest.java::unchanged",
      "cmx:openapitools:backcompat/ContentBCTest.java::unchanged",
      "cmx:openapitools:backcompat/HeaderBCTest.java::unchanged",
      "cmx:openapitools:backcompat/HeadersBCTest.java::unchanged",
      "cmx:openapitools:backcompat/MaxLengthBCTest.java::maxLengthUnchanged",
      "cmx:openapitools:backcompat/MinLengthBCTest.java::minLengthUnchanged",
      "cmx:openapitools:backcompat/NumericRangeBCTest.java::unchanged",
      "cmx:openapitools:backcompat/OpenApiBCTest.java::unchanged",
      "cmx:openapitools:backcompat/OperationBCTest.java::unchanged",
      "cmx:openapitools:backcompat/ParameterBCTest.java::unchanged",
      "cmx:openapitools:backcompat/ParametersBCTest.java::unchanged",
      "cmx:openapitools:backcompat/PathBCTest.java::unchanged",
      "cmx:openapitools:backcompat/RequestBodyBCTest.java::unchanged",
      "cmx:openapitools:backcompat/RequiredBCTest.java::unchanged",
      "cmx:oasdiff:data/cases::api-version/api-version-changed-same-version-is-silent",
    ],
    docs: [
      { openapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" }, paths: {} },
      { openapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" }, paths: {} },
    ],
    expect: [],
  },
  {
    id: "AD-RESPONSES-034",
    title: "oneOf schema in Response 200 content (application/json) (+67 more)",
    covers: [
      "cmx:openapitools:backcompat/OneOfBCTest.java::responseIncreased",
      "cmx:openapitools:backcompat/SchemaBCTest.java::responseFormatDecreased",
      "cmx:openapitools:backcompat/SchemaBCTest.java::responseFormatIncreased",
      "cmx:openapitools:backcompat/SchemaBCTest.java::responsePropsRequiredDecreased",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Cedar" } } },
                },
              },
            },
          },
          "/fable": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Garnet" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Harbor" } } },
                },
              },
            },
          },
          "/saffron": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Timber" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Umber" } } },
                },
              },
            },
          },
          "/ginger": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Hazel" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Iris" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: { oneOf: [{ $ref: "#/components/schemas/Delta" }, {}] },
            Cedar: { type: "object", oneOf: [{ $ref: "#/components/schemas/Delta" }, {}] },
            Delta: {},
            Ember: {},
            Garnet: { properties: { indigo: { $ref: "#/components/schemas/Jasper" } } },
            Harbor: { properties: { kestrel: { $ref: "#/components/schemas/Jasper" }, lagoon: { format: "int64" } } },
            Jasper: {
              type: "object",
              oneOf: [{ $ref: "#/components/schemas/Maple" }, { $ref: "#/components/schemas/Nectar" }],
              discriminator: { propertyName: "@type" },
            },
            Onyx: {
              properties: {
                pepper: { type: "object", additionalProperties: { type: "string" } },
                quartz: {
                  type: "object",
                  minProperties: 1,
                  maxProperties: 10,
                  additionalProperties: { type: "string" },
                },
              },
            },
            Maple: { allOf: [{ $ref: "#/components/schemas/Onyx" }, {}] },
            Nectar: { allOf: [{ $ref: "#/components/schemas/Onyx" }, {}] },
            Raven: { type: "object", allOf: [{ $ref: "#/components/schemas/Onyx" }, {}] },
            Timber: { properties: { velvet: { $ref: "#/components/schemas/Willow" } } },
            Umber: { properties: { yarrow: { $ref: "#/components/schemas/Willow" }, zephyr: { format: "int32" } } },
            Willow: {
              type: "object",
              oneOf: [{ $ref: "#/components/schemas/Acorn" }, { $ref: "#/components/schemas/Basil" }],
              discriminator: { propertyName: "@type" },
            },
            Cobalt: {
              properties: {
                dahlia: { type: "object", additionalProperties: { type: "string" } },
                egret: {
                  type: "object",
                  minProperties: 1,
                  maxProperties: 10,
                  additionalProperties: { type: "string" },
                },
              },
            },
            Acorn: { allOf: [{ $ref: "#/components/schemas/Cobalt" }, {}] },
            Basil: { allOf: [{ $ref: "#/components/schemas/Cobalt" }, {}] },
            Fennel: { type: "object", allOf: [{ $ref: "#/components/schemas/Cobalt" }, {}] },
            Hazel: { properties: { juniper: { $ref: "#/components/schemas/Kelp" } } },
            Iris: {
              properties: { lilac: { $ref: "#/components/schemas/Kelp" }, mango: { type: "integer", format: "int32" } },
              required: ["mango"],
            },
            Kelp: {
              type: "object",
              oneOf: [{ $ref: "#/components/schemas/Nutmeg" }, { $ref: "#/components/schemas/Olive" }],
              discriminator: { propertyName: "@type" },
            },
            Peach: {
              properties: {
                quince: { type: "object", additionalProperties: { type: "string" } },
                radish: {
                  type: "object",
                  minProperties: 1,
                  maxProperties: 10,
                  additionalProperties: { type: "string" },
                },
              },
            },
            Nutmeg: { allOf: [{ $ref: "#/components/schemas/Peach" }, {}] },
            Olive: { allOf: [{ $ref: "#/components/schemas/Peach" }, {}] },
            Sage: { type: "object", allOf: [{ $ref: "#/components/schemas/Peach" }, {}] },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Cedar" } } },
                },
              },
            },
          },
          "/fable": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Garnet" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Harbor" } } },
                },
              },
            },
          },
          "/saffron": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Timber" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Umber" } } },
                },
              },
            },
          },
          "/ginger": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Hazel" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Iris" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: { oneOf: [{ $ref: "#/components/schemas/Delta" }, {}] },
            Cedar: {
              type: "object",
              oneOf: [{ $ref: "#/components/schemas/Delta" }, {}, { $ref: "#/components/schemas/Ember" }],
            },
            Delta: {},
            Ember: {},
            Garnet: { properties: { indigo: { $ref: "#/components/schemas/Jasper" } } },
            Harbor: { properties: { kestrel: { $ref: "#/components/schemas/Jasper" }, lagoon: { format: "int32" } } },
            Jasper: {
              type: "object",
              oneOf: [{ $ref: "#/components/schemas/Maple" }, { $ref: "#/components/schemas/Nectar" }],
              discriminator: { propertyName: "@type" },
            },
            Onyx: { properties: {} },
            Maple: { allOf: [{ $ref: "#/components/schemas/Onyx" }, {}] },
            Nectar: { allOf: [{ $ref: "#/components/schemas/Onyx" }, {}] },
            Raven: { type: "object", allOf: [{ $ref: "#/components/schemas/Onyx" }, {}] },
            Timber: { properties: { velvet: { $ref: "#/components/schemas/Willow" } } },
            Umber: { properties: { yarrow: { $ref: "#/components/schemas/Willow" }, zephyr: { format: "int64" } } },
            Willow: {
              type: "object",
              oneOf: [{ $ref: "#/components/schemas/Acorn" }, { $ref: "#/components/schemas/Basil" }],
              discriminator: { propertyName: "@type" },
            },
            Cobalt: { properties: {} },
            Acorn: { allOf: [{ $ref: "#/components/schemas/Cobalt" }, {}] },
            Basil: { allOf: [{ $ref: "#/components/schemas/Cobalt" }, {}] },
            Fennel: { type: "object", allOf: [{ $ref: "#/components/schemas/Cobalt" }, {}] },
            Hazel: { properties: { juniper: { $ref: "#/components/schemas/Kelp" } } },
            Iris: { properties: { lilac: { $ref: "#/components/schemas/Kelp" } }, required: ["mango"] },
            Kelp: {
              type: "object",
              oneOf: [{ $ref: "#/components/schemas/Nutmeg" }, { $ref: "#/components/schemas/Olive" }],
              discriminator: { propertyName: "@type" },
            },
            Peach: { properties: {} },
            Nutmeg: { allOf: [{ $ref: "#/components/schemas/Peach" }, {}] },
            Olive: { allOf: [{ $ref: "#/components/schemas/Peach" }, {}] },
            Sage: { type: "object", allOf: [{ $ref: "#/components/schemas/Peach" }, {}] },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/responses/200/content/application~1json/schema/oneOf/2", "add", "B", 1],
      [
        "paths/~1fable/post/requestBody/content/application~1json/schema/properties/indigo/oneOf/0/properties/pepper",
        "remove",
        "R",
        1,
      ],
      [
        "paths/~1fable/post/requestBody/content/application~1json/schema/properties/indigo/oneOf/0/properties/quartz",
        "remove",
        "R",
        1,
      ],
      [
        "paths/~1fable/post/requestBody/content/application~1json/schema/properties/indigo/oneOf/1/properties/pepper",
        "remove",
        "R",
        1,
      ],
      [
        "paths/~1fable/post/requestBody/content/application~1json/schema/properties/indigo/oneOf/1/properties/quartz",
        "remove",
        "R",
        1,
      ],
      [
        "paths/~1fable/post/responses/200/content/application~1json/schema/properties/kestrel/oneOf/0/properties/pepper",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1fable/post/responses/200/content/application~1json/schema/properties/kestrel/oneOf/0/properties/quartz",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1fable/post/responses/200/content/application~1json/schema/properties/kestrel/oneOf/1/properties/pepper",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1fable/post/responses/200/content/application~1json/schema/properties/kestrel/oneOf/1/properties/quartz",
        "remove",
        "N",
        1,
      ],
      ["paths/~1fable/post/responses/200/content/application~1json/schema/properties/lagoon/format", "replace", "B", 1],
      [
        "paths/~1saffron/post/requestBody/content/application~1json/schema/properties/velvet/oneOf/0/properties/dahlia",
        "remove",
        "R",
        1,
      ],
      [
        "paths/~1saffron/post/requestBody/content/application~1json/schema/properties/velvet/oneOf/0/properties/egret",
        "remove",
        "R",
        1,
      ],
      [
        "paths/~1saffron/post/requestBody/content/application~1json/schema/properties/velvet/oneOf/1/properties/dahlia",
        "remove",
        "R",
        1,
      ],
      [
        "paths/~1saffron/post/requestBody/content/application~1json/schema/properties/velvet/oneOf/1/properties/egret",
        "remove",
        "R",
        1,
      ],
      [
        "paths/~1saffron/post/responses/200/content/application~1json/schema/properties/yarrow/oneOf/0/properties/dahlia",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1saffron/post/responses/200/content/application~1json/schema/properties/yarrow/oneOf/0/properties/egret",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1saffron/post/responses/200/content/application~1json/schema/properties/yarrow/oneOf/1/properties/dahlia",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1saffron/post/responses/200/content/application~1json/schema/properties/yarrow/oneOf/1/properties/egret",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1saffron/post/responses/200/content/application~1json/schema/properties/zephyr/format",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1ginger/post/requestBody/content/application~1json/schema/properties/juniper/oneOf/0/properties/quince",
        "remove",
        "R",
        1,
      ],
      [
        "paths/~1ginger/post/requestBody/content/application~1json/schema/properties/juniper/oneOf/0/properties/radish",
        "remove",
        "R",
        1,
      ],
      [
        "paths/~1ginger/post/requestBody/content/application~1json/schema/properties/juniper/oneOf/1/properties/quince",
        "remove",
        "R",
        1,
      ],
      [
        "paths/~1ginger/post/requestBody/content/application~1json/schema/properties/juniper/oneOf/1/properties/radish",
        "remove",
        "R",
        1,
      ],
      ["paths/~1ginger/post/responses/200/content/application~1json/schema/properties/mango", "remove", "B", 1],
      [
        "paths/~1ginger/post/responses/200/content/application~1json/schema/properties/lilac/oneOf/0/properties/quince",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1ginger/post/responses/200/content/application~1json/schema/properties/lilac/oneOf/0/properties/radish",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1ginger/post/responses/200/content/application~1json/schema/properties/lilac/oneOf/1/properties/quince",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1ginger/post/responses/200/content/application~1json/schema/properties/lilac/oneOf/1/properties/radish",
        "remove",
        "N",
        1,
      ],
      ["components/schemas/Cedar/oneOf/2", "add", "B", 1],
      ["components/schemas/Harbor/properties/lagoon/format", "replace", "B", 1],
      ["components/schemas/Jasper/oneOf/0/properties/pepper", "remove", "R", 1],
      ["components/schemas/Jasper/oneOf/0/properties/quartz", "remove", "R", 1],
      ["components/schemas/Jasper/oneOf/1/properties/pepper", "remove", "R", 1],
      ["components/schemas/Jasper/oneOf/1/properties/quartz", "remove", "R", 1],
      ["components/schemas/Onyx/properties/pepper", "remove", "R", 1],
      ["components/schemas/Onyx/properties/quartz", "remove", "R", 1],
      ["components/schemas/Maple/properties/pepper", "remove", "R", 1],
      ["components/schemas/Maple/properties/quartz", "remove", "R", 1],
      ["components/schemas/Nectar/properties/pepper", "remove", "R", 1],
      ["components/schemas/Nectar/properties/quartz", "remove", "R", 1],
      ["components/schemas/Raven/properties/pepper", "remove", "U", 1],
      ["components/schemas/Raven/properties/quartz", "remove", "U", 1],
      ["components/schemas/Umber/properties/zephyr/format", "replace", "B", 1],
      ["components/schemas/Willow/oneOf/0/properties/dahlia", "remove", "R", 1],
      ["components/schemas/Willow/oneOf/0/properties/egret", "remove", "R", 1],
      ["components/schemas/Willow/oneOf/1/properties/dahlia", "remove", "R", 1],
      ["components/schemas/Willow/oneOf/1/properties/egret", "remove", "R", 1],
      ["components/schemas/Cobalt/properties/dahlia", "remove", "R", 1],
      ["components/schemas/Cobalt/properties/egret", "remove", "R", 1],
      ["components/schemas/Acorn/properties/dahlia", "remove", "R", 1],
      ["components/schemas/Acorn/properties/egret", "remove", "R", 1],
      ["components/schemas/Basil/properties/dahlia", "remove", "R", 1],
      ["components/schemas/Basil/properties/egret", "remove", "R", 1],
      ["components/schemas/Fennel/properties/dahlia", "remove", "U", 1],
      ["components/schemas/Fennel/properties/egret", "remove", "U", 1],
      ["components/schemas/Iris/properties/mango", "remove", "B", 1],
      ["components/schemas/Kelp/oneOf/0/properties/quince", "remove", "R", 1],
      ["components/schemas/Kelp/oneOf/0/properties/radish", "remove", "R", 1],
      ["components/schemas/Kelp/oneOf/1/properties/quince", "remove", "R", 1],
      ["components/schemas/Kelp/oneOf/1/properties/radish", "remove", "R", 1],
      ["components/schemas/Peach/properties/quince", "remove", "R", 1],
      ["components/schemas/Peach/properties/radish", "remove", "R", 1],
      ["components/schemas/Nutmeg/properties/quince", "remove", "R", 1],
      ["components/schemas/Nutmeg/properties/radish", "remove", "R", 1],
      ["components/schemas/Olive/properties/quince", "remove", "R", 1],
      ["components/schemas/Olive/properties/radish", "remove", "R", 1],
      ["components/schemas/Sage/properties/quince", "remove", "U", 1],
      ["components/schemas/Sage/properties/radish", "remove", "U", 1],
    ],
  },
  {
    id: "AD-RESPONSES-035",
    title: "Response 400 (+3 more)",
    covers: [
      "cmx:oasdiff:data/cases::response-status/response-non-success-status-added",
      "cmx:oasdiff:data/cases::response-status/response-non-success-status-removed",
      "cmx:oasdiff:data/cases::response-status/response-success-status-added",
      "cmx:oasdiff:data/cases::response-status/response-success-status-removed",
      "oasdiff:response-non-success-status-added",
      "oasdiff:response-non-success-status-removed",
      "oasdiff:response-success-status-added",
      "oasdiff:response-success-status-removed",
    ],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/birch.0/cedar": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/fable/garnet.0/harbor": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Indigo" } } } },
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Indigo" } } },
                  description: "Text 2",
                },
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Indigo" } } },
                  description: "Text 3",
                },
              },
            },
          },
          "/kestrel/lagoon.0/maple": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Nectar" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Nectar" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/pepper/quartz.0/raven": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Saffron" } } } },
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Saffron" } } },
                  description: "Text 2",
                },
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Saffron" } } },
                  description: "Text 3",
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Delta: { properties: { ember: { properties: { id: { readOnly: true } } } } },
            Indigo: { properties: { jasper: { properties: { id: { readOnly: true } } } } },
            Nectar: { properties: { onyx: { properties: { id: { readOnly: true } } } } },
            Saffron: { properties: { timber: { properties: { id: { readOnly: true } } } } },
          },
        },
      },
      {
        components: {
          schemas: {
            Delta: { properties: { ember: { properties: { id: { readOnly: true } } } } },
            Indigo: { properties: { jasper: { properties: { id: { readOnly: true } } } } },
            Nectar: { properties: { onyx: { properties: { id: { readOnly: true } } } } },
            Saffron: { properties: { timber: { properties: { id: { readOnly: true } } } } },
          },
        },
        info: { title: "Text 1", version: "2.0" },
        openapi: "3.0.1",
        paths: {
          "/amber/birch.0/cedar": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } } },
              responses: {
                "400": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                  description: "Text 2",
                },
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/fable/garnet.0/harbor": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Indigo" } } } },
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Indigo" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/kestrel/lagoon.0/maple": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Nectar" } } } },
              responses: {
                "201": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Nectar" } } },
                  description: "Text 3",
                },
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Nectar" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/pepper/quartz.0/raven": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Saffron" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Saffron" } } },
                  description: "Text 3",
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch.0~1cedar/post/responses/400", "add", "N", 1],
      ["paths/~1fable~1garnet.0~1harbor/post/responses/409", "remove", "N", 1],
      ["paths/~1kestrel~1lagoon.0~1maple/post/responses/201", "add", "N", 1],
      ["paths/~1pepper~1quartz.0~1raven/post/responses/200", "remove", "B", 1],
    ],
  },
  {
    id: "AD-RESPONSES-036",
    title: "possible value `ember` to `cedar` in Response 200 content (application/json) (+8 more)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/breaking-changes.test.ts::breaking changes ruleset invalid union type enum transition in response",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/breaking-changes.test.ts::breaking changes ruleset response property removed",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/breaking-changes.test.ts::breaking changes ruleset response property required to optional",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/breaking-changes.test.ts::breaking changes ruleset response property type change",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/breaking-changes.test.ts::breaking changes ruleset root response body type change",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/breaking-changes.test.ts::breaking changes ruleset valid response union type transition",
    ],
    notes: [
      "CONV-response-enum-added-risky",
      "CONV-response-optional-removed-nonbreaking",
      "CONV-response-bound-loosened-risky",
    ],
    docs: [
      {
        openapi: "3.1.0",
        paths: {
          "/amber/birch": {
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: {
                    "application/json": {
                      schema: {
                        type: ["number", "object"],
                        properties: { id: { type: "string" }, cedar: { type: "string", enum: ["delta"] } },
                      },
                    },
                  },
                },
              },
            },
          },
          "/fable/garnet": {
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: {
                    "application/json": {
                      schema: { properties: { name: { type: "string" }, id: { type: "string" } } },
                    },
                  },
                },
              },
            },
          },
          "/harbor/indigo": {
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: { "application/json": { schema: { properties: { id: {} }, required: ["id"] } } },
                },
              },
            },
          },
          "/jasper/kestrel": {
            get: {
              responses: {
                "200": { description: "Text 1", content: { "application/json": { schema: { type: "number" } } } },
              },
            },
          },
          "/lagoon/maple": {
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: {
                    "application/json": { schema: { type: "object", properties: { id: { type: "string" } } } },
                  },
                },
              },
            },
          },
        },
        info: { version: "0.0.0", title: "Text 2" },
      },
      {
        openapi: "3.1.0",
        paths: {
          "/amber/birch": {
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [
                          { type: "number" },
                          {
                            type: "object",
                            properties: { id: { type: "string" }, cedar: { type: "string", enum: ["delta", "ember"] } },
                          },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/fable/garnet": {
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: { "application/json": { schema: { properties: { id: { type: "number" } } } } },
                },
              },
            },
          },
          "/harbor/indigo": {
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: { "application/json": { schema: { properties: { id: {} } } } },
                },
              },
            },
          },
          "/jasper/kestrel": {
            get: {
              responses: {
                "200": { description: "Text 1", content: { "application/json": { schema: { type: "string" } } } },
              },
            },
          },
          "/lagoon/maple": {
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [
                          { type: "number" },
                          {
                            type: "object",
                            properties: { id: { type: "string" }, name: { type: "string" } },
                            required: ["id", "name"],
                          },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
        },
        info: { version: "0.0.0", title: "Text 2" },
      },
    ],
    expect: [
      [
        "paths/~1amber~1birch/get/responses/200/content/application~1json/schema/properties/cedar/enum/1",
        "add",
        "R",
        1,
      ],
      ["paths/~1fable~1garnet/get/responses/200/content/application~1json/schema/properties/name", "remove", "N", 1],
      [
        "paths/~1fable~1garnet/get/responses/200/content/application~1json/schema/properties/id/type",
        "replace",
        "B",
        1,
      ],
      ["paths/~1harbor~1indigo/get/responses/200/content/application~1json/schema/required/0", "remove", "R", 1],
      ["paths/~1jasper~1kestrel/get/responses/200/content/application~1json/schema/type", "replace", "B", 1],
      [
        "paths/~1lagoon~1maple/get/responses/200/content/application~1json/schema/oneOf/1/properties/name",
        "add",
        "N",
        1,
      ],
      ["paths/~1lagoon~1maple/get/responses/200/content/application~1json/schema/oneOf/1/required/0", "add", "N", 1],
      ["paths/~1lagoon~1maple/get/responses/200/content/application~1json/schema/oneOf/1/required/1", "add", "N", 1],
      ["paths/~1lagoon~1maple/get/responses/200/content/application~1json/schema/oneOf/0", "add", "B", 1],
    ],
  },
  {
    id: "AD-RESPONSES-037",
    title: "Response 200",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/response-status-code-removal.test.ts::breaking changes ruleset - response status code removal status code removal",
    ],
    docs: [
      {
        openapi: "3.1.0",
        paths: { "/amber/birch": { get: { responses: { "200": { description: "" } } } } },
        info: { version: "0.0.0", title: "Text 1" },
      },
      {
        openapi: "3.1.0",
        paths: { "/amber/birch": { get: { responses: {} } } },
        info: { version: "0.0.0", title: "Text 1" },
      },
    ],
    expect: [["paths/~1amber~1birch/get/responses/200", "remove", "B", 1]],
  },
  {
    id: "AD-RESPONSES-038",
    title: "Response 202 (+4 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Add new response",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Add response description",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Remove response",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Remove response description",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Update response description",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": { get: { responses: {} } },
          "/birch": { get: { responses: { "200": {} } } },
          "/cedar": { get: { responses: { "202": { description: "Text 2", content: {} } } } },
          "/delta": { get: { responses: { "200": { description: "Text 2" } } } },
          "/ember": { get: { responses: { "200": { description: "Text 2" } } } },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": { get: { responses: { "202": { description: "Text 2", content: {} } } } },
          "/birch": { get: { responses: { "200": { description: "Text 2" } } } },
          "/cedar": { get: { responses: {} } },
          "/delta": { get: { responses: { "200": {} } } },
          "/ember": { get: { responses: { "200": { description: "Text 3" } } } },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/responses/202", "add", "N", 1],
      ["paths/~1birch/get/responses/200/description", "add", "A", 1],
      ["paths/~1cedar/get/responses/202", "remove", "B", 1],
      ["paths/~1delta/get/responses/200/description", "remove", "A", 1],
      ["paths/~1ember/get/responses/200/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-RESPONSES-039",
    title: "OpenAPI version from `3.0.0` to `3.1.0` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Reference object. Response. Description fields in ref object add-overriden-description (3.0-3.1)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: { "/amber": { post: { responses: { "200": { $ref: "#/components/responses/birch" } } } } },
        components: { responses: { birch: { description: "Text 2" } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": { post: { responses: { "200": { $ref: "#/components/responses/birch", description: "Text 3" } } } },
        },
        components: { responses: { birch: { description: "Text 2" } } },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["paths/~1amber/post/responses/200/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-RESPONSES-040",
    title: "annotation (description) of Response 200 from `Text 2` to `Text 3` (+3 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Reference object. Response. Description fields in ref object add-overriden-description (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Reference object. Response. Description fields in ref object change-overriden-description (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Reference object. Response. Description fields in ref object change-referenced-description-when-overridden-exists (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Reference object. Response. Description fields in ref object remove-overriden-description (3.1-3.1)",
    ],
    notes: ["RC-conv-granularity"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": { post: { responses: { "200": { $ref: "#/components/responses/birch" } } } },
          "/cedar": { post: { responses: { "200": { $ref: "#/components/responses/delta", description: "Text 2" } } } },
          "/ember": { post: { responses: { "200": { $ref: "#/components/responses/fable", description: "Text 2" } } } },
          "/garnet": {
            post: { responses: { "200": { $ref: "#/components/responses/harbor", description: "Text 2" } } },
          },
        },
        components: {
          responses: {
            birch: { description: "Text 2" },
            delta: { description: "Text 3" },
            fable: { description: "Text 3" },
            harbor: { description: "Text 3" },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": { post: { responses: { "200": { $ref: "#/components/responses/birch", description: "Text 3" } } } },
          "/cedar": { post: { responses: { "200": { $ref: "#/components/responses/delta", description: "Text 4" } } } },
          "/ember": { post: { responses: { "200": { $ref: "#/components/responses/fable", description: "Text 2" } } } },
          "/garnet": { post: { responses: { "200": { $ref: "#/components/responses/harbor" } } } },
        },
        components: {
          responses: {
            birch: { description: "Text 2" },
            delta: { description: "Text 3" },
            fable: { description: "Text 4" },
            harbor: { description: "Text 3" },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/responses/200/description", "replace", "A", 1],
      ["paths/~1cedar/post/responses/200/description", "replace", "A", 1],
      ["paths/~1garnet/post/responses/200/description", "replace", "A", 1],
      ["components/responses/fable/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-RESPONSES-041",
    title: "OpenAPI version from `3.1.0` to `3.0.0` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Reference object. Response. Description fields in ref object remove-overriden-description (3.1-3.0)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": { post: { responses: { "200": { $ref: "#/components/responses/birch", description: "Text 2" } } } },
        },
        components: { responses: { birch: { description: "Text 3" } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: { "/amber": { post: { responses: { "200": { $ref: "#/components/responses/birch" } } } } },
        components: { responses: { birch: { description: "Text 3" } } },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["paths/~1amber/post/responses/200/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-RESPONSES-042",
    title: "OpenAPI 3.0 exclusiveMaximum / exclusiveMinimum set to true without a bound",
    covers: [
      "cmx:openapitools:backcompat/NumericRangeBCTest.java::requestExclusiveMaxSet",
      "cmx:openapitools:backcompat/NumericRangeBCTest.java::requestExclusiveMinSet",
    ],
    notes: ["TE-oas30-exclusive-without-bound"],
    docs: ([false, true] as const).map((flag) => ({
      openapi: "3.0.0",
      info: { title: "Text 1", version: "1.0.0" },
      paths: {
        "/amber": {
          post: {
            requestBody: {
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: { n: { type: "number", exclusiveMaximum: flag, exclusiveMinimum: flag } },
                  },
                },
              },
            },
            responses: { "200": { description: "ok" } },
          },
        },
      },
    })) as [unknown, unknown],
    expect: [],
  },
]
