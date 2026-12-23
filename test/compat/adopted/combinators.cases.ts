// Adopted cases, combinators: 247 asd-authored cases covering 571 original tests of other diff tools
// (compat-suites 144, criteo-comparator 3, fork 12, json-schema-diff 72, libopenapi 129, oasdiff 88, openapi-changes 2, openapitools 23, optic 84, sentry-jsd 14); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-COMBINATORS-001",
    title: 'API version from `"1.0"` to `"2.0"` (+26 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(different_allOf)"],
    notes: ["CONV-criteo-warning-scale"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber": {
            get: {
              parameters: [{ $ref: "#/components/parameters/birch" }],
              responses: {
                "200": {
                  content: {
                    "application/json": {
                      schema: {
                        type: "object",
                        allOf: [{ $ref: "#/components/schemas/Cedar" }, { $ref: "#/components/schemas/Delta" }],
                      },
                    },
                  },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Cedar: {
              discriminator: { propertyName: "ember" },
              properties: { name: { type: "string" }, ember: { type: "string" } },
              required: ["name", "ember"],
            },
            Delta: {
              description: "Text 2",
              allOf: [
                { $ref: "#/components/schemas/Cedar" },
                {
                  type: "object",
                  properties: {
                    fable: {
                      type: "string",
                      description: "Text 3",
                      default: "garnet",
                      enum: ["harbor", "garnet", "indigo", "jasper"],
                    },
                  },
                  required: ["fable"],
                },
              ],
            },
            Kestrel: {
              description: "Text 4",
              allOf: [
                { $ref: "#/components/schemas/Cedar" },
                {
                  properties: {
                    lagoon: { type: "integer", format: "int32", description: "Text 5", default: 0, minimum: 0 },
                  },
                  required: ["lagoon"],
                },
              ],
            },
          },
          parameters: { birch: { name: "cedar", in: "query", schema: {} } },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber": {
            get: {
              parameters: [{ $ref: "#/components/parameters/birch" }],
              responses: {
                "200": {
                  content: {
                    "application/json": { schema: { type: "object", allOf: [{ $ref: "#/components/schemas/Cedar" }] } },
                  },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Cedar: {
              discriminator: { propertyName: "ember" },
              properties: { name: { type: "string" }, ember: { type: "string" } },
              required: ["name", "ember"],
            },
            Delta: {
              description: "Text 2",
              allOf: [
                { $ref: "#/components/schemas/Kestrel" },
                {
                  type: "object",
                  properties: {
                    fable: {
                      type: "string",
                      description: "Text 3",
                      default: "garnet",
                      enum: ["harbor", "garnet", "indigo", "jasper"],
                    },
                  },
                  required: ["fable"],
                },
              ],
            },
            Kestrel: {
              description: "Text 4",
              allOf: [
                { $ref: "#/components/schemas/Cedar" },
                {
                  properties: {
                    lagoon: { type: "integer", format: "int32", description: "Text 5", default: 0, minimum: 0 },
                  },
                  required: ["lagoon"],
                },
              ],
            },
          },
          parameters: {
            birch: { name: "cedar", in: "query", schema: { allOf: [{ $ref: "#/components/schemas/Delta" }] } },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/get/parameters/0/schema/required/0", "add", "B", 1],
      ["paths/~1amber/get/parameters/0/schema/required/1", "add", "B", 1],
      ["paths/~1amber/get/parameters/0/schema/required/2", "add", "N", 1],
      ["paths/~1amber/get/parameters/0/schema/required/3", "add", "N", 1],
      ["paths/~1amber/get/parameters/0/schema/properties/name", "add", "B", 1],
      ["paths/~1amber/get/parameters/0/schema/properties/ember", "add", "B", 1],
      ["paths/~1amber/get/parameters/0/schema/properties/lagoon", "add", "N", 1],
      ["paths/~1amber/get/parameters/0/schema/properties/fable", "add", "N", 1],
      ["paths/~1amber/get/parameters/0/schema/type", "add", "B", 1],
      ["paths/~1amber/get/parameters/0/schema/discriminator", "add", "N", 1],
      ["paths/~1amber/get/responses/200/content/application~1json/schema/description", "remove", "A", 1],
      ["paths/~1amber/get/responses/200/content/application~1json/schema/properties/fable", "remove", "B", 1],
      ["paths/~1amber/get/responses/200/content/application~1json/schema/required/2", "remove", "B", 1],
      ["components/schemas/Delta/properties/lagoon", "add", "N", 1],
      ["components/schemas/Delta/required/2", "add", "N", 1],
      ["components/parameters/birch/schema/required/0", "add", "B", 1],
      ["components/parameters/birch/schema/required/1", "add", "B", 1],
      ["components/parameters/birch/schema/required/2", "add", "N", 1],
      ["components/parameters/birch/schema/required/3", "add", "N", 1],
      ["components/parameters/birch/schema/properties/name", "add", "B", 1],
      ["components/parameters/birch/schema/properties/ember", "add", "B", 1],
      ["components/parameters/birch/schema/properties/lagoon", "add", "N", 1],
      ["components/parameters/birch/schema/properties/fable", "add", "N", 1],
      ["components/parameters/birch/schema/type", "add", "B", 1],
      ["components/parameters/birch/schema/discriminator", "add", "N", 1],
      ["components/parameters/birch/schema/description", "add", "A", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-002",
    title: "API version from `1.0.0` to `2.0.0` (+6 more)",
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(different_discriminator)"],
    notes: ["CONV-criteo-warning-scale"],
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
                "201": {
                  description: "Text 3",
                  content: { "application/json": { schema: { discriminator: { propertyName: "cedar" } } } },
                },
                "404": { description: "Text 4", content: { "application/json": { schema: {} } } },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: { required: ["name"], discriminator: { propertyName: "delta" }, properties: { name: {} } },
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
                "201": {
                  description: "Text 3",
                  content: { "application/json": { schema: { discriminator: { propertyName: "ember" } } } },
                },
                "404": {
                  description: "Text 4",
                  content: { "application/json": { schema: { discriminator: { propertyName: "fable" } } } },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: { properties: { name: {} } } } },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/get/responses/200/content/application~1json/schema/items/discriminator", "remove", "N", 1],
      ["paths/~1amber/get/responses/200/content/application~1json/schema/items/required/0", "remove", "R", 1],
      [
        "paths/~1amber/get/responses/201/content/application~1json/schema/discriminator/propertyName",
        "replace",
        "B",
        1,
      ],
      ["paths/~1amber/get/responses/404/content/application~1json/schema/discriminator", "add", "N", 1],
      ["components/schemas/Birch/discriminator", "remove", "N", 1],
      ["components/schemas/Birch/required/0", "remove", "R", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-003",
    title: 'API version from `"1.0"` to `"2.0"` (+10 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(reference_redirection)"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/Parameters": {
            get: {
              responses: {
                "200": {
                  content: { "application/json": { schema: { items: { $ref: "#/components/schemas/Birch" } } } },
                },
                "400": {
                  content: { "application/json": { schema: { items: { $ref: "#/components/schemas/Cedar" } } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: {
              type: "object",
              discriminator: { propertyName: "delta" },
              properties: { name: { type: "string" }, delta: { type: "string" } },
              required: ["name", "delta"],
            },
            Cedar: { type: "object", properties: { ember: { type: "string" } }, required: ["name", "delta"] },
            Fable: {
              description: "Text 2",
              allOf: [
                { $ref: "#/components/schemas/Birch" },
                {
                  properties: {
                    garnet: {
                      type: "string",
                      description: "Text 3",
                      default: "harbor",
                      enum: ["indigo", "harbor", "jasper", "kestrel"],
                    },
                  },
                  required: ["garnet"],
                },
              ],
            },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/Parameters": {
            get: {
              responses: {
                "200": {
                  content: { "application/json": { schema: { items: { $ref: "#/components/schemas/Fable" } } } },
                },
                "400": {
                  content: { "application/json": { schema: { items: { $ref: "#/components/schemas/Fable" } } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: {
              type: "object",
              discriminator: { propertyName: "delta" },
              properties: { name: { type: "string" }, delta: { type: "string" } },
              required: ["name", "delta"],
            },
            Cedar: { type: "object", properties: { ember: { type: "string" } }, required: ["name", "delta"] },
            Fable: {
              description: "Text 2",
              allOf: [
                { $ref: "#/components/schemas/Birch" },
                {
                  properties: {
                    garnet: {
                      type: "string",
                      description: "Text 3",
                      default: "harbor",
                      enum: ["indigo", "harbor", "jasper", "kestrel"],
                    },
                  },
                  required: ["garnet"],
                },
              ],
            },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      [
        "paths/~1amber~1Parameters/get/responses/200/content/application~1json/schema/items/properties/garnet",
        "add",
        "N",
        1,
      ],
      ["paths/~1amber~1Parameters/get/responses/200/content/application~1json/schema/items/required/2", "add", "N", 1],
      ["paths/~1amber~1Parameters/get/responses/200/content/application~1json/schema/items/description", "add", "A", 1],
      [
        "paths/~1amber~1Parameters/get/responses/400/content/application~1json/schema/items/properties/ember",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1amber~1Parameters/get/responses/400/content/application~1json/schema/items/properties/name",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1amber~1Parameters/get/responses/400/content/application~1json/schema/items/properties/delta",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1amber~1Parameters/get/responses/400/content/application~1json/schema/items/properties/garnet",
        "add",
        "N",
        1,
      ],
      ["paths/~1amber~1Parameters/get/responses/400/content/application~1json/schema/items/required/2", "add", "N", 1],
      [
        "paths/~1amber~1Parameters/get/responses/400/content/application~1json/schema/items/discriminator",
        "add",
        "N",
        1,
      ],
      ["paths/~1amber~1Parameters/get/responses/400/content/application~1json/schema/items/description", "add", "A", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-004",
    title: "property `fable` from `ember` in Response 200 content (application/json) (+5 more)",
    covers: [
      "cmx:fork:test/bugs.test.ts::Real Data Identity Content WIth Cycled Ref OneOf",
      "cmx:fork:test/corner-cases.test.ts::Corner Cases declarative changes main idea ref to shared properties",
    ],
    notes: ["RC-peers-report-non-breaking-noise"],
    docs: [
      {
        openapi: "3.0.1",
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: { "application/json": { schema: { items: { $ref: "#/components/schemas/Birch" } } } },
                },
              },
            },
          },
          "/path": {
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          ember: { properties: { fable: { $ref: "#/components/schemas/Garnet" } } },
                          harbor: { properties: { fable: { $ref: "#/components/schemas/Garnet" } } },
                          indigo: {
                            oneOf: [{ $ref: "#/components/schemas/Garnet" }, { $ref: "#/components/schemas/Garnet" }],
                          },
                          jasper: {
                            oneOf: [{ $ref: "#/components/schemas/Garnet" }, { $ref: "#/components/schemas/Garnet" }],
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
        components: {
          schemas: {
            Birch: {
              oneOf: [
                {
                  properties: {
                    cedar: { properties: { delta: { $ref: "#/components/schemas/Birch" } }, description: "Text 2" },
                  },
                },
              ],
            },
            Garnet: { properties: { fable: { $ref: "#/components/schemas/Garnet" } } },
          },
        },
      },
      {
        openapi: "3.0.1",
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: { "application/json": { schema: { items: { $ref: "#/components/schemas/Birch" } } } },
                },
              },
            },
          },
          "/path": {
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: {
                    "application/json": {
                      schema: { properties: { ember: {}, harbor: {}, indigo: { oneOf: [] }, jasper: { oneOf: [] } } },
                    },
                  },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: {
              oneOf: [
                {
                  properties: {
                    cedar: { properties: { delta: { $ref: "#/components/schemas/Birch" } }, description: "Text 3" },
                  },
                },
              ],
            },
            Garnet: {},
          },
        },
      },
    ],
    expect: [
      [
        "paths/~1path/get/responses/200/content/application~1json/schema/properties/ember/properties/fable",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1path/get/responses/200/content/application~1json/schema/properties/harbor/properties/fable",
        "remove",
        "N",
        1,
      ],
      ["paths/~1path/get/responses/200/content/application~1json/schema/properties/indigo", "replace", "A", 1],
      ["paths/~1path/get/responses/200/content/application~1json/schema/properties/jasper", "replace", "A", 1],
      ["components/schemas/Birch/oneOf/0/properties/cedar/description", "replace", "A", 1],
      ["components/schemas/Garnet/properties/fable", "remove", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-005",
    title: "required status from `birch` in schema component `amber` (+1 more)",
    covers: ["cmx:fork:test/bugs.test.ts::Real Data diff in required under combiner"],
    notes: ["RC-conv-unused-component-unclassified"],
    docs: [
      { openapi: "3.0.0", components: { schemas: { amber: { oneOf: [{ required: ["birch"] }] } } } },
      { openapi: "3.0.0", components: { schemas: { amber: { oneOf: [{ required: ["cedar"] }] } } } },
    ],
    expect: [
      ["components/schemas/amber/oneOf/0/required/0", "remove", "U", 1],
      ["components/schemas/amber/oneOf/0/required/0", "add", "U", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-006",
    title: "possible value of `birch` from `Cedar` to `cedar` in Request Body content (application/json) (+2 more)",
    covers: ["cmx:fork:test/bugs.test.ts::Real Data should not miss remove diff for enum entry in oneOf"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [
                        { properties: { birch: { enum: ["Cedar"] } } },
                        { properties: { delta: { items: { enum: ["query", "subscription"] } } } },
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
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [
                        { properties: { birch: { enum: ["cedar"] } } },
                        { properties: { delta: { items: { enum: ["ember", "fable"] } } } },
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
    expect: [
      [
        "paths/~1amber/post/requestBody/content/application~1json/schema/oneOf/0/properties/birch/enum/0",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1amber/post/requestBody/content/application~1json/schema/oneOf/1/properties/delta/items/enum/0",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1amber/post/requestBody/content/application~1json/schema/oneOf/1/properties/delta/items/enum/1",
        "replace",
        "B",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-007",
    title: "property `delta` in Request Body content (application/json) (+75 more)",
    covers: [
      "cmx:fork:test/core.customScope.test.ts::inside a combiner should carry the custom scope into a combiner, and keep splitting there",
      "cmx:fork:test/core.customScope.test.ts::inside a combiner should keep a mark made on an operation when a combiner answers for the document root",
      "cmx:openapitools:backcompat/OneOfBCTest.java::changedButCompatible",
      "cmx:openapitools:backcompat/OneOfBCTest.java::requestDecreased",
      "cmx:openapitools:backcompat/OneOfBCTest.java::unchanged",
      "cmx:oasdiff:data/cases::all-of/disclaimer-all-of-on-an-ancestor-property",
      "cmx:oasdiff:data/cases::all-of/request-property-all-of-added",
      "cmx:oasdiff:data/cases::all-of/request-property-all-of-removed",
      "cmx:oasdiff:data/cases::all-of/response-property-all-of-added",
      "cmx:oasdiff:data/cases::all-of/response-property-all-of-removed",
      "cmx:oasdiff:data/cases::any-of/request-property-any-of-added",
      "cmx:oasdiff:data/cases::any-of/request-property-any-of-removed",
      "cmx:oasdiff:data/cases::any-of/response-property-any-of-added",
      "cmx:oasdiff:data/cases::any-of/response-property-any-of-removed",
      "cmx:oasdiff:data/cases::one-of/property-one-of-removed",
      "cmx:oasdiff:data/cases::one-of/request-property-one-of-added",
      "cmx:oasdiff:data/cases::one-of/response-property-one-of-added",
      "cmx:oasdiff:data/cases::one-of/response-property-one-of-removed",
      "cmx:oasdiff:diff/diff_x_of_test.go::TestAllOf_SingleRef",
      "cmx:oasdiff:diff/diff_x_of_test.go::TestAnyOf_InlineRefRefactor_AnnotationChange",
      "cmx:oasdiff:diff/diff_x_of_test.go::TestOneOf_ChangeBoth",
      "cmx:oasdiff:diff/diff_x_of_test.go::TestOneOf_MultiRefs",
      "cmx:oasdiff:diff/diff_x_of_test.go::TestOneOf_TwoRefs",
      "oasdiff:response-property-max-length-increased",
      "oasdiff:request-body-all-of-added",
      "oasdiff:request-property-all-of-added",
      "oasdiff:api-schema-removed",
      "oasdiff:request-body-all-of-removed",
      "oasdiff:request-property-all-of-removed",
      "oasdiff:response-body-all-of-added",
      "oasdiff:response-property-all-of-added",
      "oasdiff:response-body-all-of-removed",
      "oasdiff:response-property-all-of-removed",
      "oasdiff:request-body-any-of-added",
      "oasdiff:request-property-any-of-added",
      "oasdiff:request-body-any-of-removed",
      "oasdiff:request-property-any-of-removed",
      "oasdiff:response-body-any-of-added",
      "oasdiff:response-property-any-of-added",
      "oasdiff:response-body-any-of-removed",
      "oasdiff:response-property-any-of-removed",
      "oasdiff:request-body-one-of-removed",
      "oasdiff:request-property-one-of-removed",
      "oasdiff:request-body-one-of-added",
      "oasdiff:request-property-one-of-added",
      "oasdiff:response-body-one-of-added",
      "oasdiff:response-property-one-of-added",
      "oasdiff:response-body-one-of-removed",
      "oasdiff:response-property-one-of-removed",
    ],
    notes: [
      "RC-harness-fork-only-options-or-partial-assertion",
      "RC-tool-oasdiff-allof-disclaimer-cap",
      "RC-conv-structural-ref",
      "RC-harness-diff-report-structure",
      "POLICY-160",
      "ISSUE-478",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          p: { allOf: [{ $ref: "#/components/schemas/A" }, { $ref: "#/components/schemas/B" }] },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
          "/amber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
              responses: {},
            },
          },
          "/cedar": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
              responses: {},
            },
          },
          "/ember": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Garnet" } } },
                },
              },
            },
          },
          "/kestrel": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Lagoon" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Maple" } } },
                },
              },
            },
          },
          "/pepper": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Quartz" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Raven" } } },
                },
              },
            },
          },
          "/timber": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      allOf: [{ $ref: "#/components/schemas/Umber" }, { $ref: "#/components/schemas/Velvet" }],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/ginger": {
            get: {
              responses: {
                "200": {
                  content: {
                    "application/json": {
                      schema: {
                        allOf: [{ $ref: "#/components/schemas/Hazel" }, { $ref: "#/components/schemas/Iris" }],
                      },
                    },
                  },
                },
              },
            },
          },
          "/nutmeg": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { anyOf: [{ $ref: "#/components/schemas/Olive" }, { $ref: "#/components/schemas/Peach" }] },
                  },
                },
              },
              responses: {},
            },
          },
          "/tulip": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      anyOf: [
                        { $ref: "#/components/schemas/Vanilla" },
                        { $ref: "#/components/schemas/Walnut" },
                        { $ref: "#/components/schemas/Yucca" },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/bramble": {
            get: {
              responses: {
                "200": {
                  content: {
                    "application/json": {
                      schema: {
                        anyOf: [{ $ref: "#/components/schemas/Clover" }, { $ref: "#/components/schemas/Dune" }],
                      },
                    },
                  },
                },
              },
            },
          },
          "/heath": {
            get: {
              responses: {
                "200": {
                  content: {
                    "application/json": {
                      schema: {
                        anyOf: [
                          { $ref: "#/components/schemas/Islet" },
                          { $ref: "#/components/schemas/Jade" },
                          { $ref: "#/components/schemas/Knoll" },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/nettle": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [
                        { $ref: "#/components/schemas/Oak" },
                        { $ref: "#/components/schemas/Pine" },
                        { $ref: "#/components/schemas/Reed" },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/vine": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Wren" }, {}] } } },
              },
              responses: {},
            },
          },
          "/falcon": {
            get: {
              responses: {
                "200": {
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [
                          { $ref: "#/components/schemas/Gecko" },
                          { $ref: "#/components/schemas/Heron" },
                          { $ref: "#/components/schemas/Ibis" },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/panda": {
            get: {
              responses: {
                "200": {
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [
                          { $ref: "#/components/schemas/Quail" },
                          {},
                          { $ref: "#/components/schemas/Robin" },
                          { $ref: "#/components/schemas/Stork" },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/zebra": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { allOf: [{ $ref: "#/components/schemas/Anvil" }] } } },
                },
              },
            },
          },
          "/candle": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      anyOf: [{ type: "string", description: "Text 2", enum: ["user", "drum"] }, { type: "null" }],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/flute": {
            patch: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [{ $ref: "#/components/schemas/Gong" }, { $ref: "#/components/schemas/Harp" }],
                      discriminator: { propertyName: "kettle" },
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/rudder": {
            get: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [
                        { $ref: "#/components/schemas/Sickle" },
                        { $ref: "#/components/schemas/Sickle" },
                        { $ref: "#/components/schemas/Trowel" },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/vase": {
            patch: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [{}, { $ref: "#/components/schemas/Wagon" }],
                      discriminator: { propertyName: "yoke" },
                    },
                  },
                },
              },
              responses: {},
            },
          },
        },
        components: {
          schemas: {
            A: { properties: { id: { maxLength: 10 } } },
            B: { properties: { id: { maxLength: 10 } } },
            Birch: { oneOf: [{ properties: { delta: { type: "string", deprecated: true } } }, {}] },
            Fable: { type: "object", oneOf: [{ $ref: "#/components/schemas/Harbor" }, {}] },
            Garnet: {
              type: "object",
              oneOf: [{ $ref: "#/components/schemas/Harbor" }, { $ref: "#/components/schemas/Jasper" }],
            },
            Harbor: {},
            Jasper: {},
            Indigo: {},
            Lagoon: {
              type: "object",
              oneOf: [{ $ref: "#/components/schemas/Nectar" }, { $ref: "#/components/schemas/Onyx" }],
            },
            Maple: { oneOf: [{ $ref: "#/components/schemas/Nectar" }, {}] },
            Nectar: {},
            Onyx: {},
            Quartz: { oneOf: [{ $ref: "#/components/schemas/Saffron" }, {}] },
            Raven: { type: "object", oneOf: [{ $ref: "#/components/schemas/Saffron" }, {}] },
            Saffron: {},
            Umber: {
              properties: {
                name: { type: "string" },
                yarrow: { type: "object", allOf: [{}, { $ref: "#/components/schemas/Zephyr" }] },
              },
            },
            Zephyr: { properties: { name: { type: "string" } } },
            Velvet: { type: "object" },
            Basil: {
              properties: { cobalt: { type: "object", allOf: [{ $ref: "#/components/schemas/Dahlia" }, {}, {}] } },
            },
            Dahlia: {},
            Egret: { type: "object", properties: { name: { type: "string" } } },
            Fennel: { type: "object", properties: { name: { type: "string" } } },
            Hazel: {
              properties: {
                name: { type: "string" },
                kelp: { type: "object", allOf: [{}, { $ref: "#/components/schemas/Lilac" }] },
              },
            },
            Lilac: { properties: { name: { type: "string" } } },
            Iris: { type: "object" },
            Olive: { properties: { radish: { type: "object", anyOf: [{}, {}] } } },
            Peach: {},
            Vanilla: {
              properties: { zinnia: { type: "object", anyOf: [{}, {}, { $ref: "#/components/schemas/Alder" }] } },
            },
            Alder: { type: "object", properties: { name: { type: "string" } } },
            Walnut: {},
            Yucca: { type: "object", properties: { name: { type: "string" } } },
            Clover: { properties: { fern: { type: "object", anyOf: [{}, {}] } } },
            Dune: {},
            Islet: {
              properties: { larch: { type: "object", anyOf: [{}, {}, { $ref: "#/components/schemas/Moss" }] } },
            },
            Moss: { type: "object", properties: { name: { type: "string" } } },
            Jade: {},
            Knoll: { type: "object", properties: { name: { type: "string" } } },
            Oak: {
              properties: { sorrel: { type: "object", oneOf: [{}, {}, { $ref: "#/components/schemas/Thistle" }] } },
            },
            Thistle: { type: "object", properties: { name: { type: "string" } } },
            Pine: {},
            Reed: { type: "object", properties: { name: { type: "string" } } },
            Wren: { properties: { badger: { type: "object", oneOf: [{ $ref: "#/components/schemas/Comet" }, {}] } } },
            Comet: {},
            Gecko: { properties: { koala: { type: "object", oneOf: [{}, {}] } } },
            Heron: {},
            Ibis: { properties: { koala: { oneOf: [{ enum: ["MARTEN"] }] } } },
            Quail: {
              properties: { tapir: { type: "object", oneOf: [{}, {}, { $ref: "#/components/schemas/Urchin" }] } },
            },
            Urchin: { type: "object", properties: { name: { type: "string" } } },
            Robin: { type: "object", properties: { name: { type: "string" } } },
            Stork: {
              properties: {
                tapir: { oneOf: [{ enum: ["VIPER"] }, { enum: ["WALRUS", "YAK"], title: "Text 2", type: "string" }] },
              },
            },
            Anvil: { properties: {} },
            Easel: { type: "string", description: "Text 3", enum: ["user", "drum"] },
            Lantern: {},
            Harp: {
              allOf: [{ $ref: "#/components/schemas/Lantern" }, { properties: { mallet: { enum: ["Needle"] } } }],
            },
            Gong: { allOf: [{ $ref: "#/components/schemas/Lantern" }, { properties: {} }] },
            Trowel: { type: "object", properties: { name: { type: "string" } } },
            Sickle: { type: "object", properties: { name: { type: "string" } } },
            Anchor: {},
            Wagon: {
              allOf: [{ $ref: "#/components/schemas/Anchor" }, { properties: { bridge: { enum: ["Castle"] } } }],
            },
            Fort: { allOf: [{ $ref: "#/components/schemas/Anchor" }, {}] },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          p: { allOf: [{ $ref: "#/components/schemas/A" }, { $ref: "#/components/schemas/B" }] },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
          "/amber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
              responses: {},
            },
          },
          "/cedar": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
              responses: {},
            },
          },
          "/ember": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Garnet" } } },
                },
              },
            },
          },
          "/kestrel": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Lagoon" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Maple" } } },
                },
              },
            },
          },
          "/pepper": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Quartz" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Raven" } } },
                },
              },
            },
          },
          "/timber": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      allOf: [
                        { $ref: "#/components/schemas/Umber" },
                        { $ref: "#/components/schemas/Velvet" },
                        { $ref: "#/components/schemas/Willow" },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/ginger": {
            get: {
              responses: {
                "200": {
                  content: {
                    "application/json": {
                      schema: {
                        allOf: [
                          { $ref: "#/components/schemas/Hazel" },
                          { $ref: "#/components/schemas/Iris" },
                          { $ref: "#/components/schemas/Juniper" },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/nutmeg": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      anyOf: [
                        { $ref: "#/components/schemas/Olive" },
                        { $ref: "#/components/schemas/Peach" },
                        { $ref: "#/components/schemas/Quince" },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/tulip": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      anyOf: [{ $ref: "#/components/schemas/Vanilla" }, { $ref: "#/components/schemas/Walnut" }],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/bramble": {
            get: {
              responses: {
                "200": {
                  content: {
                    "application/json": {
                      schema: {
                        anyOf: [
                          { $ref: "#/components/schemas/Clover" },
                          { $ref: "#/components/schemas/Dune" },
                          { $ref: "#/components/schemas/Elm" },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/heath": {
            get: {
              responses: {
                "200": {
                  content: {
                    "application/json": {
                      schema: {
                        anyOf: [{ $ref: "#/components/schemas/Islet" }, { $ref: "#/components/schemas/Jade" }],
                      },
                    },
                  },
                },
              },
            },
          },
          "/nettle": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { oneOf: [{ $ref: "#/components/schemas/Oak" }, { $ref: "#/components/schemas/Pine" }] },
                  },
                },
              },
              responses: {},
            },
          },
          "/vine": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [{ $ref: "#/components/schemas/Wren" }, {}, { $ref: "#/components/schemas/Aspen" }],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/falcon": {
            get: {
              responses: {
                "200": {
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [
                          { $ref: "#/components/schemas/Gecko" },
                          { $ref: "#/components/schemas/Heron" },
                          { $ref: "#/components/schemas/Jackal" },
                          { $ref: "#/components/schemas/Ibis" },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/panda": {
            get: {
              responses: {
                "200": {
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [{ $ref: "#/components/schemas/Quail" }, {}, { $ref: "#/components/schemas/Stork" }],
                      },
                    },
                  },
                },
              },
            },
          },
          "/zebra": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { allOf: [{ $ref: "#/components/schemas/Anvil" }] } } },
                },
              },
            },
          },
          "/candle": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { anyOf: [{ $ref: "#/components/schemas/Easel" }, { type: "null" }] } },
                },
              },
              responses: {},
            },
          },
          "/flute": {
            patch: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [{ $ref: "#/components/schemas/Gong" }, { $ref: "#/components/schemas/Harp" }],
                      discriminator: { propertyName: "kettle" },
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/rudder": {
            get: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [
                        { $ref: "#/components/schemas/Sickle" },
                        { $ref: "#/components/schemas/Trowel" },
                        { $ref: "#/components/schemas/Trowel" },
                        { $ref: "#/components/schemas/Trowel" },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/vase": {
            patch: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [{}, { $ref: "#/components/schemas/Wagon" }],
                      discriminator: { propertyName: "yoke" },
                    },
                  },
                },
              },
              responses: {},
            },
          },
        },
        components: {
          schemas: {
            A: { properties: { id: { maxLength: 20 } } },
            B: { properties: { id: { maxLength: 10 } } },
            Birch: { oneOf: [{ properties: {} }, {}] },
            Fable: {
              type: "object",
              oneOf: [{ $ref: "#/components/schemas/Harbor" }, {}, { $ref: "#/components/schemas/Indigo" }],
            },
            Garnet: { type: "object", oneOf: [{ $ref: "#/components/schemas/Harbor" }] },
            Harbor: {},
            Jasper: {},
            Indigo: {},
            Lagoon: { type: "object", oneOf: [{ $ref: "#/components/schemas/Nectar" }] },
            Maple: { oneOf: [{ $ref: "#/components/schemas/Nectar" }, {}] },
            Nectar: {},
            Onyx: {},
            Quartz: { oneOf: [{ $ref: "#/components/schemas/Saffron" }, {}] },
            Raven: { type: "object", oneOf: [{ $ref: "#/components/schemas/Saffron" }, {}] },
            Saffron: {},
            Umber: {
              properties: {
                name: { type: "string" },
                yarrow: {
                  type: "object",
                  allOf: [{}, { $ref: "#/components/schemas/Zephyr" }, { $ref: "#/components/schemas/Acorn" }],
                },
              },
            },
            Zephyr: { properties: { name: { type: "string" } } },
            Velvet: { type: "object" },
            Acorn: { type: "object", properties: { name: { type: "string" } } },
            Willow: { type: "object", properties: { name: { type: "string" } } },
            Basil: { properties: { cobalt: { type: "object", allOf: [{ $ref: "#/components/schemas/Dahlia" }, {}] } } },
            Dahlia: {},
            Hazel: {
              properties: {
                name: { type: "string" },
                kelp: {
                  type: "object",
                  allOf: [{}, { $ref: "#/components/schemas/Lilac" }, { $ref: "#/components/schemas/Mango" }],
                },
              },
            },
            Lilac: { properties: { name: { type: "string" } } },
            Iris: { type: "object" },
            Mango: { type: "object", properties: { name: { type: "string" } } },
            Juniper: { type: "object", properties: { name: { type: "string" } } },
            Olive: {
              properties: { radish: { type: "object", anyOf: [{}, {}, { $ref: "#/components/schemas/Sage" }] } },
            },
            Peach: {},
            Sage: { type: "object", properties: { name: { type: "string" } } },
            Quince: { type: "object", properties: { name: { type: "string" } } },
            Vanilla: { properties: { zinnia: { type: "object", anyOf: [{}, {}] } } },
            Walnut: {},
            Clover: {
              properties: { fern: { type: "object", anyOf: [{}, {}, { $ref: "#/components/schemas/Grove" }] } },
            },
            Dune: {},
            Grove: { type: "object", properties: { name: { type: "string" } } },
            Elm: { type: "object", properties: { name: { type: "string" } } },
            Islet: { properties: { larch: { type: "object", anyOf: [{}, {}] } } },
            Jade: {},
            Oak: { properties: { sorrel: { type: "object", oneOf: [{}, {}] } } },
            Pine: {},
            Wren: {
              properties: {
                badger: {
                  type: "object",
                  oneOf: [{ $ref: "#/components/schemas/Comet" }, {}, { $ref: "#/components/schemas/Dingo" }],
                },
              },
            },
            Comet: {},
            Dingo: { type: "object", properties: { name: { type: "string" } } },
            Aspen: { type: "object", properties: { name: { type: "string" } } },
            Gecko: {
              properties: { koala: { type: "object", oneOf: [{}, {}, { $ref: "#/components/schemas/Lemur" }] } },
            },
            Heron: {},
            Ibis: {
              properties: {
                koala: { oneOf: [{ enum: ["MARTEN"] }, { enum: ["NEWT", "OTTER"], title: "Text 2", type: "string" }] },
              },
            },
            Lemur: { type: "object", properties: { name: { type: "string" } } },
            Jackal: { type: "object", properties: { name: { type: "string" } } },
            Quail: { properties: { tapir: { type: "object", oneOf: [{}, {}] } } },
            Stork: { properties: { tapir: { oneOf: [{ enum: ["VIPER"] }] } } },
            Anvil: { properties: { beacon: { type: "string" } } },
            Easel: { type: "string", description: "Text 3", enum: ["user", "drum"] },
            Lantern: {},
            Harp: {
              allOf: [
                { $ref: "#/components/schemas/Lantern" },
                { properties: { mallet: { enum: ["Needle"] }, oar: { type: "boolean" } } },
              ],
            },
            Gong: { allOf: [{ $ref: "#/components/schemas/Lantern" }, { properties: { paddle: { type: "quiver" } } }] },
            Trowel: { type: "object", properties: { urn: { type: "string" } } },
            Sickle: { type: "object", properties: { name: { type: "string" } } },
            Anchor: {},
            Wagon: {
              allOf: [
                { $ref: "#/components/schemas/Anchor" },
                { properties: { bridge: { enum: ["Castle"] }, dome: { type: "boolean" } } },
              ],
            },
            Fort: { allOf: [{ $ref: "#/components/schemas/Anchor" }, {}] },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/requestBody/content/application~1json/schema/oneOf/0/properties/delta", "remove", "R", 1],
      ["paths/~1cedar/post/requestBody/content/application~1json/schema/oneOf/0/properties/delta", "remove", "R", 1],
      ["paths/~1ember/post/requestBody/content/application~1json/schema/oneOf/2", "add", "N", 1],
      ["paths/~1ember/post/responses/200/content/application~1json/schema/oneOf/1", "remove", "N", 1],
      ["paths/~1kestrel/post/requestBody/content/application~1json/schema/oneOf/1", "remove", "B", 1],
      ["paths/~1nutmeg/post/requestBody/content/application~1json/schema/anyOf/2", "add", "A", 1],
      ["paths/~1tulip/post/requestBody/content/application~1json/schema/anyOf/2", "remove", "A", 1],
      ["paths/~1bramble/get/responses/200/content/application~1json/schema/anyOf/2", "add", "A", 1],
      ["paths/~1heath/get/responses/200/content/application~1json/schema/anyOf/2", "remove", "A", 1],
      [
        "paths/~1nettle/post/requestBody/content/application~1json/schema/oneOf/0/properties/sorrel/oneOf/2",
        "remove",
        "B",
        1,
      ],
      ["paths/~1nettle/post/requestBody/content/application~1json/schema/oneOf/2", "remove", "B", 1],
      [
        "paths/~1vine/post/requestBody/content/application~1json/schema/oneOf/0/properties/badger/oneOf/2",
        "add",
        "N",
        1,
      ],
      ["paths/~1vine/post/requestBody/content/application~1json/schema/oneOf/2", "add", "N", 1],
      [
        "paths/~1falcon/get/responses/200/content/application~1json/schema/oneOf/0/properties/koala/oneOf/2",
        "add",
        "B",
        1,
      ],
      [
        "paths/~1falcon/get/responses/200/content/application~1json/schema/oneOf/3/properties/koala/oneOf/1",
        "add",
        "B",
        1,
      ],
      ["paths/~1falcon/get/responses/200/content/application~1json/schema/oneOf/2", "add", "B", 1],
      [
        "paths/~1panda/get/responses/200/content/application~1json/schema/oneOf/0/properties/tapir/oneOf/2",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1panda/get/responses/200/content/application~1json/schema/oneOf/2/properties/tapir/oneOf/1",
        "remove",
        "N",
        1,
      ],
      ["paths/~1panda/get/responses/200/content/application~1json/schema/oneOf/2", "remove", "N", 1],
      ["paths/~1zebra/get/responses/200/content/application~1json/schema/properties/beacon", "add", "N", 1],
      ["paths/~1candle/post/requestBody/content/application~1json/schema/anyOf/0/description", "replace", "A", 1],
      ["paths/~1flute/patch/requestBody/content/application~1json/schema/oneOf/0/properties/paddle", "add", "N", 1],
      ["paths/~1flute/patch/requestBody/content/application~1json/schema/oneOf/1/properties/oar", "add", "N", 1],
      ["paths/~1rudder/get/requestBody/content/application~1json/schema/oneOf/1/properties/name", "remove", "R", 1],
      ["paths/~1rudder/get/requestBody/content/application~1json/schema/oneOf/1/properties/urn", "add", "N", 1],
      ["paths/~1rudder/get/requestBody/content/application~1json/schema/oneOf/2/properties/name", "remove", "R", 1],
      ["paths/~1rudder/get/requestBody/content/application~1json/schema/oneOf/2/properties/urn", "add", "N", 1],
      ["paths/~1rudder/get/requestBody/content/application~1json/schema/oneOf/3", "add", "N", 1],
      ["paths/~1vase/patch/requestBody/content/application~1json/schema/oneOf/1/properties/dome", "add", "N", 1],
      ["components/schemas/Egret", "remove", "U", 1],
      ["components/schemas/Fennel", "remove", "U", 1],
      ["components/schemas/Alder", "remove", "U", 1],
      ["components/schemas/Yucca", "remove", "U", 1],
      ["components/schemas/Moss", "remove", "U", 1],
      ["components/schemas/Knoll", "remove", "U", 1],
      ["components/schemas/Thistle", "remove", "U", 1],
      ["components/schemas/Reed", "remove", "U", 1],
      ["components/schemas/Urchin", "remove", "U", 1],
      ["components/schemas/Robin", "remove", "U", 1],
      ["components/schemas/A/properties/id/maxLength", "replace", "A", 1],
      ["components/schemas/Birch/oneOf/0/properties/delta", "remove", "R", 1],
      ["components/schemas/Fable/oneOf/2", "add", "N", 1],
      ["components/schemas/Garnet/oneOf/1", "remove", "N", 1],
      ["components/schemas/Lagoon/oneOf/1", "remove", "B", 1],
      ["components/schemas/Olive/properties/radish/anyOf/2", "add", "A", 1],
      ["components/schemas/Vanilla/properties/zinnia/anyOf/2", "remove", "A", 1],
      ["components/schemas/Clover/properties/fern/anyOf/2", "add", "A", 1],
      ["components/schemas/Islet/properties/larch/anyOf/2", "remove", "A", 1],
      ["components/schemas/Oak/properties/sorrel/oneOf/2", "remove", "B", 1],
      ["components/schemas/Wren/properties/badger/oneOf/2", "add", "N", 1],
      ["components/schemas/Gecko/properties/koala/oneOf/2", "add", "B", 1],
      ["components/schemas/Ibis/properties/koala/oneOf/1", "add", "B", 1],
      ["components/schemas/Quail/properties/tapir/oneOf/2", "remove", "N", 1],
      ["components/schemas/Stork/properties/tapir/oneOf/1", "remove", "N", 1],
      ["components/schemas/Anvil/properties/beacon", "add", "N", 1],
      ["components/schemas/Harp/properties/oar", "add", "N", 1],
      ["components/schemas/Gong/properties/paddle", "add", "N", 1],
      ["components/schemas/Trowel/properties/name", "remove", "R", 1],
      ["components/schemas/Trowel/properties/urn", "add", "N", 1],
      ["components/schemas/Wagon/properties/dome", "add", "N", 1],
      ["components/schemas/Acorn", "add", "N", 1],
      ["components/schemas/Willow", "add", "N", 1],
      ["components/schemas/Mango", "add", "N", 1],
      ["components/schemas/Juniper", "add", "N", 1],
      ["components/schemas/Sage", "add", "N", 1],
      ["components/schemas/Quince", "add", "N", 1],
      ["components/schemas/Grove", "add", "N", 1],
      ["components/schemas/Elm", "add", "N", 1],
      ["components/schemas/Dingo", "add", "N", 1],
      ["components/schemas/Aspen", "add", "N", 1],
      ["components/schemas/Lemur", "add", "N", 1],
      ["components/schemas/Jackal", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-008",
    title: "pattern validator with value `^[a-z]+$` in Request Body content (application/json) (+25 more)",
    covers: [
      "cmx:fork:test/core.rules.test.ts::transformCompareRules preserves single and double reversal across /not in request and response schemas#1",
      "cmx:oasdiff:checker/bound_rules_test.go::TestBoundChangeOnSchemaWithAllOf",
      "cmx:oasdiff:checker/change_under_all_of_test.go::TestChangeUnderAllOf",
      "cmx:oasdiff:checker/required_across_all_of_test.go::TestPropertyBecameOptionalAcrossAllOf/an allOf branch requires what its schema declares",
      "cmx:oasdiff:checker/required_across_all_of_test.go::TestPropertyBecameOptionalAcrossAllOf/the schema requires what its allOf branch declares",
      "cmx:oasdiff:checker/required_across_all_of_test.go::TestPropertyBecameRequiredAcrossAllOf/an allOf branch requires what its schema declares",
      "cmx:oasdiff:checker/required_across_all_of_test.go::TestPropertyBecameRequiredAcrossAllOf/the schema requires what its allOf branch declares",
      "oasdiff:request-header-property-became-required",
      "oasdiff:request-parameter-max-decreased",
      "oasdiff:request-parameter-property-enum-value-removed",
      "oasdiff:request-parameter-property-type-specialized",
      "oasdiff:request-property-became-required",
      "oasdiff:response-header-type-changed",
      "oasdiff:request-property-became-optional",
      "oasdiff:response-property-became-optional",
      "oasdiff:response-property-became-required",
    ],
    notes: ["RC-tool-oasdiff-allof-disclaimer-cap"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/items": {
            post: { requestBody: { content: { "application/json": { schema: { not: {} } } } }, responses: {} },
          },
          "/amber": {
            post: {
              parameters: [
                {
                  name: "birch",
                  in: "query",
                  schema: {
                    allOf: [{ properties: { name: { type: "string" }, cedar: { enum: ["delta", "ember"] } } }],
                    maxProperties: 10,
                  },
                },
                { name: "fable", in: "query", schema: { maximum: 100 } },
                { name: "X-Options", in: "header", schema: { allOf: [{ properties: { garnet: {} } }] } },
              ],
              requestBody: { content: { "application/json": { schema: { allOf: [{ properties: { harbor: {} } }] } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Indigo": { schema: { maxLength: 50 } },
                    "Jasper-Kestrel": { schema: { allOf: [{}], type: "string", format: "date-time" } },
                  },
                },
              },
            },
          },
          "/maple": {
            post: {
              parameters: [
                { name: "nectar", in: "query", schema: { allOf: [{ required: ["name", "onyx"] }] } },
                { name: "X-Options", in: "header", schema: { allOf: [{ required: ["name", "onyx"] }] } },
              ],
              requestBody: { content: { "application/json": { schema: { allOf: [{ required: ["name", "onyx"] }] } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { onyx: {} }, allOf: [{ required: ["name", "onyx"] }] },
                    },
                  },
                },
              },
            },
          },
          "/pepper": {
            post: {
              parameters: [
                { name: "quartz", in: "query", schema: { required: ["name"] } },
                { name: "X-Options", in: "header", schema: { required: ["raven"] } },
              ],
              requestBody: { content: { "application/json": { schema: { required: ["name"] } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { allOf: [{ properties: { name: {} } }], required: ["name"] } },
                  },
                },
              },
            },
          },
          "/saffron": {
            post: {
              parameters: [
                { name: "timber", in: "query", schema: { allOf: [{ required: ["name"] }] } },
                { name: "X-Options", in: "header", schema: { allOf: [{ required: ["name"] }] } },
              ],
              requestBody: { content: { "application/json": { schema: { allOf: [{ required: ["name"] }] } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: {}, allOf: [{ required: ["name"] }] } } },
                },
              },
            },
          },
          "/velvet": {
            post: {
              parameters: [
                { name: "willow", in: "query", schema: {} },
                { name: "X-Options", in: "header", schema: {} },
              ],
              requestBody: { content: { "application/json": { schema: {} } } },
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { allOf: [{}] } } } },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/items": {
            post: {
              requestBody: { content: { "application/json": { schema: { not: { pattern: "^[a-z]+$" } } } } },
              responses: {},
            },
          },
          "/amber": {
            post: {
              parameters: [
                {
                  name: "birch",
                  in: "query",
                  schema: {
                    allOf: [{ properties: { name: { type: "integer" }, cedar: { enum: ["delta"] } } }],
                    maxProperties: 5,
                  },
                },
                { name: "fable", in: "query", schema: { maximum: 50 } },
                {
                  name: "X-Options",
                  in: "header",
                  schema: { allOf: [{ properties: { garnet: { required: ["lagoon"] } } }] },
                },
              ],
              requestBody: {
                content: {
                  "application/json": { schema: { allOf: [{ properties: { harbor: { required: ["id"] } } }] } },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Indigo": { schema: { maxLength: 100 } },
                    "Jasper-Kestrel": { schema: { allOf: [{}], type: "integer" } },
                  },
                },
              },
            },
          },
          "/maple": {
            post: {
              parameters: [
                { name: "nectar", in: "query", schema: { allOf: [{ required: ["name"] }] } },
                { name: "X-Options", in: "header", schema: { allOf: [{ required: ["name"] }] } },
              ],
              requestBody: { content: { "application/json": { schema: { allOf: [{ required: ["name"] }] } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { properties: { onyx: {} }, allOf: [{ required: ["name"] }] } },
                  },
                },
              },
            },
          },
          "/pepper": {
            post: {
              parameters: [
                { name: "quartz", in: "query", schema: {} },
                { name: "X-Options", in: "header", schema: {} },
              ],
              requestBody: { content: { "application/json": { schema: {} } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { allOf: [{ properties: { name: {} } }] } } },
                },
              },
            },
          },
          "/saffron": {
            post: {
              parameters: [
                { name: "timber", in: "query", schema: { allOf: [{ required: ["name", "umber"] }] } },
                { name: "X-Options", in: "header", schema: { allOf: [{ required: ["name", "umber"] }] } },
              ],
              requestBody: {
                content: { "application/json": { schema: { allOf: [{ required: ["name", "umber"] }] } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { properties: {}, allOf: [{ required: ["name", "umber"] }] } },
                  },
                },
              },
            },
          },
          "/velvet": {
            post: {
              parameters: [
                { name: "willow", in: "query", schema: { required: ["name"] } },
                { name: "X-Options", in: "header", schema: { required: ["yarrow"] } },
              ],
              requestBody: { content: { "application/json": { schema: { required: ["name"] } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { allOf: [{}], required: ["name"] } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1items/post/requestBody/content/application~1json/schema/not/pattern", "add", "N", 1],
      ["paths/~1amber/post/parameters/0/schema/properties/name/type", "replace", "B", 1],
      ["paths/~1amber/post/parameters/0/schema/properties/cedar/enum/1", "remove", "B", 1],
      ["paths/~1amber/post/parameters/0/schema/maxProperties", "replace", "B", 1],
      ["paths/~1amber/post/parameters/1/schema/maximum", "replace", "B", 1],
      ["paths/~1amber/post/parameters/2/schema/properties/garnet/required/0", "add", "B", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/harbor/required/0", "add", "B", 1],
      ["paths/~1amber/post/responses/200/headers/X-Indigo/schema/maxLength", "replace", "B", 1],
      ["paths/~1amber/post/responses/200/headers/Jasper-Kestrel/schema/format", "remove", "B", 1],
      ["paths/~1amber/post/responses/200/headers/Jasper-Kestrel/schema/type", "replace", "B", 1],
      ["paths/~1maple/post/parameters/0/schema/required/1", "remove", "N", 1],
      ["paths/~1maple/post/parameters/1/schema/required/1", "remove", "N", 1],
      ["paths/~1maple/post/requestBody/content/application~1json/schema/required/1", "remove", "N", 1],
      ["paths/~1maple/post/responses/200/content/application~1json/schema/required/1", "remove", "R", 1],
      ["paths/~1pepper/post/parameters/0/schema/required/0", "remove", "N", 1],
      ["paths/~1pepper/post/parameters/1/schema/required/0", "remove", "N", 1],
      ["paths/~1pepper/post/requestBody/content/application~1json/schema/required/0", "remove", "N", 1],
      ["paths/~1pepper/post/responses/200/content/application~1json/schema/required/0", "remove", "R", 1],
      ["paths/~1saffron/post/parameters/0/schema/required/1", "add", "B", 1],
      ["paths/~1saffron/post/parameters/1/schema/required/1", "add", "B", 1],
      ["paths/~1saffron/post/requestBody/content/application~1json/schema/required/1", "add", "B", 1],
      ["paths/~1saffron/post/responses/200/content/application~1json/schema/required/1", "add", "N", 1],
      ["paths/~1velvet/post/parameters/0/schema/required/0", "add", "B", 1],
      ["paths/~1velvet/post/parameters/1/schema/required/0", "add", "B", 1],
      ["paths/~1velvet/post/requestBody/content/application~1json/schema/required/0", "add", "B", 1],
      ["paths/~1velvet/post/responses/200/content/application~1json/schema/required/0", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-009",
    title: "pattern validator with value `^[a-z]+$` in Response 200 content (application/json)",
    covers: [
      "cmx:fork:test/core.rules.test.ts::transformCompareRules preserves single and double reversal across /not in request and response schemas#2",
      "cmx:fork:test/core.rules.test.ts::transformCompareRules preserves single and double reversal across /not in request and response schemas#4",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/items": {
            post: {
              responses: { "200": { description: "Text 2", content: { "application/json": { schema: { not: {} } } } } },
            },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/items": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { not: { pattern: "^[a-z]+$" } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1items/post/responses/200/content/application~1json/schema/not/pattern", "add", "B", 1]],
  },
  {
    id: "AD-COMBINATORS-010",
    title: "pattern validator with value `^[a-z]+$` in Request Body content (application/json)",
    covers: [
      "cmx:fork:test/core.rules.test.ts::transformCompareRules preserves single and double reversal across /not in request and response schemas#3",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/items": {
            post: { requestBody: { content: { "application/json": { schema: { not: { not: {} } } } } }, responses: {} },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/items": {
            post: {
              requestBody: { content: { "application/json": { schema: { not: { not: { pattern: "^[a-z]+$" } } } } } },
              responses: {},
            },
          },
        },
      },
    ],
    expect: [["paths/~1items/post/requestBody/content/application~1json/schema/not/not/pattern", "add", "B", 1]],
  },
  {
    id: "AD-COMBINATORS-011",
    title: "required status from `cedar` in schema component `amber` (+1 more)",
    covers: ["cmx:fork:test/corner-cases.test.ts::Corner Cases diff in broken spec"],
    docs: [
      {
        openapi: "3.0.0",
        components: {
          schemas: { amber: { allOf: [{ $ref: "#/components/schemas/birch" }, { required: ["cedar"] }] } },
        },
      },
      {
        openapi: "3.0.0",
        components: {
          schemas: { amber: { allOf: [{ $ref: "#/components/schemas/birch" }, { required: ["delta"] }] } },
        },
      },
    ],
    expect: [
      ["components/schemas/amber/allOf/1/required/0", "remove", "U", 1],
      ["components/schemas/amber/allOf/1/required/0", "add", "U", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-012",
    title: "schema with an equivalent schema (the same values are valid) in Response 200 content (application/json)",
    covers: ["cmx:fork:test/corner-cases.test.ts::Corner Cases empty schema do not denormalize if not fully equals"],
    notes: ["RC-conv-equivalent-schema-annotation"],
    docs: [
      {
        openapi: "3.0.1",
        paths: {
          "/path": {
            get: { responses: { "200": { content: { "application/json": { schema: { description: "Text 1" } } } } } },
          },
        },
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
                        anyOf: [
                          { description: "Text 1", type: "boolean" },
                          { description: "Text 1", type: "string" },
                          { description: "Text 1", type: "number" },
                          { description: "Text 1", type: "integer" },
                          { description: "Text 1", type: "object" },
                          { description: "Text 1", type: "array", items: { description: "Text 2" } },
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
    ],
    expect: [["paths/~1path/get/responses/200/content/application~1json/schema", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-013",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-allof.spec.ts::diff-schemas allOf > allOf restricting top level types to equivalent schema with the type intersection (A->B)",
    ],
    docs: [{ allOf: [{}], type: ["number"] }, { type: "number" }],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-014",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-allof.spec.ts::diff-schemas allOf > allOf restricting top level types to equivalent schema with the type intersection (B->A)",
    ],
    docs: [{ type: "number" }, { allOf: [{}], type: ["number"] }],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-015",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-allof.spec.ts::diff-schemas allOf > allOf schemas of different types to equivalent false schema (A->B)",
    ],
    docs: [{ allOf: [{ type: "number" }, { type: "string" }] }, false],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-016",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-allof.spec.ts::diff-schemas allOf > allOf schemas of different types to equivalent false schema (B->A)",
    ],
    docs: [false, { allOf: [{ type: "number" }, { type: "string" }] }],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-017",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-allof.spec.ts::diff-schemas allOf > multiple properties in single schema to equivalent allOf schemas of single properties (A->B)",
    ],
    docs: [
      { properties: { amber: { type: "string" }, birch: { type: "string" } }, type: "object" },
      {
        allOf: [
          { properties: { amber: { type: "string" } }, type: "object" },
          { properties: { birch: { type: "string" } } },
        ],
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-018",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-allof.spec.ts::diff-schemas allOf > multiple properties in single schema to equivalent allOf schemas of single properties (B->A)",
    ],
    docs: [
      {
        allOf: [
          { properties: { amber: { type: "string" } }, type: "object" },
          { properties: { birch: { type: "string" } } },
        ],
      },
      { properties: { amber: { type: "string" }, birch: { type: "string" } }, type: "object" },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-019",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-allof.spec.ts::diff-schemas allOf > nested allOf schemas to equivalent single type schema (A->B)",
    ],
    docs: [{ allOf: [{}, { allOf: [{}, { type: ["string"] }] }] }, { type: "string" }],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-020",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-allof.spec.ts::diff-schemas allOf > nested allOf schemas to equivalent single type schema (B->A)",
    ],
    docs: [{ type: "string" }, { allOf: [{}, { allOf: [{}, { type: ["string"] }] }] }],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-021",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-allof.spec.ts::diff-schemas allOf > type to equivalent allOf that type (A->B)",
    ],
    docs: [{ type: "string" }, { allOf: [{ type: "string" }] }],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-022",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-allof.spec.ts::diff-schemas allOf > type to equivalent allOf that type (B->A)",
    ],
    docs: [{ allOf: [{ type: "string" }] }, { type: "string" }],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-023",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > all arrays vs union of two disjoint sets using minItems and maxItems representing all arrays (A->B)",
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > union of two disjoint sets using minItems and maxItems representing all arrays (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [
      {
        anyOf: [
          { minItems: 3, type: "array" },
          { maxItems: 2, type: "array" },
        ],
      },
      { type: ["array"] },
    ],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-024",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > all arrays vs union of two disjoint sets using minItems and maxItems representing all arrays (B->A)",
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > union of two disjoint sets using minItems and maxItems representing all arrays (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [
      { type: ["array"] },
      {
        anyOf: [
          { minItems: 3, type: "array" },
          { maxItems: 2, type: "array" },
        ],
      },
    ],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-025",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > any of not integers or integers to numbers (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ anyOf: [{ not: { type: "integer" }, type: "number" }, { type: "integer" }] }, { type: "number" }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-026",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > any of not integers or integers to numbers (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ type: "number" }, { anyOf: [{ not: { type: "integer" }, type: "number" }, { type: "integer" }] }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-027",
    title: "no change",
    covers: [
      'cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > anyOf of "false" and "true" to equivalent anyOf "true" and "false" (A->B)',
    ],
    docs: [{ anyOf: [false, true] }, { anyOf: [true, false] }],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-028",
    title: "no change",
    covers: [
      'cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > anyOf of "false" and "true" to equivalent anyOf "true" and "false" (B->A)',
    ],
    docs: [{ anyOf: [true, false] }, { anyOf: [false, true] }],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-029",
    title: "no change",
    covers: [
      'cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > anyOf of "false" and single-type to equivalent anyOf single-type and "false" (A->B)',
    ],
    docs: [{ anyOf: [{}, false] }, { anyOf: [false, {}] }],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-030",
    title: "no change",
    covers: [
      'cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > anyOf of "false" and single-type to equivalent anyOf single-type and "false" (B->A)',
    ],
    docs: [{ anyOf: [false, {}] }, { anyOf: [{}, false] }],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-031",
    title: "no change",
    covers: [
      'cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > anyOf of "true" and single-type to equivalent anyOf single-type and "true" (A->B)',
    ],
    docs: [{ anyOf: [{}, true] }, { anyOf: [true, {}] }],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-032",
    title: "no change",
    covers: [
      'cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > anyOf of "true" and single-type to equivalent anyOf single-type and "true" (B->A)',
    ],
    docs: [{ anyOf: [true, {}] }, { anyOf: [{}, true] }],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-033",
    title: "schema with the equivalent `false` (no value is valid)",
    covers: [
      'cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > anyOf two "false" schemas to equivalent single "false" schema (A->B)',
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ anyOf: [false, false] }, false],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-034",
    title: "schema `false` with an equivalent schema (no value is valid)",
    covers: [
      'cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > anyOf two "false" schemas to equivalent single "false" schema (B->A)',
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [false, { anyOf: [false, false] }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-035",
    title: "schema with the equivalent `true` (any value is valid)",
    covers: [
      'cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > anyOf two "true" schemas to equivalent single "true" schema (A->B)',
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ anyOf: [true, true] }, true],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-036",
    title: "schema `true` with an equivalent schema (any value is valid)",
    covers: [
      'cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > anyOf two "true" schemas to equivalent single "true" schema (B->A)',
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [true, { anyOf: [true, true] }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-037",
    title: "`number` type to `[]` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > removing anyOf and replacing with items, resulting in a contradiction in the removed schema (A->B)",
    ],
    notes: ["RC-AGREE-peer-consensus"],
    docs: [
      {
        anyOf: [
          { items: { type: "string" }, type: "array" },
          { items: { type: "number" }, type: "array" },
        ],
      },
      { items: { type: ["string", "number"] }, type: "array" },
    ],
    expect: [
      ["anyOf/0/items/type/1", "add", "N", 1],
      ["anyOf/1", "remove", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-038",
    title: "`number` type from `[]` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > removing anyOf and replacing with items, resulting in a contradiction in the removed schema (B->A)",
    ],
    docs: [
      { items: { type: ["string", "number"] }, type: "array" },
      {
        anyOf: [
          { items: { type: "string" }, type: "array" },
          { items: { type: "number" }, type: "array" },
        ],
      },
    ],
    expect: [
      ["anyOf/0/items/type/1", "remove", "B", 1],
      ["anyOf/1", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-039",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > union of all types (A->B)",
    ],
    docs: [
      {
        anyOf: [
          { type: "array" },
          { type: "boolean" },
          { type: "integer" },
          { type: "null" },
          { type: "number" },
          { type: "object" },
          { type: "string" },
        ],
      },
      false,
    ],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-COMBINATORS-040",
    title: "schema `false` (no value was valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-anyof.spec.ts::diff-schemas anyOf > union of all types (B->A)",
    ],
    docs: [
      false,
      {
        anyOf: [
          { type: "array" },
          { type: "boolean" },
          { type: "integer" },
          { type: "null" },
          { type: "number" },
          { type: "object" },
          { type: "string" },
        ],
      },
    ],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-COMBINATORS-041",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > arrays > DeMorgans with all and some arrays (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [
      { not: { allOf: [{ type: ["string", "array"] }, { type: "array", items: { type: "string" } }] } },
      { anyOf: [{ not: { type: ["string", "array"] } }, { not: { type: "array", items: { type: "string" } } }] },
    ],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-042",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > arrays > DeMorgans with all and some arrays (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [
      { anyOf: [{ not: { type: ["string", "array"] } }, { not: { type: "array", items: { type: "string" } } }] },
      { not: { allOf: [{ type: ["string", "array"] }, { type: "array", items: { type: "string" } }] } },
    ],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-043",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > arrays > DeMorgans with some and some arrays (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [
      {
        not: {
          allOf: [
            { type: "array", items: { type: "string" } },
            { type: "array", items: { type: "number" } },
          ],
        },
      },
      {
        anyOf: [
          { not: { type: "array", items: { type: "string" } } },
          { not: { type: "array", items: { type: "number" } } },
        ],
      },
    ],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-044",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > arrays > DeMorgans with some and some arrays (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [
      {
        anyOf: [
          { not: { type: "array", items: { type: "string" } } },
          { not: { type: "array", items: { type: "number" } } },
        ],
      },
      {
        not: {
          allOf: [
            { type: "array", items: { type: "string" } },
            { type: "array", items: { type: "number" } },
          ],
        },
      },
    ],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-045",
    title: "schema for array items (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > arrays > array with items constraint changed to all types and a not constraint in arrays (A->B)",
    ],
    docs: [
      { items: { type: ["string", "number"] }, type: "array" },
      { not: { items: { type: "boolean" }, type: "array" } },
    ],
    expect: [
      ["items", "remove", "N", 1],
      ["type", "remove", "N", 1],
      ["not", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-046",
    title: "negated schema (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > arrays > array with items constraint changed to all types and a not constraint in arrays (B->A)",
    ],
    docs: [
      { not: { items: { type: "boolean" }, type: "array" } },
      { items: { type: ["string", "number"] }, type: "array" },
    ],
    expect: [
      ["not", "remove", "N", 1],
      ["items", "add", "B", 1],
      ["type", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-047",
    title: "schema for array items (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > arrays > from array with items constraint to array with the complement of that constraint (A->B)",
    ],
    docs: [{ items: { type: "string" } }, { not: { items: { type: "string" } } }],
    expect: [
      ["items", "remove", "N", 1],
      ["not", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-048",
    title: "negated schema (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > arrays > from array with items constraint to array with the complement of that constraint (B->A)",
    ],
    docs: [{ not: { items: { type: "string" } } }, { items: { type: "string" } }],
    expect: [
      ["not", "remove", "N", 1],
      ["items", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-049",
    title: "minItems validator with value `2` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > arrays > from array with minItems constraint to array with the complement of that constraint (A->B)",
    ],
    docs: [{ minItems: 2 }, { not: { minItems: 2 } }],
    expect: [
      ["minItems", "remove", "N", 1],
      ["not", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-050",
    title: "negated schema (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > arrays > from array with minItems constraint to array with the complement of that constraint (B->A)",
    ],
    docs: [{ not: { minItems: 2 } }, { minItems: 2 }],
    expect: [
      ["not", "remove", "N", 1],
      ["minItems", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-051",
    title: "minItems validator with value `2` (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > arrays > from array with minItems constraint to complement of entire schema (A->B)",
    ],
    docs: [{ minItems: 2, type: "array" }, { not: { minItems: 2, type: "array" } }],
    expect: [
      ["minItems", "remove", "N", 1],
      ["type", "remove", "N", 1],
      ["not", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-052",
    title: "negated schema (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > arrays > from array with minItems constraint to complement of entire schema (B->A)",
    ],
    docs: [{ not: { minItems: 2, type: "array" } }, { minItems: 2, type: "array" }],
    expect: [
      ["not", "remove", "N", 1],
      ["minItems", "add", "B", 1],
      ["type", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-053",
    title: "type definition of `[]` from `string` to `number`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > arrays > two schemas containing different complemented partial arrays (A->B)",
    ],
    docs: [{ not: { items: { type: "string" } } }, { not: { items: { type: "number" } } }],
    expect: [["not/items/type", "replace", "B", 1]],
  },
  {
    id: "AD-COMBINATORS-054",
    title: "type definition of `[]` from `number` to `string`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > arrays > two schemas containing different complemented partial arrays (B->A)",
    ],
    docs: [{ not: { items: { type: "number" } } }, { not: { items: { type: "string" } } }],
    expect: [["not/items/type", "replace", "B", 1]],
  },
  {
    id: "AD-COMBINATORS-055",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > general > all types but string is changed to equivalent not string (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ type: ["array", "boolean", "integer", "null", "number", "object"] }, { not: { type: "string" } }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-056",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > general > all types but string is changed to equivalent not string (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ not: { type: "string" } }, { type: ["array", "boolean", "integer", "null", "number", "object"] }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-057",
    title: "schema `false` (no value was valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > general > double negation: nothing accepted to not not string (A->B)",
    ],
    docs: [false, { not: { not: { type: "string" } } }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-COMBINATORS-058",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > general > double negation: nothing accepted to not not string (B->A)",
    ],
    docs: [{ not: { not: { type: "string" } } }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-COMBINATORS-059",
    title: "type definition from `integer` to `number` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > numbers > from numbers with integer constraint to numbers with the complement of that constraint (A->B)",
    ],
    docs: [{ type: "integer" }, { not: { type: "integer" }, type: "number" }],
    expect: [
      ["type", "replace", "N", 1],
      ["not", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-060",
    title: "negated schema (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > numbers > from numbers with integer constraint to numbers with the complement of that constraint (B->A)",
    ],
    docs: [{ not: { type: "integer" }, type: "number" }, { type: "integer" }],
    expect: [
      ["not", "remove", "N", 1],
      ["type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-061",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > numbers > from numbers with integer to double negation of integer (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ type: "integer" }, { not: { not: { type: "integer" } }, type: "number" }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-062",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > numbers > from numbers with integer to double negation of integer (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ not: { not: { type: "integer" } }, type: "number" }, { type: "integer" }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-063",
    title: "schema with the equivalent `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > objects > a schema containing a contradiction between additionalProperties involving not + anyOf (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [
      {
        additionalProperties: { type: "string" },
        not: { anyOf: [{ additionalProperties: { type: "string" } }, { additionalProperties: { type: "number" } }] },
        type: "object",
      },
      false,
    ],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-064",
    title: "schema `false` with an equivalent schema (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > objects > a schema containing a contradiction between additionalProperties involving not + anyOf (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [
      false,
      {
        additionalProperties: { type: "string" },
        not: { anyOf: [{ additionalProperties: { type: "string" } }, { additionalProperties: { type: "number" } }] },
        type: "object",
      },
    ],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-065",
    title: "schema for additional properties (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > objects > from object with additionalProperties to object with complement of that constraint (A->B)",
    ],
    docs: [{ additionalProperties: { type: "string" } }, { not: { additionalProperties: { type: "string" } } }],
    expect: [
      ["additionalProperties", "remove", "N", 1],
      ["not", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-066",
    title: "negated schema (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > objects > from object with additionalProperties to object with complement of that constraint (B->A)",
    ],
    docs: [{ not: { additionalProperties: { type: "string" } } }, { additionalProperties: { type: "string" } }],
    expect: [
      ["not", "remove", "N", 1],
      ["additionalProperties", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-067",
    title: "minProperties validator with value `2` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > objects > from object with minProperties constraint to object with complement of that constraint (A->B)",
    ],
    docs: [{ minProperties: 2 }, { not: { minProperties: 2 } }],
    expect: [
      ["minProperties", "remove", "N", 1],
      ["not", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-068",
    title: "negated schema (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > objects > from object with minProperties constraint to object with complement of that constraint (B->A)",
    ],
    docs: [{ not: { minProperties: 2 } }, { minProperties: 2 }],
    expect: [
      ["not", "remove", "N", 1],
      ["minProperties", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-069",
    title: "type definition of `{.*}` from `string` to `number`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > objects > two schemas containing different complemented partial objects (A->B)",
    ],
    docs: [
      { not: { additionalProperties: { type: "string" } } },
      { not: { additionalProperties: { type: "number" } } },
    ],
    expect: [["not/additionalProperties/type", "replace", "B", 1]],
  },
  {
    id: "AD-COMBINATORS-070",
    title: "type definition of `{.*}` from `number` to `string`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-not.spec.ts::diff-schemas not > objects > two schemas containing different complemented partial objects (B->A)",
    ],
    docs: [
      { not: { additionalProperties: { type: "number" } } },
      { not: { additionalProperties: { type: "string" } } },
    ],
    expect: [["not/additionalProperties/type", "replace", "B", 1]],
  },
  {
    id: "AD-COMBINATORS-071",
    title: "oneOf schema",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-oneof.spec.ts::diff-schemas oneOf > adding a disjoint schema to oneOf (A->B)",
    ],
    docs: [
      { oneOf: [{ type: "string" }, { type: "number" }] },
      { oneOf: [{ type: "string" }, { type: "number" }, { type: "boolean" }] },
    ],
    // ISSUE-479: the branches are typed as in the original (an untyped branch would overlap the added one)
    expect: [["oneOf/2", "add", "N", 1]],
  },
  {
    id: "AD-COMBINATORS-072",
    title: "oneOf schema",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-oneof.spec.ts::diff-schemas oneOf > adding a disjoint schema to oneOf (B->A)",
    ],
    docs: [
      { oneOf: [{ type: "string" }, { type: "number" }, { type: "boolean" }] },
      { oneOf: [{ type: "string" }, { type: "number" }] },
    ],
    expect: [["oneOf/2", "remove", "B", 1]],
  },
  {
    id: "AD-COMBINATORS-073",
    title: "schema with the equivalent `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-oneof.spec.ts::diff-schemas oneOf > duplicate oneOf schemas creating a contradiction (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ oneOf: [{ type: "number" }, { type: "number" }] }, false],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-074",
    title: "schema `false` with an equivalent schema (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-oneof.spec.ts::diff-schemas oneOf > duplicate oneOf schemas creating a contradiction (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [false, { oneOf: [{ type: "number" }, { type: "number" }] }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-075",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-oneof.spec.ts::diff-schemas oneOf > oneOf containing partial array schemas that are equivalent to all arrays of numbers (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [
      {
        oneOf: [
          { items: { type: "number" }, maxItems: 1, type: "array" },
          { items: { type: "number" }, minItems: 2, type: "array" },
        ],
      },
      { items: { type: "number" }, type: "array" },
    ],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-076",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-oneof.spec.ts::diff-schemas oneOf > oneOf containing partial array schemas that are equivalent to all arrays of numbers (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [
      { items: { type: "number" }, type: "array" },
      {
        oneOf: [
          { items: { type: "number" }, maxItems: 1, type: "array" },
          { items: { type: "number" }, minItems: 2, type: "array" },
        ],
      },
    ],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-077",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-oneof.spec.ts::diff-schemas oneOf > oneOf containing partial array schemas that partially intersect (A->B)",
    ],
    docs: [
      {
        oneOf: [
          { items: { type: "number" }, maxItems: 4, type: "array" },
          { items: { type: "number" }, maxItems: 2, type: "array" },
        ],
      },
      false,
    ],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-COMBINATORS-078",
    title: "schema `false` (no value was valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-oneof.spec.ts::diff-schemas oneOf > oneOf containing partial array schemas that partially intersect (B->A)",
    ],
    docs: [
      false,
      {
        oneOf: [
          { items: { type: "number" }, maxItems: 4, type: "array" },
          { items: { type: "number" }, maxItems: 2, type: "array" },
        ],
      },
    ],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-COMBINATORS-079",
    title: "oneOf schema",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-oneof.spec.ts::diff-schemas oneOf > removing the oneOf keyword (A->B)",
    ],
    docs: [{ oneOf: [{ type: "string" }, { type: "number" }] }, { type: "string" }],
    expect: [["oneOf/1", "remove", "B", 1]],
  },
  {
    id: "AD-COMBINATORS-080",
    title: "oneOf schema",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-oneof.spec.ts::diff-schemas oneOf > removing the oneOf keyword (B->A)",
    ],
    docs: [{ type: "string" }, { oneOf: [{ type: "string" }, { type: "number" }] }],
    expect: [["oneOf/1", "add", "N", 1]],
  },
  {
    id: "AD-COMBINATORS-081",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-oneof.spec.ts::diff-schemas oneOf > type to equivalent oneOf for that type (A->B)",
    ],
    docs: [{ type: "string" }, { oneOf: [{ type: "string" }] }],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-082",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-oneof.spec.ts::diff-schemas oneOf > type to equivalent oneOf for that type (B->A)",
    ],
    docs: [{ oneOf: [{ type: "string" }] }, { type: "string" }],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-083",
    title: "possible value `delta` in Request Body content (application/json) (+64 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/contract_effect_test.go::TestSharedDisjointBranches#1",
      "cmx:libopenapi:what-changed/model/contract_effect_test.go::TestSharedDisjointBranches#2",
      "cmx:libopenapi:what-changed/model/contract_effect_test.go::TestTypeUnionEvidence#1",
      "cmx:libopenapi:what-changed/model/contract_effect_test.go::TestTypeUnionEvidence#2",
      "cmx:libopenapi:what-changed/model/contract_effect_test.go::TestTypeUnionEvidence#3",
      "cmx:libopenapi:what-changed/model/contract_effect_test.go::TestTypeUnionEvidence#4",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestCoverNeedsStableIndependentValidation#1",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestCoverNeedsStableIndependentValidation#2",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestCoverNeedsStableIndependentValidation#3",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestCoverNeedsStableIndependentValidation#4",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestDirectFieldUnderUnevaluatedProperties#1",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestDirectFieldUnderUnevaluatedProperties#2",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestDisjointScalarInOverlappingObjectUnion#1",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestDisjointScalarInOverlappingObjectUnion#2",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestEnumMemberLocalConjunctionAndOuterGuard",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberWitnessAccountsForSiblingCoverage#1",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberWitnessAccountsForSiblingCoverage#10",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberWitnessAccountsForSiblingCoverage#11",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberWitnessAccountsForSiblingCoverage#12",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberWitnessAccountsForSiblingCoverage#2",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberWitnessAccountsForSiblingCoverage#3",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberWitnessAccountsForSiblingCoverage#4",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberWitnessAccountsForSiblingCoverage#5",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberWitnessAccountsForSiblingCoverage#6",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberWitnessAccountsForSiblingCoverage#7",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberWitnessAccountsForSiblingCoverage#8",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberWitnessAccountsForSiblingCoverage#9",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#1",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#10",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#11",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#12",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#13",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#14",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#2",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#29",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#30",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#9",
    ],
    notes: [
      "RC-conv-enum-added-response-risky",
      "RC-harness-empty-expectation",
      "ISSUE-460",
      "POLICY-160",
      "ISSUE-476",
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
          "/ember": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                },
              },
            },
          },
          "/indigo": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Jasper" } } },
                },
              },
            },
          },
          "/kestrel": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Lagoon" } } },
                },
              },
            },
          },
          "/maple": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Nectar" } } },
                },
              },
            },
          },
          "/onyx": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Pepper" } } },
                },
              },
            },
          },
          "/quartz": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Raven" } } } },
            },
          },
          "/umber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Velvet" } } } },
            },
          },
          "/zephyr": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Acorn" } } } },
            },
          },
          "/dahlia": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Egret" } } } },
            },
          },
          "/hazel": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Iris" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Iris" } } },
                },
              },
            },
          },
          "/mango": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Nutmeg" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Nutmeg" } } },
                },
              },
            },
          },
          "/radish": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Sage" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Sage" } } },
                },
              },
            },
          },
          "/tulip": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Vanilla" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Vanilla" } } },
                },
              },
            },
          },
          "/walnut": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Yucca" } } } },
            },
          },
          "/alder": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      anyOf: [
                        { $ref: "#/components/schemas/Bramble" },
                        { type: "object", properties: { clover: { enum: ["elm", "quail"] }, id: { type: "integer" } } },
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
                        anyOf: [
                          { $ref: "#/components/schemas/Bramble" },
                          {
                            type: "object",
                            properties: { clover: { enum: ["elm", "quail"] }, id: { type: "integer" } },
                          },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/fern": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Grove" }, {}] } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Grove" }, {}] } } },
                },
              },
            },
          },
          "/knoll": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      anyOf: [
                        { $ref: "#/components/schemas/Larch" },
                        { type: "object", properties: { moss: { enum: ["oak", "robin"] } } },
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
                        anyOf: [
                          { $ref: "#/components/schemas/Larch" },
                          { type: "object", properties: { moss: { enum: ["oak", "robin"] } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/pine": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Reed" }, {}] } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Reed" }, {}] } } },
                },
              },
            },
          },
          "/wren": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Aspen" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Aspen" } } },
                },
              },
            },
          },
          "/badger": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Comet" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Comet" } } },
                },
              },
            },
          },
          "/dingo": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Falcon" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Falcon" } } },
                },
              },
            },
          },
          "/heron": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ibis" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Ibis" } } },
                },
              },
            },
          },
          "/koala": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Lemur" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Lemur" } } },
                },
              },
            },
          },
          "/newt": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Otter" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Otter" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: { oneOf: [{ enum: ["cedar"] }, {}] },
            Fable: { anyOf: [{ enum: ["garnet"] }, { type: "integer" }] },
            Jasper: { type: "string" },
            Lagoon: { type: ["string", "boolean"] },
            Nectar: { type: "string", enum: ["A"] },
            Pepper: { type: ["string", "boolean"], enum: ["A"] },
            Raven: { anyOf: [{ $ref: "#/components/schemas/Saffron" }, { $ref: "#/components/schemas/Saffron" }] },
            Saffron: { properties: { timber: { enum: ["a"] } } },
            Velvet: { oneOf: [{ $ref: "#/components/schemas/Willow" }, { $ref: "#/components/schemas/Willow" }] },
            Willow: { properties: { yarrow: { enum: ["a"] } } },
            Acorn: { anyOf: [{ $ref: "#/components/schemas/Basil" }, { properties: { cobalt: { enum: ["a"] } } }] },
            Basil: { properties: { cobalt: { enum: ["a"] } } },
            Egret: { oneOf: [{ $ref: "#/components/schemas/Fennel" }, { properties: { ginger: { enum: ["a"] } } }] },
            Fennel: { properties: { ginger: { enum: ["a"] } } },
            Iris: { unevaluatedProperties: false, properties: { juniper: { enum: ["kelp"] } } },
            Nutmeg: { unevaluatedProperties: false, properties: { olive: { enum: ["peach", "quince"] } } },
            Sage: { anyOf: [{ type: "string" }, { type: "object" }, { type: "object" }] },
            Vanilla: {
              oneOf: [{ type: "string" }, { type: "object", required: ["name"] }, { type: "object", required: ["id"] }],
            },
            Yucca: { maxLength: 1, allOf: [{ oneOf: [{ enum: ["A"] }, {}] }] },
            Bramble: {
              type: "object",
              properties: { clover: { enum: ["dune", "elm"] }, id: { type: "integer" } },
              required: ["id"],
            },
            Grove: { properties: { heath: { enum: ["islet", "jade"] } } },
            Larch: { type: "object", additionalProperties: false, properties: { moss: { enum: ["nettle", "oak"] } } },
            Reed: { additionalProperties: false, properties: { sorrel: { enum: ["thistle", "vine"] } } },
            Aspen: { oneOf: [{ enum: ["A"] }, {}] },
            Comet: { oneOf: [{ enum: ["A", "B"] }, {}] },
            Falcon: { oneOf: [{ maxLength: 1, enum: ["A"] }, {}] },
            Ibis: { oneOf: [{ maxLength: 1, enum: ["A", "JACKAL"] }, {}] },
            Lemur: { oneOf: [{ readOnly: false, enum: ["A"] }, { "x-marten": 1 }] },
            Otter: { oneOf: [{ readOnly: false, enum: ["A", "B"] }, { "x-panda": 1 }] },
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
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } },
                },
              },
            },
          },
          "/ember": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                },
              },
            },
          },
          "/indigo": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Jasper" } } },
                },
              },
            },
          },
          "/kestrel": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Lagoon" } } },
                },
              },
            },
          },
          "/maple": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Nectar" } } },
                },
              },
            },
          },
          "/onyx": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Pepper" } } },
                },
              },
            },
          },
          "/quartz": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Raven" } } } },
            },
          },
          "/umber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Velvet" } } } },
            },
          },
          "/zephyr": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Acorn" } } } },
            },
          },
          "/dahlia": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Egret" } } } },
            },
          },
          "/hazel": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Iris" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Iris" } } },
                },
              },
            },
          },
          "/mango": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Nutmeg" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Nutmeg" } } },
                },
              },
            },
          },
          "/radish": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Sage" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Sage" } } },
                },
              },
            },
          },
          "/tulip": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Vanilla" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Vanilla" } } },
                },
              },
            },
          },
          "/walnut": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Yucca" } } } },
            },
          },
          "/alder": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      anyOf: [
                        { $ref: "#/components/schemas/Bramble" },
                        { type: "object", properties: { clover: { enum: ["elm", "quail"] }, id: { type: "integer" } } },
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
                        anyOf: [
                          { $ref: "#/components/schemas/Bramble" },
                          {
                            type: "object",
                            properties: { clover: { enum: ["elm", "quail"] }, id: { type: "integer" } },
                          },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/fern": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Grove" }, {}] } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Grove" }, {}] } } },
                },
              },
            },
          },
          "/knoll": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      anyOf: [
                        { $ref: "#/components/schemas/Larch" },
                        { type: "object", properties: { moss: { enum: ["oak", "robin"] } } },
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
                        anyOf: [
                          { $ref: "#/components/schemas/Larch" },
                          { type: "object", properties: { moss: { enum: ["oak", "robin"] } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/pine": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Reed" }, {}] } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Reed" }, {}] } } },
                },
              },
            },
          },
          "/wren": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Aspen" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Aspen" } } },
                },
              },
            },
          },
          "/badger": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Comet" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Comet" } } },
                },
              },
            },
          },
          "/dingo": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Falcon" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Falcon" } } },
                },
              },
            },
          },
          "/heron": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ibis" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Ibis" } } },
                },
              },
            },
          },
          "/koala": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Lemur" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Lemur" } } },
                },
              },
            },
          },
          "/newt": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Otter" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Otter" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: { oneOf: [{ enum: ["cedar", "delta"] }, {}] },
            Fable: { anyOf: [{ enum: ["garnet", "harbor"] }, { type: "integer" }] },
            Jasper: { type: ["string", "boolean"] },
            Lagoon: { type: "string" },
            Nectar: { type: ["string", "boolean"], enum: ["A"] },
            Pepper: { type: "string", enum: ["A"] },
            Raven: { anyOf: [{ $ref: "#/components/schemas/Saffron" }, { $ref: "#/components/schemas/Saffron" }] },
            Saffron: { properties: { timber: { enum: ["b"] } } },
            Velvet: { oneOf: [{ $ref: "#/components/schemas/Willow" }, { $ref: "#/components/schemas/Willow" }] },
            Willow: { properties: { yarrow: { enum: ["b"] } } },
            Acorn: { anyOf: [{ $ref: "#/components/schemas/Basil" }, { properties: { cobalt: { enum: ["b"] } } }] },
            Basil: { properties: { cobalt: { enum: ["b"] } } },
            Egret: { oneOf: [{ $ref: "#/components/schemas/Fennel" }, { properties: { ginger: { enum: ["b"] } } }] },
            Fennel: { properties: { ginger: { enum: ["b"] } } },
            Iris: { unevaluatedProperties: false, properties: { juniper: { enum: ["kelp", "lilac"] } } },
            Nutmeg: { unevaluatedProperties: false, properties: { olive: { enum: ["peach"] } } },
            Sage: { anyOf: [{ type: "integer" }, { type: "object" }, { type: "object" }] },
            Vanilla: {
              oneOf: [
                { type: "integer" },
                { type: "object", required: ["name"] },
                { type: "object", required: ["id"] },
              ],
            },
            Yucca: { maxLength: 1, allOf: [{ oneOf: [{ enum: ["A", "ZINNIA"] }, {}] }] },
            Bramble: {
              type: "object",
              properties: { clover: { enum: ["dune"] }, id: { type: "integer" } },
              required: ["id"],
            },
            Grove: { properties: { heath: { enum: ["islet"] } } },
            Larch: { type: "object", additionalProperties: false, properties: { moss: { enum: ["nettle"] } } },
            Reed: { additionalProperties: false, properties: { sorrel: { enum: ["thistle"] } } },
            Aspen: { oneOf: [{ enum: ["A", "B"] }, {}] },
            Comet: { oneOf: [{ enum: ["A"] }, {}] },
            Falcon: { oneOf: [{ maxLength: 1, enum: ["A", "GECKO"] }, {}] },
            Ibis: { oneOf: [{ maxLength: 1, enum: ["A"] }, {}] },
            Lemur: { oneOf: [{ readOnly: false, enum: ["A", "B"] }, { "x-marten": 1 }] },
            Otter: { oneOf: [{ readOnly: false, enum: ["A"] }, { "x-panda": 1 }] },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/requestBody/content/application~1json/schema/oneOf/0/enum/1", "add", "N", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema/oneOf/0/enum/1", "add", "R", 1],
      ["paths/~1ember/post/requestBody/content/application~1json/schema/anyOf/0/enum/1", "add", "N", 1],
      ["paths/~1ember/post/responses/200/content/application~1json/schema/anyOf/0/enum/1", "add", "R", 1],
      ["paths/~1indigo/post/responses/200/content/application~1json/schema/type/1", "add", "B", 1],
      ["paths/~1kestrel/post/responses/200/content/application~1json/schema/type/1", "remove", "N", 1],
      [
        "paths/~1quartz/post/requestBody/content/application~1json/schema/anyOf/0/properties/timber/enum/0",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1quartz/post/requestBody/content/application~1json/schema/anyOf/1/properties/timber/enum/0",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1umber/post/requestBody/content/application~1json/schema/oneOf/0/properties/yarrow/enum/0",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1umber/post/requestBody/content/application~1json/schema/oneOf/1/properties/yarrow/enum/0",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1zephyr/post/requestBody/content/application~1json/schema/anyOf/0/properties/cobalt/enum/0",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1zephyr/post/requestBody/content/application~1json/schema/anyOf/1/properties/cobalt/enum/0",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1dahlia/post/requestBody/content/application~1json/schema/oneOf/0/properties/ginger/enum/0",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1dahlia/post/requestBody/content/application~1json/schema/oneOf/1/properties/ginger/enum/0",
        "replace",
        "B",
        1,
      ],
      ["paths/~1hazel/post/requestBody/content/application~1json/schema/properties/juniper/enum/1", "add", "N", 1],
      ["paths/~1hazel/post/responses/200/content/application~1json/schema/properties/juniper/enum/1", "add", "R", 1],
      ["paths/~1mango/post/requestBody/content/application~1json/schema/properties/olive/enum/1", "remove", "B", 1],
      ["paths/~1mango/post/responses/200/content/application~1json/schema/properties/olive/enum/1", "remove", "N", 1],
      ["paths/~1radish/post/requestBody/content/application~1json/schema/anyOf/0/type", "replace", "B", 1],
      ["paths/~1radish/post/responses/200/content/application~1json/schema/anyOf/0/type", "replace", "B", 1],
      [
        "paths/~1fern/post/requestBody/content/application~1json/schema/oneOf/0/properties/heath/enum/1",
        "remove",
        "B",
        1,
      ],
      [
        "paths/~1fern/post/responses/200/content/application~1json/schema/oneOf/0/properties/heath/enum/1",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1pine/post/requestBody/content/application~1json/schema/oneOf/0/properties/sorrel/enum/1",
        "remove",
        "B",
        1,
      ],
      [
        "paths/~1pine/post/responses/200/content/application~1json/schema/oneOf/0/properties/sorrel/enum/1",
        "remove",
        "N",
        1,
      ],
      ["paths/~1wren/post/requestBody/content/application~1json/schema/oneOf/0/enum/1", "add", "N", 1],
      ["paths/~1wren/post/responses/200/content/application~1json/schema/oneOf/0/enum/1", "add", "R", 1],
      ["paths/~1badger/post/requestBody/content/application~1json/schema/oneOf/0/enum/1", "remove", "B", 1],
      ["paths/~1badger/post/responses/200/content/application~1json/schema/oneOf/0/enum/1", "remove", "N", 1],
      ["paths/~1koala/post/requestBody/content/application~1json/schema/oneOf/0/enum/1", "add", "N", 1],
      ["paths/~1koala/post/responses/200/content/application~1json/schema/oneOf/0/enum/1", "add", "R", 1],
      ["paths/~1newt/post/requestBody/content/application~1json/schema/oneOf/0/enum/1", "remove", "B", 1],
      ["paths/~1newt/post/responses/200/content/application~1json/schema/oneOf/0/enum/1", "remove", "N", 1],
      ["components/schemas/Birch/oneOf/0/enum/1", "add", "R", 1],
      ["components/schemas/Fable/anyOf/0/enum/1", "add", "R", 1],
      ["components/schemas/Jasper/type/1", "add", "B", 1],
      ["components/schemas/Lagoon/type/1", "remove", "N", 1],
      ["components/schemas/Nectar/type/1", "add", "A", 1],
      ["components/schemas/Pepper/type/1", "remove", "A", 1],
      ["components/schemas/Saffron/properties/timber/enum/0", "replace", "B", 1],
      ["components/schemas/Willow/properties/yarrow/enum/0", "replace", "B", 1],
      ["components/schemas/Acorn/anyOf/1/properties/cobalt/enum/0", "replace", "B", 1],
      ["components/schemas/Basil/properties/cobalt/enum/0", "replace", "B", 1],
      ["components/schemas/Egret/oneOf/1/properties/ginger/enum/0", "replace", "B", 1],
      ["components/schemas/Fennel/properties/ginger/enum/0", "replace", "B", 1],
      ["components/schemas/Iris/properties/juniper/enum/1", "add", "R", 1],
      ["components/schemas/Nutmeg/properties/olive/enum/1", "remove", "B", 1],
      ["components/schemas/Sage/anyOf/0/type", "replace", "B", 1],
      ["components/schemas/Vanilla/oneOf/0/type", "replace", "B", 1],
      ["components/schemas/Yucca/oneOf/0/enum/1", "add", "A", 1],
      ["components/schemas/Bramble/properties/clover/enum/1", "remove", "B", 1],
      ["components/schemas/Grove/properties/heath/enum/1", "remove", "B", 1],
      ["components/schemas/Larch/properties/moss/enum/1", "remove", "B", 1],
      ["components/schemas/Reed/properties/sorrel/enum/1", "remove", "B", 1],
      ["components/schemas/Aspen/oneOf/0/enum/1", "add", "R", 1],
      ["components/schemas/Comet/oneOf/0/enum/1", "remove", "B", 1],
      ["components/schemas/Falcon/oneOf/0/enum/1", "add", "A", 1],
      ["components/schemas/Ibis/oneOf/0/enum/1", "remove", "A", 1],
      ["components/schemas/Lemur/oneOf/0/enum/1", "add", "R", 1],
      ["components/schemas/Otter/oneOf/0/enum/1", "remove", "B", 1],
      ["paths/~1tulip/post/requestBody/content/application~1json/schema/oneOf/0/type", "replace", "B", 1],
      ["paths/~1tulip/post/responses/200/content/application~1json/schema/oneOf/0/type", "replace", "B", 1],
      [
        "paths/~1alder/post/requestBody/content/application~1json/schema/anyOf/0/properties/clover/enum/1",
        "remove",
        "B",
        1,
      ],
      [
        "paths/~1alder/post/responses/200/content/application~1json/schema/anyOf/0/properties/clover/enum/1",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1knoll/post/requestBody/content/application~1json/schema/anyOf/0/properties/moss/enum/1",
        "remove",
        "B",
        1,
      ],
      [
        "paths/~1knoll/post/responses/200/content/application~1json/schema/anyOf/0/properties/moss/enum/1",
        "remove",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-084",
    title: "nullable of `name` in Request Body content (application/json) (+75 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestCoveredOpenObjectField#1",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestCoveredOpenObjectField#2",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestCoveredOpenObjectField#3",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestNullableIndependentOfTypeReplacement#1",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestNullableIndependentOfTypeReplacement#2",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOpenUnionHasUncoveredValues#1",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOpenUnionHasUncoveredValues#2",
      "cmx:openapitools:Issue887Test.java::testAllOfArrayToDirectArrayAreEquals",
      "cmx:openapitools:Issue920Test.java::testAllOfArrayToDirectArrayDetectsChangedItemType",
      "cmx:oasdiff:checker/check_response_property_one_of_updated_test.go::TestResponsePropertyOneOfDescriptionOnlyChange",
      "cmx:oasdiff:checker/required_across_all_of_test.go::TestPropertyBecameOptionalAcrossAllOf/an allOf branch requires what another one declares",
      "cmx:oasdiff:checker/required_across_all_of_test.go::TestPropertyBecameRequiredAcrossAllOf/an allOf branch requires what another one declares",
      "cmx:oasdiff:checker/required_across_all_of_test.go::TestRequirementKeptByAllOfSibling/base to revision",
      "cmx:oasdiff:data/cases::all-of/required-property-added-across-all-of",
      "cmx:oasdiff:data/cases::all-of/required-property-became-read-only-across-all-of",
      "oasdiff:request-property-became-optional",
      "oasdiff:response-property-became-optional",
      "oasdiff:request-header-property-became-required",
      "oasdiff:request-property-became-required",
      "oasdiff:response-property-became-required",
      "oasdiff:new-required-request-header-property",
      "oasdiff:new-required-request-property",
      "oasdiff:response-required-property-added",
      "oasdiff:request-required-property-became-read-only",
      "oasdiff:response-required-property-became-read-only",
    ],
    notes: [
      "CONV-component-declaration-reported",
      "RC-conv-annotation-only",
      "RC-tool-oasdiff-allof-disclaimer-cap",
      "RC-conv-allof-sibling-requirement",
      "RC-conv-readonly-request",
      "ISSUE-478",
    ],
    docs: [
      {
        openapi: "3.0.3",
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
          "/delta": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } },
                },
              },
            },
          },
          "/garnet": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Harbor" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Harbor" } } },
                },
              },
            },
          },
          "/jasper": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } },
                },
              },
            },
          },
          "/lagoon": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Maple" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Maple" } } },
                },
              },
            },
          },
          "/nectar": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Onyx" } } },
                },
              },
            },
          },
          "/quartz": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Raven" } } },
                },
              },
            },
          },
          "/velvet": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Willow" } } },
                },
              },
            },
          },
          "/basil": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Cobalt" } } },
                },
              },
            },
          },
          "/hazel": {
            post: {
              parameters: [
                { name: "iris", in: "query", schema: { allOf: [{}, { required: ["name", "juniper"] }] } },
                { name: "X-Options", in: "header", schema: { allOf: [{}, { required: ["name", "juniper"] }] } },
              ],
              requestBody: {
                content: {
                  "application/json": {
                    schema: { allOf: [{ $ref: "#/components/schemas/Kelp" }, { required: ["name", "juniper"] }] },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { allOf: [{ $ref: "#/components/schemas/Kelp" }, { required: ["name", "juniper"] }] },
                    },
                  },
                },
              },
            },
          },
          "/lilac": {
            post: {
              parameters: [
                { name: "mango", in: "query", schema: { allOf: [{}, { required: ["name"] }] } },
                { name: "X-Options", in: "header", schema: { allOf: [{}, { required: ["name"] }] } },
              ],
              requestBody: {
                content: {
                  "application/json": {
                    schema: { allOf: [{ $ref: "#/components/schemas/Nutmeg" }, { required: ["name"] }] },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { allOf: [{ $ref: "#/components/schemas/Nutmeg" }, { required: ["name"] }] },
                    },
                  },
                },
              },
            },
          },
          "/peach": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { allOf: [{}, { $ref: "#/components/schemas/B" }] } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { allOf: [{ $ref: "#/components/schemas/A" }, { $ref: "#/components/schemas/B" }] },
                    },
                  },
                },
              },
            },
          },
          "/quince": {
            post: {
              parameters: [
                {
                  name: "radish",
                  in: "query",
                  schema: { allOf: [{ $ref: "#/components/schemas/Sage" }, { $ref: "#/components/schemas/Required" }] },
                },
                {
                  name: "X-Options",
                  in: "header",
                  schema: { allOf: [{ $ref: "#/components/schemas/Sage" }, { $ref: "#/components/schemas/Required" }] },
                },
              ],
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      allOf: [{ $ref: "#/components/schemas/Sage" }, { $ref: "#/components/schemas/Required" }],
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
                        allOf: [{ $ref: "#/components/schemas/Sage" }, { $ref: "#/components/schemas/Required" }],
                      },
                    },
                  },
                },
              },
            },
          },
          "/vanilla": {
            post: {
              parameters: [
                { name: "walnut", in: "query", schema: { allOf: [{ $ref: "#/components/schemas/Yucca" }, {}] } },
                { name: "X-Options", in: "header", schema: { allOf: [{ $ref: "#/components/schemas/Yucca" }, {}] } },
              ],
              requestBody: {
                content: { "application/json": { schema: { allOf: [{ $ref: "#/components/schemas/Yucca" }, {}] } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { allOf: [{ $ref: "#/components/schemas/Yucca" }, {}] } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: { anyOf: [{ $ref: "#/components/schemas/Cedar" }, { properties: { name: { nullable: false } } }] },
            Cedar: { properties: { name: { nullable: false } } },
            Ember: {
              anyOf: [
                { $ref: "#/components/schemas/Fable" },
                { properties: { name: { nullable: true, writeOnly: true } } },
              ],
            },
            Fable: { properties: { name: { nullable: true, writeOnly: true } } },
            Harbor: {
              anyOf: [
                { $ref: "#/components/schemas/Indigo" },
                { properties: { name: { maxLength: 30, nullable: true } } },
              ],
            },
            Indigo: { properties: { name: { maxLength: 30 } } },
            Kestrel: { type: "string", nullable: true },
            Maple: { type: "integer", nullable: false },
            Onyx: { anyOf: [{}, {}, { $ref: "#/components/schemas/Pepper" }] },
            Pepper: { properties: { name: { nullable: true } } },
            Raven: { properties: { saffron: { allOf: [{ $ref: "#/components/schemas/Timber" }] } } },
            Timber: { type: "array", items: { type: "object", properties: { value: { type: "string" } } } },
            Willow: { properties: { yarrow: { allOf: [{ $ref: "#/components/schemas/Zephyr" }] } } },
            Zephyr: { type: "array", items: { type: "object", properties: { value: { type: "integer" } } } },
            Dahlia: { properties: { egret: { description: "Text 3" } } },
            Fennel: { properties: { egret: { description: "Text 3" } } },
            Cobalt: {
              allOf: [
                {},
                {
                  properties: {
                    ginger: {
                      oneOf: [
                        { items: { $ref: "#/components/schemas/Dahlia" } },
                        { items: { $ref: "#/components/schemas/Fennel" } },
                      ],
                    },
                  },
                },
              ],
            },
            Kelp: { properties: { juniper: {} } },
            Nutmeg: {},
            A: { required: ["name"], properties: { name: {} } },
            B: { required: ["name"] },
            Sage: { properties: {} },
            Required: { required: ["name"] },
            Yucca: { properties: { name: {} } },
          },
        },
      },
      {
        openapi: "3.0.3",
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
          "/delta": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } },
                },
              },
            },
          },
          "/garnet": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Harbor" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Harbor" } } },
                },
              },
            },
          },
          "/jasper": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } },
                },
              },
            },
          },
          "/lagoon": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Maple" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Maple" } } },
                },
              },
            },
          },
          "/nectar": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Onyx" } } },
                },
              },
            },
          },
          "/quartz": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Raven" } } },
                },
              },
            },
          },
          "/velvet": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Willow" } } },
                },
              },
            },
          },
          "/basil": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Cobalt" } } },
                },
              },
            },
          },
          "/hazel": {
            post: {
              parameters: [
                { name: "iris", in: "query", schema: { allOf: [{}, { required: ["name"] }] } },
                { name: "X-Options", in: "header", schema: { allOf: [{}, { required: ["name"] }] } },
              ],
              requestBody: {
                content: {
                  "application/json": {
                    schema: { allOf: [{ $ref: "#/components/schemas/Kelp" }, { required: ["name"] }] },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { allOf: [{ $ref: "#/components/schemas/Kelp" }, { required: ["name"] }] },
                    },
                  },
                },
              },
            },
          },
          "/lilac": {
            post: {
              parameters: [
                { name: "mango", in: "query", schema: { allOf: [{}, { required: ["name", "olive"] }] } },
                { name: "X-Options", in: "header", schema: { allOf: [{}, { required: ["name", "olive"] }] } },
              ],
              requestBody: {
                content: {
                  "application/json": {
                    schema: { allOf: [{ $ref: "#/components/schemas/Nutmeg" }, { required: ["name", "olive"] }] },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { allOf: [{ $ref: "#/components/schemas/Nutmeg" }, { required: ["name", "olive"] }] },
                    },
                  },
                },
              },
            },
          },
          "/peach": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { allOf: [{}, { $ref: "#/components/schemas/B" }] } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { allOf: [{ $ref: "#/components/schemas/A" }, { $ref: "#/components/schemas/B" }] },
                    },
                  },
                },
              },
            },
          },
          "/quince": {
            post: {
              parameters: [
                {
                  name: "radish",
                  in: "query",
                  schema: { allOf: [{ $ref: "#/components/schemas/Sage" }, { $ref: "#/components/schemas/Required" }] },
                },
                {
                  name: "X-Options",
                  in: "header",
                  schema: { allOf: [{ $ref: "#/components/schemas/Sage" }, { $ref: "#/components/schemas/Required" }] },
                },
              ],
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      allOf: [{ $ref: "#/components/schemas/Sage" }, { $ref: "#/components/schemas/Required" }],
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
                        allOf: [{ $ref: "#/components/schemas/Sage" }, { $ref: "#/components/schemas/Required" }],
                      },
                    },
                  },
                },
              },
            },
          },
          "/vanilla": {
            post: {
              parameters: [
                { name: "walnut", in: "query", schema: { allOf: [{ $ref: "#/components/schemas/Yucca" }, {}] } },
                { name: "X-Options", in: "header", schema: { allOf: [{ $ref: "#/components/schemas/Yucca" }, {}] } },
              ],
              requestBody: {
                content: { "application/json": { schema: { allOf: [{ $ref: "#/components/schemas/Yucca" }, {}] } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { allOf: [{ $ref: "#/components/schemas/Yucca" }, {}] } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: { anyOf: [{ $ref: "#/components/schemas/Cedar" }, { properties: { name: { nullable: true } } }] },
            Cedar: { properties: { name: { nullable: true } } },
            Ember: { anyOf: [{ $ref: "#/components/schemas/Fable" }, { properties: { name: { nullable: false } } }] },
            Fable: { properties: { name: { nullable: false } } },
            Harbor: {
              anyOf: [
                { $ref: "#/components/schemas/Indigo" },
                { properties: { name: { maxLength: 50, nullable: true, writeOnly: true } } },
              ],
            },
            Indigo: { properties: { name: { maxLength: 50, writeOnly: true } } },
            Kestrel: { type: "integer", nullable: false },
            Maple: { type: "string", nullable: true },
            Onyx: { anyOf: [{}, {}, { $ref: "#/components/schemas/Pepper" }] },
            Pepper: { properties: { name: { nullable: false } } },
            Raven: { properties: { saffron: { type: "array", items: { $ref: "#/components/schemas/Umber" } } } },
            Umber: { type: "object", properties: { value: { type: "string" } } },
            Willow: { properties: { yarrow: { type: "array", items: { $ref: "#/components/schemas/Acorn" } } } },
            Acorn: { type: "object", properties: { value: { type: "string" } } },
            Dahlia: { properties: { egret: { description: "Text 4" } } },
            Fennel: { properties: { egret: { description: "Text 4" } } },
            Cobalt: {
              allOf: [
                {},
                {
                  properties: {
                    ginger: {
                      oneOf: [
                        { items: { $ref: "#/components/schemas/Dahlia" } },
                        { items: { $ref: "#/components/schemas/Fennel" } },
                      ],
                    },
                  },
                },
              ],
            },
            Kelp: { properties: { juniper: {} } },
            Nutmeg: {},
            A: { properties: { name: {} } },
            B: { required: ["name"] },
            Sage: { properties: { tulip: { type: "integer" } } },
            Required: { required: ["name", "tulip"] },
            Yucca: { properties: { name: { readOnly: true } } },
          },
        },
      },
    ],
    expect: [
      [
        "paths/~1amber/post/requestBody/content/application~1json/schema/anyOf/0/properties/name/nullable",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1amber/post/requestBody/content/application~1json/schema/anyOf/1/properties/name/nullable",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1amber/post/responses/200/content/application~1json/schema/anyOf/0/properties/name/nullable",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1amber/post/responses/200/content/application~1json/schema/anyOf/1/properties/name/nullable",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1delta/post/requestBody/content/application~1json/schema/anyOf/0/properties/name/writeOnly",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1delta/post/requestBody/content/application~1json/schema/anyOf/0/properties/name/nullable",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1delta/post/requestBody/content/application~1json/schema/anyOf/1/properties/name/writeOnly",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1delta/post/requestBody/content/application~1json/schema/anyOf/1/properties/name/nullable",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1delta/post/responses/200/content/application~1json/schema/anyOf/0/properties/name/writeOnly",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1delta/post/responses/200/content/application~1json/schema/anyOf/0/properties/name/nullable",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1delta/post/responses/200/content/application~1json/schema/anyOf/1/properties/name/writeOnly",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1delta/post/responses/200/content/application~1json/schema/anyOf/1/properties/name/nullable",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1garnet/post/requestBody/content/application~1json/schema/anyOf/0/properties/name/maxLength",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1garnet/post/requestBody/content/application~1json/schema/anyOf/0/properties/name/writeOnly",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1garnet/post/requestBody/content/application~1json/schema/anyOf/1/properties/name/maxLength",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1garnet/post/requestBody/content/application~1json/schema/anyOf/1/properties/name/writeOnly",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1garnet/post/responses/200/content/application~1json/schema/anyOf/0/properties/name/maxLength",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1garnet/post/responses/200/content/application~1json/schema/anyOf/0/properties/name/writeOnly",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1garnet/post/responses/200/content/application~1json/schema/anyOf/1/properties/name/maxLength",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1garnet/post/responses/200/content/application~1json/schema/anyOf/1/properties/name/writeOnly",
        "add",
        "N",
        1,
      ],
      ["paths/~1jasper/post/requestBody/content/application~1json/schema/type", "replace", "B", 1],
      ["paths/~1jasper/post/requestBody/content/application~1json/schema/nullable", "replace", "B", 1],
      ["paths/~1jasper/post/responses/200/content/application~1json/schema/type", "replace", "B", 1],
      ["paths/~1jasper/post/responses/200/content/application~1json/schema/nullable", "replace", "N", 1],
      ["paths/~1lagoon/post/requestBody/content/application~1json/schema/type", "replace", "B", 1],
      ["paths/~1lagoon/post/requestBody/content/application~1json/schema/nullable", "replace", "N", 1],
      ["paths/~1lagoon/post/responses/200/content/application~1json/schema/type", "replace", "B", 1],
      ["paths/~1lagoon/post/responses/200/content/application~1json/schema/nullable", "replace", "B", 1],
      [
        "paths/~1nectar/post/responses/200/content/application~1json/schema/anyOf/2/properties/name/nullable",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1velvet/get/responses/200/content/application~1json/schema/properties/yarrow/items/properties/value/type",
        "replace",
        "B",
        1,
      ],
      ["paths/~1hazel/post/parameters/0/schema/required/1", "remove", "N", 1],
      ["paths/~1hazel/post/parameters/1/schema/required/1", "remove", "N", 1],
      ["paths/~1hazel/post/requestBody/content/application~1json/schema/required/1", "remove", "N", 1],
      ["paths/~1hazel/post/responses/200/content/application~1json/schema/required/1", "remove", "R", 1],
      ["paths/~1lilac/post/parameters/0/schema/required/1", "add", "B", 1],
      ["paths/~1lilac/post/parameters/1/schema/required/1", "add", "B", 1],
      ["paths/~1lilac/post/requestBody/content/application~1json/schema/required/1", "add", "B", 1],
      ["paths/~1lilac/post/responses/200/content/application~1json/schema/required/1", "add", "N", 1],
      ["paths/~1quince/post/parameters/0/schema/properties/tulip", "add", "B", 1],
      ["paths/~1quince/post/parameters/0/schema/required/1", "add", "B", 1],
      ["paths/~1quince/post/parameters/1/schema/properties/tulip", "add", "B", 1],
      ["paths/~1quince/post/parameters/1/schema/required/1", "add", "B", 1],
      ["paths/~1quince/post/requestBody/content/application~1json/schema/properties/tulip", "add", "B", 1],
      ["paths/~1quince/post/requestBody/content/application~1json/schema/required/1", "add", "B", 1],
      ["paths/~1quince/post/responses/200/content/application~1json/schema/properties/tulip", "add", "N", 1],
      ["paths/~1quince/post/responses/200/content/application~1json/schema/required/1", "add", "N", 1],
      ["paths/~1vanilla/post/parameters/0/schema/properties/name/readOnly", "add", "B", 1],
      ["paths/~1vanilla/post/parameters/1/schema/properties/name/readOnly", "add", "B", 1],
      ["paths/~1vanilla/post/requestBody/content/application~1json/schema/properties/name/readOnly", "add", "B", 1],
      ["paths/~1vanilla/post/responses/200/content/application~1json/schema/properties/name/readOnly", "add", "N", 1],
      ["components/schemas/Timber", "remove", "U", 1],
      ["components/schemas/Zephyr", "remove", "U", 1],
      ["components/schemas/Birch/anyOf/1/properties/name/nullable", "replace", "B", 1],
      ["components/schemas/Cedar/properties/name/nullable", "replace", "B", 1],
      ["components/schemas/Ember/anyOf/1/properties/name/writeOnly", "remove", "N", 1],
      ["components/schemas/Ember/anyOf/1/properties/name/nullable", "replace", "B", 1],
      ["components/schemas/Fable/properties/name/writeOnly", "remove", "N", 1],
      ["components/schemas/Fable/properties/name/nullable", "replace", "B", 1],
      ["components/schemas/Harbor/anyOf/1/properties/name/maxLength", "replace", "B", 1],
      ["components/schemas/Harbor/anyOf/1/properties/name/writeOnly", "add", "N", 1],
      ["components/schemas/Indigo/properties/name/maxLength", "replace", "B", 1],
      ["components/schemas/Indigo/properties/name/writeOnly", "add", "N", 1],
      ["components/schemas/Kestrel/type", "replace", "B", 1],
      ["components/schemas/Kestrel/nullable", "replace", "B", 1],
      ["components/schemas/Maple/type", "replace", "B", 1],
      ["components/schemas/Maple/nullable", "replace", "B", 1],
      ["components/schemas/Pepper/properties/name/nullable", "replace", "N", 1],
      ["components/schemas/Willow/properties/yarrow/items/properties/value/type", "replace", "B", 1],
      ["components/schemas/Dahlia/properties/egret/description", "replace", "A", 1],
      ["components/schemas/Fennel/properties/egret/description", "replace", "A", 1],
      ["components/schemas/A/required/0", "remove", "A", 1],
      ["components/schemas/Sage/properties/tulip", "add", "N", 1],
      ["components/schemas/Required/required/1", "add", "B", 1],
      ["components/schemas/Yucca/properties/name/readOnly", "add", "B", 1],
      ["components/schemas/Umber", "add", "N", 1],
      ["components/schemas/Acorn", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-085",
    title: "nullable of `email` in schema component `Ember`",
    covers: [
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOptionalFieldThroughLiveAndDeletedResources#1",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOptionalFieldThroughLiveAndDeletedResources#2",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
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
          schemas: {
            Birch: { anyOf: [{ $ref: "#/components/schemas/Cedar" }, { $ref: "#/components/schemas/Delta" }] },
            Ember: { properties: { email: { nullable: true } } },
            Fable: { properties: { garnet: { enum: [true] } } },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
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
          schemas: {
            Birch: { anyOf: [{ $ref: "#/components/schemas/Cedar" }, { $ref: "#/components/schemas/Delta" }] },
            Ember: { properties: { email: { nullable: false } } },
            Fable: { properties: { garnet: { enum: [true] } } },
          },
        },
      },
    ],
    expect: [["components/schemas/Ember/properties/email/nullable", "replace", "U", 1]],
  },
  {
    id: "AD-COMBINATORS-086",
    title: "possible value `1` in Request Body content (application/json) (+64 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#15",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#16",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#17",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#18",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#19",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#20",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#21",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#22",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#23",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#24",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#25",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#26",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#27",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#28",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#3",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#4",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#5",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#6",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#7",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberAtEachUse#8",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestOverlappingEnumMemberSharedAcrossDifferentUnions",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestUnionProofRequiresSameInstance#1",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestUnionProofRequiresSameInstance#2",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestUnionProofRequiresSameInstance#3",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestWideUnionTracesOnlyEditedRoutes#1",
      "cmx:libopenapi:what-changed/model/discriminator_test.go::TestCompareDiscriminator_DefaultMappingAdded",
      "cmx:libopenapi:what-changed/model/schema_usage_test.go::TestRequiredDiscriminatorScope",
      "cmx:oasdiff:checker/nullable_wrapping_test.go::TestNullableWrapping_UntypedSchemaStopsAcceptingNull",
      "cmx:oasdiff:checker/required_across_all_of_test.go::TestPropertyBecameOptionalAcrossAllOf/a required list beside a $ref, which OpenAPI 3.1 has",
      "oasdiff:request-property-became-nullable",
      "oasdiff:request-property-became-not-nullable",
      "oasdiff:request-property-became-optional",
      "oasdiff:response-property-became-optional",
    ],
    notes: [
      "ISSUE-479",
      "RC-conv-enum-added-response-risky",
      "RC-harness-32-fields-in-31-wrapper",
      "ISSUE-460",
      "ISSUE-477",
      "POLICY-160",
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
          "/cedar": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                },
              },
            },
          },
          "/ember": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                },
              },
            },
          },
          "/garnet": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Harbor" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Harbor" } } },
                },
              },
            },
          },
          "/indigo": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Jasper" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Jasper" } } },
                },
              },
            },
          },
          "/kestrel": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Lagoon" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Lagoon" } } },
                },
              },
            },
          },
          "/maple": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Nectar" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Nectar" } } },
                },
              },
            },
          },
          "/onyx": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Pepper" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Pepper" } } },
                },
              },
            },
          },
          "/quartz": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Raven" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Raven" } } },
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
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Timber" } } },
                },
              },
            },
          },
          "/umber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Velvet" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Velvet" } } },
                },
              },
            },
          },
          "/willow": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Yarrow" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Yarrow" } } },
                },
              },
            },
          },
          "/zephyr": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Acorn" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Acorn" } } },
                },
              },
            },
          },
          "/basil": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Cobalt" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Cobalt" } } },
                },
              },
            },
          },
          "/dahlia": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Egret" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Egret" } } },
                },
              },
            },
          },
          "/fennel": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ginger" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Ginger" } } },
                },
              },
            },
          },
          "/hazel": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Iris" }, {}] } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Iris" }, {}] } } },
                },
              },
            },
          },
          "/juniper": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Kelp" } } } },
            },
          },
          "/mango": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Nutmeg" } } } },
            },
          },
          "/peach": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Quince" }, {}] } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Quince" }, {}] } } },
                },
              },
            },
          },
          "/radish": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Sage" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Sage" } } },
                },
              },
            },
          },
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
          "/walnut": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Yucca" } } },
                },
              },
            },
          },
          "/bramble": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Clover" } } } },
            },
          },
          "/islet": {
            post: {
              parameters: [
                { name: "jade", in: "query", schema: { required: ["name", "knoll"] } },
                { name: "X-Options", in: "header", schema: { required: ["name", "knoll"] } },
              ],
              requestBody: {
                content: {
                  "application/json": { schema: { $ref: "#/components/schemas/Larch", required: ["name", "knoll"] } },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { $ref: "#/components/schemas/Larch", required: ["name", "knoll"] } },
                  },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: { oneOf: [{ enum: ["A"] }, {}] },
            Delta: { oneOf: [{ enum: ["A", 1] }, {}] },
            Fable: { oneOf: [{ exclusiveMaximum: 1, enum: ["A"] }, {}] },
            Harbor: { oneOf: [{ exclusiveMaximum: 1, enum: ["A", 1] }, {}] },
            Jasper: { oneOf: [{ enum: ["A"] }, {}, { const: "B" }] },
            Lagoon: { oneOf: [{ enum: ["A", "B"] }, {}, { const: "B" }] },
            Nectar: { anyOf: [{ enum: ["A"] }, { type: "null" }] },
            Pepper: { anyOf: [{ enum: ["A", null] }, { type: "null" }] },
            Raven: { oneOf: [{ enum: ["A"] }, { allOf: [{}, {}] }] },
            Timber: { oneOf: [{ enum: ["A", "B"] }, { allOf: [{}, {}] }] },
            Velvet: { anyOf: [{ enum: ["A"] }, { enum: ["B"] }] },
            Yarrow: { anyOf: [{ enum: ["A", "B"] }, { enum: ["B"] }] },
            Acorn: { anyOf: [{ enum: ["A"] }, { enum: ["C"] }] },
            Cobalt: { anyOf: [{ enum: ["A", "B"] }, { enum: ["C"] }] },
            Egret: { oneOf: [{ enum: ["A"] }, {}] },
            Ginger: { oneOf: [{ enum: ["A", "é"] }, {}] },
            Iris: { enum: ["A"] },
            Kelp: { items: { oneOf: [{ enum: ["lilac"] }, {}] } },
            Nutmeg: { oneOf: [{ items: { oneOf: [{ enum: ["olive"] }, {}] } }, {}] },
            Quince: {},
            Sage: {
              properties: { id: { minLength: 1 }, payload: { anyOf: [{}, {}, { $ref: "#/components/schemas/Name" }] } },
            },
            Name: {},
            F: { discriminator: { propertyName: "tulip" } },
            Yucca: { required: ["name"] },
            Zinnia: { discriminator: { propertyName: "alder" } },
            Dune: { enum: ["user"] },
            Elm: { properties: { c: { $ref: "#/components/schemas/Dune" } } },
            Clover: {
              properties: {
                fern: { $ref: "#/components/schemas/Dune" },
                grove: { $ref: "#/components/schemas/Elm" },
                heath: { type: "string" },
              },
            },
            Larch: { properties: { knoll: {} } },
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
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } },
                },
              },
            },
          },
          "/cedar": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                },
              },
            },
          },
          "/ember": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                },
              },
            },
          },
          "/garnet": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Harbor" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Harbor" } } },
                },
              },
            },
          },
          "/indigo": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Jasper" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Jasper" } } },
                },
              },
            },
          },
          "/kestrel": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Lagoon" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Lagoon" } } },
                },
              },
            },
          },
          "/maple": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Nectar" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Nectar" } } },
                },
              },
            },
          },
          "/onyx": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Pepper" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Pepper" } } },
                },
              },
            },
          },
          "/quartz": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Raven" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Raven" } } },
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
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Timber" } } },
                },
              },
            },
          },
          "/umber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Velvet" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Velvet" } } },
                },
              },
            },
          },
          "/willow": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Yarrow" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Yarrow" } } },
                },
              },
            },
          },
          "/zephyr": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Acorn" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Acorn" } } },
                },
              },
            },
          },
          "/basil": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Cobalt" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Cobalt" } } },
                },
              },
            },
          },
          "/dahlia": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Egret" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Egret" } } },
                },
              },
            },
          },
          "/fennel": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ginger" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Ginger" } } },
                },
              },
            },
          },
          "/hazel": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Iris" }, {}] } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Iris" }, {}] } } },
                },
              },
            },
          },
          "/juniper": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Kelp" } } } },
            },
          },
          "/mango": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Nutmeg" } } } },
            },
          },
          "/peach": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Quince" }, {}] } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Quince" }, {}] } } },
                },
              },
            },
          },
          "/radish": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Sage" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Sage" } } },
                },
              },
            },
          },
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
          "/walnut": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Yucca" } } },
                },
              },
            },
          },
          "/bramble": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Clover" } } } },
            },
          },
          "/islet": {
            post: {
              parameters: [
                { name: "jade", in: "query", schema: { required: ["name"] } },
                { name: "X-Options", in: "header", schema: { required: ["name"] } },
              ],
              requestBody: {
                content: { "application/json": { schema: { $ref: "#/components/schemas/Larch", required: ["name"] } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { $ref: "#/components/schemas/Larch", required: ["name"] } },
                  },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: { oneOf: [{ enum: ["A", 1] }, {}] },
            Delta: { oneOf: [{ enum: ["A"] }, {}] },
            Fable: { oneOf: [{ exclusiveMaximum: 1, enum: ["A", 1] }, {}] },
            Harbor: { oneOf: [{ exclusiveMaximum: 1, enum: ["A"] }, {}] },
            Jasper: { oneOf: [{ enum: ["A", "B"] }, {}, { const: "B" }] },
            Lagoon: { oneOf: [{ enum: ["A"] }, {}, { const: "B" }] },
            Nectar: { anyOf: [{ enum: ["A", null] }, { type: "null" }] },
            Pepper: { anyOf: [{ enum: ["A"] }, { type: "null" }] },
            Raven: { oneOf: [{ enum: ["A", "B"] }, { allOf: [{}, {}] }] },
            Timber: { oneOf: [{ enum: ["A"] }, { allOf: [{}, {}] }] },
            Velvet: { anyOf: [{ enum: ["A", "B"] }, { enum: ["B"] }] },
            Yarrow: { anyOf: [{ enum: ["A"] }, { enum: ["B"] }] },
            Acorn: { anyOf: [{ enum: ["A", "B"] }, { enum: ["C"] }] },
            Cobalt: { anyOf: [{ enum: ["A"] }, { enum: ["C"] }] },
            Egret: { oneOf: [{ enum: ["A", "é"] }, {}] },
            Ginger: { oneOf: [{ enum: ["A"] }, {}] },
            Iris: { enum: ["A", "B"] },
            Kelp: { items: { oneOf: [{ enum: ["lilac"] }, {}] } },
            Nutmeg: { oneOf: [{ items: { oneOf: [{ enum: ["olive"] }, {}] } }, {}] },
            Quince: {},
            Sage: {
              properties: { id: { minLength: 2 }, payload: { anyOf: [{}, {}, { $ref: "#/components/schemas/Name" }] } },
            },
            Name: {},
            F: { discriminator: { propertyName: "tulip", defaultMapping: "#/components/schemas/Vanilla" } },
            Yucca: { required: ["name", "id"] },
            Zinnia: { discriminator: { propertyName: "alder" } },
            Dune: { enum: ["user"] },
            Elm: { properties: { c: { $ref: "#/components/schemas/Dune" } } },
            Clover: {
              properties: {
                fern: { oneOf: [{ type: "null" }, { $ref: "#/components/schemas/Dune" }] },
                grove: { oneOf: [{ type: "null" }, { $ref: "#/components/schemas/Elm" }] },
                heath: { type: ["string", "null"] },
              },
            },
            Larch: { properties: { knoll: {} } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/requestBody/content/application~1json/schema/oneOf/0/enum/1", "add", "N", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema/oneOf/0/enum/1", "add", "R", 1],
      ["paths/~1cedar/post/requestBody/content/application~1json/schema/oneOf/0/enum/1", "remove", "B", 1],
      ["paths/~1cedar/post/responses/200/content/application~1json/schema/oneOf/0/enum/1", "remove", "N", 1],
      ["paths/~1indigo/post/requestBody/content/application~1json/schema/oneOf/0/enum/1", "add", "N", 1],
      ["paths/~1indigo/post/responses/200/content/application~1json/schema/oneOf/0/enum/1", "add", "R", 1],
      ["paths/~1kestrel/post/requestBody/content/application~1json/schema/oneOf/0/enum/1", "remove", "B", 1],
      ["paths/~1kestrel/post/responses/200/content/application~1json/schema/oneOf/0/enum/1", "remove", "N", 1],
      ["paths/~1maple/post/requestBody/content/application~1json/schema/anyOf/0/enum/1", "add", "N", 1],
      ["paths/~1maple/post/responses/200/content/application~1json/schema/anyOf/0/enum/1", "add", "R", 1],
      ["paths/~1onyx/post/requestBody/content/application~1json/schema/anyOf/0/enum/1", "remove", "B", 1],
      ["paths/~1onyx/post/responses/200/content/application~1json/schema/anyOf/0/enum/1", "remove", "N", 1],
      ["paths/~1quartz/post/requestBody/content/application~1json/schema/oneOf/0/enum/1", "add", "N", 1],
      ["paths/~1quartz/post/responses/200/content/application~1json/schema/oneOf/0/enum/1", "add", "R", 1],
      ["paths/~1saffron/post/requestBody/content/application~1json/schema/oneOf/0/enum/1", "remove", "B", 1],
      ["paths/~1saffron/post/responses/200/content/application~1json/schema/oneOf/0/enum/1", "remove", "N", 1],
      ["paths/~1zephyr/post/requestBody/content/application~1json/schema/anyOf/0/enum/1", "add", "N", 1],
      ["paths/~1zephyr/post/responses/200/content/application~1json/schema/anyOf/0/enum/1", "add", "R", 1],
      ["paths/~1basil/post/requestBody/content/application~1json/schema/anyOf/0/enum/1", "remove", "B", 1],
      ["paths/~1basil/post/responses/200/content/application~1json/schema/anyOf/0/enum/1", "remove", "N", 1],
      ["paths/~1dahlia/post/requestBody/content/application~1json/schema/oneOf/0/enum/1", "add", "N", 1],
      ["paths/~1dahlia/post/responses/200/content/application~1json/schema/oneOf/0/enum/1", "add", "R", 1],
      ["paths/~1fennel/post/requestBody/content/application~1json/schema/oneOf/0/enum/1", "remove", "B", 1],
      ["paths/~1fennel/post/responses/200/content/application~1json/schema/oneOf/0/enum/1", "remove", "N", 1],
      ["paths/~1hazel/post/requestBody/content/application~1json/schema/oneOf/0/enum/1", "add", "N", 1],
      ["paths/~1hazel/post/responses/200/content/application~1json/schema/oneOf/0/enum/1", "add", "R", 1],
      ["paths/~1radish/post/requestBody/content/application~1json/schema/properties/id/minLength", "replace", "B", 1],
      ["paths/~1radish/post/responses/200/content/application~1json/schema/properties/id/minLength", "replace", "N", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/discriminator/defaultMapping", "add", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/discriminator/defaultMapping", "add", "U", 1],
      ["paths/~1walnut/post/responses/200/content/application~1json/schema/required/1", "add", "N", 1],
      ["paths/~1bramble/post/requestBody/content/application~1json/schema/properties/fern/oneOf/0", "add", "N", 1],
      // ISSUE-479 (POLICY-24 (a) revised): the untyped Elm accepts null, so null matches both branches and is rejected
      // (as oasdiff's TestNullableWrapping_UntypedSchemaStopsAcceptingNull asserts: request-property-became-not-nullable)
      ["paths/~1bramble/post/requestBody/content/application~1json/schema/properties/grove/oneOf/0", "add", "B", 1],
      ["paths/~1bramble/post/requestBody/content/application~1json/schema/properties/heath/type/1", "add", "N", 1],
      ["paths/~1islet/post/parameters/0/schema/required/1", "remove", "N", 1],
      ["paths/~1islet/post/parameters/1/schema/required/1", "remove", "N", 1],
      ["paths/~1islet/post/requestBody/content/application~1json/schema/required/1", "remove", "N", 1],
      ["paths/~1islet/post/responses/200/content/application~1json/schema/required/1", "remove", "R", 1],
      ["components/schemas/Birch/oneOf/0/enum/1", "add", "R", 1],
      ["components/schemas/Delta/oneOf/0/enum/1", "remove", "B", 1],
      ["components/schemas/Fable/oneOf/0/enum/1", "add", "A", 1],
      ["components/schemas/Harbor/oneOf/0/enum/1", "remove", "A", 1],
      ["components/schemas/Jasper/oneOf/0/enum/1", "add", "R", 1],
      ["components/schemas/Lagoon/oneOf/0/enum/1", "remove", "B", 1],
      ["components/schemas/Nectar/anyOf/0/enum/1", "add", "R", 1],
      ["components/schemas/Pepper/anyOf/0/enum/1", "remove", "B", 1],
      ["components/schemas/Raven/oneOf/0/enum/1", "add", "R", 1],
      ["components/schemas/Timber/oneOf/0/enum/1", "remove", "B", 1],
      ["components/schemas/Velvet/anyOf/0/enum/1", "add", "A", 1],
      ["components/schemas/Yarrow/anyOf/0/enum/1", "remove", "A", 1],
      ["components/schemas/Acorn/anyOf/0/enum/1", "add", "R", 1],
      ["components/schemas/Cobalt/anyOf/0/enum/1", "remove", "B", 1],
      ["components/schemas/Egret/oneOf/0/enum/1", "add", "R", 1],
      ["components/schemas/Ginger/oneOf/0/enum/1", "remove", "B", 1],
      ["components/schemas/Iris/enum/1", "add", "R", 1],
      ["components/schemas/Sage/properties/id/minLength", "replace", "B", 1],
      ["components/schemas/F/discriminator/defaultMapping", "add", "U", 1],
      ["components/schemas/Yucca/required/1", "add", "N", 1],
      ["components/schemas/Clover/properties/fern/oneOf/0", "add", "N", 1],
      // ISSUE-479 (POLICY-24 (a) revised): the untyped Elm accepts null, so null matches both branches and is rejected
      // (as oasdiff's TestNullableWrapping_UntypedSchemaStopsAcceptingNull asserts: request-property-became-not-nullable)
      ["components/schemas/Clover/properties/grove/oneOf/0", "add", "B", 1],
      ["components/schemas/Clover/properties/heath/type/1", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-087",
    title: "minLength validator of `payload` from `0` to `1` in Request Body content (application/json) (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/contract_union_test.go::TestWideUnionTracesOnlyEditedRoutes#2"],
    notes: ["RC-harness-empty-expectation", "POLICY-160"],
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
        components: {
          schemas: {
            Birch: {
              type: "object",
              properties: {
                payload: {
                  anyOf: [
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { $ref: "#/components/schemas/Name" },
                  ],
                },
                id: { type: "string", minLength: 1 },
              },
            },
            Name: { type: "string", minLength: 0 },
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
          schemas: {
            Birch: {
              type: "object",
              properties: {
                payload: {
                  anyOf: [
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { $ref: "#/components/schemas/Name" },
                  ],
                },
                id: { type: "string", minLength: 1 },
              },
            },
            Name: { type: "string", minLength: 1 },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/Name/minLength", "replace", "B", 1],
      [
        "paths/~1amber/post/requestBody/content/application~1json/schema/properties/payload/anyOf/32/minLength",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1amber/post/responses/200/content/application~1json/schema/properties/payload/anyOf/32/minLength",
        "replace",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-088",
    title: "minLength validator of `id` from `1` to `2` in Request Body content (application/json) (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/contract_union_test.go::TestWideUnionTracesOnlyEditedRoutes#3"],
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
        components: {
          schemas: {
            Birch: {
              properties: { id: { minLength: 1 }, payload: { oneOf: [{}, {}, { $ref: "#/components/schemas/Name" }] } },
            },
            Name: {},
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
          schemas: {
            Birch: {
              properties: { id: { minLength: 2 }, payload: { oneOf: [{}, {}, { $ref: "#/components/schemas/Name" }] } },
            },
            Name: {},
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/id/minLength", "replace", "B", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema/properties/id/minLength", "replace", "N", 1],
      ["components/schemas/Birch/properties/id/minLength", "replace", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-089",
    title: "minLength validator of `payload` from `0` to `1` in Request Body content (application/json) (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/contract_union_test.go::TestWideUnionTracesOnlyEditedRoutes#4"],
    notes: ["RC-harness-empty-expectation", "ISSUE-476"],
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
        components: {
          schemas: {
            Birch: {
              type: "object",
              properties: {
                payload: {
                  oneOf: [
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { $ref: "#/components/schemas/Name" },
                  ],
                },
                id: { type: "string", minLength: 1 },
              },
            },
            Name: { type: "string", minLength: 0 },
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
          schemas: {
            Birch: {
              type: "object",
              properties: {
                payload: {
                  oneOf: [
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { type: "integer" },
                    { $ref: "#/components/schemas/Name" },
                  ],
                },
                id: { type: "string", minLength: 1 },
              },
            },
            Name: { type: "string", minLength: 1 },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/Name/minLength", "replace", "B", 1],
      [
        "paths/~1amber/post/requestBody/content/application~1json/schema/properties/payload/oneOf/32/minLength",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1amber/post/responses/200/content/application~1json/schema/properties/payload/oneOf/32/minLength",
        "replace",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-090",
    title:
      "`defaultMapping` of discriminator from `#/components/schemas/Birch` to `#/components/schemas/Cedar` in Request Body content (application/json) (+2 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/discriminator_test.go::TestCompareDiscriminator_DefaultMappingModified",
    ],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: { F: { discriminator: { propertyName: "amber", defaultMapping: "#/components/schemas/Birch" } } },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: { F: { discriminator: { propertyName: "amber", defaultMapping: "#/components/schemas/Cedar" } } },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/schema/discriminator/defaultMapping", "replace", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/discriminator/defaultMapping", "replace", "U", 1],
      ["components/schemas/F/discriminator/defaultMapping", "replace", "U", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-091",
    title:
      "`defaultMapping` `#/components/schemas/Birch` from discriminator in Request Body content (application/json) (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/discriminator_test.go::TestCompareDiscriminator_DefaultMappingRemoved"],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: { F: { discriminator: { propertyName: "amber", defaultMapping: "#/components/schemas/Birch" } } },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: { schemas: { F: { discriminator: { propertyName: "amber" } } } },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/schema/discriminator/defaultMapping", "remove", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/discriminator/defaultMapping", "remove", "U", 1],
      ["components/schemas/F/discriminator/defaultMapping", "remove", "U", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-092",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/discriminator_test.go::TestCompareDiscriminator_Identical"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: { schemas: { F: { discriminator: { propertyName: "amber" } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: { schemas: { F: { discriminator: { propertyName: "amber" } } } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-093",
    title: "discriminator mapping in Request Body content (application/json) (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/discriminator_test.go::TestCompareDiscriminator_MappingAdded"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: { schemas: { F: { discriminator: { propertyName: "amber" } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: { F: { discriminator: { propertyName: "amber", mapping: { birch: "cedar", delta: "ember" } } } },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/schema/discriminator/mapping", "add", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/discriminator/mapping", "add", "N", 1],
      ["components/schemas/F/discriminator/mapping", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-094",
    title: "discriminator mapping `birch` (`cedar`) in Request Body content (application/json) (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/discriminator_test.go::TestCompareDiscriminator_MappingRemoved"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: { schemas: { F: { discriminator: { propertyName: "amber", mapping: { birch: "cedar" } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: { schemas: { F: { discriminator: { propertyName: "amber", mapping: {} } } } },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/schema/discriminator/mapping/birch", "remove", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/discriminator/mapping/birch", "remove", "B", 1],
      ["components/schemas/F/discriminator/mapping/birch", "remove", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-095",
    title: "discriminator mapping `birch` (`cedar`) in Request Body content (application/json) (+5 more)",
    covers: ["cmx:libopenapi:what-changed/model/discriminator_test.go::TestCompareDiscriminator_MultiMappingAdded"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: { schemas: { F: { discriminator: { propertyName: "amber", mapping: {} } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: { F: { discriminator: { propertyName: "amber", mapping: { birch: "cedar", delta: "ember" } } } },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/schema/discriminator/mapping/birch", "add", "N", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/discriminator/mapping/delta", "add", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/discriminator/mapping/birch", "add", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/discriminator/mapping/delta", "add", "N", 1],
      ["components/schemas/F/discriminator/mapping/birch", "add", "N", 1],
      ["components/schemas/F/discriminator/mapping/delta", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-096",
    title: "discriminator property name `amber` in Request Body content (application/json) (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/discriminator_test.go::TestCompareDiscriminator_PropertyNameAdded"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: { schemas: { F: { discriminator: {} } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: { schemas: { F: { discriminator: { propertyName: "amber" } } } },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/schema/discriminator/propertyName", "add", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/discriminator/propertyName", "add", "B", 1],
      ["components/schemas/F/discriminator/propertyName", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-097",
    title: "discriminator property name `birch` in Request Body content (application/json) (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/discriminator_test.go::TestCompareDiscriminator_PropertyNameChanged"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: { schemas: { F: { discriminator: { propertyName: "amber" } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: { schemas: { F: { discriminator: { propertyName: "birch" } } } },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/schema/discriminator/propertyName", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/discriminator/propertyName", "replace", "B", 1],
      ["components/schemas/F/discriminator/propertyName", "replace", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-098",
    title: "discriminator property name `amber` in Request Body content (application/json) (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/discriminator_test.go::TestCompareDiscriminator_PropertyNameRemoved"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: { schemas: { F: { discriminator: { propertyName: "amber" } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: { schemas: { F: { discriminator: {} } } },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/schema/discriminator/propertyName", "remove", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/discriminator/propertyName", "remove", "N", 1],
      ["components/schemas/F/discriminator/propertyName", "remove", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-099",
    title: "discriminator mapping `birch` (`cedar`) in Request Body content (application/json) (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/discriminator_test.go::TestCompareDiscriminator_SingleMappingAdded"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: { schemas: { F: { discriminator: { propertyName: "amber", mapping: {} } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: { schemas: { F: { discriminator: { propertyName: "amber", mapping: { birch: "cedar" } } } } },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/schema/discriminator/mapping/birch", "add", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/discriminator/mapping/birch", "add", "N", 1],
      ["components/schemas/F/discriminator/mapping/birch", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-100",
    title: "discriminator mapping `birch` (`delta`) in Request Body content (application/json) (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/discriminator_test.go::TestCompareDiscriminator_SingleMappingModified"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: { schemas: { F: { discriminator: { propertyName: "amber", mapping: { birch: "cedar" } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/F" } } },
                },
              },
            },
          },
        },
        components: { schemas: { F: { discriminator: { propertyName: "amber", mapping: { birch: "delta" } } } } },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/schema/discriminator/mapping/birch", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/discriminator/mapping/birch", "replace", "B", 1],
      ["components/schemas/F/discriminator/mapping/birch", "replace", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-101",
    title: "type definition from `string` to `integer` in schema component `Amber` (+2 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_breaking_count_test.go::TestCompareSchemas_AllOfBreakingChangesCountedOnce",
    ],
    docs: [
      {
        openapi: "3.0.3",
        components: { schemas: { Amber: { allOf: [{ type: "string" }] } } },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              responses: {},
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
        openapi: "3.0.3",
        components: { schemas: { Amber: { allOf: [{ type: "integer" }] } } },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              responses: {},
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
    expect: [
      ["components/schemas/Amber/type", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/type", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-102",
    title: "anyOf schema in schema component `Amber` (+2 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_composition_wrap_test.go::TestCompareSchemas_AnyOfUnwrappedToObjectStaysBreaking",
    ],
    notes: ["RC-harness-empty-expectation"],
    docs: [
      {
        openapi: "3.1.0",
        components: {
          schemas: {
            Amber: {
              anyOf: [
                { type: "object", required: ["birch"], properties: { birch: { type: "string" } } },
                { type: "array", items: { type: "object" } },
              ],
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
          schemas: { Amber: { type: "object", required: ["birch"], properties: { birch: { type: "string" } } } },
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
    expect: [
      ["components/schemas/Amber/anyOf/1", "remove", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/1", "remove", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/1", "remove", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-103",
    title: "no change",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_composition_wrap_test.go::TestCompareSchemas_ObjectCompositionSafety#14",
      "cmx:libopenapi:what-changed/model/schema_composition_wrap_test.go::TestCompareSchemas_ObjectCompositionSafety#15",
      "cmx:libopenapi:what-changed/model/schema_composition_wrap_test.go::TestCompareSchemas_ObjectCompositionSafety#16",
      "cmx:libopenapi:what-changed/model/schema_composition_wrap_test.go::TestCompareSchemas_ObjectCompositionSafety#4",
      "cmx:libopenapi:what-changed/model/schema_composition_wrap_test.go::TestCompareSchemas_ObjectCompositionSafety#5",
      "cmx:libopenapi:what-changed/model/schema_composition_wrap_test.go::TestCompareSchemas_ObjectCompositionSafety#7",
      "cmx:libopenapi:what-changed/model/schema_composition_wrap_test.go::TestCompareSchemas_ObjectCompositionSafety#8",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          schemas: {
            Amber: { enum: [{}] },
            Birch: { const: {} },
            Cedar: { anyOf: [{}, {}] },
            Delta: { type: ["object"] },
            Ember: { nullable: true },
            Fable: { type: ["null"] },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          schemas: {
            Amber: { enum: [{}] },
            Birch: { const: {} },
            Cedar: { anyOf: [{}, {}] },
            Delta: { type: ["object"] },
            Ember: { nullable: true },
            Fable: { type: ["null"] },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-104",
    title: "required status from `birch` in schema component `Amber` (+14 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_composition_wrap_test.go::TestCompareSchemas_ObjectReplacedByNonPreservingAnyOfStaysBreaking",
    ],
    notes: ["RC-harness-empty-expectation"],
    docs: [
      {
        openapi: "3.1.0",
        components: {
          schemas: { Amber: { type: "object", required: ["birch"], properties: { birch: { type: "string" } } } },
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
            Amber: {
              anyOf: [
                { type: "object", required: ["label"], properties: { label: { type: "string" } } },
                { type: "array", items: { type: "object" } },
              ],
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
    expect: [
      ["components/schemas/Amber/anyOf/0/required/0", "remove", "B", 1],
      ["components/schemas/Amber/anyOf/0/required/0", "add", "B", 1],
      ["components/schemas/Amber/anyOf/0/properties/birch", "remove", "B", 1],
      ["components/schemas/Amber/anyOf/0/properties/label", "add", "B", 1],
      ["components/schemas/Amber/anyOf/1", "add", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/0/required/0", "remove", "N", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/0/required/0", "add", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/0/properties/birch", "remove", "R", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/0/properties/label", "add", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/1", "add", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/0/required/0", "remove", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/0/required/0", "add", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/0/properties/birch", "remove", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/0/properties/label", "add", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/1", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-105",
    title: "anyOf schema in schema component `Amber` (+2 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_composition_wrap_test.go::TestCompareSchemas_ObjectWidenedIntoAnyOfIsNotBreaking",
    ],
    docs: [
      {
        openapi: "3.1.0",
        components: {
          schemas: {
            Amber: {
              type: "object",
              required: ["birch"],
              properties: { birch: { type: "string", enum: ["cedar", "delta"] } },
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
            Amber: {
              anyOf: [
                {
                  type: "object",
                  required: ["birch"],
                  properties: { birch: { type: "string", enum: ["cedar", "delta"] } },
                },
                {
                  type: "array",
                  items: {
                    type: "object",
                    required: ["birch"],
                    properties: { birch: { type: "string", enum: ["cedar", "delta"] } },
                  },
                },
              ],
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
    expect: [
      ["components/schemas/Amber/anyOf/1", "add", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/1", "add", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/1", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-106",
    title: "no change",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_AllOfEquivalentObjectRewrite_MovedTypeAndDescription",
    ],
    notes: ["RC-conv-semantic-noop-not-reported"],
    docs: [
      {
        openapi: 3,
        components: {
          schemas: {
            OK: {
              type: "object",
              description: "Text 1",
              required: ["a", "b"],
              properties: { a: { type: "string" }, b: { type: "string" } },
            },
          },
        },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: {
          schemas: {
            OK: {
              allOf: [
                { type: "object", description: "Text 1", required: ["a"], properties: { a: { type: "string" } } },
                { required: ["b"], properties: { b: { type: "string" } } },
              ],
            },
          },
        },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-107",
    title: "no change",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_AllOfEquivalentObjectRewrite_NonBreaking",
    ],
    notes: ["RC-conv-semantic-noop-not-reported"],
    docs: [
      {
        openapi: 3,
        components: {
          schemas: {
            OK: { type: "object", required: ["a", "b"], properties: { a: { type: "string" }, b: { type: "string" } } },
          },
        },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: {
          schemas: {
            OK: {
              allOf: [
                { type: "object", required: ["a"], properties: { a: { type: "string" } } },
                { required: ["b"], properties: { b: { type: "string" } } },
              ],
            },
          },
        },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-108",
    title: "schema component `OK` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_AllOfModifyAndAddItem"],
    docs: [
      {
        openapi: 3,
        components: { schemas: { OK: { allOf: [{ type: "amber" }] } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: { schemas: { OK: { allOf: [{ type: "string" }, { type: 'int"' }] } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/OK", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema", "replace", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-109",
    title: "required status from `b` in schema component `OK` (+2 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_AllOfObjectRewrite_StillDetectsSemanticRequiredRemoval",
    ],
    notes: ["RC-conv-response-required-or-optional-removed"],
    docs: [
      {
        openapi: 3,
        components: {
          schemas: {
            OK: { type: "object", required: ["a", "b"], properties: { a: { type: "string" }, b: { type: "string" } } },
          },
        },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: {
          schemas: {
            OK: {
              allOf: [
                { type: "object", required: ["a"], properties: { a: { type: "string" } } },
                { properties: { b: { type: "string" } } },
              ],
            },
          },
        },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/OK/required/1", "remove", "R", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/required/1", "remove", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/required/1", "remove", "R", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-110",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_AllOfReferencedReorderIsNoop"],
    docs: [
      {
        openapi: 3,
        components: { schemas: { A: {}, Amber: { allOf: [{ $ref: "#/components/schemas/A" }, {}] } } },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
            },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: { schemas: { A: {}, Amber: { allOf: [{}, { $ref: "#/components/schemas/A" }] } } },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
            },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-111",
    title: "anyOf schema in schema component `Amber` (+2 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_AnyOfAddReferencedBranchMiddleIsNonBreaking",
    ],
    notes: ["RC-harness-wrapper-dual-usage", "POLICY-160"],
    docs: [
      {
        openapi: 3,
        components: {
          schemas: {
            A: { type: "string" },
            B: { type: "integer" },
            C: { type: "boolean" },
            Amber: { anyOf: [{ $ref: "#/components/schemas/A" }, { $ref: "#/components/schemas/B" }] },
          },
        },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
            },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: {
          schemas: {
            A: { type: "string" },
            B: { type: "integer" },
            C: { type: "boolean" },
            Amber: {
              anyOf: [
                { $ref: "#/components/schemas/A" },
                { $ref: "#/components/schemas/C" },
                { $ref: "#/components/schemas/B" },
              ],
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
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/Amber/anyOf/1", "add", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/1", "add", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/1", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-112",
    title: "type definition from `amber` to `string` in schema component `OK` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_AnyOfModified"],
    docs: [
      {
        openapi: 3,
        components: { schemas: { OK: { anyOf: [{ type: "amber" }] } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: { schemas: { OK: { anyOf: [{ type: "string" }] } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/OK/anyOf/0/type", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/0/type", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/0/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-113",
    title: "type definition from `amber` to `string` in schema component `OK` (+5 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_AnyOfModifyAndAddItem"],
    docs: [
      {
        openapi: 3,
        components: { schemas: { OK: { anyOf: [{ type: "amber" }] } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: { schemas: { OK: { anyOf: [{ type: "string" }, { type: 'int"' }] } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/OK/anyOf/0/type", "replace", "B", 1],
      ["components/schemas/OK/anyOf/1", "add", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/0/type", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/1", "add", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/0/type", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/1", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-114",
    title: "type definition from `string` to `amber` in schema component `OK` (+5 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_AnyOfModifyAndRemoveItem"],
    docs: [
      {
        openapi: 3,
        components: { schemas: { OK: { anyOf: [{ type: "string" }, { type: 'int"' }] } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: { schemas: { OK: { anyOf: [{ type: "amber" }] } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/OK/anyOf/0/type", "replace", "B", 1],
      ["components/schemas/OK/anyOf/1", "remove", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/0/type", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/1", "remove", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/0/type", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/1", "remove", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-115",
    title: "type definition in schema component `amber` (+8 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_AnyOfSimpleScalarUnionDoesNotIgnoreBranchConstraints",
    ],
    notes: ["RC-harness-wrapper-shape"],
    docs: [
      {
        openapi: "3.1.0",
        components: {
          schemas: { amber: { anyOf: [{ type: "string", format: "uuid" }, { type: "number" }, { type: null }] } },
        },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/amber" } } } },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/amber" } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        components: { schemas: { amber: { type: [null, "string", "number"] } } },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/amber" } } } },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/amber" } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/amber/anyOf/0/type", "replace", "B", 1],
      ["components/schemas/amber/anyOf/0", "remove", "B", 1],
      ["components/schemas/amber/anyOf/1", "remove", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/0/type", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/0", "remove", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/1", "remove", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/0/type", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/0", "remove", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/1", "remove", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-116",
    title: "type definition in schema component `amber` (+8 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_AnyOfSimpleScalarUnionMatchesTypeArray#1",
    ],
    notes: ["RC-harness-wrapper-shape"],
    docs: [
      {
        openapi: "3.1.0",
        components: { schemas: { amber: { anyOf: [{ type: "string" }, { type: "number" }, { type: null }] } } },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/amber" } } } },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/amber" } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        components: { schemas: { amber: { type: [null, "string", "number"] } } },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/amber" } } } },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/amber" } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/amber/anyOf/0/type", "replace", "B", 1],
      ["components/schemas/amber/anyOf/0", "remove", "B", 1],
      ["components/schemas/amber/anyOf/1", "remove", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/0/type", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/0", "remove", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/1", "remove", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/0/type", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/0", "remove", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/1", "remove", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-117",
    title: "type definition in schema component `amber` (+8 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_AnyOfSimpleScalarUnionMatchesTypeArray#2",
    ],
    notes: ["RC-harness-wrapper-shape"],
    docs: [
      {
        openapi: "3.1.0",
        components: { schemas: { amber: { type: [null, "string", "number"] } } },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/amber" } } } },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/amber" } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        components: { schemas: { amber: { anyOf: [{ type: "string" }, { type: "number" }, { type: null }] } } },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/amber" } } } },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/amber" } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/amber/anyOf/2/type", "replace", "B", 1],
      ["components/schemas/amber/anyOf/0", "add", "B", 1],
      ["components/schemas/amber/anyOf/1", "add", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/2/type", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/0", "add", "N", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/anyOf/1", "add", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/2/type", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/0", "add", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/anyOf/1", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-118",
    title: "annotation (description) from `Text 1` to `Text 5` in schema component `Amber` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_CheckOneOfIdenticalChange"],
    docs: [
      {
        openapi: "3.1.0",
        components: {
          schemas: {
            Amber: {
              type: "string",
              oneOf: [{ const: "BIRCH", description: "Text 1" }, { description: "Text 2" }, { description: "Text 3" }],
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
                  description: "Text 4",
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
            Amber: {
              type: "string",
              oneOf: [{ const: "BIRCH", description: "Text 5" }, { description: "Text 6" }, { description: "Text 7" }],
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
                  description: "Text 4",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/Amber/oneOf/0/description", "replace", "A", 1],
      ["components/schemas/Amber/oneOf/1/description", "replace", "A", 1],
      ["components/schemas/Amber/oneOf/2/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-119",
    title: "discriminator `amber` in schema component `OK` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_DiscriminatorAdd"],
    notes: ["RC-conv-metadata-annotation"],
    docs: [
      {
        openapi: 3,
        components: { schemas: { OK: {} } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: { schemas: { OK: { discriminator: { propertyName: "amber" } } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/OK/discriminator", "add", "N", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/discriminator", "add", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/discriminator", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-120",
    title: "discriminator property name `birch` in schema component `OK` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_DiscriminatorChange"],
    docs: [
      {
        openapi: 3,
        components: { schemas: { OK: { discriminator: { propertyName: "amber" } } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: { schemas: { OK: { discriminator: { propertyName: "birch" } } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/OK/discriminator/propertyName", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/discriminator/propertyName", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/discriminator/propertyName", "replace", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-121",
    title: "discriminator `amber` in schema component `OK` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_DiscriminatorRemove"],
    notes: ["RC-conv-metadata-annotation"],
    docs: [
      {
        openapi: 3,
        components: { schemas: { OK: { discriminator: { propertyName: "amber" } } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: { schemas: { OK: {} } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/OK/discriminator", "remove", "N", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/discriminator", "remove", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/discriminator", "remove", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-122",
    title: "negated schema in schema component `OK` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_NotAdded"],
    docs: [
      {
        openapi: 3.1,
        components: { schemas: { OK: {} } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3.1,
        components: { schemas: { OK: { not: { type: "string" } } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/OK/not", "add", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/not", "add", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/not", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-123",
    title: "type definition from `amber` to `string` in schema component `OK` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_NotModifyAndAddItem"],
    docs: [
      {
        openapi: 3,
        components: { schemas: { OK: { not: { type: "amber" } } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: { schemas: { OK: { not: { type: "string" } } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/OK/not/type", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/not/type", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/not/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-124",
    title: "negated schema in schema component `OK` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_NotRemoved"],
    docs: [
      {
        openapi: 3.1,
        components: { schemas: { OK: { not: { type: "string" } } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3.1,
        components: { schemas: { OK: {} } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/OK/not", "remove", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/not", "remove", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/not", "remove", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-125",
    title: "oneOf schema in schema component `Amber` (+2 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_OneOfAddReferencedBranchAppendIsNonBreaking",
    ],
    notes: ["RC-harness-wrapper-dual-usage", "ISSUE-476"],
    docs: [
      {
        openapi: 3,
        components: {
          schemas: {
            A: { type: "string" },
            B: { type: "integer" },
            C: { type: "boolean" },
            Amber: { oneOf: [{ $ref: "#/components/schemas/A" }, { $ref: "#/components/schemas/B" }] },
          },
        },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
            },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: {
          schemas: {
            A: { type: "string" },
            B: { type: "integer" },
            C: { type: "boolean" },
            Amber: {
              oneOf: [
                { $ref: "#/components/schemas/A" },
                { $ref: "#/components/schemas/B" },
                { $ref: "#/components/schemas/C" },
              ],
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
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/Amber/oneOf/2", "add", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/oneOf/2", "add", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/oneOf/2", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-126",
    title: "oneOf schema in schema component `Amber` (+2 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_OneOfAddReferencedBranchPrependIsNonBreaking",
    ],
    notes: ["RC-harness-wrapper-dual-usage", "ISSUE-476"],
    docs: [
      {
        openapi: 3,
        components: {
          schemas: {
            A: { type: "string" },
            B: { type: "integer" },
            C: { type: "boolean" },
            Amber: { oneOf: [{ $ref: "#/components/schemas/A" }, { $ref: "#/components/schemas/B" }] },
          },
        },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
            },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: {
          schemas: {
            A: { type: "string" },
            B: { type: "integer" },
            C: { type: "boolean" },
            Amber: {
              oneOf: [
                { $ref: "#/components/schemas/C" },
                { $ref: "#/components/schemas/A" },
                { $ref: "#/components/schemas/B" },
              ],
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
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/Amber/oneOf/0", "add", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/oneOf/0", "add", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/oneOf/0", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-127",
    title: "no change",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_OneOfDuplicateReferencedReorderIsNoop",
    ],
    docs: [
      {
        openapi: 3,
        components: { schemas: { A: {}, Amber: { oneOf: [{ $ref: "#/components/schemas/A" }, {}, {}] } } },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
            },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: { schemas: { A: {}, Amber: { oneOf: [{ $ref: "#/components/schemas/A" }, {}, {}] } } },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
            },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-128",
    title: "type definition from `amber` to `string` in schema component `OK` (+5 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_OneOfModifyAndAddItem"],
    docs: [
      {
        openapi: 3,
        components: { schemas: { OK: { oneOf: [{ type: "amber" }] } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: { schemas: { OK: { oneOf: [{ type: "string" }, { type: 'int"' }] } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/OK/oneOf/0/type", "replace", "B", 1],
      ["components/schemas/OK/oneOf/1", "add", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/oneOf/0/type", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/oneOf/1", "add", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/oneOf/0/type", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/oneOf/1", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-129",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_OneOfReferencedReorderIsNoop"],
    docs: [
      {
        openapi: 3,
        components: { schemas: { A: {}, Amber: { oneOf: [{ $ref: "#/components/schemas/A" }, {}, {}] } } },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
            },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: { schemas: { A: {}, Amber: { oneOf: [{}, { $ref: "#/components/schemas/A" }, {}] } } },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
            },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-130",
    title: "oneOf schema in schema component `OK` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_OneOfRemoveItem"],
    docs: [
      {
        openapi: 3,
        components: { schemas: { OK: { oneOf: [{ type: "string" }, { type: "int" }] } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: { schemas: { OK: { oneOf: [{ type: "string" }] } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/OK/oneOf/1", "remove", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/oneOf/1", "remove", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/oneOf/1", "remove", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-131",
    title: "annotation (description) from `Text 1` to `Text 2` in schema component `Amber`",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_OneOfReorderAndModifyStillProducesModification",
    ],
    docs: [
      {
        openapi: 3,
        components: {
          schemas: { B: {}, Amber: { oneOf: [{ description: "Text 1" }, { $ref: "#/components/schemas/B" }] } },
        },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
            },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: {
          schemas: { B: {}, Amber: { oneOf: [{ $ref: "#/components/schemas/B" }, { description: "Text 2" }] } },
        },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
            },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [["components/schemas/Amber/oneOf/1/description", "replace", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-132",
    title: "annotation (description) from `Text 2` to `Text 6` in schema component `Amber` (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_OneOfReorderAndTwoBranchModificationsPairLocally",
    ],
    docs: [
      {
        openapi: 3,
        components: {
          schemas: {
            Amber: {
              oneOf: [
                { type: "string", title: "Text 1", description: "Text 2" },
                { type: "integer", title: "Text 3", description: "Text 4" },
              ],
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
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: {
          schemas: {
            Amber: {
              oneOf: [
                { type: "integer", title: "Text 3", description: "Text 5" },
                { type: "string", title: "Text 1", description: "Text 6" },
              ],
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
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/Amber/oneOf/1/description", "replace", "A", 1],
      ["components/schemas/Amber/oneOf/0/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-133",
    title: "schema component `Amber`",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_RefToInline_EquivalentScalarUnion#1",
    ],
    docs: [
      {
        openapi: "3.1.0",
        components: { schemas: { Amber: { type: ["string", "null"] }, OK: { $ref: "#/components/schemas/Amber" } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        components: { schemas: { OK: { anyOf: [{ type: "string" }, { type: "null" }] } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["components/schemas/Amber", "remove", "U", 1]],
  },
  {
    id: "AD-COMBINATORS-134",
    title: "schema component `Amber`",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_RefToInline_EquivalentScalarUnion#2",
    ],
    docs: [
      {
        openapi: "3.1.0",
        components: { schemas: { OK: { anyOf: [{ type: "string" }, { type: "null" }] } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        components: { schemas: { Amber: { type: ["string", "null"] }, OK: { $ref: "#/components/schemas/Amber" } } },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/OK" } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["components/schemas/Amber", "add", "N", 1]],
  },
  {
    id: "AD-COMBINATORS-135",
    title: "schema component `Amber` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_RefToInline_SimpleAllOf#2"],
    notes: ["RC-conv-unused-components-unclassified"],
    docs: [
      {
        openapi: "3.1.0",
        components: {
          schemas: {
            Amber: { allOf: [{ type: "object", properties: { name: { type: "string" } } }] },
            OK: { $ref: "#/components/schemas/Amber" },
            Birch: { allOf: [{}] },
          },
        },
      },
      {
        openapi: "3.1.0",
        components: {
          schemas: {
            OK: { allOf: [{ type: "object", properties: { name: { type: "string" } }, required: ["name"] }] },
            Birch: { allOf: [{ required: ["name"] }] },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/Amber", "remove", "U", 1],
      ["components/schemas/OK/required/0", "add", "U", 1],
      ["components/schemas/Birch/required/0", "add", "U", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-136",
    title: "`name` of example[0] from `birch` to `cedar` in schema component `Amber`",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_Schema_AddExampleMap_AllOf"],
    docs: [
      { openapi: 3, components: { schemas: { Amber: { type: "object", allOf: [{ example: [{ name: "birch" }] }] } } } },
      { openapi: 3, components: { schemas: { Amber: { type: "object", allOf: [{ example: [{ name: "cedar" }] }] } } } },
    ],
    expect: [["components/schemas/Amber/example/0/name", "replace", "U", 1]],
  },
  {
    id: "AD-COMBINATORS-137",
    title: "property `indigo` from `ember[]` in Response 200 content (application/json) (+8 more)",
    covers: [
      "cmx:openapitools:AllOfDiffTest.java::testDiffDifferent1",
      "cmx:openapitools:AllOfDiffTest.java::testDiffDifferent2",
      "cmx:openapitools:AllOfDiffTest.java::testDiffSame",
      "cmx:openapitools:OneOfDiffTest.java::testDiffSame",
    ],
    docs: [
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
                      schema: { properties: { ember: { items: { $ref: "#/components/schemas/Fable" } } } },
                    },
                  },
                },
              },
              security: [{ garnet: [] }],
            },
          },
          "/lagoon/maple": {
            get: {
              parameters: [{ name: "nectar", in: "query", schema: { items: { enum: ["onyx"] } } }],
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { pepper: { items: { $ref: "#/components/schemas/Quartz" } } } },
                    },
                  },
                },
              },
              security: [{ raven: [] }],
            },
          },
          "/velvet/willow": {
            get: {
              parameters: [{ name: "yarrow", in: "query", schema: { items: { enum: ["zephyr"] } } }],
              responses: {},
              security: [{ acorn: [] }],
            },
          },
          "/fennel/ginger": {
            get: {
              parameters: [{ name: "hazel", in: "query", schema: { items: { enum: ["iris"] } } }],
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { juniper: { items: { $ref: "#/components/schemas/Kelp" } } } },
                    },
                  },
                },
              },
              security: [{ lilac: [] }],
            },
          },
        },
        components: {
          schemas: {
            Harbor: { properties: { indigo: { type: "string" } } },
            Amber: { allOf: [{ $ref: "#/components/schemas/Harbor" }], properties: { jasper: { nullable: false } } },
            Fable: { allOf: [{ $ref: "#/components/schemas/Amber" }] },
            Kestrel: { allOf: [{ $ref: "#/components/schemas/Amber" }] },
            Saffron: { properties: { timber: { nullable: false, allOf: [{ type: "string" }] } } },
            Quartz: { allOf: [{ $ref: "#/components/schemas/Saffron" }] },
            Umber: { allOf: [{ $ref: "#/components/schemas/Saffron" }], properties: {} },
            Basil: { properties: { cobalt: { nullable: false } } },
            Dahlia: { allOf: [{ $ref: "#/components/schemas/Basil" }] },
            Egret: { allOf: [{ $ref: "#/components/schemas/Basil" }], properties: {} },
            Kelp: {
              properties: {},
              oneOf: [{}, {}, { $ref: "#/components/schemas/Mango" }],
              discriminator: { propertyName: "nutmeg" },
            },
            Mango: { allOf: [{ $ref: "#/components/schemas/Kelp" }], properties: {} },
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
                      schema: { properties: { ember: { items: { $ref: "#/components/schemas/Fable" } } } },
                    },
                  },
                },
              },
              security: [{ garnet: [] }],
            },
          },
          "/lagoon/maple": {
            get: {
              parameters: [{ name: "nectar", in: "query", schema: { items: { enum: ["onyx"] } } }],
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { pepper: { items: { $ref: "#/components/schemas/Quartz" } } } },
                    },
                  },
                },
              },
              security: [{ raven: [] }],
            },
          },
          "/velvet/willow": {
            get: {
              parameters: [{ name: "yarrow", in: "query", schema: { items: { enum: ["zephyr"] } } }],
              responses: {},
              security: [{ acorn: [] }],
            },
          },
          "/fennel/ginger": {
            get: {
              parameters: [{ name: "hazel", in: "query", schema: { items: { enum: ["iris"] } } }],
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { juniper: { items: { $ref: "#/components/schemas/Kelp" } } } },
                    },
                  },
                },
              },
              security: [{ lilac: [] }],
            },
          },
        },
        components: {
          schemas: {
            Harbor: {},
            Amber: { allOf: [{ $ref: "#/components/schemas/Harbor" }], properties: { jasper: { nullable: false } } },
            Fable: { allOf: [{ $ref: "#/components/schemas/Amber" }] },
            Kestrel: { allOf: [{ $ref: "#/components/schemas/Amber" }] },
            Saffron: { properties: { timber: { nullable: false, allOf: [{ type: "number" }] } } },
            Quartz: { allOf: [{ $ref: "#/components/schemas/Saffron" }] },
            Umber: { allOf: [{ $ref: "#/components/schemas/Saffron" }], properties: {} },
            Basil: { properties: { cobalt: { nullable: false } } },
            Dahlia: { allOf: [{ $ref: "#/components/schemas/Basil" }] },
            Egret: { allOf: [{ $ref: "#/components/schemas/Basil" }], properties: {} },
            Kelp: {
              properties: {},
              oneOf: [{}, {}, { $ref: "#/components/schemas/Mango" }],
              discriminator: { propertyName: "nutmeg" },
            },
            Mango: { allOf: [{ $ref: "#/components/schemas/Kelp" }], properties: {} },
          },
        },
      },
    ],
    expect: [
      [
        "paths/~1amber~1birch/get/responses/200/content/application~1json/schema/properties/ember/items/properties/indigo",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1lagoon~1maple/get/responses/200/content/application~1json/schema/properties/pepper/items/properties/timber/type",
        "replace",
        "B",
        1,
      ],
      ["components/schemas/Harbor/properties/indigo", "remove", "N", 1],
      ["components/schemas/Amber/properties/indigo", "remove", "N", 1],
      ["components/schemas/Fable/properties/indigo", "remove", "N", 1],
      ["components/schemas/Kestrel/properties/indigo", "remove", "U", 1],
      ["components/schemas/Saffron/properties/timber/type", "replace", "B", 1],
      ["components/schemas/Quartz/properties/timber/type", "replace", "B", 1],
      ["components/schemas/Umber/properties/timber/type", "replace", "U", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-138",
    title: "schema component `Harbor` (+2 more)",
    covers: ["cmx:openapitools:AllOfDiffTest.java::testDiffSameWithAllOf"],
    notes: ["CONV-component-declaration-reported"],
    docs: [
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
                      schema: { properties: { ember: { items: { $ref: "#/components/schemas/Fable" } } } },
                    },
                  },
                },
              },
              security: [{ garnet: [] }],
            },
          },
        },
        components: {
          requestBodies: {
            Amber: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
          },
          schemas: {
            Harbor: { type: "object", properties: { indigo: { type: "string" } } },
            Amber: {
              allOf: [{ $ref: "#/components/schemas/Harbor" }],
              type: "object",
              required: ["jasper"],
              properties: { jasper: { nullable: false, allOf: [{ type: "string" }] } },
            },
            Fable: { allOf: [{ $ref: "#/components/schemas/Amber" }], type: "object", properties: {} },
            Kestrel: { allOf: [{ $ref: "#/components/schemas/Amber" }], properties: {} },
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
                      schema: { properties: { ember: { items: { $ref: "#/components/schemas/Fable" } } } },
                    },
                  },
                },
              },
              security: [{ garnet: [] }],
            },
          },
        },
        components: {
          requestBodies: {
            Amber: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
          },
          schemas: {
            Amber: {
              type: "object",
              required: ["jasper"],
              properties: { jasper: { nullable: false, type: "string" } },
            },
            Fable: {
              type: "object",
              required: ["jasper"],
              properties: { jasper: { type: "string" }, indigo: { type: "string" } },
            },
            Kestrel: { allOf: [{ $ref: "#/components/schemas/Amber" }], properties: {} },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/Harbor", "remove", "U", 1],
      ["components/schemas/Amber/properties/indigo", "remove", "N", 1],
      ["components/schemas/Kestrel/properties/indigo", "remove", "U", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-139",
    title: 'default value `{"type":"Delta"}` to `birch` in Request Body content (application/json) (+1 more)',
    covers: ["cmx:openapitools:AllOfOneOfDiffTest.java::allOfReferringToOneOfSchemasAreSupported"],
    notes: ["TE-openapitools-missed-default"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            post: {
              responses: {},
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
            },
          },
        },
        components: {
          schemas: {
            Amber: { properties: { birch: { $ref: "#/components/schemas/Cedar" } } },
            Cedar: {
              oneOf: [{ $ref: "#/components/schemas/Cedar.Delta" }, {}],
              discriminator: { propertyName: "type" },
            },
            "Cedar.Delta": {},
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            post: {
              responses: {},
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
            },
          },
        },
        components: {
          schemas: {
            Amber: {
              properties: { birch: { default: { type: "Delta" }, allOf: [{ $ref: "#/components/schemas/Cedar" }] } },
            },
            Cedar: {
              oneOf: [{ $ref: "#/components/schemas/Cedar.Delta" }, {}],
              discriminator: { propertyName: "type" },
            },
            "Cedar.Delta": {},
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/birch/default", "add", "N", 1],
      ["components/schemas/Amber/properties/birch/default", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-140",
    title: "schema component `Delta` (+1 more)",
    covers: ["cmx:openapitools:Issue887Test.java::testDirectArrayToAllOfArrayAreEquals"],
    notes: ["CONV-component-declaration-reported"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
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
        components: {
          schemas: {
            Birch: { properties: { cedar: { type: "array", items: { $ref: "#/components/schemas/Delta" } } } },
            Delta: { type: "object", properties: { value: { type: "string" } } },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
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
        components: {
          schemas: {
            Birch: { properties: { cedar: { allOf: [{ $ref: "#/components/schemas/Cedar" }] } } },
            Cedar: { type: "array", items: { type: "object", properties: { value: { type: "string" } } } },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/Delta", "remove", "U", 1],
      ["components/schemas/Cedar", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-141",
    title:
      "type definition of `cedar[].value` from `string` to `integer` in Response 200 content (application/json) (+3 more)",
    covers: ["cmx:openapitools:Issue920Test.java::testDirectArrayToAllOfArrayDetectsChangedItemType"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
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
        components: {
          schemas: {
            Birch: { properties: { cedar: { type: "array", items: { $ref: "#/components/schemas/Delta" } } } },
            Delta: { type: "object", properties: { value: { type: "string" } } },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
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
        components: {
          schemas: {
            Birch: { properties: { cedar: { allOf: [{ $ref: "#/components/schemas/Cedar" }] } } },
            Cedar: { type: "array", items: { type: "object", properties: { value: { type: "integer" } } } },
          },
        },
      },
    ],
    expect: [
      [
        "paths/~1amber/get/responses/200/content/application~1json/schema/properties/cedar/items/properties/value/type",
        "replace",
        "B",
        1,
      ],
      ["components/schemas/Delta", "remove", "U", 1],
      ["components/schemas/Birch/properties/cedar/items/properties/value/type", "replace", "B", 1],
      ["components/schemas/Cedar", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-142",
    title: "required status from `allOf[amber].birch` in Response 200 content (application/json) (+22 more)",
    covers: [
      "cmx:openapitools:OneOfDiffTest.java::testComposedSchemaDiff",
      "cmx:oasdiff:data/cases::all-of/disclaimer-property-named-like-an-all-of-path-is-not-one",
      "cmx:oasdiff:data/cases::all-of/request-property-all-of-added-annotation-only-at-property-emits-info",
      "cmx:oasdiff:data/cases::all-of/request-property-all-of-added-annotation-only-emits-info",
      "cmx:oasdiff:data/cases::all-of/request-property-all-of-added-with-sources-inline",
      "cmx:oasdiff:data/cases::all-of/response-property-all-of-added-annotation-only-emits-info-with-distinct-id",
      "cmx:oasdiff:data/cases::all-of/response-property-all-of-added-with-sources-inline",
      "cmx:oasdiff:data/cases::all-of/response-two-subschemas-edited",
      "cmx:oasdiff:data/cases::any-of/response-two-subschemas-edited",
      "cmx:oasdiff:data/cases::one-of/request-two-subschemas-edited",
      "cmx:oasdiff:data/cases::one-of/response-subschema-removed-and-another-edited",
      "cmx:oasdiff:data/cases::one-of/response-two-subschemas-edited",
      "cmx:oasdiff:data/cases::one-of/response-two-subschemas-edited-and-reordered",
      "cmx:oasdiff:diff/diff_x_of_test.go::TestOneOf_TwoInlineDuplicate",
      "cmx:oasdiff:diff/diff_x_of_test.go::TestOneOf_TwoInlineOneModified",
      "oasdiff:response-property-became-optional",
      "oasdiff:request-property-all-of-added-annotation-only",
      "oasdiff:request-body-all-of-added-annotation-only",
      "oasdiff:request-body-all-of-added",
      "oasdiff:response-body-all-of-added-annotation-only",
      "oasdiff:response-body-all-of-added",
      "oasdiff:response-optional-property-added",
      "oasdiff:response-property-enum-value-removed",
      "oasdiff:new-optional-request-property",
      "oasdiff:request-property-enum-value-added",
      "oasdiff:response-body-one-of-removed",
    ],
    notes: ["RC-conv-response-risky-tier", "RC-conv-structural-ref", "POLICY-160"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { "allOf[amber]": { required: ["birch"], properties: { birch: {} } } } },
                    },
                  },
                },
              },
            },
          },
          "/cedar": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { delta: { properties: {} } } } } },
              },
              responses: {},
            },
          },
          "/ember": {
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { oneOf: [{}, {}] } } } },
              },
            },
          },
          "/fable": {
            post: { requestBody: { content: { "application/json": { schema: { properties: {} } } } }, responses: {} },
          },
          "/garnet": {
            post: { requestBody: { content: { "application/json": { schema: { allOf: [{}, {}] } } } }, responses: {} },
          },
          "/indigo": {
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { properties: {} } } } },
              },
            },
          },
          "/jasper": {
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { allOf: [{}, {}] } } } },
              },
            },
          },
          "/lagoon": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { allOf: [{ properties: {} }, {}, { properties: { maple: { enum: ["x", "y", "z"] } } }] },
                    },
                  },
                },
              },
            },
          },
          "/onyx": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        anyOf: [
                          { type: "object", properties: { type: { type: "string", enum: ["a"] } }, required: ["type"] },
                          { type: "object", properties: { type: { type: "string", enum: ["b"] } }, required: ["type"] },
                          {
                            type: "object",
                            properties: {
                              type: { type: "string", enum: ["c"] },
                              pepper: { type: "string", enum: ["x", "y", "z"] },
                            },
                            required: ["type"],
                          },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/raven": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { oneOf: [{ properties: {} }, {}, { properties: { saffron: { enum: ["x", "y"] } } }] },
                  },
                },
              },
              responses: {},
            },
          },
          "/umber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [
                          {},
                          { type: "object", required: ["type"], properties: { type: { type: "string", enum: ["b"] } } },
                          {
                            type: "object",
                            required: ["type"],
                            properties: {
                              type: { type: "string", enum: ["c"] },
                              velvet: { type: "string", enum: ["x", "y", "z"] },
                            },
                          },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/willow": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [{ properties: {} }, {}, { properties: { yarrow: { enum: ["x", "y", "z"] } } }],
                      },
                    },
                  },
                },
              },
            },
          },
          "/acorn": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [
                          { type: "string", maxLength: 10 },
                          { type: "integer", maximum: 100 },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/basil": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { oneOf: [{ properties: { cobalt: { type: "string" } } }, {}] } },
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
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { properties: { "allOf[amber]": { properties: { birch: {} } } } } },
                  },
                },
              },
            },
          },
          "/cedar": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: { delta: { properties: {}, allOf: [{ title: "Text 2", description: "Text 3" }] } },
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/ember": {
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { oneOf: [{}, {}] } } } },
              },
            },
          },
          "/fable": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { properties: {}, allOf: [{ title: "Text 2", description: "Text 3" }] },
                  },
                },
              },
              responses: {},
            },
          },
          "/garnet": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { allOf: [{}, {}, { properties: { harbor: { type: "integer" } } }] } },
                },
              },
              responses: {},
            },
          },
          "/indigo": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: {}, allOf: [{ title: "Text 3", description: "Text 4" }] },
                    },
                  },
                },
              },
            },
          },
          "/jasper": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { allOf: [{}, {}, { properties: { kestrel: { type: "integer" } } }] },
                    },
                  },
                },
              },
            },
          },
          "/lagoon": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        allOf: [
                          { properties: { nectar: { type: "integer" } } },
                          {},
                          { properties: { maple: { enum: ["x", "y"] } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/onyx": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        anyOf: [
                          {
                            type: "object",
                            properties: { type: { type: "string", enum: ["a"] }, quartz: { type: "integer" } },
                            required: ["type"],
                          },
                          { type: "object", properties: { type: { type: "string", enum: ["b"] } }, required: ["type"] },
                          {
                            type: "object",
                            properties: {
                              type: { type: "string", enum: ["c"] },
                              pepper: { type: "string", enum: ["x", "y"] },
                            },
                            required: ["type"],
                          },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/raven": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [
                        { properties: { timber: { type: "integer" } } },
                        {},
                        { properties: { saffron: { enum: ["x", "y", "z"] } } },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/umber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [
                          {},
                          {
                            type: "object",
                            required: ["type"],
                            properties: {
                              type: { type: "string", enum: ["c"] },
                              velvet: { type: "string", enum: ["x", "y"] },
                            },
                          },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/willow": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [
                          { properties: { zephyr: { type: "integer" } } },
                          {},
                          { properties: { yarrow: { enum: ["x", "y"] } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/acorn": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [
                          { type: "integer", maximum: 50 },
                          { type: "string", maxLength: 5 },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/basil": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { oneOf: [{}, { properties: { dahlia: { type: "string" } } }] } },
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
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/allOf[amber]/required/0",
        "remove",
        "R",
        1,
      ],
      ["paths/~1cedar/post/requestBody/content/application~1json/schema/properties/delta/title", "add", "A", 1],
      ["paths/~1cedar/post/requestBody/content/application~1json/schema/properties/delta/description", "add", "A", 1],
      ["paths/~1fable/post/requestBody/content/application~1json/schema/title", "add", "A", 1],
      ["paths/~1fable/post/requestBody/content/application~1json/schema/description", "add", "A", 1],
      ["paths/~1garnet/post/requestBody/content/application~1json/schema/properties/harbor", "add", "N", 1],
      ["paths/~1indigo/get/responses/200/content/application~1json/schema/title", "add", "A", 1],
      ["paths/~1indigo/get/responses/200/content/application~1json/schema/description", "add", "A", 1],
      ["paths/~1jasper/get/responses/200/content/application~1json/schema/properties/kestrel", "add", "N", 1],
      ["paths/~1lagoon/get/responses/200/content/application~1json/schema/properties/maple/enum/2", "remove", "N", 1],
      ["paths/~1lagoon/get/responses/200/content/application~1json/schema/properties/nectar", "add", "N", 1],
      ["paths/~1onyx/get/responses/200/content/application~1json/schema/anyOf/0/properties/quartz", "add", "N", 1],
      [
        "paths/~1onyx/get/responses/200/content/application~1json/schema/anyOf/2/properties/pepper/enum/2",
        "remove",
        "N",
        1,
      ],
      ["paths/~1raven/post/requestBody/content/application~1json/schema/oneOf/0/properties/timber", "add", "N", 1],
      [
        "paths/~1raven/post/requestBody/content/application~1json/schema/oneOf/2/properties/saffron/enum/2",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1umber/get/responses/200/content/application~1json/schema/oneOf/1/properties/velvet/enum/2",
        "remove",
        "N",
        1,
      ],
      ["paths/~1umber/get/responses/200/content/application~1json/schema/oneOf/1", "remove", "N", 1],
      ["paths/~1willow/get/responses/200/content/application~1json/schema/oneOf/0/properties/zephyr", "add", "N", 1],
      [
        "paths/~1willow/get/responses/200/content/application~1json/schema/oneOf/2/properties/yarrow/enum/2",
        "remove",
        "N",
        1,
      ],
      ["paths/~1acorn/get/responses/200/content/application~1json/schema/oneOf/1/maxLength", "replace", "N", 1],
      ["paths/~1acorn/get/responses/200/content/application~1json/schema/oneOf/0/maximum", "replace", "N", 1],
      ["paths/~1basil/get/responses/200/content/application~1json/schema/oneOf/1/properties/cobalt", "remove", "N", 1],
      ["paths/~1basil/get/responses/200/content/application~1json/schema/oneOf/1/properties/dahlia", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-143",
    title: "discriminator property name `garnet` in Request Body content (application/json) (+10 more)",
    covers: [
      "cmx:openapitools:OneOfDiffTest.java::testOneOfDiscrimitatorChanged",
      "cmx:openapitools:RecursiveSchemaTest.java::testDiffAllOfWrappedAgainstBareCycle",
      "cmx:openapitools:RecursiveSchemaTest.java::testDiffChangedInsideAllOfWrappedCycle",
      "cmx:openapitools:RecursiveSchemaTest.java::testDiffSameWithAllOfWrappedCycle",
    ],
    notes: ["ISSUE-456"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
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
          "/ember": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [{ $ref: "#/components/schemas/A" }, {}],
                      discriminator: { propertyName: "fable" },
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/harbor": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Indigo" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: {
              properties: {
                cedar: { title: "First", allOf: [{ $ref: "#/components/schemas/First" }], description: "Text 4" },
              },
            },
            First: { properties: { delta: { allOf: [{ $ref: "#/components/schemas/Delta" }] } } },
            Delta: { properties: { cedar: { allOf: [{ $ref: "#/components/schemas/First" }] } } },
            A: {},
            Indigo: { properties: { jasper: { allOf: [{ $ref: "#/components/schemas/Kestrel" }] } } },
            Kestrel: {
              properties: { name: { type: "string" }, lagoon: { allOf: [{ $ref: "#/components/schemas/Maple" }] } },
            },
            Maple: {
              properties: { jasper: { allOf: [{ $ref: "#/components/schemas/Kestrel" }], description: "Text 3" } },
            },
            Nectar: { properties: { onyx: { allOf: [{ $ref: "#/components/schemas/Pepper" }] } } },
            Pepper: { properties: { quartz: { allOf: [{ $ref: "#/components/schemas/Raven" }] } } },
            Raven: { properties: { onyx: { allOf: [{ $ref: "#/components/schemas/Pepper" }] } } },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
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
          "/ember": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [{ $ref: "#/components/schemas/A" }, {}],
                      discriminator: { propertyName: "garnet" },
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/harbor": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Indigo" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: { properties: { cedar: { $ref: "#/components/schemas/First" } } },
            First: { properties: { delta: { allOf: [{ $ref: "#/components/schemas/Delta" }] } } },
            Delta: { properties: { cedar: { allOf: [{ $ref: "#/components/schemas/First" }] } } },
            A: {},
            Indigo: { properties: { jasper: { allOf: [{ $ref: "#/components/schemas/Kestrel" }] } } },
            Kestrel: {
              properties: { name: { type: "integer" }, lagoon: { allOf: [{ $ref: "#/components/schemas/Maple" }] } },
            },
            Maple: {
              properties: { jasper: { allOf: [{ $ref: "#/components/schemas/Kestrel" }], description: "Text 3" } },
            },
            Nectar: { properties: { onyx: { allOf: [{ $ref: "#/components/schemas/Pepper" }] } } },
            Pepper: { properties: { quartz: { allOf: [{ $ref: "#/components/schemas/Raven" }] } } },
            Raven: { properties: { onyx: { allOf: [{ $ref: "#/components/schemas/Pepper" }] } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1ember/post/requestBody/content/application~1json/schema/discriminator/propertyName", "replace", "B", 1],
      [
        "paths/~1harbor/get/responses/200/content/application~1json/schema/properties/jasper/properties/name/type",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1harbor/get/responses/200/content/application~1json/schema/properties/jasper/properties/lagoon/properties/jasper/properties/name/type",
        "replace",
        "B",
        1,
      ],
      ["components/schemas/Birch/properties/cedar/title", "remove", "A", 1],
      ["components/schemas/Birch/properties/cedar/description", "remove", "A", 1],
      ["components/schemas/Indigo/properties/jasper/properties/name/type", "replace", "B", 1],
      [
        "components/schemas/Indigo/properties/jasper/properties/lagoon/properties/jasper/properties/name/type",
        "replace",
        "B",
        1,
      ],
      ["components/schemas/Kestrel/properties/name/type", "replace", "B", 1],
      ["components/schemas/Kestrel/properties/lagoon/properties/jasper/properties/name/type", "replace", "B", 1],
      ["components/schemas/Maple/properties/jasper/properties/name/type", "replace", "B", 1],
      [
        "components/schemas/Maple/properties/jasper/properties/lagoon/properties/jasper/properties/name/type",
        "replace",
        "B",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-144",
    title: "no change",
    covers: ["cmx:openapitools:OneOfDiffTest.java::testOneOfDiscrimitatorMissingDifferentOrder"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/A" }, {}] } } },
              },
              responses: {},
            },
          },
        },
        components: { schemas: { A: {} } },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { oneOf: [{}, { $ref: "#/components/schemas/A" }] } } },
              },
              responses: {},
            },
          },
        },
        components: { schemas: { A: {} } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-145",
    title: "no change",
    covers: ["cmx:openapitools:OneOfDiffTest.java::testOneOfDiscrimitatorMissingSameOrder"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/A" }, {}] } } },
              },
              responses: {},
            },
          },
        },
        components: { schemas: { A: {} } },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/A" }, {}] } } },
              },
              responses: {},
            },
          },
        },
        components: { schemas: { A: {} } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-146",
    title: "document metadata (info.title) from `Text 1` to `Text 3` (+2 more)",
    covers: ["cmx:openapitools:OneOfDiffTest.java::testOneOfToAnyOfDoesNotThrow"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/example": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Amber: { oneOf: [{ $ref: "#/components/schemas/Birch" }, { $ref: "#/components/schemas/Cedar" }] },
            Birch: {},
            Cedar: {},
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 3", version: "1.0.0" },
        paths: {
          "/example": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Amber: { anyOf: [{ $ref: "#/components/schemas/Birch" }, { $ref: "#/components/schemas/Cedar" }] },
            Birch: {},
            Cedar: {},
          },
        },
      },
    ],
    expect: [
      ["info/title", "replace", "A", 1],
      ["paths/~1example/get/responses/200/content/application~1json/schema", "rename", "B", 1],
      ["components/schemas/Amber", "rename", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-147",
    title: "document metadata (info.title) from `Text 1` to `Text 2` (+7 more)",
    covers: ["cmx:openapitools:SchemaDiffTest.java::testAllOfDiff"],
    notes: ["RC-rename-inner-diff-description-self-ref"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/allof/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { allOf: [{ $ref: "#/components/schemas/Birch" }, { $ref: "#/components/schemas/Cedar" }] },
                  },
                },
              },
              responses: {},
            },
          },
        },
        components: {
          schemas: {
            Birch: { required: ["delta"] },
            Cedar: { type: "object", properties: { ember: { type: "boolean" } } },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 2", version: "1.0.0" },
        paths: {
          "/allof/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { allOf: [{ $ref: "#/components/schemas/Birch" }, { $ref: "#/components/schemas/Fable" }] },
                  },
                },
              },
              responses: {},
            },
          },
        },
        components: { schemas: { Birch: {}, Fable: { type: "object", properties: { garnet: { type: "number" } } } } },
      },
    ],
    expect: [
      ["info/title", "replace", "A", 1],
      ["paths/~1allof~1amber/post/requestBody/content/application~1json/schema/properties/ember", "remove", "R", 1],
      ["paths/~1allof~1amber/post/requestBody/content/application~1json/schema/properties/garnet", "add", "N", 1],
      ["paths/~1allof~1amber/post/requestBody/content/application~1json/schema/required/0", "remove", "N", 1],
      ["components/schemas", "rename", "A", 1],
      ["components/schemas/Birch/required/0", "remove", "N", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["components/schemas/Fable/properties/ember", "remove", "R", 1],
      ["components/schemas/Fable/properties/garnet", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-148",
    title: "document metadata (info.title) from `Text 1` to `Text 2` (+7 more)",
    covers: ["cmx:openapitools:SchemaDiffTest.java::testAnyOfDiff"],
    notes: ["RC-rename-inner-diff-description-self-ref"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/anyof/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { anyOf: [{ $ref: "#/components/schemas/Birch" }, { $ref: "#/components/schemas/Cedar" }] },
                  },
                },
              },
              responses: {},
            },
          },
        },
        components: {
          schemas: {
            Birch: { required: ["delta"] },
            Cedar: { type: "object", properties: { ember: { type: "boolean" } } },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 2", version: "1.0.0" },
        paths: {
          "/anyof/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { anyOf: [{ $ref: "#/components/schemas/Birch" }, { $ref: "#/components/schemas/Fable" }] },
                  },
                },
              },
              responses: {},
            },
          },
        },
        components: { schemas: { Birch: {}, Fable: { type: "object", properties: { garnet: { type: "number" } } } } },
      },
    ],
    expect: [
      ["info/title", "replace", "A", 1],
      ["paths/~1anyof~1amber/post/requestBody/content/application~1json/schema/anyOf/0/required/0", "remove", "N", 1],
      [
        "paths/~1anyof~1amber/post/requestBody/content/application~1json/schema/anyOf/1/properties/ember",
        "remove",
        "R",
        1,
      ],
      [
        "paths/~1anyof~1amber/post/requestBody/content/application~1json/schema/anyOf/1/properties/garnet",
        "add",
        "N",
        1,
      ],
      ["components/schemas", "rename", "A", 1],
      ["components/schemas/Birch/required/0", "remove", "N", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["components/schemas/Fable/properties/ember", "remove", "R", 1],
      ["components/schemas/Fable/properties/garnet", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-149",
    title: "anyOf schema in schema component `Amber` (+1 more)",
    covers: ["cmx:openapi-changes:cmd/component_report_test.go::TestReportFormats_CountSeparateBranchesOnOneLine"],
    notes: ["RC-conv-unused-components-unclassified"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1" },
        components: { schemas: { Amber: { anyOf: [{ type: "integer" }, { type: "object" }, { type: "string" }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1" },
        components: { schemas: { Amber: { anyOf: [{ type: "integer" }] } } },
      },
    ],
    expect: [
      ["components/schemas/Amber/anyOf/1", "remove", "U", 1],
      ["components/schemas/Amber/anyOf/2", "remove", "U", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-150",
    title: "`title` `Text 2` in schema component `Text 2`",
    covers: [
      "cmx:openapi-changes:cmd/report_test.go::TestRunLeftRightReport_ComposedSchemaTitleRemovalDoesNotMislabelAsAnyOf",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0" },
        components: { schemas: { "Text 2": { title: "Text 2", allOf: [{}] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0" },
        components: { schemas: { "Text 2": { allOf: [{}] } } },
      },
    ],
    expect: [["components/schemas/Text 2/title", "remove", "U", 1]],
  },
  {
    id: "AD-COMBINATORS-151",
    title: "required status to `delta` in query parameter `birch` (+6 more)",
    covers: [
      "cmx:oasdiff:checker/required_across_all_of_test.go::TestPropertyBecameRequiredAcrossAllOf/a required list beside a $ref, which OpenAPI 3.1 has",
      "cmx:oasdiff:data/cases::any-of/request-property-any-of-inline-enum-refactor-to-ref",
      "oasdiff:request-header-property-became-required",
      "oasdiff:request-property-became-required",
      "oasdiff:response-property-became-required",
    ],
    notes: ["RC-tool-oasdiff-allof-disclaimer-cap", "RC-conv-structural-ref"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                { name: "birch", in: "query", schema: { required: ["name"] } },
                { name: "X-Options", in: "header", schema: { required: ["name"] } },
              ],
              requestBody: {
                content: { "application/json": { schema: { $ref: "#/components/schemas/Cedar", required: ["name"] } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { $ref: "#/components/schemas/Cedar", required: ["name"] } },
                  },
                },
              },
            },
          },
          "/ember/{fable}": {
            put: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Garnet" } } } },
            },
          },
        },
        components: {
          schemas: {
            Cedar: {},
            Garnet: {
              properties: {
                harbor: { anyOf: [{ type: "string", enum: ["user", "indigo"] }, { type: "null" }], title: "Text 2" },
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
              parameters: [
                { name: "birch", in: "query", schema: { required: ["name", "delta"] } },
                { name: "X-Options", in: "header", schema: { required: ["name", "delta"] } },
              ],
              requestBody: {
                content: {
                  "application/json": { schema: { $ref: "#/components/schemas/Cedar", required: ["name", "delta"] } },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { $ref: "#/components/schemas/Cedar", required: ["name", "delta"] } },
                  },
                },
              },
            },
          },
          "/ember/{fable}": {
            put: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Garnet" } } } },
            },
          },
        },
        components: {
          schemas: {
            Cedar: {},
            Garnet: { properties: { harbor: { anyOf: [{ $ref: "#/components/schemas/Jasper" }, { type: "null" }] } } },
            Jasper: { type: "string", enum: ["user", "indigo"], title: "Jasper" },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/parameters/0/schema/required/1", "add", "B", 1],
      ["paths/~1amber/post/parameters/1/schema/required/1", "add", "B", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/required/1", "add", "B", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema/required/1", "add", "N", 1],
      ["components/schemas/Garnet/properties/harbor/title", "replace", "A", 1],
      ["components/schemas/Garnet/properties/harbor/title", "remove", "A", 1],
      ["components/schemas/Jasper", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-152",
    title: "required status to `name` in schema component `A`",
    covers: ["cmx:oasdiff:checker/required_across_all_of_test.go::TestRequirementKeptByAllOfSibling/revision to base"],
    notes: ["RC-conv-allof-sibling-requirement", "ISSUE-478"],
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
                    schema: { allOf: [{ $ref: "#/components/schemas/A" }, { $ref: "#/components/schemas/B" }] },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { allOf: [{}, { $ref: "#/components/schemas/B" }] } } },
                },
              },
            },
          },
        },
        components: { schemas: { A: {}, B: { required: ["name"] } } },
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
                    schema: { allOf: [{ $ref: "#/components/schemas/A" }, { $ref: "#/components/schemas/B" }] },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { allOf: [{}, { $ref: "#/components/schemas/B" }] } } },
                },
              },
            },
          },
        },
        components: { schemas: { A: { required: ["name"] }, B: { required: ["name"] } } },
      },
    ],
    expect: [["components/schemas/A/required/0", "add", "A", 1]],
  },
  {
    id: "AD-COMBINATORS-153",
    title: "readOnly status from `name` in query parameter `birch` (+4 more)",
    covers: [
      "cmx:oasdiff:data/cases::all-of/required-property-became-not-read-only-across-all-of",
      "oasdiff:request-required-property-became-not-read-only",
      "oasdiff:response-required-property-became-not-read-only",
    ],
    notes: ["RC-conv-readonly-request"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                {
                  name: "birch",
                  in: "query",
                  schema: {
                    allOf: [{ $ref: "#/components/schemas/Cedar" }, { $ref: "#/components/schemas/Required" }],
                  },
                },
                {
                  name: "X-Options",
                  in: "header",
                  schema: {
                    allOf: [{ $ref: "#/components/schemas/Cedar" }, { $ref: "#/components/schemas/Required" }],
                  },
                },
              ],
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      allOf: [{ $ref: "#/components/schemas/Cedar" }, { $ref: "#/components/schemas/Required" }],
                    },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { allOf: [{ $ref: "#/components/schemas/Cedar" }, {}] } } },
                },
              },
            },
          },
        },
        components: {
          schemas: { Cedar: { properties: { name: { readOnly: true } } }, Required: { required: ["name"] } },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                {
                  name: "birch",
                  in: "query",
                  schema: {
                    allOf: [{ $ref: "#/components/schemas/Cedar" }, { $ref: "#/components/schemas/Required" }],
                  },
                },
                {
                  name: "X-Options",
                  in: "header",
                  schema: {
                    allOf: [{ $ref: "#/components/schemas/Cedar" }, { $ref: "#/components/schemas/Required" }],
                  },
                },
              ],
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      allOf: [{ $ref: "#/components/schemas/Cedar" }, { $ref: "#/components/schemas/Required" }],
                    },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { allOf: [{ $ref: "#/components/schemas/Cedar" }, {}] } } },
                },
              },
            },
          },
        },
        components: { schemas: { Cedar: { properties: { name: {} } }, Required: { required: ["name"] } } },
      },
    ],
    expect: [
      ["paths/~1amber/post/parameters/0/schema/properties/name/readOnly", "remove", "B", 1],
      ["paths/~1amber/post/parameters/1/schema/properties/name/readOnly", "remove", "B", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/name/readOnly", "remove", "B", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema/properties/name/readOnly", "remove", "N", 1],
      ["components/schemas/Cedar/properties/name/readOnly", "remove", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-154",
    title: "property `delta` in query parameter `birch` (+9 more)",
    covers: [
      "cmx:oasdiff:data/cases::all-of/required-property-removed-across-all-of",
      "oasdiff:request-property-removed",
      "oasdiff:response-required-property-removed",
    ],
    notes: ["RC-tool-oasdiff-allof-disclaimer-cap"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                {
                  name: "birch",
                  in: "query",
                  schema: {
                    allOf: [{ $ref: "#/components/schemas/Cedar" }, { $ref: "#/components/schemas/Required" }],
                  },
                },
                {
                  name: "X-Options",
                  in: "header",
                  schema: {
                    allOf: [{ $ref: "#/components/schemas/Cedar" }, { $ref: "#/components/schemas/Required" }],
                  },
                },
              ],
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      allOf: [{ $ref: "#/components/schemas/Cedar" }, { $ref: "#/components/schemas/Required" }],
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
                        allOf: [{ $ref: "#/components/schemas/Cedar" }, { $ref: "#/components/schemas/Required" }],
                      },
                    },
                  },
                },
              },
            },
          },
        },
        components: {
          schemas: { Cedar: { properties: { delta: { type: "integer" } } }, Required: { required: ["name", "delta"] } },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                {
                  name: "birch",
                  in: "query",
                  schema: {
                    allOf: [{ $ref: "#/components/schemas/Cedar" }, { $ref: "#/components/schemas/Required" }],
                  },
                },
                {
                  name: "X-Options",
                  in: "header",
                  schema: {
                    allOf: [{ $ref: "#/components/schemas/Cedar" }, { $ref: "#/components/schemas/Required" }],
                  },
                },
              ],
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      allOf: [{ $ref: "#/components/schemas/Cedar" }, { $ref: "#/components/schemas/Required" }],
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
                        allOf: [{ $ref: "#/components/schemas/Cedar" }, { $ref: "#/components/schemas/Required" }],
                      },
                    },
                  },
                },
              },
            },
          },
        },
        components: { schemas: { Cedar: { properties: {} }, Required: { required: ["name"] } } },
      },
    ],
    expect: [
      ["paths/~1amber/post/parameters/0/schema/properties/delta", "remove", "R", 1],
      ["paths/~1amber/post/parameters/0/schema/required/1", "remove", "N", 1],
      ["paths/~1amber/post/parameters/1/schema/properties/delta", "remove", "R", 1],
      ["paths/~1amber/post/parameters/1/schema/required/1", "remove", "N", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/delta", "remove", "R", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/required/1", "remove", "N", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema/properties/delta", "remove", "B", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema/required/1", "remove", "B", 1],
      ["components/schemas/Cedar/properties/delta", "remove", "R", 1],
      ["components/schemas/Required/required/1", "remove", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-155",
    title: "conditional schema in Request Body content (application/json) (+31 more)",
    covers: [
      "cmx:oasdiff:data/cases::if/body-if-added",
      "cmx:oasdiff:data/cases::if/body-if-removed",
      "cmx:oasdiff:data/cases::if/property-if-added",
      "cmx:oasdiff:data/cases::if/property-if-removed",
      "cmx:oasdiff:data/cases::not/body-not-added",
      "cmx:oasdiff:data/cases::not/body-not-removed",
      "cmx:oasdiff:data/cases::not/property-not-added",
      "cmx:oasdiff:data/cases::not/property-not-removed",
      "oasdiff:request-body-else-added",
      "oasdiff:request-body-if-added",
      "oasdiff:request-body-then-added",
      "oasdiff:response-body-else-added",
      "oasdiff:response-body-if-added",
      "oasdiff:response-body-then-added",
      "oasdiff:request-body-else-removed",
      "oasdiff:request-body-if-removed",
      "oasdiff:request-body-then-removed",
      "oasdiff:response-body-else-removed",
      "oasdiff:response-body-if-removed",
      "oasdiff:response-body-then-removed",
      "oasdiff:request-property-else-added",
      "oasdiff:request-property-if-added",
      "oasdiff:request-property-then-added",
      "oasdiff:response-property-else-added",
      "oasdiff:response-property-if-added",
      "oasdiff:response-property-then-added",
      "oasdiff:request-property-else-removed",
      "oasdiff:request-property-if-removed",
      "oasdiff:request-property-then-removed",
      "oasdiff:response-property-else-removed",
      "oasdiff:response-property-if-removed",
      "oasdiff:response-property-then-removed",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: { content: { "application/json": { schema: {} } } },
              responses: { "200": { description: "Text 2", content: { "application/json": { schema: {} } } } },
            },
          },
          "/cedar": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      if: { properties: { name: { const: "delta" } } },
                      then: { required: ["name"] },
                      else: { properties: { name: { type: "string" } } },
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
                        if: { properties: { name: { const: "delta" } } },
                        then: { required: ["name"] },
                        else: { properties: { name: { type: "string" } } },
                      },
                    },
                  },
                },
              },
            },
          },
          "/ember": {
            post: {
              requestBody: { content: { "application/json": { schema: { properties: { fable: {} } } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { fable: {} } } } },
                },
              },
            },
          },
          "/harbor": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: {
                        indigo: {
                          if: { properties: { name: { const: "jasper" } } },
                          then: { required: ["name"] },
                          else: { properties: { name: { type: "string" } } },
                        },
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
                      schema: {
                        properties: {
                          indigo: {
                            if: { properties: { name: { const: "jasper" } } },
                            then: { required: ["name"] },
                            else: { properties: { name: { type: "string" } } },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
          "/kestrel": {
            post: {
              requestBody: { content: { "application/json": { schema: {} } } },
              responses: { "200": { description: "Text 2", content: { "application/json": { schema: {} } } } },
            },
          },
          "/maple": {
            post: {
              requestBody: { content: { "application/json": { schema: { not: { const: "nectar" } } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { not: { const: "nectar" } } } },
                },
              },
            },
          },
          "/onyx": {
            post: {
              requestBody: { content: { "application/json": { schema: { properties: { pepper: {} } } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { pepper: {} } } } },
                },
              },
            },
          },
          "/raven": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { saffron: { not: { const: "timber" } } } } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { properties: { saffron: { not: { const: "timber" } } } } },
                  },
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
                  "application/json": {
                    schema: {
                      if: { properties: { name: { const: "birch" } } },
                      then: { required: ["name"] },
                      else: { properties: { name: { type: "string" } } },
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
                        if: { properties: { name: { const: "birch" } } },
                        then: { required: ["name"] },
                        else: { properties: { name: { type: "string" } } },
                      },
                    },
                  },
                },
              },
            },
          },
          "/cedar": {
            post: {
              requestBody: { content: { "application/json": { schema: {} } } },
              responses: { "200": { description: "Text 2", content: { "application/json": { schema: {} } } } },
            },
          },
          "/ember": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: {
                        fable: {
                          if: { properties: { name: { const: "garnet" } } },
                          then: { required: ["name"] },
                          else: { properties: { name: { type: "string" } } },
                        },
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
                      schema: {
                        properties: {
                          fable: {
                            if: { properties: { name: { const: "garnet" } } },
                            then: { required: ["name"] },
                            else: { properties: { name: { type: "string" } } },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
          "/harbor": {
            post: {
              requestBody: { content: { "application/json": { schema: { properties: { indigo: {} } } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { indigo: {} } } } },
                },
              },
            },
          },
          "/kestrel": {
            post: {
              requestBody: { content: { "application/json": { schema: { not: { const: "lagoon" } } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { not: { const: "lagoon" } } } },
                },
              },
            },
          },
          "/maple": {
            post: {
              requestBody: { content: { "application/json": { schema: {} } } },
              responses: { "200": { description: "Text 2", content: { "application/json": { schema: {} } } } },
            },
          },
          "/onyx": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { pepper: { not: { const: "quartz" } } } } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { pepper: { not: { const: "quartz" } } } } } },
                },
              },
            },
          },
          "/raven": {
            post: {
              requestBody: { content: { "application/json": { schema: { properties: { saffron: {} } } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { saffron: {} } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/requestBody/content/application~1json/schema/if", "add", "B", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/then", "add", "B", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/else", "add", "B", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema/if", "add", "N", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema/then", "add", "N", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema/else", "add", "N", 1],
      ["paths/~1cedar/post/requestBody/content/application~1json/schema/if", "remove", "N", 1],
      ["paths/~1cedar/post/requestBody/content/application~1json/schema/then", "remove", "N", 1],
      ["paths/~1cedar/post/requestBody/content/application~1json/schema/else", "remove", "N", 1],
      ["paths/~1cedar/post/responses/200/content/application~1json/schema/if", "remove", "B", 1],
      ["paths/~1cedar/post/responses/200/content/application~1json/schema/then", "remove", "B", 1],
      ["paths/~1cedar/post/responses/200/content/application~1json/schema/else", "remove", "B", 1],
      ["paths/~1ember/post/requestBody/content/application~1json/schema/properties/fable/if", "add", "B", 1],
      ["paths/~1ember/post/requestBody/content/application~1json/schema/properties/fable/then", "add", "B", 1],
      ["paths/~1ember/post/requestBody/content/application~1json/schema/properties/fable/else", "add", "B", 1],
      ["paths/~1ember/post/responses/200/content/application~1json/schema/properties/fable/if", "add", "N", 1],
      ["paths/~1ember/post/responses/200/content/application~1json/schema/properties/fable/then", "add", "N", 1],
      ["paths/~1ember/post/responses/200/content/application~1json/schema/properties/fable/else", "add", "N", 1],
      ["paths/~1harbor/post/requestBody/content/application~1json/schema/properties/indigo/if", "remove", "N", 1],
      ["paths/~1harbor/post/requestBody/content/application~1json/schema/properties/indigo/then", "remove", "N", 1],
      ["paths/~1harbor/post/requestBody/content/application~1json/schema/properties/indigo/else", "remove", "N", 1],
      ["paths/~1harbor/post/responses/200/content/application~1json/schema/properties/indigo/if", "remove", "B", 1],
      ["paths/~1harbor/post/responses/200/content/application~1json/schema/properties/indigo/then", "remove", "B", 1],
      ["paths/~1harbor/post/responses/200/content/application~1json/schema/properties/indigo/else", "remove", "B", 1],
      ["paths/~1kestrel/post/requestBody/content/application~1json/schema/not", "add", "B", 1],
      ["paths/~1kestrel/post/responses/200/content/application~1json/schema/not", "add", "N", 1],
      ["paths/~1maple/post/requestBody/content/application~1json/schema/not", "remove", "N", 1],
      ["paths/~1maple/post/responses/200/content/application~1json/schema/not", "remove", "B", 1],
      ["paths/~1onyx/post/requestBody/content/application~1json/schema/properties/pepper/not", "add", "B", 1],
      ["paths/~1onyx/post/responses/200/content/application~1json/schema/properties/pepper/not", "add", "N", 1],
      ["paths/~1raven/post/requestBody/content/application~1json/schema/properties/saffron/not", "remove", "N", 1],
      ["paths/~1raven/post/responses/200/content/application~1json/schema/properties/saffron/not", "remove", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-156",
    title: "annotation (operationId) `x` from operation `GET /amber/birch` (+4 more)",
    covers: [
      "cmx:oasdiff:diff/composed_test.go::TestComposed_CompareMostRecent#1",
      "cmx:oasdiff:diff/composed_test.go::TestComposed_CompareMostRecent#2",
      "cmx:oasdiff:diff/composed_test.go::TestComposed_Duplicate",
      "cmx:oasdiff:diff/composed_test.go::TestComposed_Empty",
      "cmx:oasdiff:diff/diff_test.go::TestGetPathsDiff_WithSinceDate",
    ],
    notes: ["RC-harness-diff-report-structure"],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/birch": {
            get: { "x-cedar-date": "2023-01-11", delta: { version: "ember" }, operationId: "x", responses: {} },
          },
          "/garnet/harbor": { get: { "x-indigo-date": "2023-01-11", jasper: { version: "kestrel" }, responses: {} } },
          "/maple/nectar": { get: { "x-onyx-date": "2023-01-11", responses: {} } },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/birch": { get: { "x-cedar-date": "2023-01-12", delta: { version: "fable" }, responses: {} } },
          "/garnet/harbor": { get: { "x-indigo-date": "2023-01-12", jasper: { version: "lagoon" }, responses: {} } },
          "/maple/nectar": { get: { "x-onyx-date": "2023-01-11", responses: {} } },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get/operationId", "remove", "A", 1],
      ["paths/~1amber~1birch/get/x-cedar-date", "replace", "A", 1],
      ["paths/~1amber~1birch/get/delta/version", "replace", "U", 1],
      ["paths/~1garnet~1harbor/get/x-indigo-date", "replace", "A", 1],
      ["paths/~1garnet~1harbor/get/jasper/version", "replace", "U", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-157",
    title: "type definition of `id` from `integer` to `string` in Request Body content (application/json)",
    covers: ["cmx:oasdiff:diff/composed_test.go::TestComposed_DuplicateWebhook"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "amber" },
        webhooks: {
          "birch.cedar": {
            post: {
              requestBody: { content: { "application/json": { schema: { properties: { id: { type: "integer" } } } } } },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "amber" },
        webhooks: {
          "birch.cedar": {
            post: {
              requestBody: { content: { "application/json": { schema: { properties: { id: { type: "string" } } } } } },
            },
          },
        },
      },
    ],
    expect: [
      ["webhooks/birch.cedar/post/requestBody/content/application~1json/schema/properties/id/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-158",
    title: "operation `GET /amber` (+14 more)",
    covers: [
      "cmx:oasdiff:diff/composed_test.go::TestComposed_Issue500",
      "cmx:oasdiff:diff/diff_x_of_test.go::TestAllOf_AnnotationOnlyChanges",
      "cmx:oasdiff:diff/diff_x_of_test.go::TestAnyOf_ExcludeDescriptions",
      "cmx:oasdiff:diff/diff_x_of_test.go::TestAnyOf_IncludeDescriptions",
      "cmx:oasdiff:diff/diff_x_of_titles_test.go::TestXOfTitles_DuplicateTitles",
      "cmx:oasdiff:diff/diff_x_of_titles_test.go::TestXOfTitles_EmptyTitle",
      "cmx:oasdiff:diff/diff_x_of_titles_test.go::TestXOfTitles_Identical",
      "cmx:oasdiff:diff/diff_x_of_titles_test.go::TestXOfTitles_TitleNameChanged",
      "cmx:oasdiff:diff/diff_x_of_titles_test.go::TestXOfTitles_TitlesModified",
      "cmx:oasdiff:diff/diff_x_of_titles_test.go::TestXOfTitles_TitlesModifiedAndAdded",
    ],
    notes: ["RC-harness-diff-report-structure", "POLICY-160"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1" },
        paths: {
          "/amber": { get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } } },
          "/birch": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        allOf: [
                          { properties: { cedar: { description: "Text 3" } } },
                          { properties: { delta: { description: "Text 4" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/ember": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        anyOf: [
                          { properties: { fable: { type: "string", description: "Text 3" } } },
                          { properties: { garnet: { type: "string" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/indigo": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { anyOf: [{ title: "Text 3", type: "boolean" }, { type: "number" }] },
                    },
                  },
                },
              },
            },
          },
          "/jasper": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        anyOf: [
                          { title: "Text 3", type: "string" },
                          { type: "number" },
                          { type: "boolean" },
                          { type: "string" },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/kestrel": {
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { anyOf: [{}, {}] } } } },
              },
            },
          },
          "/lagoon": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { anyOf: [{}, { title: "Text 3" }] } } },
                },
              },
            },
          },
          "/maple": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { anyOf: [{ type: "string" }, { type: "string" }] } } },
                },
              },
            },
          },
          "/nectar": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { anyOf: [{ title: "Text 3", type: "boolean" }, { type: "number" }] },
                    },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1" },
        paths: {
          "/amber": { post: { summary: "Text 4", responses: { "200": { description: "Text 3" } } } },
          "/birch": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        allOf: [
                          { properties: { cedar: { description: "Text 5" } } },
                          { properties: { delta: { description: "Text 6" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/ember": {
            get: {
              responses: {
                "200": {
                  description: "Text 4",
                  content: {
                    "application/json": {
                      schema: {
                        anyOf: [
                          { properties: { fable: { type: "string", description: "Text 5" } } },
                          { properties: { garnet: { type: "string" } } },
                          { type: "object", properties: { harbor: { type: "string" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/indigo": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        anyOf: [
                          { title: "Text 4", type: "string" },
                          { type: "number" },
                          { title: "Text 5", type: "boolean" },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/jasper": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        anyOf: [
                          { title: "Text 3", type: "string" },
                          { type: "number" },
                          { type: "boolean" },
                          { type: "number" },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/kestrel": {
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { anyOf: [{}, {}] } } } },
              },
            },
          },
          "/lagoon": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { anyOf: [{}, { title: "Text 4" }] } } },
                },
              },
            },
          },
          "/maple": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { anyOf: [{ type: "boolean" }, { type: "number" }] } } },
                },
              },
            },
          },
          "/nectar": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        anyOf: [
                          { title: "Text 3", type: "string" },
                          { type: "number" },
                          { title: "Text 4", type: "boolean" },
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
    ],
    expect: [
      ["paths/~1amber/get", "remove", "B", 1],
      ["paths/~1amber/post", "add", "N", 1],
      [
        "paths/~1birch/get/responses/200/content/application~1json/schema/properties/cedar/description",
        "replace",
        "A",
        1,
      ],
      [
        "paths/~1birch/get/responses/200/content/application~1json/schema/properties/delta/description",
        "replace",
        "A",
        1,
      ],
      ["paths/~1ember/get/responses/200/description", "replace", "A", 1],
      [
        "paths/~1ember/get/responses/200/content/application~1json/schema/anyOf/0/properties/fable/description",
        "replace",
        "A",
        1,
      ],
      ["paths/~1ember/get/responses/200/content/application~1json/schema/anyOf/2", "add", "B", 1],
      ["paths/~1indigo/get/responses/200/content/application~1json/schema/anyOf/2/title", "replace", "A", 1],
      ["paths/~1indigo/get/responses/200/content/application~1json/schema/anyOf/0", "add", "B", 1],
      ["paths/~1jasper/get/responses/200/content/application~1json/schema/anyOf/3/type", "replace", "A", 1],
      ["paths/~1lagoon/get/responses/200/content/application~1json/schema/anyOf/1/title", "replace", "A", 1],
      ["paths/~1maple/get/responses/200/content/application~1json/schema/anyOf/0/type", "replace", "B", 1],
      ["paths/~1maple/get/responses/200/content/application~1json/schema/anyOf/1/type", "replace", "B", 1],
      ["paths/~1nectar/get/responses/200/content/application~1json/schema/anyOf/2/title", "replace", "A", 1],
      ["paths/~1nectar/get/responses/200/content/application~1json/schema/anyOf/0", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-159",
    title: "document metadata (info.title) from `Text 1` to `Text 3` (+2 more)",
    covers: [
      "cmx:oasdiff:diff/composed_test.go::TestComposed_WebhookDeleted",
      "cmx:oasdiff:diff/composed_test.go::TestComposed_WebhookModified#1",
    ],
    notes: ["RC-harness-diff-report-structure"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "amber" },
        paths: {
          "/birch/{id}": {
            get: {
              parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
              responses: { "200": { description: "Text 2" } },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 3", version: "amber" },
        webhooks: {
          "cedar.delta": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { type: "object", properties: { id: { type: "integer" } } } },
                },
              },
              responses: { "200": { description: "Text 2" } },
            },
          },
        },
      },
    ],
    expect: [
      ["info/title", "replace", "A", 1],
      ["paths/~1birch~1{id}/get", "remove", "B", 1],
      ["webhooks/cedar.delta", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-160",
    title: "document metadata (info.title) from `Text 1` to `Text 3` (+2 more)",
    covers: ["cmx:oasdiff:diff/composed_test.go::TestComposed_WebhookModified#2"],
    notes: ["RC-harness-diff-report-structure"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "amber" },
        paths: {
          "/birch/{id}": {
            get: {
              parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
              responses: { "200": { description: "Text 2" } },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 3", version: "amber" },
        webhooks: {
          "cedar.delta": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { type: "object", properties: { id: { type: "string" } } } } },
              },
              responses: { "200": { description: "Text 2" } },
            },
          },
        },
      },
    ],
    expect: [
      ["info/title", "replace", "A", 1],
      ["paths/~1birch~1{id}/get", "remove", "B", 1],
      ["webhooks/cedar.delta", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-161",
    title: "API version from `1.0.0` to `1.0.1` (+5 more)",
    covers: [
      "cmx:oasdiff:diff/diff_test.go::TestSchemaDiff_AnyOfModified",
      "cmx:oasdiff:diff/diff_test.go::TestSchemaDiff_MinDiff",
    ],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/prefix/amber/{birch}/{cedar}/delta/security-ember": {
            get: {
              parameters: [
                {
                  in: "query",
                  name: "fable",
                  schema: {
                    description: "Text 2",
                    example: "garnet/harbor-indigo:jasper-kestrel",
                    format: "Text 3",
                    pattern: "^(?:[\\w-./:]+)$",
                    type: "string",
                  },
                },
                {
                  in: "query",
                  name: "lagoon",
                  schema: {
                    anyOf: [
                      {
                        description: "Text 4",
                        example: "26734565-maple-449a-nectar-0beaaf04b0e8",
                        format: "uuid",
                        pattern: "^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12})$",
                        type: "string",
                      },
                      {
                        description: "Text 4",
                        example: "26734565-maple-449a-nectar-0beaaf04b0e8",
                        format: "uuid",
                        type: "string",
                      },
                    ],
                  },
                },
                {
                  in: "path",
                  name: "birch",
                  required: true,
                  schema: {
                    description: "Text 5",
                    example: "100",
                    format: "Text 6",
                    pattern: "^(?:\\d+)$",
                    type: "integer",
                  },
                },
                {
                  in: "path",
                  name: "cedar",
                  required: true,
                  schema: {
                    description: "Text 7",
                    example: "onyx",
                    format: "Text 8",
                    pattern: "^(?:[a-z]+)$",
                    type: "string",
                  },
                },
              ],
              responses: { default: { description: "Text 1" } },
              servers: [],
            },
            post: { responses: { default: { description: "Text 1" } }, servers: [] },
          },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.1", contact: { email: "pepper@quartz.raven" } },
        openapi: "3.0.3",
        paths: {
          "/amber/{birch}/{cedar}/delta/security-ember": {
            get: {
              parameters: [
                {
                  in: "query",
                  name: "saffron",
                  content: {
                    "application/json": {
                      schema: { type: "object", properties: { type: { type: "string" }, timber: { type: "number" } } },
                    },
                  },
                },
                {
                  in: "query",
                  name: "fable",
                  explode: true,
                  schema: {
                    description: "Text 2",
                    example: "garnet/harbor-indigo:jasper-kestrel",
                    format: "Text 3",
                    pattern: "^(?:[\\w-./:]+)$",
                    type: "string",
                  },
                },
                {
                  in: "query",
                  name: "lagoon",
                  schema: {
                    anyOf: [
                      {
                        description: "Text 4",
                        example: "26734565-maple-449a-nectar-0beaaf04b0e8",
                        format: "uuid",
                        pattern: "^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12})$",
                        type: "string",
                      },
                      {
                        description: "Text 9",
                        example: "26734565-maple-449a-nectar-0beaaf04b0e8",
                        format: "uuid",
                        pattern: "^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12})$",
                        type: "string",
                      },
                    ],
                  },
                },
                {
                  in: "path",
                  name: "birch",
                  required: true,
                  schema: {
                    description: "Text 5",
                    example: "100",
                    format: "Text 6",
                    pattern: "^(?:\\d+)$",
                    type: "integer",
                    minimum: 7,
                  },
                },
                {
                  in: "path",
                  name: "cedar",
                  required: true,
                  schema: {
                    description: "Text 7",
                    example: "onyx",
                    format: "Text 8",
                    pattern: "^(?:[a-z]+)$",
                    type: "string",
                  },
                },
              ],
              responses: { default: { description: "Text 1" } },
              servers: [],
            },
            post: { responses: { default: { description: "Text 1" } }, servers: [] },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["info/contact", "add", "A", 1],
      ["paths/~1prefix~1amber~1{birch}~1{cedar}~1delta~1security-ember/get", "remove", "B", 1],
      ["paths/~1prefix~1amber~1{birch}~1{cedar}~1delta~1security-ember/post", "remove", "B", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1delta~1security-ember/get", "add", "N", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1delta~1security-ember/post", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-162",
    title: "annotation (title) `Fable` in Request Body content (application/json) (+4 more)",
    covers: [
      "cmx:oasdiff:diff/diff_x_of_test.go::TestAnyOf_InlineRefRefactor_ByteIdentical_MatchedByDefault",
      "cmx:oasdiff:diff/diff_x_of_test.go::TestAnyOf_InlineRefRefactor_MatchedByDefault",
      "cmx:oasdiff:diff/diff_x_of_test.go::TestAnyOf_InlineRefRefactor_OptOut",
      "cmx:oasdiff:diff/diff_x_of_test.go::TestAnyOf_StandaloneEquivalentAddedRefIsReported",
    ],
    notes: ["RC-harness-diff-report-structure"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { anyOf: [{ type: "string", enum: ["user", "birch"] }, { type: "null" }] },
                  },
                },
              },
              responses: {},
            },
          },
          "/delta": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { anyOf: [{ type: "string", enum: ["user", "ember"] }, { type: "null" }] },
                  },
                },
              },
              responses: {},
            },
          },
          "/garnet": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { anyOf: [{ type: "string", enum: ["user", "indigo"] }] } } },
              },
              responses: {},
            },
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
                  "application/json": { schema: { anyOf: [{ $ref: "#/components/schemas/Cedar" }, { type: "null" }] } },
                },
              },
              responses: {},
            },
          },
          "/delta": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { anyOf: [{ $ref: "#/components/schemas/Fable" }, { type: "null" }] } },
                },
              },
              responses: {},
            },
          },
          "/garnet": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      anyOf: [{ type: "string", enum: ["user", "indigo"] }, { $ref: "#/components/schemas/Harbor" }],
                    },
                  },
                },
              },
              responses: {},
            },
          },
        },
        components: {
          schemas: {
            Cedar: { type: "string", enum: ["user", "birch"] },
            Fable: { type: "string", enum: ["user", "ember"], title: "Fable" },
            Harbor: { type: "string", enum: ["user", "indigo"], title: "Harbor" },
          },
        },
      },
    ],
    expect: [
      ["paths/~1delta/post/requestBody/content/application~1json/schema/anyOf/0/title", "add", "A", 1],
      ["paths/~1garnet/post/requestBody/content/application~1json/schema/anyOf/1", "add", "A", 1],
      ["components/schemas/Cedar", "add", "U", 1],
      ["components/schemas/Fable", "add", "N", 1],
      ["components/schemas/Harbor", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-163",
    title: "required status from `amber.amber.address.birch` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > nested oneOf and type arrays#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      type: ["object", "string"],
                      properties: {
                        amber: {
                          type: "object",
                          properties: {
                            amber: {
                              type: ["object", "string", "array"],
                              properties: {
                                id: { type: "string" },
                                address: {
                                  type: "object",
                                  properties: { birch: { type: "string" } },
                                  required: ["birch"],
                                },
                              },
                              required: ["id"],
                              items: { type: ["boolean", "number"] },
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
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [
                        {
                          type: "object",
                          properties: {
                            amber: {
                              type: "object",
                              properties: {
                                amber: {
                                  oneOf: [
                                    { type: "string" },
                                    {
                                      type: "object",
                                      required: ["id"],
                                      properties: {
                                        id: { type: "string" },
                                        address: { type: "object", properties: { birch: { type: "string" } } },
                                      },
                                    },
                                    { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
                                  ],
                                },
                              },
                            },
                          },
                        },
                        { type: "string" },
                      ],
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
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/amber/properties/amber/properties/address/required/0",
        "remove",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-164",
    title: "required status from `amber.amber.address.birch` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > nested oneOf and type arrays#1/response",
    ],
    notes: ["TE-optic-union-variance-inverted"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        type: ["object", "string"],
                        properties: {
                          amber: {
                            type: "object",
                            properties: {
                              amber: {
                                type: ["object", "string", "array"],
                                properties: {
                                  id: { type: "string" },
                                  address: {
                                    type: "object",
                                    properties: { birch: { type: "string" } },
                                    required: ["birch"],
                                  },
                                },
                                required: ["id"],
                                items: { type: ["boolean", "number"] },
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
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [
                          {
                            type: "object",
                            properties: {
                              amber: {
                                type: "object",
                                properties: {
                                  amber: {
                                    oneOf: [
                                      { type: "string" },
                                      {
                                        type: "object",
                                        required: ["id"],
                                        properties: {
                                          id: { type: "string" },
                                          address: { type: "object", properties: { birch: { type: "string" } } },
                                        },
                                      },
                                      { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
                                    ],
                                  },
                                },
                              },
                            },
                          },
                          { type: "string" },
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
    ],
    expect: [
      [
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/amber/properties/amber/properties/address/required/0",
        "remove",
        "R",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-165",
    title: "required status from `address.amber` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > oneOf to type array at root schema#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      type: ["object", "string", "array"],
                      properties: {
                        id: { type: "string" },
                        address: { type: "object", properties: { amber: { type: "string" } }, required: ["amber"] },
                      },
                      required: ["id"],
                      items: { type: ["boolean", "number"] },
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
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [
                        { type: "string" },
                        {
                          type: "object",
                          required: ["id"],
                          properties: {
                            id: { type: "string" },
                            address: { type: "object", properties: { amber: { type: "string" } } },
                          },
                        },
                        { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
                      ],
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
      ["paths/~1x/post/requestBody/content/application~1json/schema/properties/address/required/0", "remove", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-166",
    title: "required status from `address.amber` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > oneOf to type array at root schema#1/response",
    ],
    notes: ["TE-optic-union-variance-inverted"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        type: ["object", "string", "array"],
                        properties: {
                          id: { type: "string" },
                          address: { type: "object", properties: { amber: { type: "string" } }, required: ["amber"] },
                        },
                        required: ["id"],
                        items: { type: ["boolean", "number"] },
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
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [
                          { type: "string" },
                          {
                            type: "object",
                            required: ["id"],
                            properties: {
                              id: { type: "string" },
                              address: { type: "object", properties: { amber: { type: "string" } } },
                            },
                          },
                          { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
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
    ],
    expect: [
      ["paths/~1x/get/responses/200/content/application~1json/schema/properties/address/required/0", "remove", "R", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-167",
    title: "required status from `amber.address.birch` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > oneOf to oneOf > invalid overlap with objects and arrays#1/request",
    ],
    notes: ["ISSUE-476"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      type: "object",
                      properties: {
                        amber: {
                          oneOf: [
                            { type: "string" },
                            {
                              type: "object",
                              properties: {
                                address: {
                                  type: "object",
                                  required: ["birch"],
                                  properties: { birch: { type: "string" } },
                                },
                                id: { type: "string" },
                              },
                              required: ["id"],
                            },
                            { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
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
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      type: "object",
                      properties: {
                        amber: {
                          oneOf: [
                            { type: "string" },
                            {
                              type: "object",
                              properties: {
                                address: { type: "object", properties: { birch: { type: "string" } } },
                                id: { type: "string" },
                              },
                              required: ["id"],
                            },
                            { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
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
    ],
    expect: [
      [
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/amber/oneOf/1/properties/address/required/0",
        "remove",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-168",
    title: "required status from `amber.address.birch` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > oneOf to oneOf > invalid overlap with objects and arrays#1/response",
    ],
    notes: ["TE-optic-union-variance-inverted", "ISSUE-476"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        type: "object",
                        properties: {
                          amber: {
                            oneOf: [
                              { type: "string" },
                              {
                                type: "object",
                                properties: {
                                  address: {
                                    type: "object",
                                    properties: { birch: { type: "string" } },
                                    required: ["birch"],
                                  },
                                  id: { type: "string" },
                                },
                                required: ["id"],
                              },
                              { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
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
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        type: "object",
                        properties: {
                          amber: {
                            oneOf: [
                              { type: "string" },
                              {
                                type: "object",
                                properties: {
                                  address: { type: "object", properties: { birch: { type: "string" } } },
                                  id: { type: "string" },
                                },
                                required: ["id"],
                              },
                              { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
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
      },
    ],
    expect: [
      [
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/amber/oneOf/1/properties/address/required/0",
        "remove",
        "R",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-169",
    title: "oneOf schema from `amber[]` in Request Body content (application/json) (+10 more)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > oneOf to oneOf > invalid overlap with objects and arrays#2/request",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > oneOf to oneOf > type primitives#1/request",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to oneOf > invalid overlap with objects and arrays#2/request",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to type array > invalid overlap with object and arrays#2/request",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type to type > type is made optional#1/request",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > oneOf to oneOf > invalid overlap with objects and arrays#2/request",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type array to oneOf > invalid overlap with objects and arrays#2/request",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type array to type array > invalid overlap with object and arrays#2/request",
    ],
    notes: ["TE-optic-union-variance-inverted", "ISSUE-476"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      type: "object",
                      properties: {
                        amber: {
                          oneOf: [
                            { type: "string" },
                            {
                              type: "object",
                              properties: {
                                id: { type: "string" },
                                address: { type: "object", properties: { kestrel: { type: "string" } } },
                              },
                              required: ["id"],
                            },
                            {
                              type: "array",
                              items: { oneOf: [{ type: "boolean" }, { type: "number" }, { type: "string" }] },
                            },
                          ],
                        },
                        id: { oneOf: [{ type: "string" }, { type: "number" }] },
                        birch: {
                          oneOf: [
                            { type: "string" },
                            {
                              type: "object",
                              required: ["id"],
                              properties: {
                                id: { type: "string" },
                                address: { type: "object", properties: { cedar: { type: "string" } } },
                              },
                            },
                            {
                              type: "array",
                              items: { oneOf: [{ type: "boolean" }, { type: "number" }, { type: "string" }] },
                            },
                          ],
                        },
                        delta: {
                          properties: { address: { required: ["ember"] } },
                          items: { type: ["boolean", "number", "string"] },
                        },
                        user: { required: ["id"] },
                        fable: {
                          oneOf: [
                            { type: "string" },
                            {
                              type: "object",
                              properties: {
                                id: { type: "string" },
                                address: { type: "object", properties: { lagoon: { type: "string" } } },
                              },
                              required: ["id"],
                            },
                            { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
                          ],
                        },
                        garnet: {
                          oneOf: [
                            { type: "string" },
                            {
                              type: "object",
                              required: ["id"],
                              properties: {
                                id: { type: "string" },
                                address: { type: "object", properties: { harbor: { type: "string" } } },
                              },
                            },
                            { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
                          ],
                        },
                        indigo: { properties: { address: {} }, items: { type: ["boolean", "number"] } },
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
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      type: "object",
                      properties: {
                        amber: {
                          oneOf: [
                            { type: "string" },
                            {
                              type: "object",
                              properties: {
                                id: { type: "string" },
                                address: { type: "object", properties: { kestrel: { type: "string" } } },
                              },
                              required: ["id"],
                            },
                            { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
                          ],
                        },
                        id: { oneOf: [{ type: "string" }] },
                        birch: {
                          type: ["object", "string", "array"],
                          properties: {
                            id: { type: "string" },
                            address: { type: "object", properties: { cedar: { type: "string" } } },
                          },
                          required: ["id"],
                          items: { type: ["boolean", "number"] },
                        },
                        delta: { properties: { address: {} }, items: { type: ["boolean", "number"] } },
                        user: {},
                        fable: {
                          oneOf: [
                            { type: "string" },
                            {
                              type: "object",
                              properties: {
                                id: { type: "string" },
                                address: { type: "object", properties: { lagoon: { type: "string" } } },
                              },
                              required: ["id"],
                            },
                            {
                              type: "array",
                              items: { oneOf: [{ type: "boolean" }, { type: "number" }, { type: "string" }] },
                            },
                          ],
                        },
                        garnet: {
                          type: ["object", "string", "array"],
                          properties: {
                            id: { type: "string" },
                            address: {
                              type: "object",
                              properties: { harbor: { type: "string" } },
                              required: ["harbor"],
                            },
                          },
                          required: ["id"],
                          items: { type: ["boolean", "number", "string"] },
                        },
                        indigo: {
                          properties: { address: { required: ["jasper"] } },
                          items: { type: ["boolean", "number", "string"] },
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
      [
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/amber/oneOf/2/items/oneOf/2",
        "remove",
        "B",
        1,
      ],
      ["paths/~1x/post/requestBody/content/application~1json/schema/properties/id/oneOf/1", "remove", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/properties/birch/items/type/2", "remove", "B", 1],
      [
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/delta/properties/address/required/0",
        "remove",
        "N",
        1,
      ],
      ["paths/~1x/post/requestBody/content/application~1json/schema/properties/delta/items/type/2", "remove", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/properties/user/required/0", "remove", "N", 1],
      [
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/fable/oneOf/2/items/oneOf/2",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/garnet/properties/address/required/0",
        "add",
        "B",
        1,
      ],
      ["paths/~1x/post/requestBody/content/application~1json/schema/properties/garnet/items/type/2", "add", "N", 1],
      [
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/indigo/properties/address/required/0",
        "add",
        "B",
        1,
      ],
      ["paths/~1x/post/requestBody/content/application~1json/schema/properties/indigo/items/type/2", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-170",
    title: "oneOf schema from `amber[]` in Response 200 content (application/json) (+10 more)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > oneOf to oneOf > invalid overlap with objects and arrays#2/response",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > oneOf to oneOf > type primitives#1/response",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to oneOf > invalid overlap with objects and arrays#2/response",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to type array > invalid overlap with object and arrays#2/response",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type to type > type is made optional#1/response",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > oneOf to oneOf > invalid overlap with objects and arrays#2/response",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type array to oneOf > invalid overlap with objects and arrays#2/response",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type array to type array > invalid overlap with object and arrays#2/response",
    ],
    notes: ["TE-optic-union-variance-inverted", "CONV-response-bound-loosened-risky", "ISSUE-476"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        type: "object",
                        properties: {
                          amber: {
                            oneOf: [
                              { type: "string" },
                              {
                                type: "object",
                                properties: {
                                  id: { type: "string" },
                                  address: { type: "object", properties: { kestrel: { type: "string" } } },
                                },
                                required: ["id"],
                              },
                              {
                                type: "array",
                                items: { oneOf: [{ type: "boolean" }, { type: "number" }, { type: "string" }] },
                              },
                            ],
                          },
                          id: { oneOf: [{ type: "string" }, { type: "number" }] },
                          birch: {
                            oneOf: [
                              { type: "string" },
                              {
                                type: "object",
                                required: ["id"],
                                properties: {
                                  id: { type: "string" },
                                  address: { type: "object", properties: { cedar: { type: "string" } } },
                                },
                              },
                              {
                                type: "array",
                                items: { oneOf: [{ type: "boolean" }, { type: "number" }, { type: "string" }] },
                              },
                            ],
                          },
                          delta: {
                            properties: { address: { properties: { ember: {} }, required: ["ember"] } },
                            items: { type: ["boolean", "number", "string"] },
                          },
                          user: { properties: { id: {} }, required: ["id"] },
                          fable: {
                            oneOf: [
                              { type: "string" },
                              {
                                type: "object",
                                properties: {
                                  id: { type: "string" },
                                  address: { type: "object", properties: { lagoon: { type: "string" } } },
                                },
                                required: ["id"],
                              },
                              { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
                            ],
                          },
                          garnet: {
                            oneOf: [
                              { type: "string" },
                              {
                                type: "object",
                                required: ["id"],
                                properties: {
                                  id: { type: "string" },
                                  address: { type: "object", properties: { harbor: { type: "string" } } },
                                },
                              },
                              { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
                            ],
                          },
                          indigo: { properties: { address: {} }, items: { type: ["boolean", "number"] } },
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
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        type: "object",
                        properties: {
                          amber: {
                            oneOf: [
                              { type: "string" },
                              {
                                type: "object",
                                properties: {
                                  id: { type: "string" },
                                  address: { type: "object", properties: { kestrel: { type: "string" } } },
                                },
                                required: ["id"],
                              },
                              { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
                            ],
                          },
                          id: { oneOf: [{ type: "string" }] },
                          birch: {
                            type: ["object", "string", "array"],
                            properties: {
                              id: { type: "string" },
                              address: { type: "object", properties: { cedar: { type: "string" } } },
                            },
                            required: ["id"],
                            items: { type: ["boolean", "number"] },
                          },
                          delta: {
                            properties: { address: { properties: { ember: {} } } },
                            items: { type: ["boolean", "number"] },
                          },
                          user: { properties: { id: {} } },
                          fable: {
                            oneOf: [
                              { type: "string" },
                              {
                                type: "object",
                                properties: {
                                  id: { type: "string" },
                                  address: { type: "object", properties: { lagoon: { type: "string" } } },
                                },
                                required: ["id"],
                              },
                              {
                                type: "array",
                                items: { oneOf: [{ type: "boolean" }, { type: "number" }, { type: "string" }] },
                              },
                            ],
                          },
                          garnet: {
                            type: ["object", "string", "array"],
                            properties: {
                              id: { type: "string" },
                              address: {
                                type: "object",
                                properties: { harbor: { type: "string" } },
                                required: ["harbor"],
                              },
                            },
                            required: ["id"],
                            items: { type: ["boolean", "number", "string"] },
                          },
                          indigo: {
                            properties: { address: { required: ["jasper"] } },
                            items: { type: ["boolean", "number", "string"] },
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
      },
    ],
    expect: [
      // the amber and fable branches are typed as in the original (an untyped branch accepts every value of the others)
      [
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/amber/oneOf/2/items/oneOf/2",
        "remove",
        "N",
        1,
      ],
      // ISSUE-479: the branches are typed as in the original (an untyped branch would overlap the removed one)
      ["paths/~1x/get/responses/200/content/application~1json/schema/properties/id/oneOf/1", "remove", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/properties/birch/items/type/2", "remove", "N", 1],
      [
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/delta/properties/address/required/0",
        "remove",
        "R",
        1,
      ],
      ["paths/~1x/get/responses/200/content/application~1json/schema/properties/delta/items/type/2", "remove", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/properties/user/required/0", "remove", "R", 1],
      [
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/fable/oneOf/2/items/oneOf/2",
        "add",
        "B",
        1,
      ],
      [
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/garnet/properties/address/required/0",
        "add",
        "N",
        1,
      ],
      ["paths/~1x/get/responses/200/content/application~1json/schema/properties/garnet/items/type/2", "add", "B", 1],
      [
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/indigo/properties/address/required/0",
        "add",
        "N",
        1,
      ],
      ["paths/~1x/get/responses/200/content/application~1json/schema/properties/indigo/items/type/2", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-171",
    title: "no change",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > oneOf to oneOf > type primitives#2/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { properties: { id: { oneOf: [{}, {}] } } } } } },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { properties: { id: { oneOf: [{}, {}] } } } } } },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-172",
    title: "no change",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > oneOf to oneOf > type primitives#2/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { id: { oneOf: [{}, {}] } } } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { id: { oneOf: [{}, {}] } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-173",
    title: "no change",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > oneOf to oneOf > valid overlap with objects and arrays#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { properties: { amber: { oneOf: [{}, {}, { items: { oneOf: [{}, {}] } }] } } },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { properties: { amber: { oneOf: [{}, {}, { items: { oneOf: [{}, {}] } }] } } },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-174",
    title: "no change",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > oneOf to oneOf > valid overlap with objects and arrays#1/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { amber: { oneOf: [{}, {}, { items: { oneOf: [{}, {}] } }] } } },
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
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { amber: { oneOf: [{}, {}, { items: { oneOf: [{}, {}] } }] } } },
                    },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-175",
    title: "required status from `amber.address.birch` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to oneOf > invalid overlap with objects and arrays#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: {
                        amber: {
                          oneOf: [
                            { type: "string" },
                            {
                              type: "object",
                              required: ["id"],
                              properties: {
                                id: { type: "string" },
                                address: {
                                  type: "object",
                                  properties: { birch: { type: "string" } },
                                  required: ["birch"],
                                },
                              },
                            },
                            { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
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
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: {
                        amber: {
                          type: ["object", "string", "array"],
                          properties: {
                            id: { type: "string" },
                            address: { type: "object", properties: { birch: { type: "string" } } },
                          },
                          required: ["id"],
                          items: { type: ["boolean", "number"] },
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
      [
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/amber/properties/address/required/0",
        "remove",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-176",
    title: "required status from `amber.address.birch` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to oneOf > invalid overlap with objects and arrays#1/response",
    ],
    notes: ["TE-optic-union-variance-inverted"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: {
                            oneOf: [
                              { type: "string" },
                              {
                                type: "object",
                                required: ["id"],
                                properties: {
                                  id: { type: "string" },
                                  address: {
                                    type: "object",
                                    properties: { birch: { type: "string" } },
                                    required: ["birch"],
                                  },
                                },
                              },
                              { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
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
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: {
                            type: ["object", "string", "array"],
                            properties: {
                              id: { type: "string" },
                              address: { type: "object", properties: { birch: { type: "string" } } },
                            },
                            required: ["id"],
                            items: { type: ["boolean", "number"] },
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
      },
    ],
    expect: [
      [
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/amber/properties/address/required/0",
        "remove",
        "R",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-177",
    title: "oneOf schema from `id` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to oneOf > type primitives#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { properties: { id: { oneOf: [{ type: "string" }, { type: "number" }] } } },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { id: { type: ["string"] } } } } },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/post/requestBody/content/application~1json/schema/properties/id/oneOf/1", "remove", "B", 1]],
  },
  {
    id: "AD-COMBINATORS-178",
    title: "oneOf schema from `id` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to oneOf > type primitives#1/response",
    ],
    notes: ["TE-optic-union-variance-inverted"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { id: { oneOf: [{ type: "string" }, { type: "number" }] } } },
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
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { id: { type: ["string"] } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/schema/properties/id/oneOf/1", "remove", "N", 1]],
  },
  {
    id: "AD-COMBINATORS-179",
    title: "no change",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to oneOf > type primitives#2/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { properties: { id: { oneOf: [{ type: "string" }, { type: "number" }] } } },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { id: { type: ["string", "number"] } } } } },
              },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-180",
    title: "no change",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to oneOf > type primitives#2/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { id: { oneOf: [{ type: "string" }, { type: "number" }] } } },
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
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { id: { type: ["string", "number"] } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-181",
    title: "no change",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to oneOf > valid overlap with objects and arrays#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: {
                        amber: {
                          oneOf: [
                            { type: "string" },
                            {
                              type: "object",
                              required: ["id"],
                              properties: {
                                id: { type: "string" },
                                address: { type: "object", properties: { birch: { type: "string" } } },
                              },
                            },
                            { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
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
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: {
                        amber: {
                          type: ["object", "string", "array"],
                          properties: {
                            id: { type: "string" },
                            address: { type: "object", properties: { birch: { type: "string" } } },
                          },
                          required: ["id"],
                          items: { type: ["boolean", "number"] },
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
    expect: [],
  },
  {
    id: "AD-COMBINATORS-182",
    title: "no change",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to oneOf > valid overlap with objects and arrays#1/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: {
                            oneOf: [
                              { type: "string" },
                              {
                                type: "object",
                                required: ["id"],
                                properties: {
                                  id: { type: "string" },
                                  address: { type: "object", properties: { birch: { type: "string" } } },
                                },
                              },
                              { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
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
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: {
                            type: ["object", "string", "array"],
                            properties: {
                              id: { type: "string" },
                              address: { type: "object", properties: { birch: { type: "string" } } },
                            },
                            required: ["id"],
                            items: { type: ["boolean", "number"] },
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
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-183",
    title: "required status from `amber.address.birch` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to type array > invalid overlap with object and arrays#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: {
                        amber: { properties: { address: { required: ["birch"] } }, items: { type: ["boolean"] } },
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
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { properties: { amber: { properties: { address: {} }, items: { type: ["boolean"] } } } },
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
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/amber/properties/address/required/0",
        "remove",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-184",
    title: "required status from `amber.address.birch` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to type array > invalid overlap with object and arrays#1/response",
    ],
    notes: ["TE-optic-union-variance-inverted"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: {
                            properties: { address: { properties: { birch: {} }, required: ["birch"] } },
                            items: { type: ["boolean"] },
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
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: {
                            properties: { address: { properties: { birch: {} } } },
                            items: { type: ["boolean"] },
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
      },
    ],
    expect: [
      [
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/amber/properties/address/required/0",
        "remove",
        "R",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-185",
    title: "`number` type from `id` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to type array > type primitives#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { id: { type: ["string", "number"] } } } } },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { id: { type: ["string"] } } } } },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/post/requestBody/content/application~1json/schema/properties/id/type/1", "remove", "B", 1]],
  },
  {
    id: "AD-COMBINATORS-186",
    title: "`number` type from `id` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to type array > type primitives#1/response",
    ],
    notes: ["TE-optic-union-variance-inverted"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { id: { type: ["string", "number"] } } } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { id: { type: ["string"] } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/schema/properties/id/type/1", "remove", "N", 1]],
  },
  {
    id: "AD-COMBINATORS-187",
    title: "no change",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to type array > type primitives#2/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { id: { type: ["string"] } } } } },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { id: { type: ["string"] } } } } },
              },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-188",
    title: "no change",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to type array > type primitives#2/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { id: { type: ["string"] } } } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { id: { type: ["string"] } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-189",
    title: "no change",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to type array > valid overlap with object and arrays#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { properties: { amber: { items: { type: ["boolean"] } } } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { properties: { amber: { items: { type: ["boolean"] } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-190",
    title: "no change",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type array to type array > valid overlap with object and arrays#1/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { properties: { amber: { items: { type: ["boolean"] } } } } },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { properties: { amber: { items: { type: ["boolean"] } } } } },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-191",
    title: "oneOf schema from `user.id` in Request Body content (application/json) (+2 more)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type to oneOf#1/request",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type to type > enums#1/request",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type to type > enums#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: {
                        user: {
                          properties: {
                            id: { oneOf: [{ type: "number" }, { type: "string" }] },
                            amber: { enum: ["birch"] },
                            delta: { enum: ["ember", "fable"] },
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
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: {
                        user: {
                          properties: {
                            id: { type: "string" },
                            amber: { enum: ["birch", "cedar"] },
                            delta: { enum: ["ember"] },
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
      },
    ],
    expect: [
      [
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/user/properties/id/oneOf/0",
        "remove",
        "B",
        1,
      ],
      [
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/user/properties/amber/enum/1",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/user/properties/delta/enum/1",
        "remove",
        "B",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-192",
    title: "oneOf schema from `user.id` in Response 200 content (application/json) (+2 more)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type to oneOf#1/response",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type to type > enums#1/response",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type to type > enums#1/response",
    ],
    notes: ["TE-optic-union-variance-inverted", "CONV-response-enum-added-risky"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          user: {
                            properties: {
                              id: { oneOf: [{ type: "number" }, { type: "string" }] },
                              amber: { enum: ["birch"] },
                              delta: { enum: ["ember", "fable"] },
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
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          user: {
                            properties: {
                              id: { type: "string" },
                              amber: { enum: ["birch", "cedar"] },
                              delta: { enum: ["ember"] },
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
        },
      },
    ],
    expect: [
      [
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/user/properties/id/oneOf/0",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/user/properties/amber/enum/1",
        "add",
        "R",
        1,
      ],
      [
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/user/properties/delta/enum/1",
        "remove",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-193",
    title: "type definition of `user.id` from `number` to `string` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type to type > type is changed#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { properties: { user: { properties: { id: { type: "number" } } } } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { properties: { user: { properties: { id: { type: "string" } } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      [
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/user/properties/id/type",
        "replace",
        "B",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-194",
    title: "type definition of `user.id` from `number` to `string` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type to type > type is changed#1/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { user: { properties: { id: { type: "number" } } } } },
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
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { user: { properties: { id: { type: "string" } } } } },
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
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/user/properties/id/type",
        "replace",
        "B",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-195",
    title: "property `id` in Request Body content (application/json) (+1 more)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type to type > type is removed and required#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { properties: { id: { type: "string" } }, required: ["id"] } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: { "/x": { post: { requestBody: { content: { "application/json": { schema: { properties: {} } } } } } } },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/schema/properties/id", "remove", "R", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/required/0", "remove", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-196",
    title: "property `id` in Response 200 content (application/json) (+1 more)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type to type > type is removed and required#1/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { properties: { id: { type: "string" } }, required: ["id"] } },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { properties: {} } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/get/responses/200/content/application~1json/schema/properties/id", "remove", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/required/0", "remove", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-197",
    title: "property `id` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type to type > type is removed but is not required#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { properties: { id: { type: "string" } } } } } },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: { "/x": { post: { requestBody: { content: { "application/json": { schema: { properties: {} } } } } } } },
      },
    ],
    expect: [["paths/~1x/post/requestBody/content/application~1json/schema/properties/id", "remove", "R", 1]],
  },
  {
    id: "AD-COMBINATORS-198",
    title: "property `id` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type to type > type is removed but is not required#1/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { id: { type: "string" } } } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { properties: {} } } } },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/schema/properties/id", "remove", "N", 1]],
  },
  {
    id: "AD-COMBINATORS-199",
    title: "`number` type from `user.id` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type to type array#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { properties: { user: { properties: { id: { type: ["number", "string"] } } } } },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { properties: { user: { properties: { id: { type: "string" } } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      [
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/user/properties/id/type/0",
        "remove",
        "B",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-200",
    title: "`number` type from `user.id` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > narrowing > transitions > type to type array#1/response",
    ],
    notes: ["TE-optic-union-variance-inverted"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { user: { properties: { id: { type: ["number", "string"] } } } } },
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
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { user: { properties: { id: { type: "string" } } } } },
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
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/user/properties/id/type/0",
        "remove",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-201",
    title: "required status to `amber.amber.address.birch` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > nested oneOf and type arrays#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [
                        {
                          type: "object",
                          properties: {
                            amber: {
                              type: "object",
                              properties: {
                                amber: {
                                  oneOf: [
                                    { type: "string" },
                                    {
                                      type: "object",
                                      required: ["id"],
                                      properties: {
                                        id: { type: "string" },
                                        address: { type: "object", properties: { birch: { type: "string" } } },
                                      },
                                    },
                                    { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
                                  ],
                                },
                              },
                            },
                          },
                        },
                        { type: "string" },
                      ],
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
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      type: ["object", "string"],
                      properties: {
                        amber: {
                          type: "object",
                          properties: {
                            amber: {
                              type: ["object", "string", "array"],
                              properties: {
                                id: { type: "string" },
                                address: {
                                  type: "object",
                                  properties: { birch: { type: "string" } },
                                  required: ["birch"],
                                },
                              },
                              required: ["id"],
                              items: { type: ["boolean", "number"] },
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
        },
      },
    ],
    expect: [
      [
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/amber/properties/amber/properties/address/required/0",
        "add",
        "B",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-202",
    title: "required status to `amber.amber.address.birch` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > nested oneOf and type arrays#1/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [
                          {
                            type: "object",
                            properties: {
                              amber: {
                                type: "object",
                                properties: {
                                  amber: {
                                    oneOf: [
                                      { type: "string" },
                                      {
                                        type: "object",
                                        required: ["id"],
                                        properties: {
                                          id: { type: "string" },
                                          address: { type: "object", properties: { birch: { type: "string" } } },
                                        },
                                      },
                                      { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
                                    ],
                                  },
                                },
                              },
                            },
                          },
                          { type: "string" },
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
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        type: ["object", "string"],
                        properties: {
                          amber: {
                            type: "object",
                            properties: {
                              amber: {
                                type: ["object", "string", "array"],
                                properties: {
                                  id: { type: "string" },
                                  address: {
                                    type: "object",
                                    properties: { birch: { type: "string" } },
                                    required: ["birch"],
                                  },
                                },
                                required: ["id"],
                                items: { type: ["boolean", "number"] },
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
          },
        },
      },
    ],
    expect: [
      [
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/amber/properties/amber/properties/address/required/0",
        "add",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-203",
    title: "required status to `address.amber` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > oneOf to type array at root schema#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [
                        { type: "string" },
                        {
                          type: "object",
                          required: ["id"],
                          properties: {
                            id: { type: "string" },
                            address: { type: "object", properties: { amber: { type: "string" } } },
                          },
                        },
                        { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
                      ],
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
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      type: ["object", "string", "array"],
                      properties: {
                        id: { type: "string" },
                        address: { type: "object", properties: { amber: { type: "string" } }, required: ["amber"] },
                      },
                      required: ["id"],
                      items: { type: ["boolean", "number"] },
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
      ["paths/~1x/post/requestBody/content/application~1json/schema/properties/address/required/0", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-204",
    title: "required status to `address.amber` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > oneOf to type array at root schema#1/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [
                          { type: "string" },
                          {
                            type: "object",
                            required: ["id"],
                            properties: {
                              id: { type: "string" },
                              address: { type: "object", properties: { amber: { type: "string" } } },
                            },
                          },
                          { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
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
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        type: ["object", "string", "array"],
                        properties: {
                          id: { type: "string" },
                          address: { type: "object", properties: { amber: { type: "string" } }, required: ["amber"] },
                        },
                        required: ["id"],
                        items: { type: ["boolean", "number"] },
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
      ["paths/~1x/get/responses/200/content/application~1json/schema/properties/address/required/0", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-205",
    title: "required status to `amber.address.birch` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > oneOf to oneOf > invalid overlap with objects and arrays#1/request",
    ],
    notes: ["ISSUE-476"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      type: "object",
                      properties: {
                        amber: {
                          oneOf: [
                            { type: "string" },
                            {
                              type: "object",
                              properties: {
                                address: { type: "object", properties: { birch: { type: "string" } } },
                                id: { type: "string" },
                              },
                              required: ["id"],
                            },
                            { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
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
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      type: "object",
                      properties: {
                        amber: {
                          oneOf: [
                            { type: "string" },
                            {
                              type: "object",
                              properties: {
                                address: {
                                  type: "object",
                                  required: ["birch"],
                                  properties: { birch: { type: "string" } },
                                },
                                id: { type: "string" },
                              },
                              required: ["id"],
                            },
                            { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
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
    ],
    expect: [
      [
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/amber/oneOf/1/properties/address/required/0",
        "add",
        "B",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-206",
    title: "required status to `amber.address.birch` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > oneOf to oneOf > invalid overlap with objects and arrays#1/response",
    ],
    notes: ["ISSUE-476"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        type: "object",
                        properties: {
                          amber: {
                            oneOf: [
                              { type: "string" },
                              {
                                type: "object",
                                properties: {
                                  address: { type: "object", properties: { birch: { type: "string" } } },
                                  id: { type: "string" },
                                },
                                required: ["id"],
                              },
                              { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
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
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        type: "object",
                        properties: {
                          amber: {
                            oneOf: [
                              { type: "string" },
                              {
                                type: "object",
                                properties: {
                                  address: {
                                    type: "object",
                                    required: ["birch"],
                                    properties: { birch: { type: "string" } },
                                  },
                                  id: { type: "string" },
                                },
                                required: ["id"],
                              },
                              { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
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
      },
    ],
    expect: [
      [
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/amber/oneOf/1/properties/address/required/0",
        "add",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-207",
    title: "oneOf schema to `id` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > oneOf to oneOf > type primitives#1/request",
    ],
    notes: ["TE-optic-union-variance-inverted"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { id: { oneOf: [{ type: "string" }] } } } } },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { properties: { id: { oneOf: [{ type: "string" }, { type: "number" }] } } },
                  },
                },
              },
            },
          },
        },
      },
    ],
    // ISSUE-479: the branches are typed as in the original (an untyped branch would overlap the added one)
    expect: [["paths/~1x/post/requestBody/content/application~1json/schema/properties/id/oneOf/1", "add", "N", 1]],
  },
  {
    id: "AD-COMBINATORS-208",
    title: "oneOf schema to `id` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > oneOf to oneOf > type primitives#1/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { id: { oneOf: [{ type: "string" }] } } } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { id: { oneOf: [{ type: "string" }, { type: "number" }] } } },
                    },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/schema/properties/id/oneOf/1", "add", "B", 1]],
  },
  {
    id: "AD-COMBINATORS-209",
    title: "required status to `amber.address.birch` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type array to oneOf > invalid overlap with objects and arrays#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: {
                        amber: {
                          oneOf: [
                            { type: "string" },
                            {
                              type: "object",
                              required: ["id"],
                              properties: {
                                id: { type: "string" },
                                address: { type: "object", properties: { birch: { type: "string" } } },
                              },
                            },
                            { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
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
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: {
                        amber: {
                          type: ["object", "string", "array"],
                          properties: {
                            id: { type: "string" },
                            address: { type: "object", properties: { birch: { type: "string" } }, required: ["birch"] },
                          },
                          required: ["id"],
                          items: { type: ["boolean", "number"] },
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
      [
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/amber/properties/address/required/0",
        "add",
        "B",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-210",
    title: "required status to `amber.address.birch` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type array to oneOf > invalid overlap with objects and arrays#1/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: {
                            oneOf: [
                              { type: "string" },
                              {
                                type: "object",
                                required: ["id"],
                                properties: {
                                  id: { type: "string" },
                                  address: { type: "object", properties: { birch: { type: "string" } } },
                                },
                              },
                              { type: "array", items: { oneOf: [{ type: "boolean" }, { type: "number" }] } },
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
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: {
                            type: ["object", "string", "array"],
                            properties: {
                              id: { type: "string" },
                              address: {
                                type: "object",
                                properties: { birch: { type: "string" } },
                                required: ["birch"],
                              },
                            },
                            required: ["id"],
                            items: { type: ["boolean", "number"] },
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
      },
    ],
    expect: [
      [
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/amber/properties/address/required/0",
        "add",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-211",
    title: "`number` type to `id` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type array to oneOf > type primitives#1/request",
    ],
    notes: ["TE-optic-union-variance-inverted"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { id: { oneOf: [{ type: "string" }] } } } } },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { id: { type: ["string", "number"] } } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/schema/properties/id/oneOf/0/type/1", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-212",
    title: "`number` type to `id` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type array to oneOf > type primitives#1/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { id: { oneOf: [{ type: "string" }] } } } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { id: { type: ["string", "number"] } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/get/responses/200/content/application~1json/schema/properties/id/oneOf/0/type/1", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-213",
    title: "required status to `amber.address.birch` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type array to type array > invalid overlap with object and arrays#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { properties: { amber: { properties: { address: {} }, items: { type: ["boolean"] } } } },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: {
                        amber: { properties: { address: { required: ["birch"] } }, items: { type: ["boolean"] } },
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
      [
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/amber/properties/address/required/0",
        "add",
        "B",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-214",
    title: "required status to `amber.address.birch` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type array to type array > invalid overlap with object and arrays#1/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { amber: { properties: { address: {} }, items: { type: ["boolean"] } } } },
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
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: { properties: { address: { required: ["birch"] } }, items: { type: ["boolean"] } },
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
      [
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/amber/properties/address/required/0",
        "add",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-215",
    title: "`number` type to `id` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type array to type array > type primitives#1/request",
    ],
    notes: ["TE-optic-union-variance-inverted"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { id: { type: ["string"] } } } } },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { id: { type: ["string", "number"] } } } } },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/post/requestBody/content/application~1json/schema/properties/id/type/1", "add", "N", 1]],
  },
  {
    id: "AD-COMBINATORS-216",
    title: "`number` type to `id` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type array to type array > type primitives#1/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { id: { type: ["string"] } } } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { id: { type: ["string", "number"] } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/schema/properties/id/type/1", "add", "B", 1]],
  },
  {
    id: "AD-COMBINATORS-217",
    title: "oneOf schema to `user.id` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type to oneOf#1/request",
    ],
    notes: ["TE-optic-union-variance-inverted"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { properties: { user: { properties: { id: { type: "string" } } } } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: { user: { properties: { id: { oneOf: [{ type: "number" }, { type: "string" }] } } } },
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
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/user/properties/id/oneOf/0",
        "add",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-218",
    title: "oneOf schema to `user.id` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type to oneOf#1/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { user: { properties: { id: { type: "string" } } } } },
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
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          user: { properties: { id: { oneOf: [{ type: "number" }, { type: "string" }] } } },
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
      [
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/user/properties/id/oneOf/0",
        "add",
        "B",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-219",
    title: "type definition of `user.id` from `string` to `number` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type to type > type is changed#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { properties: { user: { properties: { id: { type: "string" } } } } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { properties: { user: { properties: { id: { type: "number" } } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      [
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/user/properties/id/type",
        "replace",
        "B",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-220",
    title: "type definition of `user.id` from `string` to `number` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type to type > type is changed#1/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { user: { properties: { id: { type: "string" } } } } },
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
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { user: { properties: { id: { type: "number" } } } } },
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
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/user/properties/id/type",
        "replace",
        "B",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-221",
    title: "required status to `user.id` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type to type > type is made optional#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { properties: { user: {} } } } } } },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { user: { required: ["id"] } } } } },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/post/requestBody/content/application~1json/schema/properties/user/required/0", "add", "B", 1]],
  },
  {
    id: "AD-COMBINATORS-222",
    title: "required status to `user.id` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type to type > type is made optional#1/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { user: {} } } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { user: { required: ["id"] } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/get/responses/200/content/application~1json/schema/properties/user/required/0", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-223",
    title: "property `id` in Request Body content (application/json) (+1 more)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type to type > type is removed and required#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: { "/x": { post: { requestBody: { content: { "application/json": { schema: { properties: {} } } } } } } },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { properties: { id: { type: "string" } }, required: ["id"] } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/schema/properties/id", "add", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/required/0", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-224",
    title: "property `id` in Response 200 content (application/json) (+1 more)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type to type > type is removed and required#1/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { properties: {} } } } },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { properties: { id: { type: "string" } }, required: ["id"] } },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/get/responses/200/content/application~1json/schema/properties/id", "add", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/required/0", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-225",
    title: "property `id` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type to type > type is removed but is not required#1/request",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: { "/x": { post: { requestBody: { content: { "application/json": { schema: { properties: {} } } } } } } },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { properties: { id: { type: "string" } } } } } },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/post/requestBody/content/application~1json/schema/properties/id", "add", "N", 1]],
  },
  {
    id: "AD-COMBINATORS-226",
    title: "property `id` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type to type > type is removed but is not required#1/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { properties: {} } } } },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { properties: { id: { type: "string" } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/schema/properties/id", "add", "N", 1]],
  },
  {
    id: "AD-COMBINATORS-227",
    title: "`number` type to `user.id` in Request Body content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type to type array#1/request",
    ],
    notes: ["TE-optic-union-variance-inverted"],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { properties: { user: { properties: { id: { type: "string" } } } } } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { properties: { user: { properties: { id: { type: ["number", "string"] } } } } },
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
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/user/properties/id/type/0",
        "add",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-228",
    title: "`number` type to `user.id` in Response 200 content (application/json)",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/helpers/__tests__/unions.test.ts::computeUnionTransition > request > transitions > type to type array#1/response",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { user: { properties: { id: { type: "string" } } } } },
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
        info: { version: "0.0.0", title: "Text 1" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { user: { properties: { id: { type: ["number", "string"] } } } } },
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
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/user/properties/id/type/0",
        "add",
        "B",
        1,
      ],
    ],
  },
  {
    id: "AD-COMBINATORS-229",
    title: "minimum validator with value `1` (+1 more)",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@any_of/any_of_with_constraint_to_type_1.json",
    ],
    docs: [{ anyOf: [{ type: "integer", minimum: 1 }] }, { type: ["integer", "string"] }],
    expect: [
      ["anyOf/0/minimum", "remove", "N", 1],
      ["anyOf/0/type/1", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-230",
    title: "`string` type (+1 more)",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@any_of/any_of_with_constraint_to_type_2.json",
    ],
    notes: ["RC-AGREE-peer-consensus"],
    docs: [
      {
        anyOf: [
          { type: "integer", minimum: 1 },
          { type: "integer", minimum: 2 },
        ],
      },
      { type: ["integer", "string"], minimum: 1 },
    ],
    expect: [
      ["anyOf/0/type/1", "add", "N", 1],
      ["anyOf/1", "remove", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-231",
    title: "maximum validator from `10` to `3` (+3 more)",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@any_of/number_1.json"],
    docs: [
      {
        anyOf: [
          { type: "number", maximum: 10 },
          { type: "number", minimum: 1 },
          { type: "number", minimum: 100, maximum: 200 },
        ],
      },
      {
        anyOf: [
          { type: "number", minimum: 7, maximum: 14 },
          { type: "number", maximum: 3 },
          { type: "number", minimum: 2 },
        ],
      },
    ],
    expect: [
      ["anyOf/1/maximum", "replace", "B", 1],
      ["anyOf/2/minimum", "replace", "B", 1],
      ["anyOf/0/minimum", "replace", "N", 1],
      ["anyOf/0/maximum", "replace", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-232",
    title: "annotation (title) `Text 1` (+1 more)",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@any_of/objects_1.json"],
    notes: ["RC-JS-keywordwise-narrowing-ignores-sibling", "POLICY-160"],
    docs: [
      { anyOf: [{}, { properties: { type: { const: "amber" } } }] },
      { anyOf: [{ title: "Text 1", type: "object" }, { properties: { type: { const: "amber" } } }] },
    ],
    expect: [
      ["anyOf/0/title", "add", "A", 1],
      ["anyOf/0/type", "add", "A", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-233",
    title: "annotation (title) `Text 1` (+2 more)",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@any_of/objects_2.json"],
    notes: ["RC-JS-anyof-branch-pairing-annotation", "POLICY-160"],
    docs: [
      { anyOf: [{ properties: { amber: {} } }, { properties: { type: { const: "birch" } } }] },
      {
        anyOf: [
          { type: "boolean" },
          { title: "Text 1", type: "object", properties: { amber: {} } },
          { properties: { type: { const: "birch" } } },
        ],
      },
    ],
    expect: [
      ["anyOf/1/title", "add", "A", 1],
      ["anyOf/1/type", "add", "A", 1],
      ["anyOf/0", "add", "A", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-234",
    title: "annotation (title) `Text 1` (+2 more)",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@any_of/objects_3.json"],
    notes: ["POLICY-160"],
    docs: [
      { anyOf: [{ type: "boolean" }, { properties: { amber: {} } }, { properties: { type: { const: "birch" } } }] },
      {
        anyOf: [
          { title: "Text 1", type: "object", properties: { amber: {} } },
          { properties: { type: { const: "birch" } } },
        ],
      },
    ],
    expect: [
      ["anyOf/0/title", "add", "A", 1],
      ["anyOf/0/type", "add", "A", 1],
      ["anyOf/0", "remove", "A", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-235",
    title: "no change",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@any_of/order_change.json"],
    docs: [{ anyOf: [{}, {}] }, { anyOf: [{}, {}] }],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-236",
    title: "no change",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@any_of/to_equivalent_type.json"],
    docs: [{ anyOf: [{ type: "string" }] }, { type: "string" }],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-237",
    title: "`string` type",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@any_of/to_less_strict_type.json"],
    docs: [{ anyOf: [{ type: "integer" }] }, { type: ["integer", "string"] }],
    expect: [["anyOf/0/type/1", "add", "N", 1]],
  },
  {
    id: "AD-COMBINATORS-238",
    title: "anyOf schema",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@any_of/to_more_strict_type.json"],
    docs: [{ anyOf: [{ type: "integer" }, { type: "string" }] }, { type: "string" }],
    expect: [["anyOf/0", "remove", "B", 1]],
  },
  {
    id: "AD-COMBINATORS-239",
    title: "minimum validator with value `1` to `[1]` (+1 more)",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@any_of/type_to_any_of_within_array.json",
    ],
    docs: [
      { items: [{ const: "amber" }, { $ref: "#/definitions/Birch" }], definitions: { Birch: { type: "number" } } },
      {
        items: [{ const: "amber" }, { $ref: "#/definitions/Birch" }],
        definitions: { Birch: { anyOf: [{ type: "number", minimum: 1 }] } },
      },
    ],
    expect: [
      ["items/1/anyOf/0/minimum", "add", "B", 1],
      ["definitions/Birch/anyOf/0/minimum", "add", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-240",
    title: "no change",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@any_of/type_to_equivalent_any_of.json",
    ],
    docs: [{ type: "integer" }, { anyOf: [{ type: "integer" }] }],
    expect: [],
  },
  {
    id: "AD-COMBINATORS-241",
    title: "minimum validator with value `1`",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@any_of/type_to_less_strict_any_of.json",
    ],
    docs: [{ type: "integer", minimum: 1 }, { anyOf: [{ type: "integer" }] }],
    expect: [["anyOf/0/minimum", "remove", "N", 1]],
  },
  {
    id: "AD-COMBINATORS-242",
    title: "anyOf schema",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@any_of/type_to_more_strict_any_of.json",
    ],
    docs: [{ type: "integer" }, { anyOf: [{ type: "integer" }, { type: "string" }] }],
    expect: [["anyOf/1", "add", "N", 1]],
  },
  {
    id: "AD-COMBINATORS-243",
    title: "anyOf schema to `delta` in message headers of channel `amber` (+52 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-headers-schema.test.ts::AsyncAPI Operation Receive Message Headers General JSON Schema Keywords add-all-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-headers-schema.test.ts::AsyncAPI Operation Receive Message Headers General JSON Schema Keywords add-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-headers-schema.test.ts::AsyncAPI Operation Receive Message Headers General JSON Schema Keywords add-any-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-headers-schema.test.ts::AsyncAPI Operation Receive Message Headers General JSON Schema Keywords add-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-headers-schema.test.ts::AsyncAPI Operation Receive Message Headers General JSON Schema Keywords add-one-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-headers-schema.test.ts::AsyncAPI Operation Receive Message Headers General JSON Schema Keywords add-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-headers-schema.test.ts::AsyncAPI Operation Receive Message Headers General JSON Schema Keywords remove-all-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-headers-schema.test.ts::AsyncAPI Operation Receive Message Headers General JSON Schema Keywords remove-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-headers-schema.test.ts::AsyncAPI Operation Receive Message Headers General JSON Schema Keywords remove-any-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-headers-schema.test.ts::AsyncAPI Operation Receive Message Headers General JSON Schema Keywords remove-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-headers-schema.test.ts::AsyncAPI Operation Receive Message Headers General JSON Schema Keywords remove-one-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-headers-schema.test.ts::AsyncAPI Operation Receive Message Headers General JSON Schema Keywords remove-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-payload-schema.test.ts::AsyncAPI Operation Receive Message Payload General JSON Schema Keywords add-all-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-payload-schema.test.ts::AsyncAPI Operation Receive Message Payload General JSON Schema Keywords add-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-payload-schema.test.ts::AsyncAPI Operation Receive Message Payload General JSON Schema Keywords add-any-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-payload-schema.test.ts::AsyncAPI Operation Receive Message Payload General JSON Schema Keywords add-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-payload-schema.test.ts::AsyncAPI Operation Receive Message Payload General JSON Schema Keywords add-one-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-payload-schema.test.ts::AsyncAPI Operation Receive Message Payload General JSON Schema Keywords add-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-payload-schema.test.ts::AsyncAPI Operation Receive Message Payload General JSON Schema Keywords remove-all-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-payload-schema.test.ts::AsyncAPI Operation Receive Message Payload General JSON Schema Keywords remove-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-payload-schema.test.ts::AsyncAPI Operation Receive Message Payload General JSON Schema Keywords remove-any-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-payload-schema.test.ts::AsyncAPI Operation Receive Message Payload General JSON Schema Keywords remove-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-payload-schema.test.ts::AsyncAPI Operation Receive Message Payload General JSON Schema Keywords remove-one-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-receive-message-payload-schema.test.ts::AsyncAPI Operation Receive Message Payload General JSON Schema Keywords remove-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-headers-schema.test.ts::AsyncAPI Operation Reply Receive Message Headers General JSON Schema Keywords add-all-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-headers-schema.test.ts::AsyncAPI Operation Reply Receive Message Headers General JSON Schema Keywords add-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-headers-schema.test.ts::AsyncAPI Operation Reply Receive Message Headers General JSON Schema Keywords add-any-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-headers-schema.test.ts::AsyncAPI Operation Reply Receive Message Headers General JSON Schema Keywords add-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-headers-schema.test.ts::AsyncAPI Operation Reply Receive Message Headers General JSON Schema Keywords add-one-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-headers-schema.test.ts::AsyncAPI Operation Reply Receive Message Headers General JSON Schema Keywords add-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-headers-schema.test.ts::AsyncAPI Operation Reply Receive Message Headers General JSON Schema Keywords remove-all-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-headers-schema.test.ts::AsyncAPI Operation Reply Receive Message Headers General JSON Schema Keywords remove-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-headers-schema.test.ts::AsyncAPI Operation Reply Receive Message Headers General JSON Schema Keywords remove-any-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-headers-schema.test.ts::AsyncAPI Operation Reply Receive Message Headers General JSON Schema Keywords remove-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-headers-schema.test.ts::AsyncAPI Operation Reply Receive Message Headers General JSON Schema Keywords remove-one-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-headers-schema.test.ts::AsyncAPI Operation Reply Receive Message Headers General JSON Schema Keywords remove-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-payload-schema.test.ts::AsyncAPI Operation Reply Receive Message Payload General JSON Schema Keywords add-all-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-headers-schema.test.ts::AsyncAPI Operation Reply Send Message Headers General JSON Schema Keywords add-any-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-headers-schema.test.ts::AsyncAPI Operation Reply Send Message Headers General JSON Schema Keywords add-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-headers-schema.test.ts::AsyncAPI Operation Reply Send Message Headers General JSON Schema Keywords add-one-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-headers-schema.test.ts::AsyncAPI Operation Reply Send Message Headers General JSON Schema Keywords add-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-headers-schema.test.ts::AsyncAPI Operation Reply Send Message Headers General JSON Schema Keywords remove-any-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-headers-schema.test.ts::AsyncAPI Operation Reply Send Message Headers General JSON Schema Keywords remove-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-headers-schema.test.ts::AsyncAPI Operation Reply Send Message Headers General JSON Schema Keywords remove-one-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-headers-schema.test.ts::AsyncAPI Operation Reply Send Message Headers General JSON Schema Keywords remove-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-headers-schema.test.ts::AsyncAPI Operation Send Message Headers General JSON Schema Keywords add-any-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-headers-schema.test.ts::AsyncAPI Operation Send Message Headers General JSON Schema Keywords add-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-headers-schema.test.ts::AsyncAPI Operation Send Message Headers General JSON Schema Keywords add-one-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-headers-schema.test.ts::AsyncAPI Operation Send Message Headers General JSON Schema Keywords add-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-headers-schema.test.ts::AsyncAPI Operation Send Message Headers General JSON Schema Keywords remove-any-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-headers-schema.test.ts::AsyncAPI Operation Send Message Headers General JSON Schema Keywords remove-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-headers-schema.test.ts::AsyncAPI Operation Send Message Headers General JSON Schema Keywords remove-one-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-headers-schema.test.ts::AsyncAPI Operation Send Message Headers General JSON Schema Keywords remove-one-of-option",
    ],
    notes: ["RC-fork-asyncapi-direction-inverted", "RC-conv-allof-merged-path", "ISSUE-476"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: {
          amber: {
            messages: {
              birch: {
                headers: {
                  properties: {
                    delta: { type: "object", properties: { ember: { type: "string" } } },
                    garnet: {
                      anyOf: [
                        { properties: { harbor: { type: "string" } } },
                        { properties: { indigo: { type: "number" } } },
                      ],
                    },
                    kestrel: { type: "object", properties: { lagoon: { type: "string" } } },
                    nectar: { oneOf: [{ properties: { onyx: { type: "string" } } }, {}] },
                    quartz: {
                      anyOf: [
                        { type: "object", properties: { raven: { type: "string" } } },
                        { type: "object", properties: { saffron: { type: "number" } } },
                      ],
                    },
                    timber: {
                      anyOf: [
                        { properties: { umber: { type: "string" } } },
                        { properties: { velvet: { type: "number" } } },
                        { type: "object", properties: { willow: { type: "boolean" } } },
                      ],
                    },
                    yarrow: {
                      oneOf: [
                        { type: "object", properties: { zephyr: { type: "string" } } },
                        { type: "object", properties: { acorn: { type: "number" } } },
                      ],
                    },
                    basil: {
                      oneOf: [
                        { properties: { cobalt: { type: "string" } } },
                        { properties: { dahlia: { type: "number" } } },
                        { type: "object", properties: { egret: { type: "boolean" } } },
                      ],
                    },
                  },
                },
              },
            },
          },
          fennel: {},
          ginger: {
            messages: {
              hazel: {
                headers: {
                  type: "object",
                  properties: {
                    iris: { type: "object", properties: { juniper: { type: "string" } } },
                    kelp: {
                      anyOf: [
                        { properties: { lilac: { type: "string" } } },
                        { properties: { mango: { type: "number" } } },
                      ],
                    },
                    nutmeg: { type: "object", properties: { olive: { type: "string" } } },
                    peach: {
                      oneOf: [
                        { properties: { quince: { type: "string" } } },
                        { properties: { radish: { type: "number" } } },
                      ],
                    },
                    sage: {
                      anyOf: [
                        { type: "object", properties: { tulip: { type: "string" } } },
                        { type: "object", properties: { vanilla: { type: "number" } } },
                      ],
                    },
                    walnut: {
                      anyOf: [
                        { properties: { yucca: { type: "string" } } },
                        { properties: { zinnia: { type: "number" } } },
                        { type: "object", properties: { alder: { type: "boolean" } } },
                      ],
                    },
                    bramble: {
                      oneOf: [
                        { type: "object", properties: { clover: { type: "string" } } },
                        { type: "object", properties: { dune: { type: "number" } } },
                      ],
                    },
                    elm: {
                      oneOf: [
                        { type: "object", properties: { flint: { type: "string" } } },
                        { type: "object", properties: { granite: { type: "number" } } },
                        { type: "object", properties: { fern: { type: "boolean" } } },
                      ],
                    },
                  },
                },
              },
            },
          },
          larch: {},
          moss: {
            messages: {
              nettle: {
                headers: {
                  properties: {
                    oak: { type: "object", properties: { pine: { type: "string" } } },
                    reed: {
                      anyOf: [
                        { properties: { sorrel: { type: "string" } } },
                        { properties: { thistle: { type: "number" } } },
                      ],
                    },
                    vine: { type: "object", properties: { wren: { type: "string" } } },
                    aspen: { oneOf: [{ properties: { badger: { type: "string" } } }, {}] },
                    comet: {
                      anyOf: [
                        { type: "object", properties: { dingo: { type: "string" } } },
                        { type: "object", properties: { falcon: { type: "number" } } },
                      ],
                    },
                    gecko: {
                      anyOf: [
                        { properties: { heron: { type: "string" } } },
                        { properties: { ibis: { type: "number" } } },
                        { type: "object", properties: { jackal: { type: "boolean" } } },
                      ],
                    },
                    koala: {
                      oneOf: [
                        { type: "object", properties: { lemur: { type: "string" } } },
                        { type: "object", properties: { marten: { type: "number" } } },
                      ],
                    },
                    newt: {
                      oneOf: [
                        { properties: { otter: { type: "string" } } },
                        { properties: { panda: { type: "number" } } },
                        { type: "object", properties: { quail: { type: "boolean" } } },
                      ],
                    },
                  },
                },
              },
            },
          },
          walrus: {
            messages: {
              yak: {
                headers: {
                  type: "object",
                  properties: {
                    zebra: { type: "object", properties: { anvil: { type: "string" } } },
                    beacon: {
                      anyOf: [
                        { properties: { candle: { type: "string" } } },
                        { properties: { drum: { type: "number" } } },
                      ],
                    },
                    easel: { type: "object", properties: { flute: { type: "string" } } },
                    gong: {
                      oneOf: [
                        { properties: { harp: { type: "string" } } },
                        { properties: { kettle: { type: "number" } } },
                      ],
                    },
                    lantern: {
                      anyOf: [
                        { type: "object", properties: { mallet: { type: "string" } } },
                        { type: "object", properties: { needle: { type: "number" } } },
                      ],
                    },
                    oar: {
                      anyOf: [
                        { properties: { paddle: { type: "string" } } },
                        { properties: { quiver: { type: "number" } } },
                        { type: "object", properties: { rudder: { type: "boolean" } } },
                      ],
                    },
                    sickle: {
                      oneOf: [
                        { type: "object", properties: { trowel: { type: "string" } } },
                        { type: "object", properties: { urn: { type: "number" } } },
                      ],
                    },
                    vase: {
                      oneOf: [
                        { type: "object", properties: { marble: { type: "string" } } },
                        { type: "object", properties: { pebble: { type: "number" } } },
                        { type: "object", properties: { wagon: { type: "boolean" } } },
                      ],
                    },
                  },
                },
              },
            },
          },
          fort: {
            messages: {
              gate: { headers: { properties: { hall: { type: "object", properties: { inn: { type: "string" } } } } } },
            },
          },
          mill: { messages: { port: { headers: { properties: { quay: { allOf: [{}, {}] } } } } } },
          tower: {
            messages: {
              vault: {
                headers: {
                  properties: {
                    wharf: {
                      allOf: [
                        { type: "object", properties: { atlas: { type: "string" } } },
                        { properties: { banner: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
            },
          },
          domino: {
            messages: {
              emblem: {
                headers: { properties: { fresco: { allOf: [{}, {}, { properties: { gizmo: { type: "number" } } }] } } },
              },
            },
          },
          icon: { messages: { jigsaw: { payload: { type: "object", properties: { kiosk: { type: "string" } } } } } },
          nozzle: { messages: { orbit: { payload: { allOf: [{}, {}] } } } },
          rivet: { messages: { socket: { payload: { type: "object", properties: { tablet: { type: "string" } } } } } },
          axle: {
            messages: {
              bolt: {
                payload: {
                  anyOf: [{ properties: { cog: { type: "string" } } }, { properties: { dial: { type: "number" } } }],
                },
              },
            },
          },
          hub: { messages: { latch: { payload: { type: "object", properties: { piston: { type: "string" } } } } } },
          tether: { messages: { wedge: { payload: { oneOf: [{ properties: { alpine: { type: "string" } } }, {}] } } } },
          desert: {
            messages: {
              estuary: {
                payload: {
                  allOf: [
                    { type: "object", properties: { fjord: { type: "string" } } },
                    { properties: { glacier: { type: "number" } } },
                  ],
                },
              },
            },
          },
          iceberg: {
            messages: { jungle: { payload: { allOf: [{}, {}, { properties: { lowland: { type: "number" } } }] } } },
          },
          orchard: {
            messages: {
              prairie: {
                payload: {
                  anyOf: [
                    { type: "object", properties: { quarry: { type: "string" } } },
                    { type: "object", properties: { savanna: { type: "number" } } },
                  ],
                },
              },
            },
          },
          upland: {
            messages: {
              valley: {
                payload: {
                  anyOf: [
                    { properties: { wetland: { type: "string" } } },
                    { properties: { arrow: { type: "number" } } },
                    { type: "object", properties: { bugle: { type: "boolean" } } },
                  ],
                },
              },
            },
          },
          dagger: {
            messages: {
              feather: {
                payload: {
                  oneOf: [
                    { type: "object", properties: { goblet: { type: "string" } } },
                    { type: "object", properties: { helmet: { type: "number" } } },
                  ],
                },
              },
            },
          },
          jar: {
            messages: {
              kite: {
                payload: {
                  oneOf: [
                    { properties: { ladder: { type: "string" } } },
                    { properties: { mirror: { type: "number" } } },
                    { type: "object", properties: { napkin: { type: "boolean" } } },
                  ],
                },
              },
            },
          },
          parcel: {},
          puzzle: {
            messages: {
              ribbon: {
                headers: { properties: { saddle: { type: "object", properties: { thimble: { type: "string" } } } } },
              },
            },
          },
          whistle: {},
          yardstick: { messages: { acrobat: { headers: { properties: { baker: { allOf: [{}, {}] } } } } } },
          farmer: {},
          glazer: {
            messages: {
              hunter: {
                headers: {
                  properties: {
                    joiner: {
                      allOf: [
                        { type: "object", properties: { keeper: { type: "string" } } },
                        { properties: { miller: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
            },
          },
          pilot: {},
          ranger: {
            messages: {
              sailor: {
                headers: { properties: { tailor: { allOf: [{}, {}, { properties: { usher: { type: "number" } } }] } } },
              },
            },
          },
          archer: {},
          bishop: { messages: { knight: { payload: { type: "object", properties: { pawn: { type: "string" } } } } } },
        },
        operations: {
          cedar: { action: "receive", channel: { $ref: "#/channels/amber" } },
          knoll: {
            action: "receive",
            channel: { $ref: "#/channels/fennel" },
            reply: { messages: [{ $ref: "#/channels/ginger/messages/hazel" }] },
          },
          viper: {
            action: "send",
            channel: { $ref: "#/channels/larch" },
            reply: { messages: [{ $ref: "#/channels/moss/messages/nettle" }] },
          },
          dome: { action: "send", channel: { $ref: "#/channels/walrus" } },
          lodge: { action: "receive", channel: { $ref: "#/channels/fort" } },
          spire: { action: "receive", channel: { $ref: "#/channels/mill" } },
          cipher: { action: "receive", channel: { $ref: "#/channels/tower" } },
          hinge: { action: "receive", channel: { $ref: "#/channels/domino" } },
          magnet: { action: "receive", channel: { $ref: "#/channels/icon" } },
          quill: { action: "receive", channel: { $ref: "#/channels/nozzle" } },
          widget: { action: "receive", channel: { $ref: "#/channels/rivet" } },
          gear: { action: "receive", channel: { $ref: "#/channels/axle" } },
          spoke: { action: "receive", channel: { $ref: "#/channels/hub" } },
          canyon: { action: "receive", channel: { $ref: "#/channels/tether" } },
          hollow: { action: "receive", channel: { $ref: "#/channels/desert" } },
          meadow: { action: "receive", channel: { $ref: "#/channels/iceberg" } },
          tundra: { action: "receive", channel: { $ref: "#/channels/orchard" } },
          crayon: { action: "receive", channel: { $ref: "#/channels/upland" } },
          ink: { action: "receive", channel: { $ref: "#/channels/dagger" } },
          oyster: { action: "receive", channel: { $ref: "#/channels/jar" } },
          violin: {
            action: "receive",
            channel: { $ref: "#/channels/parcel" },
            reply: { messages: [{ $ref: "#/channels/puzzle/messages/ribbon" }] },
          },
          dancer: {
            action: "receive",
            channel: { $ref: "#/channels/whistle" },
            reply: { messages: [{ $ref: "#/channels/yardstick/messages/acrobat" }] },
          },
          nomad: {
            action: "receive",
            channel: { $ref: "#/channels/farmer" },
            reply: { messages: [{ $ref: "#/channels/glazer/messages/hunter" }] },
          },
          weaver: {
            action: "receive",
            channel: { $ref: "#/channels/pilot" },
            reply: { messages: [{ $ref: "#/channels/ranger/messages/sailor" }] },
          },
          cinder: {
            action: "receive",
            channel: { $ref: "#/channels/archer" },
            reply: { messages: [{ $ref: "#/channels/bishop/messages/knight" }] },
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: {
          amber: {
            messages: {
              birch: {
                headers: {
                  properties: {
                    delta: {
                      anyOf: [
                        { type: "object", properties: { ember: { type: "string" } } },
                        { type: "object", properties: { fable: { type: "number" } } },
                      ],
                    },
                    garnet: {
                      anyOf: [
                        { properties: { harbor: { type: "string" } } },
                        { properties: { indigo: { type: "number" } } },
                        { type: "object", properties: { jasper: { type: "boolean" } } },
                      ],
                    },
                    kestrel: {
                      oneOf: [
                        { type: "object", properties: { lagoon: { type: "string" } } },
                        { type: "object", properties: { maple: { type: "number" } } },
                      ],
                    },
                    nectar: {
                      oneOf: [
                        { properties: { onyx: { type: "string" } } },
                        {},
                        { type: "object", properties: { pepper: { type: "boolean" } } },
                      ],
                    },
                    quartz: { type: "object", properties: { raven: { type: "string" } } },
                    timber: {
                      anyOf: [
                        { properties: { umber: { type: "string" } } },
                        { properties: { velvet: { type: "number" } } },
                      ],
                    },
                    yarrow: { type: "object", properties: { zephyr: { type: "string" } } },
                    basil: {
                      oneOf: [
                        { properties: { cobalt: { type: "string" } } },
                        { properties: { dahlia: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
            },
          },
          fennel: {},
          ginger: {
            messages: {
              hazel: {
                headers: {
                  type: "object",
                  properties: {
                    iris: {
                      anyOf: [
                        { type: "object", properties: { juniper: { type: "string" } } },
                        { type: "object", properties: { grove: { type: "number" } } },
                      ],
                    },
                    kelp: {
                      anyOf: [
                        { properties: { lilac: { type: "string" } } },
                        { properties: { mango: { type: "number" } } },
                        { type: "object", properties: { heath: { type: "boolean" } } },
                      ],
                    },
                    nutmeg: {
                      oneOf: [
                        { type: "object", properties: { olive: { type: "string" } } },
                        { type: "object", properties: { islet: { type: "number" } } },
                      ],
                    },
                    peach: {
                      oneOf: [
                        { properties: { quince: { type: "string" } } },
                        { properties: { radish: { type: "number" } } },
                        { type: "object", properties: { jade: { type: "boolean" } } },
                      ],
                    },
                    sage: { type: "object", properties: { tulip: { type: "string" } } },
                    walnut: {
                      anyOf: [
                        { properties: { yucca: { type: "string" } } },
                        { properties: { zinnia: { type: "number" } } },
                      ],
                    },
                    bramble: { type: "object", properties: { clover: { type: "string" } } },
                    elm: {
                      oneOf: [
                        { type: "object", properties: { flint: { type: "string" } } },
                        { type: "object", properties: { granite: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
            },
          },
          larch: {},
          moss: {
            messages: {
              nettle: {
                headers: {
                  properties: {
                    oak: {
                      anyOf: [
                        { type: "object", properties: { pine: { type: "string" } } },
                        { type: "object", properties: { robin: { type: "number" } } },
                      ],
                    },
                    reed: {
                      anyOf: [
                        { properties: { sorrel: { type: "string" } } },
                        { properties: { thistle: { type: "number" } } },
                        { type: "object", properties: { stork: { type: "boolean" } } },
                      ],
                    },
                    vine: {
                      oneOf: [
                        { type: "object", properties: { wren: { type: "string" } } },
                        { type: "object", properties: { tapir: { type: "number" } } },
                      ],
                    },
                    aspen: {
                      oneOf: [
                        { properties: { badger: { type: "string" } } },
                        {},
                        { type: "object", properties: { urchin: { type: "boolean" } } },
                      ],
                    },
                    comet: { type: "object", properties: { dingo: { type: "string" } } },
                    gecko: {
                      anyOf: [
                        { properties: { heron: { type: "string" } } },
                        { properties: { ibis: { type: "number" } } },
                      ],
                    },
                    koala: { type: "object", properties: { lemur: { type: "string" } } },
                    newt: {
                      oneOf: [
                        { properties: { otter: { type: "string" } } },
                        { properties: { panda: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
            },
          },
          walrus: {
            messages: {
              yak: {
                headers: {
                  type: "object",
                  properties: {
                    zebra: {
                      anyOf: [
                        { type: "object", properties: { anvil: { type: "string" } } },
                        { type: "object", properties: { yoke: { type: "number" } } },
                      ],
                    },
                    beacon: {
                      anyOf: [
                        { properties: { candle: { type: "string" } } },
                        { properties: { drum: { type: "number" } } },
                        { type: "object", properties: { anchor: { type: "boolean" } } },
                      ],
                    },
                    easel: {
                      oneOf: [
                        { type: "object", properties: { flute: { type: "string" } } },
                        { type: "object", properties: { bridge: { type: "number" } } },
                      ],
                    },
                    gong: {
                      oneOf: [
                        { properties: { harp: { type: "string" } } },
                        { properties: { kettle: { type: "number" } } },
                        { type: "object", properties: { castle: { type: "boolean" } } },
                      ],
                    },
                    lantern: { type: "object", properties: { mallet: { type: "string" } } },
                    oar: {
                      anyOf: [
                        { properties: { paddle: { type: "string" } } },
                        { properties: { quiver: { type: "number" } } },
                      ],
                    },
                    sickle: { type: "object", properties: { trowel: { type: "string" } } },
                    vase: {
                      oneOf: [
                        { type: "object", properties: { marble: { type: "string" } } },
                        { type: "object", properties: { pebble: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
            },
          },
          fort: {
            messages: {
              gate: {
                headers: {
                  properties: {
                    hall: {
                      allOf: [
                        { type: "object", properties: { inn: { type: "string" } } },
                        { properties: { keep: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
            },
          },
          mill: {
            messages: {
              port: {
                headers: { properties: { quay: { allOf: [{}, {}, { properties: { ridge: { type: "number" } } }] } } },
              },
            },
          },
          tower: {
            messages: {
              vault: {
                headers: { properties: { wharf: { type: "object", properties: { atlas: { type: "string" } } } } },
              },
            },
          },
          domino: { messages: { emblem: { headers: { properties: { fresco: { allOf: [{}, {}] } } } } } },
          icon: {
            messages: {
              jigsaw: {
                payload: {
                  allOf: [
                    { type: "object", properties: { kiosk: { type: "string" } } },
                    { properties: { lever: { type: "number" } } },
                  ],
                },
              },
            },
          },
          nozzle: {
            messages: { orbit: { payload: { allOf: [{}, {}, { properties: { pixel: { type: "number" } } }] } } },
          },
          rivet: {
            messages: {
              socket: {
                payload: {
                  anyOf: [
                    { type: "object", properties: { tablet: { type: "string" } } },
                    { type: "object", properties: { valve: { type: "number" } } },
                  ],
                },
              },
            },
          },
          axle: {
            messages: {
              bolt: {
                payload: {
                  anyOf: [
                    { properties: { cog: { type: "string" } } },
                    { properties: { dial: { type: "number" } } },
                    { type: "object", properties: { flange: { type: "boolean" } } },
                  ],
                },
              },
            },
          },
          hub: {
            messages: {
              latch: {
                payload: {
                  oneOf: [
                    { type: "object", properties: { piston: { type: "string" } } },
                    { type: "object", properties: { ratchet: { type: "number" } } },
                  ],
                },
              },
            },
          },
          tether: {
            messages: {
              wedge: {
                payload: {
                  oneOf: [
                    { properties: { alpine: { type: "string" } } },
                    {},
                    { type: "object", properties: { breeze: { type: "boolean" } } },
                  ],
                },
              },
            },
          },
          desert: { messages: { estuary: { payload: { type: "object", properties: { fjord: { type: "string" } } } } } },
          iceberg: { messages: { jungle: { payload: { allOf: [{}, {}] } } } },
          orchard: {
            messages: { prairie: { payload: { type: "object", properties: { quarry: { type: "string" } } } } },
          },
          upland: {
            messages: {
              valley: {
                payload: {
                  anyOf: [
                    { properties: { wetland: { type: "string" } } },
                    { properties: { arrow: { type: "number" } } },
                  ],
                },
              },
            },
          },
          dagger: {
            messages: { feather: { payload: { type: "object", properties: { goblet: { type: "string" } } } } },
          },
          jar: {
            messages: {
              kite: {
                payload: {
                  oneOf: [
                    { properties: { ladder: { type: "string" } } },
                    { properties: { mirror: { type: "number" } } },
                  ],
                },
              },
            },
          },
          parcel: {},
          puzzle: {
            messages: {
              ribbon: {
                headers: {
                  properties: {
                    saddle: {
                      allOf: [
                        { type: "object", properties: { thimble: { type: "string" } } },
                        { properties: { umbrella: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
            },
          },
          whistle: {},
          yardstick: {
            messages: {
              acrobat: {
                headers: { properties: { baker: { allOf: [{}, {}, { properties: { cooper: { type: "number" } } }] } } },
              },
            },
          },
          farmer: {},
          glazer: {
            messages: {
              hunter: {
                headers: { properties: { joiner: { type: "object", properties: { keeper: { type: "string" } } } } },
              },
            },
          },
          pilot: {},
          ranger: { messages: { sailor: { headers: { properties: { tailor: { allOf: [{}, {}] } } } } } },
          archer: {},
          bishop: {
            messages: {
              knight: {
                payload: {
                  allOf: [
                    { type: "object", properties: { pawn: { type: "string" } } },
                    { properties: { rook: { type: "number" } } },
                  ],
                },
              },
            },
          },
        },
        operations: {
          cedar: { action: "receive", channel: { $ref: "#/channels/amber" } },
          knoll: {
            action: "receive",
            channel: { $ref: "#/channels/fennel" },
            reply: { messages: [{ $ref: "#/channels/ginger/messages/hazel" }] },
          },
          viper: {
            action: "send",
            channel: { $ref: "#/channels/larch" },
            reply: { messages: [{ $ref: "#/channels/moss/messages/nettle" }] },
          },
          dome: { action: "send", channel: { $ref: "#/channels/walrus" } },
          lodge: { action: "receive", channel: { $ref: "#/channels/fort" } },
          spire: { action: "receive", channel: { $ref: "#/channels/mill" } },
          cipher: { action: "receive", channel: { $ref: "#/channels/tower" } },
          hinge: { action: "receive", channel: { $ref: "#/channels/domino" } },
          magnet: { action: "receive", channel: { $ref: "#/channels/icon" } },
          quill: { action: "receive", channel: { $ref: "#/channels/nozzle" } },
          widget: { action: "receive", channel: { $ref: "#/channels/rivet" } },
          gear: { action: "receive", channel: { $ref: "#/channels/axle" } },
          spoke: { action: "receive", channel: { $ref: "#/channels/hub" } },
          canyon: { action: "receive", channel: { $ref: "#/channels/tether" } },
          hollow: { action: "receive", channel: { $ref: "#/channels/desert" } },
          meadow: { action: "receive", channel: { $ref: "#/channels/iceberg" } },
          tundra: { action: "receive", channel: { $ref: "#/channels/orchard" } },
          crayon: { action: "receive", channel: { $ref: "#/channels/upland" } },
          ink: { action: "receive", channel: { $ref: "#/channels/dagger" } },
          oyster: { action: "receive", channel: { $ref: "#/channels/jar" } },
          violin: {
            action: "receive",
            channel: { $ref: "#/channels/parcel" },
            reply: { messages: [{ $ref: "#/channels/puzzle/messages/ribbon" }] },
          },
          dancer: {
            action: "receive",
            channel: { $ref: "#/channels/whistle" },
            reply: { messages: [{ $ref: "#/channels/yardstick/messages/acrobat" }] },
          },
          nomad: {
            action: "receive",
            channel: { $ref: "#/channels/farmer" },
            reply: { messages: [{ $ref: "#/channels/glazer/messages/hunter" }] },
          },
          weaver: {
            action: "receive",
            channel: { $ref: "#/channels/pilot" },
            reply: { messages: [{ $ref: "#/channels/ranger/messages/sailor" }] },
          },
          cinder: {
            action: "receive",
            channel: { $ref: "#/channels/archer" },
            reply: { messages: [{ $ref: "#/channels/bishop/messages/knight" }] },
          },
        },
      },
    ],
    expect: [
      ["channels/amber/messages/birch/headers/properties/delta/anyOf/1", "add", "N", 1],
      ["channels/amber/messages/birch/headers/properties/garnet/anyOf/2", "add", "N", 1],
      ["channels/amber/messages/birch/headers/properties/kestrel/oneOf/1", "add", "N", 1],
      ["channels/amber/messages/birch/headers/properties/nectar/oneOf/2", "add", "N", 1],
      ["channels/amber/messages/birch/headers/properties/quartz/anyOf/1", "remove", "B", 1],
      ["channels/amber/messages/birch/headers/properties/timber/anyOf/2", "remove", "B", 1],
      ["channels/amber/messages/birch/headers/properties/yarrow/oneOf/1", "remove", "B", 1],
      ["channels/amber/messages/birch/headers/properties/basil/oneOf/2", "remove", "B", 1],
      ["channels/ginger/messages/hazel/headers/properties/iris/anyOf/1", "add", "B", 1],
      ["channels/ginger/messages/hazel/headers/properties/kelp/anyOf/2", "add", "B", 1],
      ["channels/ginger/messages/hazel/headers/properties/nutmeg/oneOf/1", "add", "B", 1],
      ["channels/ginger/messages/hazel/headers/properties/peach/oneOf/2", "add", "B", 1],
      ["channels/ginger/messages/hazel/headers/properties/sage/anyOf/1", "remove", "N", 1],
      ["channels/ginger/messages/hazel/headers/properties/walnut/anyOf/2", "remove", "N", 1],
      ["channels/ginger/messages/hazel/headers/properties/bramble/oneOf/1", "remove", "N", 1],
      ["channels/ginger/messages/hazel/headers/properties/elm/oneOf/2", "remove", "N", 1],
      ["channels/moss/messages/nettle/headers/properties/oak/anyOf/1", "add", "N", 1],
      ["channels/moss/messages/nettle/headers/properties/reed/anyOf/2", "add", "N", 1],
      ["channels/moss/messages/nettle/headers/properties/vine/oneOf/1", "add", "N", 1],
      ["channels/moss/messages/nettle/headers/properties/aspen/oneOf/2", "add", "N", 1],
      ["channels/moss/messages/nettle/headers/properties/comet/anyOf/1", "remove", "B", 1],
      ["channels/moss/messages/nettle/headers/properties/gecko/anyOf/2", "remove", "B", 1],
      ["channels/moss/messages/nettle/headers/properties/koala/oneOf/1", "remove", "B", 1],
      ["channels/moss/messages/nettle/headers/properties/newt/oneOf/2", "remove", "B", 1],
      ["channels/walrus/messages/yak/headers/properties/zebra/anyOf/1", "add", "B", 1],
      ["channels/walrus/messages/yak/headers/properties/beacon/anyOf/2", "add", "B", 1],
      ["channels/walrus/messages/yak/headers/properties/easel/oneOf/1", "add", "B", 1],
      ["channels/walrus/messages/yak/headers/properties/gong/oneOf/2", "add", "B", 1],
      ["channels/walrus/messages/yak/headers/properties/lantern/anyOf/1", "remove", "N", 1],
      ["channels/walrus/messages/yak/headers/properties/oar/anyOf/2", "remove", "N", 1],
      ["channels/walrus/messages/yak/headers/properties/sickle/oneOf/1", "remove", "N", 1],
      ["channels/walrus/messages/yak/headers/properties/vase/oneOf/2", "remove", "N", 1],
      ["channels/fort/messages/gate/headers/properties/hall/properties/keep", "add", "N", 1],
      ["channels/mill/messages/port/headers/properties/quay/properties/ridge", "add", "N", 1],
      ["channels/tower/messages/vault/headers/properties/wharf/properties/banner", "remove", "R", 1],
      ["channels/domino/messages/emblem/headers/properties/fresco/properties/gizmo", "remove", "R", 1],
      ["channels/icon/messages/jigsaw/payload/properties/lever", "add", "N", 1],
      ["channels/nozzle/messages/orbit/payload/properties/pixel", "add", "N", 1],
      ["channels/rivet/messages/socket/payload/anyOf/1", "add", "N", 1],
      ["channels/axle/messages/bolt/payload/anyOf/2", "add", "N", 1],
      ["channels/hub/messages/latch/payload/oneOf/1", "add", "N", 1],
      ["channels/tether/messages/wedge/payload/oneOf/2", "add", "N", 1],
      ["channels/desert/messages/estuary/payload/properties/glacier", "remove", "R", 1],
      ["channels/iceberg/messages/jungle/payload/properties/lowland", "remove", "R", 1],
      ["channels/orchard/messages/prairie/payload/anyOf/1", "remove", "B", 1],
      ["channels/upland/messages/valley/payload/anyOf/2", "remove", "B", 1],
      ["channels/dagger/messages/feather/payload/oneOf/1", "remove", "B", 1],
      ["channels/jar/messages/kite/payload/oneOf/2", "remove", "B", 1],
      ["channels/puzzle/messages/ribbon/headers/properties/saddle/properties/umbrella", "add", "N", 1],
      ["channels/yardstick/messages/acrobat/headers/properties/baker/properties/cooper", "add", "N", 1],
      ["channels/glazer/messages/hunter/headers/properties/joiner/properties/miller", "remove", "N", 1],
      ["channels/ranger/messages/sailor/headers/properties/tailor/properties/usher", "remove", "N", 1],
      ["channels/bishop/messages/knight/payload/properties/rook", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-244",
    title: "property `ember` in message payload of channel `birch` (+24 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-payload-schema.test.ts::AsyncAPI Operation Reply Receive Message Payload General JSON Schema Keywords add-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-payload-schema.test.ts::AsyncAPI Operation Reply Receive Message Payload General JSON Schema Keywords add-any-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-payload-schema.test.ts::AsyncAPI Operation Reply Receive Message Payload General JSON Schema Keywords add-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-payload-schema.test.ts::AsyncAPI Operation Reply Receive Message Payload General JSON Schema Keywords add-one-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-payload-schema.test.ts::AsyncAPI Operation Reply Receive Message Payload General JSON Schema Keywords add-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-payload-schema.test.ts::AsyncAPI Operation Reply Receive Message Payload General JSON Schema Keywords remove-all-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-payload-schema.test.ts::AsyncAPI Operation Reply Receive Message Payload General JSON Schema Keywords remove-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-payload-schema.test.ts::AsyncAPI Operation Reply Receive Message Payload General JSON Schema Keywords remove-any-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-payload-schema.test.ts::AsyncAPI Operation Reply Receive Message Payload General JSON Schema Keywords remove-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-payload-schema.test.ts::AsyncAPI Operation Reply Receive Message Payload General JSON Schema Keywords remove-one-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-receive-message-payload-schema.test.ts::AsyncAPI Operation Reply Receive Message Payload General JSON Schema Keywords remove-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-headers-schema.test.ts::AsyncAPI Operation Reply Send Message Headers General JSON Schema Keywords add-all-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-headers-schema.test.ts::AsyncAPI Operation Reply Send Message Headers General JSON Schema Keywords add-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-headers-schema.test.ts::AsyncAPI Operation Reply Send Message Headers General JSON Schema Keywords remove-all-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-headers-schema.test.ts::AsyncAPI Operation Reply Send Message Headers General JSON Schema Keywords remove-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-payload-schema.test.ts::AsyncAPI Operation Reply Send Message Payload General JSON Schema Keywords add-all-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-payload-schema.test.ts::AsyncAPI Operation Reply Send Message Payload General JSON Schema Keywords add-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-payload-schema.test.ts::AsyncAPI Operation Reply Send Message Payload General JSON Schema Keywords add-any-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-payload-schema.test.ts::AsyncAPI Operation Reply Send Message Payload General JSON Schema Keywords add-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-payload-schema.test.ts::AsyncAPI Operation Reply Send Message Payload General JSON Schema Keywords add-one-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-payload-schema.test.ts::AsyncAPI Operation Reply Send Message Payload General JSON Schema Keywords add-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-payload-schema.test.ts::AsyncAPI Operation Reply Send Message Payload General JSON Schema Keywords remove-all-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-payload-schema.test.ts::AsyncAPI Operation Reply Send Message Payload General JSON Schema Keywords remove-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-payload-schema.test.ts::AsyncAPI Operation Reply Send Message Payload General JSON Schema Keywords remove-any-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-payload-schema.test.ts::AsyncAPI Operation Reply Send Message Payload General JSON Schema Keywords remove-any-of-option",
    ],
    notes: ["RC-fork-asyncapi-direction-inverted", "RC-conv-allof-merged-path", "ISSUE-476"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: {
          amber: {},
          birch: { messages: { cedar: { payload: { allOf: [{}, {}] } } } },
          fable: {},
          garnet: { messages: { harbor: { payload: { type: "object", properties: { indigo: { type: "string" } } } } } },
          lagoon: {},
          maple: {
            messages: {
              nectar: {
                payload: {
                  anyOf: [{ properties: { onyx: { type: "string" } } }, { properties: { pepper: { type: "number" } } }],
                },
              },
            },
          },
          saffron: {},
          timber: { messages: { umber: { payload: { type: "object", properties: { velvet: { type: "string" } } } } } },
          zephyr: {},
          acorn: {
            messages: {
              basil: {
                payload: {
                  oneOf: [
                    { properties: { cobalt: { type: "string" } } },
                    { properties: { dahlia: { type: "number" } } },
                  ],
                },
              },
            },
          },
          ginger: {},
          hazel: {
            messages: {
              iris: {
                payload: {
                  allOf: [
                    { type: "object", properties: { juniper: { type: "string" } } },
                    { properties: { kelp: { type: "number" } } },
                  ],
                },
              },
            },
          },
          mango: {},
          nutmeg: {
            messages: { olive: { payload: { allOf: [{}, {}, { properties: { peach: { type: "number" } } }] } } },
          },
          radish: {},
          sage: {
            messages: {
              tulip: {
                payload: {
                  anyOf: [
                    { type: "object", properties: { vanilla: { type: "string" } } },
                    { type: "object", properties: { walnut: { type: "number" } } },
                  ],
                },
              },
            },
          },
          zinnia: {},
          alder: {
            messages: {
              bramble: {
                payload: {
                  anyOf: [
                    { properties: { clover: { type: "string" } } },
                    { properties: { dune: { type: "number" } } },
                    { type: "object", properties: { elm: { type: "boolean" } } },
                  ],
                },
              },
            },
          },
          grove: {},
          heath: {
            messages: {
              islet: {
                payload: {
                  oneOf: [
                    { type: "object", properties: { jade: { type: "string" } } },
                    { type: "object", properties: { knoll: { type: "number" } } },
                  ],
                },
              },
            },
          },
          moss: {},
          nettle: {
            messages: {
              oak: {
                payload: {
                  oneOf: [
                    { type: "object", properties: { socket: { type: "string" } } },
                    { type: "object", properties: { tablet: { type: "number" } } },
                    { type: "object", properties: { pine: { type: "boolean" } } },
                  ],
                },
              },
            },
          },
          sorrel: {},
          thistle: {
            messages: {
              vine: {
                headers: { properties: { wren: { type: "object", properties: { aspen: { type: "string" } } } } },
              },
            },
          },
          dingo: {},
          falcon: { messages: { gecko: { headers: { properties: { heron: { allOf: [{}, {}] } } } } } },
          koala: {},
          lemur: {
            messages: {
              marten: {
                headers: {
                  properties: {
                    newt: {
                      allOf: [
                        { type: "object", properties: { otter: { type: "string" } } },
                        { properties: { panda: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
            },
          },
          robin: {},
          stork: {
            messages: {
              tapir: {
                headers: { properties: { urchin: { allOf: [{}, {}, { properties: { viper: { type: "number" } } }] } } },
              },
            },
          },
          yak: {},
          zebra: { messages: { anvil: { payload: { type: "object", properties: { beacon: { type: "string" } } } } } },
          easel: {},
          flute: { messages: { gong: { payload: { allOf: [{}, {}] } } } },
          lantern: {},
          mallet: { messages: { needle: { payload: { type: "object", properties: { oar: { type: "string" } } } } } },
          rudder: {},
          sickle: {
            messages: {
              trowel: {
                payload: {
                  anyOf: [{ properties: { urn: { type: "string" } } }, { properties: { vase: { type: "number" } } }],
                },
              },
            },
          },
          anchor: {},
          bridge: { messages: { castle: { payload: { type: "object", properties: { dome: { type: "string" } } } } } },
          hall: {},
          inn: { messages: { keep: { payload: { oneOf: [{ properties: { lodge: { type: "string" } } }, {}] } } } },
          quay: {},
          ridge: {
            messages: {
              spire: {
                payload: {
                  allOf: [
                    { type: "object", properties: { tower: { type: "string" } } },
                    { properties: { vault: { type: "number" } } },
                  ],
                },
              },
            },
          },
          atlas: {},
          banner: {
            messages: { cipher: { payload: { allOf: [{}, {}, { properties: { domino: { type: "number" } } }] } } },
          },
          fresco: {},
          gizmo: {
            messages: {
              hinge: {
                payload: {
                  anyOf: [
                    { type: "object", properties: { icon: { type: "string" } } },
                    { type: "object", properties: { jigsaw: { type: "number" } } },
                  ],
                },
              },
            },
          },
          lever: {},
          magnet: {
            messages: {
              nozzle: {
                payload: {
                  anyOf: [
                    { properties: { orbit: { type: "string" } } },
                    { properties: { pixel: { type: "number" } } },
                    { type: "object", properties: { quill: { type: "boolean" } } },
                  ],
                },
              },
            },
          },
        },
        operations: {
          delta: {
            action: "receive",
            channel: { $ref: "#/channels/amber" },
            reply: { messages: [{ $ref: "#/channels/birch/messages/cedar" }] },
          },
          kestrel: {
            action: "receive",
            channel: { $ref: "#/channels/fable" },
            reply: { messages: [{ $ref: "#/channels/garnet/messages/harbor" }] },
          },
          raven: {
            action: "receive",
            channel: { $ref: "#/channels/lagoon" },
            reply: { messages: [{ $ref: "#/channels/maple/messages/nectar" }] },
          },
          yarrow: {
            action: "receive",
            channel: { $ref: "#/channels/saffron" },
            reply: { messages: [{ $ref: "#/channels/timber/messages/umber" }] },
          },
          fennel: {
            action: "receive",
            channel: { $ref: "#/channels/zephyr" },
            reply: { messages: [{ $ref: "#/channels/acorn/messages/basil" }] },
          },
          lilac: {
            action: "receive",
            channel: { $ref: "#/channels/ginger" },
            reply: { messages: [{ $ref: "#/channels/hazel/messages/iris" }] },
          },
          quince: {
            action: "receive",
            channel: { $ref: "#/channels/mango" },
            reply: { messages: [{ $ref: "#/channels/nutmeg/messages/olive" }] },
          },
          yucca: {
            action: "receive",
            channel: { $ref: "#/channels/radish" },
            reply: { messages: [{ $ref: "#/channels/sage/messages/tulip" }] },
          },
          fern: {
            action: "receive",
            channel: { $ref: "#/channels/zinnia" },
            reply: { messages: [{ $ref: "#/channels/alder/messages/bramble" }] },
          },
          larch: {
            action: "receive",
            channel: { $ref: "#/channels/grove" },
            reply: { messages: [{ $ref: "#/channels/heath/messages/islet" }] },
          },
          reed: {
            action: "receive",
            channel: { $ref: "#/channels/moss" },
            reply: { messages: [{ $ref: "#/channels/nettle/messages/oak" }] },
          },
          comet: {
            action: "send",
            channel: { $ref: "#/channels/sorrel" },
            reply: { messages: [{ $ref: "#/channels/thistle/messages/vine" }] },
          },
          jackal: {
            action: "send",
            channel: { $ref: "#/channels/dingo" },
            reply: { messages: [{ $ref: "#/channels/falcon/messages/gecko" }] },
          },
          quail: {
            action: "send",
            channel: { $ref: "#/channels/koala" },
            reply: { messages: [{ $ref: "#/channels/lemur/messages/marten" }] },
          },
          walrus: {
            action: "send",
            channel: { $ref: "#/channels/robin" },
            reply: { messages: [{ $ref: "#/channels/stork/messages/tapir" }] },
          },
          drum: {
            action: "send",
            channel: { $ref: "#/channels/yak" },
            reply: { messages: [{ $ref: "#/channels/zebra/messages/anvil" }] },
          },
          kettle: {
            action: "send",
            channel: { $ref: "#/channels/easel" },
            reply: { messages: [{ $ref: "#/channels/flute/messages/gong" }] },
          },
          quiver: {
            action: "send",
            channel: { $ref: "#/channels/lantern" },
            reply: { messages: [{ $ref: "#/channels/mallet/messages/needle" }] },
          },
          yoke: {
            action: "send",
            channel: { $ref: "#/channels/rudder" },
            reply: { messages: [{ $ref: "#/channels/sickle/messages/trowel" }] },
          },
          gate: {
            action: "send",
            channel: { $ref: "#/channels/anchor" },
            reply: { messages: [{ $ref: "#/channels/bridge/messages/castle" }] },
          },
          port: {
            action: "send",
            channel: { $ref: "#/channels/hall" },
            reply: { messages: [{ $ref: "#/channels/inn/messages/keep" }] },
          },
          wharf: {
            action: "send",
            channel: { $ref: "#/channels/quay" },
            reply: { messages: [{ $ref: "#/channels/ridge/messages/spire" }] },
          },
          emblem: {
            action: "send",
            channel: { $ref: "#/channels/atlas" },
            reply: { messages: [{ $ref: "#/channels/banner/messages/cipher" }] },
          },
          kiosk: {
            action: "send",
            channel: { $ref: "#/channels/fresco" },
            reply: { messages: [{ $ref: "#/channels/gizmo/messages/hinge" }] },
          },
          rivet: {
            action: "send",
            channel: { $ref: "#/channels/lever" },
            reply: { messages: [{ $ref: "#/channels/magnet/messages/nozzle" }] },
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: {
          amber: {},
          birch: {
            messages: { cedar: { payload: { allOf: [{}, {}, { properties: { ember: { type: "number" } } }] } } },
          },
          fable: {},
          garnet: {
            messages: {
              harbor: {
                payload: {
                  anyOf: [
                    { type: "object", properties: { indigo: { type: "string" } } },
                    { type: "object", properties: { jasper: { type: "number" } } },
                  ],
                },
              },
            },
          },
          lagoon: {},
          maple: {
            messages: {
              nectar: {
                payload: {
                  anyOf: [
                    { properties: { onyx: { type: "string" } } },
                    { properties: { pepper: { type: "number" } } },
                    { type: "object", properties: { quartz: { type: "boolean" } } },
                  ],
                },
              },
            },
          },
          saffron: {},
          timber: {
            messages: {
              umber: {
                payload: {
                  oneOf: [
                    { type: "object", properties: { velvet: { type: "string" } } },
                    { type: "object", properties: { willow: { type: "number" } } },
                  ],
                },
              },
            },
          },
          zephyr: {},
          acorn: {
            messages: {
              basil: {
                payload: {
                  oneOf: [
                    { properties: { cobalt: { type: "string" } } },
                    { properties: { dahlia: { type: "number" } } },
                    { type: "object", properties: { egret: { type: "boolean" } } },
                  ],
                },
              },
            },
          },
          ginger: {},
          hazel: { messages: { iris: { payload: { type: "object", properties: { juniper: { type: "string" } } } } } },
          mango: {},
          nutmeg: { messages: { olive: { payload: { allOf: [{}, {}] } } } },
          radish: {},
          sage: { messages: { tulip: { payload: { type: "object", properties: { vanilla: { type: "string" } } } } } },
          zinnia: {},
          alder: {
            messages: {
              bramble: {
                payload: {
                  anyOf: [{ properties: { clover: { type: "string" } } }, { properties: { dune: { type: "number" } } }],
                },
              },
            },
          },
          grove: {},
          heath: { messages: { islet: { payload: { type: "object", properties: { jade: { type: "string" } } } } } },
          moss: {},
          nettle: {
            messages: {
              oak: {
                payload: {
                  oneOf: [
                    { type: "object", properties: { socket: { type: "string" } } },
                    { type: "object", properties: { tablet: { type: "number" } } },
                  ],
                },
              },
            },
          },
          sorrel: {},
          thistle: {
            messages: {
              vine: {
                headers: {
                  properties: {
                    wren: {
                      allOf: [
                        { type: "object", properties: { aspen: { type: "string" } } },
                        { properties: { badger: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
            },
          },
          dingo: {},
          falcon: {
            messages: {
              gecko: {
                headers: { properties: { heron: { allOf: [{}, {}, { properties: { ibis: { type: "number" } } }] } } },
              },
            },
          },
          koala: {},
          lemur: {
            messages: {
              marten: {
                headers: { properties: { newt: { type: "object", properties: { otter: { type: "string" } } } } },
              },
            },
          },
          robin: {},
          stork: { messages: { tapir: { headers: { properties: { urchin: { allOf: [{}, {}] } } } } } },
          yak: {},
          zebra: {
            messages: {
              anvil: {
                payload: {
                  allOf: [
                    { type: "object", properties: { beacon: { type: "string" } } },
                    { properties: { candle: { type: "number" } } },
                  ],
                },
              },
            },
          },
          easel: {},
          flute: { messages: { gong: { payload: { allOf: [{}, {}, { properties: { harp: { type: "number" } } }] } } } },
          lantern: {},
          mallet: {
            messages: {
              needle: {
                payload: {
                  anyOf: [
                    { type: "object", properties: { oar: { type: "string" } } },
                    { type: "object", properties: { paddle: { type: "number" } } },
                  ],
                },
              },
            },
          },
          rudder: {},
          sickle: {
            messages: {
              trowel: {
                payload: {
                  anyOf: [
                    { properties: { urn: { type: "string" } } },
                    { properties: { vase: { type: "number" } } },
                    { type: "object", properties: { wagon: { type: "boolean" } } },
                  ],
                },
              },
            },
          },
          anchor: {},
          bridge: {
            messages: {
              castle: {
                payload: {
                  oneOf: [
                    { type: "object", properties: { dome: { type: "string" } } },
                    { type: "object", properties: { fort: { type: "number" } } },
                  ],
                },
              },
            },
          },
          hall: {},
          inn: {
            messages: {
              keep: {
                payload: {
                  oneOf: [
                    { properties: { lodge: { type: "string" } } },
                    {},
                    { type: "object", properties: { mill: { type: "boolean" } } },
                  ],
                },
              },
            },
          },
          quay: {},
          ridge: { messages: { spire: { payload: { type: "object", properties: { tower: { type: "string" } } } } } },
          atlas: {},
          banner: { messages: { cipher: { payload: { allOf: [{}, {}] } } } },
          fresco: {},
          gizmo: { messages: { hinge: { payload: { type: "object", properties: { icon: { type: "string" } } } } } },
          lever: {},
          magnet: {
            messages: {
              nozzle: {
                payload: {
                  anyOf: [{ properties: { orbit: { type: "string" } } }, { properties: { pixel: { type: "number" } } }],
                },
              },
            },
          },
        },
        operations: {
          delta: {
            action: "receive",
            channel: { $ref: "#/channels/amber" },
            reply: { messages: [{ $ref: "#/channels/birch/messages/cedar" }] },
          },
          kestrel: {
            action: "receive",
            channel: { $ref: "#/channels/fable" },
            reply: { messages: [{ $ref: "#/channels/garnet/messages/harbor" }] },
          },
          raven: {
            action: "receive",
            channel: { $ref: "#/channels/lagoon" },
            reply: { messages: [{ $ref: "#/channels/maple/messages/nectar" }] },
          },
          yarrow: {
            action: "receive",
            channel: { $ref: "#/channels/saffron" },
            reply: { messages: [{ $ref: "#/channels/timber/messages/umber" }] },
          },
          fennel: {
            action: "receive",
            channel: { $ref: "#/channels/zephyr" },
            reply: { messages: [{ $ref: "#/channels/acorn/messages/basil" }] },
          },
          lilac: {
            action: "receive",
            channel: { $ref: "#/channels/ginger" },
            reply: { messages: [{ $ref: "#/channels/hazel/messages/iris" }] },
          },
          quince: {
            action: "receive",
            channel: { $ref: "#/channels/mango" },
            reply: { messages: [{ $ref: "#/channels/nutmeg/messages/olive" }] },
          },
          yucca: {
            action: "receive",
            channel: { $ref: "#/channels/radish" },
            reply: { messages: [{ $ref: "#/channels/sage/messages/tulip" }] },
          },
          fern: {
            action: "receive",
            channel: { $ref: "#/channels/zinnia" },
            reply: { messages: [{ $ref: "#/channels/alder/messages/bramble" }] },
          },
          larch: {
            action: "receive",
            channel: { $ref: "#/channels/grove" },
            reply: { messages: [{ $ref: "#/channels/heath/messages/islet" }] },
          },
          reed: {
            action: "receive",
            channel: { $ref: "#/channels/moss" },
            reply: { messages: [{ $ref: "#/channels/nettle/messages/oak" }] },
          },
          comet: {
            action: "send",
            channel: { $ref: "#/channels/sorrel" },
            reply: { messages: [{ $ref: "#/channels/thistle/messages/vine" }] },
          },
          jackal: {
            action: "send",
            channel: { $ref: "#/channels/dingo" },
            reply: { messages: [{ $ref: "#/channels/falcon/messages/gecko" }] },
          },
          quail: {
            action: "send",
            channel: { $ref: "#/channels/koala" },
            reply: { messages: [{ $ref: "#/channels/lemur/messages/marten" }] },
          },
          walrus: {
            action: "send",
            channel: { $ref: "#/channels/robin" },
            reply: { messages: [{ $ref: "#/channels/stork/messages/tapir" }] },
          },
          drum: {
            action: "send",
            channel: { $ref: "#/channels/yak" },
            reply: { messages: [{ $ref: "#/channels/zebra/messages/anvil" }] },
          },
          kettle: {
            action: "send",
            channel: { $ref: "#/channels/easel" },
            reply: { messages: [{ $ref: "#/channels/flute/messages/gong" }] },
          },
          quiver: {
            action: "send",
            channel: { $ref: "#/channels/lantern" },
            reply: { messages: [{ $ref: "#/channels/mallet/messages/needle" }] },
          },
          yoke: {
            action: "send",
            channel: { $ref: "#/channels/rudder" },
            reply: { messages: [{ $ref: "#/channels/sickle/messages/trowel" }] },
          },
          gate: {
            action: "send",
            channel: { $ref: "#/channels/anchor" },
            reply: { messages: [{ $ref: "#/channels/bridge/messages/castle" }] },
          },
          port: {
            action: "send",
            channel: { $ref: "#/channels/hall" },
            reply: { messages: [{ $ref: "#/channels/inn/messages/keep" }] },
          },
          wharf: {
            action: "send",
            channel: { $ref: "#/channels/quay" },
            reply: { messages: [{ $ref: "#/channels/ridge/messages/spire" }] },
          },
          emblem: {
            action: "send",
            channel: { $ref: "#/channels/atlas" },
            reply: { messages: [{ $ref: "#/channels/banner/messages/cipher" }] },
          },
          kiosk: {
            action: "send",
            channel: { $ref: "#/channels/fresco" },
            reply: { messages: [{ $ref: "#/channels/gizmo/messages/hinge" }] },
          },
          rivet: {
            action: "send",
            channel: { $ref: "#/channels/lever" },
            reply: { messages: [{ $ref: "#/channels/magnet/messages/nozzle" }] },
          },
        },
      },
    ],
    expect: [
      ["channels/birch/messages/cedar/payload/properties/ember", "add", "N", 1],
      ["channels/garnet/messages/harbor/payload/anyOf/1", "add", "B", 1],
      ["channels/maple/messages/nectar/payload/anyOf/2", "add", "B", 1],
      ["channels/timber/messages/umber/payload/oneOf/1", "add", "B", 1],
      ["channels/acorn/messages/basil/payload/oneOf/2", "add", "B", 1],
      ["channels/hazel/messages/iris/payload/properties/kelp", "remove", "N", 1],
      ["channels/nutmeg/messages/olive/payload/properties/peach", "remove", "N", 1],
      ["channels/sage/messages/tulip/payload/anyOf/1", "remove", "N", 1],
      ["channels/alder/messages/bramble/payload/anyOf/2", "remove", "N", 1],
      ["channels/heath/messages/islet/payload/oneOf/1", "remove", "N", 1],
      ["channels/nettle/messages/oak/payload/oneOf/2", "remove", "N", 1],
      ["channels/thistle/messages/vine/headers/properties/wren/properties/badger", "add", "N", 1],
      ["channels/falcon/messages/gecko/headers/properties/heron/properties/ibis", "add", "N", 1],
      ["channels/lemur/messages/marten/headers/properties/newt/properties/panda", "remove", "R", 1],
      ["channels/stork/messages/tapir/headers/properties/urchin/properties/viper", "remove", "R", 1],
      ["channels/zebra/messages/anvil/payload/properties/candle", "add", "N", 1],
      ["channels/flute/messages/gong/payload/properties/harp", "add", "N", 1],
      ["channels/mallet/messages/needle/payload/anyOf/1", "add", "N", 1],
      ["channels/sickle/messages/trowel/payload/anyOf/2", "add", "N", 1],
      ["channels/bridge/messages/castle/payload/oneOf/1", "add", "N", 1],
      ["channels/inn/messages/keep/payload/oneOf/2", "add", "N", 1],
      ["channels/ridge/messages/spire/payload/properties/vault", "remove", "R", 1],
      ["channels/banner/messages/cipher/payload/properties/domino", "remove", "R", 1],
      ["channels/gizmo/messages/hinge/payload/anyOf/1", "remove", "B", 1],
      ["channels/magnet/messages/nozzle/payload/anyOf/2", "remove", "B", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-245",
    title: "oneOf schema in message payload of channel `birch` (+17 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-payload-schema.test.ts::AsyncAPI Operation Reply Send Message Payload General JSON Schema Keywords remove-one-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-reply-send-message-payload-schema.test.ts::AsyncAPI Operation Reply Send Message Payload General JSON Schema Keywords remove-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-headers-schema.test.ts::AsyncAPI Operation Send Message Headers General JSON Schema Keywords add-all-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-headers-schema.test.ts::AsyncAPI Operation Send Message Headers General JSON Schema Keywords add-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-headers-schema.test.ts::AsyncAPI Operation Send Message Headers General JSON Schema Keywords remove-all-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-headers-schema.test.ts::AsyncAPI Operation Send Message Headers General JSON Schema Keywords remove-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-payload-schema.test.ts::AsyncAPI Operation Send Message Payload General JSON Schema Keywords add-all-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-payload-schema.test.ts::AsyncAPI Operation Send Message Payload General JSON Schema Keywords add-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-payload-schema.test.ts::AsyncAPI Operation Send Message Payload General JSON Schema Keywords add-any-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-payload-schema.test.ts::AsyncAPI Operation Send Message Payload General JSON Schema Keywords add-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-payload-schema.test.ts::AsyncAPI Operation Send Message Payload General JSON Schema Keywords add-one-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-payload-schema.test.ts::AsyncAPI Operation Send Message Payload General JSON Schema Keywords add-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-payload-schema.test.ts::AsyncAPI Operation Send Message Payload General JSON Schema Keywords remove-all-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-payload-schema.test.ts::AsyncAPI Operation Send Message Payload General JSON Schema Keywords remove-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-payload-schema.test.ts::AsyncAPI Operation Send Message Payload General JSON Schema Keywords remove-any-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-payload-schema.test.ts::AsyncAPI Operation Send Message Payload General JSON Schema Keywords remove-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-payload-schema.test.ts::AsyncAPI Operation Send Message Payload General JSON Schema Keywords remove-one-of",
      "cmx:compat-suites:test/compatibility-suites/asyncapi/operation-send-message-payload-schema.test.ts::AsyncAPI Operation Send Message Payload General JSON Schema Keywords remove-one-of-option",
    ],
    notes: ["RC-fork-asyncapi-direction-inverted", "RC-conv-allof-merged-path", "ISSUE-476"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: {
          amber: {},
          birch: {
            messages: {
              cedar: {
                payload: {
                  oneOf: [
                    { type: "object", properties: { delta: { type: "string" } } },
                    { type: "object", properties: { ember: { type: "number" } } },
                  ],
                },
              },
            },
          },
          garnet: {},
          harbor: {
            messages: {
              indigo: {
                payload: {
                  oneOf: [
                    { properties: { jasper: { type: "string" } } },
                    { properties: { kestrel: { type: "number" } } },
                    { type: "object", properties: { lagoon: { type: "boolean" } } },
                  ],
                },
              },
            },
          },
          nectar: {
            messages: {
              onyx: {
                headers: { properties: { pepper: { type: "object", properties: { quartz: { type: "string" } } } } },
              },
            },
          },
          timber: { messages: { umber: { headers: { properties: { velvet: { allOf: [{}, {}] } } } } } },
          zephyr: {
            messages: {
              acorn: {
                headers: {
                  properties: {
                    basil: {
                      allOf: [
                        { type: "object", properties: { cobalt: { type: "string" } } },
                        { properties: { dahlia: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
            },
          },
          fennel: {
            messages: {
              ginger: {
                headers: { properties: { hazel: { allOf: [{}, {}, { properties: { iris: { type: "number" } } }] } } },
              },
            },
          },
          kelp: { messages: { lilac: { payload: { type: "object", properties: { mango: { type: "string" } } } } } },
          peach: { messages: { quince: { payload: { allOf: [{}, {}] } } } },
          tulip: { messages: { vanilla: { payload: { type: "object", properties: { walnut: { type: "string" } } } } } },
          alder: {
            messages: {
              bramble: {
                payload: {
                  anyOf: [{ properties: { clover: { type: "string" } } }, { properties: { dune: { type: "number" } } }],
                },
              },
            },
          },
          grove: { messages: { heath: { payload: { type: "object", properties: { islet: { type: "string" } } } } } },
          larch: {
            messages: {
              moss: {
                payload: {
                  oneOf: [{ properties: { nettle: { type: "string" } } }, { properties: { oak: { type: "number" } } }],
                },
              },
            },
          },
          sorrel: {
            messages: {
              thistle: {
                payload: {
                  allOf: [
                    { type: "object", properties: { vine: { type: "string" } } },
                    { properties: { wren: { type: "number" } } },
                  ],
                },
              },
            },
          },
          badger: {
            messages: { comet: { payload: { allOf: [{}, {}, { properties: { dingo: { type: "number" } } }] } } },
          },
          gecko: {
            messages: {
              heron: {
                payload: {
                  anyOf: [
                    { type: "object", properties: { ibis: { type: "string" } } },
                    { type: "object", properties: { jackal: { type: "number" } } },
                  ],
                },
              },
            },
          },
          lemur: {
            messages: {
              marten: {
                payload: {
                  anyOf: [
                    { properties: { newt: { type: "string" } } },
                    { properties: { otter: { type: "number" } } },
                    { type: "object", properties: { panda: { type: "boolean" } } },
                  ],
                },
              },
            },
          },
          robin: {
            messages: {
              stork: {
                payload: {
                  oneOf: [
                    { type: "object", properties: { tapir: { type: "string" } } },
                    { type: "object", properties: { urchin: { type: "number" } } },
                  ],
                },
              },
            },
          },
          walrus: {
            messages: {
              yak: {
                payload: {
                  oneOf: [
                    { type: "object", properties: { beacon: { type: "string" } } },
                    { type: "object", properties: { candle: { type: "number" } } },
                    { type: "object", properties: { zebra: { type: "boolean" } } },
                  ],
                },
              },
            },
          },
        },
        operations: {
          fable: {
            action: "send",
            channel: { $ref: "#/channels/amber" },
            reply: { messages: [{ $ref: "#/channels/birch/messages/cedar" }] },
          },
          maple: {
            action: "send",
            channel: { $ref: "#/channels/garnet" },
            reply: { messages: [{ $ref: "#/channels/harbor/messages/indigo" }] },
          },
          saffron: { action: "send", channel: { $ref: "#/channels/nectar" } },
          yarrow: { action: "send", channel: { $ref: "#/channels/timber" } },
          egret: { action: "send", channel: { $ref: "#/channels/zephyr" } },
          juniper: { action: "send", channel: { $ref: "#/channels/fennel" } },
          olive: { action: "send", channel: { $ref: "#/channels/kelp" } },
          sage: { action: "send", channel: { $ref: "#/channels/peach" } },
          zinnia: { action: "send", channel: { $ref: "#/channels/tulip" } },
          fern: { action: "send", channel: { $ref: "#/channels/alder" } },
          knoll: { action: "send", channel: { $ref: "#/channels/grove" } },
          reed: { action: "send", channel: { $ref: "#/channels/larch" } },
          aspen: { action: "send", channel: { $ref: "#/channels/sorrel" } },
          falcon: { action: "send", channel: { $ref: "#/channels/badger" } },
          koala: { action: "send", channel: { $ref: "#/channels/gecko" } },
          quail: { action: "send", channel: { $ref: "#/channels/lemur" } },
          viper: { action: "send", channel: { $ref: "#/channels/robin" } },
          anvil: { action: "send", channel: { $ref: "#/channels/walrus" } },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: {
          amber: {},
          birch: { messages: { cedar: { payload: { type: "object", properties: { delta: { type: "string" } } } } } },
          garnet: {},
          harbor: {
            messages: {
              indigo: {
                payload: {
                  oneOf: [
                    { properties: { jasper: { type: "string" } } },
                    { properties: { kestrel: { type: "number" } } },
                  ],
                },
              },
            },
          },
          nectar: {
            messages: {
              onyx: {
                headers: {
                  properties: {
                    pepper: {
                      allOf: [
                        { type: "object", properties: { quartz: { type: "string" } } },
                        { properties: { raven: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
            },
          },
          timber: {
            messages: {
              umber: {
                headers: {
                  properties: { velvet: { allOf: [{}, {}, { properties: { willow: { type: "number" } } }] } },
                },
              },
            },
          },
          zephyr: {
            messages: {
              acorn: {
                headers: { properties: { basil: { type: "object", properties: { cobalt: { type: "string" } } } } },
              },
            },
          },
          fennel: { messages: { ginger: { headers: { properties: { hazel: { allOf: [{}, {}] } } } } } },
          kelp: {
            messages: {
              lilac: {
                payload: {
                  allOf: [
                    { type: "object", properties: { mango: { type: "string" } } },
                    { properties: { nutmeg: { type: "number" } } },
                  ],
                },
              },
            },
          },
          peach: {
            messages: { quince: { payload: { allOf: [{}, {}, { properties: { radish: { type: "number" } } }] } } },
          },
          tulip: {
            messages: {
              vanilla: {
                payload: {
                  anyOf: [
                    { type: "object", properties: { walnut: { type: "string" } } },
                    { type: "object", properties: { yucca: { type: "number" } } },
                  ],
                },
              },
            },
          },
          alder: {
            messages: {
              bramble: {
                payload: {
                  anyOf: [
                    { properties: { clover: { type: "string" } } },
                    { properties: { dune: { type: "number" } } },
                    { type: "object", properties: { elm: { type: "boolean" } } },
                  ],
                },
              },
            },
          },
          grove: {
            messages: {
              heath: {
                payload: {
                  oneOf: [
                    { type: "object", properties: { islet: { type: "string" } } },
                    { type: "object", properties: { jade: { type: "number" } } },
                  ],
                },
              },
            },
          },
          larch: {
            messages: {
              moss: {
                payload: {
                  oneOf: [
                    { properties: { nettle: { type: "string" } } },
                    { properties: { oak: { type: "number" } } },
                    { type: "object", properties: { pine: { type: "boolean" } } },
                  ],
                },
              },
            },
          },
          sorrel: { messages: { thistle: { payload: { type: "object", properties: { vine: { type: "string" } } } } } },
          badger: { messages: { comet: { payload: { allOf: [{}, {}] } } } },
          gecko: { messages: { heron: { payload: { type: "object", properties: { ibis: { type: "string" } } } } } },
          lemur: {
            messages: {
              marten: {
                payload: {
                  anyOf: [{ properties: { newt: { type: "string" } } }, { properties: { otter: { type: "number" } } }],
                },
              },
            },
          },
          robin: { messages: { stork: { payload: { type: "object", properties: { tapir: { type: "string" } } } } } },
          walrus: {
            messages: {
              yak: {
                payload: {
                  oneOf: [
                    { type: "object", properties: { beacon: { type: "string" } } },
                    { type: "object", properties: { candle: { type: "number" } } },
                  ],
                },
              },
            },
          },
        },
        operations: {
          fable: {
            action: "send",
            channel: { $ref: "#/channels/amber" },
            reply: { messages: [{ $ref: "#/channels/birch/messages/cedar" }] },
          },
          maple: {
            action: "send",
            channel: { $ref: "#/channels/garnet" },
            reply: { messages: [{ $ref: "#/channels/harbor/messages/indigo" }] },
          },
          saffron: { action: "send", channel: { $ref: "#/channels/nectar" } },
          yarrow: { action: "send", channel: { $ref: "#/channels/timber" } },
          egret: { action: "send", channel: { $ref: "#/channels/zephyr" } },
          juniper: { action: "send", channel: { $ref: "#/channels/fennel" } },
          olive: { action: "send", channel: { $ref: "#/channels/kelp" } },
          sage: { action: "send", channel: { $ref: "#/channels/peach" } },
          zinnia: { action: "send", channel: { $ref: "#/channels/tulip" } },
          fern: { action: "send", channel: { $ref: "#/channels/alder" } },
          knoll: { action: "send", channel: { $ref: "#/channels/grove" } },
          reed: { action: "send", channel: { $ref: "#/channels/larch" } },
          aspen: { action: "send", channel: { $ref: "#/channels/sorrel" } },
          falcon: { action: "send", channel: { $ref: "#/channels/badger" } },
          koala: { action: "send", channel: { $ref: "#/channels/gecko" } },
          quail: { action: "send", channel: { $ref: "#/channels/lemur" } },
          viper: { action: "send", channel: { $ref: "#/channels/robin" } },
          anvil: { action: "send", channel: { $ref: "#/channels/walrus" } },
        },
      },
    ],
    expect: [
      ["channels/birch/messages/cedar/payload/oneOf/1", "remove", "B", 1],
      ["channels/harbor/messages/indigo/payload/oneOf/2", "remove", "B", 1],
      ["channels/nectar/messages/onyx/headers/properties/pepper/properties/raven", "add", "N", 1],
      ["channels/timber/messages/umber/headers/properties/velvet/properties/willow", "add", "N", 1],
      ["channels/zephyr/messages/acorn/headers/properties/basil/properties/dahlia", "remove", "N", 1],
      ["channels/fennel/messages/ginger/headers/properties/hazel/properties/iris", "remove", "N", 1],
      ["channels/kelp/messages/lilac/payload/properties/nutmeg", "add", "N", 1],
      ["channels/peach/messages/quince/payload/properties/radish", "add", "N", 1],
      ["channels/tulip/messages/vanilla/payload/anyOf/1", "add", "B", 1],
      ["channels/alder/messages/bramble/payload/anyOf/2", "add", "B", 1],
      ["channels/grove/messages/heath/payload/oneOf/1", "add", "B", 1],
      ["channels/larch/messages/moss/payload/oneOf/2", "add", "B", 1],
      ["channels/sorrel/messages/thistle/payload/properties/wren", "remove", "N", 1],
      ["channels/badger/messages/comet/payload/properties/dingo", "remove", "N", 1],
      ["channels/gecko/messages/heron/payload/anyOf/1", "remove", "N", 1],
      ["channels/lemur/messages/marten/payload/anyOf/2", "remove", "N", 1],
      ["channels/robin/messages/stork/payload/oneOf/1", "remove", "N", 1],
      ["channels/walrus/messages/yak/payload/oneOf/2", "remove", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-246",
    title: "property `delta` in query parameter `birch` (+24 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-schema.test.ts::Parameters Schema General JSON Schema Keywords add-all-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-schema.test.ts::Parameters Schema General JSON Schema Keywords add-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-schema.test.ts::Parameters Schema General JSON Schema Keywords add-any-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-schema.test.ts::Parameters Schema General JSON Schema Keywords add-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-schema.test.ts::Parameters Schema General JSON Schema Keywords add-one-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-schema.test.ts::Parameters Schema General JSON Schema Keywords add-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-schema.test.ts::Parameters Schema General JSON Schema Keywords remove-all-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-schema.test.ts::Parameters Schema General JSON Schema Keywords remove-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-schema.test.ts::Parameters Schema General JSON Schema Keywords remove-any-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-schema.test.ts::Parameters Schema General JSON Schema Keywords remove-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-schema.test.ts::Parameters Schema General JSON Schema Keywords remove-one-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-schema.test.ts::Parameters Schema General JSON Schema Keywords remove-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-schema.test.ts::Request Body Schema General JSON Schema Keywords add-all-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-schema.test.ts::Request Body Schema General JSON Schema Keywords add-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-schema.test.ts::Request Body Schema General JSON Schema Keywords add-any-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-schema.test.ts::Request Body Schema General JSON Schema Keywords add-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-schema.test.ts::Request Body Schema General JSON Schema Keywords add-one-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-schema.test.ts::Request Body Schema General JSON Schema Keywords add-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-schema.test.ts::Request Body Schema General JSON Schema Keywords remove-all-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-schema.test.ts::Request Body Schema General JSON Schema Keywords remove-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-schema.test.ts::Request Body Schema General JSON Schema Keywords remove-any-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-schema.test.ts::Request Body Schema General JSON Schema Keywords remove-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-schema.test.ts::Request Body Schema General JSON Schema Keywords remove-one-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-schema.test.ts::Request Body Schema General JSON Schema Keywords remove-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-schema.test.ts::Response Body Schema General JSON Schema Keywords add-all-of",
    ],
    notes: ["RC-conv-oneof-exclusivity-not-modelled", "RC-conv-allof-merged-path"],
    docs: [
      {
        openapi: "3.0.4",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                { name: "birch", in: "query", schema: { type: "object", properties: { cedar: { type: "string" } } } },
              ],
              responses: {},
            },
          },
          "/ember": {
            post: { parameters: [{ name: "fable", in: "query", schema: { allOf: [{}, {}] } }], responses: {} },
          },
          "/harbor": {
            post: {
              parameters: [
                { name: "indigo", in: "query", schema: { type: "object", properties: { jasper: { type: "string" } } } },
              ],
              responses: {},
            },
          },
          "/lagoon": {
            post: {
              parameters: [
                {
                  name: "maple",
                  in: "query",
                  schema: {
                    anyOf: [
                      { properties: { nectar: { type: "string" } } },
                      { properties: { onyx: { type: "number" } } },
                    ],
                  },
                },
              ],
              responses: {},
            },
          },
          "/quartz": {
            post: {
              parameters: [
                { name: "raven", in: "query", schema: { type: "object", properties: { saffron: { type: "string" } } } },
              ],
              responses: {},
            },
          },
          "/umber": {
            post: {
              parameters: [
                {
                  name: "velvet",
                  in: "query",
                  schema: { oneOf: [{ properties: { willow: { type: "string" } } }, {}] },
                },
              ],
              responses: {},
            },
          },
          "/zephyr": {
            post: {
              parameters: [
                {
                  name: "acorn",
                  in: "query",
                  schema: {
                    allOf: [
                      { type: "object", properties: { basil: { type: "string" } } },
                      { properties: { cobalt: { type: "number" } } },
                    ],
                  },
                },
              ],
              responses: {},
            },
          },
          "/dahlia": {
            post: {
              parameters: [
                {
                  name: "egret",
                  in: "query",
                  schema: { allOf: [{}, {}, { properties: { fennel: { type: "number" } } }] },
                },
              ],
              responses: {},
            },
          },
          "/ginger": {
            post: {
              parameters: [
                {
                  name: "hazel",
                  in: "query",
                  schema: {
                    anyOf: [
                      { type: "object", properties: { iris: { type: "string" } } },
                      { type: "object", properties: { juniper: { type: "number" } } },
                    ],
                  },
                },
              ],
              responses: {},
            },
          },
          "/kelp": {
            post: {
              parameters: [
                {
                  name: "lilac",
                  in: "query",
                  schema: {
                    anyOf: [
                      { properties: { mango: { type: "string" } } },
                      { properties: { nutmeg: { type: "number" } } },
                      { type: "object", properties: { olive: { type: "boolean" } } },
                    ],
                  },
                },
              ],
              responses: {},
            },
          },
          "/peach": {
            post: {
              parameters: [
                {
                  name: "quince",
                  in: "query",
                  schema: {
                    oneOf: [
                      { type: "object", properties: { radish: { type: "string" } } },
                      { type: "object", properties: { sage: { type: "number" } } },
                    ],
                  },
                },
              ],
              responses: {},
            },
          },
          "/tulip": {
            post: {
              parameters: [
                {
                  name: "vanilla",
                  in: "query",
                  schema: {
                    oneOf: [
                      { properties: { walnut: { type: "string" } } },
                      { properties: { yucca: { type: "number" } } },
                      { type: "object", properties: { zinnia: { type: "boolean" } } },
                    ],
                  },
                },
              ],
              responses: {},
            },
          },
          "/alder": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { type: "object", properties: { bramble: { type: "string" } } } },
                },
              },
              responses: {},
            },
          },
          "/dune": {
            post: { requestBody: { content: { "application/json": { schema: { allOf: [{}, {}] } } } }, responses: {} },
          },
          "/fern": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { type: "object", properties: { grove: { type: "string" } } } },
                },
              },
              responses: {},
            },
          },
          "/islet": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      anyOf: [
                        { properties: { jade: { type: "string" } } },
                        { properties: { knoll: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/moss": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { type: "object", properties: { nettle: { type: "string" } } } },
                },
              },
              responses: {},
            },
          },
          "/pine": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { oneOf: [{ properties: { reed: { type: "string" } } }, {}] } },
                },
              },
              responses: {},
            },
          },
          "/thistle": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      allOf: [
                        { type: "object", properties: { vine: { type: "string" } } },
                        { properties: { wren: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/aspen": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { allOf: [{}, {}, { properties: { badger: { type: "number" } } }] } },
                },
              },
              responses: {},
            },
          },
          "/comet": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      anyOf: [
                        { type: "object", properties: { dingo: { type: "string" } } },
                        { type: "object", properties: { falcon: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/gecko": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      anyOf: [
                        { properties: { heron: { type: "string" } } },
                        { properties: { ibis: { type: "number" } } },
                        { type: "object", properties: { jackal: { type: "boolean" } } },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/koala": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [
                        { type: "object", properties: { lemur: { type: "string" } } },
                        { type: "object", properties: { marten: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/newt": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [
                        { properties: { otter: { type: "string" } } },
                        { properties: { panda: { type: "number" } } },
                        { type: "object", properties: { quail: { type: "boolean" } } },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/robin": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { type: "object", properties: { stork: { type: "string" } } } },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.4",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                {
                  name: "birch",
                  in: "query",
                  schema: {
                    allOf: [
                      { type: "object", properties: { cedar: { type: "string" } } },
                      { properties: { delta: { type: "number" } } },
                    ],
                  },
                },
              ],
              responses: {},
            },
          },
          "/ember": {
            post: {
              parameters: [
                {
                  name: "fable",
                  in: "query",
                  schema: { allOf: [{}, {}, { properties: { garnet: { type: "number" } } }] },
                },
              ],
              responses: {},
            },
          },
          "/harbor": {
            post: {
              parameters: [
                {
                  name: "indigo",
                  in: "query",
                  schema: {
                    anyOf: [
                      { type: "object", properties: { jasper: { type: "string" } } },
                      { type: "object", properties: { kestrel: { type: "number" } } },
                    ],
                  },
                },
              ],
              responses: {},
            },
          },
          "/lagoon": {
            post: {
              parameters: [
                {
                  name: "maple",
                  in: "query",
                  schema: {
                    anyOf: [
                      { properties: { nectar: { type: "string" } } },
                      { properties: { onyx: { type: "number" } } },
                      { type: "object", properties: { pepper: { type: "boolean" } } },
                    ],
                  },
                },
              ],
              responses: {},
            },
          },
          "/quartz": {
            post: {
              parameters: [
                {
                  name: "raven",
                  in: "query",
                  schema: {
                    oneOf: [
                      { type: "object", properties: { saffron: { type: "string" } } },
                      { type: "object", properties: { timber: { type: "number" } } },
                    ],
                  },
                },
              ],
              responses: {},
            },
          },
          "/umber": {
            post: {
              parameters: [
                {
                  name: "velvet",
                  in: "query",
                  schema: {
                    oneOf: [
                      { properties: { willow: { type: "string" } } },
                      {},
                      { type: "object", properties: { yarrow: { type: "boolean" } } },
                    ],
                  },
                },
              ],
              responses: {},
            },
          },
          "/zephyr": {
            post: {
              parameters: [
                { name: "acorn", in: "query", schema: { type: "object", properties: { basil: { type: "string" } } } },
              ],
              responses: {},
            },
          },
          "/dahlia": {
            post: { parameters: [{ name: "egret", in: "query", schema: { allOf: [{}, {}] } }], responses: {} },
          },
          "/ginger": {
            post: {
              parameters: [
                { name: "hazel", in: "query", schema: { type: "object", properties: { iris: { type: "string" } } } },
              ],
              responses: {},
            },
          },
          "/kelp": {
            post: {
              parameters: [
                {
                  name: "lilac",
                  in: "query",
                  schema: {
                    anyOf: [
                      { properties: { mango: { type: "string" } } },
                      { properties: { nutmeg: { type: "number" } } },
                    ],
                  },
                },
              ],
              responses: {},
            },
          },
          "/peach": {
            post: {
              parameters: [
                { name: "quince", in: "query", schema: { type: "object", properties: { radish: { type: "string" } } } },
              ],
              responses: {},
            },
          },
          "/tulip": {
            post: {
              parameters: [
                {
                  name: "vanilla",
                  in: "query",
                  schema: {
                    oneOf: [
                      { properties: { walnut: { type: "string" } } },
                      { properties: { yucca: { type: "number" } } },
                    ],
                  },
                },
              ],
              responses: {},
            },
          },
          "/alder": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      allOf: [
                        { type: "object", properties: { bramble: { type: "string" } } },
                        { properties: { clover: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/dune": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { allOf: [{}, {}, { properties: { elm: { type: "number" } } }] } },
                },
              },
              responses: {},
            },
          },
          "/fern": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      anyOf: [
                        { type: "object", properties: { grove: { type: "string" } } },
                        { type: "object", properties: { heath: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/islet": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      anyOf: [
                        { properties: { jade: { type: "string" } } },
                        { properties: { knoll: { type: "number" } } },
                        { type: "object", properties: { larch: { type: "boolean" } } },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/moss": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [
                        { type: "object", properties: { nettle: { type: "string" } } },
                        { type: "object", properties: { oak: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/pine": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [
                        { properties: { reed: { type: "string" } } },
                        {},
                        { type: "object", properties: { sorrel: { type: "boolean" } } },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/thistle": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { type: "object", properties: { vine: { type: "string" } } } },
                },
              },
              responses: {},
            },
          },
          "/aspen": {
            post: { requestBody: { content: { "application/json": { schema: { allOf: [{}, {}] } } } }, responses: {} },
          },
          "/comet": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { type: "object", properties: { dingo: { type: "string" } } } },
                },
              },
              responses: {},
            },
          },
          "/gecko": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      anyOf: [
                        { properties: { heron: { type: "string" } } },
                        { properties: { ibis: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/koala": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { type: "object", properties: { lemur: { type: "string" } } } },
                },
              },
              responses: {},
            },
          },
          "/newt": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      oneOf: [
                        { properties: { otter: { type: "string" } } },
                        { properties: { panda: { type: "number" } } },
                      ],
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/robin": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        allOf: [
                          { type: "object", properties: { stork: { type: "string" } } },
                          { properties: { tapir: { type: "number" } } },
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
    ],
    expect: [
      ["paths/~1amber/post/parameters/0/schema/properties/delta", "add", "N", 1],
      ["paths/~1ember/post/parameters/0/schema/properties/garnet", "add", "N", 1],
      ["paths/~1harbor/post/parameters/0/schema/anyOf/1", "add", "N", 1],
      ["paths/~1lagoon/post/parameters/0/schema/anyOf/2", "add", "N", 1],
      ["paths/~1quartz/post/parameters/0/schema/oneOf/1", "add", "N", 1],
      ["paths/~1umber/post/parameters/0/schema/oneOf/2", "add", "N", 1],
      ["paths/~1zephyr/post/parameters/0/schema/properties/cobalt", "remove", "R", 1],
      ["paths/~1dahlia/post/parameters/0/schema/properties/fennel", "remove", "R", 1],
      ["paths/~1ginger/post/parameters/0/schema/anyOf/1", "remove", "B", 1],
      ["paths/~1kelp/post/parameters/0/schema/anyOf/2", "remove", "B", 1],
      ["paths/~1peach/post/parameters/0/schema/oneOf/1", "remove", "B", 1],
      ["paths/~1tulip/post/parameters/0/schema/oneOf/2", "remove", "B", 1],
      ["paths/~1alder/post/requestBody/content/application~1json/schema/properties/clover", "add", "N", 1],
      ["paths/~1dune/post/requestBody/content/application~1json/schema/properties/elm", "add", "N", 1],
      ["paths/~1fern/post/requestBody/content/application~1json/schema/anyOf/1", "add", "N", 1],
      ["paths/~1islet/post/requestBody/content/application~1json/schema/anyOf/2", "add", "N", 1],
      ["paths/~1moss/post/requestBody/content/application~1json/schema/oneOf/1", "add", "N", 1],
      ["paths/~1pine/post/requestBody/content/application~1json/schema/oneOf/2", "add", "N", 1],
      ["paths/~1thistle/post/requestBody/content/application~1json/schema/properties/wren", "remove", "R", 1],
      ["paths/~1aspen/post/requestBody/content/application~1json/schema/properties/badger", "remove", "R", 1],
      ["paths/~1comet/post/requestBody/content/application~1json/schema/anyOf/1", "remove", "B", 1],
      ["paths/~1gecko/post/requestBody/content/application~1json/schema/anyOf/2", "remove", "B", 1],
      ["paths/~1koala/post/requestBody/content/application~1json/schema/oneOf/1", "remove", "B", 1],
      ["paths/~1newt/post/requestBody/content/application~1json/schema/oneOf/2", "remove", "B", 1],
      ["paths/~1robin/post/responses/200/content/application~1json/schema/properties/tapir", "add", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-247",
    title: "property `birch` in Response 200 content (application/json) (+22 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-schema.test.ts::Response Body Schema General JSON Schema Keywords add-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-schema.test.ts::Response Body Schema General JSON Schema Keywords add-any-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-schema.test.ts::Response Body Schema General JSON Schema Keywords add-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-schema.test.ts::Response Body Schema General JSON Schema Keywords add-one-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-schema.test.ts::Response Body Schema General JSON Schema Keywords add-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-schema.test.ts::Response Body Schema General JSON Schema Keywords remove-all-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-schema.test.ts::Response Body Schema General JSON Schema Keywords remove-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-schema.test.ts::Response Body Schema General JSON Schema Keywords remove-any-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-schema.test.ts::Response Body Schema General JSON Schema Keywords remove-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-schema.test.ts::Response Body Schema General JSON Schema Keywords remove-one-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-schema.test.ts::Response Body Schema General JSON Schema Keywords remove-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-headers-schema.test.ts::Response Headers Schema General JSON Schema Keywords add-all-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-headers-schema.test.ts::Response Headers Schema General JSON Schema Keywords add-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-headers-schema.test.ts::Response Headers Schema General JSON Schema Keywords add-any-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-headers-schema.test.ts::Response Headers Schema General JSON Schema Keywords add-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-headers-schema.test.ts::Response Headers Schema General JSON Schema Keywords add-one-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-headers-schema.test.ts::Response Headers Schema General JSON Schema Keywords add-one-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-headers-schema.test.ts::Response Headers Schema General JSON Schema Keywords remove-all-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-headers-schema.test.ts::Response Headers Schema General JSON Schema Keywords remove-all-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-headers-schema.test.ts::Response Headers Schema General JSON Schema Keywords remove-any-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-headers-schema.test.ts::Response Headers Schema General JSON Schema Keywords remove-any-of-option",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-headers-schema.test.ts::Response Headers Schema General JSON Schema Keywords remove-one-of",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-headers-schema.test.ts::Response Headers Schema General JSON Schema Keywords remove-one-of-option",
    ],
    notes: ["RC-conv-oneof-exclusivity-not-modelled", "ISSUE-476"],
    docs: [
      {
        openapi: "3.0.4",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { allOf: [{}, {}] } } } },
              },
            },
          },
          "/cedar": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { type: "object", properties: { delta: { type: "string" } } } },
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
                  content: {
                    "application/json": {
                      schema: {
                        anyOf: [
                          { properties: { garnet: { type: "string" } } },
                          { properties: { harbor: { type: "number" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/jasper": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { type: "object", properties: { kestrel: { type: "string" } } } },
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
                    "application/json": {
                      schema: {
                        oneOf: [
                          { properties: { nectar: { type: "string" } } },
                          { properties: { onyx: { type: "number" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/quartz": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        allOf: [
                          { type: "object", properties: { raven: { type: "string" } } },
                          { properties: { saffron: { type: "number" } } },
                        ],
                      },
                    },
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
                    "application/json": { schema: { allOf: [{}, {}, { properties: { umber: { type: "number" } } }] } },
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
                    "application/json": {
                      schema: {
                        anyOf: [
                          { type: "object", properties: { willow: { type: "string" } } },
                          { type: "object", properties: { yarrow: { type: "number" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/zephyr": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        anyOf: [
                          { properties: { acorn: { type: "string" } } },
                          { properties: { basil: { type: "number" } } },
                          { type: "object", properties: { cobalt: { type: "boolean" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/dahlia": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [
                          { type: "object", properties: { egret: { type: "string" } } },
                          { type: "object", properties: { fennel: { type: "number" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/ginger": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [
                          { type: "object", properties: { wren: { type: "string" } } },
                          { type: "object", properties: { aspen: { type: "number" } } },
                          { type: "object", properties: { hazel: { type: "boolean" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/iris": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Header-1": { schema: { type: "object", properties: { juniper: { type: "string" } } } },
                  },
                },
              },
            },
          },
          "/lilac": {
            post: {
              responses: {
                "200": { description: "Text 2", headers: { "X-Header-1": { schema: { allOf: [{}, {}] } } } },
              },
            },
          },
          "/nutmeg": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Header-1": { schema: { type: "object", properties: { olive: { type: "string" } } } } },
                },
              },
            },
          },
          "/quince": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Header-1": {
                      schema: {
                        anyOf: [
                          { properties: { radish: { type: "string" } } },
                          { properties: { sage: { type: "number" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/vanilla": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Header-1": { schema: { type: "object", properties: { walnut: { type: "string" } } } } },
                },
              },
            },
          },
          "/zinnia": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Header-1": {
                      schema: {
                        oneOf: [
                          { properties: { alder: { type: "string" } } },
                          { properties: { bramble: { type: "number" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/dune": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Header-1": {
                      schema: {
                        allOf: [
                          { type: "object", properties: { elm: { type: "string" } } },
                          { properties: { fern: { type: "number" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/grove": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Header-1": { schema: { allOf: [{}, {}, { properties: { heath: { type: "number" } } }] } },
                  },
                },
              },
            },
          },
          "/islet": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Header-1": {
                      schema: {
                        anyOf: [
                          { type: "object", properties: { jade: { type: "string" } } },
                          { type: "object", properties: { knoll: { type: "number" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/larch": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Header-1": {
                      schema: {
                        anyOf: [
                          { properties: { moss: { type: "string" } } },
                          { properties: { nettle: { type: "number" } } },
                          { type: "object", properties: { oak: { type: "boolean" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/pine": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Header-1": {
                      schema: {
                        oneOf: [
                          { type: "object", properties: { reed: { type: "string" } } },
                          { type: "object", properties: { sorrel: { type: "number" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/thistle": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Header-1": {
                      schema: {
                        oneOf: [
                          { type: "object", properties: { badger: { type: "string" } } },
                          { type: "object", properties: { comet: { type: "number" } } },
                          { type: "object", properties: { vine: { type: "boolean" } } },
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
      {
        openapi: "3.0.4",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { allOf: [{}, {}, { properties: { birch: { type: "number" } } }] } },
                  },
                },
              },
            },
          },
          "/cedar": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        anyOf: [
                          { type: "object", properties: { delta: { type: "string" } } },
                          { type: "object", properties: { ember: { type: "number" } } },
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
                  content: {
                    "application/json": {
                      schema: {
                        anyOf: [
                          { properties: { garnet: { type: "string" } } },
                          { properties: { harbor: { type: "number" } } },
                          { type: "object", properties: { indigo: { type: "boolean" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/jasper": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [
                          { type: "object", properties: { kestrel: { type: "string" } } },
                          { type: "object", properties: { lagoon: { type: "number" } } },
                        ],
                      },
                    },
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
                    "application/json": {
                      schema: {
                        oneOf: [
                          { properties: { nectar: { type: "string" } } },
                          { properties: { onyx: { type: "number" } } },
                          { type: "object", properties: { pepper: { type: "boolean" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/quartz": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { type: "object", properties: { raven: { type: "string" } } } },
                  },
                },
              },
            },
          },
          "/timber": {
            post: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { allOf: [{}, {}] } } } },
              },
            },
          },
          "/velvet": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { type: "object", properties: { willow: { type: "string" } } } },
                  },
                },
              },
            },
          },
          "/zephyr": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        anyOf: [
                          { properties: { acorn: { type: "string" } } },
                          { properties: { basil: { type: "number" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/dahlia": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { type: "object", properties: { egret: { type: "string" } } } },
                  },
                },
              },
            },
          },
          "/ginger": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        oneOf: [
                          { type: "object", properties: { wren: { type: "string" } } },
                          { type: "object", properties: { aspen: { type: "number" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/iris": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Header-1": {
                      schema: {
                        allOf: [
                          { type: "object", properties: { juniper: { type: "string" } } },
                          { properties: { kelp: { type: "number" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/lilac": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Header-1": { schema: { allOf: [{}, {}, { properties: { mango: { type: "number" } } }] } },
                  },
                },
              },
            },
          },
          "/nutmeg": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Header-1": {
                      schema: {
                        anyOf: [
                          { type: "object", properties: { olive: { type: "string" } } },
                          { type: "object", properties: { peach: { type: "number" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/quince": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Header-1": {
                      schema: {
                        anyOf: [
                          { properties: { radish: { type: "string" } } },
                          { properties: { sage: { type: "number" } } },
                          { type: "object", properties: { tulip: { type: "boolean" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/vanilla": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Header-1": {
                      schema: {
                        oneOf: [
                          { type: "object", properties: { walnut: { type: "string" } } },
                          { type: "object", properties: { yucca: { type: "number" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/zinnia": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Header-1": {
                      schema: {
                        oneOf: [
                          { properties: { alder: { type: "string" } } },
                          { properties: { bramble: { type: "number" } } },
                          { type: "object", properties: { clover: { type: "boolean" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/dune": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Header-1": { schema: { type: "object", properties: { elm: { type: "string" } } } } },
                },
              },
            },
          },
          "/grove": {
            post: {
              responses: {
                "200": { description: "Text 2", headers: { "X-Header-1": { schema: { allOf: [{}, {}] } } } },
              },
            },
          },
          "/islet": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Header-1": { schema: { type: "object", properties: { jade: { type: "string" } } } } },
                },
              },
            },
          },
          "/larch": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Header-1": {
                      schema: {
                        anyOf: [
                          { properties: { moss: { type: "string" } } },
                          { properties: { nettle: { type: "number" } } },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
          "/pine": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Header-1": { schema: { type: "object", properties: { reed: { type: "string" } } } } },
                },
              },
            },
          },
          "/thistle": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Header-1": {
                      schema: {
                        oneOf: [
                          { type: "object", properties: { badger: { type: "string" } } },
                          { type: "object", properties: { comet: { type: "number" } } },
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
    ],
    expect: [
      ["paths/~1amber/post/responses/200/content/application~1json/schema/properties/birch", "add", "N", 1],
      ["paths/~1cedar/post/responses/200/content/application~1json/schema/anyOf/1", "add", "B", 1],
      ["paths/~1fable/post/responses/200/content/application~1json/schema/anyOf/2", "add", "B", 1],
      ["paths/~1jasper/post/responses/200/content/application~1json/schema/oneOf/1", "add", "B", 1],
      ["paths/~1maple/post/responses/200/content/application~1json/schema/oneOf/2", "add", "B", 1],
      ["paths/~1quartz/post/responses/200/content/application~1json/schema/properties/saffron", "remove", "N", 1],
      ["paths/~1timber/post/responses/200/content/application~1json/schema/properties/umber", "remove", "N", 1],
      ["paths/~1velvet/post/responses/200/content/application~1json/schema/anyOf/1", "remove", "N", 1],
      ["paths/~1zephyr/post/responses/200/content/application~1json/schema/anyOf/2", "remove", "N", 1],
      ["paths/~1dahlia/post/responses/200/content/application~1json/schema/oneOf/1", "remove", "N", 1],
      ["paths/~1ginger/post/responses/200/content/application~1json/schema/oneOf/2", "remove", "N", 1],
      ["paths/~1iris/post/responses/200/headers/X-Header-1/schema/properties/kelp", "add", "N", 1],
      ["paths/~1lilac/post/responses/200/headers/X-Header-1/schema/properties/mango", "add", "N", 1],
      ["paths/~1nutmeg/post/responses/200/headers/X-Header-1/schema/anyOf/1", "add", "B", 1],
      ["paths/~1quince/post/responses/200/headers/X-Header-1/schema/anyOf/2", "add", "B", 1],
      ["paths/~1vanilla/post/responses/200/headers/X-Header-1/schema/oneOf/1", "add", "B", 1],
      ["paths/~1zinnia/post/responses/200/headers/X-Header-1/schema/oneOf/2", "add", "B", 1],
      ["paths/~1dune/post/responses/200/headers/X-Header-1/schema/properties/fern", "remove", "N", 1],
      ["paths/~1grove/post/responses/200/headers/X-Header-1/schema/properties/heath", "remove", "N", 1],
      ["paths/~1islet/post/responses/200/headers/X-Header-1/schema/anyOf/1", "remove", "N", 1],
      ["paths/~1larch/post/responses/200/headers/X-Header-1/schema/anyOf/2", "remove", "N", 1],
      ["paths/~1pine/post/responses/200/headers/X-Header-1/schema/oneOf/1", "remove", "N", 1],
      ["paths/~1thistle/post/responses/200/headers/X-Header-1/schema/oneOf/2", "remove", "N", 1],
    ],
  },
  {
    id: "AD-COMBINATORS-248",
    title: "type definition of property `ember` in schema `Birch`",
    covers: [
      "cmx:oasdiff:checker/nullable_wrapping_test.go::TestNullableKeywordBesideOneOf_StaysNullable",
      "cmx:oasdiff:checker/nullable_wrapping_test.go::TestNullableWrapping_TypingTheBranchMakesItNullable",
      "cmx:oasdiff:checker/nullable_wrapping_test.go::TestNullableWrapping_UndecidedSchemaStillRecognized",
      "cmx:oasdiff:data/cases::nullable/nullability-sources-wrapping",
      "oasdiff:request-property-became-nullable",
    ],
    // split from AD-COMBINATORS-086, which keeps the untyped schema of TestNullableWrapping_UntypedSchemaStopsAcceptingNull
    // (ISSUE-479): these originals wrap a typed object, so the added null branch overlaps no other branch
    notes: ["ISSUE-479"],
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
        },
        components: {
          schemas: {
            Cedar: { type: "string", enum: ["user", "hazel"] },
            Delta: {
              type: "object",
              properties: { c: { $ref: "#/components/schemas/Cedar" }, a: { type: "string" } },
              required: ["a"],
            },
            Birch: {
              type: "object",
              properties: {
                ember: { $ref: "#/components/schemas/Cedar" },
                fable: { $ref: "#/components/schemas/Delta" },
                garnet: { type: "string" },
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
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
            },
          },
        },
        components: {
          schemas: {
            Cedar: { type: "string", enum: ["user", "hazel"] },
            Delta: {
              type: "object",
              properties: { c: { $ref: "#/components/schemas/Cedar" }, a: { type: "string" } },
              required: ["a"],
            },
            Birch: {
              type: "object",
              properties: {
                ember: { oneOf: [{ type: "null" }, { $ref: "#/components/schemas/Cedar" }] },
                fable: { oneOf: [{ type: "null" }, { $ref: "#/components/schemas/Delta" }] },
                garnet: { type: ["string", "null"] },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/ember/oneOf/0", "add", "N", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/fable/oneOf/0", "add", "N", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/garnet/type/1", "add", "N", 1],
      ["components/schemas/Birch/properties/ember/oneOf/0", "add", "N", 1],
      ["components/schemas/Birch/properties/fable/oneOf/0", "add", "N", 1],
      ["components/schemas/Birch/properties/garnet/type/1", "add", "N", 1],
    ],
  },
]
