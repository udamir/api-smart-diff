// Adopted cases, callbacks-webhooks: 24 asd-authored cases covering 33 original tests of other diff tools
// (libopenapi 15, oasdiff 18); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-CALLBACKS-WEBHOOKS-001",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/callback_test.go::TestCompareCallback"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { post: { callbacks: {} } } } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { post: { callbacks: {} } } } },
    ],
    expect: [],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-002",
    title: "`birch` to callback `amber` of operation `POST /x`",
    covers: ["cmx:libopenapi:what-changed/model/callback_test.go::TestCompareCallback_Add"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { post: { callbacks: { amber: {} } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { post: { callbacks: { amber: { birch: { post: { description: "Text 2" } } } } } } },
      },
    ],
    expect: [["paths/~1x/post/callbacks/amber/birch", "add", "N", 1]],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-003",
    title: "callback `amber` of operation `POST /x`",
    covers: [
      "cmx:libopenapi:what-changed/model/callback_test.go::TestCompareCallback_Added_ConfigurableBreakingRules#1",
      "cmx:libopenapi:what-changed/model/callback_test.go::TestCompareCallback_Added_ConfigurableBreakingRules#2",
    ],
    notes: ["RC-harness-custom-rule-config"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { post: { callbacks: {} } } } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": { post: { callbacks: { amber: { "{$request.query.birch}": { post: { description: "Text 2" } } } } } },
        },
      },
    ],
    expect: [["paths/~1x/post/callbacks/amber", "add", "N", 1]],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-004",
    title: "callback `amber` of operation `POST /x`",
    covers: ["cmx:libopenapi:what-changed/model/callback_test.go::TestCompareCallback_Added_LeftNil"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { post: { callbacks: {} } } } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              callbacks: {
                amber: {
                  "{$request.query.birch}": {
                    post: { requestBody: { description: "Text 2" }, responses: { "200": { description: "Text 3" } } },
                  },
                  cedar: { post: { description: "Text 4" } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/post/callbacks/amber", "add", "N", 1]],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-005",
    title: "callback `amber` of operation `POST /x`",
    covers: ["cmx:libopenapi:what-changed/model/callback_test.go::TestCompareCallback_Added_OnlyExtensions"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { post: { callbacks: {} } } } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { post: { callbacks: { amber: { "x-birch": "value" } } } } },
      },
    ],
    expect: [["paths/~1x/post/callbacks/amber", "add", "N", 1]],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-006",
    title: "callback `amber` of operation `POST /x`",
    covers: ["cmx:libopenapi:what-changed/model/callback_test.go::TestCompareCallback_Added_WithExtensions"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { post: { callbacks: {} } } } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              callbacks: {
                amber: { "x-birch": "value", "{$request.query.cedar}": { post: { description: "Text 2" } } },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/post/callbacks/amber", "add", "N", 1]],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-007",
    title: "extension `x-birch` of operation `POST /x` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/callback_test.go::TestCompareCallback_Modify"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { post: { callbacks: { amber: { "x-birch": "cedar", "{$request.query.delta}": {} } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              callbacks: {
                amber: { "x-birch": "ember", "{$request.query.delta}": { get: { description: "Text 2" } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/callbacks/amber/x-birch", "replace", "A", 1],
      ["paths/~1x/post/callbacks/amber/{$request.query.delta}/get", "add", "N", 1],
    ],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-008",
    title: "`birch` from callback `amber` of operation `POST /x`",
    covers: ["cmx:libopenapi:what-changed/model/callback_test.go::TestCompareCallback_Remove"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { post: { callbacks: { amber: { birch: { post: { description: "Text 2" } } } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { post: { callbacks: { amber: {} } } } },
      },
    ],
    expect: [["paths/~1x/post/callbacks/amber/birch", "remove", "B", 1]],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-009",
    title: "callback `amber` of operation `POST /x`",
    covers: [
      "cmx:libopenapi:what-changed/model/callback_test.go::TestCompareCallback_Removed_ConfigurableBreakingRules#1",
      "cmx:libopenapi:what-changed/model/callback_test.go::TestCompareCallback_Removed_ConfigurableBreakingRules#2",
    ],
    notes: ["RC-harness-custom-rule-config"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": { post: { callbacks: { amber: { "{$request.query.birch}": { post: { description: "Text 2" } } } } } },
        },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { post: { callbacks: {} } } } },
    ],
    expect: [["paths/~1x/post/callbacks/amber", "remove", "B", 1]],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-010",
    title: "callback `amber` of operation `POST /x`",
    covers: ["cmx:libopenapi:what-changed/model/callback_test.go::TestCompareCallback_Removed_OnlyExtensions"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { post: { callbacks: { amber: { "x-birch": "value" } } } } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { post: { callbacks: {} } } } },
    ],
    expect: [["paths/~1x/post/callbacks/amber", "remove", "B", 1]],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-011",
    title: "callback `amber` of operation `POST /x`",
    covers: ["cmx:libopenapi:what-changed/model/callback_test.go::TestCompareCallback_Removed_RightNil"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              callbacks: {
                amber: {
                  "{$request.query.birch}": {
                    post: { requestBody: { description: "Text 2" }, responses: { "200": { description: "Text 3" } } },
                  },
                  cedar: { post: { description: "Text 4" } },
                },
              },
            },
          },
        },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { post: { callbacks: {} } } } },
    ],
    expect: [["paths/~1x/post/callbacks/amber", "remove", "B", 1]],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-012",
    title: "callback `amber` of operation `POST /x`",
    covers: ["cmx:libopenapi:what-changed/model/callback_test.go::TestCompareCallback_Removed_WithExtensions"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              callbacks: {
                amber: { "x-birch": "value", "{$request.query.cedar}": { post: { description: "Text 2" } } },
              },
            },
          },
        },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { post: { callbacks: {} } } } },
    ],
    expect: [["paths/~1x/post/callbacks/amber", "remove", "B", 1]],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-013",
    title: "annotation (description) of operation `GET` of webhook `amber` from `Text 1` to `Text 3` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/document_test.go::TestCompareDocuments_OpenAPI_ModifyWebhooks"],
    docs: [
      {
        openapi: 3.1,
        webhooks: { amber: { get: { description: "Text 1" } }, birch: { get: { description: "Text 2" } } },
      },
      {
        openapi: 3.1,
        webhooks: { amber: { get: { description: "Text 3" } }, birch: { get: { description: "Text 4" } } },
      },
    ],
    expect: [
      ["webhooks/amber/get/description", "replace", "A", 1],
      ["webhooks/birch/get/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-014",
    title: "header parameter `X-Birch` (+29 more)",
    covers: [
      "cmx:oasdiff:checker/check_webhook_polarity_test.go::TestWebhookPolarityOverriddenLevel",
      "cmx:oasdiff:data/cases::webhooks/webhook-polarity",
      "oasdiff:new-required-request-property",
      "oasdiff:new-required-request-parameter",
      "oasdiff:request-parameter-removed",
      "oasdiff:request-property-enum-value-added",
      "oasdiff:request-property-removed",
      "oasdiff:request-required-property-became-read-only",
      "oasdiff:response-required-property-added",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                { name: "X-Birch", in: "header", required: true, schema: { type: "string" } },
                { name: "X-Trace", in: "header", schema: { type: "string" } },
                {
                  name: "X-Cedar",
                  in: "header",
                  schema: { properties: { delta: { type: "string" }, ember: { type: "string" } }, required: ["delta"] },
                },
              ],
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      required: ["fable", "garnet", "harbor"],
                      properties: {
                        harbor: { type: "string" },
                        indigo: { type: "string" },
                        fable: { enum: ["jasper", "closed"] },
                        garnet: {},
                      },
                    },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { required: ["kestrel"], properties: {} } } },
                },
              },
            },
          },
        },
        webhooks: {
          lagoon: {
            post: {
              parameters: [
                { name: "X-Birch", in: "header", required: true, schema: { type: "string" } },
                { name: "X-Trace", in: "header", schema: { type: "string" } },
                {
                  name: "X-Cedar",
                  in: "header",
                  schema: { properties: { delta: { type: "string" }, ember: { type: "string" } }, required: ["delta"] },
                },
              ],
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      required: ["fable", "garnet", "harbor"],
                      properties: {
                        harbor: { type: "string" },
                        indigo: { type: "string" },
                        fable: { enum: ["jasper", "closed"] },
                        garnet: {},
                      },
                    },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { required: ["kestrel"], properties: {} } } },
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
              parameters: [
                { name: "X-Request-Id", in: "header", required: true, schema: { type: "string" } },
                { name: "X-Cedar", in: "header", schema: { properties: {} } },
              ],
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      required: ["fable", "garnet", "maple"],
                      properties: {
                        fable: { enum: ["jasper", "closed", "nectar"] },
                        garnet: { readOnly: true },
                        maple: { type: "string" },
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
                      schema: { required: ["kestrel", "onyx"], properties: { onyx: { type: "string" } } },
                    },
                  },
                },
              },
            },
          },
        },
        webhooks: {
          lagoon: {
            post: {
              parameters: [
                { name: "X-Request-Id", in: "header", required: true, schema: { type: "string" } },
                { name: "X-Cedar", in: "header", schema: { properties: {} } },
              ],
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      required: ["fable", "garnet", "maple"],
                      properties: {
                        fable: { enum: ["jasper", "closed", "nectar"] },
                        garnet: { readOnly: true },
                        maple: { type: "string" },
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
                      schema: { required: ["kestrel", "onyx"], properties: { onyx: { type: "string" } } },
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
      ["paths/~1amber/post/parameters/0", "remove", "B", 1],
      ["paths/~1amber/post/parameters/1", "remove", "B", 1],
      ["paths/~1amber/post/parameters/2/schema/properties/delta", "remove", "R", 1],
      ["paths/~1amber/post/parameters/2/schema/properties/ember", "remove", "R", 1],
      ["paths/~1amber/post/parameters/2/schema/required/0", "remove", "N", 1],
      ["paths/~1amber/post/parameters/0", "add", "B", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/required/2", "remove", "N", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/required/2", "add", "B", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/harbor", "remove", "R", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/indigo", "remove", "R", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/fable/enum/2", "add", "N", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/garnet/readOnly", "add", "B", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/maple", "add", "B", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema/required/1", "add", "N", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema/properties/onyx", "add", "N", 1],
      ["webhooks/lagoon/post/parameters/0", "remove", "B", 1],
      ["webhooks/lagoon/post/parameters/1", "remove", "N", 1],
      ["webhooks/lagoon/post/parameters/2/schema/properties/delta", "remove", "B", 1],
      ["webhooks/lagoon/post/parameters/2/schema/properties/ember", "remove", "N", 1],
      ["webhooks/lagoon/post/parameters/2/schema/required/0", "remove", "B", 1],
      ["webhooks/lagoon/post/parameters/0", "add", "N", 1],
      ["webhooks/lagoon/post/requestBody/content/application~1json/schema/required/2", "remove", "B", 1],
      ["webhooks/lagoon/post/requestBody/content/application~1json/schema/required/2", "add", "N", 1],
      ["webhooks/lagoon/post/requestBody/content/application~1json/schema/properties/harbor", "remove", "B", 1],
      ["webhooks/lagoon/post/requestBody/content/application~1json/schema/properties/indigo", "remove", "N", 1],
      ["webhooks/lagoon/post/requestBody/content/application~1json/schema/properties/fable/enum/2", "add", "R", 1],
      ["webhooks/lagoon/post/requestBody/content/application~1json/schema/properties/garnet/readOnly", "add", "N", 1],
      ["webhooks/lagoon/post/requestBody/content/application~1json/schema/properties/maple", "add", "N", 1],
      ["webhooks/lagoon/post/responses/200/content/application~1json/schema/required/1", "add", "B", 1],
      ["webhooks/lagoon/post/responses/200/content/application~1json/schema/properties/onyx", "add", "B", 1],
    ],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-015",
    title: "webhook `amber` (+3 more)",
    covers: [
      "cmx:oasdiff:data/cases::webhooks/webhook-added-and-removed",
      "cmx:oasdiff:data/cases::webhooks/webhook-operation-changes-detected",
      "oasdiff:webhook-added",
      "oasdiff:webhook-removed",
      "oasdiff:new-optional-request-property",
      "oasdiff:request-body-became-required",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        webhooks: {
          amber: {
            post: {
              operationId: "birch",
              requestBody: {
                content: {
                  "application/json": { schema: { type: "object", properties: { cedar: { type: "string" } } } },
                },
              },
              responses: { "200": { description: "Text 2" } },
            },
          },
          fable: { post: { requestBody: { content: { "application/json": { schema: { properties: {} } } } } } },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        webhooks: {
          delta: {
            post: {
              operationId: "ember",
              requestBody: {
                content: {
                  "application/json": { schema: { type: "object", properties: { cedar: { type: "string" } } } },
                },
              },
              responses: { "200": { description: "Text 2" } },
            },
          },
          fable: {
            post: {
              requestBody: {
                required: true,
                content: { "application/json": { schema: { properties: { garnet: { type: "number" } } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["webhooks/amber", "remove", "B", 1],
      ["webhooks/fable/post/requestBody/content/application~1json/schema/properties/garnet", "add", "N", 1],
      ["webhooks/fable/post/requestBody/required", "add", "N", 1],
      ["webhooks/delta", "add", "N", 1],
    ],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-016",
    title: "webhook `amber`",
    covers: ["cmx:oasdiff:data/cases::webhooks/webhook-added-with-two-operations", "oasdiff:webhook-added"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        webhooks: {
          amber: {
            post: { operationId: "birch", responses: { "200": { description: "Text 2" } } },
            put: { operationId: "cedar", responses: { "200": { description: "Text 2" } } },
          },
        },
      },
    ],
    expect: [["webhooks/amber", "add", "N", 1]],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-017",
    title: "no change",
    covers: [
      "cmx:oasdiff:data/cases::webhooks/webhook-no-changes",
      "cmx:oasdiff:data/cases::webhooks/webhook-operation-no-changes",
    ],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, webhooks: {} },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, webhooks: {} },
    ],
    expect: [],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-018",
    title: "webhook `amber` (+4 more)",
    covers: [
      "cmx:oasdiff:data/cases::webhooks/webhook-removed-after-sunset",
      "cmx:oasdiff:data/cases::webhooks/webhook-removed-before-sunset",
      "cmx:oasdiff:data/cases::webhooks/webhook-removed-with-deprecation",
      "cmx:oasdiff:data/cases::webhooks/webhook-removed-with-invalid-stability-level",
      "cmx:oasdiff:data/cases::webhooks/webhook-removed-with-two-operations",
      "oasdiff:webhook-removed",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        webhooks: {
          amber: {
            post: { deprecated: true, "x-birch": "2020-01-01", responses: { "200": { description: "Text 2" } } },
          },
          cedar: {
            post: { deprecated: true, "x-delta": "9999-12-31", responses: { "200": { description: "Text 2" } } },
          },
          ember: { post: { deprecated: true, responses: { "200": { description: "Text 2" } } } },
          fable: { post: { "x-garnet-harbor": "indigo", responses: { "200": { description: "Text 2" } } } },
          jasper: {
            post: { responses: { "200": { description: "Text 2" } } },
            put: { responses: { "200": { description: "Text 2" } } },
          },
        },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" } },
    ],
    expect: [
      ["webhooks/amber", "remove", "B", 1],
      ["webhooks/cedar", "remove", "B", 1],
      ["webhooks/ember", "remove", "B", 1],
      ["webhooks/fable", "remove", "B", 1],
      ["webhooks/jasper", "remove", "B", 1],
    ],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-019",
    title: "annotation (description) of operation `POST /x` from `Text 2` to `Text 4` (+1 more)",
    covers: ["cmx:oasdiff:diff/callbacks_diff_test.go::TestDiff_CallbackCycle"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/x": {
            post: {
              description: "Text 2",
              responses: {},
              callbacks: { amber: { $ref: "#/components/callbacks/amber" } },
            },
          },
        },
        components: {
          callbacks: {
            amber: {
              "{$request.birch#/u}": {
                post: {
                  description: "Text 3",
                  responses: {},
                  callbacks: { amber: { $ref: "#/components/callbacks/amber" } },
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
          "/x": {
            post: {
              description: "Text 4",
              responses: {},
              callbacks: { amber: { $ref: "#/components/callbacks/amber" } },
            },
          },
        },
        components: {
          callbacks: {
            amber: {
              "{$request.birch#/u}": {
                post: {
                  description: "Text 5",
                  responses: {},
                  callbacks: { amber: { $ref: "#/components/callbacks/amber" } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/description", "replace", "A", 1],
      ["components/callbacks/amber/{$request.birch#~1u}/post/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-020",
    title: "no change",
    covers: ["cmx:oasdiff:diff/callbacks_diff_test.go::TestDiff_CallbackCycleSame"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: { "/x": { post: { responses: {}, callbacks: { amber: { $ref: "#/components/callbacks/amber" } } } } },
        components: {
          callbacks: {
            amber: {
              "{$request.birch#/u}": {
                post: { responses: {}, callbacks: { amber: { $ref: "#/components/callbacks/amber" } } },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: { "/x": { post: { responses: {}, callbacks: { amber: { $ref: "#/components/callbacks/amber" } } } } },
        components: {
          callbacks: {
            amber: {
              "{$request.birch#/u}": {
                post: { responses: {}, callbacks: { amber: { $ref: "#/components/callbacks/amber" } } },
              },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-021",
    title: "no change",
    covers: ["cmx:oasdiff:diff/diff_test.go::TestCallbacks"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/subscribe": {
            post: {
              responses: {},
              callbacks: {
                Amber: {
                  "{$request.birch#/cedar}": {
                    post: { requestBody: { $ref: "#/components/requestBodies/delta" }, responses: {} },
                  },
                },
              },
            },
          },
        },
        components: { requestBodies: { delta: { content: { "application/json;charset=utf-8": {} } } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/subscribe": {
            post: {
              responses: {},
              callbacks: {
                Amber: {
                  "{$request.birch#/cedar}": {
                    post: { requestBody: { $ref: "#/components/requestBodies/delta" }, responses: {} },
                  },
                },
              },
            },
          },
        },
        components: { requestBodies: { delta: { content: { "application/json;charset=utf-8": {} } } } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-022",
    title: "no change",
    covers: ["cmx:oasdiff:diff/webhooks_diff_test.go::TestWebhooks_NoDiff"],
    docs: [
      {
        openapi: "3.1.0",
        jsonSchemaDialect: "https://json-schema.amber/birch/2020-12/schema",
        info: { title: "Text 1", version: "1.0.0" },
        webhooks: {
          cedar: {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } } },
            },
          },
        },
        components: {
          schemas: {
            Delta: {},
            Ember: {
              $id: "https://example.fable/schemas/garnet-harbor",
              $schema: "https://json-schema.amber/birch/2020-12/schema",
              properties: {
                tags: { prefixItems: [{}], items: {}, contains: {} },
                indigo: { patternProperties: {}, propertyNames: {}, dependentSchemas: {}, unevaluatedProperties: {} },
                items: { unevaluatedItems: {} },
                jasper: { if: { properties: { kestrel: { const: "lagoon" } } }, then: {}, else: {} },
                maple: { contentSchema: {} },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        jsonSchemaDialect: "https://json-schema.amber/birch/2020-12/schema",
        info: { title: "Text 1", version: "1.0.0" },
        webhooks: {
          cedar: {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } } },
            },
          },
        },
        components: {
          schemas: {
            Delta: {},
            Ember: {
              $id: "https://example.fable/schemas/garnet-harbor",
              $schema: "https://json-schema.amber/birch/2020-12/schema",
              properties: {
                tags: { prefixItems: [{}], items: {}, contains: {} },
                indigo: { patternProperties: {}, propertyNames: {}, dependentSchemas: {}, unevaluatedProperties: {} },
                items: { unevaluatedItems: {} },
                jasper: { if: { properties: { kestrel: { const: "lagoon" } } }, then: {}, else: {} },
                maple: { contentSchema: {} },
              },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-023",
    title: "document metadata (jsonSchemaDialect) `https://json-schema.amber/birch/2020-12/schema` (+12 more)",
    covers: ["cmx:oasdiff:diff/webhooks_diff_test.go::TestWebhooks_OnlyInBase"],
    notes: ["RC-harness-diff-report-structure"],
    docs: [
      {
        openapi: "3.1.0",
        jsonSchemaDialect: "https://json-schema.amber/birch/2020-12/schema",
        info: {
          title: "Text 1",
          summary: "Text 2",
          description: "Text 3",
          version: "1.0.0",
          license: { name: "CEDAR", identifier: "CEDAR", url: "https://delta.amber/ember/CEDAR" },
        },
        webhooks: {
          fable: {
            post: {
              summary: "Text 4",
              operationId: "garnet",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } } },
              responses: { "200": { description: "Text 5" } },
            },
          },
          harbor: {
            post: {
              summary: "Text 6",
              operationId: "indigo",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Jasper" } } } },
              responses: { "200": { description: "Text 5" } },
            },
          },
        },
        paths: {
          "/kestrel": {
            get: {
              summary: "Text 7",
              responses: {
                "200": {
                  description: "Text 5",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Lagoon" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            User: { type: "object", properties: { id: { type: "integer" }, name: { type: "string" } } },
            Jasper: {
              type: "object",
              properties: {
                maple: { type: "string" },
                nectar: { type: "number" },
                onyx: { type: "number", exclusiveMinimum: 0, exclusiveMaximum: 100 },
              },
            },
            Lagoon: {
              $id: "https://example.pepper/schemas/kestrel-quartz",
              $schema: "https://json-schema.amber/birch/2020-12/schema",
              $comment: "Text 8",
              type: "object",
              properties: {
                raven: { const: "saffron" },
                tags: {
                  type: "array",
                  prefixItems: [{ type: "string" }, { type: "number" }],
                  items: { type: "boolean" },
                  contains: { type: "string", minLength: 1 },
                  minContains: 1,
                  maxContains: 5,
                },
                timber: {
                  type: "object",
                  patternProperties: { "^x-": { type: "string" } },
                  propertyNames: { pattern: "^[a-z]" },
                  dependentSchemas: { umber: { properties: { velvet: { type: "string" } }, required: ["velvet"] } },
                  dependentRequired: { name: ["willow"] },
                  unevaluatedProperties: { type: "string" },
                },
                items: { type: "array", unevaluatedItems: { type: "string" } },
                yarrow: {
                  type: "object",
                  if: { properties: { zephyr: { const: "acorn" } } },
                  then: { required: ["basil"] },
                  else: { required: ["reason"] },
                },
                cobalt: {
                  type: "string",
                  contentMediaType: "application/json",
                  contentEncoding: "base64",
                  contentSchema: { type: "object", properties: { dahlia: { type: "string" } } },
                },
              },
              $defs: { Egret: { type: "string" }, Fennel: { type: "number" } },
              examples: [{ raven: "saffron", tags: ["ginger", 42, true] }],
            },
          },
        },
      },
      {
        info: { title: "Text 9", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/hazel/kestrel": { get: { responses: { "200": { description: "Text 5" } } } } },
      },
    ],
    expect: [
      ["jsonSchemaDialect", "remove", "A", 1],
      ["openapi", "replace", "A", 1],
      ["info/summary", "remove", "A", 1],
      ["info/description", "remove", "A", 1],
      ["info/license", "remove", "A", 1],
      ["info/title", "replace", "A", 1],
      ["webhooks/fable", "remove", "B", 1],
      ["webhooks/harbor", "remove", "B", 1],
      ["paths/~1kestrel/get", "remove", "B", 1],
      ["paths/~1hazel~1kestrel/get", "add", "N", 1],
      ["components/schemas/User", "remove", "U", 1],
      ["components/schemas/Jasper", "remove", "U", 1],
      ["components/schemas/Lagoon", "remove", "U", 1],
    ],
  },
  {
    id: "AD-CALLBACKS-WEBHOOKS-024",
    title: "document metadata (info.title) from `Text 1` to `Text 3` (+12 more)",
    covers: ["cmx:oasdiff:diff/webhooks_diff_test.go::TestWebhooks_OnlyInRevision"],
    notes: ["RC-harness-diff-report-structure"],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { responses: { "200": { description: "Text 2" } } } } },
      },
      {
        openapi: "3.1.0",
        jsonSchemaDialect: "https://json-schema.cedar/delta/2020-12/schema",
        info: {
          title: "Text 3",
          summary: "Text 4",
          description: "Text 5",
          version: "1.0.0",
          license: { name: "EMBER", identifier: "EMBER", url: "https://fable.cedar/garnet/EMBER" },
        },
        webhooks: {
          harbor: {
            post: {
              summary: "Text 6",
              operationId: "indigo",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } } },
              responses: { "200": { description: "Text 2" } },
            },
          },
          jasper: {
            post: {
              summary: "Text 7",
              operationId: "kestrel",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Lagoon" } } } },
              responses: { "200": { description: "Text 2" } },
            },
          },
        },
        paths: {
          "/birch": {
            get: {
              summary: "Text 8",
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Maple" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            User: { type: "object", properties: { id: { type: "integer" }, name: { type: "string" } } },
            Lagoon: {
              type: "object",
              properties: {
                nectar: { type: "string" },
                onyx: { type: "number" },
                pepper: { type: "number", exclusiveMinimum: 0, exclusiveMaximum: 100 },
              },
            },
            Maple: {
              $id: "https://example.quartz/schemas/birch-raven",
              $schema: "https://json-schema.cedar/delta/2020-12/schema",
              $comment: "Text 9",
              type: "object",
              properties: {
                saffron: { const: "timber" },
                tags: {
                  type: "array",
                  prefixItems: [{ type: "string" }, { type: "number" }],
                  items: { type: "boolean" },
                  contains: { type: "string", minLength: 1 },
                  minContains: 1,
                  maxContains: 5,
                },
                umber: {
                  type: "object",
                  patternProperties: { "^x-": { type: "string" } },
                  propertyNames: { pattern: "^[a-z]" },
                  dependentSchemas: { velvet: { properties: { willow: { type: "string" } }, required: ["willow"] } },
                  dependentRequired: { name: ["yarrow"] },
                  unevaluatedProperties: { type: "string" },
                },
                items: { type: "array", unevaluatedItems: { type: "string" } },
                zephyr: {
                  type: "object",
                  if: { properties: { acorn: { const: "basil" } } },
                  then: { required: ["cobalt"] },
                  else: { required: ["reason"] },
                },
                dahlia: {
                  type: "string",
                  contentMediaType: "application/json",
                  contentEncoding: "base64",
                  contentSchema: { type: "object", properties: { egret: { type: "string" } } },
                },
              },
              $defs: { Fennel: { type: "string" }, Ginger: { type: "number" } },
              examples: [{ saffron: "timber", tags: ["hazel", 42, true] }],
            },
          },
        },
      },
    ],
    expect: [
      ["info/title", "replace", "A", 1],
      ["info/summary", "add", "A", 1],
      ["info/description", "add", "A", 1],
      ["info/license", "add", "A", 1],
      ["openapi", "replace", "A", 1],
      ["paths/~1amber~1birch/get", "remove", "B", 1],
      ["paths/~1birch/get", "add", "N", 1],
      ["webhooks/harbor", "add", "N", 1],
      ["webhooks/jasper", "add", "N", 1],
      ["components/schemas/User", "add", "N", 1],
      ["components/schemas/Lagoon", "add", "N", 1],
      ["components/schemas/Maple", "add", "N", 1],
      ["jsonSchemaDialect", "add", "A", 1],
    ],
  },
]
