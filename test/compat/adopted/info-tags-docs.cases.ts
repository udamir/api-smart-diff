// Adopted cases, info-tags-docs: 66 asd-authored cases covering 103 original tests of other diff tools
// (anicca 5, criteo-comparator 12, libasyncapi 10, libopenapi 69, oasdiff 7); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-INFO-TAGS-DOCS-001",
    title: "annotation (description) `Text 2` to operation `GET /a`",
    covers: ["cmx:anicca:src/diff/operations.rs::description_changed_from_none_to_some"],
    docs: [
      { openapi: "3.0.0", info: { title: "Text 1", version: "1" }, paths: { "/a": { get: { responses: {} } } } },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1" },
        paths: { "/a": { get: { description: "Text 2", responses: {} } } },
      },
    ],
    expect: [["paths/~1a/get/description", "add", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-002",
    title: "annotation (description) of operation `GET /a` from `Text 2` to `Text 3`",
    covers: ["cmx:anicca:src/diff/operations.rs::description_changed_from_some_to_some"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1" },
        paths: { "/a": { get: { description: "Text 2", responses: {} } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1" },
        paths: { "/a": { get: { description: "Text 3", responses: {} } } },
      },
    ],
    expect: [["paths/~1a/get/description", "replace", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-003",
    title: "tag of operation `GET /a` from `Birch` to `Cedar`",
    covers: ["cmx:anicca:src/diff/operations.rs::operation_tags_added"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1" },
        paths: { "/a": { get: { tags: ["Amber", "Birch"], responses: {} } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1" },
        paths: { "/a": { get: { tags: ["Amber", "Cedar"], responses: {} } } },
      },
    ],
    expect: [["paths/~1a/get/tags/1", "replace", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-004",
    title: "annotation (summary) `Text 2` to operation `GET /a`",
    covers: ["cmx:anicca:src/diff/operations.rs::summary_changed_from_none_to_some"],
    docs: [
      { openapi: "3.0.0", info: { title: "Text 1", version: "1" }, paths: { "/a": { get: { responses: {} } } } },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1" },
        paths: { "/a": { get: { summary: "Text 2", responses: {} } } },
      },
    ],
    expect: [["paths/~1a/get/summary", "add", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-005",
    title: "annotation (summary) of operation `GET /a` from `Text 2` to `Text 3`",
    covers: ["cmx:anicca:src/diff/operations.rs::summary_changed_from_some_to_some"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1" },
        paths: { "/a": { get: { summary: "Text 2", responses: {} } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1" },
        paths: { "/a": { get: { summary: "Text 3", responses: {} } } },
      },
    ],
    expect: [["paths/~1a/get/summary", "replace", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-006",
    title: "API version from `1.0.0` to `1.0.1`",
    covers: [
      "cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(issue_49_false_1015_equal_schemas)",
    ],
    docs: [
      {
        openapi: "3.0.2",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/example": {
            get: { parameters: [{ name: "amber", in: "query", schema: { anyOf: [{}, {}] } }], responses: {} },
          },
        },
      },
      {
        openapi: "3.0.2",
        info: { title: "Text 1", version: "1.0.1" },
        paths: {
          "/example": {
            get: { parameters: [{ name: "amber", in: "query", schema: { anyOf: [{}, {}] } }], responses: {} },
          },
        },
      },
    ],
    expect: [["info/version", "replace", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-007",
    title: "API version from `1.0.0` to `1.0.1`",
    covers: [
      "cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(issue_49_false_1015_out_of_order_parameters)",
    ],
    notes: ["CONV-parameter-order-irrelevant"],
    docs: [
      {
        openapi: "3.0.2",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/example": {
            get: { parameters: [{ name: "amber", in: "header", schema: { anyOf: [{}, {}] } }], responses: {} },
          },
        },
      },
      {
        openapi: "3.0.2",
        info: { title: "Text 1", version: "1.0.1" },
        paths: {
          "/example": {
            get: { parameters: [{ name: "amber", in: "header", schema: { anyOf: [{}, {}] } }], responses: {} },
          },
        },
      },
    ],
    expect: [["info/version", "replace", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-008",
    title: "property `harbor` in Response 200 content (application/json) (+13 more)",
    covers: [
      "cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(issue_59_case1)",
      "cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(issue_59_case2)",
      "cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(oneof_add)",
      "cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(oneof_add_ref)",
      "cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(oneof_ref_inner_change)",
      "cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(oneof_remove)",
      "cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(oneof_remove_ref)",
      "cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(oneof_reorder_refs)",
    ],
    notes: ["TE-single-branch-oneof-wrap", "HA-criteo-version-only", "ISSUE-476"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/birch/cedar/delta": {
            get: {
              responses: {
                "200": {
                  description: "",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } },
                },
              },
            },
          },
          "/amber/cedar/form": {
            post: {
              requestBody: {
                "x-name": "request",
                content: {
                  "application/json": { schema: { nullable: true, oneOf: [{ $ref: "#/components/schemas/Fable" }] } },
                },
                "x-garnet": 1,
              },
              responses: {},
            },
          },
          "/indigo/jasper/form": {
            post: {
              requestBody: {
                "x-name": "request",
                content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } },
                "x-lagoon": 1,
              },
              responses: {},
            },
          },
          "/maple/nectar/form": {
            post: {
              requestBody: {
                "x-name": "request",
                content: {
                  "application/json": { schema: { nullable: false, oneOf: [{ $ref: "#/components/schemas/Onyx" }] } },
                },
                "x-pepper": 1,
              },
              responses: {
                "200": {
                  description: "",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Quartz" } } },
                },
              },
            },
          },
          "/timber/umber/form": {
            post: {
              requestBody: {
                "x-name": "request",
                content: {
                  "application/json": { schema: { nullable: false, oneOf: [{ $ref: "#/components/schemas/Velvet" }] } },
                },
                "x-willow": 1,
              },
              responses: {},
            },
          },
          "/zephyr/acorn/form": {
            post: {
              requestBody: {
                "x-name": "request",
                content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Basil" }] } } },
                "x-cobalt": 1,
              },
              responses: {},
            },
          },
          "/dahlia/egret/form": {
            post: {
              requestBody: {
                "x-name": "request",
                content: {
                  "application/json": {
                    schema: {
                      nullable: false,
                      oneOf: [{ $ref: "#/components/schemas/Fennel" }, { $ref: "#/components/schemas/Ginger" }],
                    },
                  },
                },
                "x-hazel": 1,
              },
              responses: {
                "200": {
                  description: "",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Iris" } } },
                },
              },
            },
          },
          "/kelp/lilac/form": {
            post: {
              requestBody: {
                "x-name": "request",
                content: {
                  "application/json": {
                    schema: { nullable: false, oneOf: [{}, { $ref: "#/components/schemas/Mango" }] },
                  },
                },
                "x-nutmeg": 1,
              },
              responses: {
                "200": {
                  description: "",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Olive" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Ember: { additionalProperties: false, properties: {} },
            Fable: {},
            Kestrel: { additionalProperties: false },
            Quartz: { properties: { saffron: { nullable: true, oneOf: [{}] } } },
            Raven: {},
            Onyx: { additionalProperties: false },
            Velvet: {
              type: "object",
              additionalProperties: false,
              required: ["email"],
              properties: { email: { type: "string", minLength: 1 } },
            },
            Basil: { additionalProperties: false },
            Iris: { properties: { juniper: { nullable: true, oneOf: [{}, { $ref: "#/components/schemas/Fennel" }] } } },
            Ginger: {},
            Fennel: { additionalProperties: false },
            Olive: { properties: { peach: { oneOf: [{ $ref: "#/components/schemas/Mango" }, {}] } } },
            Mango: {},
            Quince: { additionalProperties: false },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/birch/cedar/delta": {
            get: {
              responses: {
                "200": {
                  description: "",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } },
                },
              },
            },
          },
          "/amber/cedar/form": {
            post: {
              requestBody: {
                "x-name": "request",
                content: {
                  "application/json": { schema: { nullable: true, oneOf: [{ $ref: "#/components/schemas/Fable" }] } },
                },
                "x-garnet": 1,
              },
              responses: {},
            },
          },
          "/indigo/jasper/form": {
            post: {
              requestBody: {
                "x-name": "request",
                content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Kestrel" }] } } },
                "x-lagoon": 1,
              },
              responses: {},
            },
          },
          "/maple/nectar/form": {
            post: {
              requestBody: {
                "x-name": "request",
                content: {
                  "application/json": {
                    schema: {
                      nullable: false,
                      oneOf: [{ $ref: "#/components/schemas/Onyx" }, { $ref: "#/components/schemas/Raven" }],
                    },
                  },
                },
                "x-pepper": 1,
              },
              responses: {
                "200": {
                  description: "",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Quartz" } } },
                },
              },
            },
          },
          "/timber/umber/form": {
            post: {
              requestBody: {
                "x-name": "request",
                content: {
                  "application/json": { schema: { nullable: false, oneOf: [{ $ref: "#/components/schemas/Velvet" }] } },
                },
                "x-willow": 1,
              },
              responses: {},
            },
          },
          "/zephyr/acorn/form": {
            post: {
              requestBody: {
                "x-name": "request",
                content: { "application/json": { schema: { $ref: "#/components/schemas/Basil" } } },
                "x-cobalt": 1,
              },
              responses: {},
            },
          },
          "/dahlia/egret/form": {
            post: {
              requestBody: {
                "x-name": "request",
                content: {
                  "application/json": { schema: { nullable: false, oneOf: [{ $ref: "#/components/schemas/Fennel" }] } },
                },
                "x-hazel": 1,
              },
              responses: {
                "200": {
                  description: "",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Iris" } } },
                },
              },
            },
          },
          "/kelp/lilac/form": {
            post: {
              requestBody: {
                "x-name": "request",
                content: {
                  "application/json": {
                    schema: { nullable: false, oneOf: [{ $ref: "#/components/schemas/Mango" }, {}] },
                  },
                },
                "x-nutmeg": 1,
              },
              responses: {
                "200": {
                  description: "",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Olive" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Ember: { additionalProperties: false, required: ["harbor"], properties: { harbor: { type: "string" } } },
            Fable: {},
            Kestrel: { additionalProperties: false },
            Quartz: { properties: { saffron: { nullable: true, oneOf: [{}, { $ref: "#/components/schemas/Onyx" }] } } },
            Raven: {},
            Onyx: { additionalProperties: false },
            Velvet: {
              type: "object",
              additionalProperties: false,
              required: ["email", "yarrow"],
              properties: { yarrow: { type: "string" }, email: { type: "string", minLength: 1 } },
            },
            Basil: { additionalProperties: false },
            Iris: { properties: { juniper: { nullable: true, oneOf: [{}] } } },
            Ginger: {},
            Fennel: { additionalProperties: false },
            Olive: { properties: { peach: { oneOf: [{}, { $ref: "#/components/schemas/Mango" }] } } },
            Mango: {},
            Quince: { additionalProperties: false },
          },
        },
      },
    ],
    expect: [
      [
        "paths/~1amber~1birch~1cedar~1delta/get/responses/200/content/application~1json/schema/properties/harbor",
        "add",
        "B",
        1,
      ],
      [
        "paths/~1amber~1birch~1cedar~1delta/get/responses/200/content/application~1json/schema/required/0",
        "add",
        "N",
        1,
      ],
      ["paths/~1maple~1nectar~1form/post/requestBody/content/application~1json/schema/oneOf/1", "add", "N", 1],
      [
        "paths/~1maple~1nectar~1form/post/responses/200/content/application~1json/schema/properties/saffron/oneOf/1",
        "add",
        "B",
        1,
      ],
      [
        "paths/~1timber~1umber~1form/post/requestBody/content/application~1json/schema/oneOf/0/properties/yarrow",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1timber~1umber~1form/post/requestBody/content/application~1json/schema/oneOf/0/required/1",
        "add",
        "B",
        1,
      ],
      ["paths/~1dahlia~1egret~1form/post/requestBody/content/application~1json/schema/oneOf/1", "remove", "B", 1],
      [
        "paths/~1dahlia~1egret~1form/post/responses/200/content/application~1json/schema/properties/juniper/oneOf/1",
        "remove",
        "N",
        1,
      ],
      ["components/schemas/Ember/properties/harbor", "add", "B", 1],
      ["components/schemas/Ember/required/0", "add", "N", 1],
      ["components/schemas/Quartz/properties/saffron/oneOf/1", "add", "B", 1],
      ["components/schemas/Velvet/required/1", "add", "B", 1],
      ["components/schemas/Velvet/properties/yarrow", "add", "N", 1],
      ["components/schemas/Iris/properties/juniper/oneOf/1", "remove", "N", 1],
    ],
  },
  {
    id: "AD-INFO-TAGS-DOCS-009",
    title: "no change",
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(no_version_change)"],
    notes: ["HA-criteo-version-only"],
    docs: [
      { openapi: "3.0.1", info: { title: "Text 1", version: "1.0" }, paths: {} },
      { openapi: "3.0.1", info: { title: "Text 1", version: "1.0" }, paths: {} },
    ],
    expect: [],
  },
  {
    id: "AD-INFO-TAGS-DOCS-010",
    title: 'API version from `"2.0"` to `"1.0"`',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(version_reversed)"],
    notes: ["CONV-info-version-annotation"],
    docs: [
      { openapi: "3.0.1", info: { title: "Text 1", version: "2.0" }, paths: {} },
      { openapi: "3.0.1", info: { title: "Text 1", version: "1.0" }, paths: {} },
    ],
    expect: [["info/version", "replace", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-011",
    title: "`email` of contact in document info from `amber@birch.cedar` to `amber@delta.ember`",
    covers: [
      "cmx:libasyncapi:what-changed/model/contact_license_test.go::TestCompareContact#1",
      "cmx:libasyncapi:what-changed/model/contact_license_test.go::TestCompareContact_CustomRuleHonored#1",
      "cmx:libasyncapi:what-changed/model/contact_license_test.go::TestCompareContact_CustomRuleHonored#2",
    ],
    notes: ["RC-harness-custom-rule-config"],
    docs: [
      { asyncapi: "3.0.0", info: { title: "Text 1", version: "1.0.0", contact: { email: "amber@birch.cedar" } } },
      { asyncapi: "3.0.0", info: { title: "Text 1", version: "1.0.0", contact: { email: "amber@delta.ember" } } },
    ],
    expect: [["info/contact/email", "replace", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-012",
    title: "`name` of license in document info from `AMBER` to `Text 2` (+1 more)",
    covers: ["cmx:libasyncapi:what-changed/model/contact_license_test.go::TestCompareLicense#1"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0", license: { name: "AMBER", identifier: "AMBER" } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0", license: { name: "Text 2", identifier: "Birch-2.0" } },
      },
    ],
    expect: [
      ["info/license/name", "replace", "A", 1],
      ["info/license/identifier", "replace", "A", 1],
    ],
  },
  {
    id: "AD-INFO-TAGS-DOCS-013",
    title:
      "`url` of externalDocs in document info from `https://amber.example.birch` to `https://cedar.example.birch` (+1 more)",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareExternalDocs_NotBreaking"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: {
          title: "Text 1",
          version: "1.0.0",
          externalDocs: { url: "https://amber.example.birch", description: "Text 2" },
        },
      },
      {
        asyncapi: "3.0.0",
        info: {
          title: "Text 1",
          version: "1.0.0",
          externalDocs: { url: "https://cedar.example.birch", description: "Text 3" },
        },
      },
    ],
    expect: [
      ["info/externalDocs/url", "replace", "A", 1],
      ["info/externalDocs/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-INFO-TAGS-DOCS-014",
    title: "`title` of document info from `Text 1` to `Text 2`",
    covers: [
      "cmx:libasyncapi:what-changed/model/document_config_test.go::TestDirectComparators_ConcurrentRulesDoNotCrossTalkOrLeakGlobally",
      "cmx:libasyncapi:what-changed/model/proof_test.go::TestProof_CustomBreakingRuleHonored#1",
      "cmx:libasyncapi:what-changed/model/proof_test.go::TestProof_CustomBreakingRuleHonored#2",
      "cmx:libasyncapi:what-changed/model/proof_test.go::TestProof_ScalarChangeDetected",
    ],
    notes: ["RC-harness-custom-rule-config"],
    docs: [
      { asyncapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" } },
      { asyncapi: "3.0.0", info: { title: "Text 2", version: "1.0.0" } },
    ],
    expect: [["info/title", "replace", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-015",
    title: "tag `birch` from document info (+2 more)",
    covers: ["cmx:libasyncapi:what-changed/model/proof_test.go::TestProof_MapChangeDetected"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: {
          title: "Text 1",
          version: "1.0.0",
          tags: [
            { name: "amber", description: "Text 2" },
            { name: "birch", description: "Text 3" },
          ],
        },
      },
      {
        asyncapi: "3.0.0",
        info: {
          title: "Text 1",
          version: "1.0.0",
          tags: [
            { name: "amber", description: "Text 4" },
            { name: "cedar", description: "Text 5" },
          ],
        },
      },
    ],
    expect: [
      ["info/tags/1", "remove", "A", 1],
      ["info/tags/0/description", "replace", "A", 1],
      ["info/tags/1", "add", "A", 1],
    ],
  },
  {
    id: "AD-INFO-TAGS-DOCS-016",
    title: "document metadata (info.contact.email) `amber@birch.cedar`",
    covers: ["cmx:libopenapi:what-changed/model/contact_test.go::TestCompareContact_EmailAdded"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", contact: {} } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", contact: { email: "amber@birch.cedar" } } },
    ],
    expect: [["info/contact/email", "add", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-017",
    title: "document metadata (info.contact.email) from `amber@birch.cedar` to `delta@ember.fable`",
    covers: [
      "cmx:libopenapi:what-changed/model/contact_test.go::TestCompareContact_EmailModified",
      "cmx:libopenapi:what-changed/model/contact_test.go::TestCompareContact_EmailModifiedAndMoved",
    ],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", contact: { email: "amber@birch.cedar" } } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", contact: { email: "delta@ember.fable" } } },
    ],
    expect: [["info/contact/email", "replace", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-018",
    title: "document metadata (info.contact.email) `amber@birch.cedar`",
    covers: ["cmx:libopenapi:what-changed/model/contact_test.go::TestCompareContact_EmailRemoved"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", contact: { email: "amber@birch.cedar" } } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", contact: {} } },
    ],
    expect: [["info/contact/email", "remove", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-019",
    title: "document metadata (info.contact.name) `amber`",
    covers: ["cmx:libopenapi:what-changed/model/contact_test.go::TestCompareContact_NameAdded"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", contact: {} } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", contact: { name: "amber" } } },
    ],
    expect: [["info/contact/name", "add", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-020",
    title: "document metadata (info.contact.name) `amber`",
    covers: ["cmx:libopenapi:what-changed/model/contact_test.go::TestCompareContact_NameRemoved"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", contact: { name: "amber" } } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", contact: {} } },
    ],
    expect: [["info/contact/name", "remove", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-021",
    title: "document metadata (info.contact.url) `https://amber.birch`",
    covers: ["cmx:libopenapi:what-changed/model/contact_test.go::TestCompareContact_URLAdded"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", contact: {} } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", contact: { url: "https://amber.birch" } } },
    ],
    expect: [["info/contact/url", "add", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-022",
    title: "document metadata (info.contact.url) `https://amber.birch`",
    covers: ["cmx:libopenapi:what-changed/model/contact_test.go::TestCompareContact_URLRemoved"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", contact: { url: "https://amber.birch" } } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", contact: {} } },
    ],
    expect: [["info/contact/url", "remove", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-023",
    title: "nullable of `plain.ember` in Request Body content (application/json) (+45 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestTaggedUnionEffect#1",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestTaggedUnionEffect#10",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestTaggedUnionEffect#11",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestTaggedUnionEffect#12",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestTaggedUnionEffect#13",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestTaggedUnionEffect#14",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestTaggedUnionEffect#15",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestTaggedUnionEffect#16",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestTaggedUnionEffect#2",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestTaggedUnionEffect#3",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestTaggedUnionEffect#4",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestTaggedUnionEffect#5",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestTaggedUnionEffect#6",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestTaggedUnionEffect#7",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestTaggedUnionEffect#8",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestTaggedUnionEffect#9",
    ],
    notes: ["RC-conv-union-branch-local-classification", "POLICY-160"],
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
          "/fable": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Garnet" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Garnet" } } },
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
          "/timber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Umber" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Umber" } } },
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
          "/iris": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Juniper" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Juniper" } } },
                },
              },
            },
          },
          "/peach": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Quince" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Quince" } } },
                },
              },
            },
          },
          "/yucca": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Zinnia" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Zinnia" } } },
                },
              },
            },
          },
          "/fern": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Grove" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Grove" } } },
                },
              },
            },
          },
          "/larch": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Moss" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Moss" } } },
                },
              },
            },
          },
          "/thistle": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Vine" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Vine" } } },
                },
              },
            },
          },
          "/falcon": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Gecko" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Gecko" } } },
                },
              },
            },
          },
          "/marten": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Newt" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Newt" } } },
                },
              },
            },
          },
          "/tapir": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Urchin" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Urchin" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: { properties: { plain: { $ref: "#/components/schemas/Cedar" } } },
            Cedar: { properties: { delta: { enum: ["cedar"] }, ember: { nullable: true } } },
            Garnet: {
              type: "object",
              properties: {
                harbor: {
                  anyOf: [
                    { $ref: "#/components/schemas/Indigo" },
                    {
                      type: "object",
                      properties: { jasper: { type: "string", enum: ["kestrel"] } },
                      required: ["jasper"],
                    },
                  ],
                },
              },
            },
            Indigo: {
              type: "object",
              properties: {
                lagoon: { type: "string", nullable: false },
                jasper: { type: "string", enum: ["kestrel"] },
              },
              required: ["jasper"],
            },
            Nectar: {
              properties: {
                onyx: {
                  oneOf: [{ $ref: "#/components/schemas/Pepper" }, { properties: { quartz: { enum: ["raven"] } } }],
                },
              },
            },
            Pepper: { properties: { saffron: { nullable: true } } },
            Umber: {
              properties: {
                velvet: {
                  oneOf: [{ $ref: "#/components/schemas/Willow" }, { properties: { yarrow: { enum: ["zephyr"] } } }],
                },
              },
            },
            Willow: { properties: { acorn: { nullable: false } } },
            Cobalt: {
              properties: {
                dahlia: {
                  anyOf: [{ $ref: "#/components/schemas/Egret" }, { properties: { fennel: { enum: ["ginger"] } } }],
                },
              },
            },
            Egret: { properties: { hazel: { nullable: true } } },
            Juniper: {
              properties: {
                kelp: {
                  anyOf: [{ $ref: "#/components/schemas/Lilac" }, { properties: { mango: { enum: ["nutmeg"] } } }],
                },
              },
            },
            Lilac: { properties: { olive: { nullable: false } } },
            Quince: {
              properties: {
                radish: {
                  oneOf: [{ $ref: "#/components/schemas/Sage" }, { properties: { tulip: { enum: ["vanilla"] } } }],
                },
              },
            },
            Sage: { properties: { walnut: { nullable: true } } },
            Zinnia: {
              properties: {
                alder: {
                  oneOf: [{ $ref: "#/components/schemas/Bramble" }, { properties: { clover: { enum: ["dune"] } } }],
                },
              },
            },
            Bramble: { properties: { elm: { nullable: false } } },
            Grove: { properties: { plain: { $ref: "#/components/schemas/Heath" } } },
            Heath: { properties: { islet: { enum: ["jade"] }, knoll: { nullable: false } } },
            Moss: { properties: { nettle: { anyOf: [{ $ref: "#/components/schemas/Oak" }, {}] } } },
            Oak: { properties: { pine: { enum: ["reed"] }, sorrel: { nullable: true } } },
            Vine: { properties: { wren: { anyOf: [{ $ref: "#/components/schemas/Aspen" }, {}] } } },
            Aspen: { properties: { badger: { enum: ["comet"] }, dingo: { nullable: false } } },
            Gecko: {
              properties: {
                heron: { anyOf: [{ $ref: "#/components/schemas/Ibis" }, {}] },
                plain: { $ref: "#/components/schemas/Ibis" },
              },
            },
            Ibis: { properties: { jackal: { enum: ["koala"] }, lemur: { nullable: true } } },
            Newt: {
              properties: {
                otter: { anyOf: [{ $ref: "#/components/schemas/Panda" }, {}] },
                plain: { $ref: "#/components/schemas/Panda" },
              },
            },
            Panda: { properties: { quail: { enum: ["robin"] }, stork: { nullable: false } } },
            Urchin: {
              type: "object",
              properties: {
                viper: {
                  anyOf: [
                    { $ref: "#/components/schemas/Walrus" },
                    { type: "object", properties: { yak: { type: "string", enum: ["zebra"] } }, required: ["yak"] },
                  ],
                },
              },
            },
            Walrus: {
              type: "object",
              properties: { anvil: { type: "string", nullable: true }, yak: { type: "string", enum: ["zebra"] } },
              required: ["yak"],
            },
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
          "/fable": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Garnet" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Garnet" } } },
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
          "/timber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Umber" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Umber" } } },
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
          "/iris": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Juniper" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Juniper" } } },
                },
              },
            },
          },
          "/peach": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Quince" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Quince" } } },
                },
              },
            },
          },
          "/yucca": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Zinnia" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Zinnia" } } },
                },
              },
            },
          },
          "/fern": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Grove" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Grove" } } },
                },
              },
            },
          },
          "/larch": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Moss" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Moss" } } },
                },
              },
            },
          },
          "/thistle": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Vine" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Vine" } } },
                },
              },
            },
          },
          "/falcon": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Gecko" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Gecko" } } },
                },
              },
            },
          },
          "/marten": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Newt" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Newt" } } },
                },
              },
            },
          },
          "/tapir": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Urchin" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Urchin" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Birch: { properties: { plain: { $ref: "#/components/schemas/Cedar" } } },
            Cedar: { properties: { delta: { enum: ["cedar"] }, ember: { nullable: false } } },
            Garnet: {
              type: "object",
              properties: {
                harbor: {
                  anyOf: [
                    { $ref: "#/components/schemas/Indigo" },
                    {
                      type: "object",
                      properties: { jasper: { type: "string", enum: ["kestrel"] } },
                      required: ["jasper"],
                    },
                  ],
                },
              },
            },
            Indigo: {
              type: "object",
              properties: { lagoon: { type: "string", nullable: true }, jasper: { type: "string", enum: ["kestrel"] } },
              required: ["jasper"],
            },
            Nectar: {
              properties: {
                onyx: {
                  oneOf: [{ $ref: "#/components/schemas/Pepper" }, { properties: { quartz: { enum: ["raven"] } } }],
                },
              },
            },
            Pepper: { properties: { saffron: { nullable: false } } },
            Umber: {
              properties: {
                velvet: {
                  oneOf: [{ $ref: "#/components/schemas/Willow" }, { properties: { yarrow: { enum: ["zephyr"] } } }],
                },
              },
            },
            Willow: { properties: { acorn: { nullable: true } } },
            Cobalt: {
              properties: {
                dahlia: {
                  anyOf: [{ $ref: "#/components/schemas/Egret" }, { properties: { fennel: { enum: ["ginger"] } } }],
                },
              },
            },
            Egret: { properties: { hazel: { nullable: false } } },
            Juniper: {
              properties: {
                kelp: {
                  anyOf: [{ $ref: "#/components/schemas/Lilac" }, { properties: { mango: { enum: ["nutmeg"] } } }],
                },
              },
            },
            Lilac: { properties: { olive: { nullable: true } } },
            Quince: {
              properties: {
                radish: {
                  oneOf: [{ $ref: "#/components/schemas/Sage" }, { properties: { tulip: { enum: ["vanilla"] } } }],
                },
              },
            },
            Sage: { properties: { walnut: { nullable: false } } },
            Zinnia: {
              properties: {
                alder: {
                  oneOf: [{ $ref: "#/components/schemas/Bramble" }, { properties: { clover: { enum: ["dune"] } } }],
                },
              },
            },
            Bramble: { properties: { elm: { nullable: true } } },
            Grove: { properties: { plain: { $ref: "#/components/schemas/Heath" } } },
            Heath: { properties: { islet: { enum: ["jade"] }, knoll: { nullable: true } } },
            Moss: { properties: { nettle: { anyOf: [{ $ref: "#/components/schemas/Oak" }, {}] } } },
            Oak: { properties: { pine: { enum: ["reed"] }, sorrel: { nullable: false } } },
            Vine: { properties: { wren: { anyOf: [{ $ref: "#/components/schemas/Aspen" }, {}] } } },
            Aspen: { properties: { badger: { enum: ["comet"] }, dingo: { nullable: true } } },
            Gecko: {
              properties: {
                heron: { anyOf: [{ $ref: "#/components/schemas/Ibis" }, {}] },
                plain: { $ref: "#/components/schemas/Ibis" },
              },
            },
            Ibis: { properties: { jackal: { enum: ["koala"] }, lemur: { nullable: false } } },
            Newt: {
              properties: {
                otter: { anyOf: [{ $ref: "#/components/schemas/Panda" }, {}] },
                plain: { $ref: "#/components/schemas/Panda" },
              },
            },
            Panda: { properties: { quail: { enum: ["robin"] }, stork: { nullable: true } } },
            Urchin: {
              type: "object",
              properties: {
                viper: {
                  anyOf: [
                    { $ref: "#/components/schemas/Walrus" },
                    { type: "object", properties: { yak: { type: "string", enum: ["zebra"] } }, required: ["yak"] },
                  ],
                },
              },
            },
            Walrus: {
              type: "object",
              properties: { anvil: { type: "string", nullable: false }, yak: { type: "string", enum: ["zebra"] } },
              required: ["yak"],
            },
          },
        },
      },
    ],
    expect: [
      [
        "paths/~1amber/post/requestBody/content/application~1json/schema/properties/plain/properties/ember/nullable",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1amber/post/responses/200/content/application~1json/schema/properties/plain/properties/ember/nullable",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1maple/post/requestBody/content/application~1json/schema/properties/onyx/oneOf/0/properties/saffron/nullable",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1maple/post/responses/200/content/application~1json/schema/properties/onyx/oneOf/0/properties/saffron/nullable",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1timber/post/requestBody/content/application~1json/schema/properties/velvet/oneOf/0/properties/acorn/nullable",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1timber/post/responses/200/content/application~1json/schema/properties/velvet/oneOf/0/properties/acorn/nullable",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1basil/post/requestBody/content/application~1json/schema/properties/dahlia/anyOf/0/properties/hazel/nullable",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1basil/post/responses/200/content/application~1json/schema/properties/dahlia/anyOf/0/properties/hazel/nullable",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1iris/post/requestBody/content/application~1json/schema/properties/kelp/anyOf/0/properties/olive/nullable",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1iris/post/responses/200/content/application~1json/schema/properties/kelp/anyOf/0/properties/olive/nullable",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1peach/post/requestBody/content/application~1json/schema/properties/radish/oneOf/0/properties/walnut/nullable",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1peach/post/responses/200/content/application~1json/schema/properties/radish/oneOf/0/properties/walnut/nullable",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1yucca/post/requestBody/content/application~1json/schema/properties/alder/oneOf/0/properties/elm/nullable",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1yucca/post/responses/200/content/application~1json/schema/properties/alder/oneOf/0/properties/elm/nullable",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1fern/post/requestBody/content/application~1json/schema/properties/plain/properties/knoll/nullable",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1fern/post/responses/200/content/application~1json/schema/properties/plain/properties/knoll/nullable",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1larch/post/requestBody/content/application~1json/schema/properties/nettle/anyOf/0/properties/sorrel/nullable",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1larch/post/responses/200/content/application~1json/schema/properties/nettle/anyOf/0/properties/sorrel/nullable",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1thistle/post/requestBody/content/application~1json/schema/properties/wren/anyOf/0/properties/dingo/nullable",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1thistle/post/responses/200/content/application~1json/schema/properties/wren/anyOf/0/properties/dingo/nullable",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1falcon/post/requestBody/content/application~1json/schema/properties/heron/anyOf/0/properties/lemur/nullable",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1falcon/post/requestBody/content/application~1json/schema/properties/plain/properties/lemur/nullable",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1falcon/post/responses/200/content/application~1json/schema/properties/heron/anyOf/0/properties/lemur/nullable",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1falcon/post/responses/200/content/application~1json/schema/properties/plain/properties/lemur/nullable",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1marten/post/requestBody/content/application~1json/schema/properties/otter/anyOf/0/properties/stork/nullable",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1marten/post/requestBody/content/application~1json/schema/properties/plain/properties/stork/nullable",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1marten/post/responses/200/content/application~1json/schema/properties/otter/anyOf/0/properties/stork/nullable",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1marten/post/responses/200/content/application~1json/schema/properties/plain/properties/stork/nullable",
        "replace",
        "B",
        1,
      ],
      ["components/schemas/Cedar/properties/ember/nullable", "replace", "B", 1],
      ["components/schemas/Indigo/properties/lagoon/nullable", "replace", "A", 1],
      ["components/schemas/Pepper/properties/saffron/nullable", "replace", "B", 1],
      ["components/schemas/Willow/properties/acorn/nullable", "replace", "B", 1],
      ["components/schemas/Egret/properties/hazel/nullable", "replace", "B", 1],
      ["components/schemas/Lilac/properties/olive/nullable", "replace", "B", 1],
      ["components/schemas/Sage/properties/walnut/nullable", "replace", "B", 1],
      ["components/schemas/Bramble/properties/elm/nullable", "replace", "B", 1],
      ["components/schemas/Heath/properties/knoll/nullable", "replace", "B", 1],
      ["components/schemas/Oak/properties/sorrel/nullable", "replace", "B", 1],
      ["components/schemas/Aspen/properties/dingo/nullable", "replace", "B", 1],
      ["components/schemas/Ibis/properties/lemur/nullable", "replace", "B", 1],
      ["components/schemas/Panda/properties/stork/nullable", "replace", "B", 1],
      ["components/schemas/Walrus/properties/anvil/nullable", "replace", "A", 1],
    ],
  },
  {
    id: "AD-INFO-TAGS-DOCS-024",
    title: "document metadata (externalDocs.url) from `https://amber.birch` to `https://ember.fable` (+2 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/external_docs_test.go::TestCompareExternalDocs",
      "cmx:libopenapi:what-changed/model/external_docs_test.go::TestCompareExternalDocs_Moved",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        externalDocs: { url: "https://amber.birch", description: "Text 2", "x-cedar": "delta" },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        externalDocs: { url: "https://ember.fable", description: "Text 3", "x-cedar": "garnet!" },
      },
    ],
    expect: [
      ["externalDocs/url", "replace", "A", 1],
      ["externalDocs/description", "replace", "A", 1],
      ["externalDocs/x-cedar", "replace", "A", 1],
    ],
  },
  {
    id: "AD-INFO-TAGS-DOCS-025",
    title: "document metadata (externalDocs.description) `Text 2`",
    covers: ["cmx:libopenapi:what-changed/model/external_docs_test.go::TestCompareExternalDocs_DescriptionAdded"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        externalDocs: { url: "https://amber.birch", "x-cedar": "delta" },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        externalDocs: { url: "https://amber.birch", description: "Text 2", "x-cedar": "delta" },
      },
    ],
    expect: [["externalDocs/description", "add", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-026",
    title: "document metadata (externalDocs.description) `cedar`",
    covers: ["cmx:libopenapi:what-changed/model/external_docs_test.go::TestCompareExternalDocs_DescriptionRemoved"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        externalDocs: { url: "https://amber.birch", description: "cedar" },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, externalDocs: { url: "https://amber.birch" } },
    ],
    expect: [["externalDocs/description", "remove", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-027",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/external_docs_test.go::TestCompareExternalDocs_Identical"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        externalDocs: { url: "https://amber.birch", "x-cedar": "delta" },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        externalDocs: { url: "https://amber.birch", "x-cedar": "delta" },
      },
    ],
    expect: [],
  },
  {
    id: "AD-INFO-TAGS-DOCS-028",
    title: "document metadata (externalDocs.url) `https://amber.birch`",
    covers: ["cmx:libopenapi:what-changed/model/external_docs_test.go::TestCompareExternalDocs_URLAdded"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, externalDocs: {} },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, externalDocs: { url: "https://amber.birch" } },
    ],
    expect: [["externalDocs/url", "add", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-029",
    title: "document metadata (externalDocs.url) `https://amber.birch`",
    covers: ["cmx:libopenapi:what-changed/model/external_docs_test.go::TestCompareExternalDocs_URLRemoved"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, externalDocs: { url: "https://amber.birch" } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, externalDocs: {} },
    ],
    expect: [["externalDocs/url", "remove", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-030",
    title: "document metadata (info.contact)",
    covers: ["cmx:libopenapi:what-changed/model/info_test.go::TestCompareInfo_AddContact"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.2.3" } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.2.3", contact: { name: "amber", email: "amber@birch.cedar" } },
      },
    ],
    expect: [["info/contact", "add", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-031",
    title: "document metadata (info.license)",
    covers: ["cmx:libopenapi:what-changed/model/info_test.go::TestCompareInfo_AddLicense"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.2.3" } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.2.3", license: { name: "AMBER" } } },
    ],
    expect: [["info/license", "add", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-032",
    title: "document metadata (info.contact.name) from `amber` to `Text 2`",
    covers: ["cmx:libopenapi:what-changed/model/info_test.go::TestCompareInfo_ContactModified"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.2.3", contact: { name: "amber" } } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.2.3", contact: { name: "Text 2" } } },
    ],
    expect: [["info/contact/name", "replace", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-033",
    title: "document metadata (info.description) `Text 2`",
    covers: ["cmx:libopenapi:what-changed/model/info_test.go::TestCompareInfo_DescriptionAdded"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.2.3" } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.2.3", description: "Text 2" } },
    ],
    expect: [["info/description", "add", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-034",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/info_test.go::TestCompareInfo_Equal"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.2.3", "x-amber": "amber" } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.2.3", "x-amber": "amber" } },
    ],
    expect: [],
  },
  {
    id: "AD-INFO-TAGS-DOCS-035",
    title: "extension `x-cedar` from info (+2 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/info_test.go::TestCompareInfo_ExtensionAdded",
      "cmx:libopenapi:what-changed/model/info_test.go::TestCompareInfo_ExtensionModified",
      "cmx:libopenapi:what-changed/model/info_test.go::TestCompareInfo_ExtensionRemoved",
    ],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.2.3", "x-birch": "Text 2", "x-cedar": "cedar" } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.2.3", "x-amber": "Text 2", "x-birch": "Text 3" } },
    ],
    expect: [
      ["info/x-cedar", "remove", "A", 1],
      ["info/x-birch", "replace", "A", 1],
      ["info/x-amber", "add", "A", 1],
    ],
  },
  {
    id: "AD-INFO-TAGS-DOCS-036",
    title: "document metadata (info.license.name) from `AMBER` to `Birch`",
    covers: ["cmx:libopenapi:what-changed/model/info_test.go::TestCompareInfo_LicenseChanged"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.2.3", license: { name: "AMBER" } } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.2.3", license: { name: "Birch" } } },
    ],
    expect: [["info/license/name", "replace", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-037",
    title: "document metadata (info.contact)",
    covers: ["cmx:libopenapi:what-changed/model/info_test.go::TestCompareInfo_RemoveContact"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.2.3", contact: { name: "amber", email: "amber@birch.cedar" } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.2.3" } },
    ],
    expect: [["info/contact", "remove", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-038",
    title: "document metadata (info.license)",
    covers: ["cmx:libopenapi:what-changed/model/info_test.go::TestCompareInfo_RemoveLicense"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.2.3", license: { name: "AMBER" } } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.2.3" } },
    ],
    expect: [["info/license", "remove", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-039",
    title: "document metadata (info.title) `Text 1`",
    covers: ["cmx:libopenapi:what-changed/model/info_test.go::TestCompareInfo_TitleRemoved"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.2.3" } },
      { openapi: "3.1.0", info: { version: "1.2.3" } },
    ],
    expect: [["info/title", "remove", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-040",
    title: 'API version from `1.2.3` to `"99.99"`',
    covers: ["cmx:libopenapi:what-changed/model/info_test.go::TestCompareInfo_VersionModified"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.2.3" } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "99.99" } },
    ],
    expect: [["info/version", "replace", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-041",
    title: "document metadata (info.license.identifier) from `https://birch.cedar` to `https://birch.delta`",
    covers: ["cmx:libopenapi:what-changed/model/license_test.go::TestCompareLicense_Identifier"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0", license: { name: "amber", identifier: "https://birch.cedar" } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0", license: { name: "amber", identifier: "https://birch.delta" } },
      },
    ],
    expect: [["info/license/identifier", "replace", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-042",
    title: "document metadata (info.license.name) `amber`",
    covers: [
      "cmx:libopenapi:what-changed/model/license_test.go::TestCompareLicense_NameAdded",
      "cmx:libopenapi:what-changed/model/license_test.go::TestCompareLicense_NameRemoved",
    ],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", license: {} } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", license: { name: "amber" } } },
    ],
    expect: [["info/license/name", "add", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-043",
    title: "document metadata (info.license.url) `https://birch.cedar`",
    covers: ["cmx:libopenapi:what-changed/model/license_test.go::TestCompareLicense_URLAdded"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", license: { name: "amber" } } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0", license: { name: "amber", url: "https://birch.cedar" } },
      },
    ],
    expect: [["info/license/url", "add", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-044",
    title: "document metadata (info.license.url) from `https://amber.birch` to `https://amber.birch/cedar`",
    covers: ["cmx:libopenapi:what-changed/model/license_test.go::TestCompareLicense_URLModified"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", license: { url: "https://amber.birch" } } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", license: { url: "https://amber.birch/cedar" } } },
    ],
    expect: [["info/license/url", "replace", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-045",
    title: "document metadata (info.license.name) `amber` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/license_test.go::TestCompareLicense_URLModifiedAndMoved"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0", license: { name: "amber", url: "https://birch.cedar" } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", license: { url: "https://birch.cedar/delta" } } },
    ],
    expect: [
      ["info/license/name", "remove", "A", 1],
      ["info/license/url", "replace", "A", 1],
    ],
  },
  {
    id: "AD-INFO-TAGS-DOCS-046",
    title: "document metadata (info.license.url) `https://birch.cedar`",
    covers: ["cmx:libopenapi:what-changed/model/license_test.go::TestCompareLicense_URLRemoved"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0", license: { name: "amber", url: "https://birch.cedar" } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", license: { name: "amber" } } },
    ],
    expect: [["info/license/url", "remove", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-047",
    title: "document metadata (info.license.x-birch) from `cedar` to `delta`",
    covers: ["cmx:libopenapi:what-changed/model/license_test.go::TestCompareLicense_extension"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", license: { name: "amber", "x-birch": "cedar" } } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0", license: { name: "amber", "x-birch": "delta" } } },
    ],
    expect: [["info/license/x-birch", "replace", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-048",
    title: "`description` of tag `Text 1` from `Text 2` to `Text 3` (+3 more)",
    covers: ["cmx:libopenapi:what-changed/model/tags_test.go::TestCompareTags"],
    docs: [
      {
        openapi: "3.0.1",
        tags: [
          {
            name: "Text 1",
            description: "Text 2",
            "x-amber": "birch",
            externalDocs: { url: "https://cedar.delta", description: "ember" },
          },
        ],
      },
      {
        openapi: "3.0.1",
        tags: [
          {
            name: "Text 1",
            description: "Text 3",
            "x-amber": "Text 4",
            externalDocs: { url: "https://fable.garnet", description: "harbor" },
          },
        ],
      },
    ],
    expect: [
      ["tags/0/description", "replace", "A", 1],
      ["tags/0/x-amber", "replace", "A", 1],
      ["tags/0/externalDocs/url", "replace", "A", 1],
      ["tags/0/externalDocs/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-INFO-TAGS-DOCS-049",
    title: "tag `Text 1` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/tags_test.go::TestCompareTags_AddDeleteTag"],
    notes: ["RC-conv-metadata-annotation"],
    docs: [
      {
        openapi: "3.0.1",
        tags: [
          {
            name: "Text 1",
            description: "Text 2",
            "x-amber": "Text 3",
            externalDocs: { url: "https://birch.cedar", description: "delta" },
          },
        ],
      },
      { openapi: "3.0.1", tags: [{ name: "Text 4", description: "Text 5" }] },
    ],
    expect: [
      ["tags/0", "remove", "A", 1],
      ["tags/0", "add", "A", 1],
    ],
  },
  {
    id: "AD-INFO-TAGS-DOCS-050",
    title: "`externalDocs` to tag `Text 1`",
    covers: ["cmx:libopenapi:what-changed/model/tags_test.go::TestCompareTags_AddExternalDocs"],
    docs: [
      { openapi: "3.0.1", tags: [{ name: "Text 1" }] },
      {
        openapi: "3.0.1",
        tags: [{ name: "Text 1", externalDocs: { url: "https://amber.birch", description: "cedar" } }],
      },
    ],
    expect: [["tags/0/externalDocs", "add", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-051",
    title: "tag `Text 3`",
    covers: ["cmx:libopenapi:what-changed/model/tags_test.go::TestCompareTags_AddNewTag"],
    docs: [
      { openapi: "3.0.1", tags: [{ name: "Text 1", "x-amber": "Text 2" }] },
      {
        openapi: "3.0.1",
        tags: [
          { name: "Text 1", "x-amber": "Text 2" },
          { name: "Text 3", description: "Text 4" },
        ],
      },
    ],
    expect: [["tags/1", "add", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-052",
    title: "`birch` `cedar` to tag `amber`",
    covers: [
      "cmx:libopenapi:what-changed/model/tags_test.go::TestCompareTags_AllChangeTypesConfigurable#1",
      "cmx:libopenapi:what-changed/model/tags_test.go::TestCompareTags_ParentAddedConfigurable#1",
      "cmx:libopenapi:what-changed/model/tags_test.go::TestCompareTags_ParentAddedConfigurable#2",
    ],
    notes: ["RC-harness-custom-rule-config"],
    docs: [
      { openapi: "3.0.1", tags: [{ name: "amber" }] },
      { openapi: "3.0.1", tags: [{ name: "amber", birch: "cedar" }] },
    ],
    expect: [["tags/0/birch", "add", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-053",
    title: "`birch` of tag `amber` from `cedar` to `delta`",
    covers: ["cmx:libopenapi:what-changed/model/tags_test.go::TestCompareTags_AllChangeTypesConfigurable#2"],
    docs: [
      { openapi: "3.0.1", tags: [{ name: "amber", birch: "cedar" }] },
      { openapi: "3.0.1", tags: [{ name: "amber", birch: "delta" }] },
    ],
    expect: [["tags/0/birch", "replace", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-054",
    title: "`birch` `cedar` from tag `amber`",
    covers: ["cmx:libopenapi:what-changed/model/tags_test.go::TestCompareTags_AllChangeTypesConfigurable#3"],
    docs: [
      { openapi: "3.0.1", tags: [{ name: "amber", birch: "cedar" }] },
      { openapi: "3.0.1", tags: [{ name: "amber" }] },
    ],
    expect: [["tags/0/birch", "remove", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-055",
    title: "no change",
    covers: [
      "cmx:libopenapi:what-changed/model/tags_test.go::TestCompareTags_DescriptionMoved",
      "cmx:libopenapi:what-changed/model/tags_test.go::TestCompareTags_Identical",
      "cmx:libopenapi:what-changed/model/tags_test.go::TestCompareTags_NameMoved",
    ],
    docs: [
      { openapi: "3.0.1", tags: [{ name: "Text 1", "x-amber": "Text 2" }] },
      { openapi: "3.0.1", tags: [{ name: "Text 1", "x-amber": "Text 2" }] },
    ],
    expect: [],
  },
  {
    id: "AD-INFO-TAGS-DOCS-056",
    title: "`description` of tag `Text 1` from `Text 2` to `Text 4`",
    covers: ["cmx:libopenapi:what-changed/model/tags_test.go::TestCompareTags_ModifiedAndMoved"],
    docs: [
      { openapi: "3.0.1", tags: [{ name: "Text 1", description: "Text 2", "x-amber": "Text 3" }] },
      { openapi: "3.0.1", tags: [{ name: "Text 1", "x-amber": "Text 3", description: "Text 4" }] },
    ],
    expect: [["tags/0/description", "replace", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-057",
    title: "`summary` of tag `amber` from `Amber` to `Text 1` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/tags_test.go::TestCompareTags_OpenAPI32_ModifiedFields"],
    notes: ["RC-conv-metadata-annotation"],
    docs: [
      { openapi: "3.0.1", tags: [{ name: "amber", summary: "Amber", birch: "cedar", delta: "ember" }] },
      { openapi: "3.0.1", tags: [{ name: "amber", summary: "Text 1", birch: "fable", delta: "garnet" }] },
    ],
    expect: [
      ["tags/0/summary", "replace", "A", 1],
      ["tags/0/birch", "replace", "A", 1],
      ["tags/0/delta", "replace", "A", 1],
    ],
  },
  {
    id: "AD-INFO-TAGS-DOCS-058",
    title: "`summary` `Text 1` to tag `amber` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/tags_test.go::TestCompareTags_OpenAPI32_NewFields"],
    notes: ["RC-conv-metadata-annotation"],
    docs: [
      { openapi: "3.0.1", tags: [{ name: "amber" }] },
      { openapi: "3.0.1", tags: [{ name: "amber", summary: "Text 1", birch: "cedar", delta: "ember" }] },
    ],
    expect: [
      ["tags/0/summary", "add", "A", 1],
      ["tags/0/birch", "add", "A", 1],
      ["tags/0/delta", "add", "A", 1],
    ],
  },
  {
    id: "AD-INFO-TAGS-DOCS-059",
    title: "`summary` `Text 1` from tag `amber` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/tags_test.go::TestCompareTags_OpenAPI32_RemovedFields"],
    notes: ["RC-conv-metadata-annotation"],
    docs: [
      { openapi: "3.0.1", tags: [{ name: "amber", summary: "Text 1", birch: "cedar", delta: "ember" }] },
      { openapi: "3.0.1", tags: [{ name: "amber" }] },
    ],
    expect: [
      ["tags/0/summary", "remove", "A", 1],
      ["tags/0/birch", "remove", "A", 1],
      ["tags/0/delta", "remove", "A", 1],
    ],
  },
  {
    id: "AD-INFO-TAGS-DOCS-060",
    title: "`externalDocs` from tag `Text 1`",
    covers: ["cmx:libopenapi:what-changed/model/tags_test.go::TestCompareTags_RemoveExternalDocs"],
    docs: [
      {
        openapi: "3.0.1",
        tags: [{ name: "Text 1", externalDocs: { url: "https://amber.birch", description: "cedar" } }],
      },
      { openapi: "3.0.1", tags: [{ name: "Text 1" }] },
    ],
    expect: [["tags/0/externalDocs", "remove", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-061",
    title: "tag `fable` to operation `POST /amber/birch.0/cedar` (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::api-tag/tag-added",
      "cmx:oasdiff:data/cases::api-tag/tag-updated",
      "oasdiff:api-tag-added",
      "oasdiff:api-tag-removed",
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
          "/garnet/harbor.0/indigo": {
            post: {
              tags: ["Jasper"],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Delta: { properties: { ember: { properties: { id: { readOnly: true } } } } },
            Kestrel: { properties: { maple: { properties: { id: { readOnly: true } } } } },
          },
        },
      },
      {
        components: {
          schemas: {
            Delta: { properties: { ember: { properties: { id: { readOnly: true } } } } },
            Kestrel: { properties: { maple: { properties: { id: { readOnly: true } } } } },
          },
        },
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
              tags: ["fable"],
            },
          },
          "/garnet/harbor.0/indigo": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } },
                  description: "Text 2",
                },
              },
              tags: ["lagoon"],
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch.0~1cedar/post/tags/0", "add", "A", 1],
      ["paths/~1garnet~1harbor.0~1indigo/post/tags/0", "replace", "A", 1],
    ],
  },
  {
    id: "AD-INFO-TAGS-DOCS-062",
    title: "tag `Delta` from operation `POST /amber/birch.0/cedar`",
    covers: ["cmx:oasdiff:data/cases::api-tag/tag-removed", "oasdiff:api-tag-removed"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/birch.0/cedar": {
            post: {
              tags: ["Delta"],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
        components: { schemas: { Ember: { properties: { fable: { properties: { id: { readOnly: true } } } } } } },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/birch.0/cedar": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
        components: { schemas: { Ember: { properties: { fable: { properties: { id: { readOnly: true } } } } } } },
      },
    ],
    expect: [["paths/~1amber~1birch.0~1cedar/post/tags/0", "remove", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-063",
    title: "API version from `1.0.0` to `1.1.0` (+2 more)",
    covers: [
      "cmx:oasdiff:data/cases::api-version/api-version-changed-is-not-the-verdict",
      "oasdiff:api-version-changed",
      "oasdiff:request-property-became-required",
    ],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.0",
        paths: {
          "/amber": {
            post: { requestBody: { content: { "application/json": { schema: { required: [""] } } } }, responses: {} },
          },
        },
      },
      {
        info: { title: "Text 1", version: "1.1.0" },
        openapi: "3.0.0",
        paths: {
          "/amber": {
            post: {
              requestBody: { content: { "application/json": { schema: { required: ["name"] } } } },
              responses: {},
            },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/required/0", "remove", "N", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/required/0", "add", "B", 1],
    ],
  },
  {
    id: "AD-INFO-TAGS-DOCS-064",
    title: "API version from `1.0.0` to `2.0.0`",
    covers: ["cmx:oasdiff:data/cases::api-version/api-version-changed-with-sources", "oasdiff:api-version-changed"],
    docs: [
      { info: { title: "Text 1", version: "1.0.0" }, openapi: "3.0.0", paths: {} },
      { info: { title: "Text 1", version: "2.0.0" }, openapi: "3.0.0", paths: {} },
    ],
    expect: [["info/version", "replace", "A", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-065",
    title: "query parameter `a`",
    covers: [
      "cmx:oasdiff:internal/changelog_test.go::Test_ChangelogFailOnInfo#changelog:simple3.yaml->simple4.yaml --fail-on",
    ],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { responses: {} } } },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/birch": {
            get: { parameters: [{ name: "a", in: "query", schema: { type: "integer" } }], responses: {} },
          },
        },
      },
    ],
    expect: [["paths/~1amber~1birch/get/parameters/0", "add", "N", 1]],
  },
  {
    id: "AD-INFO-TAGS-DOCS-066",
    title: "`description` of components.schemas.Int from `Text 1` to `Text 2`",
    covers: [
      "cmx:oasdiff:internal/diff_test.go::Test_JsonWithExcludeElements#diff:spec1.yml->spec2.yml --format --exclude-elements=description,title,summary --fail-on-diff",
    ],
    notes: ["RC-harness-cli-options"],
    docs: [
      { components: { schemas: { Int: { description: "Text 1" } } } },
      { components: { schemas: { Int: { description: "Text 2" } } } },
    ],
    expect: [["components/schemas/Int/description", "replace", "U", 1]],
  },
]
