// Adopted cases, deprecation-lifecycle: 70 asd-authored cases covering 130 original tests of other diff tools
// (ambro17-gsd 4, compat-suites 4, graphql-inspector 35, oasdiff 78, openapitools 9); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-DEPRECATION-LIFECYCLE-001",
    title: "deprecation with reason `Text 1` to enum value `Birch.CEDAR`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_enum.py::test_deprecated_enum_value"],
    sdl: [
      `type Query {
  amber: Int
}

enum Birch {
  CEDAR
}`,
      `type Query {
  amber: Int
}

enum Birch {
  CEDAR @deprecated(reason: "Text 1")
}`,
    ],
    expect: [["components/enums/Birch/values/CEDAR/deprecation", "add", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-002",
    title: "deprecation reason of enum value `Birch.CEDAR` from `Text 1` to `Text 2`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_enum.py::test_deprecated_reason_changed"],
    sdl: [
      `type Query {
  amber: Int
}

enum Birch {
  CEDAR @deprecated(reason: "Text 1")
}`,
      `type Query {
  amber: Int
}

enum Birch {
  CEDAR @deprecated(reason: "Text 2")
}`,
    ],
    expect: [["components/enums/Birch/values/CEDAR/deprecation/reason", "replace", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-003",
    title: "deprecation reason of field `Query.amber` from `Text 1` to `Text 2`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_field.py::test_deprecation_reason_changed"],
    sdl: [
      `type Query {
  amber: Int! @deprecated(reason: "Text 1")
}`,
      `type Query {
  amber: Int! @deprecated(reason: "Text 2")
}`,
    ],
    expect: [["queries/amber/deprecation/reason", "replace", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-004",
    title: "deprecation reason of field `Amber.birch` from `No longer supported` to `Text 1`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_interface.py::test_interface_field_deprecation_reason_changed"],
    sdl: [
      `interface Amber {
  birch: Int @deprecated
}`,
      `interface Amber {
  birch: Int @deprecated(reason: "Text 1")
}`,
    ],
    expect: [["components/interfaces/Amber/methods/birch/deprecation/reason", "replace", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-005",
    title: "deprecation with reason `No longer supported` from argument `birch` of field `Query.amber` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > argument deprecation added / removed",
      "gi:DIRECTIVE_USAGE_ARGUMENT_DEFINITION_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_DEFINITION_REMOVED",
    ],
    sdl: [
      `type Query {
  amber(birch: String! @deprecated, cedar: String!): String
}`,
      `type Query {
  amber(birch: String!, cedar: String! @deprecated): String
}`,
    ],
    expect: [
      ["queries/amber/args/birch/deprecation", "remove", "D", 1],
      ["queries/amber/args/cedar/deprecation", "add", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-006",
    title: "deprecation with reason `Text 1` to argument `birch` of field `Query.amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > argument deprecation added w/reason",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_DEFINITION_ADDED",
    ],
    sdl: [
      `type Query {
  amber(birch: String!): String
}`,
      `type Query {
  amber(birch: String! @deprecated(reason: "Text 1")): String
}`,
    ],
    expect: [["queries/amber/args/birch/deprecation", "add", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-007",
    title: "deprecation with reason `Text 3` to argument `birch` of field `Query.amber` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > argument deprecation changes between schemas without an AST",
    ],
    sdl: [
      `type Query {
  amber(birch: String, cedar: String @deprecated(reason: "Text 1"), delta: String @deprecated(reason: "Text 2")): String
}`,
      `type Query {
  amber(birch: String @deprecated(reason: "Text 3"), cedar: String, delta: String @deprecated(reason: "Text 4")): String
}`,
    ],
    expect: [
      ["queries/amber/args/birch/deprecation", "add", "D", 1],
      ["queries/amber/args/cedar/deprecation", "remove", "D", 1],
      ["queries/amber/args/delta/deprecation/reason", "replace", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-008",
    title:
      "deprecation reason of argument `birch` of field `Query.amber` from `No longer supported` to `Text 2` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > argument deprecation reason added to / removed from a deprecated argument",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_REMOVED",
    ],
    sdl: [
      `type Query {
  amber(birch: String @deprecated, cedar: String @deprecated(reason: "Text 1")): String
}`,
      `type Query {
  amber(birch: String @deprecated(reason: "Text 2"), cedar: String @deprecated): String
}`,
    ],
    expect: [
      ["queries/amber/args/birch/deprecation/reason", "replace", "D", 1],
      ["queries/amber/args/cedar/deprecation/reason", "replace", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-009",
    title: "deprecation reason of argument `birch` of field `Query.amber` from `Text 1` to `Text 3` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > argument deprecation reason changed / added / removed",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_DEFINITION_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_DEFINITION_REMOVED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_REMOVED",
    ],
    sdl: [
      `type Query {
  amber(birch: String! @deprecated(reason: "Text 1"), cedar: String! @deprecated(reason: "Text 2"), delta: String!): String
}`,
      `type Query {
  amber(birch: String! @deprecated(reason: "Text 3"), cedar: String!, delta: String! @deprecated(reason: "Text 4")): String
}`,
    ],
    expect: [
      ["queries/amber/args/birch/deprecation/reason", "replace", "D", 1],
      ["queries/amber/args/cedar/deprecation", "remove", "D", 1],
      ["queries/amber/args/delta/deprecation", "add", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-010",
    title: "deprecation with reason `Text 1` to enum value `birch.CEDAR`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/enum.test.ts::enum > deprecation reason added",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/enum.test.ts::enum > string escaping > deprecation reason added with escaped single quotes",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_ENUM_VALUE_ADDED",
      "gi:ENUM_VALUE_DEPRECATION_REASON_ADDED",
    ],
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
  CEDAR @deprecated(reason: "Text 1")
}`,
    ],
    expect: [["components/enums/birch/values/CEDAR/deprecation", "add", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-011",
    title: "deprecation reason of enum value `birch.CEDAR` from `Text 1` to `Text 2`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/enum.test.ts::enum > deprecation reason changed",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/enum.test.ts::enum > string escaping > deprecation reason changed with escaped single quotes",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/enum.test.ts::enum > string escaping > deprecation reason without single quotes is unchanged",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_REMOVED",
      "gi:ENUM_VALUE_DEPRECATION_REASON_CHANGED",
    ],
    sdl: [
      `type Query {
  amber: String
}

enum birch {
  CEDAR @deprecated(reason: "Text 1")
}`,
      `type Query {
  amber: String
}

enum birch {
  CEDAR @deprecated(reason: "Text 2")
}`,
    ],
    expect: [["components/enums/birch/values/CEDAR/deprecation/reason", "replace", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-012",
    title: "deprecation with reason `Text 1` from enum value `birch.CEDAR`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/enum.test.ts::enum > deprecation reason removed",
      "gi:DIRECTIVE_USAGE_ENUM_VALUE_REMOVED",
      "gi:ENUM_VALUE_DEPRECATION_REASON_REMOVED",
    ],
    sdl: [
      `type Query {
  amber: String
}

enum birch {
  CEDAR @deprecated(reason: "Text 1")
}`,
      `type Query {
  amber: String
}

enum birch {
  CEDAR
}`,
    ],
    expect: [["components/enums/birch/values/CEDAR/deprecation", "remove", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-013",
    title: "deprecation with reason `No longer supported` from input field `Amber.birch` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > deprecation added / removed",
      "gi:DIRECTIVE_USAGE_INPUT_FIELD_DEFINITION_ADDED",
      "gi:DIRECTIVE_USAGE_INPUT_FIELD_DEFINITION_REMOVED",
    ],
    sdl: [
      `input Amber {
  birch: String! @deprecated
  cedar: String!
}`,
      `input Amber {
  birch: String!
  cedar: String! @deprecated
}`,
    ],
    expect: [
      ["components/inputObjects/Amber/properties/birch/deprecation", "remove", "D", 1],
      ["components/inputObjects/Amber/properties/cedar/deprecation", "add", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-014",
    title: "deprecation with reason `Text 1` to input field `Amber.birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > deprecation added w/reason",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_INPUT_FIELD_DEFINITION_ADDED",
    ],
    sdl: [
      `input Amber {
  birch: String!
}`,
      `input Amber {
  birch: String! @deprecated(reason: "Text 1")
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/deprecation", "add", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-015",
    title: "deprecation reason of input field `Amber.birch` from `No longer supported` to `Text 2` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > deprecation reason added to / removed from a deprecated field",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_REMOVED",
    ],
    sdl: [
      `input Amber {
  birch: String @deprecated
  cedar: String @deprecated(reason: "Text 1")
}`,
      `input Amber {
  birch: String @deprecated(reason: "Text 2")
  cedar: String @deprecated
}`,
    ],
    expect: [
      ["components/inputObjects/Amber/properties/birch/deprecation/reason", "replace", "D", 1],
      ["components/inputObjects/Amber/properties/cedar/deprecation/reason", "replace", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-016",
    title: "deprecation reason of input field `Amber.birch` from `Text 1` to `Text 3` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > deprecation reason changed / added / removed",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_REMOVED",
      "gi:DIRECTIVE_USAGE_INPUT_FIELD_DEFINITION_ADDED",
      "gi:DIRECTIVE_USAGE_INPUT_FIELD_DEFINITION_REMOVED",
    ],
    sdl: [
      `input Amber {
  birch: String! @deprecated(reason: "Text 1")
  cedar: String! @deprecated(reason: "Text 2")
  delta: String!
}`,
      `input Amber {
  birch: String! @deprecated(reason: "Text 3")
  cedar: String!
  delta: String! @deprecated(reason: "Text 4")
}`,
    ],
    expect: [
      ["components/inputObjects/Amber/properties/birch/deprecation/reason", "replace", "D", 1],
      ["components/inputObjects/Amber/properties/cedar/deprecation", "remove", "D", 1],
      ["components/inputObjects/Amber/properties/delta/deprecation", "add", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-017",
    title: "deprecation with reason `Text 1` to field `Amber.birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/interface.test.ts::interface > deprecation added w/reason",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_ADDED",
      "gi:FIELD_DEPRECATION_ADDED",
    ],
    sdl: [
      `interface Amber {
  birch: String!
}`,
      `interface Amber {
  birch: String! @deprecated(reason: "Text 1")
}`,
    ],
    expect: [["components/interfaces/Amber/methods/birch/deprecation", "add", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-018",
    title: "deprecation with reason `No longer supported` from field `Amber.birch` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/interface.test.ts::interface > fields > deprecation added / removed",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_ADDED",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_REMOVED",
      "gi:FIELD_DEPRECATION_ADDED",
      "gi:FIELD_DEPRECATION_REMOVED",
    ],
    sdl: [
      `interface Amber {
  birch: String! @deprecated
  cedar: String!
}`,
      `interface Amber {
  birch: String!
  cedar: String! @deprecated
}`,
    ],
    expect: [
      ["components/interfaces/Amber/methods/birch/deprecation", "remove", "D", 1],
      ["components/interfaces/Amber/methods/cedar/deprecation", "add", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-019",
    title: "deprecation reason of field `Amber.birch` from `Text 1` to `Text 3` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/interface.test.ts::interface > fields > deprecation reason changed / added / removed",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_REMOVED",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_ADDED",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_REMOVED",
      "gi:FIELD_DEPRECATION_ADDED",
      "gi:FIELD_DEPRECATION_REASON_CHANGED",
      "gi:FIELD_DEPRECATION_REMOVED",
    ],
    sdl: [
      `interface Amber {
  birch: String! @deprecated(reason: "Text 1")
  cedar: String! @deprecated(reason: "Text 2")
  delta: String!
}`,
      `interface Amber {
  birch: String! @deprecated(reason: "Text 3")
  cedar: String!
  delta: String! @deprecated(reason: "Text 4")
}`,
    ],
    expect: [
      ["components/interfaces/Amber/methods/birch/deprecation/reason", "replace", "D", 1],
      ["components/interfaces/Amber/methods/cedar/deprecation", "remove", "D", 1],
      ["components/interfaces/Amber/methods/delta/deprecation", "add", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-020",
    title: "deprecation with reason `No longer supported` from field `Amber.birch` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > fields > deprecation added / removed",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_ADDED",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_REMOVED",
      "gi:FIELD_DEPRECATION_ADDED",
      "gi:FIELD_DEPRECATION_REMOVED",
    ],
    sdl: [
      `type Amber {
  birch: String! @deprecated
  cedar: String!
}`,
      `type Amber {
  birch: String!
  cedar: String! @deprecated
}`,
    ],
    expect: [
      ["components/objects/Amber/methods/birch/deprecation", "remove", "D", 1],
      ["components/objects/Amber/methods/cedar/deprecation", "add", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-021",
    title: "deprecation reason of field `Amber.birch` from `Text 1` to `Text 3` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > fields > deprecation reason changed / added / removed",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_REMOVED",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_ADDED",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_REMOVED",
      "gi:FIELD_DEPRECATION_ADDED",
      "gi:FIELD_DEPRECATION_REASON_CHANGED",
      "gi:FIELD_DEPRECATION_REMOVED",
    ],
    sdl: [
      `type Amber {
  birch: String! @deprecated(reason: "Text 1")
  cedar: String! @deprecated(reason: "Text 2")
  delta: String!
}`,
      `type Amber {
  birch: String! @deprecated(reason: "Text 3")
  cedar: String!
  delta: String! @deprecated(reason: "Text 4")
}`,
    ],
    expect: [
      ["components/objects/Amber/methods/birch/deprecation/reason", "replace", "D", 1],
      ["components/objects/Amber/methods/cedar/deprecation", "remove", "D", 1],
      ["components/objects/Amber/methods/delta/deprecation", "add", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-022",
    title: "deprecation with reason `No longer supported` to field `Query.cedar`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > unchanged field detection > detects a changed %s [1]",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_ADDED",
      "gi:FIELD_DEPRECATION_ADDED",
    ],
    sdl: [
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION | ARGUMENT_DEFINITION

type Query {
  cedar(
    "Text 1"
    delta: Int = 1 @amber(birch: "Text 2")
  ): String
}`,
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION | ARGUMENT_DEFINITION

type Query {
  cedar(
    "Text 1"
    delta: Int = 1 @amber(birch: "Text 2")
  ): String @deprecated
}`,
    ],
    expect: [["queries/cedar/deprecation", "add", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-023",
    title: "deprecation with reason `Text 1` to argument `birch` of field `Query.amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > argument and input field deprecations replace their directive usage changes > argument deprecation %s [0]",
    ],
    sdl: [
      `type Query {
  amber(birch: String): String
}`,
      `type Query {
  amber(birch: String @deprecated(reason: "Text 1")): String
}`,
    ],
    expect: [["queries/amber/args/birch/deprecation", "add", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-024",
    title: "deprecation with reason `Text 1` from argument `birch` of field `Query.amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > argument and input field deprecations replace their directive usage changes > argument deprecation %s [1]",
    ],
    sdl: [
      `type Query {
  amber(birch: String @deprecated(reason: "Text 1")): String
}`,
      `type Query {
  amber(birch: String): String
}`,
    ],
    expect: [["queries/amber/args/birch/deprecation", "remove", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-025",
    title: "deprecation reason of argument `birch` of field `Query.amber` from `No longer supported` to `Text 1`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > argument and input field deprecations replace their directive usage changes > argument deprecation %s [2]",
    ],
    sdl: [
      `type Query {
  amber(birch: String @deprecated): String
}`,
      `type Query {
  amber(birch: String @deprecated(reason: "Text 1")): String
}`,
    ],
    expect: [["queries/amber/args/birch/deprecation/reason", "replace", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-026",
    title: "deprecation reason of argument `birch` of field `Query.amber` from `Text 1` to `Text 2`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > argument and input field deprecations replace their directive usage changes > argument deprecation %s [3]",
    ],
    sdl: [
      `type Query {
  amber(birch: String @deprecated(reason: "Text 1")): String
}`,
      `type Query {
  amber(birch: String @deprecated(reason: "Text 2")): String
}`,
    ],
    expect: [["queries/amber/args/birch/deprecation/reason", "replace", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-027",
    title: "deprecation reason of argument `birch` of field `Query.amber` from `Text 1` to `No longer supported`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > argument and input field deprecations replace their directive usage changes > argument deprecation %s [4]",
    ],
    sdl: [
      `type Query {
  amber(birch: String @deprecated(reason: "Text 1")): String
}`,
      `type Query {
  amber(birch: String @deprecated): String
}`,
    ],
    expect: [["queries/amber/args/birch/deprecation/reason", "replace", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-028",
    title: "deprecation with reason `Text 1` to input field `Amber.birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > argument and input field deprecations replace their directive usage changes > input field deprecation %s [0]",
    ],
    sdl: [
      `input Amber {
  birch: String
}`,
      `input Amber {
  birch: String @deprecated(reason: "Text 1")
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/deprecation", "add", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-029",
    title: "deprecation with reason `Text 1` from input field `Amber.birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > argument and input field deprecations replace their directive usage changes > input field deprecation %s [1]",
    ],
    sdl: [
      `input Amber {
  birch: String @deprecated(reason: "Text 1")
}`,
      `input Amber {
  birch: String
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/deprecation", "remove", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-030",
    title: "deprecation reason of input field `Amber.birch` from `No longer supported` to `Text 1`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > argument and input field deprecations replace their directive usage changes > input field deprecation %s [2]",
    ],
    sdl: [
      `input Amber {
  birch: String @deprecated
}`,
      `input Amber {
  birch: String @deprecated(reason: "Text 1")
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/deprecation/reason", "replace", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-031",
    title: "deprecation reason of input field `Amber.birch` from `Text 1` to `Text 2`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > argument and input field deprecations replace their directive usage changes > input field deprecation %s [3]",
    ],
    sdl: [
      `input Amber {
  birch: String @deprecated(reason: "Text 1")
}`,
      `input Amber {
  birch: String @deprecated(reason: "Text 2")
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/deprecation/reason", "replace", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-032",
    title: "deprecation reason of input field `Amber.birch` from `Text 1` to `No longer supported`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > argument and input field deprecations replace their directive usage changes > input field deprecation %s [4]",
    ],
    sdl: [
      `input Amber {
  birch: String @deprecated(reason: "Text 1")
}`,
      `input Amber {
  birch: String @deprecated
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/deprecation/reason", "replace", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-033",
    title: "deprecation with reason `Text 1` to field `Amber.birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > deprecation added",
      "gi:FIELD_DEPRECATION_ADDED",
    ],
    sdl: [
      `type Amber {
  birch: String
}`,
      `type Amber {
  birch: String @deprecated(reason: "Text 1")
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/deprecation", "add", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-034",
    title: "deprecation reason of field `Amber.birch` from `Text 1` to `Text 2`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > deprecation changed",
      "gi:FIELD_DEPRECATION_REASON_CHANGED",
    ],
    sdl: [
      `type Amber {
  birch: String @deprecated(reason: "Text 1")
}`,
      `type Amber {
  birch: String @deprecated(reason: "Text 2")
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/deprecation/reason", "replace", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-035",
    title: "deprecation with reason `Text 1` from field `Amber.birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > deprecation removed",
      "gi:FIELD_DEPRECATION_REMOVED",
    ],
    sdl: [
      `type Amber {
  birch: String @deprecated(reason: "Text 1")
}`,
      `type Amber {
  birch: String
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/deprecation", "remove", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-036",
    title: "deprecation with reason `Text 1` to argument `birch` of field `Query.amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema-coordinates.test.ts::schema coordinates in change messages > field argument deprecated",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_DEFINITION_ADDED",
    ],
    sdl: [
      `type Query {
  amber(birch: ID): String
}`,
      `type Query {
  amber(birch: ID @deprecated(reason: "Text 1")): String
}`,
    ],
    expect: [["queries/amber/args/birch/deprecation", "add", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-037",
    title: "operation `POST /amber` (+20 more)",
    covers: ["cmx:openapitools:OpenApiDiffTest.java::testDeprecatedApi"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            post: {
              tags: ["amber"],
              summary: "Text 2",
              description: "",
              operationId: "birch",
              responses: { "405": { description: "Text 3" } },
              security: [{ cedar: ["delta:ember", "fable:ember"] }],
              requestBody: { $ref: "#/components/requestBodies/Amber" },
            },
            put: {
              tags: ["amber"],
              summary: "Text 4",
              description: "",
              operationId: "garnet",
              responses: {
                "400": { description: "Text 5" },
                "404": { description: "Text 6" },
                "405": { description: "Text 7" },
              },
              security: [{ cedar: ["delta:ember", "fable:ember"] }],
              requestBody: { $ref: "#/components/requestBodies/Amber" },
            },
          },
          "/amber/harbor": {
            get: {
              tags: ["amber"],
              summary: "Text 8",
              description: "Text 9",
              operationId: "indigo",
              parameters: [
                {
                  name: "jasper",
                  in: "query",
                  description: "Text 10",
                  required: true,
                  explode: true,
                  schema: {
                    type: "array",
                    items: { type: "string", enum: ["kestrel", "lagoon", "maple"], default: "kestrel" },
                  },
                },
              ],
              responses: {
                "200": {
                  description: "Text 11",
                  content: {
                    "application/xml": { schema: { type: "array", items: { $ref: "#/components/schemas/Amber" } } },
                    "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Amber" } } },
                  },
                },
                "400": { description: "Text 12" },
              },
              security: [{ cedar: ["delta:ember", "fable:ember"] }],
            },
          },
          "/amber/nectar": {
            get: {
              tags: ["amber"],
              summary: "Text 13",
              description: "Text 14",
              operationId: "onyx",
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  description: "Text 15",
                  required: true,
                  explode: true,
                  schema: { type: "array", items: { type: "string" } },
                },
              ],
              responses: {
                "200": {
                  description: "Text 11",
                  content: {
                    "application/xml": { schema: { type: "array", items: { $ref: "#/components/schemas/Amber" } } },
                    "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Amber" } } },
                  },
                },
                "400": { description: "Text 16" },
              },
              security: [{ cedar: ["delta:ember", "fable:ember"] }],
              deprecated: true,
            },
          },
          "/amber/{pepper}": {
            post: {
              tags: ["amber"],
              summary: "Text 17",
              description: "",
              operationId: "quartz",
              parameters: [
                {
                  name: "pepper",
                  in: "path",
                  description: "Text 18",
                  required: true,
                  schema: { type: "integer", format: "int64" },
                },
              ],
              responses: { "405": { description: "Text 3" } },
              security: [{ cedar: ["delta:ember", "fable:ember"] }],
              requestBody: {
                content: {
                  "application/x-www-form-urlencoded": {
                    schema: {
                      type: "object",
                      properties: {
                        name: { description: "Text 19", type: "string" },
                        jasper: { description: "Text 20", type: "string" },
                      },
                    },
                  },
                },
              },
            },
            delete: {
              tags: ["amber"],
              summary: "Text 21",
              description: "",
              operationId: "raven",
              parameters: [
                { name: "saffron", in: "header", required: false, schema: { type: "string" } },
                {
                  name: "pepper",
                  in: "path",
                  description: "Text 22",
                  required: true,
                  schema: { type: "integer", format: "int64" },
                },
              ],
              responses: { "400": { description: "Text 5" }, "404": { description: "Text 6" } },
              security: [{ cedar: ["delta:ember", "fable:ember"] }],
            },
          },
          "/amber/{pepper}/timber": {
            post: {
              tags: ["amber"],
              summary: "Text 23",
              description: "",
              operationId: "umber",
              parameters: [
                {
                  name: "pepper",
                  in: "path",
                  description: "Text 24",
                  required: true,
                  schema: { type: "integer", format: "int64" },
                },
              ],
              responses: {
                "200": {
                  description: "Text 11",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Velvet" } } },
                },
              },
              security: [{ cedar: ["delta:ember", "fable:ember"] }],
              requestBody: {
                content: {
                  "multipart/form-willow": {
                    schema: {
                      type: "object",
                      properties: {
                        yarrow: { description: "Text 25", type: "string" },
                        file: { description: "Text 26", type: "string", format: "binary" },
                      },
                    },
                  },
                },
              },
            },
          },
          "/zephyr/acorn": {
            get: {
              tags: ["zephyr"],
              summary: "Text 27",
              description: "Text 28",
              operationId: "basil",
              responses: {
                "200": {
                  description: "Text 11",
                  content: {
                    "application/json": {
                      schema: { type: "object", additionalProperties: { type: "integer", format: "int32" } },
                    },
                  },
                },
              },
              security: [{ saffron: [] }],
            },
          },
          "/zephyr/cobalt": {
            post: {
              tags: ["zephyr"],
              summary: "Text 29",
              description: "",
              operationId: "dahlia",
              responses: {
                "200": {
                  description: "Text 11",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/Cobalt" } },
                    "application/json": { schema: { $ref: "#/components/schemas/Cobalt" } },
                  },
                },
                "400": { description: "Text 30" },
              },
              requestBody: {
                content: { "application/json": { schema: { $ref: "#/components/schemas/Cobalt" } } },
                description: "Text 31",
                required: true,
              },
            },
          },
          "/zephyr/cobalt/{egret}": {
            get: {
              tags: ["zephyr"],
              summary: "Text 32",
              description: "Text 33",
              operationId: "fennel",
              parameters: [
                {
                  name: "egret",
                  in: "path",
                  description: "Text 34",
                  required: true,
                  schema: { type: "integer", format: "int64", minimum: 1, maximum: 10 },
                },
              ],
              responses: {
                "200": {
                  description: "Text 11",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/Cobalt" } },
                    "application/json": { schema: { $ref: "#/components/schemas/Cobalt" } },
                  },
                },
                "400": { description: "Text 5" },
                "404": { description: "Text 35" },
              },
            },
            delete: {
              tags: ["zephyr"],
              summary: "Text 36",
              description: "Text 37",
              operationId: "ginger",
              parameters: [
                {
                  name: "egret",
                  in: "path",
                  description: "Text 38",
                  required: true,
                  schema: { type: "integer", format: "int64", minimum: 1 },
                },
              ],
              responses: { "400": { description: "Text 5" }, "404": { description: "Text 35" } },
            },
          },
          "/user": {
            post: {
              tags: ["user"],
              summary: "Text 39",
              description: "Text 40",
              operationId: "hazel",
              responses: { default: { description: "Text 11" } },
              requestBody: {
                content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } },
                description: "Text 41",
                required: true,
              },
            },
          },
          "/user/iris": {
            post: {
              tags: ["user"],
              summary: "Text 42",
              description: "",
              operationId: "juniper",
              responses: { default: { description: "Text 11" } },
              requestBody: { $ref: "#/components/requestBodies/Kelp" },
            },
          },
          "/user/lilac": {
            post: {
              tags: ["user"],
              summary: "Text 42",
              description: "",
              operationId: "mango",
              responses: { default: { description: "Text 11" } },
              requestBody: { $ref: "#/components/requestBodies/Kelp" },
            },
          },
          "/user/nutmeg": {
            get: {
              tags: ["user"],
              summary: "Text 43",
              description: "",
              operationId: "olive",
              parameters: [
                { name: "peach", in: "query", description: "Text 44", required: true, schema: { type: "string" } },
                { name: "password", in: "query", description: "Text 45", required: true, schema: { type: "string" } },
              ],
              responses: {
                "200": {
                  description: "Text 11",
                  headers: {
                    "X-Quince-Radish": { description: "Text 46", schema: { type: "integer", format: "int32" } },
                    "X-Sage-Tulip": { description: "Text 47", schema: { type: "string", format: "date-time" } },
                  },
                  content: {
                    "application/xml": { schema: { type: "string" } },
                    "application/json": { schema: { type: "string" } },
                  },
                },
                "400": { description: "Text 48" },
              },
            },
          },
          "/user/vanilla": {
            get: {
              tags: ["user"],
              summary: "Text 49",
              description: "",
              operationId: "walnut",
              responses: { default: { description: "Text 11" } },
            },
          },
          "/user/{peach}": {
            get: {
              tags: ["user"],
              summary: "Text 50",
              description: "",
              operationId: "yucca",
              parameters: [
                { name: "peach", in: "path", description: "Text 51", required: true, schema: { type: "string" } },
              ],
              responses: {
                "200": {
                  description: "Text 11",
                  content: {
                    "application/xml": { schema: { $ref: "#/components/schemas/User" } },
                    "application/json": { schema: { $ref: "#/components/schemas/User" } },
                  },
                },
                "400": { description: "Text 52" },
                "404": { description: "Text 53" },
              },
            },
            put: {
              tags: ["user"],
              summary: "Text 54",
              description: "Text 40",
              operationId: "zinnia",
              parameters: [
                { name: "peach", in: "path", description: "Text 55", required: true, schema: { type: "string" } },
              ],
              responses: { "400": { description: "Text 56" }, "404": { description: "Text 53" } },
              requestBody: {
                content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } },
                description: "Text 57",
                required: true,
              },
            },
            delete: {
              tags: ["user"],
              summary: "Text 58",
              description: "Text 40",
              operationId: "alder",
              parameters: [
                { name: "peach", in: "path", description: "Text 59", required: true, schema: { type: "string" } },
              ],
              responses: { "400": { description: "Text 52" }, "404": { description: "Text 53" } },
            },
          },
        },
        components: {
          requestBodies: {
            Kelp: {
              content: {
                "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/User" } } },
              },
              description: "Text 60",
              required: true,
            },
            Amber: {
              content: {
                "application/json": { schema: { $ref: "#/components/schemas/Amber" } },
                "application/xml": { schema: { $ref: "#/components/schemas/Amber" } },
              },
              description: "Text 61",
              required: true,
            },
          },
          schemas: {
            Cobalt: {},
            User: {},
            Bramble: {},
            Amber: {
              properties: { tags: { items: { $ref: "#/components/schemas/Bramble" } }, jasper: { enum: ["kestrel"] } },
            },
            Velvet: {},
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {},
        components: {
          schemas: {
            Cobalt: {},
            User: {},
            Bramble: {},
            Amber: {
              properties: { tags: { items: { $ref: "#/components/schemas/Bramble" } }, jasper: { enum: ["kestrel"] } },
            },
            Velvet: {},
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post", "remove", "B", 1],
      ["paths/~1amber/put", "remove", "B", 1],
      ["paths/~1amber~1harbor/get", "remove", "B", 1],
      ["paths/~1amber~1nectar/get", "remove", "B", 1],
      ["paths/~1amber~1{pepper}/post", "remove", "B", 1],
      ["paths/~1amber~1{pepper}/delete", "remove", "B", 1],
      ["paths/~1amber~1{pepper}~1timber/post", "remove", "B", 1],
      ["paths/~1zephyr~1acorn/get", "remove", "B", 1],
      ["paths/~1zephyr~1cobalt/post", "remove", "B", 1],
      ["paths/~1zephyr~1cobalt~1{egret}/get", "remove", "B", 1],
      ["paths/~1zephyr~1cobalt~1{egret}/delete", "remove", "B", 1],
      ["paths/~1user/post", "remove", "B", 1],
      ["paths/~1user~1iris/post", "remove", "B", 1],
      ["paths/~1user~1lilac/post", "remove", "B", 1],
      ["paths/~1user~1nutmeg/get", "remove", "B", 1],
      ["paths/~1user~1vanilla/get", "remove", "B", 1],
      ["paths/~1user~1{peach}/get", "remove", "B", 1],
      ["paths/~1user~1{peach}/put", "remove", "B", 1],
      ["paths/~1user~1{peach}/delete", "remove", "B", 1],
      ["components/requestBodies/Kelp", "remove", "U", 1],
      ["components/requestBodies/Amber", "remove", "U", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-038",
    title: "annotation (operationId) of operation `GET /operation/operation-id` from `operation` to `Text 5` (+4 more)",
    covers: [
      "cmx:openapitools:OperationDiffTest.java::testOperationBecomesDeprecated",
      "cmx:openapitools:OperationDiffTest.java::testOperationBecomesNotDeprecated",
      "cmx:openapitools:OperationDiffTest.java::testOperationDescriptionChanged",
      "cmx:openapitools:OperationDiffTest.java::testOperationIdChanged",
      "cmx:openapitools:OperationDiffTest.java::testOperationSummaryChanged",
    ],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "Text 2" },
        paths: {
          "/operation/operation-id": { get: { operationId: "operation", responses: {} } },
          "/operation/summary": { get: { "Text 3": "Text 3", responses: {} } },
          "/operation/description": { get: { "Text 4": "Text 4", responses: {} } },
          "/operation/amber-deprecated": { get: { responses: {} } },
          "/operation/amber-not-deprecated": { get: { deprecated: true, responses: {} } },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "Text 2" },
        paths: {
          "/operation/operation-id": { get: { operationId: "Text 5", responses: {} } },
          "/operation/summary": { get: { "Text 3": "Text 5", responses: {} } },
          "/operation/description": { get: { "Text 4": "Text 5", responses: {} } },
          "/operation/amber-deprecated": { get: { deprecated: true, responses: {} } },
          "/operation/amber-not-deprecated": { get: { deprecated: false, responses: {} } },
        },
      },
    ],
    expect: [
      ["paths/~1operation~1operation-id/get/operationId", "replace", "A", 1],
      ["paths/~1operation~1summary/get/Text 3", "replace", "A", 1],
      ["paths/~1operation~1description/get/Text 4", "replace", "A", 1],
      ["paths/~1operation~1amber-deprecated/get/deprecated", "add", "D", 1],
      ["paths/~1operation~1amber-not-deprecated/get/deprecated", "remove", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-039",
    title: "deprecated status in Request Body content (application/json) (+3 more)",
    covers: [
      "cmx:openapitools:SchemaDiffTest.java::schemaBecomesDeprecatedTest",
      "cmx:openapitools:SchemaDiffTest.java::schemaBecomesNotDeprecatedTest",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/schema-amber/deprecated/birch": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Cedar" } } } },
            },
          },
          "/schema-amber/deprecated/delta": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
            },
          },
        },
        components: { schemas: { Cedar: {}, Ember: { deprecated: true } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/schema-amber/deprecated/birch": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Cedar" } } } },
            },
          },
          "/schema-amber/deprecated/delta": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
            },
          },
        },
        components: { schemas: { Cedar: { deprecated: true }, Ember: {} } },
      },
    ],
    expect: [
      [
        "paths/~1schema-amber~1deprecated~1birch/post/requestBody/content/application~1json/schema/deprecated",
        "add",
        "D",
        1,
      ],
      [
        "paths/~1schema-amber~1deprecated~1delta/post/requestBody/content/application~1json/schema/deprecated",
        "remove",
        "D",
        1,
      ],
      ["components/schemas/Cedar/deprecated", "add", "D", 1],
      ["components/schemas/Ember/deprecated", "remove", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-040",
    title: "deprecated status to operation `POST /amber/{birch}`",
    covers: [
      "cmx:openapitools:output/ConsoleRenderTest.java::renderShowsWhatsDeprecatedSectionWhenEndpointIsDeprecated",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: { "/amber/{birch}": { post: { responses: {} } } },
      },
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: { "/amber/{birch}": { post: { deprecated: true, responses: {} } } },
      },
    ],
    expect: [["paths/~1amber~1{birch}/post/deprecated", "add", "D", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-041",
    title: "API version from `1.0.0` to `1.0.1` (+5 more)",
    covers: [
      "cmx:oasdiff:checker/check_request_property_deprecation_test.go::TestRequestPropertyDeprecation_EveryStageNamesTheMediaType#1",
      "cmx:oasdiff:data/cases::deprecation/request-property-deprecation-check-all-of",
      "oasdiff:request-property-deprecated-with-sunset",
      "oasdiff:api-version-changed",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { $ref: "#/components/schemas/Birch" } },
                  "application/xml": { schema: { $ref: "#/components/schemas/Birch" } },
                },
              },
              responses: {},
            },
          },
        },
        components: {
          schemas: {
            Cedar: {},
            Birch: {
              allOf: [{ $ref: "#/components/schemas/Cedar" }, { properties: { delta: { description: "Text 2" } } }],
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.1" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { $ref: "#/components/schemas/Birch" } },
                  "application/xml": { schema: { $ref: "#/components/schemas/Birch" } },
                },
              },
              responses: {},
            },
          },
        },
        components: {
          schemas: {
            Cedar: {},
            Birch: {
              allOf: [
                { $ref: "#/components/schemas/Cedar" },
                { properties: { delta: { description: "Text 3", deprecated: true, "x-ember": "2099-12-31" } } },
              ],
            },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/delta/deprecated", "add", "D", 1],
      ["paths/~1amber/post/requestBody/content/application~1xml/schema/properties/delta/deprecated", "add", "D", 1],
      ["components/schemas/Birch/properties/delta/description", "replace", "A", 1],
      ["components/schemas/Birch/properties/delta/deprecated", "add", "D", 1],
      ["components/schemas/Birch/properties/delta/x-ember", "add", "A", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-042",
    title: "API version from `1.0.1` to `1.0.0` (+5 more)",
    covers: [
      "cmx:oasdiff:checker/check_request_property_deprecation_test.go::TestRequestPropertyDeprecation_EveryStageNamesTheMediaType#2",
      "oasdiff:request-property-reactivated",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.1" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { $ref: "#/components/schemas/Birch" } },
                  "application/xml": { schema: { $ref: "#/components/schemas/Birch" } },
                },
              },
              responses: {},
            },
          },
        },
        components: {
          schemas: {
            Cedar: {},
            Birch: {
              allOf: [
                { $ref: "#/components/schemas/Cedar" },
                { properties: { delta: { description: "Text 2", deprecated: true, "x-ember": "2099-12-31" } } },
              ],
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
                  "application/json": { schema: { $ref: "#/components/schemas/Birch" } },
                  "application/xml": { schema: { $ref: "#/components/schemas/Birch" } },
                },
              },
              responses: {},
            },
          },
        },
        components: {
          schemas: {
            Cedar: {},
            Birch: {
              allOf: [{ $ref: "#/components/schemas/Cedar" }, { properties: { delta: { description: "Text 3" } } }],
            },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/delta/deprecated", "remove", "D", 1],
      ["paths/~1amber/post/requestBody/content/application~1xml/schema/properties/delta/deprecated", "remove", "D", 1],
      ["components/schemas/Birch/properties/delta/deprecated", "remove", "D", 1],
      ["components/schemas/Birch/properties/delta/x-ember", "remove", "A", 1],
      ["components/schemas/Birch/properties/delta/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-043",
    title: "extension `x-indigo-jasper` from operation `GET /amber/birch` (+29 more)",
    covers: [
      "cmx:oasdiff:data/cases::deprecation/api-deprecated-detects-reactivated-operations",
      "cmx:oasdiff:data/cases::deprecation/api-deprecated-message-includes-stability-only",
      "cmx:oasdiff:data/cases::deprecation/api-deprecated-message-includes-sunset",
      "cmx:oasdiff:data/cases::deprecation/api-deprecated-message-includes-sunset-and-stability",
      "cmx:oasdiff:data/cases::deprecation/deprecation-for-alpha",
      "cmx:oasdiff:data/cases::deprecation/deprecation-with-invalid-stability-level",
      "cmx:oasdiff:data/cases::deprecation/deprecation-with-invalid-sunset",
      "cmx:oasdiff:data/cases::deprecation/deprecation-without-sunset",
      "cmx:oasdiff:data/cases::deprecation/deprecation-without-sunset-with-policy",
      "cmx:oasdiff:data/cases::stability/invalid-non-json-stability-level",
      "cmx:oasdiff:data/cases::stability/invalid-stability",
      "cmx:oasdiff:data/cases::stability/invalid-stability-level-in-base",
      "cmx:oasdiff:data/cases::stability/invalid-stability-level-in-revision",
      "cmx:oasdiff:data/cases::stability/stability-level-decreased",
      "cmx:oasdiff:data/cases::stability/stability-level-increased",
      "cmx:oasdiff:data/cases::sunset/no-change-to-sunset-deprecated-endpoint",
      "cmx:oasdiff:data/cases::sunset/non-sunset-deleted-for-deprecated-endpoint",
      "cmx:oasdiff:data/cases::sunset/sunset-changed-deleted-with-invalid-stability",
      "cmx:oasdiff:data/cases::sunset/sunset-changed-earlier-with-invalid-stability",
      "cmx:oasdiff:data/cases::sunset/sunset-changed-parse-failure-is-one-sided",
      "cmx:oasdiff:data/cases::sunset/sunset-deleted",
      "cmx:oasdiff:data/cases::sunset/sunset-modified-for-deprecated-endpoint",
      "cmx:oasdiff:data/cases::sunset/sunset-modified-from-invalid-for-deprecated-endpoint",
      "cmx:oasdiff:internal/breaking_changes_test.go::Test_BreakingChangesInvalidDeprecationDays#breaking:base.yaml->deprecated-with-sunset.yaml --deprecation-days-stable=-1",
      "oasdiff:endpoint-reactivated",
      "oasdiff:endpoint-deprecated",
      "oasdiff:endpoint-deprecated-with-sunset",
      "oasdiff:api-stability-decreased",
      "oasdiff:api-invalid-stability-level",
      "oasdiff:api-deprecated-sunset-parse",
      "oasdiff:api-deprecated-sunset-missing",
      "oasdiff:response-success-status-added",
      "oasdiff:response-success-status-removed",
      "oasdiff:sunset-deleted",
      "oasdiff:api-path-sunset-parse",
      "oasdiff:api-sunset-date-changed-too-small",
    ],
    notes: ["RC-conv-lifecycle-annotation", "RC-harness-cli-options"],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/birch": {
            get: {
              responses: {},
              "x-ember-fable": "garnet",
              "x-indigo-jasper": "kestrel",
              "x-onyx": "2023-08-02",
              "x-pepper": "9999-08-10",
              "x-raven": "9999-08-10",
              "x-saffron": "timber-date",
            },
          },
          "/umber/velvet": { get: { deprecated: true, "x-willow": "9999-08-10", responses: {} } },
          "/yarrow/zephyr": { get: { "x-acorn-basil": "cobalt", responses: {} } },
          "/dahlia/egret": { get: { responses: {} } },
          "/ginger/hazel": { get: { responses: {} } },
          "/mango/nutmeg": { get: { responses: {} } },
          "/sage/tulip": { get: { responses: {} } },
          "/yucca/zinnia": { get: { responses: {} } },
          "/alder/bramble": { get: { "x-clover": "9999-08-10", responses: { "200": { description: "Text 2" } } } },
          "/dune/elm": { get: { "x-fern": "2023-08-02", responses: {} } },
          "/islet/jade": { get: { "x-knoll": "9999-08-10", responses: {} } },
          "/nettle/oak": { get: { responses: {} } },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/birch": {
            get: {
              "x-cedar-delta": 1,
              responses: {},
              "x-ember-fable": "harbor",
              "x-lagoon-maple": "nectar",
              "x-pepper": "quartz-date",
              "x-raven": "2022-08-10",
              "x-saffron": "9999-08-10",
            },
          },
          "/umber/velvet": { get: { responses: {} } },
          "/yarrow/zephyr": { get: { "x-acorn-basil": "cobalt", deprecated: true, responses: {} } },
          "/dahlia/egret": { get: { deprecated: true, "x-fennel": "9999-08-10", responses: {} } },
          "/ginger/hazel": {
            get: { deprecated: true, "x-iris": "9999-08-10", "x-juniper-kelp": "lilac", responses: {} },
          },
          "/mango/nutmeg": {
            get: { deprecated: true, "x-olive": "2023-08-02", "x-peach-quince": "radish", responses: {} },
          },
          "/sage/tulip": { get: { deprecated: true, "x-vanilla": "walnut", responses: {} } },
          "/yucca/zinnia": { get: { deprecated: true, responses: {} } },
          "/alder/bramble": { get: { "x-clover": "9999-08-10", responses: { "201": { description: "Text 2" } } } },
          "/dune/elm": {
            get: {
              responses: {},
              "x-grove-heath": [
                34, 105, 110, 118, 97, 108, 105, 100, 45, 115, 116, 97, 98, 105, 108, 105, 116, 121, 34,
              ],
            },
          },
          "/islet/jade": {
            get: {
              responses: {},
              "x-larch-moss": [34, 105, 110, 118, 97, 108, 105, 100, 45, 115, 116, 97, 98, 105, 108, 105, 116, 121, 34],
              "x-knoll": [34, 50, 48, 50, 55, 45, 48, 51, 45, 50, 53, 34],
            },
          },
          "/nettle/oak": { get: { deprecated: true, "x-pine": "2023-08-02", responses: {} } },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get/x-indigo-jasper", "remove", "A", 1],
      ["paths/~1amber~1birch/get/x-onyx", "remove", "A", 1],
      ["paths/~1amber~1birch/get/x-ember-fable", "replace", "A", 1],
      ["paths/~1amber~1birch/get/x-pepper", "replace", "A", 1],
      ["paths/~1amber~1birch/get/x-raven", "replace", "A", 1],
      ["paths/~1amber~1birch/get/x-saffron", "replace", "A", 1],
      ["paths/~1amber~1birch/get/x-cedar-delta", "add", "A", 1],
      ["paths/~1amber~1birch/get/x-lagoon-maple", "add", "A", 1],
      ["paths/~1umber~1velvet/get/x-willow", "remove", "A", 1],
      ["paths/~1umber~1velvet/get/deprecated", "remove", "D", 1],
      ["paths/~1yarrow~1zephyr/get/deprecated", "add", "D", 1],
      ["paths/~1dahlia~1egret/get/x-fennel", "add", "A", 1],
      ["paths/~1dahlia~1egret/get/deprecated", "add", "D", 1],
      ["paths/~1ginger~1hazel/get/x-iris", "add", "A", 1],
      ["paths/~1ginger~1hazel/get/x-juniper-kelp", "add", "A", 1],
      ["paths/~1ginger~1hazel/get/deprecated", "add", "D", 1],
      ["paths/~1mango~1nutmeg/get/x-olive", "add", "A", 1],
      ["paths/~1mango~1nutmeg/get/x-peach-quince", "add", "A", 1],
      ["paths/~1mango~1nutmeg/get/deprecated", "add", "D", 1],
      ["paths/~1sage~1tulip/get/x-vanilla", "add", "A", 1],
      ["paths/~1sage~1tulip/get/deprecated", "add", "D", 1],
      ["paths/~1yucca~1zinnia/get/deprecated", "add", "D", 1],
      ["paths/~1alder~1bramble/get/responses/200", "remove", "B", 1],
      ["paths/~1alder~1bramble/get/responses/201", "add", "N", 1],
      ["paths/~1dune~1elm/get/x-fern", "remove", "A", 1],
      ["paths/~1dune~1elm/get/x-grove-heath", "add", "A", 1],
      ["paths/~1islet~1jade/get/x-knoll", "replace", "A", 1],
      ["paths/~1islet~1jade/get/x-larch-moss", "add", "A", 1],
      ["paths/~1nettle~1oak/get/x-pine", "add", "A", 1],
      ["paths/~1nettle~1oak/get/deprecated", "add", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-044",
    title: "deprecated status to query parameter `id` (+2 more)",
    covers: [
      "cmx:oasdiff:data/cases::deprecation/parameter-deprecated-detects-deprecated",
      "oasdiff:request-parameter-deprecated",
    ],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { parameters: [{ $ref: "#/components/parameters/id" }], responses: {} } } },
        components: { parameters: { id: { name: "id", in: "query", schema: {} } } },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { parameters: [{ $ref: "#/components/parameters/id" }], responses: {} } } },
        components: {
          parameters: { id: { name: "id", in: "query", schema: {}, deprecated: true, "x-cedar": "9999-08-10" } },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get/parameters/0/deprecated", "add", "D", 1],
      ["components/parameters/id/x-cedar", "add", "A", 1],
      ["components/parameters/id/deprecated", "add", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-045",
    title: "deprecated status from query parameter `id` (+2 more)",
    covers: [
      "cmx:oasdiff:data/cases::deprecation/parameter-deprecated-detects-reactivated",
      "oasdiff:request-parameter-reactivated",
    ],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { parameters: [{ $ref: "#/components/parameters/id" }], responses: {} } } },
        components: {
          parameters: { id: { name: "id", in: "query", schema: {}, deprecated: true, "x-cedar": "9999-08-10" } },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { parameters: [{ $ref: "#/components/parameters/id" }], responses: {} } } },
        components: { parameters: { id: { name: "id", in: "query", schema: {} } } },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get/parameters/0/deprecated", "remove", "D", 1],
      ["components/parameters/id/x-cedar", "remove", "A", 1],
      ["components/parameters/id/deprecated", "remove", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-046",
    title: "deprecated status to query parameter `id` (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::deprecation/parameter-deprecated-message-includes-stability-only",
      "cmx:oasdiff:data/cases::deprecation/parameter-deprecation-for-alpha",
      "oasdiff:request-parameter-deprecated",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/birch": {
            get: { "x-cedar-delta": "ember", parameters: [{ $ref: "#/components/parameters/id" }], responses: {} },
          },
        },
        components: { parameters: { id: { name: "id", in: "query", schema: {} } } },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/birch": {
            get: { "x-cedar-delta": "ember", parameters: [{ $ref: "#/components/parameters/id" }], responses: {} },
          },
        },
        components: { parameters: { id: { name: "id", in: "query", schema: {}, deprecated: true } } },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get/parameters/0/deprecated", "add", "D", 1],
      ["components/parameters/id/deprecated", "add", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-047",
    title: "deprecated status to query parameter `id` (+2 more)",
    covers: [
      "cmx:oasdiff:data/cases::deprecation/parameter-deprecated-message-includes-sunset-and-stability",
      "oasdiff:request-parameter-deprecated",
    ],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/birch": {
            get: { "x-cedar-delta": "ember", parameters: [{ $ref: "#/components/parameters/id" }], responses: {} },
          },
        },
        components: { parameters: { id: { name: "id", in: "query", schema: {} } } },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/birch": {
            get: { "x-cedar-delta": "ember", parameters: [{ $ref: "#/components/parameters/id" }], responses: {} },
          },
        },
        components: {
          parameters: { id: { name: "id", in: "query", schema: {}, deprecated: true, "x-fable": "9999-08-10" } },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get/parameters/0/deprecated", "add", "D", 1],
      ["components/parameters/id/x-fable", "add", "A", 1],
      ["components/parameters/id/deprecated", "add", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-048",
    title: "deprecated status to query parameter `id` (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::deprecation/parameter-deprecated-message-without-details",
      "cmx:oasdiff:data/cases::deprecation/parameter-deprecation-without-sunset-with-policy",
      "oasdiff:request-parameter-deprecated",
      "oasdiff:request-parameter-deprecated-sunset-missing",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { parameters: [{ $ref: "#/components/parameters/id" }], responses: {} } } },
        components: { parameters: { id: { name: "id", in: "query", schema: {} } } },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { parameters: [{ $ref: "#/components/parameters/id" }], responses: {} } } },
        components: { parameters: { id: { name: "id", in: "query", schema: {}, deprecated: true } } },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get/parameters/0/deprecated", "add", "D", 1],
      ["components/parameters/id/deprecated", "add", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-049",
    title: "deprecated status to query parameter `id` (+2 more)",
    covers: [
      "cmx:oasdiff:data/cases::deprecation/parameter-deprecation-with-invalid-sunset",
      "oasdiff:request-parameter-sunset-parse",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { parameters: [{ $ref: "#/components/parameters/id" }], responses: {} } } },
        components: { parameters: { id: { name: "id", in: "query", schema: {} } } },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { parameters: [{ $ref: "#/components/parameters/id" }], responses: {} } } },
        components: {
          parameters: { id: { name: "id", in: "query", schema: {}, deprecated: true, "x-cedar": "delta-date" } },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get/parameters/0/deprecated", "add", "D", 1],
      ["components/parameters/id/x-cedar", "add", "A", 1],
      ["components/parameters/id/deprecated", "add", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-050",
    title: "API version from `1.0.0` to `1.0.1` (+6 more)",
    covers: [
      "cmx:oasdiff:data/cases::deprecation/property-deprecation-for-alpha",
      "cmx:oasdiff:data/cases::deprecation/property-deprecation-without-sunset-with-policy",
      "oasdiff:api-version-changed",
      "oasdiff:request-property-deprecated-sunset-missing",
      "oasdiff:response-property-deprecated-sunset-missing",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              "x-birch-cedar": "delta",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Ember: { properties: { garnet: { description: "Text 3" } } },
            Fable: { properties: { harbor: { description: "Text 4" } } },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.1" },
        paths: {
          "/amber": {
            post: {
              "x-birch-cedar": "delta",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Ember: { properties: { garnet: { description: "Text 5", deprecated: true } } },
            Fable: { properties: { harbor: { description: "Text 6", deprecated: true } } },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/garnet/deprecated", "add", "D", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema/properties/harbor/deprecated", "add", "D", 1],
      ["components/schemas/Ember/properties/garnet/description", "replace", "A", 1],
      ["components/schemas/Ember/properties/garnet/deprecated", "add", "D", 1],
      ["components/schemas/Fable/properties/harbor/description", "replace", "A", 1],
      ["components/schemas/Fable/properties/harbor/deprecated", "add", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-051",
    title: "API version from `1.0.0` to `1.0.1` (+6 more)",
    covers: [
      "cmx:oasdiff:data/cases::deprecation/property-deprecation-message-without-details",
      "oasdiff:api-version-changed",
      "oasdiff:request-property-deprecated",
      "oasdiff:response-property-deprecated",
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
        },
        components: {
          schemas: {
            Birch: { properties: { delta: { description: "Text 3" } } },
            Cedar: { properties: { ember: { description: "Text 4" } } },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.1" },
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
        },
        components: {
          schemas: {
            Birch: { properties: { delta: { description: "Text 5", deprecated: true } } },
            Cedar: { properties: { ember: { description: "Text 6", deprecated: true } } },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/delta/deprecated", "add", "D", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema/properties/ember/deprecated", "add", "D", 1],
      ["components/schemas/Birch/properties/delta/description", "replace", "A", 1],
      ["components/schemas/Birch/properties/delta/deprecated", "add", "D", 1],
      ["components/schemas/Cedar/properties/ember/description", "replace", "A", 1],
      ["components/schemas/Cedar/properties/ember/deprecated", "add", "D", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-052",
    title: "API version from `1.0.0` to `1.0.1` (+9 more)",
    covers: [
      "cmx:oasdiff:data/cases::deprecation/property-deprecation-with-invalid-stability",
      "oasdiff:api-invalid-stability-level",
      "oasdiff:api-version-changed",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              "x-birch-cedar": "delta",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Ember: { properties: { garnet: { description: "Text 3" } } },
            Fable: { properties: { harbor: { description: "Text 4" } } },
          },
        },
      },
      {
        components: {
          schemas: {
            Ember: { properties: { garnet: { deprecated: true, description: "Text 5", "x-indigo": "2099-12-31" } } },
            Fable: { properties: { harbor: { deprecated: true, description: "Text 6", "x-indigo": "2099-12-31" } } },
          },
        },
        info: { title: "Text 1", version: "1.0.1" },
        openapi: "3.0.0",
        paths: {
          "/amber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                  description: "Text 2",
                },
              },
              "x-birch-cedar": [
                34, 105, 110, 118, 97, 108, 105, 100, 45, 115, 116, 97, 98, 105, 108, 105, 116, 121, 34,
              ],
            },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/post/x-birch-cedar", "replace", "A", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/garnet/deprecated", "add", "D", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema/properties/harbor/deprecated", "add", "D", 1],
      ["components/schemas/Ember/properties/garnet/description", "replace", "A", 1],
      ["components/schemas/Ember/properties/garnet/deprecated", "add", "D", 1],
      ["components/schemas/Ember/properties/garnet/x-indigo", "add", "A", 1],
      ["components/schemas/Fable/properties/harbor/description", "replace", "A", 1],
      ["components/schemas/Fable/properties/harbor/deprecated", "add", "D", 1],
      ["components/schemas/Fable/properties/harbor/x-indigo", "add", "A", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-053",
    title: "document metadata (info.title) from `Text 1` to `Text 5` (+9 more)",
    covers: [
      "cmx:oasdiff:data/cases::deprecation/property-deprecation-with-invalid-sunset",
      "cmx:oasdiff:data/cases::deprecation/response-property-deprecation-with-invalid-sunset",
      "oasdiff:api-version-changed",
      "oasdiff:request-property-deprecated-sunset-invalid",
      "oasdiff:response-property-deprecated-sunset-invalid",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              "x-birch-cedar": "delta",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Ember: { properties: { garnet: { description: "Text 3" } } },
            Fable: { properties: { harbor: { description: "Text 4" } } },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 5", version: "1.0.1" },
        paths: {
          "/amber": {
            post: {
              "x-birch-cedar": "delta",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Ember: {
              properties: { garnet: { description: "Text 6", deprecated: true, "x-indigo": "jasper-date-format" } },
            },
            Fable: {
              properties: { harbor: { description: "Text 7", deprecated: true, "x-indigo": "jasper-date-format" } },
            },
          },
        },
      },
    ],
    expect: [
      ["info/title", "replace", "A", 1],
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/garnet/deprecated", "add", "D", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema/properties/harbor/deprecated", "add", "D", 1],
      ["components/schemas/Ember/properties/garnet/description", "replace", "A", 1],
      ["components/schemas/Ember/properties/garnet/deprecated", "add", "D", 1],
      ["components/schemas/Ember/properties/garnet/x-indigo", "add", "A", 1],
      ["components/schemas/Fable/properties/harbor/description", "replace", "A", 1],
      ["components/schemas/Fable/properties/harbor/deprecated", "add", "D", 1],
      ["components/schemas/Fable/properties/harbor/x-indigo", "add", "A", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-054",
    title: "API version from `1.0.0` to `1.0.1` (+4 more)",
    covers: [
      "cmx:oasdiff:data/cases::deprecation/request-property-deprecation",
      "oasdiff:api-version-changed",
      "oasdiff:request-property-deprecated-with-sunset",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
              responses: {},
            },
          },
        },
        components: { schemas: { Birch: { properties: { cedar: { description: "Text 2" } } } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.1" },
        paths: {
          "/amber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } } },
              responses: {},
            },
          },
        },
        components: {
          schemas: {
            Birch: { properties: { cedar: { description: "Text 3", deprecated: true, "x-delta": "2099-12-31" } } },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema/properties/cedar/deprecated", "add", "D", 1],
      ["components/schemas/Birch/properties/cedar/description", "replace", "A", 1],
      ["components/schemas/Birch/properties/cedar/deprecated", "add", "D", 1],
      ["components/schemas/Birch/properties/cedar/x-delta", "add", "A", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-055",
    title: "API version from `1.0.1` to `1.0.0` (+8 more)",
    covers: [
      "cmx:oasdiff:data/cases::deprecation/request-property-deprecation-detects-reactivated",
      "cmx:oasdiff:data/cases::deprecation/response-property-deprecation-detects-reactivated",
      "oasdiff:api-version-changed",
      "oasdiff:request-property-reactivated",
      "oasdiff:response-property-reactivated",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.1" },
        paths: {
          "/amber": {
            post: {
              "x-birch-cedar": "delta",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Ember: { properties: { garnet: { description: "Text 3", deprecated: true, "x-harbor": "2099-12-31" } } },
            Fable: { properties: { indigo: { description: "Text 4", deprecated: true, "x-harbor": "2099-12-31" } } },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              "x-birch-cedar": "delta",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Ember: { properties: { garnet: { description: "Text 5" } } },
            Fable: { properties: { indigo: { description: "Text 6" } } },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      [
        "paths/~1amber/post/requestBody/content/application~1json/schema/properties/garnet/deprecated",
        "remove",
        "D",
        1,
      ],
      [
        "paths/~1amber/post/responses/200/content/application~1json/schema/properties/indigo/deprecated",
        "remove",
        "D",
        1,
      ],
      ["components/schemas/Ember/properties/garnet/deprecated", "remove", "D", 1],
      ["components/schemas/Ember/properties/garnet/x-harbor", "remove", "A", 1],
      ["components/schemas/Ember/properties/garnet/description", "replace", "A", 1],
      ["components/schemas/Fable/properties/indigo/deprecated", "remove", "D", 1],
      ["components/schemas/Fable/properties/indigo/x-harbor", "remove", "A", 1],
      ["components/schemas/Fable/properties/indigo/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-056",
    title: "deprecated status to Response 200 header `X-Ember` (+8 more)",
    covers: [
      "cmx:oasdiff:data/cases::deprecation/response-header-deprecation",
      "cmx:oasdiff:data/cases::deprecation/response-header-deprecation-with-policy",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            get: {
              "x-birch-cedar": "delta",
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Ember": { schema: {} },
                    "X-Fable": { schema: {} },
                    "X-Garnet": { schema: {} },
                    "X-Harbor": { schema: {}, deprecated: true },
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
                  headers: { "X-Kestrel-Lagoon": { schema: {} }, "X-Maple-Nectar": { schema: {} } },
                },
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
              "x-birch-cedar": "delta",
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Ember": { schema: {}, deprecated: true },
                    "X-Fable": { schema: {}, deprecated: true, "x-fable": "9999-08-10" },
                    "X-Garnet": { schema: {}, deprecated: true, "x-fable": "indigo" },
                    "X-Harbor": { schema: {} },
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
                  headers: {
                    "X-Kestrel-Lagoon": { schema: {}, deprecated: true },
                    "X-Maple-Nectar": { schema: {}, deprecated: true, "x-onyx": "2020-01-01" },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/responses/200/headers/X-Ember/deprecated", "add", "D", 1],
      ["paths/~1amber/get/responses/200/headers/X-Fable/deprecated", "add", "D", 1],
      ["paths/~1amber/get/responses/200/headers/X-Fable/x-fable", "add", "A", 1],
      ["paths/~1amber/get/responses/200/headers/X-Garnet/deprecated", "add", "D", 1],
      ["paths/~1amber/get/responses/200/headers/X-Garnet/x-fable", "add", "A", 1],
      ["paths/~1amber/get/responses/200/headers/X-Harbor/deprecated", "remove", "D", 1],
      ["paths/~1jasper/get/responses/200/headers/X-Kestrel-Lagoon/deprecated", "add", "D", 1],
      ["paths/~1jasper/get/responses/200/headers/X-Maple-Nectar/deprecated", "add", "D", 1],
      ["paths/~1jasper/get/responses/200/headers/X-Maple-Nectar/x-onyx", "add", "A", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-057",
    title: "API version from `1.0.0` to `1.0.1` (+4 more)",
    covers: [
      "cmx:oasdiff:data/cases::deprecation/response-property-deprecation",
      "oasdiff:api-version-changed",
      "oasdiff:response-property-deprecated-with-sunset",
    ],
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
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: { properties: { cedar: { description: "Text 3" } } } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.1" },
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
            Birch: { properties: { cedar: { description: "Text 4", deprecated: true, "x-delta": "2099-12-31" } } },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/get/responses/200/content/application~1json/schema/properties/cedar/deprecated", "add", "D", 1],
      ["components/schemas/Birch/properties/cedar/description", "replace", "A", 1],
      ["components/schemas/Birch/properties/cedar/deprecated", "add", "D", 1],
      ["components/schemas/Birch/properties/cedar/x-delta", "add", "A", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-058",
    title: "API version from `1.0.0` to `1.0.1` (+5 more)",
    covers: [
      "cmx:oasdiff:data/cases::deprecation/response-property-deprecation-check-all-of",
      "oasdiff:api-version-changed",
      "oasdiff:response-property-deprecated-with-sunset",
    ],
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
                    "application/json": { schema: { $ref: "#/components/schemas/Birch" } },
                    "application/xml": { schema: { $ref: "#/components/schemas/Birch" } },
                  },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Cedar: {},
            Birch: {
              allOf: [{ $ref: "#/components/schemas/Cedar" }, { properties: { delta: { description: "Text 3" } } }],
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.1" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { $ref: "#/components/schemas/Birch" } },
                    "application/xml": { schema: { $ref: "#/components/schemas/Birch" } },
                  },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Cedar: {},
            Birch: {
              allOf: [
                { $ref: "#/components/schemas/Cedar" },
                { properties: { delta: { description: "Text 4", deprecated: true, "x-ember": "2099-12-31" } } },
              ],
            },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/get/responses/200/content/application~1json/schema/properties/delta/deprecated", "add", "D", 1],
      ["paths/~1amber/get/responses/200/content/application~1xml/schema/properties/delta/deprecated", "add", "D", 1],
      ["components/schemas/Birch/properties/delta/description", "replace", "A", 1],
      ["components/schemas/Birch/properties/delta/deprecated", "add", "D", 1],
      ["components/schemas/Birch/properties/delta/x-ember", "add", "A", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-059",
    title: "operation `POST /amber` (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::stability/added-operation-invalid-stability-level",
      "oasdiff:api-invalid-stability-level",
      "oasdiff:endpoint-added",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/amber": { get: {} } } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            get: {},
            post: { operationId: "birch", "x-cedar-delta": "ember", responses: { "200": { description: "Text 2" } } },
          },
          "/fable": {
            get: { operationId: "garnet", "x-cedar-delta": "ember", responses: { "200": { description: "Text 2" } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post", "add", "N", 1],
      ["paths/~1fable/get", "add", "N", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-060",
    title: "extension `x-birch-cedar` of operation `GET /amber` (+4 more)",
    covers: [
      "cmx:oasdiff:data/cases::stability/endpoint-stability-draft-to-stable-increased",
      "cmx:oasdiff:data/cases::stability/endpoint-stability-stable-level-draft-to-stable-not-detected",
      "cmx:oasdiff:data/cases::stability/endpoint-stability-stable-to-draft-decreased",
      "cmx:oasdiff:data/cases::stability/property-stability-beta-level-draft-to-stable-not-detected",
      "cmx:oasdiff:data/cases::stability/property-stability-draft-to-stable-increased",
      "cmx:oasdiff:data/cases::stability/property-stability-stable-to-draft-decreased",
      "cmx:oasdiff:data/cases::stability/request-property-stability-below-threshold-endpoint-not-reported",
      "cmx:oasdiff:data/cases::stability/request-property-stability-invalid-level",
      "cmx:oasdiff:data/cases::stability/request-property-stability-no-change",
      "oasdiff:api-stability-increased",
      "oasdiff:api-stability-decreased",
      "oasdiff:request-property-stability-increased",
      "oasdiff:response-property-stability-increased",
      "oasdiff:request-property-stability-decreased",
      "oasdiff:response-property-stability-decreased",
      "oasdiff:api-invalid-stability-level",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber": { get: { "x-birch-cedar": "delta", responses: {} } },
          "/fable": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { f: { "x-garnet-harbor": "indigo" } } } } },
              },
              responses: {},
            },
          },
          "/kestrel": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: { name: { "x-lagoon-maple": "nectar" }, onyx: { "x-lagoon-maple": "pepper" } },
                    },
                  },
                },
              },
              responses: {},
            },
          },
          "/quartz": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { raven: { "x-saffron-timber": "umber" } } } } },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { properties: { velvet: { "x-saffron-timber": "umber" } } } },
                  },
                },
              },
            },
          },
          "/yarrow": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { properties: { zephyr: { "x-acorn-basil": "cobalt" } } } },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber": { get: { "x-birch-cedar": "ember", responses: {} } },
          "/fable": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { f: { "x-garnet-harbor": "jasper" } } } } },
              },
              responses: {},
            },
          },
          "/kestrel": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { properties: { name: { "x-lagoon-maple": "nectar" }, onyx: { "x-lagoon-maple": 1 } } },
                  },
                },
              },
              responses: {},
            },
          },
          "/quartz": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { properties: { raven: { "x-saffron-timber": "willow" } } } },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { properties: { velvet: { "x-saffron-timber": "willow" } } } },
                  },
                },
              },
            },
          },
          "/yarrow": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { properties: { zephyr: { "x-acorn-basil": "cobalt" } } } },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/x-birch-cedar", "replace", "A", 1],
      [
        "paths/~1fable/post/requestBody/content/application~1json/schema/properties/f/x-garnet-harbor",
        "replace",
        "A",
        1,
      ],
      [
        "paths/~1kestrel/post/requestBody/content/application~1json/schema/properties/onyx/x-lagoon-maple",
        "replace",
        "A",
        1,
      ],
      [
        "paths/~1quartz/post/requestBody/content/application~1json/schema/properties/raven/x-saffron-timber",
        "replace",
        "A",
        1,
      ],
      [
        "paths/~1quartz/post/responses/200/content/application~1json/schema/properties/velvet/x-saffron-timber",
        "replace",
        "A",
        1,
      ],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-061",
    title: "extension `x-birch-cedar` of `name` in Request Body content (application/amber) (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::stability/property-stability-item-schema-decreased",
      "oasdiff:request-property-stability-decreased",
      "oasdiff:response-property-stability-decreased",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        openapi: "3.2.0",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/stream": {
            post: {
              requestBody: {
                content: {
                  "application/amber": { itemSchema: { properties: { name: { "x-birch-cedar": "delta" } } } },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "text/ember-stream": { itemSchema: { properties: { id: { "x-birch-cedar": "delta" } } } },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.2.0",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/stream": {
            post: {
              requestBody: {
                content: {
                  "application/amber": { itemSchema: { properties: { name: { "x-birch-cedar": "fable" } } } },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "text/ember-stream": { itemSchema: { properties: { id: { "x-birch-cedar": "fable" } } } },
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
        "paths/~1stream/post/requestBody/content/application~1amber/itemSchema/properties/name/x-birch-cedar",
        "replace",
        "A",
        1,
      ],
      [
        "paths/~1stream/post/responses/200/content/text~1ember-stream/itemSchema/properties/id/x-birch-cedar",
        "replace",
        "A",
        1,
      ],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-062",
    title: "extension `x-birch-cedar` of operation `POST` of webhook `amber` (+4 more)",
    covers: [
      "cmx:oasdiff:data/cases::stability/webhook-added-invalid-stability-level",
      "cmx:oasdiff:data/cases::stability/webhook-invalid-stability-level",
      "cmx:oasdiff:data/cases::stability/webhook-operation-below-threshold",
      "cmx:oasdiff:data/cases::stability/webhook-stability-decreased",
      "oasdiff:api-invalid-stability-level",
      "oasdiff:endpoint-added",
      "oasdiff:webhook-added",
      "oasdiff:api-stability-decreased",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        webhooks: {
          amber: { post: { "x-birch-cedar": "delta" } },
          fable: { post: {} },
          maple: {
            post: {
              "x-nectar-onyx": "pepper",
              parameters: [{ name: "trace", in: "query", required: false, schema: {} }],
              requestBody: { content: { "application/json": { schema: { properties: { id: { type: "integer" } } } } } },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        webhooks: {
          amber: { post: { "x-birch-cedar": "ember" } },
          fable: {
            post: {},
            put: {
              operationId: "garnet",
              "x-harbor-indigo": "jasper",
              responses: { "200": { description: "Text 2" } },
            },
          },
          kestrel: {
            post: {
              operationId: "lagoon",
              "x-harbor-indigo": "jasper",
              responses: { "200": { description: "Text 2" } },
            },
          },
          maple: {
            post: {
              "x-nectar-onyx": "pepper",
              parameters: [{ name: "trace", in: "query", required: true, schema: {} }],
              requestBody: { content: { "application/json": { schema: { properties: { id: { type: "string" } } } } } },
            },
          },
        },
      },
    ],
    expect: [
      ["webhooks/amber/post/x-birch-cedar", "replace", "A", 1],
      ["webhooks/fable/put", "add", "N", 1],
      ["webhooks/maple/post/parameters/0/required", "add", "N", 1],
      ["webhooks/maple/post/requestBody/content/application~1json/schema/properties/id/type", "replace", "B", 1],
      ["webhooks/kestrel", "add", "N", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-063",
    title: "webhook `amber`",
    covers: [
      "cmx:oasdiff:data/cases::stability/webhook-removed-below-threshold",
      "cmx:oasdiff:data/cases::stability/webhook-removed-stable",
      "oasdiff:webhook-removed",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        webhooks: {
          amber: {
            post: {
              "x-birch-cedar": "delta",
              parameters: [{ name: "trace", in: "query", required: false, schema: { type: "string" } }],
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
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" } },
    ],
    expect: [["webhooks/amber", "remove", "B", 1]],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-064",
    title: "required status from query parameter `id` (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::sunset/no-change-to-sunset-deprecated-parameter",
      "oasdiff:request-parameter-became-optional",
    ],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { parameters: [{ $ref: "#/components/parameters/id" }], responses: {} } } },
        components: {
          parameters: { id: { name: "id", in: "query", required: true, schema: {}, "x-cedar": "9999-08-10" } },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { parameters: [{ $ref: "#/components/parameters/id" }], responses: {} } } },
        components: {
          parameters: { id: { name: "id", in: "query", required: false, schema: {}, "x-cedar": "9999-08-10" } },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get/parameters/0/required", "remove", "N", 1],
      ["components/parameters/id/required", "remove", "N", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-065",
    title: "extension `x-cedar` from query parameter `id` (+3 more)",
    covers: [
      "cmx:oasdiff:data/cases::sunset/non-sunset-deleted-for-deprecated-parameter",
      "cmx:oasdiff:data/cases::sunset/sunset-deleted-for-deprecated-parameter",
      "cmx:oasdiff:data/cases::sunset/sunset-modified-for-deprecated-parameter",
      "cmx:oasdiff:data/cases::sunset/sunset-modified-from-invalid-for-deprecated-parameter",
      "cmx:oasdiff:data/cases::sunset/sunset-modified-to-invalid-for-deprecated-parameter",
      "oasdiff:request-parameter-sunset-deleted",
      "oasdiff:request-parameter-sunset-date-changed-too-small",
      "oasdiff:request-parameter-sunset-parse",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { parameters: [{ $ref: "#/components/parameters/id" }], responses: {} } } },
        components: {
          parameters: {
            id: {
              name: "id",
              in: "query",
              schema: {},
              "x-cedar": "2023-08-02",
              "x-delta": "9999-08-10",
              "x-ember": "fable-date",
              "x-garnet": "9999-08-10",
            },
          },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { parameters: [{ $ref: "#/components/parameters/id" }], responses: {} } } },
        components: {
          parameters: {
            id: {
              name: "id",
              in: "query",
              schema: {},
              "x-delta": "2022-08-10",
              "x-ember": "9999-08-10",
              "x-garnet": "harbor-date",
            },
          },
        },
      },
    ],
    expect: [
      ["components/parameters/id/x-cedar", "remove", "A", 1],
      ["components/parameters/id/x-delta", "replace", "A", 1],
      ["components/parameters/id/x-ember", "replace", "A", 1],
      ["components/parameters/id/x-garnet", "replace", "A", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-066",
    title: "deprecated status to `pepper` in Request Body content (application/json) (+15 more)",
    covers: [
      "cmx:oasdiff:data/cases::sunset/property-sunset-changed-deleted",
      "cmx:oasdiff:data/cases::sunset/request-property-sunset-changed-deleted-while-deprecating",
      "cmx:oasdiff:data/cases::sunset/request-property-sunset-changed-other-extension-deleted",
      "cmx:oasdiff:data/cases::sunset/request-property-sunset-changed-sunset-unchanged",
      "oasdiff:request-property-sunset-deleted",
      "oasdiff:response-property-sunset-deleted",
      "oasdiff:request-property-deprecated",
      "oasdiff:response-property-deprecated",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.1" },
        paths: {
          "/amber": {
            post: {
              "x-birch-cedar": "delta",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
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
              "x-kestrel-lagoon": "maple",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Nectar" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Onyx" } } },
                },
              },
            },
          },
          "/saffron": {
            post: {
              "x-timber-umber": "velvet",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Willow" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Yarrow" } } },
                },
              },
            },
          },
          "/cobalt": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Dahlia" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Egret" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Ember: { properties: { garnet: { description: "Text 3", "x-harbor": "2099-12-31" } } },
            Fable: { properties: { indigo: { description: "Text 4", "x-harbor": "2099-12-31" } } },
            Nectar: { properties: { pepper: { description: "Text 3", "x-quartz": "2099-12-31" } } },
            Onyx: { properties: { raven: { description: "Text 4", "x-quartz": "2099-12-31" } } },
            Willow: { properties: { zephyr: { "x-acorn": "value" } } },
            Yarrow: { properties: { basil: { "x-acorn": "value" } } },
            Dahlia: { properties: { fennel: { description: "Text 3" } } },
            Egret: { properties: { ginger: { description: "Text 4", "x-hazel": "2099-12-31" } } },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.1" },
        paths: {
          "/amber": {
            post: {
              "x-birch-cedar": "delta",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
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
              "x-kestrel-lagoon": "maple",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Nectar" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Onyx" } } },
                },
              },
            },
          },
          "/saffron": {
            post: {
              "x-timber-umber": "velvet",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Willow" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Yarrow" } } },
                },
              },
            },
          },
          "/cobalt": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Dahlia" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Egret" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Ember: { properties: { garnet: { description: "Text 5" } } },
            Fable: { properties: { indigo: { description: "Text 6" } } },
            Nectar: { properties: { pepper: { description: "Text 5", deprecated: true } } },
            Onyx: { properties: { raven: { description: "Text 6", deprecated: true } } },
            Willow: { properties: { zephyr: {} } },
            Yarrow: { properties: { basil: {} } },
            Dahlia: { properties: { fennel: { description: "Text 5" } } },
            Egret: { properties: { ginger: { description: "Text 6", "x-hazel": "2099-12-31" } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1jasper/post/requestBody/content/application~1json/schema/properties/pepper/deprecated", "add", "D", 1],
      ["paths/~1jasper/post/responses/200/content/application~1json/schema/properties/raven/deprecated", "add", "D", 1],
      ["components/schemas/Ember/properties/garnet/x-harbor", "remove", "A", 1],
      ["components/schemas/Ember/properties/garnet/description", "replace", "A", 1],
      ["components/schemas/Fable/properties/indigo/x-harbor", "remove", "A", 1],
      ["components/schemas/Fable/properties/indigo/description", "replace", "A", 1],
      ["components/schemas/Nectar/properties/pepper/x-quartz", "remove", "A", 1],
      ["components/schemas/Nectar/properties/pepper/description", "replace", "A", 1],
      ["components/schemas/Nectar/properties/pepper/deprecated", "add", "D", 1],
      ["components/schemas/Onyx/properties/raven/x-quartz", "remove", "A", 1],
      ["components/schemas/Onyx/properties/raven/description", "replace", "A", 1],
      ["components/schemas/Onyx/properties/raven/deprecated", "add", "D", 1],
      ["components/schemas/Willow/properties/zephyr/x-acorn", "remove", "A", 1],
      ["components/schemas/Yarrow/properties/basil/x-acorn", "remove", "A", 1],
      ["components/schemas/Dahlia/properties/fennel/description", "replace", "A", 1],
      ["components/schemas/Egret/properties/ginger/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-067",
    title: "document metadata (info.title) from `Text 1` to `Text 5` (+4 more)",
    covers: [
      "cmx:oasdiff:data/cases::sunset/property-sunset-changed-to-invalid",
      "oasdiff:request-property-deprecated-sunset-invalid",
      "oasdiff:response-property-deprecated-sunset-invalid",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.1" },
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
        },
        components: {
          schemas: {
            Birch: { properties: { delta: { description: "Text 3", "x-ember": "2099-12-31" } } },
            Cedar: { properties: { fable: { description: "Text 4", "x-ember": "2099-12-31" } } },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 5", version: "1.0.1" },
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
        },
        components: {
          schemas: {
            Birch: { properties: { delta: { description: "Text 6", "x-ember": "garnet-date-format" } } },
            Cedar: { properties: { fable: { description: "Text 7", "x-ember": "garnet-date-format" } } },
          },
        },
      },
    ],
    expect: [
      ["info/title", "replace", "A", 1],
      ["components/schemas/Birch/properties/delta/description", "replace", "A", 1],
      ["components/schemas/Birch/properties/delta/x-ember", "replace", "A", 1],
      ["components/schemas/Cedar/properties/fable/description", "replace", "A", 1],
      ["components/schemas/Cedar/properties/fable/x-ember", "replace", "A", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-068",
    title: "extension `x-birch-cedar` of operation `POST /amber` (+4 more)",
    covers: [
      "cmx:oasdiff:data/cases::sunset/property-sunset-changed-with-invalid-stability",
      "oasdiff:api-invalid-stability-level",
      "oasdiff:request-property-sunset-deleted",
      "oasdiff:response-property-sunset-deleted",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.1" },
        paths: {
          "/amber": {
            post: {
              "x-birch-cedar": "delta",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Ember: { properties: { garnet: { description: "Text 3", "x-harbor": "2099-12-31" } } },
            Fable: { properties: { indigo: { description: "Text 4", "x-harbor": "2099-12-31" } } },
          },
        },
      },
      {
        components: {
          schemas: {
            Ember: { properties: { garnet: { description: "Text 5" } } },
            Fable: { properties: { indigo: { description: "Text 6" } } },
          },
        },
        info: { title: "Text 1", version: "1.0.1" },
        openapi: "3.0.0",
        paths: {
          "/amber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                  description: "Text 2",
                },
              },
              "x-birch-cedar": [
                34, 105, 110, 118, 97, 108, 105, 100, 45, 115, 116, 97, 98, 105, 108, 105, 116, 121, 34,
              ],
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/x-birch-cedar", "replace", "A", 1],
      ["components/schemas/Ember/properties/garnet/x-harbor", "remove", "A", 1],
      ["components/schemas/Ember/properties/garnet/description", "replace", "A", 1],
      ["components/schemas/Fable/properties/indigo/x-harbor", "remove", "A", 1],
      ["components/schemas/Fable/properties/indigo/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-069",
    title: "`/amber/birch/{id}` to `/amber/birch/{Delta}` of paths (+3 more)",
    covers: [
      "cmx:oasdiff:data/cases::sunset/sunset-deleted-for-deprecated-and-renamed-parameter",
      "oasdiff:request-parameter-sunset-deleted",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/birch/{id}": {
            get: {
              parameters: [{ $ref: "#/components/parameters/id" }],
              responses: { "200": { description: "Text 2" } },
            },
          },
        },
        components: {
          parameters: { id: { name: "id", in: "path", required: true, schema: {}, "x-cedar": "2023-08-02" } },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/birch/{Delta}": {
            get: {
              parameters: [{ $ref: "#/components/parameters/id" }],
              responses: { "200": { description: "Text 2" } },
            },
          },
        },
        components: { parameters: { id: { name: "Delta", in: "path", required: true, schema: {} } } },
      },
    ],
    expect: [
      ["paths", "rename", "N", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["paths/~1amber~1birch~1{Delta}/get/parameters/0/name", "replace", "N", 1],
      ["components/parameters/id/x-cedar", "remove", "A", 1],
      ["components/parameters/id/name", "replace", "N", 1],
    ],
  },
  {
    id: "AD-DEPRECATION-LIFECYCLE-070",
    title: "deprecated status to operation `GET /amber` (+5 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Add deprecated value",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Update deprecated value",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Mark parameter as deprecated",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Remove deprecated value",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": { get: { responses: {} } },
          "/birch": { get: { deprecated: true, responses: {} } },
          "/cedar": {
            get: {
              parameters: [
                { name: "delta", in: "query", schema: {} },
                { name: "ember", in: "query", deprecated: false, schema: {} },
              ],
              responses: {},
            },
          },
          "/fable": {
            get: {
              parameters: [
                { name: "garnet", in: "query", deprecated: true, schema: {} },
                { name: "harbor", in: "query", deprecated: true, schema: {} },
              ],
              responses: {},
            },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": { get: { deprecated: true, responses: {} } },
          "/birch": { get: { deprecated: false, responses: {} } },
          "/cedar": {
            get: {
              parameters: [
                { name: "delta", in: "query", deprecated: true, schema: {} },
                { name: "ember", in: "query", deprecated: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/fable": {
            get: {
              parameters: [
                { name: "garnet", in: "query", schema: {} },
                { name: "harbor", in: "query", deprecated: false, schema: {} },
              ],
              responses: {},
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/deprecated", "add", "D", 1],
      ["paths/~1birch/get/deprecated", "remove", "D", 1],
      ["paths/~1cedar/get/parameters/0/deprecated", "add", "D", 1],
      ["paths/~1cedar/get/parameters/1/deprecated", "add", "D", 1],
      ["paths/~1fable/get/parameters/0/deprecated", "remove", "D", 1],
      ["paths/~1fable/get/parameters/1/deprecated", "remove", "D", 1],
    ],
  },
]
