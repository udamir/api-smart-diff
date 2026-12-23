// Adopted cases, document: 52 asd-authored cases covering 104 original tests of other diff tools
// (anicca 3, asyncapi-diff 3, compat-suites 4, criteo-comparator 1, fork 31, libasyncapi 18, libopenapi 13, oasdiff 5, openapi-changes 5, openapitools 21); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-DOCUMENT-001",
    title: "no change",
    covers: ["cmx:asyncapi-diff:test/generateDiff.spec.ts::Diff Check diff output through parser with no difference"],
    docs: [
      {
        asyncapi: "2.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          messages: {
            amber: { traits: [{ $ref: "#/components/messageTraits/birch" }] },
            cedar: { traits: [{ $ref: "#/components/messageTraits/birch" }] },
          },
          messageTraits: { birch: { "x-delta-birch": "Text 2" } },
        },
      },
      {
        asyncapi: "2.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          messages: {
            amber: { traits: [{ $ref: "#/components/messageTraits/birch" }] },
            cedar: { traits: [{ $ref: "#/components/messageTraits/birch" }] },
          },
          messageTraits: { birch: { "x-delta-birch": "Text 2" } },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-DOCUMENT-002",
    title: "no change",
    covers: ["cmx:asyncapi-diff:test/generateDiff.spec.ts::Diff Check if diff is an empty array for same inputs"],
    docs: [{ servers: { amber: { enum: [1] } } }, { servers: { amber: { enum: [1] } } }],
    expect: [],
  },
  {
    id: "AD-DOCUMENT-003",
    title: "no change",
    covers: ["cmx:asyncapi-diff:test/main.spec.ts::main function runs the diff function with empty spec"],
    docs: [{ asyncapi: "2.1.0" }, { asyncapi: "2.1.0" }],
    expect: [],
  },
  {
    id: "AD-DOCUMENT-004",
    title: "OpenAPI version from `3.0.0` to `3.1.0` (+12 more)",
    covers: ["cmx:anicca:src/diff/mod.rs::from_json_files"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            get: {
              summary: "Text 2",
              operationId: "birch",
              parameters: [
                { name: "cedar", in: "path", required: true, schema: { type: "string" } },
                { name: "delta", in: "path", required: false, schema: { type: "string" } },
              ],
              responses: {
                "200": { description: "Text 3", content: { "application/json": { schema: { type: "string" } } } },
              },
            },
          },
        },
        components: { schemas: { Amber: { type: "array", items: { $ref: "#/components/schemas/Ember" } } } },
      },
      {
        openapi: "3.1.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            get: {
              summary: "Text 4",
              operationId: "fable",
              tags: ["garnet"],
              parameters: [
                { name: "harbor", in: "path", required: true, schema: { type: "string" } },
                { name: "delta", in: "query", required: true, schema: { type: "integer" } },
              ],
              responses: {
                "200": { description: "Text 5", content: { "application/json": { schema: { type: "integer" } } } },
              },
            },
          },
          "/indigo": {
            get: {
              summary: "Text 4",
              operationId: "fable",
              parameters: [
                { name: "harbor", in: "path", required: true, schema: { type: "string" } },
                { name: "delta", in: "query", required: true, schema: { type: "string" } },
              ],
              responses: {
                "200": {
                  description: "Text 5",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Jasper" } } },
                },
              },
            },
          },
        },
        components: { schemas: { Jasper: { type: "array", items: { $ref: "#/components/schemas/Kestrel" } } } },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["paths/~1amber/get/summary", "replace", "A", 1],
      ["paths/~1amber/get/operationId", "replace", "A", 1],
      ["paths/~1amber/get/parameters/0", "remove", "B", 1],
      ["paths/~1amber/get/parameters/1", "remove", "B", 1],
      ["paths/~1amber/get/parameters/0", "add", "B", 1],
      ["paths/~1amber/get/parameters/1", "add", "B", 1],
      ["paths/~1amber/get/responses/200/description", "replace", "A", 1],
      ["paths/~1amber/get/responses/200/content/application~1json/schema/type", "replace", "B", 1],
      ["paths/~1amber/get/tags/0", "add", "A", 1],
      ["paths/~1indigo/get", "add", "N", 1],
      ["components/schemas/Amber", "remove", "U", 1],
      ["components/schemas/Jasper", "add", "N", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-005",
    title: "OpenAPI version from `3.0.0` to `3.1.0` (+3 more)",
    covers: ["cmx:anicca:src/diff/mod.rs::from_yaml_files"],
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
                  headers: { "x-birch": { schema: {} } },
                  content: {
                    "application/json": {
                      schema: { items: { required: ["name"], properties: { name: { type: "string" } } } },
                    },
                  },
                },
              },
            },
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { properties: { cedar: { type: "string", description: "Text 3" } } } },
                },
              },
              responses: {},
            },
          },
          "/amber/{delta}": { get: { responses: {} } },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "x-birch": { schema: {} } },
                  content: {
                    "application/json": {
                      schema: { items: { required: ["name"], properties: { ember: { type: "string" } } } },
                    },
                  },
                },
              },
            },
            post: { requestBody: { content: { "application/json": { schema: { properties: {} } } } }, responses: {} },
          },
          "/amber/{delta}": { get: { responses: {} } },
        },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["paths/~1amber/get/responses/200/content/application~1json/schema/items/properties/name", "remove", "B", 1],
      ["paths/~1amber/get/responses/200/content/application~1json/schema/items/properties/ember", "add", "N", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/cedar", "remove", "R", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-006",
    title: "no change",
    covers: ["cmx:anicca:src/diff/mod.rs::identical_files"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {},
        components: { schemas: { Amber: { items: { $ref: "#/components/schemas/Birch" } } } },
      },
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {},
        components: { schemas: { Amber: { items: { $ref: "#/components/schemas/Birch" } } } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-DOCUMENT-007",
    title: "API version from `1.0.0` to `2.0.0`",
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(valid_oas)"],
    notes: ["HA-criteo-version-only"],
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
              },
            },
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Cedar" } } } },
              responses: {},
            },
          },
          "/amber/{id}": { delete: { responses: { default: { description: "Text 3" } } } },
        },
        components: { schemas: { Birch: { allOf: [{ $ref: "#/components/schemas/Cedar" }, {}] }, Cedar: {} } },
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
              },
            },
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Cedar" } } } },
              responses: {},
            },
          },
          "/amber/{id}": { delete: { responses: { default: { description: "Text 3" } } } },
        },
        components: { schemas: { Birch: { allOf: [{ $ref: "#/components/schemas/Cedar" }, {}] }, Cedar: {} } },
      },
    ],
    expect: [["info/version", "replace", "A", 1]],
  },
  {
    id: "AD-DOCUMENT-008",
    title: "no change",
    covers: [
      "cmx:fork:test/asyncapi.firstReferenceKeyMapping.test.ts::messages mapped by firstReferenceKeyProperty reordered operation messages produce no diffs",
      "cmx:fork:test/asyncapi.firstReferenceKeyMapping.test.ts::operations mapped by key reordered operations produce no diffs",
      "cmx:fork:test/asyncapi.firstReferenceKeyMapping.test.ts::servers mapped by key reordered servers produce no diffs",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-headers-schema.test.ts::AsyncAPI Operation Send Message Headers General JSON Schema Keywords add-minProperties-with-default-value-for-object-property",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-headers-schema.test.ts::AsyncAPI Operation Send Message Headers General JSON Schema Keywords remove-minProperties-with-default-value-for-object-property",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-payload-schema.test.ts::AsyncAPI Operation Send Message Payload General JSON Schema Keywords add-minProperties-with-default-value-for-object-property",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-payload-schema.test.ts::AsyncAPI Operation Send Message Payload General JSON Schema Keywords remove-minProperties-with-default-value-for-object-property",
    ],
    notes: ["RC-peers-report-non-breaking-noise"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { amber: {}, cedar: {} },
        operations: {
          birch: { action: "send", channel: { $ref: "#/channels/amber" } },
          delta: { action: "send", channel: { $ref: "#/channels/cedar" } },
          ember: { action: "send", channel: { $ref: "#/channels/cedar" } },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { amber: {}, cedar: {} },
        operations: {
          birch: { action: "send", channel: { $ref: "#/channels/amber" } },
          delta: { action: "send", channel: { $ref: "#/channels/cedar" } },
          ember: { action: "send", channel: { $ref: "#/channels/cedar" } },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-DOCUMENT-009",
    title: "no change",
    covers: [
      "cmx:fork:test/asyncapi.multiformat-schema.test.ts::AsyncAPI multi-format schema - Adapter multiformat-to-schema-no-content-change: multi-format before → plain schema after (same content)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: {
          amber: {
            messages: {
              birch: {
                payload: {
                  schema: { type: "string" },
                  schemaFormat: "application/vnd.aai.asyncapi+json;version=3.0.0",
                },
              },
            },
          },
        },
        operations: { ember: { action: "send", channel: { $ref: "#/channels/amber" } } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { amber: { messages: { birch: { payload: { type: "string" } } } } },
        operations: { ember: { action: "send", channel: { $ref: "#/channels/amber" } } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-DOCUMENT-010",
    title: "no change",
    covers: [
      "cmx:fork:test/asyncapi.multiformat-schema.test.ts::AsyncAPI multi-format schema - Adapter schema-to-multiformat-no-content-change: plain schema before → multi-format after (same content)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { amber: { messages: { birch: { payload: { type: "string" } } } } },
        operations: { cedar: { action: "send", channel: { $ref: "#/channels/amber" } } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: {
          amber: {
            messages: {
              birch: {
                payload: {
                  schema: { type: "string" },
                  schemaFormat: "application/vnd.aai.asyncapi+json;version=3.0.0",
                },
              },
            },
          },
        },
        operations: { cedar: { action: "send", channel: { $ref: "#/channels/amber" } } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-DOCUMENT-011",
    title: "OpenAPI version from `3.0.4` to `3.1.0`",
    covers: [
      "cmx:fork:test/bugs.test.ts::Real Data should not report changes for the same string pattern overridden via ref",
    ],
    notes: ["RC-peers-report-non-breaking-noise"],
    docs: [
      {
        openapi: "3.0.4",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/{id}": {
            delete: {
              parameters: [{ name: "id", in: "path", required: true, schema: { $ref: "#/components/schemas/UUID" } }],
              responses: {},
              security: [{ "Text 2": [] }],
            },
          },
        },
        components: {
          schemas: {
            UUID: {
              pattern:
                "[a-birch-CEDAR-9]{8}-[a-birch-CEDAR-9]{4}-[a-birch-CEDAR-9]{4}-[a-birch-CEDAR-9]{4}-[a-birch-CEDAR-9]{12}",
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/{id}": {
            delete: {
              parameters: [
                {
                  name: "id",
                  in: "path",
                  required: true,
                  schema: {
                    $ref: "#/components/schemas/UUID",
                    pattern:
                      "[a-birch-CEDAR-9]{8}-[a-birch-CEDAR-9]{4}-[a-birch-CEDAR-9]{4}-[a-birch-CEDAR-9]{4}-[a-birch-CEDAR-9]{12}",
                  },
                },
              ],
              responses: {},
              security: [{ "Text 2": [] }],
            },
          },
        },
        components: {
          schemas: {
            UUID: {
              pattern:
                "[a-birch-CEDAR-9]{8}-[a-birch-CEDAR-9]{4}-[a-birch-CEDAR-9]{4}-[a-birch-CEDAR-9]{4}-[a-birch-CEDAR-9]{12}",
            },
          },
        },
      },
    ],
    expect: [["openapi", "replace", "A", 1]],
  },
  {
    id: "AD-DOCUMENT-012",
    title: "no change",
    covers: ["cmx:fork:test/bugs.test.ts::Real Data speared parameters"],
    docs: [
      {
        openapi: "3.0.3",
        paths: {
          "/amber/birch": {
            parameters: [
              { $ref: "#/components/parameters/Cedar" },
              { $ref: "#/components/parameters/Delta" },
              { $ref: "#/components/parameters/Ember" },
              { $ref: "#/components/parameters/Fable" },
              { $ref: "#/components/parameters/Garnet" },
              { $ref: "#/components/parameters/Harbor" },
              { $ref: "#/components/parameters/Indigo" },
              { $ref: "#/components/parameters/Jasper" },
            ],
            get: { "x-openapi-kestrel-lagoon": "maple.nectar.onyx.pepper", responses: {} },
          },
        },
        components: {
          parameters: {
            Cedar: { in: "query", name: "quartz", schema: {} },
            Delta: { in: "query", name: "raven", schema: {} },
            Ember: { in: "query", name: "saffron", schema: {} },
            Fable: { in: "query", name: "timber", schema: {} },
            Garnet: { in: "query", name: "umber", schema: {} },
            Harbor: { in: "query", name: "velvet", schema: {} },
            Indigo: { in: "query", name: "willow", schema: {} },
            Jasper: { in: "query", name: "yarrow", schema: {} },
          },
        },
      },
      {
        openapi: "3.0.3",
        paths: {
          "/amber/birch": {
            get: {
              "x-openapi-kestrel-lagoon": "maple.nectar.onyx.pepper",
              responses: {},
              parameters: [
                { $ref: "#/components/parameters/Cedar" },
                { $ref: "#/components/parameters/Delta" },
                { $ref: "#/components/parameters/Ember" },
                { $ref: "#/components/parameters/Fable" },
                { $ref: "#/components/parameters/Garnet" },
                { $ref: "#/components/parameters/Harbor" },
                { $ref: "#/components/parameters/Indigo" },
                { $ref: "#/components/parameters/Jasper" },
              ],
            },
          },
        },
        components: {
          parameters: {
            Cedar: { in: "query", name: "quartz", schema: {} },
            Delta: { in: "query", name: "raven", schema: {} },
            Ember: { in: "query", name: "saffron", schema: {} },
            Fable: { in: "query", name: "timber", schema: {} },
            Garnet: { in: "query", name: "umber", schema: {} },
            Harbor: { in: "query", name: "velvet", schema: {} },
            Indigo: { in: "query", name: "willow", schema: {} },
            Jasper: { in: "query", name: "yarrow", schema: {} },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-DOCUMENT-013",
    title: "type definition `boolean` to `amber` in Response 200 content (application/json) (+4 more)",
    covers: ["cmx:fork:test/corner-cases.test.ts::Corner Cases declarative changes main idea reuse dirty empty schema"],
    notes: ["RC-peers-direction-insensitive-or-cross-version"],
    docs: [
      {
        openapi: "3.0.1",
        paths: {
          "/path": {
            get: {
              responses: {
                "200": {
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: { $ref: "#/components/schemas/Birch" },
                          simple: { $ref: "#/components/schemas/Birch" },
                          cedar: { $ref: "#/components/schemas/Birch" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: { description: "Text 1" } } },
      },
      {
        openapi: "3.0.1",
        paths: {
          "/path": {
            get: {
              responses: {
                "200": {
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: { description: "Text 1", anyOf: [{ type: "boolean" }, { type: "string" }] },
                          simple: { description: "Text 1", type: "string" },
                          cedar: {
                            oneOf: [
                              { description: "Text 1", type: "boolean" },
                              { description: "Text 1", type: "string" },
                            ],
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: { description: "Text 1" } } },
      },
    ],
    expect: [
      ["paths/~1path/get/responses/200/content/application~1json/schema/properties/amber/anyOf/0/type", "add", "N", 1],
      ["paths/~1path/get/responses/200/content/application~1json/schema/properties/amber/anyOf/1/type", "add", "N", 1],
      ["paths/~1path/get/responses/200/content/application~1json/schema/properties/simple/type", "add", "N", 1],
      ["paths/~1path/get/responses/200/content/application~1json/schema/properties/cedar/oneOf/0/type", "add", "N", 1],
      ["paths/~1path/get/responses/200/content/application~1json/schema/properties/cedar/oneOf/1/type", "add", "N", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-014",
    title: "type definition to `amber` in Response 200 content (application/json) (+2 more)",
    covers: ["cmx:fork:test/corner-cases.test.ts::Corner Cases declarative changes main idea reuse empty schema"],
    notes: ["RC-peers-direction-insensitive-or-cross-version"],
    docs: [
      {
        openapi: "3.0.1",
        paths: {
          "/path": {
            get: {
              responses: {
                "200": {
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: { $ref: "#/components/schemas/Birch" },
                          simple: { $ref: "#/components/schemas/Birch" },
                          cedar: { $ref: "#/components/schemas/Birch" },
                        },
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
        openapi: "3.0.1",
        paths: {
          "/path": {
            get: {
              responses: {
                "200": {
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: { anyOf: [{ type: "boolean" }, { type: "string" }] },
                          simple: { type: "string" },
                          cedar: { oneOf: [{ type: "boolean" }, { type: "string" }] },
                        },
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
    expect: [
      ["paths/~1path/get/responses/200/content/application~1json/schema/properties/amber/type", "add", "N", 1],
      ["paths/~1path/get/responses/200/content/application~1json/schema/properties/simple/type", "add", "N", 1],
      ["paths/~1path/get/responses/200/content/application~1json/schema/properties/cedar/type", "add", "N", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-015",
    title: "OpenAPI version from `3.0.4` to `3.1.0`",
    covers: [
      "cmx:fork:test/oas-30-to-31.test.ts::OpenAPI 3.0 to 3.1 Comparison Tests Comparison exclusive numeric bounds OAS 3.0 bare boolean exclusive bounds are ignored when no numeric bound can be inferred",
      "cmx:fork:test/oas-30-to-31.test.ts::OpenAPI 3.0 to 3.1 Comparison Tests Comparison exclusive numeric bounds OAS 3.0 boolean exclusive bounds are equivalent to OAS 3.1 numeric exclusive bounds",
      "cmx:fork:test/oas-30-to-31.test.ts::OpenAPI 3.0 to 3.1 Comparison Tests Comparison exclusive numeric bounds OAS 3.0 explicit inclusive bounds are equivalent to OAS 3.1 inclusive bounds",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      { openapi: "3.0.4", info: { title: "Text 1", version: "1.0.0" }, paths: {} },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: {} },
    ],
    expect: [["openapi", "replace", "A", 1]],
  },
  {
    id: "AD-DOCUMENT-016",
    title: "OpenAPI version from `3.0.4` to `3.1.0`",
    covers: [
      "cmx:fork:test/oas-30-to-31.test.ts::OpenAPI 3.0 to 3.1 Comparison Tests Comparison nullable and null type nullable enum is equivalent to union with null type",
    ],
    notes: ["RC-harness-fork-only-options-or-partial-assertion"],
    docs: [
      {
        openapi: "3.0.4",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber/{id}": {
            get: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: { Birch: { properties: { cedar: { type: "string", nullable: true, enum: ["NUMBER"] } } } },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber/{id}": {
            get: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: { properties: { cedar: { type: ["string", "null"], enum: ["NUMBER"] } } } } },
      },
    ],
    expect: [["openapi", "replace", "A", 1]],
  },
  {
    id: "AD-DOCUMENT-017",
    title: "OpenAPI version from `3.0.4` to `3.1.0`",
    covers: [
      "cmx:fork:test/oas-30-to-31.test.ts::OpenAPI 3.0 to 3.1 Comparison Tests Comparison nullable and null type nullable is equivalent to anyOf with null type",
    ],
    notes: ["RC-harness-fork-only-options-or-partial-assertion"],
    docs: [
      {
        openapi: "3.0.4",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { type: "string", nullable: true } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { anyOf: [{ type: "string" }, { type: "null" }] } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["openapi", "replace", "A", 1]],
  },
  {
    id: "AD-DOCUMENT-018",
    title: "OpenAPI version from `3.0.4` to `3.1.0`",
    covers: [
      "cmx:fork:test/oas-30-to-31.test.ts::OpenAPI 3.0 to 3.1 Comparison Tests Comparison nullable and null type nullable is equivalent to anyOf with null type for schema defined via ref",
    ],
    notes: ["RC-harness-fork-only-options-or-partial-assertion"],
    docs: [
      {
        openapi: "3.0.4",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: { type: "string", nullable: true } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: { anyOf: [{ type: "string" }, { type: "null" }] } } },
      },
    ],
    expect: [["openapi", "replace", "A", 1]],
  },
  {
    id: "AD-DOCUMENT-019",
    title: "OpenAPI version from `3.0.4` to `3.1.0`",
    covers: [
      "cmx:fork:test/oas-30-to-31.test.ts::OpenAPI 3.0 to 3.1 Comparison Tests Comparison nullable and null type nullable is equivalent to union with null type",
    ],
    notes: ["RC-harness-fork-only-options-or-partial-assertion"],
    docs: [
      {
        openapi: "3.0.4",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { type: "string", nullable: true } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { type: ["string", "null"] } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["openapi", "replace", "A", 1]],
  },
  {
    id: "AD-DOCUMENT-020",
    title: "OpenAPI version from `3.0.4` to `3.1.0`",
    covers: [
      "cmx:fork:test/oas-30-to-31.test.ts::OpenAPI 3.0 to 3.1 Comparison Tests Comparison nullable and null type nullable is equivalent to union with null type for schema defined via ref",
    ],
    notes: ["RC-harness-fork-only-options-or-partial-assertion"],
    docs: [
      {
        openapi: "3.0.4",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: { type: "string", nullable: true } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: { type: ["string", "null"] } } },
      },
    ],
    expect: [["openapi", "replace", "A", 1]],
  },
  {
    id: "AD-DOCUMENT-021",
    title: "OpenAPI version from `3.0.4` to `3.1.0`",
    covers: [
      "cmx:fork:test/oas-30-to-31.test.ts::OpenAPI 3.0 to 3.1 Comparison Tests empty schemas are equivalent between versions",
    ],
    docs: [
      { openapi: "3.0.4", info: { title: "Text 1", version: "0.1.0" }, paths: {} },
      { openapi: "3.1.0", info: { title: "Text 1", version: "0.1.0" }, paths: {} },
    ],
    expect: [["openapi", "replace", "A", 1]],
  },
  {
    id: "AD-DOCUMENT-022",
    title: "no change",
    covers: [
      "cmx:fork:test/openapi.diff.test.ts::Openapi3 combiner matching by ref origin should not report changes when oneOf branches with allOf inheritance are reordered",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "0.0.1", title: "Text 1" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Birch" }, {}] } } },
              },
              responses: {},
            },
          },
        },
        components: {
          schemas: {
            Cedar: {},
            Birch: { allOf: [{ $ref: "#/components/schemas/Cedar" }, {}] },
            Delta: { allOf: [{ $ref: "#/components/schemas/Cedar" }, {}] },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "0.0.1", title: "Text 1" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { oneOf: [{}, { $ref: "#/components/schemas/Birch" }] } } },
              },
              responses: {},
            },
          },
        },
        components: {
          schemas: {
            Cedar: {},
            Birch: { allOf: [{ $ref: "#/components/schemas/Cedar" }, {}] },
            Delta: { allOf: [{ $ref: "#/components/schemas/Cedar" }, {}] },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-DOCUMENT-023",
    title: "exclusiveMinimum validator with value `0` in Request Body content (application/json) (+11 more)",
    covers: [
      "cmx:fork:test/openapi.exclusive-bounds.test.ts::OpenAPI 3.1 exclusive numeric bounds on unified specifications Redundant bounds changes are not reported request add redundant lower-bound",
      "cmx:fork:test/openapi.exclusive-bounds.test.ts::OpenAPI 3.1 exclusive numeric bounds on unified specifications Redundant bounds changes are not reported request add redundant upper-bound",
      "cmx:fork:test/openapi.exclusive-bounds.test.ts::OpenAPI 3.1 exclusive numeric bounds on unified specifications Redundant bounds changes are not reported request change redundant lower bound",
      "cmx:fork:test/openapi.exclusive-bounds.test.ts::OpenAPI 3.1 exclusive numeric bounds on unified specifications Redundant bounds changes are not reported request change redundant upper bound",
      "cmx:fork:test/openapi.exclusive-bounds.test.ts::OpenAPI 3.1 exclusive numeric bounds on unified specifications Redundant bounds changes are not reported request remove redundant lower-bound",
      "cmx:fork:test/openapi.exclusive-bounds.test.ts::OpenAPI 3.1 exclusive numeric bounds on unified specifications Redundant bounds changes are not reported request remove redundant upper-bound",
      "cmx:fork:test/openapi.exclusive-bounds.test.ts::OpenAPI 3.1 exclusive numeric bounds on unified specifications Redundant bounds changes are not reported response add redundant lower-bound",
      "cmx:fork:test/openapi.exclusive-bounds.test.ts::OpenAPI 3.1 exclusive numeric bounds on unified specifications Redundant bounds changes are not reported response add redundant upper-bound",
      "cmx:fork:test/openapi.exclusive-bounds.test.ts::OpenAPI 3.1 exclusive numeric bounds on unified specifications Redundant bounds changes are not reported response change redundant lower bound",
      "cmx:fork:test/openapi.exclusive-bounds.test.ts::OpenAPI 3.1 exclusive numeric bounds on unified specifications Redundant bounds changes are not reported response change redundant upper bound",
      "cmx:fork:test/openapi.exclusive-bounds.test.ts::OpenAPI 3.1 exclusive numeric bounds on unified specifications Redundant bounds changes are not reported response remove redundant lower-bound",
      "cmx:fork:test/openapi.exclusive-bounds.test.ts::OpenAPI 3.1 exclusive numeric bounds on unified specifications Redundant bounds changes are not reported response remove redundant upper-bound",
    ],
    notes: ["RC-conv-oas30-bounds"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": { post: { requestBody: { content: { "application/json": { schema: { minimum: 1 } } } } } },
          "/birch": { post: { requestBody: { content: { "application/json": { schema: { maximum: 10 } } } } } },
          "/cedar": {
            post: { requestBody: { content: { "application/json": { schema: { minimum: 1, exclusiveMinimum: 5 } } } } },
          },
          "/delta": {
            post: {
              requestBody: { content: { "application/json": { schema: { maximum: 15, exclusiveMaximum: 9 } } } },
            },
          },
          "/ember": {
            post: { requestBody: { content: { "application/json": { schema: { minimum: 1, exclusiveMinimum: 0 } } } } },
          },
          "/fable": {
            post: {
              requestBody: { content: { "application/json": { schema: { maximum: 10, exclusiveMaximum: 11 } } } },
            },
          },
          "/garnet": {
            post: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { minimum: 1 } } } },
              },
            },
          },
          "/harbor": {
            post: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { maximum: 10 } } } },
              },
            },
          },
          "/indigo": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { minimum: 1, exclusiveMinimum: 5 } } },
                },
              },
            },
          },
          "/jasper": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { maximum: 20, exclusiveMaximum: 9 } } },
                },
              },
            },
          },
          "/kestrel": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { minimum: 1, exclusiveMinimum: 0 } } },
                },
              },
            },
          },
          "/lagoon": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { maximum: 10, exclusiveMaximum: 11 } } },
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
            post: { requestBody: { content: { "application/json": { schema: { minimum: 1, exclusiveMinimum: 0 } } } } },
          },
          "/birch": {
            post: {
              requestBody: { content: { "application/json": { schema: { maximum: 10, exclusiveMaximum: 11 } } } },
            },
          },
          "/cedar": {
            post: { requestBody: { content: { "application/json": { schema: { minimum: 2, exclusiveMinimum: 5 } } } } },
          },
          "/delta": {
            post: {
              requestBody: { content: { "application/json": { schema: { maximum: 10, exclusiveMaximum: 9 } } } },
            },
          },
          "/ember": { post: { requestBody: { content: { "application/json": { schema: { minimum: 1 } } } } } },
          "/fable": { post: { requestBody: { content: { "application/json": { schema: { maximum: 10 } } } } } },
          "/garnet": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { minimum: 1, exclusiveMinimum: 0 } } },
                },
              },
            },
          },
          "/harbor": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { maximum: 10, exclusiveMaximum: 11 } } },
                },
              },
            },
          },
          "/indigo": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { minimum: 2, exclusiveMinimum: 5 } } },
                },
              },
            },
          },
          "/jasper": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { maximum: 10, exclusiveMaximum: 9 } } },
                },
              },
            },
          },
          "/kestrel": {
            post: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { minimum: 1 } } } },
              },
            },
          },
          "/lagoon": {
            post: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { maximum: 10 } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/requestBody/content/application~1json/schema/exclusiveMinimum", "add", "A", 1],
      ["paths/~1birch/post/requestBody/content/application~1json/schema/exclusiveMaximum", "add", "A", 1],
      ["paths/~1cedar/post/requestBody/content/application~1json/schema/minimum", "replace", "A", 1],
      ["paths/~1delta/post/requestBody/content/application~1json/schema/maximum", "replace", "A", 1],
      ["paths/~1ember/post/requestBody/content/application~1json/schema/exclusiveMinimum", "remove", "A", 1],
      ["paths/~1fable/post/requestBody/content/application~1json/schema/exclusiveMaximum", "remove", "A", 1],
      ["paths/~1garnet/post/responses/200/content/application~1json/schema/exclusiveMinimum", "add", "A", 1],
      ["paths/~1harbor/post/responses/200/content/application~1json/schema/exclusiveMaximum", "add", "A", 1],
      ["paths/~1indigo/post/responses/200/content/application~1json/schema/minimum", "replace", "A", 1],
      ["paths/~1jasper/post/responses/200/content/application~1json/schema/maximum", "replace", "A", 1],
      ["paths/~1kestrel/post/responses/200/content/application~1json/schema/exclusiveMinimum", "remove", "A", 1],
      ["paths/~1lagoon/post/responses/200/content/application~1json/schema/exclusiveMaximum", "remove", "A", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-024",
    title: "`host` of server `amber` from `birch.example.cedar` to `delta.example.cedar`",
    covers: [
      "cmx:libasyncapi:what-changed/model/document_config_test.go::TestCompareDocumentsWithConfig_PropagatesRulesThroughNestedComparators",
    ],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: { amber: { host: "birch.example.cedar", protocol: "kafka" } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: { amber: { host: "delta.example.cedar", protocol: "kafka" } },
      },
    ],
    expect: [["servers/amber/host", "replace", "A", 1]],
  },
  {
    id: "AD-DOCUMENT-025",
    title: "`title` of document info from `Text 1` to `Text 2` (+18 more)",
    covers: [
      "cmx:libasyncapi:what-changed/reports/summary_test.go::TestCreateOverallReport",
      "cmx:libasyncapi:what-changed/what_changed_test.go::TestCompareAsyncAPIDocuments",
      "cmx:libasyncapi:what-changed/what_changed_test.go::TestCompareDocuments_ChannelAddedAndRemoved",
      "cmx:libasyncapi:what-changed/what_changed_test.go::TestCompareDocuments_ChannelBindingChanges",
      "cmx:libasyncapi:what-changed/what_changed_test.go::TestCompareDocuments_ChannelServerRefSwap",
      "cmx:libasyncapi:what-changed/what_changed_test.go::TestCompareDocuments_CustomBreakingRules#1",
      "cmx:libasyncapi:what-changed/what_changed_test.go::TestCompareDocuments_CustomBreakingRules#2",
      "cmx:libasyncapi:what-changed/what_changed_test.go::TestCompareDocuments_CustomBreakingRules#3",
      "cmx:libasyncapi:what-changed/what_changed_test.go::TestCompareDocuments_DelegatedSchemaChange",
      "cmx:libasyncapi:what-changed/what_changed_test.go::TestCompareDocuments_InfoChange",
      "cmx:libasyncapi:what-changed/what_changed_test.go::TestCompareDocuments_OperationChanges",
      "cmx:libasyncapi:what-changed/what_changed_test.go::TestCompareDocuments_SecuritySchemeTypeChange",
      "cmx:libasyncapi:what-changed/what_changed_test.go::TestCompareDocuments_ServerHostChange",
    ],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: {
          "kafka-server": { host: "kafka.example.amber:9092", protocol: "kafka" },
          "mqtt-server": { host: "mqtt.example.amber:1883", protocol: "mqtt", bindings: { mqtt: { birch: 120 } } },
        },
        channels: {
          "kafka-channel": {
            servers: [{ $ref: "#/servers/kafka-server" }],
            messages: { cedar: { $ref: "#/components/messages/cedar" } },
            bindings: { kafka: { topic: "delta-topic", partitions: 24 } },
          },
          "amqp-channel": {
            messages: { ember: { $ref: "#/components/messages/ember" } },
            bindings: { amqp: { exchange: { type: "topic" } } },
          },
          "ws-channel": {
            address: "/fable",
            messages: { garnet: { $ref: "#/components/messages/garnet" } },
            bindings: {
              ws: {
                method: "GET",
                query: { type: "object", properties: { harbor: { type: "string" } } },
                headers: { type: "object", properties: { Indigo: { type: "string" } } },
                bindingVersion: "0.1.0",
              },
            },
          },
          "http-channel": {},
          "sqs-channel": { bindings: { sqs: { queue: { name: "jasper-kestrel" }, "x-sqs-channel-lagoon": "value" } } },
        },
        operations: {
          "kafka-operation": {
            action: "receive",
            channel: { $ref: "#/channels/kafka-channel" },
            bindings: { kafka: { groupId: { enum: ["maple-nectar-1"] } } },
          },
          "mqtt-operation": {
            action: "send",
            channel: { $ref: "#/channels/kafka-channel" },
            bindings: { mqtt: { qos: 2 } },
          },
          "http-operation": {
            action: "send",
            channel: { $ref: "#/channels/http-channel" },
            bindings: { http: { method: "POST" } },
          },
        },
        components: {
          securitySchemes: { onyx: { type: "scramSha256" } },
          messages: {
            cedar: { payload: { properties: { pepper: { type: "string" } } } },
            ember: { bindings: { amqp: { contentEncoding: "utf-8" } } },
            quartz: {},
            garnet: {},
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 2", version: "1.0.0" },
        servers: {
          "kafka-server": { host: "raven.example.amber:9092", protocol: "kafka" },
          "mqtt-server": { host: "mqtt.example.amber:1883", protocol: "mqtt", bindings: { mqtt: { birch: 60 } } },
        },
        channels: {
          "kafka-channel": {
            servers: [{ $ref: "#/servers/mqtt-server" }],
            messages: { cedar: { $ref: "#/components/messages/cedar" } },
            bindings: { kafka: { topic: "delta-topic-saffron", partitions: 48 } },
          },
          "amqp-channel": {
            messages: { ember: { $ref: "#/components/messages/ember" } },
            bindings: { amqp: { exchange: { type: "timber" } } },
          },
          "umber-channel": { address: "/velvet/umber", messages: { quartz: { $ref: "#/components/messages/quartz" } } },
          "http-channel": {},
          "sqs-channel": {
            bindings: { sqs: { queue: { name: "jasper-kestrel-saffron" }, "x-sqs-channel-lagoon": "value" } },
          },
        },
        operations: {
          "kafka-operation": {
            action: "receive",
            channel: { $ref: "#/channels/kafka-channel" },
            bindings: { kafka: { groupId: { enum: ["maple-nectar-1"] } } },
          },
          "mqtt-operation": {
            action: "send",
            channel: { $ref: "#/channels/http-channel" },
            bindings: { mqtt: { qos: 1 } },
          },
          "http-operation": {
            action: "send",
            channel: { $ref: "#/channels/http-channel" },
            bindings: { http: { method: "PUT" } },
          },
        },
        components: {
          securitySchemes: { onyx: { type: "scramSha512" } },
          messages: {
            cedar: { payload: { properties: { pepper: { type: "integer" } } } },
            ember: { bindings: { amqp: { contentEncoding: "willow" } } },
            quartz: {},
            garnet: {},
          },
        },
      },
    ],
    expect: [
      ["info/title", "replace", "A", 1],
      ["servers/kafka-server/host", "replace", "A", 1],
      ["servers/mqtt-server/bindings/mqtt/birch", "replace", "U", 1],
      ["channels/ws-channel", "remove", "B", 1],
      ["channels/kafka-channel/servers/0", "remove", "A", 1],
      ["channels/kafka-channel/servers/0", "add", "A", 1],
      ["channels/kafka-channel/messages/cedar/payload/properties/pepper/type", "replace", "B", 1],
      ["channels/kafka-channel/bindings/kafka/topic", "replace", "U", 1],
      ["channels/kafka-channel/bindings/kafka/partitions", "replace", "U", 1],
      ["channels/amqp-channel/messages/ember/bindings/amqp/contentEncoding", "replace", "U", 1],
      ["channels/amqp-channel/bindings/amqp/exchange/type", "replace", "U", 1],
      ["channels/sqs-channel/bindings/sqs/queue/name", "replace", "U", 1],
      ["channels/umber-channel", "add", "N", 1],
      ["operations/mqtt-operation/channel/$ref", "replace", "B", 1],
      ["operations/mqtt-operation/bindings/mqtt/qos", "replace", "U", 1],
      ["operations/http-operation/bindings/http/method", "replace", "U", 1],
      ["components/securitySchemes/onyx/type", "replace", "U", 1],
      ["components/messages/cedar/payload/properties/pepper/type", "replace", "B", 1],
      ["components/messages/ember/bindings/amqp/contentEncoding", "replace", "U", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-026",
    title: "`title` from `Text 2` to `Text 3` in schema component `W`",
    covers: [
      "cmx:libasyncapi:what-changed/schema_format_test.go::TestMultiFormatCircularJSONContent#1",
      "cmx:libasyncapi:what-changed/schema_format_test.go::TestMultiFormatCircularJSONContent#2",
    ],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          schemas: {
            W: {
              schemaFormat: "application/schema+json;version=amber-07",
              schema: { title: "Text 2", properties: { birch: { $ref: "#/components/schemas/W/schema" } } },
            },
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          schemas: {
            W: {
              schemaFormat: "application/schema+json;version=amber-07",
              schema: { title: "Text 3", properties: { birch: { $ref: "#/components/schemas/W/schema" } } },
            },
          },
        },
      },
    ],
    expect: [["components/schemas/W/schema/title", "replace", "U", 1]],
  },
  {
    id: "AD-DOCUMENT-027",
    title: "no change",
    covers: ["cmx:libasyncapi:what-changed/schema_format_test.go::TestSkipCircularCheckReferenceRename"],
    notes: ["RC-conv-semantic-noop-not-reported"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { amber: { messages: { birch: { payload: { $ref: "#/components/schemas/A" } } } } },
        components: {
          schemas: {
            A: { type: "object", properties: { cedar: { $ref: "#/components/schemas/A" } } },
            B: { type: "object", properties: { cedar: { $ref: "#/components/schemas/B" } } },
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { amber: { messages: { birch: { payload: { $ref: "#/components/schemas/B" } } } } },
        components: {
          schemas: {
            A: { type: "object", properties: { cedar: { $ref: "#/components/schemas/A" } } },
            B: { type: "object", properties: { cedar: { $ref: "#/components/schemas/B" } } },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-DOCUMENT-028",
    title: "no change",
    covers: ["cmx:libasyncapi:what-changed/what_changed_test.go::TestCompareDocuments_SelfCompareIsNil"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { "kafka-channel": {} },
        operations: {
          "kafka-operation": {
            action: "receive",
            channel: { $ref: "#/channels/kafka-channel" },
            bindings: { kafka: { groupId: { enum: ["amber-birch-1"] } } },
          },
          "mqtt-operation": { action: "send", channel: { $ref: "#/channels/kafka-channel" } },
        },
        components: { messages: { cedar: { bindings: { sqs: { "x-sqs-message-delta": "value" } } } } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { "kafka-channel": {} },
        operations: {
          "kafka-operation": {
            action: "receive",
            channel: { $ref: "#/channels/kafka-channel" },
            bindings: { kafka: { groupId: { enum: ["amber-birch-1"] } } },
          },
          "mqtt-operation": { action: "send", channel: { $ref: "#/channels/kafka-channel" } },
        },
        components: { messages: { cedar: { bindings: { sqs: { "x-sqs-message-delta": "value" } } } } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-DOCUMENT-029",
    title: "maxLength validator from `8` to `4` in Request Body content (application/json) (+2 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/change_types_test.go::TestComparisonUseDetailOnlyChangesJSON#1",
      "cmx:libopenapi:what-changed/model/change_types_test.go::TestComparisonUseDetailOnlyChangesJSON#2",
      "cmx:libopenapi:what-changed/model/change_types_test.go::TestComparisonUseDetailOnlyChangesJSON#3",
      "cmx:libopenapi:what-changed/model/change_types_test.go::TestComparisonUseDetailOnlyChangesJSON#4",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: { maxLength: 8 } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: { maxLength: 4 } } },
      },
    ],
    expect: [
      ["paths/~1amber/post/requestBody/content/application~1json/schema/maxLength", "replace", "B", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema/maxLength", "replace", "N", 1],
      ["components/schemas/Birch/maxLength", "replace", "B", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-030",
    title: "no change",
    covers: [
      "cmx:libopenapi:what-changed/model/document_test.go::TestCompareDocuments_OpenAPI_BaseProperties_Identical",
    ],
    docs: [
      { openapi: 3.1, "x-amber": "birch", jsonSchemaDialect: "https://cedar.delta/schema" },
      { openapi: 3.1, "x-amber": "birch", jsonSchemaDialect: "https://cedar.delta/schema" },
    ],
    expect: [],
  },
  {
    id: "AD-DOCUMENT-031",
    title: "OpenAPI version from `3.1` to `3.1.0` (+2 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/document_test.go::TestCompareDocuments_OpenAPI_BaseProperties_Modified",
    ],
    notes: ["RC-conv-metadata-annotation"],
    docs: [
      { openapi: 3.1, "x-amber": "birch", jsonSchemaDialect: "https://cedar.delta/schema" },
      { openapi: "3.1.0", "x-amber": "ember", jsonSchemaDialect: "https://cedar.delta/schema/fable" },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["x-amber", "replace", "A", 1],
      ["jsonSchemaDialect", "replace", "A", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-032",
    title: "schema component `amber`",
    covers: ["cmx:libopenapi:what-changed/model/document_test.go::TestCompareDocuments_OpenAPI_Removed"],
    notes: ["RC-conv-unused-components-unclassified"],
    docs: [{ openapi: 3.1, components: { schemas: { amber: { type: "int" } } } }, { openapi: 3.1 }],
    expect: [["components/schemas/amber", "remove", "U", 1]],
  },
  {
    id: "AD-DOCUMENT-033",
    title: "document metadata ($self) `https://amber.example.birch/cedar/openapi.yaml`",
    covers: ["cmx:libopenapi:what-changed/model/document_test.go::TestCompareDocuments_OpenAPI_SelfField#1"],
    notes: ["RC-conv-metadata-annotation"],
    docs: [
      { openapi: "3.2.0", info: { title: "Text 1", version: "1.0.0" } },
      {
        openapi: "3.2.0",
        $self: "https://amber.example.birch/cedar/openapi.yaml",
        info: { title: "Text 1", version: "1.0.0" },
      },
    ],
    expect: [["$self", "add", "A", 1]],
  },
  {
    id: "AD-DOCUMENT-034",
    title: "document metadata ($self) `https://amber.example.birch/cedar/openapi.yaml`",
    covers: ["cmx:libopenapi:what-changed/model/document_test.go::TestCompareDocuments_OpenAPI_SelfField#2"],
    notes: ["RC-conv-metadata-annotation"],
    docs: [
      {
        openapi: "3.2.0",
        $self: "https://amber.example.birch/cedar/openapi.yaml",
        info: { title: "Text 1", version: "1.0.0" },
      },
      { openapi: "3.2.0", info: { title: "Text 1", version: "1.0.0" } },
    ],
    expect: [["$self", "remove", "A", 1]],
  },
  {
    id: "AD-DOCUMENT-035",
    title:
      "document metadata ($self) from `https://amber.example.birch/cedar/openapi.yaml` to `https://amber.example.birch/delta/openapi.yaml`",
    covers: ["cmx:libopenapi:what-changed/model/document_test.go::TestCompareDocuments_OpenAPI_SelfField#3"],
    notes: ["RC-conv-metadata-annotation"],
    docs: [
      {
        openapi: "3.2.0",
        $self: "https://amber.example.birch/cedar/openapi.yaml",
        info: { title: "Text 1", version: "1.0.0" },
      },
      {
        openapi: "3.2.0",
        $self: "https://amber.example.birch/delta/openapi.yaml",
        info: { title: "Text 1", version: "1.0.0" },
      },
    ],
    expect: [["$self", "replace", "A", 1]],
  },
  {
    id: "AD-DOCUMENT-036",
    title: "document metadata (info.license.name) from `amber` to `amber-fable` (+89 more)",
    covers: [
      "cmx:libopenapi:what-changed/reports/summary_test.go::TestCreateSummary_OverallReport",
      "cmx:libopenapi:what-changed/what_changed_test.go::TestCompareOpenAPIDocuments",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", license: { name: "amber" }, version: "1.2" },
        security: [{ Birch: ["cedar:delta", "ember:delta"] }],
        tags: [{ name: "Delta", description: "Text 2", "x-fable-garnet": 1.2 }],
        servers: [
          {
            url: "{scheme}://harbor.amber.indigo",
            description: "Text 3",
            variables: { scheme: { enum: ["https", "wss"], default: "https" } },
          },
        ],
        paths: {
          "x-jasper-kestrel": "jasper",
          "/delta": {
            "x-lagoon-maple": "nectar",
            post: {
              operationId: "onyx",
              tags: ["Delta"],
              summary: "Text 4",
              description: "Text 5",
              requestBody: { $ref: "#/components/requestBodies/Pepper" },
              responses: {
                "200": {
                  description: "Text 6",
                  content: {
                    "application/json": {
                      schema: { $ref: "#/components/schemas/Lagoon" },
                      examples: { quartz: { summary: "Text 7", value: { name: "Raven-O-Saffron", timber: 1 } } },
                    },
                  },
                  links: { Umber: { $ref: "#/components/links/Umber" }, Velvet: { $ref: "#/components/links/Velvet" } },
                },
                "422": {
                  description: "Text 8",
                  content: {
                    "application/json": {
                      schema: { $ref: "#/components/schemas/Willow" },
                      examples: { yarrow: { summary: "Text 9", value: { message: "Text 10" } } },
                    },
                  },
                },
                "500": {
                  description: "Text 11",
                  content: { "application/json": { examples: { yarrow: { value: { message: "Text 12" } } } } },
                },
              },
              security: [{ Birch: ["cedar:delta", "ember:delta"] }],
              servers: [{ url: "https://amber.indigo" }],
            },
          },
          "/delta/{zephyr}": {
            get: {
              callbacks: { acorn: { $ref: "#/components/callbacks/Acorn" } },
              parameters: [{ $ref: "#/components/parameters/Basil" }],
              responses: {
                "200": {
                  description: "Text 13",
                  content: {
                    "application/json": {
                      schema: { $ref: "#/components/schemas/Lagoon" },
                      examples: { quartz: { value: { name: "Raven-O-Saffron", timber: 1 } } },
                    },
                  },
                  links: { Cobalt: { operationId: "cobalt" } },
                },
                "500": {
                  description: "Text 14",
                  content: {
                    "application/json": {
                      schema: { $ref: "#/components/schemas/Willow" },
                      examples: { yarrow: { summary: "Text 15", value: { message: "Text 16" } } },
                    },
                  },
                },
              },
            },
          },
          "/delta/{zephyr}/dahlia": {
            get: {
              tags: ["Egret"],
              parameters: [
                {
                  in: "path",
                  name: "zephyr",
                  schema: { type: "string" },
                  example: "fennel-ginger",
                  description: "Text 17",
                  required: true,
                },
              ],
              responses: {
                "200": { $ref: "#/components/responses/Hazel" },
                "404": { description: "Text 18", content: { "application/json": { "x-iris": "juniper" } } },
                "500": { description: "Text 19" },
              },
            },
          },
          "/dahlia/{kelp}": {
            "x-lilac-mango": "nutmeg",
            get: {
              tags: ["Egret"],
              "x-olive-peach": "olive.",
              parameters: [
                {
                  in: "path",
                  name: "kelp",
                  schema: { "x-quince-radish-sage": "tulip" },
                  example: "vanilla",
                  required: true,
                },
              ],
              responses: { "x-walnut-yucca": "quince" },
            },
          },
        },
        components: {
          callbacks: {
            Acorn: {
              "x-zinnia-alder": "bramble",
              "{$request.query.clover}": {
                post: {
                  requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Dune" } } } },
                },
              },
            },
          },
          links: { Umber: { operationId: "umber" }, Velvet: { operationId: "umber" } },
          requestBodies: {
            Pepper: {
              description: "Text 20",
              content: { "application/json": { schema: { $ref: "#/components/schemas/Lagoon" } } },
            },
          },
          examples: { Elm: { summary: "Text 21" } },
          responses: {
            Hazel: {
              description: "Text 22",
              content: {
                "application/json": {
                  schema: { type: "array", items: { $ref: "#/components/schemas/Egret" } },
                  example: [{ name: "Text 23" }],
                },
              },
            },
          },
          securitySchemes: {
            Fern: { type: "apiKey", description: "Text 24", name: "fern", in: "query" },
            Grove: { type: "http", name: "heath", scheme: "bearer" },
            Birch: {
              type: "oauth2",
              name: "islet",
              flows: {
                implicit: { authorizationUrl: "https://amber.indigo/jade", scopes: { "cedar:delta": "Text 25" } },
                authorizationCode: {
                  authorizationUrl: "https://amber.indigo/jade",
                  tokenUrl: "https://harbor.amber.indigo/jade/knoll",
                  scopes: {},
                },
              },
            },
          },
          parameters: {
            Basil: {
              in: "header",
              name: "basil",
              schema: { properties: { larch: { description: "Text 26" } } },
              content: {},
            },
          },
          schemas: {
            Willow: {
              type: "object",
              description: "Text 27",
              properties: { message: { type: "string", description: "Text 28", example: "Text 29" } },
            },
            Lagoon: {
              description: "Text 30",
              properties: { name: { example: "Text 31" }, moss: { $ref: "#/components/schemas/Moss" } },
            },
            Moss: {
              required: ["nettle", "oak"],
              properties: {
                pine: { description: "Text 32", items: { description: "Text 33" } },
                oak: { $ref: "#/components/schemas/Reed" },
              },
            },
            Egret: { additionalProperties: { description: "Text 34" } },
            Reed: {
              type: "object",
              description: "Text 35",
              required: ["sorrel", "thistle"],
              properties: {
                vine: { type: "boolean" },
                thistle: { type: "string", description: "Text 36", enum: ["wren"] },
                sorrel: { type: "string", description: "Text 37", example: "M" },
              },
              additionalProperties: true,
              discriminator: { propertyName: "thistle", mapping: { reed: "Text 38" } },
            },
            Dune: {
              type: "object",
              description: "Text 39",
              oneOf: [{ $ref: "#/components/schemas/Reed" }],
              anyOf: [{ $ref: "#/components/schemas/Reed" }],
              allOf: [{ $ref: "#/components/schemas/Reed" }],
              not: { type: "string" },
              items: { $ref: "#/components/schemas/Reed" },
            },
          },
          "x-aspen-badger": "comet",
        },
        "x-dingo-dingo": "falcon",
        externalDocs: { url: "https://amber.indigo" },
        jsonSchemaDialect: "https://amber.indigo/schema",
        webhooks: {
          gecko: {
            post: {
              requestBody: {
                description: "Text 40",
                content: { "application/json": { schema: { $ref: "#/components/schemas/Lagoon" } } },
              },
              responses: {},
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", license: { name: "amber-fable" }, version: "1.2" },
        security: [{ Birch: ["cedar:delta", "ember:delta", "cedar:heron"] }],
        tags: [
          { name: "Ibis", description: "Text 41" },
          { name: "Delta", description: "Text 42", "x-fable-garnet": "1.2.3" },
        ],
        servers: [
          {
            url: "{scheme}://harbor.amber.indigo",
            description: "Text 43",
            variables: { scheme: { enum: ["https"], default: "https" } },
          },
        ],
        paths: {
          "x-jasper-kestrel": "Text 44",
          "/delta": {
            "x-lagoon-maple": "Text 45",
            post: {
              operationId: "jackal",
              tags: ["Delta", "Ibis"],
              summary: "Text 46",
              description: "Text 47",
              requestBody: { $ref: "#/components/requestBodies/Pepper" },
              responses: {
                "200": {
                  description: "Text 48",
                  content: {
                    "application/json": {
                      schema: { $ref: "#/components/schemas/Lagoon" },
                      examples: { quartz: { summary: "Text 49", value: { name: "Raven-O-Saffron", timber: 22 } } },
                    },
                  },
                  links: {
                    Koala: { $ref: "#/components/links/Umber" },
                    Umber: { $ref: "#/components/links/Umber" },
                    Velvet: { $ref: "#/components/links/Velvet" },
                  },
                },
                "500": {
                  description: "Text 11",
                  content: { "application/json": { examples: { yarrow: { value: { message: "Text 50" } } } } },
                },
              },
              security: [{ Birch: ["cedar:delta", "ember:delta", "cedar:heron"] }],
              servers: [{ url: "https://amber.indigo" }, { url: "https://amber.indigo/lemur", description: "Text 51" }],
            },
          },
          "/delta/{zephyr}": {
            get: {
              callbacks: {
                marten: { $ref: "#/components/callbacks/Acorn" },
                newt: { $ref: "#/components/callbacks/Acorn" },
                acorn: { $ref: "#/components/callbacks/Acorn" },
              },
              parameters: [{ $ref: "#/components/parameters/Basil" }],
              responses: {
                "200": {
                  description: "Text 13",
                  content: {
                    "application/xml": { schema: { type: "int" } },
                    "application/json": {
                      schema: { $ref: "#/components/schemas/Lagoon" },
                      examples: { quartz: { value: { name: "Raven-O-Saffron", timber: 2 } } },
                    },
                  },
                  links: { Cobalt: { operationId: "otter" } },
                },
                "500": {
                  description: "Text 14",
                  content: {
                    "application/xml": {
                      schema: { $ref: "#/components/schemas/Willow" },
                      examples: { yarrow: { summary: "Text 15", value: { message: "Text 16" } } },
                    },
                  },
                },
              },
            },
          },
          "/delta/{zephyr}/dahlia": {
            get: {
              parameters: [
                {
                  in: "query",
                  name: "zephyr",
                  schema: { type: "int" },
                  example: 12345,
                  description: "Text 17",
                  required: true,
                },
              ],
              responses: {
                "200": { $ref: "#/components/schemas/Willow" },
                "404": { description: "Text 18", content: { "application/json": {} } },
                "500": { description: "Text 52" },
              },
            },
          },
          "/dahlia/{kelp}": {
            get: {
              tags: ["Egret", "Panda"],
              parameters: [{ in: "path", name: "kelp", schema: {}, example: "quail", required: true }],
              responses: {
                "201": {
                  description: "Text 53",
                  content: {
                    "application/json": {
                      schema: { $ref: "#/components/schemas/Egret" },
                      example: { name: "Text 54" },
                    },
                  },
                },
              },
            },
          },
        },
        components: {
          callbacks: {
            Acorn: {
              "x-zinnia-alder": "Text 55",
              "{$request.query.clover}": {
                post: {
                  requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Dune" } } } },
                },
              },
            },
          },
          links: { Umber: { operationId: "robin" }, Velvet: { operationId: "robin" } },
          requestBodies: {
            Pepper: {
              description: "Text 56",
              content: { "application/json": { schema: { $ref: "#/components/schemas/Lagoon" } } },
            },
          },
          examples: {
            Elm: { summary: "Text 57" },
            Stork: { summary: "Text 57", value: { name: "Text 58", timber: 1 } },
          },
          responses: {
            Tapir: {
              description: "Text 22",
              content: {
                "application/json": {
                  schema: { type: "array", items: { $ref: "#/components/schemas/Egret" } },
                  example: [{ name: "Text 23" }],
                },
              },
            },
          },
          securitySchemes: {
            Fern: { type: "apiKey", description: "Text 59", name: "fern", in: "query" },
            Grove: { type: "https", name: "heath", scheme: "bearer" },
            Birch: {
              type: "oauth2",
              name: "islet",
              flows: {
                implicit: { authorizationUrl: "https://amber.indigo/jade", scopes: { "cedar:delta": "Text 60" } },
                authorizationCode: {
                  authorizationUrl: "https://amber.indigo/jade/urchin",
                  tokenUrl: "https://harbor.amber.indigo/jade/knoll",
                  scopes: {},
                },
              },
            },
          },
          parameters: {
            Basil: {
              in: "header",
              name: "basil",
              schema: { properties: { larch: { description: "Text 61" } } },
              content: {},
            },
            Viper: {
              in: "path",
              name: "zephyr",
              schema: { type: "string" },
              example: "fennel-ginger",
              description: "Text 62",
              required: true,
            },
          },
          schemas: {
            Willow: {
              type: "object",
              description: "Text 27",
              properties: { message: { type: "string", description: "Text 63", example: "Text 29" } },
            },
            Lagoon: {
              description: "Text 64",
              properties: { name: { example: "Text 65" }, moss: { $ref: "#/components/schemas/Moss" } },
            },
            Moss: {
              required: ["nettle", "oak", "pine"],
              properties: {
                pine: { description: "Text 66", items: { description: "Text 67" } },
                oak: { $ref: "#/components/schemas/Reed" },
              },
            },
            Egret: { additionalProperties: { description: "Text 68" } },
            Reed: {
              type: "object",
              description: "Text 35",
              required: ["sorrel", "thistle"],
              properties: {
                vine: { type: "boolean" },
                thistle: { description: "Text 36", enum: ["wren", "walrus"] },
                sorrel: { type: "string", description: "Text 37", example: "M" },
              },
              additionalProperties: true,
              discriminator: { propertyName: "thistle", mapping: { reed: "Text 38" } },
            },
            Dune: {
              type: "string",
              description: "Text 39",
              anyOf: [{ $ref: "#/components/schemas/Reed" }],
              allOf: [{ $ref: "#/components/schemas/Reed" }],
              not: { type: "string" },
              items: { $ref: "#/components/schemas/Reed" },
            },
          },
          "x-aspen-badger": "Text 69",
        },
        "x-dingo-dingo": "Text 70",
        externalDocs: { url: "https://amber.indigo/lemur" },
        jsonSchemaDialect: "https://amber.indigo/schema/lemur",
        webhooks: {
          gecko: {
            post: {
              requestBody: {
                description: "Text 71",
                content: { "application/json": { schema: { $ref: "#/components/schemas/Lagoon" } } },
              },
              responses: { "201": { description: "Text 72" } },
            },
          },
        },
      },
    ],
    expect: [
      ["info/license/name", "replace", "A", 1],
      ["security/0/Birch/2", "add", "B", 1],
      ["tags/0/description", "replace", "A", 1],
      ["tags/0/x-fable-garnet", "replace", "A", 1],
      ["tags/0", "add", "A", 1],
      ["servers/0/description", "replace", "A", 1],
      ["servers/0/variables/scheme/enum/1", "remove", "A", 1],
      ["paths/~1delta/x-lagoon-maple", "replace", "A", 1],
      ["paths/~1delta/post/operationId", "replace", "A", 1],
      ["paths/~1delta/post/tags/1", "add", "A", 1],
      ["paths/~1delta/post/summary", "replace", "A", 1],
      ["paths/~1delta/post/description", "replace", "A", 1],
      ["paths/~1delta/post/requestBody/content/application~1json/schema/properties/moss/required/2", "add", "B", 1],
      [
        "paths/~1delta/post/requestBody/content/application~1json/schema/properties/moss/properties/oak/properties/thistle/type",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1delta/post/requestBody/content/application~1json/schema/properties/moss/properties/oak/properties/thistle/enum/1",
        "add",
        "N",
        1,
      ],
      ["paths/~1delta/post/responses/422", "remove", "N", 1],
      ["paths/~1delta/post/responses/200/description", "replace", "A", 1],
      ["paths/~1delta/post/responses/200/content/application~1json/schema/properties/moss/required/2", "add", "N", 1],
      [
        "paths/~1delta/post/responses/200/content/application~1json/schema/properties/moss/properties/oak/properties/thistle/type",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1delta/post/responses/200/content/application~1json/schema/properties/moss/properties/oak/properties/thistle/enum/1",
        "add",
        "R",
        1,
      ],
      ["paths/~1delta/post/responses/200/content/application~1json/examples/quartz/summary", "replace", "A", 1],
      ["paths/~1delta/post/responses/200/content/application~1json/examples/quartz/value", "replace", "A", 1],
      ["paths/~1delta/post/responses/200/links/Umber/operationId", "replace", "B", 1],
      ["paths/~1delta/post/responses/200/links/Velvet/operationId", "replace", "B", 1],
      ["paths/~1delta/post/responses/200/links/Koala", "add", "N", 1],
      ["paths/~1delta/post/responses/500/content/application~1json/examples/yarrow/value", "replace", "A", 1],
      ["paths/~1delta/post/security/0/Birch/2", "add", "B", 1],
      ["paths/~1delta/post/servers/1", "add", "A", 1],
      [
        "paths/~1delta~1{zephyr}/get/callbacks/acorn/{$request.query.clover}/post/requestBody/content/application~1json/schema",
        "rename",
        "B",
        1,
      ],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      [
        "paths/~1delta~1{zephyr}/get/callbacks/acorn/{$request.query.clover}/post/requestBody/content/application~1json/schema/anyOf/0",
        "replace",
        "N",
        1,
      ],
      ["paths/~1delta~1{zephyr}/get/callbacks/marten", "add", "N", 1],
      ["paths/~1delta~1{zephyr}/get/callbacks/newt", "add", "N", 1],
      [
        "paths/~1delta~1{zephyr}/get/responses/200/content/application~1json/schema/properties/moss/required/2",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1delta~1{zephyr}/get/responses/200/content/application~1json/schema/properties/moss/properties/oak/properties/thistle/type",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1delta~1{zephyr}/get/responses/200/content/application~1json/schema/properties/moss/properties/oak/properties/thistle/enum/1",
        "add",
        "R",
        1,
      ],
      ["paths/~1delta~1{zephyr}/get/responses/200/content/application~1json/examples/quartz/value", "replace", "A", 1],
      ["paths/~1delta~1{zephyr}/get/responses/200/content/application~1xml", "add", "N", 1],
      ["paths/~1delta~1{zephyr}/get/responses/200/links/Cobalt/operationId", "replace", "B", 1],
      ["paths/~1delta~1{zephyr}/get/responses/500/content/application~1json", "remove", "B", 1],
      ["paths/~1delta~1{zephyr}/get/responses/500/content/application~1xml", "add", "N", 1],
      ["paths/~1delta~1{zephyr}~1dahlia/get/tags/0", "remove", "A", 1],
      ["paths/~1delta~1{zephyr}~1dahlia/get/parameters/0", "remove", "B", 1],
      ["paths/~1delta~1{zephyr}~1dahlia/get/parameters/0", "add", "B", 1],
      ["paths/~1delta~1{zephyr}~1dahlia/get/responses/200/content", "remove", "B", 1],
      ["paths/~1delta~1{zephyr}~1dahlia/get/responses/200/description", "replace", "A", 1],
      ["paths/~1delta~1{zephyr}~1dahlia/get/responses/200/type", "add", "A", 1],
      ["paths/~1delta~1{zephyr}~1dahlia/get/responses/200/properties", "add", "A", 1],
      ["paths/~1delta~1{zephyr}~1dahlia/get/responses/404/content/application~1json/x-iris", "remove", "A", 1],
      ["paths/~1delta~1{zephyr}~1dahlia/get/responses/500/description", "replace", "A", 1],
      ["paths/~1dahlia~1{kelp}/x-lilac-mango", "remove", "A", 1],
      ["paths/~1dahlia~1{kelp}/get/x-olive-peach", "remove", "A", 1],
      ["paths/~1dahlia~1{kelp}/get/tags/1", "add", "A", 1],
      ["paths/~1dahlia~1{kelp}/get/parameters/0/schema/x-quince-radish-sage", "remove", "A", 1],
      ["paths/~1dahlia~1{kelp}/get/parameters/0/example", "replace", "A", 1],
      ["paths/~1dahlia~1{kelp}/get/responses/x-walnut-yucca", "remove", "A", 1],
      ["paths/~1dahlia~1{kelp}/get/responses/201", "add", "N", 1],
      ["paths/x-jasper-kestrel", "replace", "A", 1],
      ["components/callbacks/Acorn/x-zinnia-alder", "replace", "A", 1],
      ["components/links/Umber/operationId", "replace", "B", 1],
      ["components/links/Velvet/operationId", "replace", "B", 1],
      ["components/requestBodies/Pepper/description", "replace", "A", 1],
      ["components/examples/Elm/summary", "replace", "A", 1],
      ["components/examples/Stork", "add", "A", 1],
      ["components/responses", "rename", "A", 1],
      ["components/securitySchemes/Fern/description", "replace", "A", 1],
      ["components/securitySchemes/Grove/type", "replace", "U", 1],
      ["components/securitySchemes/Birch/flows/implicit/scopes/cedar:delta", "replace", "A", 1],
      ["components/securitySchemes/Birch/flows/authorizationCode/authorizationUrl", "replace", "R", 1],
      ["components/parameters/Basil/schema/properties/larch/description", "replace", "A", 1],
      ["components/parameters/Viper", "add", "U", 1],
      ["components/schemas/Willow/properties/message/description", "replace", "A", 1],
      ["components/schemas/Lagoon/description", "replace", "A", 1],
      ["components/schemas/Lagoon/properties/name/example", "replace", "A", 1],
      ["components/schemas/Moss/required/2", "add", "B", 1],
      ["components/schemas/Moss/properties/pine/description", "replace", "A", 1],
      ["components/schemas/Moss/properties/pine/items/description", "replace", "A", 1],
      ["components/schemas/Egret/additionalProperties/description", "replace", "A", 1],
      ["components/schemas/Reed/properties/thistle/type", "remove", "N", 1],
      ["components/schemas/Reed/properties/thistle/enum/1", "add", "R", 1],
      ["components/schemas/Dune", "rename", "B", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["components/schemas/Dune/anyOf/0", "replace", "N", 1],
      ["components/x-aspen-badger", "replace", "A", 1],
      ["x-dingo-dingo", "replace", "A", 1],
      ["externalDocs/url", "replace", "A", 1],
      ["jsonSchemaDialect", "replace", "A", 1],
      ["webhooks/gecko/post/requestBody/description", "replace", "A", 1],
      ["webhooks/gecko/post/requestBody/content/application~1json/schema/properties/moss/required/2", "add", "N", 1],
      [
        "webhooks/gecko/post/requestBody/content/application~1json/schema/properties/moss/properties/oak/properties/thistle/type",
        "remove",
        "N",
        1,
      ],
      [
        "webhooks/gecko/post/requestBody/content/application~1json/schema/properties/moss/properties/oak/properties/thistle/enum/1",
        "add",
        "R",
        1,
      ],
      ["webhooks/gecko/post/responses/201", "add", "N", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-037",
    title: "annotation (description) of `Birch` from `Text 2` to `Text 3` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/what_changed_test.go::TestCheckExplodedFileCheck"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  content: { "application/json": { schema: { properties: { Birch: { description: "Text 2" } } } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  content: { "application/json": { schema: { properties: { Birch: { description: "Text 3" } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      [
        "paths/~1amber/get/responses/200/content/application~1json/schema/properties/Birch/description",
        "replace",
        "A",
        1,
      ],
    ],
  },
  {
    id: "AD-DOCUMENT-038",
    title: "property `name` from `acorn` in Request Body content (application/json) (+53 more)",
    covers: [
      "cmx:openapitools:OpenApiDiffTest.java::testDiff",
      "cmx:openapitools:OpenApiDiffTest.java::testDiffAndJson",
      "cmx:openapitools:OpenApiDiffTest.java::testDiffAndMarkdown",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            post: { responses: {}, requestBody: { $ref: "#/components/requestBodies/Amber" } },
            put: { responses: {}, requestBody: { $ref: "#/components/requestBodies/Amber" } },
          },
          "/amber/birch": {
            get: {
              parameters: [{ name: "cedar", in: "query", schema: { items: { enum: ["delta"] } } }],
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/xml": { schema: { items: { $ref: "#/components/schemas/Amber" } } },
                    "application/json": { schema: { items: { $ref: "#/components/schemas/Amber" } } },
                  },
                },
              },
            },
          },
          "/amber/ember": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/xml": { schema: { items: { $ref: "#/components/schemas/Amber" } } },
                    "application/json": { schema: { items: { $ref: "#/components/schemas/Amber" } } },
                  },
                },
              },
            },
          },
          "/amber/{fable}": {
            post: {
              tags: ["amber"],
              summary: "Text 3",
              description: "",
              operationId: "garnet",
              parameters: [
                {
                  name: "fable",
                  in: "path",
                  description: "Text 4",
                  required: true,
                  schema: { type: "integer", format: "int64" },
                },
              ],
              responses: { "405": { description: "Text 5" } },
              security: [{ harbor: ["indigo:jasper", "kestrel:jasper"] }],
              requestBody: {
                content: {
                  "application/x-www-form-urlencoded": {
                    schema: {
                      type: "object",
                      properties: {
                        name: { description: "Text 6", type: "string" },
                        cedar: { description: "Text 7", type: "string" },
                      },
                    },
                  },
                },
              },
            },
            delete: {
              parameters: [
                { name: "lagoon", in: "header", schema: {} },
                { name: "fable", in: "path", required: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/amber/{fable}/maple": {
            post: {
              summary: "Text 8",
              parameters: [{ name: "fable", in: "path", description: "Text 9", required: true, schema: {} }],
              responses: {},
            },
          },
          "/nectar/onyx": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { additionalProperties: {} } } },
                },
              },
            },
          },
          "/user": {
            post: {
              responses: {},
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } } },
            },
          },
          "/user/pepper": { post: { responses: {}, requestBody: { $ref: "#/components/requestBodies/Quartz" } } },
          "/user/raven": { post: { responses: {}, requestBody: { $ref: "#/components/requestBodies/Quartz" } } },
          "/user/saffron": {
            get: {
              parameters: [
                { name: "timber", in: "query", schema: {} },
                { name: "password", in: "query", description: "Text 10", required: true, schema: { type: "string" } },
              ],
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Umber-Velvet": { description: "Text 11", schema: { type: "integer", format: "int32" } },
                    "X-Willow-Yarrow": { schema: { type: "string", format: "date-time" } },
                  },
                },
              },
            },
          },
          "/user/zephyr": { get: { responses: { default: { description: "Text 2" } } } },
          "/user/{timber}": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/User" } },
                    "application/json": { schema: { $ref: "#/components/schemas/User" } },
                  },
                },
              },
            },
            put: {
              responses: {},
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } } },
            },
          },
        },
        components: {
          requestBodies: {
            Quartz: { content: { "application/json": { schema: { items: { $ref: "#/components/schemas/User" } } } } },
            Amber: {
              content: {
                "application/json": { schema: { $ref: "#/components/schemas/Amber" } },
                "application/xml": { schema: { $ref: "#/components/schemas/Amber" } },
              },
              description: "Text 12",
              required: true,
            },
          },
          schemas: {
            Acorn: { properties: { name: { type: "string" } } },
            User: { properties: { basil: { type: "string" } } },
            Amber: { properties: { acorn: { $ref: "#/components/schemas/Acorn" } } },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  description: "Text 13",
                  required: true,
                  explode: true,
                  schema: { type: "array", items: { type: "string" } },
                },
              ],
              responses: {},
              requestBody: { $ref: "#/components/requestBodies/Amber" },
            },
            put: {
              responses: {},
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
            },
          },
          "/amber/birch": {
            get: {
              parameters: [{ name: "cedar", in: "query", deprecated: true, schema: { items: { enum: ["delta"] } } }],
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/xml": { schema: { items: { $ref: "#/components/schemas/Amber" } } },
                    "application/json": { schema: { items: { $ref: "#/components/schemas/Amber" } } },
                  },
                },
              },
            },
          },
          "/amber/ember": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/xml": { schema: { items: { $ref: "#/components/schemas/Amber" } } },
                    "application/json": { schema: { items: { $ref: "#/components/schemas/Amber" } } },
                  },
                },
              },
            },
          },
          "/amber/{fable}": {
            get: {
              tags: ["amber"],
              summary: "Text 14",
              description: "Text 15",
              operationId: "cobalt",
              parameters: [
                {
                  name: "fable",
                  in: "path",
                  description: "Text 16",
                  required: true,
                  schema: { type: "integer", format: "int64" },
                },
              ],
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/Amber" } },
                    "application/json": { schema: { $ref: "#/components/schemas/Amber" } },
                  },
                },
                "400": { description: "Text 17" },
                "404": { description: "Text 18" },
              },
              security: [{ lagoon: [] }],
            },
            delete: {
              parameters: [
                { name: "lagoon", in: "header", schema: {} },
                { name: "dahlia", in: "header", required: false, schema: { type: "string" } },
                { name: "fable", in: "path", required: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/amber/{fable}/maple": {
            post: {
              summary: "Text 19",
              parameters: [{ name: "fable", in: "path", description: "Text 20", required: true, schema: {} }],
              responses: {},
            },
          },
          "/nectar/onyx": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { additionalProperties: {} } } },
                },
              },
            },
          },
          "/user": {
            post: {
              responses: {},
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } } },
            },
          },
          "/user/pepper": { post: { responses: {}, requestBody: { $ref: "#/components/requestBodies/Quartz" } } },
          "/user/raven": { post: { responses: {}, requestBody: { $ref: "#/components/requestBodies/Quartz" } } },
          "/user/saffron": {
            get: {
              parameters: [{ name: "timber", in: "query", schema: {} }],
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Umber-Velvet-Egret": { description: "Text 11", schema: { type: "integer", format: "int32" } },
                    "X-Willow-Yarrow": { schema: { type: "integer" } },
                  },
                },
              },
            },
          },
          "/user/zephyr": { get: { deprecated: true, responses: { default: { description: "Text 2" } } } },
          "/user/{timber}": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/User" } },
                    "application/json": { schema: { $ref: "#/components/schemas/User" } },
                  },
                },
              },
            },
            put: {
              responses: {},
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } } },
            },
          },
        },
        components: {
          requestBodies: {
            Quartz: { content: { "application/json": { schema: { items: { $ref: "#/components/schemas/User" } } } } },
            Amber: {
              content: {
                "application/json": { schema: { $ref: "#/components/schemas/Amber" } },
                "application/xml": { schema: { $ref: "#/components/schemas/Amber" } },
              },
              description: "Text 12",
              required: true,
            },
          },
          schemas: {
            Acorn: { properties: { fennel: { type: "string" } } },
            User: { properties: { ginger: { type: "integer", format: "int32", description: "Text 21" } } },
            Amber: {
              properties: {
                acorn: { $ref: "#/components/schemas/Acorn" },
                hazel: { type: "string", example: "Text 22", description: "Text 22" },
              },
            },
          },
        },
      },
    ],
    expect: [
      [
        "paths/~1amber/post/requestBody/content/application~1json/schema/properties/acorn/properties/name",
        "remove",
        "R",
        1,
      ],
      [
        "paths/~1amber/post/requestBody/content/application~1json/schema/properties/acorn/properties/fennel",
        "add",
        "N",
        1,
      ],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/hazel", "add", "N", 1],
      [
        "paths/~1amber/post/requestBody/content/application~1xml/schema/properties/acorn/properties/name",
        "remove",
        "R",
        1,
      ],
      [
        "paths/~1amber/post/requestBody/content/application~1xml/schema/properties/acorn/properties/fennel",
        "add",
        "N",
        1,
      ],
      ["paths/~1amber/post/requestBody/content/application~1xml/schema/properties/hazel", "add", "N", 1],
      ["paths/~1amber/post/parameters/0", "add", "B", 1],
      ["paths/~1amber/put/requestBody/description", "remove", "A", 1],
      ["paths/~1amber/put/requestBody/required", "remove", "N", 1],
      ["paths/~1amber/put/requestBody/content/application~1xml", "remove", "B", 1],
      [
        "paths/~1amber/put/requestBody/content/application~1json/schema/properties/acorn/properties/name",
        "remove",
        "R",
        1,
      ],
      [
        "paths/~1amber/put/requestBody/content/application~1json/schema/properties/acorn/properties/fennel",
        "add",
        "N",
        1,
      ],
      ["paths/~1amber/put/requestBody/content/application~1json/schema/properties/hazel", "add", "N", 1],
      ["paths/~1amber~1birch/get/parameters/0/deprecated", "add", "D", 1],
      [
        "paths/~1amber~1birch/get/responses/200/content/application~1xml/schema/items/properties/acorn/properties/name",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1amber~1birch/get/responses/200/content/application~1xml/schema/items/properties/acorn/properties/fennel",
        "add",
        "N",
        1,
      ],
      ["paths/~1amber~1birch/get/responses/200/content/application~1xml/schema/items/properties/hazel", "add", "N", 1],
      [
        "paths/~1amber~1birch/get/responses/200/content/application~1json/schema/items/properties/acorn/properties/name",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1amber~1birch/get/responses/200/content/application~1json/schema/items/properties/acorn/properties/fennel",
        "add",
        "N",
        1,
      ],
      ["paths/~1amber~1birch/get/responses/200/content/application~1json/schema/items/properties/hazel", "add", "N", 1],
      [
        "paths/~1amber~1ember/get/responses/200/content/application~1xml/schema/items/properties/acorn/properties/name",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1amber~1ember/get/responses/200/content/application~1xml/schema/items/properties/acorn/properties/fennel",
        "add",
        "N",
        1,
      ],
      ["paths/~1amber~1ember/get/responses/200/content/application~1xml/schema/items/properties/hazel", "add", "N", 1],
      [
        "paths/~1amber~1ember/get/responses/200/content/application~1json/schema/items/properties/acorn/properties/name",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1amber~1ember/get/responses/200/content/application~1json/schema/items/properties/acorn/properties/fennel",
        "add",
        "N",
        1,
      ],
      ["paths/~1amber~1ember/get/responses/200/content/application~1json/schema/items/properties/hazel", "add", "N", 1],
      ["paths/~1amber~1{fable}/post", "remove", "B", 1],
      ["paths/~1amber~1{fable}/delete/parameters/1", "add", "N", 1],
      ["paths/~1amber~1{fable}/get", "add", "N", 1],
      ["paths/~1amber~1{fable}~1maple/post/summary", "replace", "A", 1],
      ["paths/~1amber~1{fable}~1maple/post/parameters/0/description", "replace", "A", 1],
      ["paths/~1user/post/requestBody/content/application~1json/schema/properties/basil", "remove", "R", 1],
      ["paths/~1user/post/requestBody/content/application~1json/schema/properties/ginger", "add", "N", 1],
      [
        "paths/~1user~1pepper/post/requestBody/content/application~1json/schema/items/properties/basil",
        "remove",
        "R",
        1,
      ],
      ["paths/~1user~1pepper/post/requestBody/content/application~1json/schema/items/properties/ginger", "add", "N", 1],
      [
        "paths/~1user~1raven/post/requestBody/content/application~1json/schema/items/properties/basil",
        "remove",
        "R",
        1,
      ],
      ["paths/~1user~1raven/post/requestBody/content/application~1json/schema/items/properties/ginger", "add", "N", 1],
      ["paths/~1user~1saffron/get/parameters/1", "remove", "B", 1],
      ["paths/~1user~1saffron/get/responses/200/headers/X-Umber-Velvet", "remove", "N", 1],
      ["paths/~1user~1saffron/get/responses/200/headers/X-Willow-Yarrow/schema/format", "remove", "B", 1],
      ["paths/~1user~1saffron/get/responses/200/headers/X-Willow-Yarrow/schema/type", "replace", "B", 1],
      ["paths/~1user~1saffron/get/responses/200/headers/X-Umber-Velvet-Egret", "add", "N", 1],
      ["paths/~1user~1zephyr/get/deprecated", "add", "D", 1],
      ["paths/~1user~1{timber}/get/responses/200/content/application~1xml/schema/properties/basil", "remove", "N", 1],
      ["paths/~1user~1{timber}/get/responses/200/content/application~1xml/schema/properties/ginger", "add", "N", 1],
      ["paths/~1user~1{timber}/get/responses/200/content/application~1json/schema/properties/basil", "remove", "N", 1],
      ["paths/~1user~1{timber}/get/responses/200/content/application~1json/schema/properties/ginger", "add", "N", 1],
      ["paths/~1user~1{timber}/put/requestBody/content/application~1json/schema/properties/basil", "remove", "R", 1],
      ["paths/~1user~1{timber}/put/requestBody/content/application~1json/schema/properties/ginger", "add", "N", 1],
      ["components/schemas/Acorn/properties/name", "remove", "R", 1],
      ["components/schemas/Acorn/properties/fennel", "add", "N", 1],
      ["components/schemas/User/properties/basil", "remove", "R", 1],
      ["components/schemas/User/properties/ginger", "add", "N", 1],
      ["components/schemas/Amber/properties/hazel", "add", "N", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-039",
    title: "no change",
    covers: ["cmx:openapitools:OpenApiDiffTest.java::testEqual"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber/birch": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { additionalProperties: {} } } },
                },
              },
              security: [{ cedar: [] }],
            },
          },
          "/user/delta": { get: { responses: { default: { description: "Text 2" } } } },
          "/user/{ember}": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } },
                },
              },
            },
            put: {
              responses: {},
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } } },
            },
          },
        },
        components: {
          schemas: { User: {}, Fable: { properties: { tags: { items: {} }, garnet: { enum: ["harbor"] } } } },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber/birch": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { additionalProperties: {} } } },
                },
              },
              security: [{ cedar: [] }],
            },
          },
          "/user/delta": { get: { responses: { default: { description: "Text 2" } } } },
          "/user/{ember}": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } },
                },
              },
            },
            put: {
              responses: {},
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } } },
            },
          },
        },
        components: {
          schemas: { User: {}, Fable: { properties: { tags: { items: {} }, garnet: { enum: ["harbor"] } } } },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-DOCUMENT-040",
    title: "operation `POST /delta` (+25 more)",
    covers: ["cmx:openapitools:OpenApiDiffTest.java::testNewApi"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {},
        components: {
          schemas: {
            Amber: {},
            Birch: { properties: { name: { type: "string" } } },
            User: { properties: { cedar: { type: "string" } } },
            Delta: {
              properties: {
                birch: { $ref: "#/components/schemas/Birch" },
                tags: { items: {} },
                ember: { enum: ["fable"] },
              },
            },
            Garnet: {},
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/delta": {
            post: {
              tags: ["delta"],
              summary: "Text 2",
              description: "",
              operationId: "harbor",
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  description: "Text 3",
                  required: true,
                  explode: true,
                  schema: { type: "array", items: { type: "string" } },
                },
              ],
              responses: { "405": { description: "Text 4" } },
              security: [{ indigo: ["jasper:kestrel", "lagoon:kestrel"] }],
              requestBody: { $ref: "#/components/requestBodies/Delta" },
            },
            put: {
              tags: ["delta"],
              summary: "Text 5",
              description: "",
              operationId: "maple",
              responses: {
                "400": { description: "Text 6" },
                "404": { description: "Text 7" },
                "405": { description: "Text 8" },
              },
              security: [{ indigo: ["jasper:kestrel", "lagoon:kestrel"] }],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } } },
            },
          },
          "/delta/nectar": {
            get: {
              tags: ["delta"],
              summary: "Text 9",
              description: "Text 10",
              operationId: "onyx",
              parameters: [
                {
                  name: "ember",
                  in: "query",
                  deprecated: true,
                  description: "Text 11",
                  required: true,
                  explode: true,
                  schema: {
                    type: "array",
                    items: { type: "string", enum: ["fable", "pepper", "quartz"], default: "fable" },
                  },
                },
              ],
              responses: {
                "200": {
                  description: "Text 12",
                  content: {
                    "application/xml": { schema: { type: "array", items: { $ref: "#/components/schemas/Delta" } } },
                    "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Delta" } } },
                  },
                },
                "400": { description: "Text 13" },
              },
              security: [{ indigo: ["jasper:kestrel", "lagoon:kestrel"] }],
            },
          },
          "/delta/raven": {
            get: {
              tags: ["delta"],
              summary: "Text 14",
              description: "Text 15",
              operationId: "saffron",
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  description: "Text 16",
                  required: true,
                  explode: true,
                  schema: { type: "array", items: { type: "string" } },
                },
              ],
              responses: {
                "200": {
                  description: "Text 12",
                  content: {
                    "application/xml": { schema: { type: "array", items: { $ref: "#/components/schemas/Delta" } } },
                    "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Delta" } } },
                  },
                },
                "400": { description: "Text 17" },
              },
              security: [{ indigo: ["jasper:kestrel", "lagoon:kestrel"] }],
              deprecated: true,
            },
          },
          "/delta/{timber}": {
            get: {
              tags: ["delta"],
              summary: "Text 18",
              description: "Text 19",
              operationId: "umber",
              parameters: [
                {
                  name: "timber",
                  in: "path",
                  description: "Text 20",
                  required: true,
                  schema: { type: "integer", format: "int64" },
                },
              ],
              responses: {
                "200": {
                  description: "Text 12",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/Delta" } },
                    "application/json": { schema: { $ref: "#/components/schemas/Delta" } },
                  },
                },
                "400": { description: "Text 6" },
                "404": { description: "Text 7" },
              },
              security: [{ velvet: [] }],
            },
            delete: {
              tags: ["delta"],
              summary: "Text 21",
              description: "",
              operationId: "willow",
              parameters: [
                { name: "velvet", in: "header", required: false, schema: { type: "string" } },
                { name: "yarrow", in: "header", required: false, schema: { type: "string" } },
                {
                  name: "timber",
                  in: "path",
                  description: "Text 22",
                  required: true,
                  schema: { type: "integer", format: "int64" },
                },
              ],
              responses: { "400": { description: "Text 6" }, "404": { description: "Text 7" } },
              security: [{ indigo: ["jasper:kestrel", "lagoon:kestrel"] }],
            },
          },
          "/delta/{timber}/zephyr": {
            post: {
              tags: ["delta"],
              summary: "Text 23",
              description: "",
              operationId: "acorn",
              parameters: [
                {
                  name: "timber",
                  in: "path",
                  description: "Text 24",
                  required: true,
                  schema: { type: "integer", format: "int64" },
                },
              ],
              responses: {
                "200": {
                  description: "Text 12",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Garnet" } } },
                },
              },
              security: [{ indigo: ["jasper:kestrel", "lagoon:kestrel"] }],
              requestBody: {
                content: {
                  "multipart/form-basil": {
                    schema: {
                      type: "object",
                      properties: {
                        cobalt: { description: "Text 25", type: "string" },
                        file: { description: "Text 26", type: "string", format: "binary" },
                      },
                    },
                  },
                },
              },
            },
          },
          "/dahlia/egret": {
            get: {
              tags: ["dahlia"],
              summary: "Text 27",
              description: "Text 28",
              operationId: "fennel",
              responses: {
                "200": {
                  description: "Text 12",
                  content: {
                    "application/json": {
                      schema: { type: "object", additionalProperties: { type: "integer", format: "int32" } },
                    },
                  },
                },
              },
              security: [{ velvet: [] }],
            },
          },
          "/dahlia/amber": {
            post: {
              tags: ["dahlia"],
              summary: "Text 29",
              description: "",
              operationId: "ginger",
              responses: {
                "200": {
                  description: "Text 12",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/Amber" } },
                    "application/json": { schema: { $ref: "#/components/schemas/Amber" } },
                  },
                },
                "400": { description: "Text 30" },
              },
              requestBody: {
                content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } },
                description: "Text 31",
                required: true,
              },
            },
          },
          "/dahlia/amber/{hazel}": {
            get: {
              tags: ["dahlia"],
              summary: "Text 32",
              description: "Text 33",
              operationId: "iris",
              parameters: [
                {
                  name: "hazel",
                  in: "path",
                  description: "Text 34",
                  required: true,
                  schema: { type: "integer", format: "int64", minimum: 1, maximum: 10 },
                },
              ],
              responses: {
                "200": {
                  description: "Text 12",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/Amber" } },
                    "application/json": { schema: { $ref: "#/components/schemas/Amber" } },
                  },
                },
                "400": { description: "Text 6" },
                "404": { description: "Text 35" },
              },
            },
            delete: {
              tags: ["dahlia"],
              summary: "Text 36",
              description: "Text 37",
              operationId: "juniper",
              parameters: [
                {
                  name: "hazel",
                  in: "path",
                  description: "Text 38",
                  required: true,
                  schema: { type: "integer", format: "int64", minimum: 1 },
                },
              ],
              responses: { "400": { description: "Text 6" }, "404": { description: "Text 35" } },
            },
          },
          "/user": {
            post: {
              tags: ["user"],
              summary: "Text 39",
              description: "Text 40",
              operationId: "kelp",
              responses: { default: { description: "Text 12" } },
              requestBody: {
                content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } },
                description: "Text 41",
                required: true,
              },
            },
          },
          "/user/lilac": {
            post: {
              tags: ["user"],
              summary: "Text 42",
              description: "",
              operationId: "mango",
              responses: { default: { description: "Text 12" } },
              requestBody: { $ref: "#/components/requestBodies/Nutmeg" },
            },
          },
          "/user/olive": {
            post: {
              tags: ["user"],
              summary: "Text 42",
              description: "",
              operationId: "peach",
              responses: { default: { description: "Text 12" } },
              requestBody: { $ref: "#/components/requestBodies/Nutmeg" },
            },
          },
          "/user/quince": {
            get: {
              tags: ["user"],
              summary: "Text 43",
              description: "",
              operationId: "radish",
              parameters: [
                { name: "sage", in: "query", description: "Text 44", required: true, schema: { type: "string" } },
              ],
              responses: {
                "200": {
                  description: "Text 12",
                  headers: {
                    "X-Tulip-Vanilla-Walnut": { description: "Text 45", schema: { type: "integer", format: "int32" } },
                    "X-Yucca-Zinnia": { description: "Text 46", schema: { type: "integer" } },
                  },
                  content: {
                    "application/xml": { schema: { type: "string" } },
                    "application/json": { schema: { type: "string" } },
                  },
                },
                "400": { description: "Text 47" },
              },
            },
          },
          "/user/alder": {
            get: {
              tags: ["user"],
              summary: "Text 48",
              deprecated: true,
              description: "",
              operationId: "bramble",
              responses: { default: { description: "Text 12" } },
            },
          },
          "/user/{sage}": {
            get: {
              tags: ["user"],
              summary: "Text 49",
              description: "",
              operationId: "clover",
              parameters: [
                { name: "sage", in: "path", description: "Text 50", required: true, schema: { type: "string" } },
              ],
              responses: {
                "200": {
                  description: "Text 12",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/User" } },
                    "application/json": { schema: { $ref: "#/components/schemas/User" } },
                  },
                },
                "400": { description: "Text 51" },
                "404": { description: "Text 52" },
              },
            },
            put: {
              tags: ["user"],
              summary: "Text 53",
              description: "Text 40",
              operationId: "dune",
              parameters: [
                { name: "sage", in: "path", description: "Text 54", required: true, schema: { type: "string" } },
              ],
              responses: { "400": { description: "Text 55" }, "404": { description: "Text 52" } },
              requestBody: {
                content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } },
                description: "Text 56",
                required: true,
              },
            },
            delete: {
              tags: ["user"],
              summary: "Text 57",
              description: "Text 40",
              operationId: "elm",
              parameters: [
                { name: "sage", in: "path", description: "Text 58", required: true, schema: { type: "string" } },
              ],
              responses: { "400": { description: "Text 51" }, "404": { description: "Text 52" } },
            },
          },
        },
        components: {
          requestBodies: {
            Nutmeg: {
              content: {
                "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/User" } } },
              },
              description: "Text 59",
              required: true,
            },
            Delta: {
              content: {
                "application/json": { schema: { $ref: "#/components/schemas/Delta" } },
                "application/xml": { schema: { $ref: "#/components/schemas/Delta" } },
              },
              description: "Text 60",
              required: true,
            },
          },
          schemas: {
            Amber: {},
            Birch: { properties: { fern: { type: "string" } } },
            User: { properties: { grove: { type: "integer", format: "int32", description: "Text 61" } } },
            Delta: {
              properties: {
                birch: { $ref: "#/components/schemas/Birch" },
                heath: { type: "string", example: "Text 62", description: "Text 62" },
                tags: { items: {} },
                ember: { enum: ["fable"] },
              },
            },
            Garnet: {},
          },
        },
      },
    ],
    expect: [
      ["paths/~1delta/post", "add", "N", 1],
      ["paths/~1delta/put", "add", "N", 1],
      ["paths/~1delta~1nectar/get", "add", "N", 1],
      ["paths/~1delta~1raven/get", "add", "N", 1],
      ["paths/~1delta~1{timber}/get", "add", "N", 1],
      ["paths/~1delta~1{timber}/delete", "add", "N", 1],
      ["paths/~1delta~1{timber}~1zephyr/post", "add", "N", 1],
      ["paths/~1dahlia~1egret/get", "add", "N", 1],
      ["paths/~1dahlia~1amber/post", "add", "N", 1],
      ["paths/~1dahlia~1amber~1{hazel}/get", "add", "N", 1],
      ["paths/~1dahlia~1amber~1{hazel}/delete", "add", "N", 1],
      ["paths/~1user/post", "add", "N", 1],
      ["paths/~1user~1lilac/post", "add", "N", 1],
      ["paths/~1user~1olive/post", "add", "N", 1],
      ["paths/~1user~1quince/get", "add", "N", 1],
      ["paths/~1user~1alder/get", "add", "N", 1],
      ["paths/~1user~1{sage}/get", "add", "N", 1],
      ["paths/~1user~1{sage}/put", "add", "N", 1],
      ["paths/~1user~1{sage}/delete", "add", "N", 1],
      ["components/schemas/Birch/properties/name", "remove", "R", 1],
      ["components/schemas/Birch/properties/fern", "add", "N", 1],
      ["components/schemas/User/properties/cedar", "remove", "R", 1],
      ["components/schemas/User/properties/grove", "add", "N", 1],
      ["components/schemas/Delta/properties/heath", "add", "N", 1],
      ["components/requestBodies/Nutmeg", "add", "B", 1],
      ["components/requestBodies/Delta", "add", "B", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-041",
    title: "API version from `1.0.0` to `2.0.0` (+4 more)",
    covers: ["cmx:openapitools:RequestDiffTest.java::testDiffDifferent"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber": { put: { responses: {}, requestBody: { content: {} } } },
          "/birch": {
            put: {
              responses: {},
              requestBody: {
                content: {
                  "application/json": { schema: { $ref: "#/components/schemas/Cedar" } },
                  "application/xml": { schema: { $ref: "#/components/schemas/Cedar" } },
                },
              },
            },
          },
          "/delta": { put: { responses: {}, requestBody: { $ref: "#/components/requestBodies/Cedar" } } },
        },
        components: {
          requestBodies: { Cedar: { required: false } },
          schemas: { Cedar: { properties: { tags: { items: {} }, ember: { enum: ["fable"] } } } },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "2.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            put: {
              responses: {},
              requestBody: { content: { "application/xml": { schema: { $ref: "#/components/schemas/Cedar" } } } },
            },
          },
          "/birch": {
            put: {
              responses: {},
              requestBody: { content: { "application/xml": { schema: { $ref: "#/components/schemas/Cedar" } } } },
            },
          },
          "/delta": { put: { responses: {}, requestBody: { $ref: "#/components/requestBodies/Cedar" } } },
        },
        components: {
          requestBodies: { Cedar: { required: true } },
          schemas: { Cedar: { properties: { tags: { items: {} }, ember: { enum: ["fable"] } } } },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/put/requestBody/content/application~1xml", "add", "N", 1],
      ["paths/~1birch/put/requestBody/content/application~1json", "remove", "B", 1],
      ["paths/~1delta/put/requestBody/required", "replace", "B", 1],
      ["components/requestBodies/Cedar/required", "replace", "B", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-042",
    title: "operation `GET /cedar` (+2 more)",
    covers: [
      "cmx:openapitools:backcompat/OpenApiBCTest.java::changedButCompatible",
      "cmx:openapitools:backcompat/OpenApiBCTest.java::endpointsDecreased",
      "cmx:openapitools:output/AsciidocRenderTest.java::renderDoesNotFailWhenHTTPStatusCodeIsRange",
      "cmx:openapitools:output/AsciidocRenderTest.java::validateAsciiDocRangeStatus",
      "cmx:openapitools:output/ConsoleRenderTest.java::renderDoesNotFailWhenHTTPStatusCodeIsRange",
      "cmx:openapitools:output/MarkdownRenderTest.java::renderDoesNotFailWhenHTTPStatusCodeIsRange",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/cedar": {
            get: {
              operationId: "delta",
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { type: "string" } } } },
              },
            },
            post: { responses: {} },
          },
          "/ember/": { get: { responses: { "405": { description: "Text 2" } } } },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber/{id}": {
            get: {
              operationId: "birch",
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { type: "string" } } } },
              },
            },
          },
          "/cedar": { post: { responses: {} } },
          "/ember/": { get: { responses: { "4XX": { description: "Text 2" } } } },
        },
      },
    ],
    expect: [
      ["paths/~1cedar/get", "remove", "B", 1],
      ["paths/~1ember~1/get/responses", "rename", "B", 1],
      ["paths/~1amber~1{id}/get", "add", "N", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-043",
    title: "property `birch` in Response default content (application/json) (+2 more)",
    covers: [
      "cmx:openapitools:output/AsciidocRenderTest.java::renderDoesNotFailWhenPropertyHasBeenRemoved",
      "cmx:openapitools:output/AsciidocRenderTest.java::validateAsciiDocChangeFile",
      "cmx:openapitools:output/ConsoleRenderTest.java::renderDoesNotFailWhenPropertyHasBeenRemoved",
      "cmx:openapitools:output/HtmlRenderTest.java::renderDoesNotFailWhenPropertyHasBeenRemoved",
      "cmx:openapitools:output/JsonRenderTest.java::renderDoesNotFailWhenPropertyHasBeenRemoved",
      "cmx:openapitools:output/MarkdownRenderTest.java::renderDoesNotFailWhenPropertyHasBeenRemoved",
    ],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/": {
            get: {
              responses: {
                default: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              },
            },
          },
        },
        components: {
          schemas: {
            Amber: { properties: { birch: { $ref: "#/components/schemas/Birch" } } },
            Birch: { type: "object", properties: { id: { type: "string" } } },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/": {
            get: {
              responses: {
                default: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              },
            },
          },
        },
        components: { schemas: { Amber: { properties: {} } } },
      },
    ],
    expect: [
      ["paths/~1/get/responses/default/content/application~1json/schema/properties/birch", "remove", "N", 1],
      ["components/schemas/Birch", "remove", "U", 1],
      ["components/schemas/Amber/properties/birch", "remove", "N", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-044",
    title: "operation `GET /amber/{cedar}` (+1 more)",
    covers: [
      "cmx:openapitools:output/ConsoleRenderTest.java::renderShowsWhatsDeletedSectionWhenEndpointIsDeleted",
      "cmx:openapitools:output/ConsoleRenderTest.java::renderShowsWhatsNewSectionWhenEndpointIsAdded",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber/{birch}": { get: { responses: {} } },
          "/amber/{cedar}": {
            get: {
              tags: ["amber"],
              summary: "Text 2",
              description: "",
              operationId: "delta",
              parameters: [
                { name: "cedar", in: "path", description: "Text 3", required: true, schema: { type: "integer" } },
              ],
              responses: { "405": { description: "Text 4" } },
            },
          },
          "/ember/{fable}": { get: { responses: {} } },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber/{birch}": { get: { responses: {} } },
          "/ember/{fable}": { get: { responses: {} } },
          "/ember/{garnet}": {
            post: {
              tags: ["ember"],
              summary: "Text 2",
              description: "",
              operationId: "harbor",
              deprecated: true,
              parameters: [
                { name: "garnet", in: "path", description: "Text 3", required: true, schema: { type: "integer" } },
              ],
              responses: { "405": { description: "Text 4" } },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1{cedar}/get", "remove", "B", 1],
      ["paths/~1ember~1{garnet}/post", "add", "N", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-045",
    title: "value format `date-time` from `amber` in Response default content (application/json)",
    covers: ["cmx:openapitools:output/JsonRenderTest.java::renderDoesNotFailForJsr310Types"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/": {
            get: {
              responses: {
                default: {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { amber: { format: "date-time" } } } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/": {
            get: {
              responses: {
                default: {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { amber: {} } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1/get/responses/default/content/application~1json/schema/properties/amber/format", "remove", "B", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-046",
    title: "`version` of document info from `1.0.0` to `2.0.0` (+5 more)",
    covers: ["cmx:openapi-changes:cmd/asyncapi_serialization_test.go::TestAsyncAPIHTMLExplorerConnectivityAndCounts"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: { amber: { host: "birch.example.cedar:9092", protocol: "kafka" } },
        channels: {
          delta: { address: "delta.ember", messages: { fable: { payload: { $ref: "#/components/schemas/Garnet" } } } },
        },
        operations: { harbor: { action: "receive", channel: { $ref: "#/channels/delta" } } },
        components: { schemas: { Garnet: { properties: { id: { type: "string" } } } } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "2.0.0" },
        servers: { amber: { host: "indigo.example.cedar:9092", protocol: "kafka" } },
        channels: {
          delta: { address: "delta.jasper", messages: { fable: { payload: { $ref: "#/components/schemas/Garnet" } } } },
        },
        operations: { harbor: { action: "send", channel: { $ref: "#/channels/delta" } } },
        components: { schemas: { Garnet: { properties: { id: { type: "integer" } } } } },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["servers/amber/host", "replace", "A", 1],
      ["channels/delta/address", "replace", "B", 1],
      ["channels/delta/messages/fable/payload/properties/id/type", "replace", "B", 1],
      ["operations/harbor/action", "replace", "B", 1],
      ["components/schemas/Garnet/properties/id/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-047",
    title: "document metadata (info.title) from `Text 1` to `Text 26` (+92 more)",
    covers: [
      "cmx:openapi-changes:cmd/compact_report_test.go::TestCompactReportPetstore",
      "cmx:openapi-changes:cmd/report_test.go::TestRunLeftRightReport_NormalizesParameterPaths",
      "cmx:openapi-changes:cmd/report_test.go::TestRunLeftRightReport_Success",
    ],
    docs: [
      {
        openapi: "3.0.2",
        info: {
          title: "Text 1",
          description: "Text 2",
          termsOfService: "http://amber.birch/cedar/",
          contact: { email: "delta@amber.birch" },
          version: "1.0.11",
        },
        tags: [{ name: "ember" }, { name: "fable" }, { name: "user" }],
        paths: {
          "/ember": {
            put: {
              tags: ["ember"],
              summary: "Text 3",
              requestBody: {
                content: {
                  "application/json": { schema: { $ref: "#/components/schemas/Ember" } },
                  "application/xml": { schema: { $ref: "#/components/schemas/Ember" } },
                  "application/x-www-form-urlencoded": { schema: { $ref: "#/components/schemas/Ember" } },
                },
                required: true,
              },
              responses: {
                "200": {
                  description: "Text 4",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/Ember" } },
                    "application/json": { schema: { $ref: "#/components/schemas/Ember" } },
                  },
                },
              },
            },
            post: {
              tags: ["ember"],
              summary: "Text 5",
              description: "Text 5",
              operationId: "garnet",
              requestBody: {
                description: "Text 6",
                content: {
                  "application/json": { schema: { $ref: "#/components/schemas/Ember" } },
                  "application/xml": { schema: { $ref: "#/components/schemas/Ember" } },
                  "application/x-www-form-urlencoded": { schema: { $ref: "#/components/schemas/Ember" } },
                },
                required: true,
              },
              responses: {
                "200": {
                  description: "Text 4",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/Ember" } },
                    "application/json": { schema: { $ref: "#/components/schemas/Ember" } },
                  },
                },
                "405": { description: "Text 7" },
              },
              security: [{ harbor: ["indigo:jasper", "kestrel:jasper"] }],
            },
          },
          "/ember/lagoon": {
            get: {
              responses: {
                "200": {
                  description: "Text 8",
                  content: {
                    "application/xml": { schema: { items: { $ref: "#/components/schemas/Ember" } } },
                    "application/json": { schema: { items: { $ref: "#/components/schemas/Ember" } } },
                  },
                },
                "400": { description: "Text 9" },
              },
            },
          },
          "/ember/maple": {
            get: {
              tags: ["ember"],
              summary: "Text 10",
              description: "Text 11",
              operationId: "nectar",
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  description: "Text 12",
                  required: false,
                  explode: true,
                  schema: { type: "array", items: { type: "string" } },
                },
              ],
              responses: {
                "200": {
                  description: "Text 8",
                  content: {
                    "application/xml": { schema: { type: "array", items: { $ref: "#/components/schemas/Ember" } } },
                    "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Ember" } } },
                  },
                },
                "400": { description: "Text 13" },
              },
              security: [{ harbor: ["indigo:jasper", "kestrel:jasper"] }],
            },
          },
          "/ember/{onyx}": {
            get: {
              description: "Text 14",
              parameters: [{ name: "onyx", in: "path", required: true, schema: { format: "int64" } }],
              responses: {
                "200": {
                  description: "Text 8",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/Ember" } },
                    "application/json": { schema: { $ref: "#/components/schemas/Ember" } },
                  },
                },
              },
              security: [{ pepper: [] }, { harbor: ["indigo:jasper", "kestrel:jasper"] }],
            },
            delete: {
              tags: ["ember"],
              summary: "Text 15",
              description: "",
              operationId: "quartz",
              parameters: [
                { name: "pepper", in: "header", description: "", required: false, schema: { type: "string" } },
                {
                  name: "onyx",
                  in: "path",
                  description: "Text 16",
                  required: true,
                  schema: { type: "integer", format: "int64" },
                },
              ],
              responses: { "400": { description: "Text 17" } },
              security: [{ harbor: ["indigo:jasper", "kestrel:jasper"] }],
            },
          },
          "/ember/{onyx}/raven": {
            post: {
              tags: ["ember"],
              summary: "Text 18",
              description: "",
              operationId: "saffron",
              parameters: [
                {
                  name: "onyx",
                  in: "path",
                  description: "Text 19",
                  required: true,
                  schema: { type: "integer", format: "int64" },
                },
                { name: "timber", in: "query", description: "Text 20", required: false, schema: { type: "string" } },
              ],
              requestBody: {
                content: { "application/octet-stream": { schema: { type: "string", format: "binary" } } },
              },
              responses: {
                "200": {
                  description: "Text 8",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Umber" } } },
                },
              },
              security: [{ harbor: ["indigo:jasper", "kestrel:jasper"] }],
            },
          },
          "/fable/velvet": {
            get: {
              responses: {
                "200": {
                  description: "Text 8",
                  content: { "application/json": { schema: { additionalProperties: {} } } },
                },
              },
            },
          },
          "/fable/willow": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { $ref: "#/components/schemas/Willow" } },
                  "application/xml": { schema: { $ref: "#/components/schemas/Willow" } },
                  "application/x-www-form-urlencoded": { schema: { $ref: "#/components/schemas/Willow" } },
                },
              },
              responses: {
                "200": {
                  description: "Text 8",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Willow" } } },
                },
              },
            },
          },
          "/fable/willow/{yarrow}": {
            get: {
              responses: {
                "200": {
                  description: "Text 8",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/Willow" } },
                    "application/json": { schema: { $ref: "#/components/schemas/Willow" } },
                  },
                },
                "400": { description: "Text 21" },
                "404": { description: "Text 22" },
              },
            },
            delete: { parameters: [{ name: "yarrow", in: "path", required: true, schema: {} }], responses: {} },
          },
          "/user/zephyr": {
            post: {
              tags: ["user"],
              summary: "Text 23",
              description: "Text 23",
              operationId: "acorn",
              requestBody: {
                content: {
                  "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/User" } } },
                },
              },
              responses: {
                "200": {
                  description: "Text 4",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/User" } },
                    "application/json": { schema: { $ref: "#/components/schemas/User" } },
                  },
                },
                default: { description: "Text 8" },
              },
            },
          },
          "/user/basil": {
            get: {
              summary: "Text 24",
              parameters: [
                { name: "cobalt", in: "query", schema: { type: "string" } },
                { name: "password", in: "query", required: false, schema: {} },
              ],
              responses: { "200": { description: "Text 8" } },
            },
          },
          "/user/{cobalt}": {
            get: { operationId: "dahlia", responses: {} },
            delete: { tags: ["user"], operationId: "egret", responses: {} },
          },
        },
        components: {
          schemas: {
            Willow: {
              properties: {
                fennel: { type: "string", format: "date-time" },
                ginger: { enum: ["hazel", "iris", "juniper"] },
              },
            },
            Kelp: { properties: { cobalt: { example: "lilac" } } },
            User: { properties: { email: { example: "mango@email.nutmeg" }, password: { example: "12345" } } },
            Ember: {
              required: ["name", "olive"],
              properties: {
                name: { type: "string", example: "peach" },
                olive: {},
                ginger: { enum: ["quince", "radish", "sage"] },
              },
            },
            Umber: {},
          },
          requestBodies: { Ember: { description: "Text 25" } },
          securitySchemes: {
            harbor: {
              type: "oauth2",
              flows: { implicit: { authorizationUrl: "https://tulip.amber.birch/vanilla/walnut", scopes: {} } },
            },
          },
        },
      },
      {
        openapi: "3.0.2",
        info: {
          title: "Text 26",
          description: "Text 27",
          termsOfService: "http://yucca.nutmeg",
          contact: { email: "zinnia@amber.birch" },
          version: "1.0.11",
        },
        tags: [{ name: "ember" }, { name: "fable" }, { name: "user" }, { name: "zinnia", description: "Text 28" }],
        paths: {
          "/ember": {
            put: {
              tags: ["ember", "zinnia"],
              summary: "Text 29",
              requestBody: {
                content: {
                  "application/json": { schema: { $ref: "#/components/schemas/Ember" } },
                  "application/xml": { schema: { $ref: "#/components/schemas/Ember" } },
                  "application/x-www-form-urlencoded": { schema: { $ref: "#/components/schemas/Ember" } },
                },
                required: false,
              },
              responses: {
                "200": {
                  description: "Text 4",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/Ember" } },
                    "application/json": { schema: { $ref: "#/components/schemas/Ember" } },
                  },
                },
                "418": { description: "Text 30" },
              },
            },
            patch: {
              tags: ["ember"],
              summary: "Text 5",
              description: "Text 5",
              operationId: "garnet",
              requestBody: {
                description: "Text 6",
                content: {
                  "application/json": { schema: { $ref: "#/components/schemas/Ember" } },
                  "application/xml": { schema: { $ref: "#/components/schemas/Ember" } },
                  "application/x-www-form-urlencoded": { schema: { $ref: "#/components/schemas/Ember" } },
                },
                required: true,
              },
              responses: {
                "200": {
                  description: "Text 4",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/Ember" } },
                    "application/json": { schema: { $ref: "#/components/schemas/Ember" } },
                  },
                },
              },
              security: [{ harbor: ["indigo:jasper", "kestrel:jasper", "alder:bramble"] }],
            },
          },
          "/ember/lagoon": {
            get: {
              responses: {
                "200": {
                  description: "Text 8",
                  content: {
                    "application/xml": { schema: { items: { $ref: "#/components/schemas/Ember" } } },
                    "application/json": { schema: { items: { $ref: "#/components/schemas/Ember" } } },
                  },
                },
              },
            },
          },
          "/ember/maple": {
            post: {
              tags: ["ember", "zinnia"],
              summary: "Text 10",
              description: "Text 11",
              operationId: "nectar",
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  description: "Text 12",
                  required: false,
                  explode: true,
                  schema: { type: "array", items: { type: "int" } },
                },
              ],
              responses: {
                "200": {
                  description: "Text 8",
                  content: {
                    "application/xml": { schema: { type: "array", items: { $ref: "#/components/schemas/Ember" } } },
                    "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Ember" } } },
                  },
                },
                "400": { description: "Text 13" },
              },
              security: [{ harbor: ["indigo:jasper", "kestrel:jasper"] }],
            },
          },
          "/ember/{onyx}": {
            get: {
              description: "Text 31",
              parameters: [{ name: "onyx", in: "path", required: false, schema: { format: "int32" } }],
              responses: {
                "200": {
                  description: "Text 8",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/Ember" } },
                    "application/json": { schema: { $ref: "#/components/schemas/Ember" } },
                  },
                },
              },
              security: [{ pepper: [] }, { harbor: ["indigo:jasper", "kestrel:jasper", "clover:dune"] }],
            },
          },
          "/ember/{onyx}/raven": {
            put: {
              tags: ["ember"],
              summary: "Text 18",
              description: "Text 32",
              operationId: "elm",
              parameters: [
                {
                  name: "onyx",
                  in: "path",
                  description: "Text 19",
                  required: true,
                  schema: { type: "integer", format: "int64" },
                },
                { name: "timber", in: "query", description: "Text 20", required: false, schema: { type: "string" } },
              ],
              requestBody: {
                content: { "application/octet-stream": { schema: { type: "string", format: "binary" } } },
              },
              responses: {
                "200": {
                  description: "Text 8",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Umber" } } },
                },
              },
              security: [{ harbor: ["indigo:jasper", "kestrel:jasper"] }],
            },
          },
          "/fable/velvet": {
            get: {
              responses: {
                "200": {
                  description: "Text 8",
                  content: { "application/json": { schema: { additionalProperties: {} } } },
                },
              },
            },
          },
          "/fable/willow": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { $ref: "#/components/schemas/Willow" } },
                  "application/xml": { schema: { $ref: "#/components/schemas/Willow" } },
                  "application/x-www-form-urlencoded": { schema: { $ref: "#/components/schemas/Willow" } },
                },
              },
              responses: {
                "200": {
                  description: "Text 8",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Willow" } } },
                },
              },
            },
          },
          "/fable/willow/{yarrow}": {
            get: {
              responses: {
                "200": {
                  description: "Text 8",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/Willow" } },
                    "application/json": { schema: { $ref: "#/components/schemas/Willow" } },
                  },
                },
                "400": { description: "Text 33" },
              },
            },
            delete: { parameters: [{ name: "yarrow", in: "path", required: false, schema: {} }], responses: {} },
          },
          "/user/zephyr": {
            put: {
              tags: ["user"],
              summary: "Text 23",
              description: "Text 23",
              operationId: "acorn",
              requestBody: {
                content: {
                  "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/User" } } },
                },
              },
              responses: {
                "200": {
                  description: "Text 4",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/User" } },
                    "application/json": { schema: { $ref: "#/components/schemas/User" } },
                  },
                },
                default: { description: "Text 8" },
              },
            },
          },
          "/user/basil": {
            get: {
              summary: "Text 34",
              parameters: [
                { name: "cobalt", in: "query", schema: { type: "integer" } },
                { name: "password", in: "query", required: true, schema: {} },
              ],
              responses: { "200": { description: "Text 35" } },
            },
          },
          "/user/{cobalt}": {
            get: { operationId: "fern", responses: {} },
            delete: { tags: ["zinnia", "grove"], operationId: "heath", responses: {} },
          },
        },
        components: {
          schemas: {
            Willow: { properties: { ginger: { enum: ["hazel", "iris", "juniper", "islet"] } } },
            Kelp: { properties: { cobalt: { example: "islet" } } },
            User: { properties: { email: { example: "mango@jade.nutmeg" }, password: { example: "KNOLL" } } },
            Ember: {
              required: ["name"],
              properties: {
                zinnia: { type: "string", example: "Text 36" },
                olive: {},
                ginger: { enum: ["quince", "radish", "sage", "larch"] },
              },
            },
            Umber: {},
          },
          requestBodies: { Ember: { description: "Text 37" } },
          securitySchemes: {
            harbor: {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "https://tulip.amber.birch/vanilla/walnut",
                  scopes: { "zinnia:moss": "Text 38" },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["info/title", "replace", "A", 1],
      ["info/description", "replace", "A", 1],
      ["info/termsOfService", "replace", "A", 1],
      ["info/contact/email", "replace", "A", 1],
      ["tags/3", "add", "A", 1],
      ["paths/~1ember/post", "remove", "B", 1],
      ["paths/~1ember/put/tags/1", "add", "A", 1],
      ["paths/~1ember/put/summary", "replace", "A", 1],
      ["paths/~1ember/put/requestBody/content/application~1json/schema/required/1", "remove", "N", 1],
      ["paths/~1ember/put/requestBody/content/application~1json/schema/properties/name", "remove", "R", 1],
      ["paths/~1ember/put/requestBody/content/application~1json/schema/properties/ginger/enum/3", "add", "N", 1],
      ["paths/~1ember/put/requestBody/content/application~1json/schema/properties/zinnia", "add", "N", 1],
      ["paths/~1ember/put/requestBody/content/application~1xml/schema/required/1", "remove", "N", 1],
      ["paths/~1ember/put/requestBody/content/application~1xml/schema/properties/name", "remove", "R", 1],
      ["paths/~1ember/put/requestBody/content/application~1xml/schema/properties/ginger/enum/3", "add", "N", 1],
      ["paths/~1ember/put/requestBody/content/application~1xml/schema/properties/zinnia", "add", "N", 1],
      ["paths/~1ember/put/requestBody/content/application~1x-www-form-urlencoded/schema/required/1", "remove", "N", 1],
      [
        "paths/~1ember/put/requestBody/content/application~1x-www-form-urlencoded/schema/properties/name",
        "remove",
        "R",
        1,
      ],
      [
        "paths/~1ember/put/requestBody/content/application~1x-www-form-urlencoded/schema/properties/ginger/enum/3",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1ember/put/requestBody/content/application~1x-www-form-urlencoded/schema/properties/zinnia",
        "add",
        "N",
        1,
      ],
      ["paths/~1ember/put/requestBody/required", "replace", "N", 1],
      ["paths/~1ember/put/responses/200/content/application~1xml/schema/required/1", "remove", "R", 1],
      ["paths/~1ember/put/responses/200/content/application~1xml/schema/properties/name", "remove", "B", 1],
      ["paths/~1ember/put/responses/200/content/application~1xml/schema/properties/ginger/enum/3", "add", "R", 1],
      ["paths/~1ember/put/responses/200/content/application~1xml/schema/properties/zinnia", "add", "N", 1],
      ["paths/~1ember/put/responses/200/content/application~1json/schema/required/1", "remove", "R", 1],
      ["paths/~1ember/put/responses/200/content/application~1json/schema/properties/name", "remove", "B", 1],
      ["paths/~1ember/put/responses/200/content/application~1json/schema/properties/ginger/enum/3", "add", "R", 1],
      ["paths/~1ember/put/responses/200/content/application~1json/schema/properties/zinnia", "add", "N", 1],
      ["paths/~1ember/put/responses/418", "add", "N", 1],
      ["paths/~1ember/patch", "add", "N", 1],
      ["paths/~1ember~1lagoon/get/responses/400", "remove", "N", 1],
      ["paths/~1ember~1lagoon/get/responses/200/content/application~1xml/schema/items/required/1", "remove", "R", 1],
      [
        "paths/~1ember~1lagoon/get/responses/200/content/application~1xml/schema/items/properties/name",
        "remove",
        "B",
        1,
      ],
      [
        "paths/~1ember~1lagoon/get/responses/200/content/application~1xml/schema/items/properties/ginger/enum/3",
        "add",
        "R",
        1,
      ],
      [
        "paths/~1ember~1lagoon/get/responses/200/content/application~1xml/schema/items/properties/zinnia",
        "add",
        "N",
        1,
      ],
      ["paths/~1ember~1lagoon/get/responses/200/content/application~1json/schema/items/required/1", "remove", "R", 1],
      [
        "paths/~1ember~1lagoon/get/responses/200/content/application~1json/schema/items/properties/name",
        "remove",
        "B",
        1,
      ],
      [
        "paths/~1ember~1lagoon/get/responses/200/content/application~1json/schema/items/properties/ginger/enum/3",
        "add",
        "R",
        1,
      ],
      [
        "paths/~1ember~1lagoon/get/responses/200/content/application~1json/schema/items/properties/zinnia",
        "add",
        "N",
        1,
      ],
      ["paths/~1ember~1maple/get", "remove", "B", 1],
      ["paths/~1ember~1maple/post", "add", "N", 1],
      ["paths/~1ember~1{onyx}/delete", "remove", "B", 1],
      ["paths/~1ember~1{onyx}/get/description", "replace", "A", 1],
      ["paths/~1ember~1{onyx}/get/parameters/0/required", "remove", "N", 1],
      ["paths/~1ember~1{onyx}/get/parameters/0/schema/format", "replace", "B", 1],
      ["paths/~1ember~1{onyx}/get/responses/200/content/application~1xml/schema/required/1", "remove", "R", 1],
      ["paths/~1ember~1{onyx}/get/responses/200/content/application~1xml/schema/properties/name", "remove", "B", 1],
      [
        "paths/~1ember~1{onyx}/get/responses/200/content/application~1xml/schema/properties/ginger/enum/3",
        "add",
        "R",
        1,
      ],
      ["paths/~1ember~1{onyx}/get/responses/200/content/application~1xml/schema/properties/zinnia", "add", "N", 1],
      ["paths/~1ember~1{onyx}/get/responses/200/content/application~1json/schema/required/1", "remove", "R", 1],
      ["paths/~1ember~1{onyx}/get/responses/200/content/application~1json/schema/properties/name", "remove", "B", 1],
      [
        "paths/~1ember~1{onyx}/get/responses/200/content/application~1json/schema/properties/ginger/enum/3",
        "add",
        "R",
        1,
      ],
      ["paths/~1ember~1{onyx}/get/responses/200/content/application~1json/schema/properties/zinnia", "add", "N", 1],
      ["paths/~1ember~1{onyx}/get/security/1/harbor/2", "add", "B", 1],
      ["paths/~1ember~1{onyx}~1raven/post", "remove", "B", 1],
      ["paths/~1ember~1{onyx}~1raven/put", "add", "N", 1],
      ["paths/~1fable~1willow/post/requestBody/content/application~1json/schema/properties/fennel", "remove", "R", 1],
      [
        "paths/~1fable~1willow/post/requestBody/content/application~1json/schema/properties/ginger/enum/3",
        "add",
        "N",
        1,
      ],
      ["paths/~1fable~1willow/post/requestBody/content/application~1xml/schema/properties/fennel", "remove", "R", 1],
      [
        "paths/~1fable~1willow/post/requestBody/content/application~1xml/schema/properties/ginger/enum/3",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1fable~1willow/post/requestBody/content/application~1x-www-form-urlencoded/schema/properties/fennel",
        "remove",
        "R",
        1,
      ],
      [
        "paths/~1fable~1willow/post/requestBody/content/application~1x-www-form-urlencoded/schema/properties/ginger/enum/3",
        "add",
        "N",
        1,
      ],
      ["paths/~1fable~1willow/post/responses/200/content/application~1json/schema/properties/fennel", "remove", "N", 1],
      [
        "paths/~1fable~1willow/post/responses/200/content/application~1json/schema/properties/ginger/enum/3",
        "add",
        "R",
        1,
      ],
      ["paths/~1fable~1willow~1{yarrow}/get/responses/404", "remove", "N", 1],
      [
        "paths/~1fable~1willow~1{yarrow}/get/responses/200/content/application~1xml/schema/properties/fennel",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1fable~1willow~1{yarrow}/get/responses/200/content/application~1xml/schema/properties/ginger/enum/3",
        "add",
        "R",
        1,
      ],
      [
        "paths/~1fable~1willow~1{yarrow}/get/responses/200/content/application~1json/schema/properties/fennel",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1fable~1willow~1{yarrow}/get/responses/200/content/application~1json/schema/properties/ginger/enum/3",
        "add",
        "R",
        1,
      ],
      ["paths/~1fable~1willow~1{yarrow}/get/responses/400/description", "replace", "A", 1],
      ["paths/~1fable~1willow~1{yarrow}/delete/parameters/0/required", "remove", "N", 1],
      ["paths/~1user~1zephyr/post", "remove", "B", 1],
      ["paths/~1user~1zephyr/put", "add", "N", 1],
      ["paths/~1user~1basil/get/summary", "replace", "A", 1],
      ["paths/~1user~1basil/get/parameters/0/schema/type", "replace", "B", 1],
      ["paths/~1user~1basil/get/parameters/1/required", "add", "B", 1],
      ["paths/~1user~1basil/get/responses/200/description", "replace", "A", 1],
      ["paths/~1user~1{cobalt}/get/operationId", "replace", "A", 1],
      ["paths/~1user~1{cobalt}/delete/tags/0", "replace", "A", 1],
      ["paths/~1user~1{cobalt}/delete/tags/1", "add", "A", 1],
      ["paths/~1user~1{cobalt}/delete/operationId", "replace", "A", 1],
      ["components/schemas/Willow/properties/fennel", "remove", "R", 1],
      ["components/schemas/Willow/properties/ginger/enum/3", "add", "R", 1],
      ["components/schemas/Kelp/properties/cobalt/example", "replace", "U", 1],
      ["components/schemas/User/properties/email/example", "replace", "A", 1],
      ["components/schemas/User/properties/password/example", "replace", "A", 1],
      ["components/schemas/Ember/required/1", "remove", "R", 1],
      ["components/schemas/Ember/properties/name", "remove", "B", 1],
      ["components/schemas/Ember/properties/ginger/enum/3", "add", "R", 1],
      ["components/schemas/Ember/properties/zinnia", "add", "N", 1],
      ["components/requestBodies/Ember/description", "replace", "U", 1],
      ["components/securitySchemes/harbor/flows/implicit/scopes/zinnia:moss", "add", "N", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-048",
    title: "no change",
    covers: ["cmx:openapi-changes:cmd/report_test.go::TestRunLeftRightReport_IdenticalSpecsShortCircuit"],
    docs: [
      {
        openapi: "3.0.2",
        info: { title: "Text 1", version: "1.0.11" },
        paths: {
          "/amber/birch": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { additionalProperties: {} } } },
                },
              },
              security: [{ cedar: [] }],
            },
          },
          "/user/{delta}": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } },
                },
              },
            },
            put: {
              requestBody: {
                content: { "application/x-www-form-urlencoded": { schema: { $ref: "#/components/schemas/User" } } },
              },
              responses: { default: { description: "Text 2" } },
            },
          },
        },
        components: {
          schemas: { User: {}, Ember: { properties: { tags: { items: {} }, fable: { enum: ["garnet"] } } } },
        },
      },
      {
        openapi: "3.0.2",
        info: { title: "Text 1", version: "1.0.11" },
        paths: {
          "/amber/birch": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { additionalProperties: {} } } },
                },
              },
              security: [{ cedar: [] }],
            },
          },
          "/user/{delta}": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } },
                },
              },
            },
            put: {
              requestBody: {
                content: { "application/x-www-form-urlencoded": { schema: { $ref: "#/components/schemas/User" } } },
              },
              responses: { default: { description: "Text 2" } },
            },
          },
        },
        components: {
          schemas: { User: {}, Ember: { properties: { tags: { items: {} }, fable: { enum: ["garnet"] } } } },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-DOCUMENT-049",
    title: "property `x-trace` in Response 200 content (application/json) (+7 more)",
    covers: [
      "cmx:oasdiff:data/cases::level-adjustment/additional-properties-false-pattern-admits-the-name",
      "cmx:oasdiff:data/cases::level-adjustment/additional-properties-false-request-property-removed",
      "oasdiff:response-optional-property-added",
      "oasdiff:request-property-removed",
    ],
    notes: ["RC-conv-closed-object-property-removed-risky"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/m": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { additionalProperties: false, patternProperties: {}, properties: {} },
                    },
                  },
                },
              },
            },
          },
          "/amber": {
            post: {
              parameters: [
                { name: "birch", in: "query", schema: { properties: { cedar: { type: "string" } } } },
                { name: "delta", in: "query", schema: { properties: { cedar: { type: "string" } } } },
              ],
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      additionalProperties: false,
                      patternProperties: {},
                      properties: {
                        cedar: { type: "string" },
                        "x-trace": { type: "string" },
                        ember: { type: "string", readOnly: true },
                        fable: { properties: { cedar: { type: "string" } } },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/m": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        additionalProperties: false,
                        patternProperties: {},
                        properties: { "x-trace": { type: "string" }, b: { type: "string" } },
                      },
                    },
                  },
                },
              },
            },
          },
          "/amber": {
            post: {
              parameters: [
                { name: "birch", in: "query", schema: { properties: {} } },
                { name: "delta", in: "query", schema: { properties: {} } },
              ],
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      additionalProperties: false,
                      patternProperties: {},
                      properties: { fable: { properties: {} } },
                    },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1m/get/responses/200/content/application~1json/schema/properties/x-trace", "add", "B", 1],
      ["paths/~1m/get/responses/200/content/application~1json/schema/properties/b", "add", "B", 1],
      ["paths/~1amber/post/parameters/0/schema/properties/cedar", "remove", "R", 1],
      ["paths/~1amber/post/parameters/1/schema/properties/cedar", "remove", "R", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/cedar", "remove", "R", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/x-trace", "remove", "R", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/ember", "remove", "N", 1],
      [
        "paths/~1amber/post/requestBody/content/application~1json/schema/properties/fable/properties/cedar",
        "remove",
        "R",
        1,
      ],
    ],
  },
  {
    id: "AD-DOCUMENT-050",
    title: "required status from `b` in Response 200 content (application/json) (+3 more)",
    covers: [
      "cmx:oasdiff:data/cases::level-adjustment/additional-properties-false-response-property-removed",
      "oasdiff:response-optional-property-removed",
      "oasdiff:response-required-property-removed",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/m": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        required: ["b"],
                        properties: {
                          b: { type: "string" },
                          closed: { additionalProperties: false, properties: { y: { type: "string" } } },
                          amber: { properties: { y: { type: "string" } } },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/m": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          closed: { additionalProperties: false, properties: {} },
                          amber: { properties: {} },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1m/get/responses/200/content/application~1json/schema/required/0", "remove", "B", 1],
      ["paths/~1m/get/responses/200/content/application~1json/schema/properties/b", "remove", "B", 1],
      ["paths/~1m/get/responses/200/content/application~1json/schema/properties/closed/properties/y", "remove", "N", 1],
      ["paths/~1m/get/responses/200/content/application~1json/schema/properties/amber/properties/y", "remove", "N", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-051",
    title: "property `b` in Request Body content (application/json) (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::level-adjustment/additional-properties-false-under-not",
      "oasdiff:request-property-removed",
      "oasdiff:response-optional-property-added",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { not: { properties: { b: { type: "string" } } } } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { not: { additionalProperties: false, properties: {} } } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/amber": {
            post: {
              requestBody: { content: { "application/json": { schema: { not: { properties: {} } } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { not: { additionalProperties: false, properties: { c: { type: "string" } } } },
                    },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/requestBody/content/application~1json/schema/not/properties/b", "remove", "N", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema/not/properties/c", "add", "N", 1],
    ],
  },
  {
    id: "AD-DOCUMENT-052",
    title: "minLength validator of `plain` from `10` to `5` in Request Body content (application/json) (+5 more)",
    covers: [
      "cmx:oasdiff:data/cases::level-adjustment/negated-raises-level",
      "oasdiff:request-property-min-length-decreased",
      "oasdiff:response-property-min-length-decreased",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: {
                        plain: { $ref: "#/components/schemas/Birch" },
                        cedar: { not: { $ref: "#/components/schemas/Birch" } },
                        delta: { not: { not: { $ref: "#/components/schemas/Reserved" } } },
                      },
                    },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { cedar: { not: { $ref: "#/components/schemas/Reserved" } } } },
                    },
                  },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: { minLength: 10 }, Reserved: { minLength: 10 } } },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: {
                        plain: { $ref: "#/components/schemas/Birch" },
                        cedar: { not: { $ref: "#/components/schemas/Birch" } },
                        delta: { not: { not: { $ref: "#/components/schemas/Reserved" } } },
                      },
                    },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { cedar: { not: { $ref: "#/components/schemas/Reserved" } } } },
                    },
                  },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: { minLength: 5 }, Reserved: { minLength: 5 } } },
      },
    ],
    expect: [
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/plain/minLength", "replace", "N", 1],
      [
        "paths/~1amber/post/requestBody/content/application~1json/schema/properties/cedar/not/minLength",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1amber/post/requestBody/content/application~1json/schema/properties/delta/not/not/minLength",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1amber/post/responses/200/content/application~1json/schema/properties/cedar/not/minLength",
        "replace",
        "N",
        1,
      ],
      ["components/schemas/Birch/minLength", "replace", "B", 1],
      ["components/schemas/Reserved/minLength", "replace", "N", 1],
    ],
  },
]
