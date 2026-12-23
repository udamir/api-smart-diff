// Adopted cases, jsonschema-structure: 66 asd-authored cases covering 73 original tests of other diff tools
// (fork 5, json-schema-diff 58, sentry-jsd 10); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-JSONSCHEMA-STRUCTURE-001",
    title: 'possible value `{"value":"a"}` (+1 more)',
    covers: ["cmx:fork:test/compare.options.test.ts::Openapi3 compare options normalized diff result callback"],
    notes: ["RC-harness-fork-only-options-or-partial-assertion"],
    docs: [
      { oneOf: [{}], enum: [{ value: "a" }, { value: "b" }] },
      { oneOf: [{ title: "Text 1" }, {}], enum: [{ value: "b" }] },
    ],
    expect: [
      ["enum/0", "remove", "B", 1],
      ["oneOf/0", "add", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-002",
    title:
      'possible value from `{"value":42,"description":"Text 1"}` to `{"value":24,"description":"Text 3"}` (+1 more)',
    covers: ["cmx:fork:test/json-schema.diff.test.ts::JSON schema changes complex enums"],
    docs: [
      {
        enum: [
          { value: 42, description: "Text 1" },
          { value: 24, description: "Text 2" },
        ],
      },
      {
        enum: [
          { value: 24, description: "Text 3" },
          { value: 42, description: "Text 4" },
        ],
      },
    ],
    expect: [
      ["enum/0", "replace", "B", 1],
      ["enum/1", "replace", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-003",
    title: "no change",
    covers: [
      "cmx:fork:test/json-schema.diff.test.ts::JSON schema changes object with inline object & ref to object refactoring inline to ref",
    ],
    docs: [
      {
        properties: { amber: { type: "object", properties: { birch: { $ref: "#/properties/amber" } } } },
        cedar: { Delta: { type: "object", properties: { birch: { $ref: "#/cedar/Delta" } } } },
      },
      {
        properties: { amber: { $ref: "#/cedar/Delta" } },
        cedar: { Delta: { type: "object", properties: { birch: { $ref: "#/cedar/Delta" } } } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-004",
    title: "`Cedar` from birch (+1 more)",
    covers: [
      "cmx:fork:test/json-schema.diff.test.ts::JSON schema changes object with inline object & ref to object rename ref",
    ],
    notes: ["ISSUE-458"],
    docs: [
      {
        properties: { amber: { $ref: "#/birch/Cedar" } },
        birch: { Cedar: { type: "object", properties: { delta: { $ref: "#/birch/Cedar" } } } },
      },
      {
        properties: { amber: { $ref: "#/birch/Ember" } },
        birch: { Ember: { type: "object", properties: { delta: { $ref: "#/birch/Ember" } } } },
      },
    ],
    expect: [
      ["birch/Cedar", "remove", "U", 1],
      ["birch/Ember", "add", "U", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-005",
    title: "possible value `birch` (+1 more)",
    covers: ["cmx:fork:test/json-schema.diff.test.ts::JSON schema changes simple enums"],
    docs: [{ enum: ["amber", "birch.birch", "birch"] }, { enum: ["birch.birch", "cedar"] }],
    expect: [
      ["enum/2", "remove", "B", 1],
      ["enum/0", "replace", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-006",
    title: "schema for array items `false` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items + maxItems > array with no items has items constraint relaxed and the maxItems constraint restricted (A->B)",
    ],
    notes: ["RC-AGREE-peer-consensus"],
    docs: [{ items: false }, { maxItems: 3 }],
    expect: [
      ["items", "remove", "N", 1],
      ["maxItems", "add", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-007",
    title: "maxItems validator with value `3` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items + maxItems > array with no items has items constraint relaxed and the maxItems constraint restricted (B->A)",
    ],
    docs: [{ maxItems: 3 }, { items: false }],
    expect: [
      ["maxItems", "remove", "N", 1],
      ["items", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-008",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items + maxItems > different ways of representing arrays with no items (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [
      { maxItems: 0, type: "array" },
      { items: false, type: "array" },
    ],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-009",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items + maxItems > different ways of representing arrays with no items (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [
      { items: false, type: "array" },
      { maxItems: 0, type: "array" },
    ],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-010",
    title: "schema for array items (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items + minItems + maxItems > array items, minItems and maxItems constraints are all made less restrictive (A->B)",
    ],
    docs: [
      { items: { type: ["string"] }, maxItems: 5, minItems: 3 },
      { maxItems: 7, minItems: 1 },
    ],
    expect: [
      ["items", "remove", "N", 1],
      ["maxItems", "replace", "N", 1],
      ["minItems", "replace", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-011",
    title: "maxItems validator from `7` to `5` (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items + minItems + maxItems > array items, minItems and maxItems constraints are all made less restrictive (B->A)",
    ],
    docs: [
      { maxItems: 7, minItems: 1 },
      { items: { type: ["string"] }, maxItems: 5, minItems: 3 },
    ],
    expect: [
      ["maxItems", "replace", "B", 1],
      ["minItems", "replace", "B", 1],
      ["items", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-012",
    title: "schema with the equivalent `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items + minItems > array constrained with contradicting minItems and items (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ items: false, minItems: 1, type: "array" }, false],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-013",
    title: "schema `false` with an equivalent schema (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items + minItems > array constrained with contradicting minItems and items (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [false, { items: false, minItems: 1, type: "array" }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-014",
    title: "minItems validator with value `1`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items + minItems > array constrained with contradicting minItems and items has minItems removed (A->B)",
    ],
    docs: [{ items: false, minItems: 1 }, { items: false }],
    expect: [["minItems", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-015",
    title: "minItems validator with value `1`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items + minItems > array constrained with contradicting minItems and items has minItems removed (B->A)",
    ],
    docs: [{ items: false }, { items: false, minItems: 1 }],
    expect: [["minItems", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-016",
    title: "`number` type from `[]`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items + minItems > array constrained with items and minItems has the items constraint made less restrictive (A->B)",
    ],
    docs: [{ items: { type: ["string", "number"] } }, { items: { type: "string" } }],
    expect: [["items/type/1", "remove", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-017",
    title: "`number` type to `[]`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items + minItems > array constrained with items and minItems has the items constraint made less restrictive (B->A)",
    ],
    docs: [{ items: { type: "string" } }, { items: { type: ["string", "number"] } }],
    expect: [["items/type/1", "add", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-018",
    title: "type definition of `[]` from `number` to `string`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items > array with items constraint has items constraint changed (A->B)",
    ],
    docs: [{ items: { type: "number" } }, { items: { type: "string" } }],
    expect: [["items/type", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-019",
    title: "type definition of `[]` from `string` to `number`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items > array with items constraint has items constraint changed (B->A)",
    ],
    docs: [{ items: { type: "string" } }, { items: { type: "number" } }],
    expect: [["items/type", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-020",
    title: "`string` type from `[]`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items > array with items constraint has items constraint made more restrictive (A->B)",
    ],
    docs: [{ items: { type: ["string", "number"] } }, { items: { type: "number" } }],
    expect: [["items/type/0", "remove", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-021",
    title: "`string` type to `[]`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items > array with items constraint has items constraint made more restrictive (B->A)",
    ],
    docs: [{ items: { type: "number" } }, { items: { type: ["string", "number"] } }],
    expect: [["items/type/0", "add", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-022",
    title: "`number` type (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items > numbers and array gets numbers constrained and items constraint (A->B)",
    ],
    docs: [{ type: ["array", "number"] }, { items: { type: "number" }, type: "array" }],
    expect: [
      ["type/1", "remove", "B", 1],
      ["items", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-023",
    title: "schema for array items (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items > numbers and array gets numbers constrained and items constraint (B->A)",
    ],
    docs: [{ items: { type: "number" }, type: "array" }, { type: ["array", "number"] }],
    expect: [
      ["items", "remove", "N", 1],
      ["type/1", "add", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-024",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items > remove array with items constraint (A->B)",
    ],
    docs: [{ items: { type: "number" }, type: "array" }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-025",
    title: "schema `false` (no value was valid) with a schema of type `array`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items > remove array with items constraint (B->A)",
    ],
    docs: [false, { items: { type: "number" }, type: "array" }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-026",
    title: "schema for array items",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items > unconstrained array has items constraint added (A->B)",
    ],
    docs: [{}, { items: { type: "string" } }],
    expect: [["items", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-027",
    title: "schema for array items",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > items > unconstrained array has items constraint added (B->A)",
    ],
    docs: [{ items: { type: "string" } }, {}],
    expect: [["items", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-028",
    title: "minItems validator with value `1`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > minItems > empty array support in the result is represented as items=false (A->B)",
    ],
    docs: [{}, { minItems: 1 }],
    expect: [["minItems", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-029",
    title: "minItems validator with value `1`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > minItems > empty array support in the result is represented as items=false (B->A)",
    ],
    docs: [{ minItems: 1 }, {}],
    expect: [["minItems", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-030",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + maxProperties > hard additionalProperties constraint replaced with equivalent maxProperties=0 constraint (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [
      { additionalProperties: false, type: "object" },
      { maxProperties: 0, type: "object" },
    ],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-031",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + maxProperties > hard additionalProperties constraint replaced with equivalent maxProperties=0 constraint (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [
      { maxProperties: 0, type: "object" },
      { additionalProperties: false, type: "object" },
    ],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-032",
    title: "schema with the equivalent `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + minProperties > objects with contradicting additionalProperties and minProperties is considered false (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ additionalProperties: false, minProperties: 1, type: "object" }, false],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-033",
    title: "schema `false` with an equivalent schema (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + minProperties > objects with contradicting additionalProperties and minProperties is considered false (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [false, { additionalProperties: false, minProperties: 1, type: "object" }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-034",
    title: "`number` type (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + properties > numbers and property-constrained object gets numbers constrained and additionalProperties constraint (A->B)",
    ],
    docs: [{ type: ["object", "number"] }, { additionalProperties: false, type: "object" }],
    expect: [
      ["type/1", "remove", "B", 1],
      ["additionalProperties", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-035",
    title: "schema for additional properties `false` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + properties > numbers and property-constrained object gets numbers constrained and additionalProperties constraint (B->A)",
    ],
    docs: [{ additionalProperties: false, type: "object" }, { type: ["object", "number"] }],
    expect: [
      ["additionalProperties", "remove", "N", 1],
      ["type/1", "add", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-036",
    title: "property `name`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + properties > object with additionalProperties constraint gets a more restrictive property constraint (A->B)",
    ],
    docs: [
      { additionalProperties: { type: ["number"] } },
      { additionalProperties: { type: ["number"] }, properties: { name: { type: "string" } } },
    ],
    expect: [["properties/name", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-037",
    title: "property `name`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + properties > object with additionalProperties constraint gets a more restrictive property constraint (B->A)",
    ],
    notes: ["RC-CONV-js-property-removed-risky"],
    docs: [
      { additionalProperties: { type: ["number"] }, properties: { name: { type: "string" } } },
      { additionalProperties: { type: ["number"] } },
    ],
    expect: [["properties/name", "remove", "R", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-038",
    title: "schema for additional properties `false`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + properties > object with property constraint gets a fully restrictive additionalProperties constraint (A->B)",
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + properties > objects with 2 property constraints get additionalProperties that accepts nothing (A->B)",
    ],
    docs: [{}, { additionalProperties: false }],
    expect: [["additionalProperties", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-039",
    title: "schema for additional properties `false`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + properties > object with property constraint gets a fully restrictive additionalProperties constraint (B->A)",
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + properties > objects with 2 property constraints get additionalProperties that accepts nothing (B->A)",
    ],
    docs: [{ additionalProperties: false }, {}],
    expect: [["additionalProperties", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-040",
    title: "property `name` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + properties > object with redundant relaxed property constraint gets additionalProperties constraint (A->B)",
    ],
    docs: [{ properties: { name: true } }, { additionalProperties: false }],
    expect: [
      ["properties/name", "remove", "R", 1],
      ["additionalProperties", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-041",
    title: "schema for additional properties `false` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + properties > object with redundant relaxed property constraint gets additionalProperties constraint (B->A)",
    ],
    docs: [{ additionalProperties: false }, { properties: { name: true } }],
    expect: [
      ["additionalProperties", "remove", "N", 1],
      ["properties/name", "add", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-042",
    title: "`boolean` type from `{.*}`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + properties > objects with 2 property constraints has additionalProperties constrained (A->B)",
    ],
    docs: [{ additionalProperties: { type: ["boolean", "number"] } }, { additionalProperties: { type: "number" } }],
    expect: [["additionalProperties/type/0", "remove", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-043",
    title: "`boolean` type to `{.*}`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + properties > objects with 2 property constraints has additionalProperties constrained (B->A)",
    ],
    docs: [{ additionalProperties: { type: "number" } }, { additionalProperties: { type: ["boolean", "number"] } }],
    expect: [["additionalProperties/type/0", "add", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-044",
    title: "property `name`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + properties > redundant property constraint matching additionalProperties constraint is removed (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [
      { additionalProperties: { type: "string" }, properties: { name: { type: "string" } } },
      { additionalProperties: { type: "string" } },
    ],
    expect: [["properties/name", "remove", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-045",
    title: "property `name`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + properties > redundant property constraint matching additionalProperties constraint is removed (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [
      { additionalProperties: { type: "string" } },
      { additionalProperties: { type: "string" }, properties: { name: { type: "string" } } },
    ],
    expect: [["properties/name", "add", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-046",
    title: "`string` type to `{.*}`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties > additionalProperties constrained to one type gets relaxed with support for another type (A->B)",
    ],
    docs: [{ additionalProperties: { type: "number" } }, { additionalProperties: { type: ["number", "string"] } }],
    expect: [["additionalProperties/type/1", "add", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-047",
    title: "`string` type from `{.*}`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties > additionalProperties constrained to one type gets relaxed with support for another type (B->A)",
    ],
    docs: [{ additionalProperties: { type: ["number", "string"] } }, { additionalProperties: { type: "number" } }],
    expect: [["additionalProperties/type/1", "remove", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-048",
    title: "schema for additional properties with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties > object additionalProperties constrained to accept nothing (A->B)",
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@additional_properties/restrict.json",
    ],
    docs: [{ additionalProperties: true }, { additionalProperties: false }],
    expect: [["additionalProperties", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-049",
    title: "schema for additional properties with `true` (any value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties > object additionalProperties constrained to accept nothing (B->A)",
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@additional_properties/extend.json",
    ],
    docs: [{ additionalProperties: false }, { additionalProperties: true }],
    expect: [["additionalProperties", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-050",
    title: "minProperties validator with value `1`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > minProperties > objects get constrained to have at least one property (A->B)",
    ],
    docs: [{}, { minProperties: 1 }],
    expect: [["minProperties", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-051",
    title: "minProperties validator with value `1`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > minProperties > objects get constrained to have at least one property (B->A)",
    ],
    docs: [{ minProperties: 1 }, {}],
    expect: [["minProperties", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-052",
    title: "type definition of `amber` from `string` to `array` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > properties + required > adding a required property with a changed schema (A->B)",
    ],
    docs: [
      { properties: { amber: { type: "string" } }, required: ["name"] },
      { properties: { amber: { type: "array" } }, required: ["name", "amber"] },
    ],
    expect: [
      ["properties/amber/type", "replace", "B", 1],
      ["required/1", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-053",
    title: "type definition of `amber` from `array` to `string` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > properties + required > adding a required property with a changed schema (B->A)",
    ],
    docs: [
      { properties: { amber: { type: "array" } }, required: ["name", "amber"] },
      { properties: { amber: { type: "string" } }, required: ["name"] },
    ],
    expect: [
      ["properties/amber/type", "replace", "B", 1],
      ["required/1", "remove", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-054",
    title: "property `cedar` (+3 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > properties > object property constrained to a type is changed to be constrained to a different type (A->B)",
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@properties/add.json",
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@properties/change.json",
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@properties/remove.json",
    ],
    notes: ["RC-CONV-js-property-added-open-object", "RC-CONV-js-property-removed-risky"],
    docs: [
      { properties: { name: { type: "array" }, birch: { type: "string" }, cedar: { type: "string" } } },
      { properties: { name: { type: "string" }, amber: { type: "string" }, birch: { type: "number" } } },
    ],
    expect: [
      ["properties/cedar", "remove", "R", 1],
      ["properties/name/type", "replace", "B", 1],
      ["properties/birch/type", "replace", "B", 1],
      ["properties/amber", "add", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-055",
    title: "type definition of `name` from `string` to `array`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > properties > object property constrained to a type is changed to be constrained to a different type (B->A)",
    ],
    docs: [{ properties: { name: { type: "string" } } }, { properties: { name: { type: "array" } } }],
    expect: [["properties/name/type", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-056",
    title: "property `name`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > properties > object with no constraints gets a property constrained to some types (A->B)",
    ],
    notes: ["RC-CONV-js-property-added-open-object"],
    docs: [{}, { properties: { name: { type: ["object", "string", "array", "integer", "number", "boolean"] } } }],
    expect: [["properties/name", "add", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-057",
    title: "property `name`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > properties > object with no constraints gets a property constrained to some types (B->A)",
    ],
    notes: ["RC-CONV-js-property-removed-risky"],
    docs: [{ properties: { name: { type: ["object", "string", "array", "integer", "number", "boolean"] } } }, {}],
    expect: [["properties/name", "remove", "R", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-058",
    title: "property `amber` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > properties > objects get a hard constraint on a property (A->B)",
    ],
    docs: [{}, { properties: { amber: true, birch: false } }],
    expect: [
      ["properties/amber", "add", "N", 1],
      ["properties/birch", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-059",
    title: "property `amber` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > properties > objects get a hard constraint on a property (B->A)",
    ],
    notes: ["RC-CONV-js-property-removed-risky"],
    docs: [{ properties: { amber: true, birch: false } }, {}],
    expect: [
      ["properties/amber", "remove", "R", 1],
      ["properties/birch", "remove", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-060",
    title: "required status from `amber`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > required > object with required property constraint is relaxed to support all objects (A->B)",
    ],
    docs: [{ required: ["amber"] }, {}],
    expect: [["required/0", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-061",
    title: "required status to `amber`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > required > object with required property constraint is relaxed to support all objects (B->A)",
    ],
    docs: [{}, { required: ["amber"] }],
    expect: [["required/0", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-062",
    title: "property `cedar` to `[1]` (+1 more)",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@properties/add_property_in_array.json",
    ],
    notes: ["RC-CONV-js-property-added-open-object"],
    docs: [
      { items: [{ const: "amber" }, { $ref: "#/definitions/Birch" }], definitions: { Birch: {} } },
      {
        items: [{ const: "amber" }, { $ref: "#/definitions/Birch" }],
        definitions: { Birch: { properties: { cedar: { type: "string" } } } },
      },
    ],
    expect: [
      ["items/1/properties/cedar", "add", "N", 1],
      ["definitions/Birch/properties/cedar", "add", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-063",
    title: "property `birch` to `[1]`",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@properties/add_property_in_array_of_any_of.json",
    ],
    notes: ["RC-CONV-js-property-added-open-object"],
    docs: [
      { anyOf: [{ items: [{ const: "amber" }, {}] }] },
      { anyOf: [{ items: [{ const: "amber" }, { properties: { birch: { type: "string" } } }] }] },
    ],
    expect: [["anyOf/0/items/1/properties/birch", "add", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-064",
    title: "property `amber`",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@properties/remove_property_while_allowing_additional_properties.json",
    ],
    notes: ["RC-CONV-js-property-removed-risky"],
    docs: [{ properties: { amber: { type: "string" } }, additionalProperties: true }, { additionalProperties: true }],
    expect: [["properties/amber", "remove", "R", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-065",
    title: "required status to `value`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@required/add.json"],
    docs: [{ required: [] }, { required: ["value"] }],
    expect: [["required/0", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-STRUCTURE-066",
    title: "required status from `value`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@required/drop.json"],
    docs: [{ required: ["value"] }, { required: [] }],
    expect: [["required/0", "remove", "N", 1]],
  },
]
