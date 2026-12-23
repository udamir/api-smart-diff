// Adopted cases, graphql-args: 63 asd-authored cases covering 66 original tests of other diff tools
// (ambro17-gsd 11, compat-suites 19, graphql-inspector 24, graphql-js 12); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-GRAPHQL-ARGS-001",
    title: "argument `delta` to field `Amber.birch`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_argument.py::test_argument_add_non_nullable_field"],
    sdl: [
      `type Amber {
  birch(cedar: Int): Int
}`,
      `type Amber {
  birch(cedar: Int, delta: Int!): Int
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/args/delta", "add", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-002",
    title: "argument `delta` to field `Amber.birch`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_argument.py::test_argument_added_removed"],
    sdl: [
      `type Amber {
  birch(cedar: Int): Int
}`,
      `type Amber {
  birch(cedar: Int, delta: Int): Int
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/args/delta", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-003",
    title: "argument `delta` from field `Amber.birch`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_argument.py::test_argument_added_removed#2"],
    sdl: [
      `type Amber {
  birch(cedar: Int, delta: Int): Int
}`,
      `type Amber {
  birch(cedar: Int): Int
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/args/delta", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-004",
    title: "default value of argument `cedar` of field `Amber.birch` from `0` to `1`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_argument.py::test_argument_default_value_changed"],
    sdl: [
      `type Amber {
  birch(cedar: Int = 0): Int
}`,
      `type Amber {
  birch(cedar: Int = 1): Int
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/args/cedar/default", "replace", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-005",
    title: "description of argument `cedar` of field `Amber.birch` from `Text 1` to `Text 2`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_argument.py::test_argument_description_of_inner_type_changed"],
    sdl: [
      `type Amber {
  birch(
    "Text 1"
    cedar: Int
    delta: String!
  ): String
}`,
      `type Amber {
  birch(
    "Text 2"
    cedar: Int
    delta: String!
  ): String
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/args/cedar/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-006",
    title: "type of argument `cedar` of field `Amber.birch` from `Int` to `Float`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_argument.py::test_argument_type_changed"],
    sdl: [
      `type Amber {
  birch(cedar: Int): Int
}`,
      `type Amber {
  birch(cedar: Float): Int
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/args/cedar/type", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-007",
    title: "argument `cedar` to field `Amber.birch`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_field.py::test_added_removed_arguments"],
    sdl: [
      `type Amber {
  birch: Float!
}`,
      `type Amber {
  birch(cedar: ID): Float!
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/args/cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-008",
    title: "argument `cedar` from field `Amber.birch`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_field.py::test_added_removed_arguments#2"],
    sdl: [
      `type Amber {
  birch(cedar: ID): Float!
}`,
      `type Amber {
  birch: Float!
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/args/cedar", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-009",
    title: "argument `delta` to field `Amber.birch`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_field.py::test_added_removed_arguments#3"],
    sdl: [
      `type Amber {
  birch(cedar: ID): Float!
}`,
      `type Amber {
  birch(cedar: ID, delta: Int): Float!
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/args/delta", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-010",
    title: "argument `cedar` to field `Mutation.amber`",
    covers: [
      "cmx:ambro17-gsd:tests/test_validation_rules.py::test_can_allow_rule_infractions",
      "cmx:ambro17-gsd:tests/test_validation_rules.py::test_cant_add_arguments_to_mutation_if_exceeds_10_args",
    ],
    sdl: [
      `schema {
  mutation: Mutation
}

type Mutation {
  amber(birch: Int): Int
}`,
      `schema {
  mutation: Mutation
}

type Mutation {
  amber(birch: Int, cedar: Int): Int
}`,
    ],
    expect: [["mutations/amber/args/cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-011",
    title: "argument `birch` to field `Query.amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > added non-nullable with default value",
      "gi:FIELD_ARGUMENT_ADDED",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  amber(birch: Boolean! = true): String
}`,
    ],
    expect: [["queries/amber/args/birch", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-012",
    title: "argument `birch` to field `Query.amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > added non-nullable without default value",
      "gi:FIELD_ARGUMENT_ADDED",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  amber(birch: Boolean!): String
}`,
    ],
    expect: [["queries/amber/args/birch", "add", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-013",
    title: "argument `birch` to field `Query.amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > added nullable with default value",
      "gi:FIELD_ARGUMENT_ADDED",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  amber(birch: Boolean = true): String
}`,
    ],
    expect: [["queries/amber/args/birch", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-014",
    title: "argument `birch` to field `Query.amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > added nullable without default value",
      "gi:FIELD_ARGUMENT_ADDED",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  amber(birch: Boolean): String
}`,
    ],
    expect: [["queries/amber/args/birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-015",
    title: 'default value `{"birch":"Text 1"}` to argument `amber` of field `Cedar.delta`',
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > default value > added",
      "gi:FIELD_ARGUMENT_DEFAULT_CHANGED",
    ],
    sdl: [
      `input Amber {
  birch: String!
}

type Cedar {
  delta(amber: Amber): String
}`,
      `input Amber {
  birch: String!
}

type Cedar {
  delta(amber: Amber = {birch: "Text 1"}): String
}`,
    ],
    expect: [["components/objects/Cedar/methods/delta/args/amber/default", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-016",
    title: 'default value of argument `amber` of field `Cedar.delta` from `{"birch":"Text 1"}` to `{"birch":"Text 2"}`',
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > default value > changed",
      "gi:FIELD_ARGUMENT_DEFAULT_CHANGED",
    ],
    sdl: [
      `input Amber {
  birch: String!
}

type Cedar {
  delta(amber: Amber = {birch: "Text 1"}): String
}`,
      `input Amber {
  birch: String!
}

type Cedar {
  delta(amber: Amber = {birch: "Text 2"}): String
}`,
    ],
    expect: [["components/objects/Cedar/methods/delta/args/amber/default", "replace", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-017",
    title: 'default value of argument `amber` of field `Query.birch` from `{"cedar":1}` to `{"cedar":2}`',
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > default value > changed input object default is reported",
      "gi:FIELD_ARGUMENT_DEFAULT_CHANGED",
    ],
    sdl: [
      `input Amber

type Query {
  birch(amber: Amber = {cedar: 1}): String
}`,
      `input Amber

type Query {
  birch(amber: Amber = {cedar: 2}): String
}`,
    ],
    expect: [["queries/birch/args/amber/default", "replace", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-018",
    title: "default value of argument `birch` of field `Query.amber` from `10` to `11`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > default value > changed scalar default is reported",
      "gi:FIELD_ARGUMENT_DEFAULT_CHANGED",
    ],
    sdl: [
      `type Query {
  amber(birch: Int = 10): String
}`,
      `type Query {
  amber(birch: Int = 11): String
}`,
    ],
    expect: [["queries/amber/args/birch/default", "replace", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-019",
    title: "no change",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > default value > detects removal of a falsy default",
      "gi:FIELD_ARGUMENT_DEFAULT_CHANGED",
    ],
    notes: ["RC-HARNESS-gi-programmatic-default"],
    sdl: [
      `type Query {
  amber(birch: Boolean): String
}`,
      `type Query {
  amber(birch: Boolean): String
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-ARGS-020",
    title: "no change",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > default value > supports legacy defaultValue with GraphQL 17",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > default value > supports programmatic default values",
      "gi:FIELD_ARGUMENT_DEFAULT_CHANGED",
    ],
    notes: ["RC-HARNESS-gi-programmatic-default"],
    sdl: [
      `type Query {
  amber(birch: String): String
}`,
      `type Query {
  amber(birch: String): String
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-ARGS-021",
    title: "default value `Text 1` from argument `birch` of field `Query.amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > default value > treats equivalent literal and programmatic defaults as equal",
    ],
    notes: ["RC-HARNESS-gi-programmatic-default"],
    sdl: [
      `type Query {
  amber(birch: String = "Text 1"): String
}`,
      `type Query {
  amber(birch: String): String
}`,
    ],
    expect: [["queries/amber/args/birch/default", "remove", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-022",
    title: "no change",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > default value > unchanged scalar and enum defaults report no change",
    ],
    sdl: [
      `enum Amber {
  BIRCH
}

type Query {
  cedar(delta: Int = 10, amber: Amber = ASC, ember: [String!] = ["Text 1"]): String
}`,
      `enum Amber {
  BIRCH
}

type Query {
  cedar(delta: Int = 10, amber: Amber = ASC, ember: [String!] = ["Text 1"]): String
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-ARGS-023",
    title: "argument `cedar` to field `Amber.amber` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > arguments > added",
      "gi:FIELD_ARGUMENT_ADDED",
    ],
    sdl: [
      `type Amber {
  amber(birch: String): String
}`,
      `type Amber {
  amber(birch: String, cedar: String!, delta: String): String
}`,
    ],
    expect: [
      ["components/objects/Amber/methods/amber/args/cedar", "add", "B", 1],
      ["components/objects/Amber/methods/amber/args/delta", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ARGS-024",
    title: "argument `cedar` from field `Amber.amber` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > arguments > removed",
      "gi:FIELD_ARGUMENT_REMOVED",
    ],
    sdl: [
      `type Amber {
  amber(birch: String, cedar: String!, delta: String): String
}`,
      `type Amber {
  amber(birch: String): String
}`,
    ],
    expect: [
      ["components/objects/Amber/methods/amber/args/cedar", "remove", "B", 1],
      ["components/objects/Amber/methods/amber/args/delta", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ARGS-025",
    title: "type of argument `birch` of field `Amber.amber` from `String` to `Int` (+5 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > arguments > type changed",
      "gi:FIELD_ARGUMENT_DEFAULT_CHANGED",
      "gi:FIELD_ARGUMENT_TYPE_CHANGED",
    ],
    sdl: [
      `type Amber {
  amber(birch: String, cedar: String, delta: String!, ember: String = "Text 1", fable: String = "Text 2"): String
}`,
      `type Amber {
  amber(birch: Int, cedar: String!, delta: String, ember: String! = "Text 3", fable: String! = "Text 2"): String
}`,
    ],
    expect: [
      ["components/objects/Amber/methods/amber/args/birch/type", "replace", "B", 1],
      ["components/objects/Amber/methods/amber/args/cedar/nonNull", "add", "B", 1],
      ["components/objects/Amber/methods/amber/args/delta/nonNull", "remove", "N", 1],
      ["components/objects/Amber/methods/amber/args/ember/default", "replace", "R", 1],
      ["components/objects/Amber/methods/amber/args/ember/nonNull", "add", "N", 1],
      ["components/objects/Amber/methods/amber/args/fable/nonNull", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ARGS-026",
    title: "argument `delta` from field `Query.cedar` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > unchanged field detection > detects a changed %s [10]",
      "gi:FIELD_ARGUMENT_ADDED",
      "gi:FIELD_ARGUMENT_REMOVED",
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
    ember: Int = 1 @amber(birch: "Text 2")
  ): String
}`,
    ],
    expect: [
      ["queries/cedar/args/delta", "remove", "B", 1],
      ["queries/cedar/args/ember", "add", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ARGS-027",
    title: "description of argument `delta` of field `Query.cedar` from `Text 1` to `Text 3`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > unchanged field detection > detects a changed %s [5]",
      "gi:FIELD_ARGUMENT_DESCRIPTION_CHANGED",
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
    "Text 3"
    delta: Int = 1 @amber(birch: "Text 2")
  ): String
}`,
    ],
    expect: [["queries/cedar/args/delta/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-028",
    title: "type of argument `delta` of field `Query.cedar` from `Int` to `Float`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > unchanged field detection > detects a changed %s [6]",
      "gi:FIELD_ARGUMENT_TYPE_CHANGED",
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
    delta: Float = 1 @amber(birch: "Text 2")
  ): String
}`,
    ],
    expect: [["queries/cedar/args/delta/type", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-029",
    title: "default value of argument `delta` of field `Query.cedar` from `1` to `2`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > unchanged field detection > detects a changed %s [7]",
      "gi:FIELD_ARGUMENT_DEFAULT_CHANGED",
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
    delta: Int = 2 @amber(birch: "Text 2")
  ): String
}`,
    ],
    expect: [["queries/cedar/args/delta/default", "replace", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-030",
    title: "argument `ember` to field `Query.cedar`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > unchanged field detection > detects a changed %s [9]",
      "gi:FIELD_ARGUMENT_ADDED",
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
    ember: Int
  ): String
}`,
    ],
    expect: [["queries/cedar/args/ember", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-031",
    title: "argument `birch` to field `Query.amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema-coordinates.test.ts::schema coordinates in change messages > field argument added",
      "gi:FIELD_ARGUMENT_ADDED",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  amber(birch: ID!): String
}`,
    ],
    expect: [["queries/amber/args/birch", "add", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-032",
    title: "non-null status to argument `birch` of field `Query.amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema-coordinates.test.ts::schema coordinates in change messages > field argument type changed",
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Mark optional argument as mandatory",
      "gi:FIELD_ARGUMENT_TYPE_CHANGED",
    ],
    sdl: [
      `type Query {
  amber(birch: ID): String
}`,
      `type Query {
  amber(birch: ID!): String
}`,
    ],
    expect: [["queries/amber/args/birch/nonNull", "add", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-033",
    title: 'default value of argument `cedar` of field `Amber.birch` from `["Text 1"]` to `["Text 2"]`',
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema.test.ts::array as default value in argument (different)",
      "gi:FIELD_ARGUMENT_DEFAULT_CHANGED",
    ],
    sdl: [
      `interface Amber {
  birch(cedar: [String] = ["Text 1"]): String!
}`,
      `interface Amber {
  birch(cedar: [String] = ["Text 2"]): String!
}`,
    ],
    expect: [["components/interfaces/Amber/methods/birch/args/cedar/default", "replace", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-034",
    title: "type of argument `cedar` of field `Amber.birch` from `String` to `Int` (+16 more)",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect if a field argument has changed type [findBreakingChanges]",
      "gjs:ARG_CHANGED_KIND",
    ],
    sdl: [
      `type Amber {
  birch(cedar: String, delta: String, ember: [String], fable: String, garnet: String!, harbor: String!, indigo: [Int]!, jasper: Int, kestrel: [Int], lagoon: [Int!], maple: [Int], nectar: [[Int]], onyx: Int!, pepper: [[Int]!], quartz: [[Int]!]): String
}`,
      `type Amber {
  birch(cedar: Int, delta: [String], ember: String, fable: String!, garnet: Int, harbor: Int!, indigo: [Int], jasper: [Int]!, kestrel: [Int!], lagoon: [Int], maple: [[Int]], nectar: [Int], onyx: [Int]!, pepper: [[Int]], quartz: [[Int!]!]): String
}`,
    ],
    expect: [
      ["components/objects/Amber/methods/birch/args/cedar/type", "replace", "B", 1],
      ["components/objects/Amber/methods/birch/args/delta", "replace", "B", 1],
      ["components/objects/Amber/methods/birch/args/ember", "replace", "B", 1],
      ["components/objects/Amber/methods/birch/args/fable/nonNull", "add", "B", 1],
      ["components/objects/Amber/methods/birch/args/garnet/nonNull", "remove", "N", 1],
      ["components/objects/Amber/methods/birch/args/garnet/type", "replace", "B", 1],
      ["components/objects/Amber/methods/birch/args/harbor/type", "replace", "B", 1],
      ["components/objects/Amber/methods/birch/args/indigo/nonNull", "remove", "N", 1],
      ["components/objects/Amber/methods/birch/args/jasper", "replace", "B", 1],
      ["components/objects/Amber/methods/birch/args/jasper/nonNull", "add", "B", 1],
      ["components/objects/Amber/methods/birch/args/kestrel/items/nonNull", "add", "B", 1],
      ["components/objects/Amber/methods/birch/args/lagoon/items/nonNull", "remove", "N", 1],
      ["components/objects/Amber/methods/birch/args/maple/items", "replace", "B", 1],
      ["components/objects/Amber/methods/birch/args/nectar/items", "replace", "B", 1],
      ["components/objects/Amber/methods/birch/args/onyx", "replace", "B", 1],
      ["components/objects/Amber/methods/birch/args/pepper/items/nonNull", "remove", "N", 1],
      ["components/objects/Amber/methods/birch/args/quartz/items/items/nonNull", "add", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ARGS-035",
    title: "argument `cedar` from field `Amber.birch` (+2 more)",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect if a field argument was removed [findBreakingChanges]",
      "gjs:ARG_REMOVED",
    ],
    sdl: [
      `interface Amber {
  birch(cedar: Boolean, delta: String): String
}

type Ember {
  birch(fable: String): String
}`,
      `interface Amber {
  birch: String
}

type Ember {
  birch: String
}`,
    ],
    expect: [
      ["components/interfaces/Amber/methods/birch/args/cedar", "remove", "B", 1],
      ["components/interfaces/Amber/methods/birch/args/delta", "remove", "B", 1],
      ["components/objects/Ember/methods/birch/args/fable", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ARGS-036",
    title: "argument `delta` to field `Amber.birch` (+2 more)",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect if a required field argument was added [findBreakingChanges]",
      "gjs:REQUIRED_ARG_ADDED",
    ],
    sdl: [
      `type Amber {
  birch(cedar: String): String
}`,
      `type Amber {
  birch(cedar: String, delta: String!, ember: Int, fable: Int! = 0): String
}`,
    ],
    expect: [
      ["components/objects/Amber/methods/birch/args/delta", "add", "B", 1],
      ["components/objects/Amber/methods/birch/args/ember", "add", "N", 1],
      ["components/objects/Amber/methods/birch/args/fable", "add", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ARGS-037",
    title: "default value `Text 1` from argument `delta` of field `Birch.cedar` (+4 more)",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findDangerousChanges > should detect if a defaultValue changed on an argument [findDangerousChanges]#2",
      "gjs:ARG_DEFAULT_VALUE_CHANGE",
    ],
    sdl: [
      `input Amber

type Birch {
  cedar(delta: String = "Text 1", ember: String = "Text 2", fable: [Int!] = [], garnet: [[String]] = [["Text 3", "Text 4"], ["Text 5"]], harbor: Amber = {indigo: [{jasper: [1, 2, 3]}]}): String
}`,
      `input Amber

type Birch {
  cedar(delta: String, ember: String = "Text 6", fable: [Int!] = [7], garnet: [[String]] = [["Text 4", "Text 3"], ["Text 7"]], harbor: Amber = {indigo: [{jasper: [3, 2, 1]}]}): String
}`,
    ],
    expect: [
      ["components/objects/Birch/methods/cedar/args/delta/default", "remove", "R", 1],
      ["components/objects/Birch/methods/cedar/args/ember/default", "replace", "R", 1],
      ["components/objects/Birch/methods/cedar/args/fable/default", "replace", "R", 1],
      ["components/objects/Birch/methods/cedar/args/garnet/default", "replace", "R", 1],
      ["components/objects/Birch/methods/cedar/args/harbor/default", "replace", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ARGS-038",
    title: "argument `delta` to field `Amber.birch`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findDangerousChanges > should detect if an optional field argument was added [findDangerousChanges]",
      "gjs:OPTIONAL_ARG_ADDED",
    ],
    sdl: [
      `type Amber {
  birch(cedar: String): String
}`,
      `type Amber {
  birch(cedar: String, delta: String): String
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/args/delta", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-039",
    title: "non-null status from argument `amber` of directive `@Amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect if a changes argument safely [findSchemaChanges]",
      "gjs:ARG_CHANGED_KIND_SAFE",
    ],
    sdl: [
      `directive @Amber(amber: String!) on FIELD_DEFINITION

type Query {
  amber: String
}`,
      `directive @Amber(amber: String) on FIELD_DEFINITION

type Query {
  amber: String
}`,
    ],
    expect: [["components/directives/Amber/args/amber/nonNull", "remove", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-040",
    title: "default value `Text 1` to argument `amber` of directive `@Amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect if a default value is added to an argument [findSchemaChanges]",
      "gjs:ARG_DEFAULT_VALUE_ADDED",
    ],
    sdl: [
      `directive @Amber(amber: String) on FIELD_DEFINITION

type Query {
  amber: String
}`,
      `directive @Amber(amber: String = "Text 1") on FIELD_DEFINITION

type Query {
  amber: String
}`,
    ],
    expect: [["components/directives/Amber/args/amber/default", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-041",
    title: "default value of argument `amber` of directive `@Amber` from `Text 1` to `Text 2`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect if a default value is changed in an argument [findSchemaChanges]",
      "gjs:ARG_DEFAULT_VALUE_CHANGE",
    ],
    sdl: [
      `directive @Amber(amber: String = "Text 1") on FIELD_DEFINITION

type Query {
  amber: String
}`,
      `directive @Amber(amber: String = "Text 2") on FIELD_DEFINITION

type Query {
  amber: String
}`,
    ],
    expect: [["components/directives/Amber/args/amber/default", "replace", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-042",
    title: "default value `Text 1` from argument `amber` of directive `@Amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect if a default value is removed from an argument [findSchemaChanges]",
      "gjs:ARG_DEFAULT_VALUE_CHANGE",
    ],
    sdl: [
      `directive @Amber(amber: String = "Text 1") on FIELD_DEFINITION

type Query {
  amber: String
}`,
      `directive @Amber(amber: String) on FIELD_DEFINITION

type Query {
  amber: String
}`,
    ],
    expect: [["components/directives/Amber/args/amber/default", "remove", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-043",
    title: "default value `Text 1` to argument `birch` of field `Query.amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect if a default value was added [findSchemaChanges]",
      "gjs:ARG_DEFAULT_VALUE_ADDED",
    ],
    sdl: [
      `type Query {
  amber(birch: String): String
}`,
      `type Query {
  amber(birch: String = "Text 1"): String
}`,
    ],
    expect: [["queries/amber/args/birch/default", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-044",
    title: "non-null status to argument `amber` of directive `@Amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect if a directive argument does a breaking change [findSchemaChanges]",
      "gjs:ARG_CHANGED_KIND",
    ],
    sdl: [
      `directive @Amber(amber: String) on FIELD_DEFINITION

type Query {
  amber: String
}`,
      `directive @Amber(amber: String!) on FIELD_DEFINITION

type Query {
  amber: String
}`,
    ],
    expect: [["components/directives/Amber/args/amber/nonNull", "add", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-045",
    title: "non-null status from argument `birch` of field `Query.amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect if an arg value changes safely [findSchemaChanges]",
      "gjs:ARG_CHANGED_KIND_SAFE",
    ],
    sdl: [
      `type Query {
  amber(birch: String!): String
}`,
      `type Query {
  amber(birch: String): String
}`,
    ],
    expect: [["queries/amber/args/birch/nonNull", "remove", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-046",
    title: "argument `ember` to field `Mutation.amber` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/input-type-argument-of-root-type.test.ts::GraphQL Input Type Argument of Root Type Add input type argument",
    ],
    sdl: [
      `type Mutation {
  amber: String
}`,
      `input Birch {
  cedar: String
  delta: String
}

type Mutation {
  amber(ember: Birch): String
}`,
    ],
    expect: [
      ["mutations/amber/args/ember", "add", "N", 1],
      ["components/inputObjects/Birch", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ARGS-047",
    title: "non-null status from input field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/input-type-argument-of-root-type.test.ts::GraphQL Input Type Argument of Root Type Mark mandatory field of input type argument as optional",
    ],
    sdl: [
      `input Amber {
  birch: String!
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
    expect: [["components/inputObjects/Amber/properties/birch/nonNull", "remove", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-048",
    title: "argument `ember` from field `Mutation.delta` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/input-type-argument-of-root-type.test.ts::GraphQL Input Type Argument of Root Type Remove input type argument",
    ],
    sdl: [
      `input Amber {
  birch: String
  cedar: String
}

type Mutation {
  delta(ember: Amber): String
}`,
      `type Mutation {
  delta: String
}`,
    ],
    expect: [
      ["mutations/delta/args/ember", "remove", "B", 1],
      ["components/inputObjects/Amber", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-ARGS-049",
    title: "default value `Text 1` to argument `birch` of field `Query.amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Add default value of argument",
    ],
    notes: ["RC-fork-graphql-asd-right"],
    sdl: [
      `type Query {
  amber(birch: ID): String
}`,
      `type Query {
  amber(birch: ID = "Text 1"): String
}`,
    ],
    expect: [["queries/amber/args/birch/default", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-050",
    title: "default value `Text 1` to argument `birch` of field `Query.amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Add default value of required argument",
    ],
    sdl: [
      `type Query {
  amber(birch: ID!): String
}`,
      `type Query {
  amber(birch: ID! = "Text 1"): String
}`,
    ],
    expect: [["queries/amber/args/birch/default", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-051",
    title: "description `Text 1` to argument `birch` of field `Query.amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Add description for argument",
    ],
    sdl: [
      `type Query {
  amber(birch: ID): String
}`,
      `type Query {
  amber(
    "Text 1"
    birch: ID
  ): String
}`,
    ],
    expect: [["queries/amber/args/birch/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-052",
    title: "argument `birch` to field `Query.amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Add optional argument",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  amber(birch: ID): String
}`,
    ],
    expect: [["queries/amber/args/birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-053",
    title: "argument `cedar` to field `Query.amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Add second argument",
    ],
    sdl: [
      `type Query {
  amber(birch: ID): String
}`,
      `type Query {
  amber(birch: ID, cedar: Boolean): String
}`,
    ],
    expect: [["queries/amber/args/cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-054",
    title: "default value of argument `birch` of field `Query.amber` from `Text 1` to `Text 2`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Change default value of argument",
    ],
    notes: ["RC-fork-graphql-asd-right"],
    sdl: [
      `type Query {
  amber(birch: ID = "Text 1"): String
}`,
      `type Query {
  amber(birch: ID = "Text 2"): String
}`,
    ],
    expect: [["queries/amber/args/birch/default", "replace", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-055",
    title: "default value of argument `birch` of field `Query.amber` from `Text 1` to `Text 2`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Change default value of required argument",
    ],
    sdl: [
      `type Query {
  amber(birch: ID! = "Text 1"): String
}`,
      `type Query {
  amber(birch: ID! = "Text 2"): String
}`,
    ],
    expect: [["queries/amber/args/birch/default", "replace", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-056",
    title: "type of argument `birch` of field `Query.amber` from `ID` to `Int`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Change type of argument",
    ],
    sdl: [
      `type Query {
  amber(birch: ID): String
}`,
      `type Query {
  amber(birch: Int): String
}`,
    ],
    expect: [["queries/amber/args/birch/type", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-057",
    title: "description `Text 1` from argument `birch` of field `Query.amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Delete description of argument",
    ],
    sdl: [
      `type Query {
  amber(
    "Text 1"
    birch: ID
  ): String
}`,
      `type Query {
  amber(birch: ID): String
}`,
    ],
    expect: [["queries/amber/args/birch/description", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-058",
    title: "non-null status from argument `birch` of field `Query.amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Mark mandatory argument as optional",
    ],
    sdl: [
      `type Query {
  amber(birch: ID!): String
}`,
      `type Query {
  amber(birch: ID): String
}`,
    ],
    expect: [["queries/amber/args/birch/nonNull", "remove", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-059",
    title: "argument `birch` from field `Query.amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Remove argument",
    ],
    sdl: [
      `type Query {
  amber(birch: ID): String
}`,
      `type Query {
  amber: String
}`,
    ],
    expect: [["queries/amber/args/birch", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-060",
    title: "default value `Text 1` from argument `birch` of field `Query.amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Remove default value of argument",
    ],
    notes: ["RC-fork-graphql-asd-right"],
    sdl: [
      `type Query {
  amber(birch: ID = "Text 1"): String
}`,
      `type Query {
  amber(birch: ID): String
}`,
    ],
    expect: [["queries/amber/args/birch/default", "remove", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-061",
    title: "default value `Text 1` from argument `birch` of field `Query.amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Remove default value of required argument",
    ],
    notes: ["RC-fork-graphql-asd-right"],
    sdl: [
      `type Query {
  amber(birch: ID! = "Text 1"): String
}`,
      `type Query {
  amber(birch: ID!): String
}`,
    ],
    expect: [["queries/amber/args/birch/default", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-062",
    title: "argument `cedar` from field `Query.amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Remove one argument",
    ],
    sdl: [
      `type Query {
  amber(birch: ID, cedar: Boolean): String
}`,
      `type Query {
  amber(birch: ID): String
}`,
    ],
    expect: [["queries/amber/args/cedar", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-ARGS-063",
    title: "description of argument `birch` of field `Query.amber` from `Text 1` to `Text 2`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-type-argument-of-root-type.test.ts::GraphQL Scalar Type Argument of Root Type Update description of argument",
    ],
    sdl: [
      `type Query {
  amber(
    "Text 1"
    birch: ID
  ): String
}`,
      `type Query {
  amber(
    "Text 2"
    birch: ID
  ): String
}`,
    ],
    expect: [["queries/amber/args/birch/description", "replace", "A", 1]],
  },
]
