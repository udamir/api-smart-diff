// Adopted cases, refs-components: 83 asd-authored cases covering 133 original tests of other diff tools
// (asyncapi-diff 1, compat-suites 4, criteo-comparator 1, json-schema-diff 5, libopenapi 80, oasdiff 33, openapitools 7, sentry-jsd 2); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-REFS-COMPONENTS-001",
    title: "no change",
    covers: [
      "cmx:asyncapi-diff:test/generateDiff.spec.ts::Diff Check diff output with circular references through parser (identical)",
    ],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          schemas: {
            amber: { items: { anyOf: [{ $ref: "#/components/schemas/amber" }, {}] } },
            birch: { properties: { amber: { $ref: "#/components/schemas/amber" } } },
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          schemas: {
            amber: { items: { anyOf: [{ $ref: "#/components/schemas/amber" }, {}] } },
            birch: { properties: { amber: { $ref: "#/components/schemas/amber" } } },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-REFS-COMPONENTS-002",
    title: "API version from `0.1.0` to `0.2.0` (+3 more)",
    covers: [
      "cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(reference_redirection_type_changed)",
    ],
    notes: ["CONV-criteo-warning-scale"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1.0" },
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
          },
        },
        components: {
          schemas: { Birch: { type: "object", properties: { id: { type: "integer" }, name: { type: "string" } } } },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.2.0" },
        paths: {
          "/amber": {
            get: {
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
          schemas: { Cedar: { type: "object", properties: { id: { type: "string" }, name: { type: "string" } } } },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/get/responses/200/content/application~1json/schema/items/properties/id/type", "replace", "B", 1],
      ["components/schemas", "rename", "A", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["components/schemas/Cedar/properties/id/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-003",
    title: "type definition of `content` from `string` to `number` (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-references.spec.ts::diff-schemas references > schema with nested string reference to schema with nested number reference (A->B)",
    ],
    docs: [
      {
        definitions: { amber: { properties: { content: { $ref: "#/definitions/birch" } } }, birch: { type: "string" } },
        properties: { id: { $ref: "#/definitions/amber" } },
      },
      {
        definitions: { amber: { properties: { content: { $ref: "#/definitions/birch" } } }, birch: { type: "number" } },
        properties: { id: { $ref: "#/definitions/amber" } },
      },
    ],
    expect: [
      ["definitions/amber/properties/content/type", "replace", "B", 1],
      ["definitions/birch/type", "replace", "B", 1],
      ["properties/id/properties/content/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-004",
    title: "type definition of `content` from `number` to `string` (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-references.spec.ts::diff-schemas references > schema with nested string reference to schema with nested number reference (B->A)",
    ],
    docs: [
      {
        definitions: { amber: { properties: { content: { $ref: "#/definitions/birch" } } }, birch: { type: "number" } },
        properties: { id: { $ref: "#/definitions/amber" } },
      },
      {
        definitions: { amber: { properties: { content: { $ref: "#/definitions/birch" } } }, birch: { type: "string" } },
        properties: { id: { $ref: "#/definitions/amber" } },
      },
    ],
    expect: [
      ["definitions/amber/properties/content/type", "replace", "B", 1],
      ["definitions/birch/type", "replace", "B", 1],
      ["properties/id/properties/content/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-005",
    title: "definition `amber` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-references.spec.ts::diff-schemas references > schema with string property reference to schema with inline number property (A->B)",
    ],
    docs: [
      { definitions: { amber: { type: "string" } }, properties: { id: { $ref: "#/definitions/amber" } } },
      { properties: { id: { type: "number" } } },
    ],
    expect: [
      ["definitions/amber", "remove", "N", 1],
      ["properties/id/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-006",
    title: "type definition of `id` from `number` to `string` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-references.spec.ts::diff-schemas references > schema with string property reference to schema with inline number property (B->A)",
    ],
    docs: [
      { properties: { id: { type: "number" } } },
      { definitions: { amber: { type: "string" } }, properties: { id: { $ref: "#/definitions/amber" } } },
    ],
    expect: [
      ["properties/id/type", "replace", "B", 1],
      ["definitions/amber", "add", "N", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-007",
    title: "schema for additional properties (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-references.spec.ts::diff-schemas references > should fail when schema contains circular references",
    ],
    docs: [
      {
        additionalProperties: { $ref: "#/definitions/amber" },
        definitions: { amber: { additionalProperties: { $ref: "#/definitions/amber" }, type: "object" } },
        type: "object",
      },
      {},
    ],
    expect: [
      ["additionalProperties", "remove", "N", 1],
      ["type", "remove", "N", 1],
      ["definitions/amber", "remove", "N", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-008",
    title:
      "`description` of operation `POST {$request.query.birch}` of callback component `amber` from `Text 2` to `Text 3` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_Callbacks_Modified"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { callbacks: { amber: { "{$request.query.birch}": { post: { description: "Text 2" } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          callbacks: {
            amber: { "{$request.query.birch}": { post: { description: "Text 3" } } },
            cedar: { "{$pizza.delta.ember}": { get: { description: "Text 4" } } },
          },
        },
      },
    ],
    expect: [
      ["components/callbacks/amber/{$request.query.birch}/post/description", "replace", "U", 1],
      ["components/callbacks/cedar", "add", "U", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-009",
    title: "example component `amber`",
    covers: ["cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_Examples_Removed"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { examples: { amber: { value: "Text 2" } } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, components: { examples: {} } },
    ],
    expect: [["components/examples/amber", "remove", "U", 1]],
  },
  {
    id: "AD-REFS-COMPONENTS-010",
    title: "extension `x-components` of components",
    covers: ["cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_Extensions_Modified"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, components: { "x-components": "Text 2" } },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, components: { "x-components": "Text 3" } },
    ],
    expect: [["components/x-components", "replace", "A", 1]],
  },
  {
    id: "AD-REFS-COMPONENTS-011",
    title: "header `amber`",
    covers: ["cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_Headers_Add"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, components: { headers: {} } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { headers: { amber: { description: "Text 2" } } },
      },
    ],
    expect: [["components/headers/amber", "add", "U", 1]],
  },
  {
    id: "AD-REFS-COMPONENTS-012",
    title: "`operationId` of link component `amber` from `amber` to `birch` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_Links_Added"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { links: { amber: { operationId: "amber" } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { links: { amber: { operationId: "birch" }, cedar: { operationId: "delta" } } },
      },
    ],
    expect: [
      ["components/links/amber/operationId", "replace", "U", 1],
      ["components/links/cedar", "add", "U", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-013",
    title: "media type component `Amber`",
    covers: ["cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_MediaTypes_Add"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, components: {} },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { mediaTypes: { Amber: { description: "Text 2" } } },
      },
    ],
    expect: [["components/mediaTypes/Amber", "add", "U", 1]],
  },
  {
    id: "AD-REFS-COMPONENTS-014",
    title: "media type component `Amber`",
    covers: ["cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_MediaTypes_Remove"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { mediaTypes: { Amber: { description: "Text 2" } } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, components: {} },
    ],
    expect: [["components/mediaTypes/Amber", "remove", "U", 1]],
  },
  {
    id: "AD-REFS-COMPONENTS-015",
    title: "parameter component `amber`",
    covers: ["cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_Parameters_Added"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, components: { parameters: {} } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { parameters: { amber: { name: "Text 2" } } },
      },
    ],
    expect: [["components/parameters/amber", "add", "U", 1]],
  },
  {
    id: "AD-REFS-COMPONENTS-016",
    title: "parameter component `amber`",
    covers: ["cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_Parameters_Removed"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { parameters: { amber: { name: "Text 2" } } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, components: { parameters: {} } },
    ],
    expect: [["components/parameters/amber", "remove", "U", 1]],
  },
  {
    id: "AD-REFS-COMPONENTS-017",
    title: "`description` of Request Body `amber` from `Text 2` to `Text 3` (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_RequestBodies_Modified",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { requestBodies: { amber: { description: "Text 2" } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { requestBodies: { amber: { description: "Text 3" }, birch: { description: "Text 4" } } },
      },
    ],
    expect: [
      ["components/requestBodies/amber/description", "replace", "U", 1],
      ["components/requestBodies/birch", "add", "U", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-018",
    title: "Response cedar",
    covers: [
      "cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_ResponsesAdd_FullBuild",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { responses: { amber: { $ref: "#/responses/birch" } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { responses: { cedar: { description: "Text 2" }, amber: { $ref: "#/responses/birch" } } },
      },
    ],
    expect: [["components/responses/cedar", "add", "U", 1]],
  },
  {
    id: "AD-REFS-COMPONENTS-019",
    title: "Response amber",
    covers: [
      "cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_Responses_Add",
      "cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_Responses_FullBuild",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          responses: { birch: { description: "Text 2" }, cedar: { $ref: "#/components/responses/birch" } },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          responses: {
            amber: { description: "Text 2" },
            birch: { description: "Text 2" },
            cedar: { $ref: "#/components/responses/birch" },
          },
        },
      },
    ],
    expect: [["components/responses/amber", "add", "U", 1]],
  },
  {
    id: "AD-REFS-COMPONENTS-020",
    title: "no change",
    covers: [
      "cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_Responses_FullBuild_CircularRef",
      "cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_Schemas_Refs_FullBuild",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          components: {
            responses: { amber: { $ref: "#/components/responses/birch" } },
            schemas: { cedar: { $ref: "#/components/schemas/delta" } },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          components: {
            responses: { amber: { $ref: "#/components/responses/birch" } },
            schemas: { cedar: { $ref: "#/components/schemas/delta" } },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-REFS-COMPONENTS-021",
    title: "`description` `Text 2` from amber in component component `responses` (+3 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_Responses_FullBuild_IdenticalRef",
    ],
    notes: ["RC-harness-wrapper-shape"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          components: {
            responses: { amber: { description: "Text 2" }, birch: { $ref: "#/components/responses/amber" } },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          components: {
            responses: { amber: { $ref: "#/components/responses/birch" }, birch: { description: "Text 2" } },
          },
        },
      },
    ],
    expect: [
      ["components/components/responses/amber/description", "remove", "U", 1],
      ["components/components/responses/amber/$ref", "add", "U", 1],
      ["components/components/responses/birch/$ref", "remove", "U", 1],
      ["components/components/responses/birch/description", "add", "U", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-022",
    title: "Response amber",
    covers: ["cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_Responses_Remove"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { responses: { amber: { description: "Text 2" } } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, components: { responses: {} } },
    ],
    expect: [["components/responses/amber", "remove", "U", 1]],
  },
  {
    id: "AD-REFS-COMPONENTS-023",
    title: "`description` from `Text 2` to `Text 3` in schema component `birch` (+3 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_Schemas_Add",
      "cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_Schemas_Modify",
      "cmx:libopenapi:what-changed/model/schema_test.go::TestTupleReferencePositionsBelongToAuthoredSlots",
    ],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { schemas: { birch: { description: "Text 2" }, Cedar: { prefixItems: [{}] }, Delta: {} } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          schemas: {
            amber: { description: "Text 2" },
            birch: { description: "Text 3" },
            Cedar: {
              prefixItems: [{}, { $ref: "#/components/schemas/Delta" }, { $ref: "#/components/schemas/Delta" }],
            },
            Delta: {},
          },
        },
      },
    ],
    expect: [
      ["components/schemas/birch/description", "replace", "U", 1],
      ["components/schemas/Cedar/prefixItems/1", "add", "U", 1],
      ["components/schemas/Cedar/prefixItems/2", "add", "U", 1],
      ["components/schemas/amber", "add", "U", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-024",
    title: "schema component `amber`",
    covers: ["cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_Schemas_Remove"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { schemas: { amber: { description: "Text 2" } } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, components: { schemas: {} } },
    ],
    expect: [["components/schemas/amber", "remove", "U", 1]],
  },
  {
    id: "AD-REFS-COMPONENTS-025",
    title: "`description` of security scheme component `amber` from `Text 2` to `Text 4` (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/components_test.go::TestCompareComponents_OpenAPI_SecuritySchemes_Modified",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { amber: { description: "Text 2" }, birch: { description: "Text 3" } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { amber: { description: "Text 4" }, birch: { description: "Text 5" } } },
      },
    ],
    expect: [
      ["components/securitySchemes/amber/description", "replace", "A", 1],
      ["components/securitySchemes/birch/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-026",
    title: "possible value `delta` in Request Body content (application/json) (+29 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/contract_effect_test.go::TestAliasedReferencesKeepBothLocations",
      "cmx:libopenapi:what-changed/model/contract_effect_test.go::TestMergedMediaReferencesKeepBothFlows",
      "cmx:libopenapi:what-changed/model/contract_effect_test.go::TestNestedReferenceMasks#1",
      "cmx:libopenapi:what-changed/model/contract_effect_test.go::TestNestedReferenceMasks#2",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberOnReferencedObjectUsesPropertyWitness#1",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberOnReferencedObjectUsesPropertyWitness#10",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberOnReferencedObjectUsesPropertyWitness#11",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberOnReferencedObjectUsesPropertyWitness#12",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberOnReferencedObjectUsesPropertyWitness#2",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberOnReferencedObjectUsesPropertyWitness#3",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberOnReferencedObjectUsesPropertyWitness#4",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberOnReferencedObjectUsesPropertyWitness#7",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberOnReferencedObjectUsesPropertyWitness#8",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberOnReferencedObjectUsesPropertyWitness#9",
      "cmx:oasdiff:checker/shared_schema_test.go::TestSharedSchemaChangeListsTheOtherProperty",
      "cmx:oasdiff:checker/shared_schema_test.go::TestSharedSchemaChangeOrderIsStable",
      "cmx:oasdiff:checker/shared_schema_test.go::TestSharedSchemaDetailIsLocalized",
      "cmx:oasdiff:checker/shared_schema_test.go::TestSharedSchemaDetailUsesTheArgumentFormat",
      "cmx:oasdiff:data/cases::shared-schema/shared-schema-change-lists-each-property-of-one-parent",
      "cmx:oasdiff:data/cases::shared-schema/shared-schema-written-inline-is-named-after-its-component",
      "oasdiff:response-property-pattern-added",
    ],
    notes: ["RC-conv-enum-added-response-risky", "POLICY-160"],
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
            },
          },
          "/garnet": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                },
              },
            },
          },
          "/jasper": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } },
                },
              },
            },
          },
          "/onyx": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      anyOf: [
                        { $ref: "#/components/schemas/Pepper" },
                        { type: "object", properties: { quartz: { enum: ["raven", "mango"] } } },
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
                          { $ref: "#/components/schemas/Pepper" },
                          { type: "object", properties: { quartz: { enum: ["raven", "mango"] } } },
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
              requestBody: {
                content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Umber" }, {}] } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Umber" }, {}] } } },
                },
              },
            },
          },
          "/example": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Zephyr" } } },
                },
              },
            },
          },
          "/egret": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          userId: { $ref: "#/components/schemas/Id" },
                          fennel: { $ref: "#/components/schemas/Id" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
          "/ginger": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          userId: { $ref: "#/components/schemas/Id" },
                          fennel: { $ref: "#/components/schemas/Id" },
                          hazel: { $ref: "#/components/schemas/Id" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
          "/iris": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          juniper: { $ref: "#/components/schemas/Address" },
                          kelp: { $ref: "#/components/schemas/Address", description: "Text 3" },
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
            Birch: { enum: ["cedar"] },
            Fable: { enum: ["harbor"] },
            Kestrel: {
              properties: {
                lagoon: { allOf: [{ $ref: "#/components/schemas/Maple" }, { enum: ["X", "Y", "Z"] }] },
                nectar: { allOf: [{ $ref: "#/components/schemas/Maple" }, { enum: ["X"] }] },
              },
            },
            Maple: { enum: ["X"] },
            Pepper: { type: "object", properties: { quartz: { type: "string", enum: ["raven"] } } },
            Umber: { properties: { velvet: { enum: ["willow"] } } },
            Zephyr: {
              properties: {
                acorn: { $ref: "#/components/schemas/Basil" },
                cobalt: { $ref: "#/components/schemas/Basil" },
              },
            },
            Basil: { properties: {} },
            Id: {},
            Address: { properties: { lilac: {} } },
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
            },
          },
          "/garnet": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                },
              },
            },
          },
          "/jasper": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } },
                },
              },
            },
          },
          "/onyx": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      anyOf: [
                        { $ref: "#/components/schemas/Pepper" },
                        { type: "object", properties: { quartz: { enum: ["raven", "mango"] } } },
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
                          { $ref: "#/components/schemas/Pepper" },
                          { type: "object", properties: { quartz: { enum: ["raven", "mango"] } } },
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
              requestBody: {
                content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Umber" }, {}] } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/Umber" }, {}] } } },
                },
              },
            },
          },
          "/example": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Zephyr" } } },
                },
              },
            },
          },
          "/egret": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          userId: { $ref: "#/components/schemas/Id" },
                          fennel: { $ref: "#/components/schemas/Id" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
          "/ginger": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          userId: { $ref: "#/components/schemas/Id" },
                          fennel: { $ref: "#/components/schemas/Id" },
                          hazel: { $ref: "#/components/schemas/Id" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
          "/iris": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          juniper: { $ref: "#/components/schemas/Address" },
                          kelp: { $ref: "#/components/schemas/Address", description: "Text 3" },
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
            Birch: { enum: ["cedar", "delta"] },
            Fable: { enum: ["harbor", "indigo"] },
            Kestrel: {
              properties: {
                lagoon: { allOf: [{ $ref: "#/components/schemas/Maple" }, { enum: ["X", "Y", "Z"] }] },
                nectar: { allOf: [{ $ref: "#/components/schemas/Maple" }, { enum: ["X"] }] },
              },
            },
            Maple: { enum: ["X", "Y", "Z"] },
            Pepper: { type: "object", properties: { quartz: { type: "string", enum: ["raven", "saffron"] } } },
            Umber: { properties: { velvet: { enum: ["willow", "yarrow"] } } },
            Zephyr: {
              properties: {
                acorn: { $ref: "#/components/schemas/Basil" },
                cobalt: { $ref: "#/components/schemas/Basil" },
              },
            },
            Basil: { properties: { dahlia: { type: "string" } } },
            Id: { pattern: "^[0-9]+$" },
            Address: { properties: { lilac: { pattern: "^[0-9]{5}$" } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/requestBody/content/application~1json/schema/enum/1", "add", "N", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema/enum/1", "add", "R", 1],
      ["paths/~1ember/post/requestBody/content/application~1json/schema/enum/1", "add", "N", 1],
      ["paths/~1garnet/get/responses/200/content/application~1json/schema/enum/1", "add", "R", 1],
      ["paths/~1jasper/post/responses/200/content/application~1json/schema/properties/lagoon/enum/1", "add", "R", 1],
      ["paths/~1jasper/post/responses/200/content/application~1json/schema/properties/lagoon/enum/2", "add", "R", 1],
      [
        "paths/~1timber/post/requestBody/content/application~1json/schema/oneOf/0/properties/velvet/enum/1",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1timber/post/responses/200/content/application~1json/schema/oneOf/0/properties/velvet/enum/1",
        "add",
        "R",
        1,
      ],
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/acorn/properties/dahlia",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/cobalt/properties/dahlia",
        "add",
        "N",
        1,
      ],
      ["paths/~1egret/get/responses/200/content/application~1json/schema/properties/userId/pattern", "add", "N", 1],
      ["paths/~1egret/get/responses/200/content/application~1json/schema/properties/fennel/pattern", "add", "N", 1],
      ["paths/~1ginger/get/responses/200/content/application~1json/schema/properties/userId/pattern", "add", "N", 1],
      ["paths/~1ginger/get/responses/200/content/application~1json/schema/properties/fennel/pattern", "add", "N", 1],
      ["paths/~1ginger/get/responses/200/content/application~1json/schema/properties/hazel/pattern", "add", "N", 1],
      [
        "paths/~1iris/get/responses/200/content/application~1json/schema/properties/juniper/properties/lilac/pattern",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1iris/get/responses/200/content/application~1json/schema/properties/kelp/properties/lilac/pattern",
        "add",
        "N",
        1,
      ],
      ["components/schemas/Birch/enum/1", "add", "R", 1],
      ["components/schemas/Fable/enum/1", "add", "R", 1],
      ["components/schemas/Kestrel/properties/lagoon/enum/1", "add", "R", 1],
      ["components/schemas/Kestrel/properties/lagoon/enum/2", "add", "R", 1],
      ["components/schemas/Maple/enum/1", "add", "R", 1],
      ["components/schemas/Maple/enum/2", "add", "R", 1],
      ["components/schemas/Pepper/properties/quartz/enum/1", "add", "R", 1],
      ["components/schemas/Umber/properties/velvet/enum/1", "add", "R", 1],
      ["components/schemas/Basil/properties/dahlia", "add", "N", 1],
      ["components/schemas/Id/pattern", "add", "N", 1],
      ["components/schemas/Address/properties/lilac/pattern", "add", "N", 1],
      [
        "paths/~1onyx/post/requestBody/content/application~1json/schema/anyOf/0/properties/quartz/enum/1",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1onyx/post/responses/200/content/application~1json/schema/anyOf/0/properties/quartz/enum/1",
        "add",
        "R",
        1,
      ],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-027",
    title: "schema component `amber`",
    covers: ["cmx:libopenapi:what-changed/model/document_test.go::TestCompareDocuments_OpenAPI_AddComponents"],
    docs: [{ openapi: 3.1 }, { openapi: 3.1, components: { schemas: { amber: { type: "int" } } } }],
    expect: [["components/schemas/amber", "add", "U", 1]],
  },
  {
    id: "AD-REFS-COMPONENTS-028",
    title: "`description` from `Text 1` to `Text 3` in schema component `amber` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/document_test.go::TestCompareDocuments_OpenAPI_ModifyComponents"],
    docs: [
      {
        openapi: 3.1,
        components: { schemas: { amber: { description: "Text 1" }, "Text 2": { description: "Text 2" } } },
      },
      {
        openapi: 3.1,
        components: { schemas: { amber: { description: "Text 3" }, "Text 2": { description: "Text 4" } } },
      },
    ],
    expect: [
      ["components/schemas/amber/description", "replace", "U", 1],
      ["components/schemas/Text 2/description", "replace", "U", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-029",
    title: "anyOf schema in schema component `Birch` (+3 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_composition_wrap_test.go::TestCompareSchemas_ReferencedObjectWrappedMatchesInline#2",
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_RefToInline_RequiredAdded#1",
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_RefToInline_RequiredAdded#2",
    ],
    notes: ["RC-conv-unused-components-unclassified"],
    docs: [
      {
        openapi: "3.1.0",
        components: {
          schemas: {
            Amber: { properties: {} },
            Birch: { $ref: "#/components/schemas/Amber" },
            Cedar: { type: "object", required: ["id"], properties: { id: { type: "string" } } },
            Delta: { type: "object", properties: { name: { type: "string" } } },
            OK: { $ref: "#/components/schemas/Delta" },
            Ember: {},
          },
        },
      },
      {
        openapi: "3.1.0",
        components: {
          schemas: {
            Amber: { properties: {} },
            Birch: { anyOf: [{ $ref: "#/components/schemas/Amber" }, { type: "null" }] },
            Cedar: {
              anyOf: [{ type: "object", required: ["id"], properties: { id: { type: "string" } } }, { type: "null" }],
            },
            Delta: { type: "object", properties: { name: { type: "string" } } },
            OK: { type: "object", properties: { name: { type: "string" } }, required: ["name"] },
            Ember: { required: ["name"] },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/Birch/anyOf/1", "add", "U", 1],
      ["components/schemas/Cedar/anyOf/1", "add", "U", 1],
      ["components/schemas/OK/required/0", "add", "U", 1],
      ["components/schemas/Ember/required/0", "add", "U", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-030",
    title: "property `ember` to `birch` in schema component `Amber` (+6 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_composition_wrap_test.go::TestCompareSchemas_WrapWithCircularRefBranchIsHandled",
    ],
    notes: ["RC-harness-empty-expectation"],
    docs: [
      {
        openapi: "3.1.0",
        components: {
          schemas: {
            Amber: {
              properties: {
                birch: { type: "object", required: ["cedar"], properties: { cedar: { type: "integer" } } },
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
            Amber: { properties: { birch: { oneOf: [{ $ref: "#/components/schemas/Delta" }, { type: "null" }] } } },
            Delta: {
              type: "object",
              required: ["cedar"],
              properties: { cedar: { type: "integer" }, ember: { $ref: "#/components/schemas/Delta" } },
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
      ["components/schemas/Amber/properties/birch/oneOf/0/properties/ember", "add", "N", 1],
      ["components/schemas/Amber/properties/birch/oneOf/1", "add", "B", 1],
      ["components/schemas/Delta", "add", "N", 1],
      [
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/birch/oneOf/0/properties/ember",
        "add",
        "N",
        1,
      ],
      ["paths/~1x/post/requestBody/content/application~1json/schema/properties/birch/oneOf/1", "add", "N", 1],
      [
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/birch/oneOf/0/properties/ember",
        "add",
        "N",
        1,
      ],
      ["paths/~1x/get/responses/200/content/application~1json/schema/properties/birch/oneOf/1", "add", "B", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-031",
    title: "possible value `3` to `birch.cedar` in schema component `Amber` (+3 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_composition_wrap_test.go::TestCompareSchemas_WrappedRefWithInnerWideningSurfacesNonBreakingChange",
    ],
    docs: [
      {
        openapi: "3.1.0",
        components: {
          schemas: {
            Amber: {
              properties: {
                birch: {
                  type: ["object", "null"],
                  required: ["cedar"],
                  properties: { cedar: { type: "integer", enum: [1, 2] } },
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
            Birch: { type: "object", required: ["cedar"], properties: { cedar: { type: "integer", enum: [1, 2, 3] } } },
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
      ["components/schemas/Amber/properties/birch/properties/cedar/enum/2", "add", "R", 1],
      ["components/schemas/Birch", "add", "N", 1],
      [
        "paths/~1x/post/requestBody/content/application~1json/schema/properties/birch/properties/cedar/enum/2",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1x/get/responses/200/content/application~1json/schema/properties/birch/properties/cedar/enum/2",
        "add",
        "R",
        1,
      ],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-032",
    title: "schema component `Amber` to `Birch`",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_CheckRefChangeCircular_HackIndex#1",
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_CheckRefChangeCircular_HackIndex#2",
    ],
    docs: [
      {
        openapi: 3,
        components: { schemas: { Amber: { type: "int" }, OK: { $ref: "#/components/schemas/Amber" } } },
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
        components: { schemas: { Birch: { type: "int" }, OK: { $ref: "#/components/schemas/Birch" } } },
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
    expect: [["components/schemas", "rename", "A", 1]],
  },
  {
    id: "AD-REFS-COMPONENTS-033",
    title: "schema component `Amber` to `Birch` (+6 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_CheckRefChangeCircular_HackIndex_LeftToRight",
    ],
    docs: [
      {
        openapi: 3,
        components: { schemas: { Amber: { type: "int" }, OK: { $ref: "#/components/schemas/OK" } } },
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
        components: { schemas: { Birch: { type: "int" }, OK: { type: "string" } } },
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
      ["components/schemas", "rename", "U", 1],
      ["components/schemas/OK/$ref", "remove", "U", 1],
      ["components/schemas/OK/type", "add", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/$ref", "remove", "U", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/type", "add", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/$ref", "remove", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/type", "add", "N", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-034",
    title: "schema component `Amber` to `Birch` (+6 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_CheckRefChangeCircular_HackIndex_RightToLeft",
    ],
    docs: [
      {
        openapi: 3,
        components: { schemas: { Amber: { type: "int" }, OK: { type: "string" } } },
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
        components: { schemas: { Birch: { type: "int" }, OK: { $ref: "#/components/schemas/OK" } } },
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
      ["components/schemas", "rename", "U", 1],
      ["components/schemas/OK/type", "remove", "B", 1],
      ["components/schemas/OK/$ref", "add", "U", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/type", "remove", "N", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/$ref", "add", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/type", "remove", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/$ref", "add", "U", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-035",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_CheckRefChangeCircular_Right"],
    docs: [
      {
        openapi: 3,
        components: { schemas: { OK: { $ref: "#/components/schemas/OK" } } },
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
        components: { schemas: { OK: { $ref: "#/components/schemas/OK" } } },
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
    id: "AD-REFS-COMPONENTS-036",
    title: "schema component `Amber` to `Birch` (+3 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_CheckRefChange_HackIndex_LeftToRight#1",
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_CheckRefChange_HackIndex_LeftToRight#2",
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_CheckRefChange_HackIndex_RightToLeft#1",
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_CheckRefChange_HackIndex_RightToLeft#2",
    ],
    docs: [
      {
        openapi: 3,
        components: { schemas: { Amber: { type: "int" }, OK: { type: "string" } } },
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
        components: { schemas: { Birch: { type: "int" }, OK: { $ref: "#/components/schemas/Birch" } } },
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
      ["components/schemas", "rename", "U", 1],
      ["components/schemas/OK/type", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/type", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-037",
    title: "schema component `Amber` to `Birch` (+3 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_CheckRefChange_HackIndex_LeftToRight#3",
    ],
    docs: [
      {
        openapi: 3,
        components: { schemas: { Amber: { type: "int" }, OK: { $ref: "#/components/schemas/Amber" } } },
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
        components: { schemas: { Birch: { type: "int" }, OK: { type: "string" } } },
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
      ["components/schemas", "rename", "A", 1],
      ["components/schemas/OK/type", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/type", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-038",
    title: "`$dynamicRef` `#birch` in schema component `Amber` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_DynamicRef_Added"],
    notes: ["RC-harness-wrapper-dual-usage"],
    docs: [
      {
        openapi: "3.1.0",
        components: { schemas: { Amber: {} } },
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
        components: { schemas: { Amber: { $dynamicRef: "#birch" } } },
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
      ["components/schemas/Amber/$dynamicRef", "add", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/$dynamicRef", "add", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/$dynamicRef", "add", "N", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-039",
    title: "`$dynamicRef` from `#birch` to `#cedar` in schema component `Amber` (+2 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_DynamicRef_ConfigurableBreakingRules#1",
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_DynamicRef_ConfigurableBreakingRules#2",
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_DynamicRef_Modified",
    ],
    docs: [
      {
        openapi: "3.1.0",
        components: { schemas: { Amber: { $dynamicRef: "#birch" } } },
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
        components: { schemas: { Amber: { $dynamicRef: "#cedar" } } },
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
      ["components/schemas/Amber/$dynamicRef", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/$dynamicRef", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/$dynamicRef", "replace", "B", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-040",
    title: "`$dynamicRef` `#birch` in schema component `Amber` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_DynamicRef_Removed"],
    docs: [
      {
        openapi: "3.1.0",
        components: { schemas: { Amber: { $dynamicRef: "#birch" } } },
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
        components: { schemas: { Amber: {} } },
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
      ["components/schemas/Amber/$dynamicRef", "remove", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/$dynamicRef", "remove", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/$dynamicRef", "remove", "B", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-041",
    title: "no change",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_Identical_Ref",
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_RefIgnore",
    ],
    docs: [
      {
        openapi: 3,
        components: { schemas: { Amber: {}, OK: { $ref: "#/components/schemas/Amber" } } },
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
        components: { schemas: { Amber: {}, OK: { $ref: "#/components/schemas/Amber" } } },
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
    id: "AD-REFS-COMPONENTS-042",
    title: "type definition from `string` to `int` in schema component `OK` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_InlineToRef"],
    docs: [
      {
        openapi: 3,
        components: { schemas: { Amber: { type: "int" }, OK: { type: "string" } } },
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
        components: { schemas: { Amber: { type: "int" }, OK: { $ref: "#/components/schemas/Amber" } } },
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
      ["components/schemas/OK/type", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/type", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-043",
    title: "type definition from `int` to `string` in schema component `OK` (+2 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_PropertyRefChange_Fail",
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_RefToInline",
    ],
    docs: [
      {
        openapi: 3,
        components: { schemas: { Amber: { type: "int" }, OK: { $ref: "#/components/schemas/Amber" } } },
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
        components: { schemas: { Amber: { type: "int" }, OK: { type: "string" } } },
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
      ["components/schemas/OK/type", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/type", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-044",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_PropertyRefChange_Identical"],
    docs: [
      {
        openapi: 3,
        components: { schemas: { Amber: { type: "int" }, OK: { $ref: "#/components/schemas/Amber" } } },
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
        components: { schemas: { Amber: { type: "int" }, OK: { type: "int" } } },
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
    id: "AD-REFS-COMPONENTS-045",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_PropertyRefChange_IdenticalReverse"],
    docs: [
      {
        openapi: 3,
        components: { schemas: { Amber: { type: "int" }, OK: { type: "int" } } },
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
        components: { schemas: { Amber: { type: "int" }, OK: { $ref: "#/components/schemas/Amber" } } },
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
    id: "AD-REFS-COMPONENTS-046",
    title: "type definition from `int` to `string` in schema component `OK` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_RefChanged"],
    docs: [
      {
        openapi: 3,
        components: {
          schemas: { Amber: { type: "int" }, Birch: { type: "string" }, OK: { $ref: "#/components/schemas/Amber" } },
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
          schemas: { Amber: { type: "int" }, Birch: { type: "string" }, OK: { $ref: "#/components/schemas/Birch" } },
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
      ["components/schemas/OK/type", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/type", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-047",
    title: "property `birch` in schema component `OK` (+5 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_RefToInline_CircularStopsAtRef#1"],
    docs: [
      {
        openapi: "3.1.0",
        components: {
          schemas: {
            Amber: { type: "object", properties: { birch: { $ref: "#/components/schemas/Amber" } } },
            OK: { $ref: "#/components/schemas/Amber" },
          },
        },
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
        components: {
          schemas: {
            Amber: { type: "object", properties: { birch: { $ref: "#/components/schemas/Amber" } } },
            OK: { type: "object", required: ["birch"] },
          },
        },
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
    expect: [
      ["components/schemas/OK/properties/birch", "remove", "R", 1],
      ["components/schemas/OK/required/0", "add", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/properties/birch", "remove", "R", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/required/0", "add", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/properties/birch", "remove", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/required/0", "add", "N", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-048",
    title: "required status from `birch` in schema component `OK` (+5 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_RefToInline_CircularStopsAtRef#2"],
    docs: [
      {
        openapi: "3.1.0",
        components: {
          schemas: {
            Amber: { type: "object", properties: { birch: { $ref: "#/components/schemas/Amber" } } },
            OK: { type: "object", required: ["birch"] },
          },
        },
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
        components: {
          schemas: {
            Amber: { type: "object", properties: { birch: { $ref: "#/components/schemas/Amber" } } },
            OK: { $ref: "#/components/schemas/Amber" },
          },
        },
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
    expect: [
      ["components/schemas/OK/required/0", "remove", "R", 1],
      ["components/schemas/OK/properties/birch", "add", "N", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/required/0", "remove", "N", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/properties/birch", "add", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/required/0", "remove", "R", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/properties/birch", "add", "N", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-049",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_RefToInline_IdenticalCopy"],
    docs: [
      {
        openapi: "3.1.0",
        components: {
          schemas: {
            Amber: { type: "object", properties: { name: { type: "string" } } },
            OK: { $ref: "#/components/schemas/Amber" },
          },
        },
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
        components: {
          schemas: {
            Amber: { type: "object", properties: { name: { type: "string" } } },
            OK: { type: "object", properties: { name: { type: "string" } } },
          },
        },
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
    expect: [],
  },
  {
    id: "AD-REFS-COMPONENTS-050",
    title: "required status from `name` in schema component `OK` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_RefToInline_RequiredAdded#4"],
    notes: ["RC-conv-unused-components-unclassified"],
    docs: [
      {
        openapi: "3.1.0",
        components: {
          schemas: {
            Amber: { type: "object", properties: { name: { type: "string" } } },
            OK: { type: "object", properties: { name: { type: "string" } }, required: ["name"] },
            Birch: { required: ["name"] },
          },
        },
      },
      {
        openapi: "3.1.0",
        components: {
          schemas: {
            Amber: { type: "object", properties: { name: { type: "string" } } },
            OK: { $ref: "#/components/schemas/Amber" },
            Birch: {},
          },
        },
      },
    ],
    expect: [
      ["components/schemas/OK/required/0", "remove", "U", 1],
      ["components/schemas/Birch/required/0", "remove", "U", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-051",
    title: "required status to `amber.name` in schema component `Birch` (+2 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_RefToInline_UnrelatedCircularReference",
    ],
    docs: [
      {
        openapi: 3,
        components: {
          schemas: {
            Amber: { type: "object", properties: { name: { type: "string" } } },
            Birch: { properties: { amber: { $ref: "#/components/schemas/Amber" } } },
            A: { properties: { b: { $ref: "#/components/schemas/B" } } },
            B: { properties: { a: { $ref: "#/components/schemas/A" } } },
          },
        },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
            },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
              },
            },
          },
        },
      },
      {
        openapi: 3,
        components: {
          schemas: {
            Amber: { type: "object", properties: { name: { type: "string" } } },
            Birch: {
              properties: { amber: { type: "object", properties: { name: { type: "string" } }, required: ["name"] } },
            },
            A: { properties: { b: { $ref: "#/components/schemas/B" } } },
            B: { properties: { a: { $ref: "#/components/schemas/A" } } },
          },
        },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
            },
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/schemas/Birch/properties/amber/required/0", "add", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/properties/amber/required/0", "add", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/properties/amber/required/0", "add", "N", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-052",
    title: "required status to `name` in schema component `OK` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_RefWithSiblings_StopsAtRef#1"],
    docs: [
      {
        openapi: "3.1.0",
        components: { schemas: { Amber: {}, OK: { $ref: "#/components/schemas/Amber" } } },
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
        components: { schemas: { Amber: {}, OK: { $ref: "#/components/schemas/Amber", required: ["name"] } } },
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
    expect: [
      ["components/schemas/OK/required/0", "add", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/required/0", "add", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/required/0", "add", "N", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-053",
    title: "required status from `name` in schema component `OK` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/schema_test.go::TestCompareSchemas_RefWithSiblings_StopsAtRef#2"],
    docs: [
      {
        openapi: "3.1.0",
        components: {
          schemas: {
            Amber: { properties: { name: {} } },
            OK: { $ref: "#/components/schemas/Amber", required: ["name"] },
          },
        },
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
        components: { schemas: { Amber: { properties: { name: {} } }, OK: { $ref: "#/components/schemas/Amber" } } },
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
    expect: [
      ["components/schemas/OK/required/0", "remove", "R", 1],
      ["paths/~1x/post/requestBody/content/application~1json/schema/required/0", "remove", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/required/0", "remove", "R", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-054",
    title: "property `indigo` to `delta` in Response 200 content (application/json) (+3 more)",
    covers: [
      "cmx:libopenapi:what-changed/reports/summary_test.go::TestOverallReportOmitsEmptyReferenceOwners#1",
      "cmx:libopenapi:what-changed/reports/summary_test.go::TestOverallReportOmitsEmptyReferenceOwners#2",
      "cmx:oasdiff:diff/schema_component_test.go::TestSchemaDiff_ComponentName",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } },
                },
              },
            },
          },
          "/example": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          delta: { $ref: "#/components/schemas/Ember" },
                          fable: { $ref: "#/components/schemas/Ember" },
                          garnet: { properties: {} },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: { enum: ["cedar"] }, Ember: { properties: {} } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 1",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } },
                },
              },
            },
          },
          "/example": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          delta: { $ref: "#/components/schemas/Ember" },
                          fable: { $ref: "#/components/schemas/Ember" },
                          garnet: { properties: { harbor: { type: "string" } } },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: { enum: ["cedar"] }, Ember: { properties: { indigo: { type: "string" } } } } },
      },
    ],
    expect: [
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/delta/properties/indigo",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/fable/properties/indigo",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/garnet/properties/harbor",
        "add",
        "N",
        1,
      ],
      ["components/schemas/Ember/properties/indigo", "add", "N", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-055",
    title: "property `description` in Response 200 content (application/json) (+13 more)",
    covers: [
      "cmx:libopenapi:what-changed/what_changed_test.go::TestCacheCollisionSelfReference",
      "cmx:oasdiff:checker/shared_schema_test.go::TestSharedSchemaRequiredByAnotherReference",
      "cmx:oasdiff:data/cases::shared-schema/nested-shared-schema-counts-every-property",
      "cmx:oasdiff:diff/diff_test.go::TestCircularSchema_SameCycleNoDiff",
      "oasdiff:response-required-property-removed",
      "oasdiff:response-property-pattern-added",
    ],
    notes: ["RC-harness-empty-expectation", "RC-harness-diff-report-structure"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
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
                        properties: {
                          fable: { allOf: [{ $ref: "#/components/schemas/Address" }] },
                          garnet: { allOf: [{ $ref: "#/components/schemas/Address" }, { required: ["harbor"] }] },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
          "/example": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          p: { $ref: "#/components/schemas/Indigo" },
                          q: { $ref: "#/components/schemas/Indigo" },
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
              additionalProperties: false,
              properties: { cedar: { items: { $ref: "#/components/schemas/Birch" } } },
              required: ["id", "name"],
            },
            Address: { properties: { harbor: { type: "string" } } },
            Indigo: {
              properties: { a: { $ref: "#/components/schemas/Jasper" }, b: { $ref: "#/components/schemas/Jasper" } },
            },
            Jasper: { properties: { id: {} } },
            Kestrel: {
              properties: {
                lagoon: { $ref: "#/components/schemas/Kestrel" },
                maple: { items: { $ref: "#/components/schemas/Kestrel" } },
              },
            },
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
                "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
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
                        properties: {
                          fable: { allOf: [{ $ref: "#/components/schemas/Address" }] },
                          garnet: { allOf: [{ $ref: "#/components/schemas/Address" }, { required: ["harbor"] }] },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
          "/example": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          p: { $ref: "#/components/schemas/Indigo" },
                          q: { $ref: "#/components/schemas/Indigo" },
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
              additionalProperties: false,
              properties: {
                cedar: { items: { $ref: "#/components/schemas/Birch" } },
                description: { type: "string" },
                delta: { type: "object" },
              },
              required: ["id", "name", "description"],
            },
            Address: { properties: {} },
            Indigo: {
              properties: { a: { $ref: "#/components/schemas/Jasper" }, b: { $ref: "#/components/schemas/Jasper" } },
            },
            Jasper: { properties: { id: { pattern: "^[0-9]+$" } } },
            Kestrel: {
              properties: {
                lagoon: { $ref: "#/components/schemas/Kestrel" },
                maple: { items: { $ref: "#/components/schemas/Kestrel" } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/responses/200/content/application~1json/schema/properties/description", "add", "B", 1],
      ["paths/~1amber/get/responses/200/content/application~1json/schema/properties/delta", "add", "B", 1],
      ["paths/~1amber/get/responses/200/content/application~1json/schema/required/2", "add", "N", 1],
      [
        "paths/~1ember/get/responses/200/content/application~1json/schema/properties/fable/properties/harbor",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1ember/get/responses/200/content/application~1json/schema/properties/garnet/properties/harbor",
        "remove",
        "B",
        1,
      ],
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/p/properties/a/properties/id/pattern",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/p/properties/b/properties/id/pattern",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/q/properties/a/properties/id/pattern",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/q/properties/b/properties/id/pattern",
        "add",
        "N",
        1,
      ],
      ["components/schemas/Birch/properties/description", "add", "B", 1],
      ["components/schemas/Birch/properties/delta", "add", "B", 1],
      ["components/schemas/Birch/required/2", "add", "N", 1],
      ["components/schemas/Address/properties/harbor", "remove", "N", 1],
      ["components/schemas/Jasper/properties/id/pattern", "add", "N", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-056",
    title:
      "document metadata (info.paths./amber.get.responses.200.content.application/json.schema.properties.Birch.description) from `Text 2` to `Text 3`",
    covers: ["cmx:libopenapi:what-changed/what_changed_test.go::TestCheckExplodedFileCheck_IdenticalRefNames"],
    docs: [
      {
        openapi: "3.1.0",
        info: {
          version: "1.0.0",
          title: "Text 1",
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
      },
      {
        openapi: "3.1.0",
        info: {
          version: "1.0.0",
          title: "Text 1",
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
      },
    ],
    expect: [
      [
        "info/paths/~1amber/get/responses/200/content/application~1json/schema/properties/Birch/description",
        "replace",
        "A",
        1,
      ],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-057",
    title: "type definition of `birch.name` from `string` to `integer` in schema component `Amber`",
    covers: [
      "cmx:libopenapi:what-changed/what_changed_test.go::TestCompareOpenAPIDocuments_UnrelatedCircularReference",
    ],
    notes: ["RC-conv-unused-components-unclassified"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: {},
        components: {
          schemas: {
            Amber: { properties: { birch: { properties: { name: { type: "string" } } } } },
            A: { properties: { c: { $ref: "#/components/schemas/C" } } },
            B: { properties: { a: { $ref: "#/components/schemas/A" } } },
            C: { properties: { a: { $ref: "#/components/schemas/A" } } },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: {},
        components: {
          schemas: {
            Amber: { properties: { birch: { properties: { name: { type: "integer" } } } } },
            A: { properties: { c: { $ref: "#/components/schemas/C" } } },
            B: { properties: { a: { $ref: "#/components/schemas/A" } } },
            C: { properties: { a: { $ref: "#/components/schemas/A" } } },
          },
        },
      },
    ],
    expect: [["components/schemas/Amber/properties/birch/properties/name/type", "replace", "U", 1]],
  },
  {
    id: "AD-REFS-COMPONENTS-058",
    title: "no change",
    covers: ["cmx:openapitools:OpenApiCompareTest.java::externalRefsThatResolveStillCompare"],
    notes: ["HA-openapitools-noop-or-render-only"],
    docs: [
      { openapi: "3.0.3", info: { title: "Text 1", version: "1.0.0" }, paths: {} },
      { openapi: "3.0.3", info: { title: "Text 1", version: "1.0.0" }, paths: {} },
    ],
    expect: [],
  },
  {
    id: "AD-REFS-COMPONENTS-059",
    title: "required status from `birch` in Response 200 content (text/plain) (+11 more)",
    covers: ["cmx:openapitools:RecursiveSchemaTest.java::testDiffDifferent"],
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
                  content: { "text/plain": { schema: { $ref: "#/components/schemas/B" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            B: {
              required: ["birch"],
              properties: {
                birch: { type: "string" },
                cedar: { $ref: "#/components/schemas/B" },
                delta: { allOf: [{ $ref: "#/components/schemas/B" }] },
                ember: { oneOf: [{ $ref: "#/components/schemas/B" }] },
                fable: { anyOf: [{ $ref: "#/components/schemas/B" }] },
                garnet: { items: { $ref: "#/components/schemas/B" } },
              },
            },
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
                  content: { "text/plain": { schema: { $ref: "#/components/schemas/B" } } },
                },
              },
            },
          },
        },
        components: { schemas: { B: { properties: { garnet: { items: { $ref: "#/components/schemas/B" } } } } } },
      },
    ],
    expect: [
      ["paths/~1amber/get/responses/200/content/text~1plain/schema/required/0", "remove", "B", 1],
      ["paths/~1amber/get/responses/200/content/text~1plain/schema/properties/birch", "remove", "B", 1],
      ["paths/~1amber/get/responses/200/content/text~1plain/schema/properties/cedar", "remove", "N", 1],
      ["paths/~1amber/get/responses/200/content/text~1plain/schema/properties/delta", "remove", "N", 1],
      ["paths/~1amber/get/responses/200/content/text~1plain/schema/properties/ember", "remove", "N", 1],
      ["paths/~1amber/get/responses/200/content/text~1plain/schema/properties/fable", "remove", "N", 1],
      ["components/schemas/B/required/0", "remove", "B", 1],
      ["components/schemas/B/properties/birch", "remove", "B", 1],
      ["components/schemas/B/properties/cedar", "remove", "N", 1],
      ["components/schemas/B/properties/delta", "remove", "N", 1],
      ["components/schemas/B/properties/ember", "remove", "N", 1],
      ["components/schemas/B/properties/fable", "remove", "N", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-060",
    title: "required status from `birch` in Response 200 content (text/plain) (+24 more)",
    covers: ["cmx:openapitools:RecursiveSchemaTest.java::testDiffDifferentCyclic"],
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
                  content: { "text/plain": { schema: { $ref: "#/components/schemas/B" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            B: {
              type: "object",
              required: ["birch"],
              properties: {
                message: { type: "string" },
                birch: { type: "string" },
                cedar: { $ref: "#/components/schemas/B" },
                delta: { allOf: [{ $ref: "#/components/schemas/B" }] },
                ember: { oneOf: [{ $ref: "#/components/schemas/B" }] },
                fable: { anyOf: [{ $ref: "#/components/schemas/B" }] },
                garnet: { type: "array", items: { $ref: "#/components/schemas/B" } },
              },
            },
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
                  content: { "text/plain": { schema: { $ref: "#/components/schemas/B" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            B: {
              type: "object",
              properties: {
                message: { type: "string" },
                garnet: { type: "array", items: { $ref: "#/components/schemas/C" } },
              },
            },
            C: {
              type: "object",
              properties: {
                message: { type: "string" },
                garnet: { type: "array", items: { $ref: "#/components/schemas/B" } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/responses/200/content/text~1plain/schema/required/0", "remove", "B", 1],
      ["paths/~1amber/get/responses/200/content/text~1plain/schema/properties/birch", "remove", "B", 1],
      ["paths/~1amber/get/responses/200/content/text~1plain/schema/properties/cedar", "remove", "N", 1],
      ["paths/~1amber/get/responses/200/content/text~1plain/schema/properties/delta", "remove", "N", 1],
      ["paths/~1amber/get/responses/200/content/text~1plain/schema/properties/ember", "remove", "N", 1],
      ["paths/~1amber/get/responses/200/content/text~1plain/schema/properties/fable", "remove", "N", 1],
      [
        "paths/~1amber/get/responses/200/content/text~1plain/schema/properties/garnet/items/required/0",
        "remove",
        "B",
        1,
      ],
      [
        "paths/~1amber/get/responses/200/content/text~1plain/schema/properties/garnet/items/properties/birch",
        "remove",
        "B",
        1,
      ],
      [
        "paths/~1amber/get/responses/200/content/text~1plain/schema/properties/garnet/items/properties/cedar",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1amber/get/responses/200/content/text~1plain/schema/properties/garnet/items/properties/delta",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1amber/get/responses/200/content/text~1plain/schema/properties/garnet/items/properties/ember",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1amber/get/responses/200/content/text~1plain/schema/properties/garnet/items/properties/fable",
        "remove",
        "N",
        1,
      ],
      ["components/schemas/B/required/0", "remove", "B", 1],
      ["components/schemas/B/properties/birch", "remove", "B", 1],
      ["components/schemas/B/properties/cedar", "remove", "N", 1],
      ["components/schemas/B/properties/delta", "remove", "N", 1],
      ["components/schemas/B/properties/ember", "remove", "N", 1],
      ["components/schemas/B/properties/fable", "remove", "N", 1],
      ["components/schemas/B/properties/garnet/items/required/0", "remove", "B", 1],
      ["components/schemas/B/properties/garnet/items/properties/birch", "remove", "B", 1],
      ["components/schemas/B/properties/garnet/items/properties/cedar", "remove", "N", 1],
      ["components/schemas/B/properties/garnet/items/properties/delta", "remove", "N", 1],
      ["components/schemas/B/properties/garnet/items/properties/ember", "remove", "N", 1],
      ["components/schemas/B/properties/garnet/items/properties/fable", "remove", "N", 1],
      ["components/schemas/C", "add", "N", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-061",
    title: "no change",
    covers: ["cmx:openapitools:RecursiveSchemaTest.java::testDiffSame"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {},
        components: {
          schemas: {
            B: {
              properties: {
                amber: { allOf: [{ $ref: "#/components/schemas/B" }] },
                birch: { oneOf: [{ $ref: "#/components/schemas/B" }] },
                cedar: { anyOf: [{ $ref: "#/components/schemas/B" }] },
                delta: { items: {} },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {},
        components: {
          schemas: {
            B: {
              properties: {
                amber: { allOf: [{ $ref: "#/components/schemas/B" }] },
                birch: { oneOf: [{ $ref: "#/components/schemas/B" }] },
                cedar: { anyOf: [{ $ref: "#/components/schemas/B" }] },
                delta: { items: {} },
              },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-REFS-COMPONENTS-062",
    title: "no change",
    covers: ["cmx:openapitools:ReferenceDiffCacheTest.java::testDiffSame"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            post: { requestBody: { $ref: "#/components/requestBodies/Amber" }, responses: {} },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } },
                },
              },
            },
          },
          "/amber/birch": {
            get: {
              parameters: [{ name: "cedar", in: "query", schema: { items: { enum: ["delta"] } } }],
              responses: {},
              security: [{ ember: [] }],
            },
          },
        },
        components: {
          requestBodies: {
            Amber: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
          },
          schemas: {
            Amber: {},
            Fable: {},
            Garnet: {
              oneOf: [{ $ref: "#/components/schemas/Fable" }, {}, {}],
              discriminator: { propertyName: "harbor" },
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            post: { requestBody: { $ref: "#/components/requestBodies/Amber" }, responses: {} },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } },
                },
              },
            },
          },
          "/amber/birch": {
            get: {
              parameters: [{ name: "cedar", in: "query", schema: { items: { enum: ["delta"] } } }],
              responses: {},
              security: [{ ember: [] }],
            },
          },
        },
        components: {
          requestBodies: {
            Amber: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
          },
          schemas: {
            Amber: {},
            Fable: {},
            Garnet: {
              oneOf: [{ $ref: "#/components/schemas/Fable" }, {}, {}],
              discriminator: { propertyName: "harbor" },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-REFS-COMPONENTS-063",
    title: "property `birch` in Response 200 content (text/plain) (+5 more)",
    covers: [
      "cmx:openapitools:output/AsciidocRenderTest.java::renderDoesNotCauseStackOverflowWithRecursiveDefinitions",
      "cmx:openapitools:output/MarkdownRenderTest.java::renderDoesNotCauseStackOverflowWithRecursiveDefinitions",
    ],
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
                  content: { "text/plain": { schema: { $ref: "#/components/schemas/A" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            A: { properties: { birch: { $ref: "#/components/schemas/B" } } },
            B: { properties: { birch: { $ref: "#/components/schemas/A" } } },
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
                  content: { "text/plain": { schema: { $ref: "#/components/schemas/A" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            A: { properties: { cedar: { $ref: "#/components/schemas/B" } } },
            B: { properties: { cedar: { $ref: "#/components/schemas/A" } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/responses/200/content/text~1plain/schema/properties/birch", "remove", "N", 1],
      ["paths/~1amber/get/responses/200/content/text~1plain/schema/properties/cedar", "add", "N", 1],
      ["components/schemas/A/properties/birch", "remove", "N", 1],
      ["components/schemas/A/properties/cedar", "add", "N", 1],
      ["components/schemas/B/properties/birch", "remove", "N", 1],
      ["components/schemas/B/properties/cedar", "add", "N", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-064",
    title: "required status from `id` in Response 200 content (application/json) (+3 more)",
    covers: [
      "cmx:oasdiff:checker/check_response_property_became_optional_test.go::TestResponsePropertyBecameOptionalCheck_ExternalRef",
      "oasdiff:response-property-became-optional",
    ],
    notes: ["RC-conv-response-risky-tier"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/pets": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { required: ["id", "name"], properties: { id: {} } } } },
                },
              },
            },
          },
          "/pets/{birch}": {
            get: {
              responses: {
                "200": {
                  description: "Text 3",
                  content: {
                    "application/json": {
                      schema: { $ref: "#/paths/~1pets/get/responses/200/content/application~1json/schema" },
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
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/pets": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        required: ["name"],
                        properties: { id: {}, cedar: { type: "string", description: "Text 4" } },
                      },
                    },
                  },
                },
              },
            },
          },
          "/pets/{birch}": {
            get: {
              responses: {
                "200": {
                  description: "Text 3",
                  content: {
                    "application/json": {
                      schema: { $ref: "#/paths/~1pets/get/responses/200/content/application~1json/schema" },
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
      ["paths/~1pets/get/responses/200/content/application~1json/schema/required/0", "remove", "R", 1],
      ["paths/~1pets/get/responses/200/content/application~1json/schema/properties/cedar", "add", "N", 1],
      ["paths/~1pets~1{birch}/get/responses/200/content/application~1json/schema/required/0", "remove", "R", 1],
      ["paths/~1pets~1{birch}/get/responses/200/content/application~1json/schema/properties/cedar", "add", "N", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-065",
    title: "property `ember` to `amber` in Response 200 content (application/json) (+2 more)",
    covers: [
      "cmx:oasdiff:checker/shared_schema_test.go::TestSharedSchemaReachedThroughARefIntoAComponentIsNamedAfterIt",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/example": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: { $ref: "#/components/schemas/Birch/properties/cedar" },
                          delta: { $ref: "#/components/schemas/Birch/properties/cedar" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: { properties: { cedar: { properties: {} } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/example": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: { $ref: "#/components/schemas/Birch/properties/cedar" },
                          delta: { $ref: "#/components/schemas/Birch/properties/cedar" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: { properties: { cedar: { properties: { ember: { type: "string" } } } } } } },
      },
    ],
    expect: [
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/amber/properties/ember",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/delta/properties/ember",
        "add",
        "N",
        1,
      ],
      ["components/schemas/Birch/properties/cedar/properties/ember", "add", "U", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-066",
    title:
      "pattern validator with value `^[0-9]+$` to `amber.ember.id` in Response 200 content (application/json) (+9 more)",
    covers: ["cmx:oasdiff:checker/shared_schema_test.go::TestSharedSchemaUnderTwoParentsCountsEveryProperty"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/example": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: { $ref: "#/components/schemas/Amber" },
                          birch: { $ref: "#/components/schemas/Birch" },
                          cedar: { $ref: "#/components/schemas/Amber" },
                          delta: { $ref: "#/components/schemas/Birch" },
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
            Amber: { properties: { ember: { $ref: "#/components/schemas/Ember" } } },
            Birch: { properties: { ember: { $ref: "#/components/schemas/Ember" } } },
            Ember: { properties: { id: {} } },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/example": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: { $ref: "#/components/schemas/Amber" },
                          birch: { $ref: "#/components/schemas/Birch" },
                          cedar: { $ref: "#/components/schemas/Amber" },
                          delta: { $ref: "#/components/schemas/Birch" },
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
            Amber: { properties: { ember: { $ref: "#/components/schemas/Ember" } } },
            Birch: { properties: { ember: { $ref: "#/components/schemas/Ember" } } },
            Ember: { properties: { id: { pattern: "^[0-9]+$" }, fable: { type: "string" } } },
          },
        },
      },
    ],
    expect: [
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/amber/properties/ember/properties/id/pattern",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/amber/properties/ember/properties/fable",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/birch/properties/ember/properties/id/pattern",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/birch/properties/ember/properties/fable",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/cedar/properties/ember/properties/id/pattern",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/cedar/properties/ember/properties/fable",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/delta/properties/ember/properties/id/pattern",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/delta/properties/ember/properties/fable",
        "add",
        "N",
        1,
      ],
      ["components/schemas/Ember/properties/id/pattern", "add", "N", 1],
      ["components/schemas/Ember/properties/fable", "add", "N", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-067",
    title:
      "type definition of `amber.id` from `string` to `integer` in Response 200 content (application/json) (+2 more)",
    covers: [
      "cmx:oasdiff:data/cases::shared-schema/change-below-a-shared-schema-lists-the-other-property",
      "oasdiff:response-property-type-changed",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/example": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: { $ref: "#/components/schemas/Birch" },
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
        components: { schemas: { Birch: { properties: { id: { type: "string" } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/example": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: { $ref: "#/components/schemas/Birch" },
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
        components: { schemas: { Birch: { properties: { id: { type: "integer" } } } } },
      },
    ],
    expect: [
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/amber/properties/id/type",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/cedar/properties/id/type",
        "replace",
        "B",
        1,
      ],
      ["components/schemas/Birch/properties/id/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-068",
    title: "required status to `birch.id` in Request Body content (application/json) (+2 more)",
    covers: [
      "cmx:oasdiff:data/cases::shared-schema/request-property-became-required-in-a-shared-schema-lists-the-other-property",
      "oasdiff:request-property-became-required",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/example": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
            },
          },
        },
        components: {
          schemas: {
            Amber: {
              properties: {
                birch: { $ref: "#/components/schemas/Cedar" },
                delta: { $ref: "#/components/schemas/Cedar" },
              },
            },
            Cedar: {},
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/example": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
            },
          },
        },
        components: {
          schemas: {
            Amber: {
              properties: {
                birch: { $ref: "#/components/schemas/Cedar" },
                delta: { $ref: "#/components/schemas/Cedar" },
              },
            },
            Cedar: { required: ["id"] },
          },
        },
      },
    ],
    expect: [
      ["paths/~1example/post/requestBody/content/application~1json/schema/properties/birch/required/0", "add", "B", 1],
      ["paths/~1example/post/requestBody/content/application~1json/schema/properties/delta/required/0", "add", "B", 1],
      ["components/schemas/Cedar/required/0", "add", "B", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-069",
    title: "property `cedar` in Response 200 content (application/json) (+2 more)",
    covers: [
      "cmx:oasdiff:data/cases::shared-schema/schema-used-once-has-no-shared-schema",
      "cmx:oasdiff:diff/schema_component_test.go::TestSchemaDiff_ComponentNameOfRenamedComponent",
      "oasdiff:api-schema-removed",
      "oasdiff:response-optional-property-added",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1" },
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
        components: { schemas: { Amber: { type: "object", properties: { id: { type: "string" } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/example": {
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
          schemas: { Birch: { type: "object", properties: { id: { type: "string" }, cedar: { type: "string" } } } },
        },
      },
    ],
    expect: [
      ["paths/~1example/get/responses/200/content/application~1json/schema/properties/cedar", "add", "N", 1],
      ["components/schemas", "rename", "A", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["components/schemas/Birch/properties/cedar", "add", "N", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-070",
    title: "property `jasper` in schema component `Message`",
    covers: ["cmx:oasdiff:diff/circular_fanout_test.go::TestCircularNullableFanOut_Deterministic"],
    docs: [
      {
        openapi: "3.1.2",
        info: { title: "Text 1", version: "1" },
        components: {
          schemas: {
            Amber: {
              properties: {
                birch: {
                  properties: {
                    cedar: { anyOf: [{}, {}, {}] },
                    delta: { anyOf: [{ items: { $ref: "#/components/schemas/Ember" } }, {}] },
                  },
                },
              },
            },
            Message: { properties: { action: { anyOf: [{ $ref: "#/components/schemas/Fable" }, {}] } } },
            Fable: { oneOf: [{}, {}, { $ref: "#/components/schemas/Amber" }] },
            Ember: { anyOf: [{}, { $ref: "#/components/schemas/Garnet" }] },
            Garnet: {
              properties: {
                harbor: {
                  properties: {
                    indigo: { type: ["null"] },
                    action: { anyOf: [{ $ref: "#/components/schemas/Fable" }, {}] },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.2",
        info: { title: "Text 1", version: "1" },
        components: {
          schemas: {
            Amber: {
              properties: {
                birch: {
                  properties: {
                    cedar: { anyOf: [{}, {}, {}] },
                    delta: { anyOf: [{ items: { $ref: "#/components/schemas/Ember" } }, {}] },
                  },
                },
              },
            },
            Message: {
              properties: {
                jasper: { type: "boolean" },
                action: { anyOf: [{ $ref: "#/components/schemas/Fable" }, {}] },
              },
            },
            Fable: { oneOf: [{}, {}, { $ref: "#/components/schemas/Amber" }] },
            Ember: { anyOf: [{}, { $ref: "#/components/schemas/Garnet" }] },
            Garnet: {
              properties: {
                harbor: {
                  properties: {
                    indigo: { type: ["null"] },
                    action: { anyOf: [{ $ref: "#/components/schemas/Fable" }, {}] },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["components/schemas/Message/properties/jasper", "add", "U", 1]],
  },
  {
    id: "AD-REFS-COMPONENTS-071",
    title: "operation `GET /amber/birch` (+15 more)",
    covers: [
      "cmx:oasdiff:diff/diff_prefix_test.go::TestPrefix_BasePrefix",
      "cmx:oasdiff:diff/diff_prefix_test.go::TestPrefix_BasePrefixModified",
      "cmx:oasdiff:diff/diff_prefix_test.go::TestPrefix_BaseStrip",
      "cmx:oasdiff:diff/diff_prefix_test.go::TestPrefix_NoArgs",
      "cmx:oasdiff:diff/diff_prefix_test.go::TestPrefix_RevisionPrefix",
      "cmx:oasdiff:diff/diff_prefix_test.go::TestPrefix_RevisionStrip",
      "cmx:oasdiff:diff/diff_prefix_test.go::TestPrefix_StripAndPrefix",
    ],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/birch": { get: { responses: { "200": { description: "Text 2" } } } },
          "/amber/cedar": { get: { responses: { "201": { description: "Text 2" } } } },
          "/ember/fable": { get: { responses: { "200": { description: "Text 2" } } } },
          "/ember/garnet": { get: { responses: { "201": { description: "Text 2" } } } },
          "/jasper/kestrel/lagoon": { get: { responses: { "200": { description: "Text 2" } } } },
          "/jasper/kestrel/maple": { get: { responses: { "201": { description: "Text 2" } } } },
          "/nectar/onyx/pepper": { get: { responses: { "200": { description: "Text 2" } } } },
          "/nectar/onyx/quartz": { get: { responses: { "201": { description: "Text 2" } } } },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/delta/amber/birch": { get: { responses: { "200": { description: "Text 2" } } } },
          "/delta/amber/cedar": { get: { responses: { "201": { description: "Text 2" } } } },
          "/harbor/ember/fable": { get: { responses: { "200": { description: "Text 2" } } } },
          "/indigo/ember/garnet": { get: { responses: { "201": { description: "Text 2" } } } },
          "/kestrel/lagoon": { get: { responses: { "200": { description: "Text 2" } } } },
          "/kestrel/maple": { get: { responses: { "201": { description: "Text 2" } } } },
          "/raven/onyx/pepper": { get: { responses: { "200": { description: "Text 2" } } } },
          "/raven/onyx/quartz": { get: { responses: { "201": { description: "Text 2" } } } },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get", "remove", "B", 1],
      ["paths/~1amber~1cedar/get", "remove", "B", 1],
      ["paths/~1ember~1fable/get", "remove", "B", 1],
      ["paths/~1ember~1garnet/get", "remove", "B", 1],
      ["paths/~1jasper~1kestrel~1lagoon/get", "remove", "B", 1],
      ["paths/~1jasper~1kestrel~1maple/get", "remove", "B", 1],
      ["paths/~1nectar~1onyx~1pepper/get", "remove", "B", 1],
      ["paths/~1nectar~1onyx~1quartz/get", "remove", "B", 1],
      ["paths/~1delta~1amber~1birch/get", "add", "N", 1],
      ["paths/~1delta~1amber~1cedar/get", "add", "N", 1],
      ["paths/~1harbor~1ember~1fable/get", "add", "N", 1],
      ["paths/~1indigo~1ember~1garnet/get", "add", "N", 1],
      ["paths/~1kestrel~1lagoon/get", "add", "N", 1],
      ["paths/~1kestrel~1maple/get", "add", "N", 1],
      ["paths/~1raven~1onyx~1pepper/get", "add", "N", 1],
      ["paths/~1raven~1onyx~1quartz/get", "add", "N", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-072",
    title: "property `delta` to `delta[]` in Response 200 content (application/json) (+2 more)",
    covers: [
      "cmx:oasdiff:diff/diff_test.go::TestCircularSchemaRefs",
      "cmx:oasdiff:diff/diff_test.go::TestCircularSchema_Diff",
    ],
    notes: ["ISSUE-459"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "amber" },
        paths: {
          "/birch": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/cedar" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            cedar: { type: "object", properties: { delta: { type: "array", items: { type: "object" } } } },
            ember: { oneOf: [{ oneOf: [{ $ref: "#/components/schemas/ember" }] }] },
            fable: { oneOf: [{ $ref: "#/components/schemas/cedar" }] },
            garnet: { oneOf: [{}] },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "amber" },
        paths: {
          "/birch": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/cedar" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            cedar: {
              type: "object",
              properties: { delta: { type: "array", items: { $ref: "#/components/schemas/cedar" } } },
            },
            ember: { oneOf: [{ oneOf: [{ $ref: "#/components/schemas/ember" }] }] },
            fable: { oneOf: [{ $ref: "#/components/schemas/cedar" }] },
            garnet: { oneOf: [{}, { $ref: "#/components/schemas/cedar" }] },
          },
        },
      },
    ],
    expect: [
      [
        "paths/~1birch/post/responses/200/content/application~1json/schema/properties/delta/items/properties/delta",
        "add",
        "N",
        1,
      ],
      ["components/schemas/cedar/properties/delta/items/properties/delta", "add", "N", 1],
      ["components/schemas/garnet/oneOf/1", "add", "U", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-073",
    title: "no change",
    covers: ["cmx:oasdiff:diff/diff_test.go::TestDiff_DifferentComponentSameSchema"],
    docs: [{ openapi: "3.0.3" }, { openapi: "3.0.3" }],
    expect: [],
  },
  {
    id: "AD-REFS-COMPONENTS-074",
    title: "deprecated status to `delta` in Response 200 content (application/json) (+1 more)",
    covers: ["cmx:oasdiff:diff/diff_test.go::TestOAS31_RefSiblingKeyword"],
    docs: [
      {
        openapi: "3.1.0",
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
        },
        components: {
          schemas: {
            Cedar: { enum: ["Text 2"] },
            Birch: { properties: { delta: { $ref: "#/components/schemas/Cedar" } } },
          },
        },
      },
      {
        openapi: "3.1.0",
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
        },
        components: {
          schemas: {
            Cedar: { enum: ["Text 2"] },
            Birch: { properties: { delta: { deprecated: true, $ref: "#/components/schemas/Cedar" } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/responses/200/content/application~1json/schema/properties/delta/deprecated", "add", "D", 1],
      ["components/schemas/Birch/properties/delta/deprecated", "add", "D", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-075",
    title: "no change",
    covers: ["cmx:oasdiff:diff/schema_component_test.go::TestSchemaDiff_ComponentNameIsNotAChange"],
    notes: ["RC-harness-diff-report-structure"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/example": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: { $ref: "#/components/schemas/Birch" },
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
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/example": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: { $ref: "#/components/schemas/Birch" },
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
    ],
    expect: [],
  },
  {
    id: "AD-REFS-COMPONENTS-076",
    title: "property `fable` to `amber` in Response 200 content (application/json) (+3 more)",
    covers: ["cmx:oasdiff:diff/schema_component_test.go::TestSchemaDiff_ComponentNameOfRefWithOverride"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/example": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: { $ref: "#/components/schemas/Birch", description: "Text 3" },
                          cedar: { $ref: "#/components/schemas/Delta/properties/ember" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: { properties: {} }, Delta: { properties: { ember: {} } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/example": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          amber: { $ref: "#/components/schemas/Birch", description: "Text 3" },
                          cedar: { $ref: "#/components/schemas/Delta/properties/ember" },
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
            Birch: { properties: { fable: { type: "string" } } },
            Delta: { properties: { ember: { format: "uuid" } } },
          },
        },
      },
    ],
    expect: [
      [
        "paths/~1example/get/responses/200/content/application~1json/schema/properties/amber/properties/fable",
        "add",
        "N",
        1,
      ],
      ["paths/~1example/get/responses/200/content/application~1json/schema/properties/cedar/format", "add", "N", 1],
      ["components/schemas/Birch/properties/fable", "add", "N", 1],
      ["components/schemas/Delta/properties/ember/format", "add", "U", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-077",
    title: "no change",
    covers: [
      "cmx:oasdiff:diff/schema_validation_equivalence_test.go::TestSchemaRefsValidationEquivalent_CyclicInlineRefRefactorTerminates",
    ],
    notes: ["RC-harness-diff-report-structure"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1" },
        components: {
          schemas: {
            Amber: { properties: { birch: { anyOf: [{ $ref: "#/components/schemas/Cedar" }, { type: "null" }] } } },
            Cedar: {
              type: "object",
              properties: { delta: { anyOf: [{ $ref: "#/components/schemas/Amber" }, { type: "null" }] } },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1" },
        components: {
          schemas: {
            Amber: {
              properties: {
                birch: {
                  anyOf: [
                    {
                      type: "object",
                      properties: { delta: { anyOf: [{ $ref: "#/components/schemas/Amber" }, { type: "null" }] } },
                    },
                    { type: "null" },
                  ],
                },
              },
            },
            Cedar: {
              type: "object",
              properties: { delta: { anyOf: [{ $ref: "#/components/schemas/Amber" }, { type: "null" }] } },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-REFS-COMPONENTS-078",
    title: "API version from `0.0.0` to `0.0.1`",
    covers: ["cmx:oasdiff:internal/diff_test.go::Test_EmptyComponentsOmitted#diff:base.yaml->revision.yaml -f"],
    notes: ["RC-harness-cli-options"],
    docs: [
      { openapi: "3.0.3", info: { version: "0.0.0" } },
      { openapi: "3.0.3", info: { version: "0.0.1" } },
    ],
    expect: [["info/version", "replace", "A", 1]],
  },
  {
    id: "AD-REFS-COMPONENTS-079",
    title: "no change",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@ref/factor_out_definitions.json"],
    docs: [{ type: "object" }, { $ref: "#/definitions/Amber", definitions: { Amber: { type: "object" } } }],
    expect: [],
  },
  {
    id: "AD-REFS-COMPONENTS-080",
    title: "type definition from `object` to `array`",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@ref/factor_out_definitions_and_change.json",
    ],
    docs: [{ type: "object" }, { $ref: "#/definitions/Amber", definitions: { Amber: { type: "array" } } }],
    expect: [["type", "replace", "B", 1]],
  },
  {
    id: "AD-REFS-COMPONENTS-081",
    title: "operation `POST /amber` (+3 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3.1 PathItems add-method-in-path-item (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3.1 PathItems remove-method-in-path-item (3.1-3.1)",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": { $ref: "#/components/pathItems/Birch" },
          "/cedar": { $ref: "#/components/pathItems/Delta" },
        },
        components: {
          pathItems: {
            Birch: { get: {} },
            Delta: {
              get: {},
              post: {
                summary: "Text 2",
                requestBody: {
                  required: true,
                  content: {
                    "application/json": { schema: { type: "object", properties: { name: { type: "string" } } } },
                  },
                },
                responses: { "201": { description: "Text 3" } },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": { $ref: "#/components/pathItems/Birch" },
          "/cedar": { $ref: "#/components/pathItems/Delta" },
        },
        components: {
          pathItems: {
            Birch: {
              get: {},
              post: {
                summary: "Text 2",
                requestBody: {
                  required: true,
                  content: {
                    "application/json": { schema: { type: "object", properties: { name: { type: "string" } } } },
                  },
                },
                responses: { "201": { description: "Text 3" } },
              },
            },
            Delta: { get: {} },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post", "add", "N", 1],
      ["paths/~1cedar/post", "remove", "B", 1],
      ["components/pathItems/Birch/post", "add", "N", 1],
      ["components/pathItems/Delta/post", "remove", "B", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-082",
    title: "OpenAPI version from `3.1.0` to `3.0.0` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body.test.ts::Reference object. Request body. Description fields in ref object remove-overriden-description (3.1-3.0)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: { requestBody: { $ref: "#/components/requestBodies/birch", description: "Text 2" }, responses: {} },
          },
        },
        components: { requestBodies: { birch: { description: "Text 3" } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: { "/amber": { post: { requestBody: { $ref: "#/components/requestBodies/birch" }, responses: {} } } },
        components: { requestBodies: { birch: { description: "Text 3" } } },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["paths/~1amber/post/requestBody/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-REFS-COMPONENTS-083",
    title: "annotation (description) of Request Body from `Text 2` to `Text 3`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body.test.ts::Reference object. Request body. Description fields in ref object remove-overriden-description (3.1-3.1)",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": { post: { requestBody: { $ref: "#/components/requestBodies/birch", description: "Text 2" } } },
        },
        components: { requestBodies: { birch: { description: "Text 3" } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: { "/amber": { post: { requestBody: { $ref: "#/components/requestBodies/birch" } } } },
        components: { requestBodies: { birch: { description: "Text 3" } } },
      },
    ],
    expect: [["paths/~1amber/post/requestBody/description", "replace", "A", 1]],
  },
  {
    id: "AD-REFS-COMPONENTS-084",
    title: "possible value `ember` of property `cedar` in schema `Birch`",
    covers: [
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberOnReferencedObjectUsesPropertyWitness#5",
      "cmx:libopenapi:what-changed/model/contract_union_test.go::TestMemberOnReferencedObjectUsesPropertyWitness#6",
    ],
    // split from AD-REFS-COMPONENTS-026 (whose other branch lists values): here the other branch accepts every object
    notes: ["RC-conv-enum-added-response-risky", "POLICY-160"],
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
                    schema: { anyOf: [{ $ref: "#/components/schemas/Birch" }, { type: "object" }] },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { anyOf: [{ $ref: "#/components/schemas/Birch" }, { type: "object" }] },
                    },
                  },
                },
              },
            },
          },
        },
        components: {
          schemas: { Birch: { type: "object", properties: { cedar: { type: "string", enum: ["delta"] } } } },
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
                    schema: { anyOf: [{ $ref: "#/components/schemas/Birch" }, { type: "object" }] },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { anyOf: [{ $ref: "#/components/schemas/Birch" }, { type: "object" }] },
                    },
                  },
                },
              },
            },
          },
        },
        components: {
          schemas: { Birch: { type: "object", properties: { cedar: { type: "string", enum: ["delta", "ember"] } } } },
        },
      },
    ],
    expect: [["components/schemas/Birch/properties/cedar/enum/1", "add", "A", 1]],
  },
]
