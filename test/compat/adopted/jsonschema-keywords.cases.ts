// Adopted cases, jsonschema-keywords: 229 asd-authored cases covering 252 original tests of other diff tools
// (fork 3, json-schema-diff 187, openapi-changes 3, sentry-jsd 59); see test/helpers/adopted.ts.
// pending owner decision (Q4): AD-JSONSCHEMA-KEYWORDS-001 expects asd's current output
// pending owner decision (Q4): AD-JSONSCHEMA-KEYWORDS-002 expects asd's current output
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-JSONSCHEMA-KEYWORDS-001",
    title: "type definition from `string` to `integer` (+3 more)",
    covers: [
      "cmx:fork:test/json-schema.diff.test.ts::JSON schema changes combiner matching by inlineRefsFlag keeps ref-origin matching when after oneOf branches are reordered",
    ],
    notes: ["ISSUE-458", "Q4"],
    docs: [
      {
        oneOf: [{ $ref: "#/amber/Birch" }, { $ref: "#/amber/Cedar" }],
        amber: { Birch: { type: "string" }, Cedar: { type: "integer" } },
      },
      {
        oneOf: [{ $ref: "#/amber/Cedar" }, { $ref: "#/amber/Birch" }],
        amber: { Birch: { type: "integer" }, Cedar: { type: "string" } },
      },
    ],
    expect: [
      ["oneOf/1/type", "replace", "B", 1],
      ["oneOf/0/type", "replace", "B", 1],
      ["amber/Birch/type", "replace", "U", 1],
      ["amber/Cedar/type", "replace", "U", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-002",
    title: "type definition from `string` to `integer` (+3 more)",
    covers: [
      "cmx:fork:test/json-schema.diff.test.ts::JSON schema changes combiner matching by inlineRefsFlag matches by ref origin and detects type swap inside named schemas",
      "cmx:fork:test/json-schema.diff.test.ts::JSON schema changes combiner matching by inlineRefsFlag without explicit inlineRefsFlag the internal flag still enables ref-based matching",
    ],
    notes: ["ISSUE-458", "Q4"],
    docs: [
      {
        oneOf: [{ $ref: "#/amber/Birch" }, { $ref: "#/amber/Cedar" }],
        amber: { Birch: { type: "string" }, Cedar: { type: "integer" } },
      },
      {
        oneOf: [{ $ref: "#/amber/Birch" }, { $ref: "#/amber/Cedar" }],
        amber: { Birch: { type: "integer" }, Cedar: { type: "string" } },
      },
    ],
    expect: [
      ["oneOf/0/type", "replace", "B", 1],
      ["oneOf/1/type", "replace", "B", 1],
      ["amber/Birch/type", "replace", "U", 1],
      ["amber/Cedar/type", "replace", "U", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-003",
    title: "`string` type",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff.spec.ts::json-schema-diff > diffFiles > should fail and report breaking changes when a removal is found",
    ],
    docs: [{ type: ["string", "object"] }, { type: "object" }],
    expect: [["type/0", "remove", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-004",
    title: "`string` type",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff.spec.ts::json-schema-diff > diffFiles > should not fail and report non-breaking changes when an addition is found",
    ],
    docs: [{ type: "object" }, { type: ["string", "object"] }],
    expect: [["type/0", "add", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-005",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff.spec.ts::json-schema-diff > diffFiles > should report no differences when none are found",
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > minLength > string with minLength 0 is all strings (A->B)",
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > minLength > string with minLength 0 is all strings (B->A)",
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > empty schemas (A->B)",
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > empty schemas (B->A)",
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > types are the same (A->B)",
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > types are the same (B->A)",
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas.spec.ts::diff-schemas > additionsFound and removalsFound > should return no additions or removals found",
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@format/format_unchanged.json",
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@max_length/max_length_unchanged.json",
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@min_length/min_length_unchanged.json",
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@pattern/pattern_unchanged.json",
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@range/unchanged_minimum.json",
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@type/nothing.json",
    ],
    docs: [{}, {}],
    expect: [],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-006",
    title: "schema with `true` (any value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-boolean-schemas.spec.ts::diff-schemas boolean schemas > all but one type schema to true schema (A->B)",
    ],
    docs: [{ type: ["string", "array", "number", "integer", "boolean", "null"] }, true],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-007",
    title:
      "schema `true` (any value was valid) with a schema of type `string`, `array`, `number`, `integer`, `boolean`, `null`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-boolean-schemas.spec.ts::diff-schemas boolean schemas > all but one type schema to true schema (B->A)",
    ],
    docs: [true, { type: ["string", "array", "number", "integer", "boolean", "null"] }],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-008",
    title: "schema with the equivalent `true` (any value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-boolean-schemas.spec.ts::diff-schemas boolean schemas > all types schema (not specifying integer) to true schema (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ type: ["string", "array", "number", "boolean", "null", "object"] }, true],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-009",
    title: "schema `true` with an equivalent schema (any value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-boolean-schemas.spec.ts::diff-schemas boolean schemas > all types schema (not specifying integer) to true schema (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [true, { type: ["string", "array", "number", "boolean", "null", "object"] }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-010",
    title: "schema with the equivalent `true` (any value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-boolean-schemas.spec.ts::diff-schemas boolean schemas > all types schema to true schema (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ type: ["string", "array", "number", "integer", "boolean", "null", "object"] }, true],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-011",
    title: "schema `true` with an equivalent schema (any value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-boolean-schemas.spec.ts::diff-schemas boolean schemas > all types schema to true schema (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [true, { type: ["string", "array", "number", "integer", "boolean", "null", "object"] }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-012",
    title: "schema with `true` (any value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-boolean-schemas.spec.ts::diff-schemas boolean schemas > false schema to true schema (A->B)",
      "cmx:openapi-changes:cmd/json_schema_test.go::TestJSONSchemaExplicitAndConfig#false->true",
    ],
    docs: [false, true],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-013",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-boolean-schemas.spec.ts::diff-schemas boolean schemas > false schema to true schema (B->A)",
    ],
    docs: [true, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-014",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-boolean-schemas.spec.ts::diff-schemas boolean schemas > single type schema to false (A->B)",
    ],
    docs: [{ type: "string" }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-015",
    title: "schema `false` (no value was valid) with a schema of type `string`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-boolean-schemas.spec.ts::diff-schemas boolean schemas > single type schema to false (B->A)",
    ],
    docs: [false, { type: "string" }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-016",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-boolean-schemas.spec.ts::diff-schemas boolean schemas > true schema to true schema (A->B)",
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-boolean-schemas.spec.ts::diff-schemas boolean schemas > true schema to true schema (B->A)",
    ],
    docs: [true, true],
    expect: [],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-017",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-regression.spec.ts::regression > should not raise errors for a schema with property names matching Object.prototype properties",
    ],
    docs: [{ additionalProperties: false }, { additionalProperties: false }],
    expect: [],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-018",
    title: "maxItems validator from `1` to `4`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > maxItems > array constrained with maxItems has maxItems constraint made less restrictive (A->B)",
    ],
    docs: [{ maxItems: 1 }, { maxItems: 4 }],
    expect: [["maxItems", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-019",
    title: "maxItems validator from `4` to `1`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > maxItems > array constrained with maxItems has maxItems constraint made less restrictive (B->A)",
    ],
    docs: [{ maxItems: 4 }, { maxItems: 1 }],
    expect: [["maxItems", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-020",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > maxItems > array with maxItems constraint removed altogether (A->B)",
    ],
    docs: [{ maxItems: 2, type: "array" }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-021",
    title: "schema `false` (no value was valid) with a schema of type `array`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > maxItems > array with maxItems constraint removed altogether (B->A)",
    ],
    docs: [false, { maxItems: 2, type: "array" }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-022",
    title: "maxItems validator with value `2`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > maxItems > unconstrained array constrained with maxItems (A->B)",
    ],
    docs: [{}, { maxItems: 2 }],
    expect: [["maxItems", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-023",
    title: "maxItems validator with value `2`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > maxItems > unconstrained array constrained with maxItems (B->A)",
    ],
    docs: [{ maxItems: 2 }, {}],
    expect: [["maxItems", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-024",
    title: "maxItems validator from `5` to `7` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > minItems + maxItems > array range is expanded in both directions (A->B)",
    ],
    docs: [
      { maxItems: 5, minItems: 3 },
      { maxItems: 7, minItems: 1 },
    ],
    expect: [
      ["maxItems", "replace", "N", 1],
      ["minItems", "replace", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-025",
    title: "maxItems validator from `7` to `5` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > minItems + maxItems > array range is expanded in both directions (B->A)",
    ],
    docs: [
      { maxItems: 7, minItems: 1 },
      { maxItems: 5, minItems: 3 },
    ],
    expect: [
      ["maxItems", "replace", "B", 1],
      ["minItems", "replace", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-026",
    title: "maxItems validator from `5` to `7` (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > minItems + maxItems > array range is expanded in both directions along with a simple object schema change (A->B)",
    ],
    docs: [
      {
        additionalProperties: false,
        maxItems: 5,
        minItems: 3,
        properties: { name: { type: "string" } },
        type: ["array"],
      },
      {
        additionalProperties: false,
        maxItems: 7,
        minItems: 1,
        properties: { name: { type: "number" } },
        type: ["array"],
      },
    ],
    expect: [
      ["maxItems", "replace", "N", 1],
      ["minItems", "replace", "N", 1],
      ["properties/name/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-027",
    title: "maxItems validator from `7` to `5` (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > minItems + maxItems > array range is expanded in both directions along with a simple object schema change (B->A)",
    ],
    docs: [
      {
        additionalProperties: false,
        maxItems: 7,
        minItems: 1,
        properties: { name: { type: "number" } },
        type: ["array"],
      },
      {
        additionalProperties: false,
        maxItems: 5,
        minItems: 3,
        properties: { name: { type: "string" } },
        type: ["array"],
      },
    ],
    expect: [
      ["maxItems", "replace", "B", 1],
      ["minItems", "replace", "B", 1],
      ["properties/name/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-028",
    title: "minItems validator from `2` to `4`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > minItems > array constrained with minItems has minItems constraint made more restrictive (A->B)",
    ],
    docs: [{ minItems: 2 }, { minItems: 4 }],
    expect: [["minItems", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-029",
    title: "minItems validator from `4` to `2`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > minItems > array constrained with minItems has minItems constraint made more restrictive (B->A)",
    ],
    docs: [{ minItems: 4 }, { minItems: 2 }],
    expect: [["minItems", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-030",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > minItems > array with minItems constraint removed (A->B)",
    ],
    docs: [{ minItems: 1, type: "array" }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-031",
    title: "schema `false` (no value was valid) with a schema of type `array`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > minItems > array with minItems constraint removed (B->A)",
    ],
    docs: [false, { minItems: 1, type: "array" }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-032",
    title: "minItems validator with value `2`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > minItems > unconstrained array constrained with minItems (A->B)",
    ],
    docs: [{}, { minItems: 2 }],
    expect: [["minItems", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-033",
    title: "minItems validator with value `2`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-array.spec.ts::diff-schemas type array > minItems > unconstrained array constrained with minItems (B->A)",
    ],
    docs: [{ minItems: 2 }, {}],
    expect: [["minItems", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-034",
    title: "exclusiveMaximum validator with value `2`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > exclusiveMaximum > all numbers to number with exclusiveMaximum constraint (A->B)",
    ],
    docs: [{}, { exclusiveMaximum: 2 }],
    expect: [["exclusiveMaximum", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-035",
    title: "exclusiveMaximum validator with value `2`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > exclusiveMaximum > all numbers to number with exclusiveMaximum constraint (B->A)",
    ],
    docs: [{ exclusiveMaximum: 2 }, {}],
    expect: [["exclusiveMaximum", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-036",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > exclusiveMaximum > numbers with exclusiveMaximum constraint to false (A->B)",
    ],
    docs: [{ type: "number", exclusiveMaximum: 1.5 }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-037",
    title: "schema `false` (no value was valid) with a schema of type `number`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > exclusiveMaximum > numbers with exclusiveMaximum constraint to false (B->A)",
    ],
    docs: [false, { type: "number", exclusiveMaximum: 1.5 }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-038",
    title: "exclusiveMaximum validator from `4` to `2`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > exclusiveMaximum > numbers with exclusiveMaximum constraint to more restrictive exclusiveMaximum constraint (A->B)",
    ],
    docs: [{ exclusiveMaximum: 4 }, { exclusiveMaximum: 2 }],
    expect: [["exclusiveMaximum", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-039",
    title: "exclusiveMaximum validator from `2` to `4`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > exclusiveMaximum > numbers with exclusiveMaximum constraint to more restrictive exclusiveMaximum constraint (B->A)",
    ],
    docs: [{ exclusiveMaximum: 2 }, { exclusiveMaximum: 4 }],
    expect: [["exclusiveMaximum", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-040",
    title: "exclusiveMinimum validator with value `2`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > exclusiveMinimum > all numbers to number with exclusiveMinimum constraint (A->B)",
    ],
    docs: [{}, { exclusiveMinimum: 2 }],
    expect: [["exclusiveMinimum", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-041",
    title: "exclusiveMinimum validator with value `2`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > exclusiveMinimum > all numbers to number with exclusiveMinimum constraint (B->A)",
    ],
    docs: [{ exclusiveMinimum: 2 }, {}],
    expect: [["exclusiveMinimum", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-042",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > exclusiveMinimum > numbers with exclusiveMinimum constraint to false (A->B)",
    ],
    docs: [{ type: "number", exclusiveMinimum: 1.5 }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-043",
    title: "schema `false` (no value was valid) with a schema of type `number`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > exclusiveMinimum > numbers with exclusiveMinimum constraint to false (B->A)",
    ],
    docs: [false, { type: "number", exclusiveMinimum: 1.5 }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-044",
    title: "exclusiveMinimum validator from `2` to `4`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > exclusiveMinimum > numbers with exclusiveMinimum constraint to more restrictive exclusiveMinimum constraint (A->B)",
    ],
    docs: [{ exclusiveMinimum: 2 }, { exclusiveMinimum: 4 }],
    expect: [["exclusiveMinimum", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-045",
    title: "exclusiveMinimum validator from `4` to `2`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > exclusiveMinimum > numbers with exclusiveMinimum constraint to more restrictive exclusiveMinimum constraint (B->A)",
    ],
    docs: [{ exclusiveMinimum: 4 }, { exclusiveMinimum: 2 }],
    expect: [["exclusiveMinimum", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-046",
    title: "schema with the equivalent `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > exclusiveMinimum and exclusiveMaximum > exclusiveMinimum equal than exclusiveMaximum contradiction (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ type: "number", exclusiveMinimum: 2, exclusiveMaximum: 2 }, false],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-047",
    title: "schema `false` with an equivalent schema (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > exclusiveMinimum and exclusiveMaximum > exclusiveMinimum equal than exclusiveMaximum contradiction (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [false, { type: "number", exclusiveMinimum: 2, exclusiveMaximum: 2 }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-048",
    title: "schema with the equivalent `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > exclusiveMinimum and exclusiveMaximum > exclusiveMinimum greater than exclusiveMaximum contradiction (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ type: "number", exclusiveMinimum: 3, exclusiveMaximum: 2 }, false],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-049",
    title: "schema `false` with an equivalent schema (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > exclusiveMinimum and exclusiveMaximum > exclusiveMinimum greater than exclusiveMaximum contradiction (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [false, { type: "number", exclusiveMinimum: 3, exclusiveMaximum: 2 }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-050",
    title: "`integer` type",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer > considers integer as a subset of number (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ type: ["number", "integer"] }, { type: "number" }],
    expect: [["type/1", "remove", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-051",
    title: "`integer` type",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer > considers integer as a subset of number (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ type: "number" }, { type: ["number", "integer"] }],
    expect: [["type/1", "add", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-052",
    title: "type definition from `integer` to `number`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer > from integer to number (A->B)",
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@type/integer_to_number.json",
    ],
    docs: [{ type: "integer" }, { type: "number" }],
    expect: [["type", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-053",
    title: "type definition from `number` to `integer`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer > from integer to number (B->A)",
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@type/number_to_integer.json",
    ],
    docs: [{ type: "number" }, { type: "integer" }],
    expect: [["type", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-054",
    title: "schema with the equivalent `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer and ranges > contradiction when no integer exists in exclusiveMinimum/exclusiveMaximum range (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ type: "integer", exclusiveMinimum: 1, exclusiveMaximum: 2 }, false],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-055",
    title: "schema `false` with an equivalent schema (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer and ranges > contradiction when no integer exists in exclusiveMinimum/exclusiveMaximum range (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [false, { type: "integer", exclusiveMinimum: 1, exclusiveMaximum: 2 }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-056",
    title: "schema with the equivalent `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer and ranges > contradiction when no integer exists in minimum/maximum range (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ type: "integer", minimum: 1.3, maximum: 1.8 }, false],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-057",
    title: "schema `false` with an equivalent schema (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer and ranges > contradiction when no integer exists in minimum/maximum range (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [false, { type: "integer", minimum: 1.3, maximum: 1.8 }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-058",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer and ranges > integer with decimal exclusiveMaximum simplified by applying ceil function (A->B)",
    ],
    docs: [{ type: "integer", exclusiveMaximum: 1.8 }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-059",
    title: "schema `false` (no value was valid) with a schema of type `integer`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer and ranges > integer with decimal exclusiveMaximum simplified by applying ceil function (B->A)",
    ],
    docs: [false, { type: "integer", exclusiveMaximum: 1.8 }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-060",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer and ranges > integer with decimal exclusiveMinimum simplified by applying floor function (A->B)",
    ],
    docs: [{ type: "integer", exclusiveMinimum: 1.8 }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-061",
    title: "schema `false` (no value was valid) with a schema of type `integer`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer and ranges > integer with decimal exclusiveMinimum simplified by applying floor function (B->A)",
    ],
    docs: [false, { type: "integer", exclusiveMinimum: 1.8 }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-062",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer and ranges > integer with decimal maximum simplified by applying floor function (A->B)",
    ],
    docs: [{ type: "integer", maximum: 1.8 }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-063",
    title: "schema `false` (no value was valid) with a schema of type `integer`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer and ranges > integer with decimal maximum simplified by applying floor function (B->A)",
    ],
    docs: [false, { type: "integer", maximum: 1.8 }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-064",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer and ranges > integer with decimal minimum simplified by applying ceil function (A->B)",
    ],
    docs: [{ type: "integer", minimum: 0.8 }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-065",
    title: "schema `false` (no value was valid) with a schema of type `integer`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer and ranges > integer with decimal minimum simplified by applying ceil function (B->A)",
    ],
    docs: [false, { type: "integer", minimum: 0.8 }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-066",
    title: "type definition from `number` to `integer` (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer and ranges > number with min/max constraint to integer with partially overlapping min/max constraint (A->B)",
    ],
    docs: [
      { type: "number", minimum: -5, maximum: 5 },
      { type: "integer", minimum: 1, maximum: 7 },
    ],
    expect: [
      ["type", "replace", "B", 1],
      ["minimum", "replace", "B", 1],
      ["maximum", "replace", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-067",
    title: "type definition from `integer` to `number` (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer and ranges > number with min/max constraint to integer with partially overlapping min/max constraint (B->A)",
    ],
    docs: [
      { type: "integer", minimum: 1, maximum: 7 },
      { type: "number", minimum: -5, maximum: 5 },
    ],
    expect: [
      ["type", "replace", "N", 1],
      ["minimum", "replace", "N", 1],
      ["maximum", "replace", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-068",
    title: "minimum validator with value `-5` (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer and ranges > number with minimum and maximum constraints to integer (A->B)",
    ],
    docs: [{ type: "number", minimum: -5, maximum: 5 }, { type: "integer" }],
    expect: [
      ["minimum", "remove", "N", 1],
      ["maximum", "remove", "N", 1],
      ["type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-069",
    title: "type definition from `integer` to `number` (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > integer and ranges > number with minimum and maximum constraints to integer (B->A)",
    ],
    docs: [{ type: "integer" }, { type: "number", minimum: -5, maximum: 5 }],
    expect: [
      ["type", "replace", "N", 1],
      ["minimum", "add", "B", 1],
      ["maximum", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-070",
    title: "maximum validator with value `2`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > maximum > all numbers to number with maximum constraint (A->B)",
    ],
    docs: [{}, { maximum: 2 }],
    expect: [["maximum", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-071",
    title: "maximum validator with value `2`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > maximum > all numbers to number with maximum constraint (B->A)",
    ],
    docs: [{ maximum: 2 }, {}],
    expect: [["maximum", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-072",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > maximum > numbers with maximum constraint to false (A->B)",
    ],
    docs: [{ type: "number", maximum: 1.5 }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-073",
    title: "schema `false` (no value was valid) with a schema of type `number`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > maximum > numbers with maximum constraint to false (B->A)",
    ],
    docs: [false, { type: "number", maximum: 1.5 }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-074",
    title: "maximum validator from `4` to `2`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > maximum > numbers with maximum constraint to more restrictive maximum constraint (A->B)",
    ],
    docs: [{ maximum: 4 }, { maximum: 2 }],
    expect: [["maximum", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-075",
    title: "maximum validator from `2` to `4`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > maximum > numbers with maximum constraint to more restrictive maximum constraint (B->A)",
    ],
    docs: [{ maximum: 2 }, { maximum: 4 }],
    expect: [["maximum", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-076",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > maximum and exclusiveMaximum > simplified to exclusiveMaximum when exclusiveMaximum is lower than maximum (A->B)",
    ],
    docs: [{ type: "number", maximum: 3, exclusiveMaximum: 1 }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-077",
    title: "schema `false` (no value was valid) with a schema of type `number`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > maximum and exclusiveMaximum > simplified to exclusiveMaximum when exclusiveMaximum is lower than maximum (B->A)",
    ],
    docs: [false, { type: "number", maximum: 3, exclusiveMaximum: 1 }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-078",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > maximum and exclusiveMaximum > simplified to just exclusiveMaximum when exclusiveMaximum and maximum are equal (A->B)",
    ],
    docs: [{ type: "number", maximum: 3, exclusiveMaximum: 3 }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-079",
    title: "schema `false` (no value was valid) with a schema of type `number`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > maximum and exclusiveMaximum > simplified to just exclusiveMaximum when exclusiveMaximum and maximum are equal (B->A)",
    ],
    docs: [false, { type: "number", maximum: 3, exclusiveMaximum: 3 }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-080",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > maximum and exclusiveMaximum > simplified to maximum when maximum is lower than exclusiveMaximum (A->B)",
    ],
    docs: [{ type: "number", maximum: 1, exclusiveMaximum: 3 }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-081",
    title: "schema `false` (no value was valid) with a schema of type `number`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > maximum and exclusiveMaximum > simplified to maximum when maximum is lower than exclusiveMaximum (B->A)",
    ],
    docs: [false, { type: "number", maximum: 1, exclusiveMaximum: 3 }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-082",
    title: "exclusiveMinimum validator with value `-1` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > maximum and exclusiveMinimum > all numbers to numbers with maximum and exclusiveMinimum constraints (A->B)",
    ],
    docs: [{}, { exclusiveMinimum: -1, maximum: 2 }],
    expect: [
      ["exclusiveMinimum", "add", "B", 1],
      ["maximum", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-083",
    title: "exclusiveMinimum validator with value `-1` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > maximum and exclusiveMinimum > all numbers to numbers with maximum and exclusiveMinimum constraints (B->A)",
    ],
    docs: [{ exclusiveMinimum: -1, maximum: 2 }, {}],
    expect: [
      ["exclusiveMinimum", "remove", "N", 1],
      ["maximum", "remove", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-084",
    title: "schema with the equivalent `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > maximum and exclusiveMinimum > maximum and exclusiveMinimum contradiction (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ type: "number", exclusiveMinimum: 4, maximum: 2 }, false],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-085",
    title: "schema `false` with an equivalent schema (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > maximum and exclusiveMinimum > maximum and exclusiveMinimum contradiction (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [false, { type: "number", exclusiveMinimum: 4, maximum: 2 }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-086",
    title: "minimum validator with value `2`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > minimum > all numbers to number with minimum constraint (A->B)",
    ],
    docs: [{}, { minimum: 2 }],
    expect: [["minimum", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-087",
    title: "minimum validator with value `2`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > minimum > all numbers to number with minimum constraint (B->A)",
    ],
    docs: [{ minimum: 2 }, {}],
    expect: [["minimum", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-088",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > minimum > numbers with minimum constraint to false (A->B)",
    ],
    docs: [{ type: "number", minimum: 1.5 }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-089",
    title: "schema `false` (no value was valid) with a schema of type `number`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > minimum > numbers with minimum constraint to false (B->A)",
    ],
    docs: [false, { type: "number", minimum: 1.5 }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-090",
    title: "minimum validator from `2` to `4`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > minimum > numbers with minimum constraint to more restrictive minimum constraint (A->B)",
    ],
    docs: [{ minimum: 2 }, { minimum: 4 }],
    expect: [["minimum", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-091",
    title: "minimum validator from `4` to `2`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > minimum > numbers with minimum constraint to more restrictive minimum constraint (B->A)",
    ],
    docs: [{ minimum: 4 }, { minimum: 2 }],
    expect: [["minimum", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-092",
    title: "minimum validator with value `-1` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > minimum and exclusiveMaximum > all numbers to numbers with minimum and exclusiveMaximum constraints (A->B)",
    ],
    docs: [{}, { minimum: -1, exclusiveMaximum: 2 }],
    expect: [
      ["minimum", "add", "B", 1],
      ["exclusiveMaximum", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-093",
    title: "minimum validator with value `-1` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > minimum and exclusiveMaximum > all numbers to numbers with minimum and exclusiveMaximum constraints (B->A)",
    ],
    docs: [{ minimum: -1, exclusiveMaximum: 2 }, {}],
    expect: [
      ["minimum", "remove", "N", 1],
      ["exclusiveMaximum", "remove", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-094",
    title: "schema with the equivalent `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > minimum and exclusiveMaximum > minimum and exclusiveMaximum contradiction (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ type: "number", minimum: 4, exclusiveMaximum: 2 }, false],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-095",
    title: "schema `false` with an equivalent schema (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > minimum and exclusiveMaximum > minimum and exclusiveMaximum contradiction (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [false, { type: "number", minimum: 4, exclusiveMaximum: 2 }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-096",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > minimum and exclusiveMinimum > simplified to exclusiveMinimum when exclusiveMinimum is greater than minimum (A->B)",
    ],
    docs: [{ type: "number", minimum: 1, exclusiveMinimum: 3 }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-097",
    title: "schema `false` (no value was valid) with a schema of type `number`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > minimum and exclusiveMinimum > simplified to exclusiveMinimum when exclusiveMinimum is greater than minimum (B->A)",
    ],
    docs: [false, { type: "number", minimum: 1, exclusiveMinimum: 3 }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-098",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > minimum and exclusiveMinimum > simplified to just exclusiveMinimum when exclusiveMinimum and minimum are equal (A->B)",
    ],
    docs: [{ type: "number", minimum: 3, exclusiveMinimum: 3 }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-099",
    title: "schema `false` (no value was valid) with a schema of type `number`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > minimum and exclusiveMinimum > simplified to just exclusiveMinimum when exclusiveMinimum and minimum are equal (B->A)",
    ],
    docs: [false, { type: "number", minimum: 3, exclusiveMinimum: 3 }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-100",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > minimum and exclusiveMinimum > simplified to minimum when minimum is greater than exclusiveMinimum (A->B)",
    ],
    docs: [{ type: "number", minimum: 3, exclusiveMinimum: 1 }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-101",
    title: "schema `false` (no value was valid) with a schema of type `number`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > minimum and exclusiveMinimum > simplified to minimum when minimum is greater than exclusiveMinimum (B->A)",
    ],
    docs: [false, { type: "number", minimum: 3, exclusiveMinimum: 1 }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-102",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > minimum and maximum > minimum equal than maximum not a contradiction since both are inclusive (A->B)",
    ],
    docs: [{ type: "number", minimum: 2, maximum: 2 }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-103",
    title: "schema `false` (no value was valid) with a schema of type `number`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-number.spec.ts::diff-schemas type number > minimum and maximum > minimum equal than maximum not a contradiction since both are inclusive (B->A)",
    ],
    docs: [false, { type: "number", minimum: 2, maximum: 2 }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-104",
    title: "schema for additional properties `false` (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + properties + required > object containing a contradiction has all constraints relaxed (A->B)",
    ],
    notes: ["RC-AGREE-peer-consensus"],
    docs: [{ additionalProperties: false, properties: { name: false }, required: ["name"] }, {}],
    expect: [
      ["additionalProperties", "remove", "N", 1],
      ["properties/name", "remove", "N", 1],
      ["required/0", "remove", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-105",
    title: "required status to `name` (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > additionalProperties + properties + required > object containing a contradiction has all constraints relaxed (B->A)",
    ],
    docs: [{}, { additionalProperties: false, properties: { name: false }, required: ["name"] }],
    expect: [
      ["required/0", "add", "B", 1],
      ["properties/name", "add", "B", 1],
      ["additionalProperties", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-106",
    title: "maxProperties validator with value `0` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > maxProperties + minProperties > object with minProperties and maxProperties contradiction (A->B)",
    ],
    docs: [{ maxProperties: 0, minProperties: 1 }, {}],
    expect: [
      ["maxProperties", "remove", "N", 1],
      ["minProperties", "remove", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-107",
    title: "maxProperties validator with value `0` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > maxProperties + minProperties > object with minProperties and maxProperties contradiction (B->A)",
    ],
    docs: [{}, { maxProperties: 0, minProperties: 1 }],
    expect: [
      ["maxProperties", "add", "B", 1],
      ["minProperties", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-108",
    title: "schema with the equivalent `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > maxProperties + required > object with required and maxProperties contradiction (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ maxProperties: 1, required: ["amber", "birch"], type: "object" }, false],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-109",
    title: "schema `false` with an equivalent schema (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > maxProperties + required > object with required and maxProperties contradiction (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [false, { maxProperties: 1, required: ["amber", "birch"], type: "object" }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-110",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > maxProperties > object with maxProperties=0 constraint gets constrained to accept nothing (A->B)",
    ],
    docs: [{ maxProperties: 0, type: "object" }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-111",
    title: "schema `false` (no value was valid) with a schema of type `object`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > maxProperties > object with maxProperties=0 constraint gets constrained to accept nothing (B->A)",
    ],
    docs: [false, { maxProperties: 0, type: "object" }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-112",
    title: "maxProperties validator with value `1`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > maxProperties > objects gets a maxProperties constraint (A->B)",
    ],
    docs: [{}, { maxProperties: 1 }],
    expect: [["maxProperties", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-113",
    title: "maxProperties validator with value `1`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > maxProperties > objects gets a maxProperties constraint (B->A)",
    ],
    docs: [{ maxProperties: 1 }, {}],
    expect: [["maxProperties", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-114",
    title: "maxProperties validator from `4` to `1`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > maxProperties > objects with a maxProperties constraint gets maxProperties made more restrictive (A->B)",
    ],
    docs: [{ maxProperties: 4 }, { maxProperties: 1 }],
    expect: [["maxProperties", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-115",
    title: "maxProperties validator from `1` to `4`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > maxProperties > objects with a maxProperties constraint gets maxProperties made more restrictive (B->A)",
    ],
    docs: [{ maxProperties: 1 }, { maxProperties: 4 }],
    expect: [["maxProperties", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-116",
    title: "minProperties validator with value `3`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > minProperties > objects gets a minProperties constraint (A->B)",
    ],
    docs: [{}, { minProperties: 3 }],
    expect: [["minProperties", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-117",
    title: "minProperties validator with value `3`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > minProperties > objects gets a minProperties constraint (B->A)",
    ],
    docs: [{ minProperties: 3 }, {}],
    expect: [["minProperties", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-118",
    title: "minProperties validator from `2` to `5`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > minProperties > objects with minProperties constraint gets minProperties made more restrictive (A->B)",
    ],
    docs: [{ minProperties: 2 }, { minProperties: 5 }],
    expect: [["minProperties", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-119",
    title: "minProperties validator from `5` to `2`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > minProperties > objects with minProperties constraint gets minProperties made more restrictive (B->A)",
    ],
    docs: [{ minProperties: 5 }, { minProperties: 2 }],
    expect: [["minProperties", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-120",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > properties + required > comparing object contradictions at different layers (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [
      { properties: { name: false }, required: ["name"], type: "object" },
      {
        properties: { address: { properties: { amber: false }, required: ["amber"], type: "object" } },
        required: ["address"],
        type: "object",
      },
    ],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-121",
    title: "schema with an equivalent schema (the same values are valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > properties + required > comparing object contradictions at different layers (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [
      {
        properties: { address: { properties: { amber: false }, required: ["amber"], type: "object" } },
        required: ["address"],
        type: "object",
      },
      { properties: { name: false }, required: ["name"], type: "object" },
    ],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-122",
    title: "required status from `amber`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > required >  (A->B)",
    ],
    docs: [{ required: ["amber", "birch"] }, { required: ["birch"] }],
    expect: [["required/0", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-123",
    title: "required status to `birch`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-object.spec.ts::diff-schemas type object > required >  (B->A)",
    ],
    docs: [{ required: ["amber"] }, { required: ["birch", "amber"] }],
    expect: [["required/0", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-124",
    title: "schema `false` (no value was valid) with a schema of type `string`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength > empty string not confused with no string (A->B)",
    ],
    docs: [false, { maxLength: 0, type: "string" }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-125",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength > empty string not confused with no string (B->A)",
    ],
    docs: [{ maxLength: 0, type: "string" }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-126",
    title: "maxLength validator from `3` to `1`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength > string with maxLength constraint has maxLength made more restrictive (A->B)",
    ],
    docs: [{ maxLength: 3 }, { maxLength: 1 }],
    expect: [["maxLength", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-127",
    title: "maxLength validator from `1` to `3`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength > string with maxLength constraint has maxLength made more restrictive (B->A)",
    ],
    docs: [{ maxLength: 1 }, { maxLength: 3 }],
    expect: [["maxLength", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-128",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength > string with maxLength constraint removed (A->B)",
    ],
    docs: [{ maxLength: 1, type: "string" }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-129",
    title: "schema `false` (no value was valid) with a schema of type `string`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength > string with maxLength constraint removed (B->A)",
    ],
    docs: [false, { maxLength: 1, type: "string" }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-130",
    title: "maxLength validator from `7` to `8` (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength and minLength > adding anyOf two string length ranges to existing range (A->B)",
    ],
    docs: [
      { maxLength: 7, minLength: 2, type: "string" },
      {
        anyOf: [
          { maxLength: 8, minLength: 6, type: "string" },
          { maxLength: 3, minLength: 0, type: "string" },
        ],
      },
    ],
    expect: [
      ["anyOf/0/maxLength", "replace", "N", 1],
      ["anyOf/0/minLength", "replace", "B", 1],
      ["anyOf/1", "add", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-131",
    title: "maxLength validator from `8` to `7` (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength and minLength > adding anyOf two string length ranges to existing range (B->A)",
    ],
    docs: [
      {
        anyOf: [
          { maxLength: 8, minLength: 6, type: "string" },
          { maxLength: 3, minLength: 0, type: "string" },
        ],
      },
      { maxLength: 7, minLength: 2, type: "string" },
    ],
    expect: [
      ["anyOf/0/maxLength", "replace", "B", 1],
      ["anyOf/0/minLength", "replace", "N", 1],
      ["anyOf/1", "remove", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-132",
    title: "maxLength validator from `7` to `8` (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength and minLength > adding oneOf string length ranges to existing range (A->B)",
    ],
    docs: [
      { maxLength: 7, minLength: 2, type: "string" },
      {
        oneOf: [
          { maxLength: 8, minLength: 4, type: "string" },
          { maxLength: 5, minLength: 0, type: "string" },
        ],
      },
    ],
    expect: [
      ["oneOf/0/maxLength", "replace", "N", 1],
      ["oneOf/0/minLength", "replace", "B", 1],
      ["oneOf/1", "add", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-133",
    title: "maxLength validator from `8` to `7` (+2 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength and minLength > adding oneOf string length ranges to existing range (B->A)",
    ],
    docs: [
      {
        oneOf: [
          { maxLength: 8, minLength: 4, type: "string" },
          { maxLength: 5, minLength: 0, type: "string" },
        ],
      },
      { maxLength: 7, minLength: 2, type: "string" },
    ],
    expect: [
      ["oneOf/0/maxLength", "replace", "B", 1],
      ["oneOf/0/minLength", "replace", "N", 1],
      ["oneOf/1", "remove", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-134",
    title: "schema `false` (no value was valid) with a schema of type `string`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength and minLength > intersecting string min and max length in allOf are merged (A->B)",
    ],
    docs: [
      false,
      {
        allOf: [
          { maxLength: 7, minLength: 1, type: "string" },
          { maxLength: 5, minLength: 3, type: "string" },
        ],
      },
    ],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-135",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength and minLength > intersecting string min and max length in allOf are merged (B->A)",
    ],
    docs: [
      {
        allOf: [
          { maxLength: 7, minLength: 1, type: "string" },
          { maxLength: 5, minLength: 3, type: "string" },
        ],
      },
      false,
    ],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-136",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength and minLength > non overlapping string length ranges in allOf are ignored (A->B)",
    ],
    docs: [
      false,
      {
        allOf: [
          { maxLength: 7, minLength: 5, type: "string" },
          { maxLength: 4, minLength: 2, type: "string" },
        ],
      },
    ],
    expect: [],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-137",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength and minLength > non overlapping string length ranges in allOf are ignored (B->A)",
    ],
    docs: [
      {
        allOf: [
          { maxLength: 7, minLength: 5, type: "string" },
          { maxLength: 4, minLength: 2, type: "string" },
        ],
      },
      false,
    ],
    expect: [],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-138",
    title: "maxLength validator from `5` to `7` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength and minLength > string length range is expanded in both directions (A->B)",
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength and minLength > string length range is restricted in both directions (B->A)",
    ],
    docs: [
      { maxLength: 5, minLength: 3 },
      { maxLength: 7, minLength: 1 },
    ],
    expect: [
      ["maxLength", "replace", "N", 1],
      ["minLength", "replace", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-139",
    title: "maxLength validator from `7` to `5` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength and minLength > string length range is expanded in both directions (B->A)",
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength and minLength > string length range is restricted in both directions (A->B)",
    ],
    docs: [
      { maxLength: 7, minLength: 1 },
      { maxLength: 5, minLength: 3 },
    ],
    expect: [
      ["maxLength", "replace", "B", 1],
      ["minLength", "replace", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-140",
    title: "maxLength validator from `3` to `7` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength and minLength > string length range shifted so new range doesnt overlap (A->B)",
    ],
    docs: [
      { maxLength: 3, minLength: 1 },
      { maxLength: 7, minLength: 5 },
    ],
    expect: [
      ["maxLength", "replace", "N", 1],
      ["minLength", "replace", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-141",
    title: "maxLength validator from `7` to `3` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength and minLength > string length range shifted so new range doesnt overlap (B->A)",
    ],
    docs: [
      { maxLength: 7, minLength: 5 },
      { maxLength: 3, minLength: 1 },
    ],
    expect: [
      ["maxLength", "replace", "B", 1],
      ["minLength", "replace", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-142",
    title: "maxLength validator from `5` to `7` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength and minLength > string length range shifted so new range partially overlaps (A->B)",
    ],
    docs: [
      { maxLength: 5, minLength: 2 },
      { maxLength: 7, minLength: 4 },
    ],
    expect: [
      ["maxLength", "replace", "N", 1],
      ["minLength", "replace", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-143",
    title: "maxLength validator from `7` to `5` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength and minLength > string length range shifted so new range partially overlaps (B->A)",
    ],
    docs: [
      { maxLength: 7, minLength: 4 },
      { maxLength: 5, minLength: 2 },
    ],
    expect: [
      ["maxLength", "replace", "B", 1],
      ["minLength", "replace", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-144",
    title: "schema with the equivalent `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength and minLength > string with maxLength and minLength contradict each other (A->B)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [{ maxLength: 1, minLength: 3, type: "string" }, false],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-145",
    title: "schema `false` with an equivalent schema (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > maxLength and minLength > string with maxLength and minLength contradict each other (B->A)",
    ],
    notes: ["RC-CONV-js-equivalent-rewrite-annotation"],
    docs: [false, { maxLength: 1, minLength: 3, type: "string" }],
    expect: [["", "replace", "A", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-146",
    title: "minLength validator with value `1`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > minLength > default min string length is set during complement operation (A->B)",
    ],
    docs: [{}, { minLength: 1 }],
    expect: [["minLength", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-147",
    title: "minLength validator with value `1`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > minLength > default min string length is set during complement operation (B->A)",
    ],
    docs: [{ minLength: 1 }, {}],
    expect: [["minLength", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-148",
    title: "minLength validator from `3` to `1`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > minLength > string with minLength constraint has minLength made less restrictive (A->B)",
    ],
    docs: [{ minLength: 3 }, { minLength: 1 }],
    expect: [["minLength", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-149",
    title: "minLength validator from `1` to `3`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > minLength > string with minLength constraint has minLength made less restrictive (B->A)",
    ],
    docs: [{ minLength: 1 }, { minLength: 3 }],
    expect: [["minLength", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-150",
    title: "schema with `false` (no value is valid)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > minLength > string with minLength constraint removed (A->B)",
    ],
    docs: [{ minLength: 1, type: "string" }, false],
    expect: [["", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-151",
    title: "schema `false` (no value was valid) with a schema of type `string`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type-string.spec.ts::diff-schemas type string > minLength > string with minLength constraint removed (B->A)",
    ],
    docs: [false, { minLength: 1, type: "string" }],
    expect: [["", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-152",
    title: "type definition",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > empty schema vs list of types (A->B)",
    ],
    docs: [{}, { type: ["integer", "number", "object", "null", "boolean", "array"] }],
    expect: [["type", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-153",
    title: "type definition",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > empty schema vs list of types (B->A)",
    ],
    docs: [{ type: ["integer", "number", "object", "null", "boolean", "array"] }, {}],
    expect: [["type", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-154",
    title: "`string` type (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > multiple types added and removed (A->B)",
    ],
    docs: [{ type: ["number", "string", "boolean"] }, { type: "number" }],
    expect: [
      ["type/1", "remove", "B", 1],
      ["type/2", "remove", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-155",
    title: "`string` type (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > multiple types added and removed (B->A)",
    ],
    docs: [{ type: "number" }, { type: ["number", "string", "boolean"] }],
    expect: [
      ["type/1", "add", "N", 1],
      ["type/2", "add", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-156",
    title: "type definition from `number` to `string`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > type added and removed (A->B)",
    ],
    docs: [{ type: "number" }, { type: "string" }],
    expect: [["type", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-157",
    title: "type definition from `string` to `number`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > type added and removed (B->A)",
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas.spec.ts::diff-schemas > additionsFound and removalsFound > should return additions and removals found",
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@type/basic.json",
    ],
    docs: [{ type: "string" }, { type: "number" }],
    expect: [["type", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-158",
    title: "`array` type",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > type array is changed (A->B)",
    ],
    docs: [{ type: ["string", "array"] }, { type: "string" }],
    expect: [["type/1", "remove", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-159",
    title: "`array` type",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > type array is changed (B->A)",
    ],
    docs: [{ type: "string" }, { type: ["string", "array"] }],
    expect: [["type/1", "add", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-160",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > type as array vs single type that are the same (A->B)",
    ],
    docs: [{ type: "string" }, { type: ["string"] }],
    expect: [],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-161",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > type as array vs single type that are the same (B->A)",
    ],
    docs: [{ type: ["string"] }, { type: "string" }],
    expect: [],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-162",
    title: "`boolean` type",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > type boolean is changed (A->B)",
    ],
    docs: [{ type: ["string", "boolean"] }, { type: "string" }],
    expect: [["type/1", "remove", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-163",
    title: "`boolean` type",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > type boolean is changed (B->A)",
    ],
    docs: [{ type: "string" }, { type: ["string", "boolean"] }],
    expect: [["type/1", "add", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-164",
    title: "`integer` type",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > type integer is changed (A->B)",
    ],
    docs: [{ type: ["string", "integer"] }, { type: "string" }],
    expect: [["type/1", "remove", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-165",
    title: "`integer` type",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > type integer is changed (B->A)",
    ],
    docs: [{ type: "string" }, { type: ["string", "integer"] }],
    expect: [["type/1", "add", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-166",
    title: "`null` type",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > type null is changed (A->B)",
    ],
    docs: [{ type: ["string", "null"] }, { type: "string" }],
    expect: [["type/1", "remove", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-167",
    title: "`null` type",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > type null is changed (B->A)",
    ],
    docs: [{ type: "string" }, { type: ["string", "null"] }],
    expect: [["type/1", "add", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-168",
    title: "`number` type",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > type number is changed (A->B)",
    ],
    docs: [{ type: ["string", "number"] }, { type: "string" }],
    expect: [["type/1", "remove", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-169",
    title: "`number` type",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > type number is changed (B->A)",
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@type/extend_type.json",
    ],
    docs: [{ type: "string" }, { type: ["string", "number"] }],
    expect: [["type/1", "add", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-170",
    title: "`object` type",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > type object is changed (A->B)",
    ],
    docs: [{ type: ["string", "object"] }, { type: "string" }],
    expect: [["type/1", "remove", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-171",
    title: "`object` type",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > type object is changed (B->A)",
    ],
    docs: [{ type: "string" }, { type: ["string", "object"] }],
    expect: [["type/1", "add", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-172",
    title: "`string` type",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > type string is changed (A->B)",
    ],
    docs: [{ type: ["number", "string"] }, { type: "number" }],
    expect: [["type/1", "remove", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-173",
    title: "`string` type",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas-type.spec.ts::diff-schemas type > type string is changed (B->A)",
    ],
    docs: [{ type: "number" }, { type: ["number", "string"] }],
    expect: [["type/1", "add", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-174",
    title: "`string` type to `{.*}` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas.spec.ts::diff-schemas > type array + type object > additionalProperties and items constraints get relaxed to support a new type (A->B)",
    ],
    docs: [
      { additionalProperties: { type: "number" }, items: { type: "number" }, type: ["array"] },
      { additionalProperties: { type: ["number", "string"] }, items: { type: ["number", "string"] }, type: ["array"] },
    ],
    expect: [
      ["additionalProperties/type/1", "add", "N", 1],
      ["items/type/1", "add", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-175",
    title: "`string` type from `{.*}` (+1 more)",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas.spec.ts::diff-schemas > type array + type object > additionalProperties and items constraints get relaxed to support a new type (B->A)",
    ],
    docs: [
      { additionalProperties: { type: ["number", "string"] }, items: { type: ["number", "string"] }, type: ["array"] },
      { additionalProperties: { type: "number" }, items: { type: "number" }, type: ["array"] },
    ],
    expect: [
      ["additionalProperties/type/1", "remove", "B", 1],
      ["items/type/1", "remove", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-176",
    title: "no change",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas.spec.ts::diff-schemas > validation > should dereference schemas before validating",
    ],
    notes: ["RC-HARNESS-jsd-error-test"],
    docs: [
      { components: { schemas: { amber: {} } }, properties: { birch: { $ref: "#/components/schemas/amber" } } },
      { components: { schemas: { amber: {} } }, properties: { birch: { $ref: "#/components/schemas/amber" } } },
    ],
    expect: [],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-177",
    title: "type definition from `string` to `amber-type`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas.spec.ts::diff-schemas > validation > should return an error when the destination schema is not valid",
    ],
    docs: [{ type: "string" }, { type: "amber-type" }],
    expect: [["type", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-178",
    title: "type definition from `amber-type` to `string`",
    covers: [
      "cmx:json-schema-diff:npm/json-schema-diff-1.0.0/package/test/unit/json-schema-diff/diff-schemas.spec.ts::diff-schemas > validation > should return an error when the source schema is not valid",
    ],
    docs: [{ type: "amber-type" }, { type: "string" }],
    expect: [["type", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-179",
    title: "minLength validator from `3` to `2`",
    covers: ["cmx:openapi-changes:cmd/json_schema_test.go::TestJSONSchemaExplicitAndConfig#minLength 3->2"],
    docs: [{ minLength: 3 }, { minLength: 2 }],
    expect: [["minLength", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-180",
    title: "required status to `id`",
    covers: ["cmx:openapi-changes:cmd/json_schema_test.go::TestJSONSchemaSingleRootCommands"],
    docs: [
      { $schema: "https://json-schema.org/draft/2020-12/schema", $id: "https://schemas.example.cedar/delta" },
      {
        $schema: "https://json-schema.org/draft/2020-12/schema",
        $id: "https://schemas.example.cedar/delta",
        required: ["id"],
      },
    ],
    expect: [["required/0", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-181",
    title: "type definition `number` (+3 more)",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@const/const_in_any_of_1.json"],
    docs: [{ anyOf: [{ type: "number" }, { type: "string" }] }, { anyOf: [{ const: 1 }, { const: "1" }] }],
    expect: [
      ["anyOf/0/type", "remove", "N", 1],
      ["anyOf/0/const", "add", "B", 1],
      ["anyOf/1/type", "remove", "N", 1],
      ["anyOf/1/const", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-182",
    title: "type definition `number` (+2 more)",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@const/const_in_any_of_2.json"],
    docs: [
      { anyOf: [{ type: "number" }, { type: "string" }, { const: 1 }] },
      { anyOf: [{ const: 1 }, { const: "1" }] },
    ],
    expect: [
      ["anyOf/1/type", "remove", "N", 1],
      ["anyOf/1/const", "add", "B", 1],
      ["anyOf/1", "remove", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-183",
    title: 'constant value from `{"key":"value"}` to `"1"` (+3 more)',
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@const/const_in_any_of_3.json"],
    docs: [
      { anyOf: [{ type: "object" }, { type: "string" }, { const: { key: "value" } }] },
      { anyOf: [{ properties: { key: { const: "value" } } }, { const: "1" }] },
    ],
    expect: [
      ["anyOf/1/const", "replace", "B", 1],
      ["anyOf/0/type", "remove", "N", 1],
      ["anyOf/0/properties/key", "add", "N", 1],
      ["anyOf/1", "remove", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-184",
    title: 'constant value `{"key":"value"}` (+1 more)',
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@const/const_in_properties.json"],
    notes: ["RC-TOOL-sentry-silent-widening"],
    docs: [{ const: { key: "value" } }, { properties: { key: { const: "value" } } }],
    expect: [
      ["const", "remove", "N", 1],
      ["properties/key", "add", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-185",
    title: "constant value from `amber` to `1`",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@const/const_string_to_const_number.json",
    ],
    docs: [{ const: "amber" }, { const: 1 }],
    expect: [["const", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-186",
    title: "constant value from `amber` to `birch`",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@const/const_string_to_other_const_string.json",
    ],
    docs: [{ const: "amber" }, { const: "birch" }],
    expect: [["const", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-187",
    title: "type definition `integer` (+1 more)",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@const/integer_to_const_string.json",
    ],
    docs: [{ type: "integer" }, { const: "amber" }],
    expect: [
      ["type", "remove", "N", 1],
      ["const", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-188",
    title: "type definition `number` (+1 more)",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@const/number_to_const_string.json",
    ],
    docs: [{ type: "number" }, { const: "amber" }],
    expect: [
      ["type", "remove", "N", 1],
      ["const", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-189",
    title: "type definition `object` (+1 more)",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@const/object_to_const_object.json",
    ],
    docs: [{ type: "object" }, { const: { key: "value" } }],
    expect: [
      ["type", "remove", "N", 1],
      ["const", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-190",
    title: "type definition `string` (+1 more)",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@const/string_to_const_number.json",
    ],
    docs: [{ type: "string" }, { const: 1 }],
    expect: [
      ["type", "remove", "N", 1],
      ["const", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-191",
    title: "possible value `cedar`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@enum/add.json"],
    docs: [{ enum: ["amber", "birch", "info"] }, { enum: ["amber", "birch", "info", "cedar"] }],
    expect: [["enum/3", "add", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-192",
    title: "possible value from `birch` to `info`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@enum/add_and_remove.json"],
    docs: [{ enum: ["amber", "birch"] }, { enum: ["amber", "info"] }],
    expect: [["enum/1", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-193",
    title: "possible values `amber`, `birch`, `info`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@enum/add_constraint.json"],
    docs: [{}, { enum: ["amber", "birch", "info"] }],
    expect: [["enum", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-194",
    title: "possible value `birch`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@enum/mixed_types.json"],
    docs: [{ enum: ["amber", 1, null, true] }, { enum: ["amber", 1, null, true, "birch"] }],
    expect: [["enum/4", "add", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-195",
    title: "possible value `4`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@enum/number_values.json"],
    docs: [{ enum: [1, 2, 3] }, { enum: [1, 2, 3, 4] }],
    expect: [["enum/3", "add", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-196",
    title: "possible value `delta`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@enum/real_world_event_type.json"],
    docs: [{ enum: ["amber", "birch", "cedar", "default"] }, { enum: ["amber", "birch", "cedar", "default", "delta"] }],
    expect: [["enum/4", "add", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-197",
    title: "possible value `cedar`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@enum/remove.json"],
    docs: [{ enum: ["amber", "birch", "info", "cedar"] }, { enum: ["amber", "birch", "info"] }],
    expect: [["enum/3", "remove", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-198",
    title: "possible values `amber`, `birch`, `info`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@enum/remove_constraint.json"],
    docs: [{ enum: ["amber", "birch", "info"] }, {}],
    expect: [["enum", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-199",
    title: "no change",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@enum/unchanged.json"],
    docs: [{ enum: ["amber"] }, { enum: ["amber"] }],
    expect: [],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-200",
    title: "value format `email`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@format/format_add.json"],
    docs: [{}, { format: "email" }],
    expect: [["format", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-201",
    title: "value format from `uuid` to `date-time`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@format/format_change.json"],
    docs: [{ format: "uuid" }, { format: "date-time" }],
    expect: [["format", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-202",
    title: "value format `uri`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@format/format_remove.json"],
    docs: [{ format: "uri" }, {}],
    expect: [["format", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-203",
    title: "maxLength validator with value `10`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@max_length/max_length_add.json"],
    docs: [{}, { maxLength: 10 }],
    expect: [["maxLength", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-204",
    title: "maxLength validator from `10` to `5`",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@max_length/max_length_decrease.json",
    ],
    docs: [{ maxLength: 10 }, { maxLength: 5 }],
    expect: [["maxLength", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-205",
    title: "maxLength validator from `5` to `10`",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@max_length/max_length_increase.json",
    ],
    docs: [{ maxLength: 5 }, { maxLength: 10 }],
    expect: [["maxLength", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-206",
    title: "maxLength validator with value `10`",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@max_length/max_length_remove.json",
    ],
    docs: [{ maxLength: 10 }, {}],
    expect: [["maxLength", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-207",
    title: "minLength validator with value `5`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@min_length/min_length_add.json"],
    docs: [{}, { minLength: 5 }],
    expect: [["minLength", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-208",
    title: "minLength validator from `5` to `3`",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@min_length/min_length_decrease.json",
    ],
    docs: [{ minLength: 5 }, { minLength: 3 }],
    expect: [["minLength", "replace", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-209",
    title: "minLength validator from `3` to `5`",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@min_length/min_length_increase.json",
    ],
    docs: [{ minLength: 3 }, { minLength: 5 }],
    expect: [["minLength", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-210",
    title: "minLength validator with value `5`",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@min_length/min_length_remove.json",
    ],
    docs: [{ minLength: 5 }, {}],
    expect: [["minLength", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-211",
    title: "pattern validator with value `^[a-z]+$`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@pattern/pattern_add.json"],
    docs: [{}, { pattern: "^[a-z]+$" }],
    expect: [["pattern", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-212",
    title: "pattern validator from `^[a-z]+$` to `^[A-Z]+$`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@pattern/pattern_change.json"],
    docs: [{ pattern: "^[a-z]+$" }, { pattern: "^[A-Z]+$" }],
    expect: [["pattern", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-213",
    title: "pattern validator with value `^[a-z]+$`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@pattern/pattern_remove.json"],
    docs: [{ pattern: "^[a-z]+$" }, {}],
    expect: [["pattern", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-214",
    title: "maximum validator with value `1`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@range/add_maximum.json"],
    docs: [{}, { maximum: 1 }],
    expect: [["maximum", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-215",
    title: "minimum validator with value `1`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@range/add_minimum.json"],
    docs: [{}, { minimum: 1 }],
    expect: [["minimum", "add", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-216",
    title: "minimum validator with value `1` to `[1]` (+1 more)",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@range/add_minimum_in_array.json"],
    docs: [
      { items: [{ const: "amber" }, { $ref: "#/definitions/Birch" }], definitions: { Birch: {} } },
      { items: [{ const: "amber" }, { $ref: "#/definitions/Birch" }], definitions: { Birch: { minimum: 1 } } },
    ],
    expect: [
      ["items/1/minimum", "add", "B", 1],
      ["definitions/Birch/minimum", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-217",
    title: "minimum validator with value `1` (+3 more)",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@range/all.json"],
    docs: [
      { minimum: 1, exclusiveMaximum: 100 },
      { exclusiveMinimum: 3, maximum: 30 },
    ],
    expect: [
      ["minimum", "remove", "N", 1],
      ["exclusiveMaximum", "remove", "N", 1],
      ["exclusiveMinimum", "add", "B", 1],
      ["maximum", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-218",
    title: "minimum validator from `1` to `1.3`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@range/change_minimum.json"],
    docs: [{ minimum: 1 }, { minimum: 1.3 }],
    expect: [["minimum", "replace", "B", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-219",
    title: "minimum validator from `1` to `1.5` (+1 more)",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@range/change_minimum_and_maximum.json",
    ],
    docs: [
      { minimum: 1, maximum: 2 },
      { minimum: 1.5, maximum: 2.5 },
    ],
    expect: [
      ["minimum", "replace", "B", 1],
      ["maximum", "replace", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-220",
    title: "minimum validator with value `1` (+1 more)",
    covers: [
      "cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@range/minimum_to_exclusive_maximum.json",
    ],
    docs: [{ minimum: 1 }, { exclusiveMaximum: 1 }],
    expect: [
      ["minimum", "remove", "N", 1],
      ["exclusiveMaximum", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-221",
    title: "minimum validator with value `1` (+1 more)",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@range/redundant_minimum_1.json"],
    docs: [{ minimum: 1, exclusiveMinimum: 1 }, { exclusiveMinimum: 0.4 }],
    expect: [
      ["minimum", "remove", "N", 1],
      ["exclusiveMinimum", "replace", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-222",
    title: "minimum validator with value `1` (+1 more)",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@range/redundant_minimum_2.json"],
    docs: [{ minimum: 1, exclusiveMinimum: 2 }, { exclusiveMinimum: 0.4 }],
    expect: [
      ["minimum", "remove", "N", 1],
      ["exclusiveMinimum", "replace", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-223",
    title: "minimum validator with value `1` (+1 more)",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@range/redundant_minimum_3.json"],
    notes: ["RC-TOOL-sentry-redundant-bound"],
    docs: [{ minimum: 1, exclusiveMinimum: 0.5 }, { exclusiveMinimum: 0.4 }],
    expect: [
      ["minimum", "remove", "N", 1],
      ["exclusiveMinimum", "replace", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-224",
    title: "maximum validator with value `1`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@range/remove_maximum.json"],
    docs: [{ maximum: 1 }, {}],
    expect: [["maximum", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-225",
    title: "minimum validator with value `1`",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@range/remove_minimum.json"],
    docs: [{ minimum: 1 }, {}],
    expect: [["minimum", "remove", "N", 1]],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-226",
    title: "maximum validator with value `1` (+1 more)",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@range/to_exclusive_maximum.json"],
    docs: [{ maximum: 1 }, { exclusiveMaximum: 1 }],
    expect: [
      ["maximum", "remove", "N", 1],
      ["exclusiveMaximum", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-227",
    title: "minimum validator with value `1` (+1 more)",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@range/to_exclusive_minimum.json"],
    docs: [{ minimum: 1 }, { exclusiveMinimum: 1 }],
    expect: [
      ["minimum", "remove", "N", 1],
      ["exclusiveMinimum", "add", "B", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-228",
    title: "constant value `amber` (+1 more)",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@type/extend_from_const.json"],
    notes: ["RC-JS-keywordwise-narrowing-ignores-sibling"],
    docs: [{ const: "amber" }, { type: ["string"] }],
    expect: [
      ["const", "remove", "N", 1],
      ["type", "add", "N", 1],
    ],
  },
  {
    id: "AD-JSONSCHEMA-KEYWORDS-229",
    title: "type definition (+1 more)",
    covers: ["cmx:sentry-jsd:getsentry_json-schema-diff/tests/test.rs::from_fixtures@type/restrict_to_const.json"],
    docs: [{ type: ["string"] }, { const: "amber" }],
    expect: [
      ["type", "remove", "N", 1],
      ["const", "add", "B", 1],
    ],
  },
]
