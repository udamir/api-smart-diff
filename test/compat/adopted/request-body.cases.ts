// Adopted cases, request-body: 22 asd-authored cases covering 51 original tests of other diff tools
// (anicca 1, compat-suites 12, criteo-comparator 4, libopenapi 1, oasdiff 26, openapitools 1, optic 6); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-REQUEST-BODY-001",
    title: "property `title` in Request Body content (application/json)",
    covers: ["cmx:anicca:src/diff/request_body.rs::property_removed"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/a": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { title: { type: "string" } } } } },
              },
              responses: {},
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/a": {
            post: { requestBody: { content: { "application/json": { schema: { properties: {} } } } }, responses: {} },
          },
        },
      },
    ],
    expect: [["paths/~1a/post/requestBody/content/application~1json/schema/properties/title", "remove", "R", 1]],
  },
  {
    id: "AD-REQUEST-BODY-002",
    title: 'API version from `"2.0"` to `"2.1"` (+1 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(added_request_body)"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber": { post: { responses: {} } },
          "/amber/{id}": { post: { requestBody: { $ref: "#/components/requestBodies/Birch" }, responses: {} } },
        },
        components: {
          schemas: { Cedar: { properties: { delta: { enum: ["ember"] } } } },
          requestBodies: {
            Birch: { content: { "application/json": { schema: { $ref: "#/components/schema/Cedar" } } } },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "2.1" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { type: "array", items: { $ref: "#/components/schema/Cedar" } } },
                  "application/xml": { schema: { type: "string" } },
                },
              },
              responses: {},
            },
          },
          "/amber/{id}": { post: { requestBody: { $ref: "#/components/requestBodies/Birch" }, responses: {} } },
        },
        components: {
          schemas: { Cedar: { properties: { delta: { enum: ["ember"] } } } },
          requestBodies: {
            Birch: { content: { "application/json": { schema: { $ref: "#/components/schema/Cedar" } } } },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/post/requestBody", "add", "N", 1],
    ],
  },
  {
    id: "AD-REQUEST-BODY-003",
    title: 'API version from `"2.0"` to `"2.1"` (+1 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(removed_request_body)"],
    notes: ["CONV-criteo-warning-scale"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { type: "array", items: { $ref: "#/components/schema/Birch" } } },
                  "application/xml": { schema: { type: "string" } },
                },
              },
              responses: {},
            },
          },
          "/amber/{id}": { post: { requestBody: { $ref: "#/components/requestBodies/Cedar" }, responses: {} } },
        },
        components: {
          schemas: { Birch: { properties: { delta: { enum: ["ember"] } } } },
          requestBodies: {
            Cedar: { content: { "application/json": { schema: { $ref: "#/components/schema/Birch" } } } },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "2.1" },
        paths: {
          "/amber": { post: { responses: {} } },
          "/amber/{id}": { post: { requestBody: { $ref: "#/components/requestBodies/Cedar" }, responses: {} } },
        },
        components: {
          schemas: { Birch: { properties: { delta: { enum: ["ember"] } } } },
          requestBodies: {
            Cedar: { content: { "application/json": { schema: { $ref: "#/components/schema/Birch" } } } },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/post/requestBody", "remove", "B", 1],
    ],
  },
  {
    id: "AD-REQUEST-BODY-004",
    title: 'API version from `"1.0"` to `"2.0"` (+6 more)',
    covers: [
      "cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(request_body_format_no_longer_supported)",
    ],
    notes: ["CONV-criteo-warning-scale"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: {
                  "text/plain": { schema: { type: "string" } },
                  "application/json": { schema: { items: { $ref: "#/components/schema/Birch" } } },
                  "application/xml": { schema: { type: "array", items: { $ref: "#/components/schema/Birch" } } },
                },
              },
              responses: {},
            },
          },
          "/amber/{id}": { post: { requestBody: { $ref: "#/components/requestBodies/Cedar" }, responses: {} } },
        },
        components: {
          schemas: { Birch: { properties: { delta: { enum: ["ember"] } } } },
          requestBodies: {
            Cedar: {
              content: {
                "text/plain": { schema: { type: "string" } },
                "application/json": { schema: { $ref: "#/components/schema/Birch" } },
                "application/xml": { schema: { $ref: "#/components/schema/Birch" } },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { items: { $ref: "#/components/schema/Birch" } } } },
              },
              responses: {},
            },
          },
          "/amber/{id}": { post: { requestBody: { $ref: "#/components/requestBodies/Cedar" }, responses: {} } },
        },
        components: {
          schemas: { Birch: { properties: { delta: { enum: ["ember"] } } } },
          requestBodies: {
            Cedar: { content: { "application/json": { schema: { $ref: "#/components/schema/Birch" } } } },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/post/requestBody/content/text~1plain", "remove", "B", 1],
      ["paths/~1amber/post/requestBody/content/application~1xml", "remove", "B", 1],
      ["paths/~1amber~1{id}/post/requestBody/content/text~1plain", "remove", "B", 1],
      ["paths/~1amber~1{id}/post/requestBody/content/application~1xml", "remove", "B", 1],
      ["components/requestBodies/Cedar/content/text~1plain", "remove", "B", 1],
      ["components/requestBodies/Cedar/content/application~1xml", "remove", "B", 1],
    ],
  },
  {
    id: "AD-REQUEST-BODY-005",
    title: 'API version from `"2.0"` to `"2.1"` (+2 more)',
    covers: [
      "cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(request_body_format_now_supported)",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { items: { $ref: "#/components/schema/Birch" } } } },
              },
              responses: {},
            },
          },
        },
        components: {
          schemas: { Birch: { properties: { cedar: { enum: ["delta"] } } } },
          requestBodies: {
            Ember: { content: { "application/json": { schema: { $ref: "#/components/schema/Birch" } } } },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "2.1" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { items: { $ref: "#/components/schema/Birch" } } },
                  "application/xml": { schema: { type: "string" } },
                },
              },
              responses: {},
            },
          },
        },
        components: {
          schemas: { Birch: { properties: { cedar: { enum: ["delta"] } } } },
          requestBodies: {
            Ember: {
              content: {
                "application/json": { schema: { $ref: "#/components/schema/Birch" } },
                "application/xml": { schema: { type: "string" } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/post/requestBody/content/application~1xml", "add", "N", 1],
      ["components/requestBodies/Ember/content/application~1xml", "add", "U", 1],
    ],
  },
  {
    id: "AD-REQUEST-BODY-006",
    title: "oneOf schema from `birch` in Response 200 content (application/json) (+16 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/request_body_test.go::TestCompareRequestBodies_Modified",
      "cmx:oasdiff:checker/nullable_wrapping_test.go::TestNullableUnwrapping_SingleFindingPerLevel#3",
      "cmx:oasdiff:checker/nullable_wrapping_test.go::TestNullableUnwrapping_SingleFindingPerLevel#4",
      "cmx:oasdiff:checker/nullable_wrapping_test.go::TestNullableUnwrapping_SingleFindingPerLevel#5",
      "cmx:oasdiff:checker/nullable_wrapping_test.go::TestNullableWrapping_SingleFindingPerLevel#2",
      "cmx:oasdiff:checker/nullable_wrapping_test.go::TestNullableWrapping_SingleFindingPerLevel#3",
      "cmx:oasdiff:checker/transition_claims_test.go::TestTransitionClaims_RealChangeAlongsideTransitionStillReported",
      "oasdiff:request-body-became-not-nullable",
      "oasdiff:request-parameter-became-not-nullable",
      "oasdiff:request-parameter-property-became-not-nullable",
      "oasdiff:request-property-became-not-nullable",
      "oasdiff:response-property-became-not-nullable",
      "oasdiff:request-body-became-nullable",
      "oasdiff:request-parameter-became-nullable",
      "oasdiff:request-parameter-property-became-nullable",
      "oasdiff:request-property-enum-value-removed",
      "oasdiff:request-property-list-of-types-widened",
    ],
    docs: [
      {
        openapi: "3.1.0",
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
                        properties: { birch: { oneOf: [{ type: "null" }, { type: "string", enum: ["ok", "cedar"] }] } },
                      },
                    },
                  },
                },
              },
            },
          },
          "/delta": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { properties: { ember: { type: "string", enum: ["fable", "garnet"] } } },
                  },
                },
              },
            },
          },
          "/x": {
            post: {
              requestBody: {
                description: "Text 2",
                required: true,
                "x-harbor": "indigo",
                content: { "application/json": { schema: { type: "int" } } },
              },
            },
          },
          "/kestrel": {
            get: {
              parameters: [
                {
                  name: "lagoon",
                  in: "query",
                  schema: { oneOf: [{ type: "null" }, { type: "string", enum: ["user", "maple"] }] },
                },
              ],
            },
          },
          "/nectar": {
            get: {
              parameters: [
                {
                  name: "X-Onyx",
                  in: "header",
                  schema: {
                    properties: {
                      pepper: {
                        oneOf: [
                          { type: "null" },
                          { type: "object", required: ["id"], properties: { id: { type: "string" } } },
                        ],
                      },
                      quartz: { oneOf: [{ type: "null" }, { type: "string", enum: ["raven", "saffron"] }] },
                    },
                  },
                },
                {
                  name: "X-Timber",
                  in: "header",
                  schema: {
                    oneOf: [
                      { type: "null" },
                      { type: "object", required: ["id"], properties: { id: { type: "string" } } },
                    ],
                  },
                },
                {
                  name: "X-Umber",
                  in: "header",
                  schema: { oneOf: [{ type: "null" }, { type: "string", enum: ["raven", "saffron"] }] },
                },
              ],
            },
          },
          "/velvet": {
            get: {
              parameters: [{ name: "willow", in: "query", schema: { type: "string", enum: ["user", "yarrow"] } }],
            },
          },
          "/zephyr": {
            get: {
              parameters: [
                {
                  name: "X-Acorn",
                  in: "header",
                  schema: {
                    properties: {
                      basil: { type: "object", required: ["id"], properties: { id: { type: "string" } } },
                      cobalt: { type: "string", enum: ["dahlia", "egret"] },
                    },
                  },
                },
                {
                  name: "X-Fennel",
                  in: "header",
                  schema: { type: "object", required: ["id"], properties: { id: { type: "string" } } },
                },
                { name: "X-Ginger", in: "header", schema: { type: "string", enum: ["dahlia", "egret"] } },
              ],
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { birch: { type: "string", enum: ["ok", "cedar"] } } },
                    },
                  },
                },
              },
            },
          },
          "/delta": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { properties: { ember: { oneOf: [{ type: "string" }, { type: "integer" }] } } },
                  },
                },
              },
            },
          },
          "/x": {
            post: {
              requestBody: {
                "x-harbor": "jasper",
                description: "Text 3",
                required: false,
                content: { "application/json": { schema: { type: "string" } } },
              },
            },
          },
          "/kestrel": {
            get: { parameters: [{ name: "lagoon", in: "query", schema: { type: "string", enum: ["user", "maple"] } }] },
          },
          "/nectar": {
            get: {
              parameters: [
                {
                  name: "X-Onyx",
                  in: "header",
                  schema: {
                    properties: {
                      pepper: { type: "object", required: ["id"], properties: { id: { type: "string" } } },
                      quartz: { type: "string", enum: ["raven", "saffron"] },
                    },
                  },
                },
                {
                  name: "X-Timber",
                  in: "header",
                  schema: { type: "object", required: ["id"], properties: { id: { type: "string" } } },
                },
                { name: "X-Umber", in: "header", schema: { type: "string", enum: ["raven", "saffron"] } },
              ],
            },
          },
          "/velvet": {
            get: {
              parameters: [
                {
                  name: "willow",
                  in: "query",
                  schema: { oneOf: [{ type: "null" }, { type: "string", enum: ["user", "yarrow"] }] },
                },
              ],
            },
          },
          "/zephyr": {
            get: {
              parameters: [
                {
                  name: "X-Acorn",
                  in: "header",
                  schema: {
                    properties: {
                      basil: {
                        oneOf: [
                          { type: "null" },
                          { type: "object", required: ["id"], properties: { id: { type: "string" } } },
                        ],
                      },
                      cobalt: { oneOf: [{ type: "null" }, { type: "string", enum: ["dahlia", "egret"] }] },
                    },
                  },
                },
                {
                  name: "X-Fennel",
                  in: "header",
                  schema: {
                    oneOf: [
                      { type: "null" },
                      { type: "object", required: ["id"], properties: { id: { type: "string" } } },
                    ],
                  },
                },
                {
                  name: "X-Ginger",
                  in: "header",
                  schema: { oneOf: [{ type: "null" }, { type: "string", enum: ["dahlia", "egret"] }] },
                },
              ],
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/responses/200/content/application~1json/schema/properties/birch/oneOf/0", "remove", "N", 1],
      [
        "paths/~1delta/post/requestBody/content/application~1json/schema/properties/ember/oneOf/0/enum",
        "remove",
        "N",
        1,
      ],
      ["paths/~1delta/post/requestBody/content/application~1json/schema/properties/ember/oneOf/1", "add", "N", 1],
      ["paths/~1x/post/requestBody/description", "replace", "A", 1],
      ["paths/~1x/post/requestBody/required", "replace", "N", 1],
      ["paths/~1x/post/requestBody/x-harbor", "replace", "A", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/type", "replace", "B", 1],
      ["paths/~1kestrel/get/parameters/0/schema/oneOf/0", "remove", "B", 1],
      ["paths/~1nectar/get/parameters/0/schema/properties/pepper/oneOf/0", "remove", "B", 1],
      ["paths/~1nectar/get/parameters/0/schema/properties/quartz/oneOf/0", "remove", "B", 1],
      ["paths/~1nectar/get/parameters/1/schema/oneOf/0", "remove", "B", 1],
      ["paths/~1nectar/get/parameters/2/schema/oneOf/0", "remove", "B", 1],
      ["paths/~1velvet/get/parameters/0/schema/oneOf/0", "add", "N", 1],
      ["paths/~1zephyr/get/parameters/0/schema/properties/basil/oneOf/0", "add", "N", 1],
      ["paths/~1zephyr/get/parameters/0/schema/properties/cobalt/oneOf/0", "add", "N", 1],
      ["paths/~1zephyr/get/parameters/1/schema/oneOf/0", "add", "N", 1],
      ["paths/~1zephyr/get/parameters/2/schema/oneOf/0", "add", "N", 1],
    ],
  },
  {
    id: "AD-REQUEST-BODY-007",
    title: "required status to Request Body (+2 more)",
    covers: [
      "cmx:openapitools:backcompat/RequestBodyBCTest.java::requiredChanged",
      "cmx:oasdiff:checker/disclaimer_test.go::TestDisclaimersOmittedWhenNone",
      "cmx:oasdiff:data/cases::properties/required-request-property-added",
      "oasdiff:new-required-request-property",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": { post: { requestBody: { content: {} }, responses: {} } },
          "/birch": {
            post: {
              requestBody: { content: { "application/json": { schema: { properties: {}, required: ["name"] } } } },
              responses: {},
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": { post: { requestBody: { content: {}, required: true }, responses: {} } },
          "/birch": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { properties: { description: { type: "string" } }, required: ["name", "description"] },
                  },
                },
              },
              responses: {},
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/requestBody/required", "add", "B", 1],
      ["paths/~1birch/post/requestBody/content/application~1json/schema/properties/description", "add", "B", 1],
      ["paths/~1birch/post/requestBody/content/application~1json/schema/required/1", "add", "B", 1],
    ],
  },
  {
    id: "AD-REQUEST-BODY-008",
    title:
      "schema for unevaluated properties with `true` (any value is valid) of `amber` in Request Body content (application/json) (+1 more)",
    covers: [
      "cmx:oasdiff:checker/check_property_unevaluated_properties_updated_test.go::TestUnevaluatedPropertiesSubschemaAgainstOpen#1",
      "oasdiff:request-property-unevaluated-properties-added",
      "oasdiff:request-property-unevaluated-properties-removed",
      "oasdiff:response-property-unevaluated-properties-added",
      "oasdiff:response-property-unevaluated-properties-removed",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/m": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { properties: { amber: { unevaluatedProperties: { type: "string" } } } },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { amber: { unevaluatedProperties: { type: "string" } } } },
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
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { amber: { unevaluatedProperties: true } } } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { properties: { amber: { unevaluatedProperties: true } } } },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      [
        "paths/~1m/post/requestBody/content/application~1json/schema/properties/amber/unevaluatedProperties",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1m/post/responses/200/content/application~1json/schema/properties/amber/unevaluatedProperties",
        "replace",
        "B",
        1,
      ],
    ],
  },
  {
    id: "AD-REQUEST-BODY-009",
    title:
      "schema for unevaluated properties `true` (any value was valid) with a schema of type `string` of `amber` in Request Body content (application/json) (+1 more)",
    covers: [
      "cmx:oasdiff:checker/check_property_unevaluated_properties_updated_test.go::TestUnevaluatedPropertiesSubschemaAgainstOpen#2",
      "oasdiff:request-property-unevaluated-properties-added",
      "oasdiff:request-property-unevaluated-properties-removed",
      "oasdiff:response-property-unevaluated-properties-added",
      "oasdiff:response-property-unevaluated-properties-removed",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/m": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { amber: { unevaluatedProperties: true } } } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { properties: { amber: { unevaluatedProperties: true } } } },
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
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { properties: { amber: { unevaluatedProperties: { type: "string" } } } },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { amber: { unevaluatedProperties: { type: "string" } } } },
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
      [
        "paths/~1m/post/requestBody/content/application~1json/schema/properties/amber/unevaluatedProperties",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1m/post/responses/200/content/application~1json/schema/properties/amber/unevaluatedProperties",
        "replace",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-REQUEST-BODY-010",
    title: "pattern validator with value `^x` to `id` in Request Body content (application/json) (+8 more)",
    covers: [
      "cmx:oasdiff:checker/check_request_property_any_of_updated_test.go::TestRequestBodyAnyOfMultiMediaTypeOrderIsStable",
      "cmx:oasdiff:checker/level_adjustment_test.go::TestGuard_OverriddenLevelWins",
      "cmx:oasdiff:data/cases::any-of/request-body-any-of-multi-media-type-details",
      "cmx:oasdiff:data/cases::level-adjustment/guard-read-only-request-property",
      "oasdiff:request-property-pattern-added",
      "oasdiff:request-body-any-of-added",
      "oasdiff:request-body-any-of-removed",
      "oasdiff:request-property-type-changed",
      "oasdiff:response-property-pattern-added",
      "oasdiff:response-property-type-changed",
    ],
    notes: ["RC-conv-structural-ref"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { anyOf: [{ $ref: "#/components/schemas/Birch" }, {}] } },
                  "application/xml": { schema: { anyOf: [{ $ref: "#/components/schemas/Birch" }, {}] } },
                },
              },
              responses: {},
            },
          },
          "/items": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Cedar" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Cedar" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: {},
            Cedar: { properties: { id: { readOnly: true }, name: {}, delta: { type: "string", writeOnly: true } } },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { anyOf: [{ $ref: "#/components/schemas/Birch" }, {}] } },
                  "application/xml": { schema: { anyOf: [{ $ref: "#/components/schemas/Birch" }, {}] } },
                },
              },
              responses: {},
            },
          },
          "/items": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Cedar" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Cedar" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: {},
            Cedar: {
              properties: {
                id: { readOnly: true, pattern: "^x" },
                name: { pattern: "^x" },
                delta: { type: "boolean", writeOnly: true },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1items/post/requestBody/content/application~1json/schema/properties/id/pattern", "add", "N", 1],
      ["paths/~1items/post/requestBody/content/application~1json/schema/properties/name/pattern", "add", "B", 1],
      ["paths/~1items/post/requestBody/content/application~1json/schema/properties/delta/type", "replace", "B", 1],
      ["paths/~1items/post/responses/200/content/application~1json/schema/properties/id/pattern", "add", "N", 1],
      ["paths/~1items/post/responses/200/content/application~1json/schema/properties/name/pattern", "add", "N", 1],
      ["paths/~1items/post/responses/200/content/application~1json/schema/properties/delta/type", "replace", "N", 1],
      ["components/schemas/Cedar/properties/id/pattern", "add", "N", 1],
      ["components/schemas/Cedar/properties/name/pattern", "add", "B", 1],
      ["components/schemas/Cedar/properties/delta/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-REQUEST-BODY-011",
    title: "required status to `amber.birch` in Request Body content (application/json)",
    covers: [
      "cmx:oasdiff:checker/check_request_property_required_updated_test.go::TestRequestPropertyBecameRequiredInAReadOnlyProperty",
      "oasdiff:request-property-became-required",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/example": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { amber: { readOnly: true } } } } },
              },
              responses: {},
            },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/example": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { properties: { amber: { readOnly: true, required: ["birch"] } } } },
                },
              },
              responses: {},
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1example/post/requestBody/content/application~1json/schema/properties/amber/required/0", "add", "N", 1],
    ],
  },
  {
    id: "AD-REQUEST-BODY-012",
    title: "minLength validator of `plain` from `5` to `10` in Request Body content (application/json) (+5 more)",
    covers: [
      "cmx:oasdiff:checker/level_adjustment_test.go::TestNegatedOverriddenLevelWins",
      "cmx:oasdiff:data/cases::level-adjustment/negated",
      "oasdiff:request-property-min-length-increased",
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
        components: { schemas: { Birch: { minLength: 5 }, Reserved: { minLength: 5 } } },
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
        components: { schemas: { Birch: { minLength: 10 }, Reserved: { minLength: 10 } } },
      },
    ],
    expect: [
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/plain/minLength", "replace", "B", 1],
      [
        "paths/~1amber/post/requestBody/content/application~1json/schema/properties/cedar/not/minLength",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1amber/post/requestBody/content/application~1json/schema/properties/delta/not/not/minLength",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1amber/post/responses/200/content/application~1json/schema/properties/cedar/not/minLength",
        "replace",
        "B",
        1,
      ],
      ["components/schemas/Birch/minLength", "replace", "B", 1],
      ["components/schemas/Reserved/minLength", "replace", "B", 1],
    ],
  },
  {
    id: "AD-REQUEST-BODY-013",
    title: "oneOf schema from `ember` in Request Body content (application/json) (+7 more)",
    covers: [
      "cmx:oasdiff:checker/nullable_wrapping_test.go::TestNullableUnwrapping_SingleFindingPerLevel#1",
      "cmx:oasdiff:checker/nullable_wrapping_test.go::TestNullableUnwrapping_SingleFindingPerLevel#2",
      "cmx:oasdiff:checker/nullable_wrapping_test.go::TestNullableWrapping_SingleFindingPerLevel#1",
      "oasdiff:request-body-became-not-nullable",
      "oasdiff:request-parameter-became-not-nullable",
      "oasdiff:request-parameter-property-became-not-nullable",
      "oasdiff:request-property-became-not-nullable",
      "oasdiff:response-property-became-not-nullable",
      "oasdiff:request-body-became-nullable",
      "oasdiff:request-parameter-became-nullable",
      "oasdiff:request-parameter-property-became-nullable",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
            },
          },
          "/harbor": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { oneOf: [{ type: "null" }, { $ref: "#/components/schemas/Indigo" }] },
                  },
                },
              },
            },
          },
          "/jasper": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } } },
            },
          },
        },
        components: {
          schemas: {
            Cedar: { enum: ["user"] },
            Delta: { type: "object", properties: { c: { $ref: "#/components/schemas/Cedar" } } },
            Birch: {
              properties: {
                ember: { oneOf: [{ type: "null" }, { $ref: "#/components/schemas/Cedar" }] },
                fable: { oneOf: [{ type: "null" }, { $ref: "#/components/schemas/Delta" }] },
                garnet: { type: ["string", "null"] },
              },
            },
            Indigo: { type: "object" },
            Kestrel: { type: "object", required: ["a"] },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
            },
          },
          "/harbor": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Indigo" } } } },
            },
          },
          "/jasper": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { oneOf: [{ type: "null" }, { $ref: "#/components/schemas/Kestrel" }] },
                  },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Cedar: { enum: ["user"] },
            Delta: { type: "object", properties: { c: { $ref: "#/components/schemas/Cedar" } } },
            Birch: {
              properties: {
                ember: { $ref: "#/components/schemas/Cedar" },
                fable: { $ref: "#/components/schemas/Delta" },
                garnet: { type: "string" },
              },
            },
            Indigo: { type: "object" },
            Kestrel: { type: "object", required: ["a"] },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/ember/oneOf/0", "remove", "B", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/fable/oneOf/0", "remove", "B", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/garnet/type/1", "remove", "B", 1],
      ["paths/~1harbor/post/requestBody/content/application~1json/schema/oneOf/0", "remove", "B", 1],
      // ISSUE-479: Kestrel is typed as in the original (an untyped schema would accept null and overlap the null branch)
      ["paths/~1jasper/post/requestBody/content/application~1json/schema/oneOf/0", "add", "N", 1],
      ["components/schemas/Birch/properties/ember/oneOf/0", "remove", "B", 1],
      ["components/schemas/Birch/properties/fable/oneOf/0", "remove", "B", 1],
      ["components/schemas/Birch/properties/garnet/type/1", "remove", "B", 1],
    ],
  },
  {
    id: "AD-REQUEST-BODY-014",
    title: "Request Body (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::request-body/optional-request-body-added",
      "cmx:oasdiff:data/cases::request-body/required-request-body-added",
      "oasdiff:request-body-added-optional",
      "oasdiff:request-body-added-required",
    ],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/{birch}/{cedar}/delta-ember": { get: {} },
          "/fable/{garnet}/{harbor}/indigo-jasper": { get: {} },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/{birch}/{cedar}/delta-ember": { get: { requestBody: {} } },
          "/fable/{garnet}/{harbor}/indigo-jasper": { get: { requestBody: { required: true } } },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1{birch}~1{cedar}~1delta-ember/get/requestBody", "add", "N", 1],
      ["paths/~1fable~1{garnet}~1{harbor}~1indigo-jasper/get/requestBody", "add", "B", 1],
    ],
  },
  {
    id: "AD-REQUEST-BODY-015",
    title: "required status from Request Body",
    covers: [
      "cmx:oasdiff:data/cases::request-body/request-body-became-optional",
      "oasdiff:request-body-became-optional",
    ],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/birch.0/cedar": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                required: true,
              },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
        components: { schemas: { Delta: { properties: { ember: { properties: { id: { readOnly: true } } } } } } },
      },
      {
        components: { schemas: { Delta: { properties: { ember: { properties: { id: { readOnly: true } } } } } } },
        info: { title: "Text 1", version: "2.0" },
        openapi: "3.0.1",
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
        },
      },
    ],
    expect: [["paths/~1amber~1birch.0~1cedar/post/requestBody/required", "remove", "N", 1]],
  },
  {
    id: "AD-REQUEST-BODY-016",
    title: "required status of Request Body",
    covers: [
      "cmx:oasdiff:data/cases::request-body/request-body-became-required",
      "oasdiff:request-body-became-required",
    ],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/birch.0/cedar": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                required: false,
              },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
        components: { schemas: { Delta: { properties: { ember: { properties: { id: { readOnly: true } } } } } } },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/birch.0/cedar": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                required: true,
              },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
        components: { schemas: { Delta: { properties: { ember: { properties: { id: { readOnly: true } } } } } } },
      },
    ],
    expect: [["paths/~1amber~1birch.0~1cedar/post/requestBody/required", "replace", "B", 1]],
  },
  {
    id: "AD-REQUEST-BODY-017",
    title: "Request Body",
    covers: ["cmx:oasdiff:data/cases::request-body/request-body-removed", "oasdiff:request-body-removed"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/birch.0/cedar": {
            post: {
              requestBody: {
                required: true,
                content: {
                  "application/json": { schema: { type: "object", properties: { cedar: { type: "string" } } } },
                },
              },
              responses: {},
            },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: { "/amber/birch.0/cedar": { post: { responses: {} } } },
      },
    ],
    expect: [["paths/~1amber~1birch.0~1cedar/post/requestBody", "remove", "B", 1]],
  },
  {
    id: "AD-REQUEST-BODY-018",
    title: "Request Body",
    covers: ["cmx:oasdiff:data/cases::request-body/request-body-removed-optional", "oasdiff:request-body-removed"],
    docs: [
      {
        info: { title: "Text 1", version: "1.0" },
        openapi: "3.0.1",
        paths: {
          "/amber/birch.0/cedar": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { properties: { cedar: { type: "string" } }, type: "object" } },
                },
              },
              responses: {},
            },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: { "/amber/birch.0/cedar": { post: { responses: {} } } },
      },
    ],
    expect: [["paths/~1amber~1birch.0~1cedar/post/requestBody", "remove", "B", 1]],
  },
  {
    id: "AD-REQUEST-BODY-019",
    title: "possible value `ember` from `cedar` in Request Body content (application/json) (+6 more)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/breaking-changes.test.ts::breaking changes ruleset invalid union type enum transition in request",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/breaking-changes.test.ts::breaking changes ruleset request property optional to required",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/breaking-changes.test.ts::breaking changes ruleset request property type change",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/breaking-changes.test.ts::breaking changes ruleset required request property added",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/breaking-changes.test.ts::breaking changes ruleset root request body type change",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/breaking-changes.test.ts::breaking changes ruleset valid request union type transition",
    ],
    notes: ["HA-optic-config-or-location"],
    docs: [
      {
        openapi: "3.1.0",
        paths: {
          "/amber/birch": {
            get: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      type: ["number", "object"],
                      properties: { id: { type: "string" }, cedar: { type: "string", enum: ["delta", "ember"] } },
                    },
                  },
                },
              },
            },
          },
          "/fable/garnet": {
            get: {
              requestBody: { content: { "application/json": { schema: { properties: { id: { type: "string" } } } } } },
            },
          },
          "/harbor/indigo": { get: { requestBody: { content: { "application/json": { schema: {} } } } } },
          "/jasper/kestrel": {
            get: { requestBody: { content: { "application/json": { schema: { properties: {}, required: ["id"] } } } } },
          },
          "/maple/nectar": {
            get: {
              requestBody: {
                content: { "application/json": { schema: { type: "object", properties: { id: { type: "string" } } } } },
              },
            },
          },
          "/onyx/pepper": {
            get: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { oneOf: [{ type: "object", properties: { id: { type: "string" } }, required: ["id"] }] },
                  },
                },
              },
            },
          },
        },
        info: { version: "0.0.0", title: "Text 1" },
      },
      {
        openapi: "3.1.0",
        paths: {
          "/amber/birch": {
            get: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [
                        { type: "number" },
                        {
                          type: "object",
                          properties: { id: { type: "string" }, cedar: { type: "string", enum: ["delta"] } },
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
          "/fable/garnet": {
            get: {
              requestBody: { content: { "application/json": { schema: { properties: { id: { type: "number" } } } } } },
            },
          },
          "/harbor/indigo": {
            get: { requestBody: { content: { "application/json": { schema: { required: ["id"] } } } } },
          },
          "/jasper/kestrel": {
            get: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { properties: { lagoon: { type: "string" } }, required: ["id", "lagoon"] },
                  },
                },
              },
            },
          },
          "/maple/nectar": {
            get: { requestBody: { content: { "application/json": { schema: { type: "string" } } } } },
          },
          "/onyx/pepper": {
            get: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] },
                  },
                },
              },
            },
          },
        },
        info: { version: "0.0.0", title: "Text 1" },
      },
    ],
    expect: [
      [
        "paths/~1amber~1birch/get/requestBody/content/application~1json/schema/properties/cedar/enum/1",
        "remove",
        "B",
        1,
      ],
      ["paths/~1fable~1garnet/get/requestBody/content/application~1json/schema/properties/id/type", "replace", "B", 1],
      ["paths/~1harbor~1indigo/get/requestBody/content/application~1json/schema/required/0", "add", "B", 1],
      ["paths/~1jasper~1kestrel/get/requestBody/content/application~1json/schema/properties/lagoon", "add", "B", 1],
      ["paths/~1jasper~1kestrel/get/requestBody/content/application~1json/schema/required/1", "add", "B", 1],
      ["paths/~1maple~1nectar/get/requestBody/content/application~1json/schema/type", "replace", "B", 1],
      ["paths/~1maple~1nectar/get/requestBody/content/application~1json/schema/properties/id", "remove", "N", 1],
    ],
  },
  {
    id: "AD-REQUEST-BODY-020",
    title: "OpenAPI version from `3.0.0` to `3.1.0` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body.test.ts::Reference object. Request body. Description fields in ref object add-overriden-description (3.0-3.1)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: { "/amber": { post: { requestBody: { $ref: "#/components/requestBodies/birch" }, responses: {} } } },
        components: { requestBodies: { birch: { description: "Text 2" } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: { requestBody: { $ref: "#/components/requestBodies/birch", description: "Text 3" }, responses: {} },
          },
        },
        components: { requestBodies: { birch: { description: "Text 2" } } },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["paths/~1amber/post/requestBody/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-REQUEST-BODY-021",
    title: "annotation (description) of Request Body from `Text 2` to `Text 3` (+2 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body.test.ts::Reference object. Request body. Description fields in ref object add-overriden-description (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body.test.ts::Reference object. Request body. Description fields in ref object change-overriden-description (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body.test.ts::Reference object. Request body. Description fields in ref object change-referenced-description-when-overridden-exists (3.1-3.1)",
    ],
    notes: ["RC-conv-granularity"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": { post: { requestBody: { $ref: "#/components/requestBodies/birch" } } },
          "/cedar": { post: { requestBody: { $ref: "#/components/requestBodies/delta", description: "Text 2" } } },
          "/ember": { post: { requestBody: { $ref: "#/components/requestBodies/fable", description: "Text 2" } } },
        },
        components: {
          requestBodies: { birch: { description: "Text 2" }, delta: {}, fable: { description: "Text 3" } },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": { post: { requestBody: { $ref: "#/components/requestBodies/birch", description: "Text 3" } } },
          "/cedar": { post: { requestBody: { $ref: "#/components/requestBodies/delta", description: "Text 3" } } },
          "/ember": { post: { requestBody: { $ref: "#/components/requestBodies/fable", description: "Text 2" } } },
        },
        components: {
          requestBodies: { birch: { description: "Text 2" }, delta: {}, fable: { description: "Text 4" } },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/requestBody/description", "replace", "A", 1],
      ["paths/~1cedar/post/requestBody/description", "replace", "A", 1],
      ["components/requestBodies/fable/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-REQUEST-BODY-022",
    title: "annotation (description) `Text 2` to Request Body (+8 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/request.test.ts::Openapi3 Request Add request body description",
      "cmx:compat-suites:test/compatibility-suites/openapi/request.test.ts::Openapi3 Request Mark request body as optional option 1",
      "cmx:compat-suites:test/compatibility-suites/openapi/request.test.ts::Openapi3 Request Mark request body as optional option 2",
      "cmx:compat-suites:test/compatibility-suites/openapi/request.test.ts::Openapi3 Request Mark request body as required option 1",
      "cmx:compat-suites:test/compatibility-suites/openapi/request.test.ts::Openapi3 Request Mark request body as required option 2",
      "cmx:compat-suites:test/compatibility-suites/openapi/request.test.ts::Openapi3 Request Remove request body description",
      "cmx:compat-suites:test/compatibility-suites/openapi/request.test.ts::Openapi3 Request Update media-type of request body",
      "cmx:compat-suites:test/compatibility-suites/openapi/request.test.ts::Openapi3 Request Update request body description",
    ],
    notes: ["RC-peers-request-body-optional-flagged-breaking"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": { post: { requestBody: { content: {} }, responses: {} } },
          "/birch": { post: { requestBody: { required: true, content: {} }, responses: {} } },
          "/cedar": { post: { requestBody: { required: true, content: {} }, responses: {} } },
          "/delta": { post: { requestBody: { content: {} }, responses: {} } },
          "/ember": { post: { requestBody: { required: false, content: {} }, responses: {} } },
          "/fable": { post: { requestBody: { description: "Text 2", content: {} }, responses: {} } },
          "/garnet": { post: { requestBody: { content: { "application/json": { schema: {} } } }, responses: {} } },
          "/harbor": { post: { requestBody: { description: "Text 2", content: {} }, responses: {} } },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": { post: { requestBody: { description: "Text 2", content: {} }, responses: {} } },
          "/birch": { post: { requestBody: { content: {} }, responses: {} } },
          "/cedar": { post: { requestBody: { required: false, content: {} }, responses: {} } },
          "/delta": { post: { requestBody: { required: true, content: {} }, responses: {} } },
          "/ember": { post: { requestBody: { required: true, content: {} }, responses: {} } },
          "/fable": { post: { requestBody: { content: {} }, responses: {} } },
          "/garnet": { post: { requestBody: { content: { "application/xml": { schema: {} } } }, responses: {} } },
          "/harbor": { post: { requestBody: { description: "Text 3", content: {} }, responses: {} } },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/requestBody/description", "add", "A", 1],
      ["paths/~1birch/post/requestBody/required", "remove", "N", 1],
      ["paths/~1cedar/post/requestBody/required", "replace", "N", 1],
      ["paths/~1delta/post/requestBody/required", "add", "B", 1],
      ["paths/~1ember/post/requestBody/required", "replace", "B", 1],
      ["paths/~1fable/post/requestBody/description", "remove", "A", 1],
      ["paths/~1garnet/post/requestBody/content/application~1json", "remove", "B", 1],
      ["paths/~1garnet/post/requestBody/content/application~1xml", "add", "N", 1],
      ["paths/~1harbor/post/requestBody/description", "replace", "A", 1],
    ],
  },
]
