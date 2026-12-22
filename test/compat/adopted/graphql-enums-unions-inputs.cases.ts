// Adopted cases, graphql-enums-unions-inputs: 88 asd-authored cases covering 104 original tests of other diff tools
// (ambro17-gsd 24, compat-suites 30, fork 1, graphql-inspector 39, graphql-js 8, graphql-schema-diff 2); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-001",
    title: "description of input field `Amber.birch` from `Text 1` to `Text 2`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_argument.py::test_argument_description_changed"],
    sdl: [
      `input Amber {
  "Text 1"
  birch: Int
}

type Cedar {
  delta(ember: Amber): Float
}`,
      `input Amber {
  "Text 2"
  birch: Int
}

type Cedar {
  delta(ember: Amber): Float
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-002",
    title: "description `Text 1` to enum value `Birch.AMBER`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_enum.py::test_description_added"],
    sdl: [
      `type Query {
  amber: Int
}

enum Birch {
  AMBER
}`,
      `type Query {
  amber: Int
}

enum Birch {
  "Text 1"
  AMBER
}`,
    ],
    expect: [["components/enums/Birch/values/AMBER/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-003",
    title: "description of enum value `Birch.AMBER` from `Text 1` to `Text 2`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_enum.py::test_description_changed"],
    sdl: [
      `type Query {
  amber: Int
}

enum Birch {
  "Text 1"
  AMBER
}`,
      `type Query {
  amber: Int
}

enum Birch {
  "Text 2"
  AMBER
}`,
    ],
    expect: [["components/enums/Birch/values/AMBER/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-004",
    title: "enum value `CEDAR` from enum `Birch`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_enum.py::test_enum_value_removed"],
    sdl: [
      `type Query {
  amber: String
}

enum Birch {
  AMBER
  CEDAR
}`,
      `type Query {
  amber: String
}

enum Birch {
  AMBER
}`,
    ],
    expect: [["components/enums/Birch/values/CEDAR", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-005",
    title: "enum value `CEDAR` to enum `Birch` (+1 more)",
    covers: ["cmx:ambro17-gsd:tests/diff/test_enum.py::test_enums_added"],
    sdl: [
      `type Query {
  amber: String
}

enum Birch {
  AMBER
}`,
      `type Query {
  amber: String
}

enum Birch {
  AMBER
  CEDAR
  DELTA
}`,
    ],
    expect: [
      ["components/enums/Birch/values/CEDAR", "add", "R", 1],
      ["components/enums/Birch/values/DELTA", "add", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-006",
    title: "input field `cedar` to input type `Amber`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_input_object.py::test_add_non_null_input_field"],
    sdl: [
      `input Amber {
  birch: [String]
}`,
      `input Amber {
  birch: [String]
  cedar: Float!
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/cedar", "add", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-007",
    title: "input field `cedar` to input type `Amber`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_input_object.py::test_input_field_added_field"],
    sdl: [
      `input Amber {
  birch: [String]
}`,
      `input Amber {
  birch: [String]
  cedar: Float
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-008",
    title: "input field `cedar` from input type `Amber`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_input_object.py::test_input_field_added_field#2"],
    sdl: [
      `input Amber {
  birch: [String]
  cedar: Float
}`,
      `input Amber {
  birch: [String]
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/cedar", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-009",
    title: "type of input field `Amber.birch` from `Int` to `[Int]`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_input_object.py::test_input_field_changed_from_list_to_scalar"],
    sdl: [
      `input Amber {
  birch: Int
}`,
      `input Amber {
  birch: [Int]
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-010",
    title: "default value of input field `Amber.birch` from `0` to `100`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_input_object.py::test_input_field_default_value_changed"],
    sdl: [
      `input Amber {
  birch: Int = 0
}`,
      `input Amber {
  birch: Int = 100
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/default", "replace", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-011",
    title: "description of input field `Amber.birch` from `Text 1` to `Text 2`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_input_object.py::test_input_field_description_changed"],
    sdl: [
      `input Amber {
  "Text 1"
  birch: Int
}`,
      `input Amber {
  "Text 2"
  birch: Int
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-012",
    title: "non-null status from input field `Amber.birch`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_input_object.py::test_input_field_dropped_non_null_constraint"],
    sdl: [
      `input Amber {
  birch: String!
}`,
      `input Amber {
  birch: String
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/nonNull", "remove", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-013",
    title: "type of input field `Amber.birch` from `[Int]` to `[String]`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_input_object.py::test_input_field_inner_type_changed"],
    sdl: [
      `input Amber {
  birch: [Int]
}`,
      `input Amber {
  birch: [String]
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/items/type", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-014",
    title: "no change",
    covers: [
      "cmx:ambro17-gsd:tests/diff/test_input_object.py::test_input_field_no_diff",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > order changed",
    ],
    sdl: [
      `input Amber {
  birch: String!
}`,
      `input Amber {
  birch: String!
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-015",
    title: "non-null status to input field `Amber.birch`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_input_object.py::test_input_field_now_is_not_nullable"],
    sdl: [
      `input Amber {
  birch: ID
}`,
      `input Amber {
  birch: ID!
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/nonNull", "add", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-016",
    title: "type of input field `Amber.cedar` from `Int` to `Float` (+1 more)",
    covers: ["cmx:ambro17-gsd:tests/diff/test_input_object.py::test_input_field_type_changed"],
    sdl: [
      `input Amber {
  birch: String!
  cedar: Int
}`,
      `input Amber {
  birch: String!
  cedar: Float!
}`,
    ],
    expect: [
      ["components/inputObjects/Amber/properties/cedar/type", "replace", "B", 1],
      ["components/inputObjects/Amber/properties/cedar/nonNull", "add", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-017",
    title: "non-null status from input field `Amber.birch`",
    covers: [
      "cmx:ambro17-gsd:tests/diff/test_input_object.py::test_input_field_type_nullability_change_on_lists_of_the_same_underlying_types",
    ],
    sdl: [
      `input Amber {
  birch: [ID!]!
}`,
      `input Amber {
  birch: [ID!]
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/nonNull", "remove", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-018",
    title: "non-null status from input field `Amber.birch` (+1 more)",
    covers: [
      "cmx:ambro17-gsd:tests/diff/test_input_object.py::test_input_field_type_nullability_change_on_lists_of_the_same_underlying_types#2",
    ],
    notes: ["RC-TOOL-ambro17-input-nullability-loosened"],
    sdl: [
      `input Amber {
  birch: [ID!]!
}`,
      `input Amber {
  birch: [ID]
}`,
    ],
    expect: [
      ["components/inputObjects/Amber/properties/birch/nonNull", "remove", "N", 1],
      ["components/inputObjects/Amber/properties/birch/items/nonNull", "remove", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-019",
    title: "type of input field `Amber.birch` from `[ID!]` to `ID` (+1 more)",
    covers: [
      "cmx:ambro17-gsd:tests/diff/test_input_object.py::test_input_field_type_nullability_change_on_lists_of_the_same_underlying_types#3",
    ],
    sdl: [
      `input Amber {
  birch: [ID!]!
}`,
      `input Amber {
  birch: ID
}`,
    ],
    expect: [
      ["components/inputObjects/Amber/properties/birch", "replace", "B", 1],
      ["components/inputObjects/Amber/properties/birch/nonNull", "remove", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-020",
    title: "union member `Delta` to union `Ember`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_union.py::test_add_type_to_union"],
    sdl: [
      `type Query {
  amber: Int
}

type Birch

type Cedar

type Delta

union Ember = Birch | Cedar`,
      `type Query {
  amber: Int
}

type Birch

type Cedar

type Delta

union Ember = Birch | Cedar | Delta`,
    ],
    expect: [["components/unions/Ember/oneOf/2", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-021",
    title: "union member `Delta` from union `Ember`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_union.py::test_add_type_to_union#2"],
    sdl: [
      `type Query {
  amber: Int
}

type Birch

type Cedar

type Delta

union Ember = Birch | Cedar | Delta`,
      `type Query {
  amber: Int
}

type Birch

type Cedar

type Delta

union Ember = Birch | Cedar`,
    ],
    expect: [["components/unions/Ember/oneOf/2", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-022",
    title: "enum value `CEDAR` to enum `Amber`",
    covers: [
      "cmx:ambro17-gsd:tests/test_validation_rules.py::test_enum_added_without_desc",
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findDangerousChanges > should detect if a value was added to an enum type [findDangerousChanges]",
      "gjs:VALUE_ADDED_TO_ENUM",
    ],
    sdl: [
      `enum Amber {
  BIRCH
}`,
      `enum Amber {
  BIRCH
  CEDAR
}`,
    ],
    expect: [["components/enums/Amber/values/CEDAR", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-023",
    title: "enum value `CEDAR` to enum `Amber`",
    covers: ["cmx:ambro17-gsd:tests/test_validation_rules.py::test_enum_added_without_desc#2"],
    sdl: [
      `enum Amber {
  BIRCH
}`,
      `enum Amber {
  BIRCH
  "Text 1"
  CEDAR
}`,
    ],
    expect: [["components/enums/Amber/values/CEDAR", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-024",
    title: "description `Text 1` from enum value `Amber.BIRCH`",
    covers: ["cmx:ambro17-gsd:tests/test_validation_rules.py::test_enum_value_removing_desc"],
    sdl: [
      `enum Amber {
  "Text 1"
  BIRCH
}`,
      `enum Amber {
  BIRCH
}`,
    ],
    expect: [["components/enums/Amber/values/BIRCH/description", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-025",
    title: "type of field `Query.amber` from `Amber` to `Cedar`",
    covers: ["cmx:fork:test/graphapi.diff.test.ts::e2e tests for GraphAPI compare union with "],
    sdl: [
      `type Query {
  amber: Amber
}

type Amber {
  birch: ID!
}

union Cedar`,
      `type Query {
  amber: Cedar
}

type Amber {
  birch: ID!
}

union Cedar`,
    ],
    expect: [["queries/amber/$ref", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-026",
    title: "default value of input field `Amber.birch` from `1` to `2`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > default value > changed nested input field default is reported on the argument",
      "gi:FIELD_ARGUMENT_DEFAULT_CHANGED",
      "gi:INPUT_FIELD_DEFAULT_VALUE_CHANGED",
    ],
    sdl: [
      `input Amber {
  birch: Int = 1
}

type Query {
  cedar(amber: Amber = {}): String
}`,
      `input Amber {
  birch: Int = 2
}

type Query {
  cedar(amber: Amber = {}): String
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/default", "replace", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-027",
    title: "enum value `CEDAR` from enum `birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/enum.test.ts::enum > removal of a deprecated field",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/enum.test.ts::enum > removal of a deprecated field#2",
      "gi:ENUM_VALUE_REMOVED",
    ],
    notes: ["RC-HARNESS-gi-opt-in-rule"],
    sdl: [
      `type Query {
  amber: String
}

enum birch {
  CEDAR @deprecated(reason: "Text 1")
  DELTA
}`,
      `type Query {
  amber: String
}

enum birch {
  DELTA
}`,
    ],
    expect: [["components/enums/birch/values/CEDAR", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-028",
    title: "enum value `DELTA` to enum `birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/enum.test.ts::enum > value added",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/enum.test.ts::enum > value added should be Breaking when dangerousBreaking rule is used",
      "gi:ENUM_VALUE_ADDED",
    ],
    notes: ["RC-HARNESS-gi-opt-in-rule"],
    sdl: [
      `type Query {
  amber: String
}

enum birch {
  CEDAR
}`,
      `type Query {
  amber: String
}

enum birch {
  CEDAR
  DELTA
}`,
    ],
    expect: [["components/enums/birch/values/DELTA", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-029",
    title: "enum value `DELTA` from enum `birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/enum.test.ts::enum > value removed",
      "gi:ENUM_VALUE_REMOVED",
    ],
    sdl: [
      `type Query {
  amber: String
}

enum birch {
  CEDAR
  DELTA
}`,
      `type Query {
  amber: String
}

enum birch {
  CEDAR
}`,
    ],
    expect: [["components/enums/birch/values/DELTA", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-030",
    title: "input field `cedar` to input type `Amber` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > added",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > added#2",
      "gi:INPUT_FIELD_ADDED",
    ],
    sdl: [
      `input Amber {
  birch: String!
}`,
      `input Amber {
  birch: String!
  cedar: String!
  delta: String
}`,
    ],
    expect: [
      ["components/inputObjects/Amber/properties/cedar", "add", "B", 1],
      ["components/inputObjects/Amber/properties/delta", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-031",
    title: "input field `cedar` to input type `Amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > added with a default value",
      "gi:INPUT_FIELD_ADDED",
    ],
    sdl: [
      `input Amber {
  birch: String!
}`,
      `input Amber {
  birch: String!
  cedar: String! = "Text 1"
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/cedar", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-032",
    title: "default value `Text 1` to input field `Amber.birch` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > default value added",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > default value added#2",
      "gi:INPUT_FIELD_DEFAULT_VALUE_CHANGED",
    ],
    sdl: [
      `input Amber {
  birch: String!
  cedar: String
}`,
      `input Amber {
  birch: String! = "Text 1"
  cedar: String = "Text 2"
}`,
    ],
    expect: [
      ["components/inputObjects/Amber/properties/birch/default", "add", "N", 1],
      ["components/inputObjects/Amber/properties/cedar/default", "add", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-033",
    title: "default value `Text 1` from input field `Amber.birch` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > default value removed",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > default value removed#2",
      "gi:INPUT_FIELD_DEFAULT_VALUE_CHANGED",
    ],
    notes: ["RC-CONV-gql-default-removed-non-null"],
    sdl: [
      `input Amber {
  birch: String! = "Text 1"
  cedar: String = "Text 2"
}`,
      `input Amber {
  birch: String!
  cedar: String
}`,
    ],
    expect: [
      ["components/inputObjects/Amber/properties/birch/default", "remove", "B", 1],
      ["components/inputObjects/Amber/properties/cedar/default", "remove", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-034",
    title: "description of input field `Amber.birch` from `Text 1` to `Text 3` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > description changed / added / removed",
      "gi:INPUT_FIELD_DESCRIPTION_ADDED",
      "gi:INPUT_FIELD_DESCRIPTION_CHANGED",
      "gi:INPUT_FIELD_DESCRIPTION_REMOVED",
    ],
    sdl: [
      `input Amber {
  "Text 1"
  birch: String!
  "Text 2"
  cedar: String!
  delta: String!
}`,
      `input Amber {
  "Text 3"
  birch: String!
  cedar: String!
  "Text 4"
  delta: String!
}`,
    ],
    expect: [
      ["components/inputObjects/Amber/properties/birch/description", "replace", "A", 1],
      ["components/inputObjects/Amber/properties/cedar/description", "remove", "A", 1],
      ["components/inputObjects/Amber/properties/delta/description", "add", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-035",
    title: "no change",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > detects a changed programmatic default value",
      "gi:INPUT_FIELD_DEFAULT_VALUE_CHANGED",
    ],
    notes: ["RC-HARNESS-gi-programmatic-default"],
    sdl: [
      `input Amber

type Query {
  birch(cedar: Amber): String
}`,
      `input Amber

type Query {
  birch(cedar: Amber): String
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-036",
    title: "non-null status to input field `Amber.birch` (+5 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > field made non-optional",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > field made non-optional#2",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > field made non-optional#3",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > field made non-optional#4",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > field made non-optional#5",
      "gi:INPUT_FIELD_DEFAULT_VALUE_CHANGED",
      "gi:INPUT_FIELD_TYPE_CHANGED",
    ],
    sdl: [
      `input Amber {
  birch: String
  cedar: [String!]
  delta: [String]!
  ember: String = "Text 1"
  fable: String = "Text 2"
}`,
      `input Amber {
  birch: String!
  cedar: [String!]!
  delta: [String!]!
  ember: String! = "Text 3"
  fable: String! = "Text 2"
}`,
    ],
    expect: [
      ["components/inputObjects/Amber/properties/birch/nonNull", "add", "B", 1],
      ["components/inputObjects/Amber/properties/cedar/nonNull", "add", "B", 1],
      ["components/inputObjects/Amber/properties/delta/items/nonNull", "add", "B", 1],
      ["components/inputObjects/Amber/properties/ember/default", "replace", "R", 1],
      ["components/inputObjects/Amber/properties/ember/nonNull", "add", "N", 1],
      ["components/inputObjects/Amber/properties/fable/nonNull", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-037",
    title: "non-null status from input field `Amber.birch` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > field made optional",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > field made optional#2",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > field made optional#3",
      "gi:INPUT_FIELD_TYPE_CHANGED",
    ],
    sdl: [
      `input Amber {
  birch: String!
  cedar: [String!]!
  delta: [String!]!
}`,
      `input Amber {
  birch: String
  cedar: [String!]
  delta: [String]!
}`,
    ],
    expect: [
      ["components/inputObjects/Amber/properties/birch/nonNull", "remove", "N", 1],
      ["components/inputObjects/Amber/properties/cedar/nonNull", "remove", "N", 1],
      ["components/inputObjects/Amber/properties/delta/items/nonNull", "remove", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-038",
    title: "input field `cedar` from input type `Amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > field removed",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > removed",
      "gi:INPUT_FIELD_REMOVED",
    ],
    sdl: [
      `input Amber {
  birch: String!
  cedar: String!
}`,
      `input Amber {
  birch: String!
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/cedar", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-039",
    title: "type of input field `Amber.birch` from `String` to `Int` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > type changed",
      "gi:INPUT_FIELD_TYPE_CHANGED",
    ],
    sdl: [
      `input Amber {
  birch: String!
  cedar: String
  delta: String!
}`,
      `input Amber {
  birch: Int!
  cedar: String!
  delta: String
}`,
    ],
    expect: [
      ["components/inputObjects/Amber/properties/birch/type", "replace", "B", 1],
      ["components/inputObjects/Amber/properties/cedar/nonNull", "add", "B", 1],
      ["components/inputObjects/Amber/properties/delta/nonNull", "remove", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-040",
    title: "input field `cedar` from input type `Amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > removal of a deprecated field",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > removal of a deprecated field#2",
      "gi:INPUT_FIELD_REMOVED",
    ],
    notes: ["RC-HARNESS-gi-opt-in-rule"],
    sdl: [
      `input Amber {
  birch: String
  cedar: String @deprecated(reason: "Text 1")
}`,
      `input Amber {
  birch: String
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/cedar", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-041",
    title: "enum value `GARNET` to enum `Cedar` (+3 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > same node contains multiple changes",
      "gi:ENUM_VALUE_ADDED",
      "gi:FIELD_ADDED",
      "gi:FIELD_REMOVED",
      "gi:FIELD_TYPE_CHANGED",
    ],
    sdl: [
      `type Query {
  amber: [Birch!]
}

enum Cedar {
  DELTA
}

type Birch {
  ember: String!
  fable: Cedar
}`,
      `type Query {
  amber: [Birch!]
}

enum Cedar {
  DELTA
  GARNET
}

type Birch {
  harbor: String
  fable: Cedar!
}`,
    ],
    expect: [
      ["components/enums/Cedar/values/GARNET", "add", "R", 1],
      ["components/objects/Birch/methods/ember", "remove", "B", 1],
      ["components/objects/Birch/methods/fable/nonNull", "add", "N", 1],
      ["components/objects/Birch/methods/harbor", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-042",
    title: "type of input field `Amber.birch` from `String` to `Int` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > type changed on an existing input field whose description was added",
      "gi:INPUT_FIELD_DESCRIPTION_ADDED",
      "gi:INPUT_FIELD_TYPE_CHANGED",
    ],
    sdl: [
      `input Amber {
  birch: String
}

type Query {
  cedar(amber: Amber): String
}`,
      `input Amber {
  "Text 1"
  birch: Int
}

type Query {
  cedar(amber: Amber): String
}`,
    ],
    expect: [
      ["components/inputObjects/Amber/properties/birch/type", "replace", "B", 1],
      ["components/inputObjects/Amber/properties/birch/description", "add", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-043",
    title: "enum value `birch` from enum `Amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/suppress-removal-of-deprecated-fields.test.ts::suppressRemovalOfDeprecatedFields rule > removed enum",
      "gi:ENUM_VALUE_REMOVED",
    ],
    notes: ["RC-HARNESS-gi-opt-in-rule"],
    sdl: [
      `enum Amber {
  birch @deprecated(reason: "Text 1")
  cedar
}`,
      `enum Amber {
  cedar
}`,
    ],
    expect: [["components/enums/Amber/values/birch", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-044",
    title: "input field `birch` from input type `Amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/suppress-removal-of-deprecated-fields.test.ts::suppressRemovalOfDeprecatedFields rule > removed input field",
      "gi:INPUT_FIELD_REMOVED",
    ],
    notes: ["RC-HARNESS-gi-opt-in-rule"],
    sdl: [
      `input Amber {
  birch: String! @deprecated(reason: "Text 1")
  cedar: String!
}`,
      `input Amber {
  cedar: String!
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-045",
    title: "enum value `CEDAR` to enum `Amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema-coordinates.test.ts::schema coordinates in change messages > enum value added",
      "gi:ENUM_VALUE_ADDED",
    ],
    sdl: [
      `enum Amber {
  BIRCH
}

type Query {
  amber: Amber
}`,
      `enum Amber {
  BIRCH
  CEDAR
}

type Query {
  amber: Amber
}`,
    ],
    expect: [["components/enums/Amber/values/CEDAR", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-046",
    title: "input field `birch` from input type `Amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema-coordinates.test.ts::schema coordinates in change messages > input field removed",
      "gi:INPUT_FIELD_REMOVED",
    ],
    sdl: [
      `input Amber {
  birch: String
}

type Query {
  cedar(amber: Amber): String
}`,
      `input Amber

type Query {
  cedar(amber: Amber): String
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-047",
    title: "non-null status to input field `Birch.cedar` (+3 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema.test.ts::Input fields becoming non-nullable is a breaking change",
      "gi:INPUT_FIELD_TYPE_CHANGED",
    ],
    sdl: [
      `scalar Amber

input Birch {
  cedar: Int
  delta: String
  ember: Ember
  amber: Amber
}

input Ember {
  fable: String!
}`,
      `scalar Amber

input Birch {
  cedar: Int!
  delta: String!
  ember: Ember!
  amber: Amber!
}

input Ember {
  fable: String!
}`,
    ],
    expect: [
      ["components/inputObjects/Birch/properties/cedar/nonNull", "add", "B", 1],
      ["components/inputObjects/Birch/properties/delta/nonNull", "add", "B", 1],
      ["components/inputObjects/Birch/properties/ember/nonNull", "add", "B", 1],
      ["components/inputObjects/Birch/properties/amber/nonNull", "add", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-048",
    title: "non-null status from input field `Birch.cedar` (+3 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema.test.ts::Input fields becoming nullable is a non-breaking change",
      "gi:INPUT_FIELD_TYPE_CHANGED",
    ],
    sdl: [
      `scalar Amber

input Birch {
  cedar: Int!
  delta: String!
  ember: Ember!
  amber: Amber!
}

input Ember {
  fable: String!
}`,
      `scalar Amber

input Birch {
  cedar: Int
  delta: String
  ember: Ember
  amber: Amber
}

input Ember {
  fable: String!
}`,
    ],
    expect: [
      ["components/inputObjects/Birch/properties/cedar/nonNull", "remove", "N", 1],
      ["components/inputObjects/Birch/properties/delta/nonNull", "remove", "N", 1],
      ["components/inputObjects/Birch/properties/ember/nonNull", "remove", "N", 1],
      ["components/inputObjects/Birch/properties/amber/nonNull", "remove", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-049",
    title: 'default value of input field `Cedar.amber` from `["ASC"]` to `["DEC"]`',
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema.test.ts::array as default value in input (different)",
      "gi:INPUT_FIELD_DEFAULT_VALUE_CHANGED",
    ],
    sdl: [
      `enum Amber {
  BIRCH
}

input Cedar {
  delta: Int!
  amber: [Amber] = [ASC]
}`,
      `enum Amber {
  BIRCH
}

input Cedar {
  delta: Int!
  amber: [Amber] = [DEC]
}`,
    ],
    expect: [["components/inputObjects/Cedar/properties/amber/default", "replace", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-050",
    title: "no change",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/union.test.ts::union > same members but different order",
    ],
    sdl: [
      `type AMBER {
  amber: String!
}

union Birch`,
      `type AMBER {
  amber: String!
}

union Birch`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-051",
    title: "input field `cedar` to input type `Amber` (+2 more)",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect if a required field is added to an input type [findBreakingChanges]",
      "gjs:REQUIRED_INPUT_FIELD_ADDED",
    ],
    sdl: [
      `input Amber {
  birch: String
}`,
      `input Amber {
  birch: String
  cedar: Int!
  delta: Boolean
  ember: Boolean! = false
}`,
    ],
    expect: [
      ["components/inputObjects/Amber/properties/cedar", "add", "B", 1],
      ["components/inputObjects/Amber/properties/delta", "add", "N", 1],
      ["components/inputObjects/Amber/properties/ember", "add", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-052",
    title: "union member `Birch` from union `Delta` (+1 more)",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect if a type was removed from a union type [findBreakingChanges]",
      "gjs:TYPE_REMOVED_FROM_UNION",
    ],
    sdl: [
      `type Amber

type Birch

type Cedar

union Delta = Amber | Birch`,
      `type Amber

type Birch

type Cedar

union Delta = Amber | Cedar`,
    ],
    expect: [
      ["components/unions/Delta/oneOf/1", "remove", "B", 1],
      ["components/unions/Delta/oneOf/1", "add", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-053",
    title: "enum value `BIRCH` from enum `Amber` (+1 more)",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect if a value was removed from an enum type [findBreakingChanges]",
      "gjs:VALUE_REMOVED_FROM_ENUM",
    ],
    sdl: [
      `enum Amber {
  BIRCH
}`,
      `enum Amber {
  CEDAR
}`,
    ],
    expect: [
      ["components/enums/Amber/values/BIRCH", "remove", "B", 1],
      ["components/enums/Amber/values/CEDAR", "add", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-054",
    title: "default value `Text 1` from input field `Amber.birch` (+3 more)",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findDangerousChanges > should detect if a defaultValue changed on an input field [findDangerousChanges]#2",
      "gjs:INPUT_FIELD_DEFAULT_VALUE_CHANGE",
    ],
    sdl: [
      `input Amber {
  birch: String = "Text 1"
  cedar: String = "Text 2"
  delta: [Int!] = []
  ember: String
}

type Query {
  fable(garnet: Amber): String
}`,
      `input Amber {
  birch: String
  cedar: String = "Text 3"
  delta: [Int!] = [7]
  ember: String = "Text 4"
}

type Query {
  fable(garnet: Amber): String
}`,
    ],
    expect: [
      ["components/inputObjects/Amber/properties/birch/default", "remove", "R", 1],
      ["components/inputObjects/Amber/properties/cedar/default", "replace", "R", 1],
      ["components/inputObjects/Amber/properties/delta/default", "replace", "R", 1],
      ["components/inputObjects/Amber/properties/ember/default", "add", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-055",
    title: "union member `Birch` to union `Cedar`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findDangerousChanges > should detect if a type was added to a union type [findDangerousChanges]",
      "gjs:TYPE_ADDED_TO_UNION",
    ],
    sdl: [
      `type Amber

type Birch

union Cedar = Amber`,
      `type Amber

type Birch

union Cedar = Amber | Birch`,
    ],
    expect: [["components/unions/Cedar/oneOf/1", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-056",
    title: "input field `cedar` to input type `Amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findDangerousChanges > should detect if an optional field was added to an input [findDangerousChanges]",
      "gjs:OPTIONAL_INPUT_FIELD_ADDED",
    ],
    sdl: [
      `input Amber {
  birch: String
}`,
      `input Amber {
  birch: String
  cedar: Int
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-057",
    title: "enum value `JASPER` to enum `Amber` (+4 more)",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findDangerousChanges > should find all dangerous changes [findDangerousChanges]",
      "gjs:ARG_DEFAULT_VALUE_CHANGE",
      "gjs:IMPLEMENTED_INTERFACE_ADDED",
      "gjs:TYPE_ADDED_TO_UNION",
      "gjs:VALUE_ADDED_TO_ENUM",
    ],
    sdl: [
      `enum Amber {
  BIRCH
}

type Cedar {
  delta(ember: String = "Text 1"): String
}

interface Fable

type Garnet

type Harbor

union Indigo = Harbor`,
      `enum Amber {
  BIRCH
  JASPER
}

type Cedar {
  delta(ember: String = "Text 2"): String
}

interface Fable

type Garnet implements Fable

type Harbor

type Kestrel

union Indigo = Harbor | Kestrel`,
    ],
    expect: [
      ["components/enums/Amber/values/JASPER", "add", "R", 1],
      ["components/objects/Cedar/methods/delta/args/ember/default", "replace", "R", 1],
      ["components/objects/Garnet/interfaces", "add", "R", 1],
      ["components/objects/Kestrel", "add", "N", 1],
      ["components/unions/Indigo/oneOf/1", "add", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-058",
    title: "enum value `DELTA` to enum `Amber`",
    covers: [
      "cmx:graphql-schema-diff:fabsrc_graphql-schema-diff/src/__tests__/diff.test.ts::getDiff > schema diffing > returns dangerous changes",
      "cmx:graphql-schema-diff:fabsrc_graphql-schema-diff/src/__tests__/diff.test.ts::getDiff > schema diffing > returns the exact diff between two schemas",
    ],
    sdl: [
      `enum Amber {
  BIRCH
}

type Query {
  cedar: String
}`,
      `enum Amber {
  BIRCH
  DELTA
}

type Query {
  cedar: String
}`,
    ],
    expect: [["components/enums/Amber/values/DELTA", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-059",
    title: "description `Text 1` to input field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/input-type-argument-of-root-type.test.ts::GraphQL Input Type Argument of Root Type Add description for field of input type argument",
    ],
    sdl: [
      `input Amber {
  birch: String
}

type Mutation {
  cedar(delta: Amber): String
}`,
      `input Amber {
  "Text 1"
  birch: String
}

type Mutation {
  cedar(delta: Amber): String
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-060",
    title: "enum value `fable` to enum `Birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/input-type-argument-of-root-type.test.ts::GraphQL Input Type Argument of Root Type Add enum value of field in input type argument",
    ],
    sdl: [
      `input Amber {
  birch: Birch
}

enum Birch {
  cedar
}

type Mutation {
  delta(ember: Amber): String
}`,
      `input Amber {
  birch: Birch
}

enum Birch {
  cedar
  fable
}

type Mutation {
  delta(ember: Amber): String
}`,
    ],
    expect: [["components/enums/Birch/values/fable", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-061",
    title: "input field `delta` to input type `Amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/input-type-argument-of-root-type.test.ts::GraphQL Input Type Argument of Root Type Add new field in input type argument",
    ],
    sdl: [
      `input Amber

type Mutation {
  birch(cedar: Amber): String
}`,
      `input Amber {
  delta: Int
}

type Mutation {
  birch(cedar: Amber): String
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/delta", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-062",
    title: "type of input field `Amber.birch` from `String` to `Int`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/input-type-argument-of-root-type.test.ts::GraphQL Input Type Argument of Root Type Change type of field in input type argument",
    ],
    sdl: [
      `input Amber {
  birch: String
}

type Mutation {
  cedar(delta: Amber): String
}`,
      `input Amber {
  birch: Int
}

type Mutation {
  cedar(delta: Amber): String
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/type", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-063",
    title: "description `Text 1` from input field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/input-type-argument-of-root-type.test.ts::GraphQL Input Type Argument of Root Type Delete description for field of input type argument",
    ],
    sdl: [
      `input Amber {
  "Text 1"
  birch: String
}

type Mutation {
  cedar(delta: Amber): String
}`,
      `input Amber {
  birch: String
}

type Mutation {
  cedar(delta: Amber): String
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/description", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-064",
    title: "non-null status to input field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/input-type-argument-of-root-type.test.ts::GraphQL Input Type Argument of Root Type Mark optional field of input type argument as mandatory",
    ],
    sdl: [
      `input Amber {
  birch: String
}

type Mutation {
  cedar(delta: Amber): String
}`,
      `input Amber {
  birch: String!
}

type Mutation {
  cedar(delta: Amber): String
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/nonNull", "add", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-065",
    title: "enum value `delta` from enum `Birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/input-type-argument-of-root-type.test.ts::GraphQL Input Type Argument of Root Type Remove enum value of field in input type argument",
    ],
    sdl: [
      `input Amber

enum Birch {
  cedar
  delta
}

type Mutation {
  ember(fable: Amber): String
}`,
      `input Amber

enum Birch {
  cedar
}

type Mutation {
  ember(fable: Amber): String
}`,
    ],
    expect: [["components/enums/Birch/values/delta", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-066",
    title: "input field `birch` from input type `Amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/input-type-argument-of-root-type.test.ts::GraphQL Input Type Argument of Root Type Remove field from input type argument",
    ],
    sdl: [
      `input Amber {
  birch: String
}

type Mutation {
  cedar(delta: Amber): String
}`,
      `input Amber

type Mutation {
  cedar(delta: Amber): String
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-067",
    title: "description of input field `Amber.birch` from `Text 1` to `Text 2`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/input-type-argument-of-root-type.test.ts::GraphQL Input Type Argument of Root Type Update description for field of input type argument",
    ],
    sdl: [
      `input Amber {
  "Text 1"
  birch: String
}

type Mutation {
  cedar(delta: Amber): String
}`,
      `input Amber {
  "Text 2"
  birch: String
}

type Mutation {
  cedar(delta: Amber): String
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-068",
    title: "enum value `ember` to enum `Cedar`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/interface-output-type-of-root-type.test.ts::GraphQL Interface Output Type of Root Type Add enum value of field in output interface",
    ],
    sdl: [
      `type Query {
  amber: Birch
}

interface Birch

enum Cedar {
  delta
}`,
      `type Query {
  amber: Birch
}

interface Birch

enum Cedar {
  delta
  ember
}`,
    ],
    expect: [["components/enums/Cedar/values/ember", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-069",
    title: "enum value `fable` from enum `Delta`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/interface-output-type-of-root-type.test.ts::GraphQL Interface Output Type of Root Type Remove enum value of field in output interface",
    ],
    notes: ["RC-conv-graphql-usage-aware-enum"],
    sdl: [
      `type Query {
  amber: Birch
}

interface Birch {
  cedar: Delta
}

enum Delta {
  ember
  fable
}`,
      `type Query {
  amber: Birch
}

interface Birch {
  cedar: Delta
}

enum Delta {
  ember
}`,
    ],
    expect: [["components/enums/Delta/values/fable", "remove", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-070",
    title: "enum value `ember` to enum `Cedar`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type.test.ts::GraphQL Object Output Type of Root Type Add enum value of field in output object type",
    ],
    sdl: [
      `type Query {
  amber: Birch
}

type Birch

enum Cedar {
  delta
}`,
      `type Query {
  amber: Birch
}

type Birch

enum Cedar {
  delta
  ember
}`,
    ],
    expect: [["components/enums/Cedar/values/ember", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-071",
    title: "enum value `fable` from enum `Delta`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type.test.ts::GraphQL Object Output Type of Root Type Remove enum value of field in output object type",
    ],
    notes: ["RC-conv-graphql-usage-aware-enum"],
    sdl: [
      `type Query {
  amber: Birch
}

type Birch {
  cedar: Delta
}

enum Delta {
  ember
  fable
}`,
      `type Query {
  amber: Birch
}

type Birch {
  cedar: Delta
}

enum Delta {
  ember
}`,
    ],
    expect: [["components/enums/Delta/values/fable", "remove", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-072",
    title: "description `Text 1` to enum value `Birch.cedar`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-output-type-of-root-type.test.ts::GraphQL Scalar output type of root type Add description for enum value in output type",
    ],
    sdl: [
      `type Query {
  amber: Birch
}

enum Birch {
  cedar
}`,
      `type Query {
  amber: Birch
}

enum Birch {
  "Text 1"
  cedar
}`,
    ],
    expect: [["components/enums/Birch/values/cedar/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-073",
    title: "enum value `delta` to enum `Birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-output-type-of-root-type.test.ts::GraphQL Scalar output type of root type Add enum value in output type",
    ],
    sdl: [
      `type Query {
  amber: Birch
}

enum Birch {
  cedar
}`,
      `type Query {
  amber: Birch
}

enum Birch {
  cedar
  delta
}`,
    ],
    expect: [["components/enums/Birch/values/delta", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-074",
    title: "description of enum value `Birch.cedar` from `Text 1` to `Text 2`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-output-type-of-root-type.test.ts::GraphQL Scalar output type of root type Change description for enum value in output type",
    ],
    sdl: [
      `type Query {
  amber: Birch
}

enum Birch {
  "Text 1"
  cedar
}`,
      `type Query {
  amber: Birch
}

enum Birch {
  "Text 2"
  cedar
}`,
    ],
    expect: [["components/enums/Birch/values/cedar/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-075",
    title: "description `Text 1` from enum value `Birch.cedar`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-output-type-of-root-type.test.ts::GraphQL Scalar output type of root type Delete description for enum value in output type",
    ],
    sdl: [
      `type Query {
  amber: Birch
}

enum Birch {
  "Text 1"
  cedar
}`,
      `type Query {
  amber: Birch
}

enum Birch {
  cedar
}`,
    ],
    expect: [["components/enums/Birch/values/cedar/description", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-076",
    title: "enum value `delta` from enum `Birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-output-type-of-root-type.test.ts::GraphQL Scalar output type of root type Remove enum value in output type",
    ],
    notes: ["RC-conv-graphql-usage-aware-enum"],
    sdl: [
      `type Query {
  amber: Birch
}

enum Birch {
  cedar
  delta
}`,
      `type Query {
  amber: Birch
}

enum Birch {
  cedar
}`,
    ],
    expect: [["components/enums/Birch/values/delta", "remove", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-077",
    title: "description `Text 1` to enum `Cedar`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Add description for enum type",
    ],
    sdl: [
      `type Query {
  amber(birch: Cedar): String
}

enum Cedar {
  DELTA
}`,
      `type Query {
  amber(birch: Cedar): String
}

"Text 1"
enum Cedar {
  DELTA
}`,
    ],
    expect: [["components/enums/Cedar/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-078",
    title: "description `Text 1` to enum value `Cedar.DELTA`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Add description for enum value",
    ],
    sdl: [
      `type Query {
  amber(birch: Cedar): String
}

enum Cedar {
  DELTA
}`,
      `type Query {
  amber(birch: Cedar): String
}

enum Cedar {
  "Text 1"
  DELTA
}`,
    ],
    expect: [["components/enums/Cedar/values/DELTA/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-079",
    title: "enum value `EMBER` to enum `Cedar`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Add enum value in enum argument",
    ],
    sdl: [
      `type Query {
  amber(birch: Cedar): String
}

enum Cedar {
  DELTA
}`,
      `type Query {
  amber(birch: Cedar): String
}

enum Cedar {
  DELTA
  EMBER
}`,
    ],
    expect: [["components/enums/Cedar/values/EMBER", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-080",
    title: "description of enum `Cedar` from `Text 1` to `Text 2`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Change description for enum type",
    ],
    sdl: [
      `type Query {
  amber(birch: Cedar): String
}

"Text 1"
enum Cedar {
  DELTA
}`,
      `type Query {
  amber(birch: Cedar): String
}

"Text 2"
enum Cedar {
  DELTA
}`,
    ],
    expect: [["components/enums/Cedar/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-081",
    title: "description of enum value `Cedar.DELTA` from `Text 1` to `Text 2`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Change description for enum value",
    ],
    sdl: [
      `type Query {
  amber(birch: Cedar): String
}

enum Cedar {
  "Text 1"
  DELTA
}`,
      `type Query {
  amber(birch: Cedar): String
}

enum Cedar {
  "Text 2"
  DELTA
}`,
    ],
    expect: [["components/enums/Cedar/values/DELTA/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-082",
    title: "description `Text 1` from enum `Cedar`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Delete description for enum type",
    ],
    sdl: [
      `type Query {
  amber(birch: Cedar): String
}

"Text 1"
enum Cedar {
  DELTA
}`,
      `type Query {
  amber(birch: Cedar): String
}

enum Cedar {
  DELTA
}`,
    ],
    expect: [["components/enums/Cedar/description", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-083",
    title: "description `Text 1` from enum value `Cedar.DELTA`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Delete description for enum value",
    ],
    sdl: [
      `type Query {
  amber(birch: Cedar): String
}

enum Cedar {
  "Text 1"
  DELTA
}`,
      `type Query {
  amber(birch: Cedar): String
}

enum Cedar {
  DELTA
}`,
    ],
    expect: [["components/enums/Cedar/values/DELTA/description", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-084",
    title: "enum value `EMBER` from enum `Cedar`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Remove enum value in enum argument",
    ],
    sdl: [
      `type Query {
  amber(birch: Cedar): String
}

enum Cedar {
  DELTA
  EMBER
}`,
      `type Query {
  amber(birch: Cedar): String
}

enum Cedar {
  DELTA
}`,
    ],
    expect: [["components/enums/Cedar/values/EMBER", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-085",
    title: "union member `Birch` to union `Cedar`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/union-output-type-of-root-type.test.ts::GraphQL Union Output Type of Root Type Add object type in union type",
    ],
    notes: ["RC-fork-graphql-asd-right"],
    sdl: [
      `type Amber

type Birch

union Cedar = Amber

type Query {
  delta: [Cedar]
}`,
      `type Amber

type Birch

union Cedar = Amber | Birch

type Query {
  delta: [Cedar]
}`,
    ],
    expect: [["components/unions/Cedar/oneOf/1", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-086",
    title: "union member `Amber` from union `Cedar` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/union-output-type-of-root-type.test.ts::GraphQL Union Output Type of Root Type Change object type in union type",
    ],
    sdl: [
      `type Amber

type Birch

union Cedar = Amber

type Query {
  delta: [Cedar]
}`,
      `type Amber

type Birch

union Cedar = Birch

type Query {
  delta: [Cedar]
}`,
    ],
    expect: [
      ["components/unions/Cedar/oneOf/0", "remove", "B", 1],
      ["components/unions/Cedar/oneOf/0", "add", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-087",
    title: "non-null status from field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/union-output-type-of-root-type.test.ts::GraphQL Union Output Type of Root Type Mark mandatory field as optional in object type from union type",
    ],
    sdl: [
      `type Amber {
  birch: ID!
}

union Cedar

type Query {
  delta: [Cedar]
}`,
      `type Amber {
  birch: ID
}

union Cedar

type Query {
  delta: [Cedar]
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/nonNull", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ENUMS-UNIONS-INPUTS-088",
    title: "union member `Cedar` from union `Delta`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/union-output-type-of-root-type.test.ts::GraphQL Union Output Type of Root Type Remove object type from union type",
    ],
    sdl: [
      `type Amber

type Birch

type Cedar

union Delta = Amber | Birch | Cedar

type Query {
  ember: [Delta]
}`,
      `type Amber

type Birch

type Cedar

union Delta = Amber | Birch

type Query {
  ember: [Delta]
}`,
    ],
    expect: [["components/unions/Delta/oneOf/2", "remove", "B", 1]],
  },
]
