// Adopted cases, graphql-fields: 61 asd-authored cases covering 80 original tests of other diff tools
// (ambro17-gsd 38, compat-suites 3, graphql-inspector 33, graphql-js 3, graphql-schema-diff 3); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-GRAPHQL-FIELDS-001",
    title: "description of field `Query.amber` from `Text 1` to `Text 2`",
    covers: [
      "cmx:ambro17-gsd:tests/diff/test_field.py::test_description_changed",
      "cmx:compat-suites:test/compatibility-suites/graphql/general-root-type.test.ts::GraphQL Root Type General Change description for root type",
    ],
    sdl: [
      `type Query {
  "Text 1"
  amber: String
}`,
      `type Query {
  "Text 2"
  amber: String
}`,
    ],
    expect: [["queries/amber/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-002",
    title: "non-null status from field `Query.amber` (+2 more)",
    covers: ["cmx:ambro17-gsd:tests/diff/test_field.py::test_field_list_of_inner_type_changed"],
    sdl: [
      `type Query {
  amber: [Float!]!
}`,
      `type Query {
  amber: [String]
}`,
    ],
    expect: [
      ["queries/amber/nonNull", "remove", "B", 1],
      ["queries/amber/items/nonNull", "remove", "B", 1],
      ["queries/amber/items/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-003",
    title: "non-null status from field `Query.amber` (+1 more)",
    covers: [
      "cmx:ambro17-gsd:tests/diff/test_field.py::test_field_listof_nullability_of_inner_and_outer_types_changed",
    ],
    sdl: [
      `type Query {
  amber: [Float!]!
}`,
      `type Query {
  amber: [Float]
}`,
    ],
    expect: [
      ["queries/amber/nonNull", "remove", "B", 1],
      ["queries/amber/items/nonNull", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-004",
    title: "non-null status from list items of field `Query.amber`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_field.py::test_field_listof_nullability_of_inner_type_changed"],
    sdl: [
      `type Query {
  amber: [Int!]!
}`,
      `type Query {
  amber: [Int]!
}`,
    ],
    expect: [["queries/amber/items/nonNull", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-005",
    title: "non-null status from field `Query.amber`",
    covers: [
      "cmx:ambro17-gsd:tests/diff/test_field.py::test_field_nullability_changed",
      "cmx:ambro17-gsd:tests/diff/test_field.py::test_field_type_change_is_safe",
    ],
    sdl: [
      `type Query {
  amber: Int!
}`,
      `type Query {
  amber: Int
}`,
    ],
    expect: [["queries/amber/nonNull", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-006",
    title: "non-null status to field `Query.amber`",
    covers: [
      "cmx:ambro17-gsd:tests/diff/test_field.py::test_field_nullability_changed#2",
      "cmx:ambro17-gsd:tests/diff/test_field.py::test_field_type_change_is_safe#2",
    ],
    sdl: [
      `type Query {
  amber: Int
}`,
      `type Query {
  amber: Int!
}`,
    ],
    expect: [["queries/amber/nonNull", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-007",
    title: "type of field `Query.amber` from `String` to `[String]`",
    covers: [
      "cmx:ambro17-gsd:tests/diff/test_field.py::test_field_type_change_from_scalar_to_list_of_the_same_type",
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-output-type-of-root-type.test.ts::GraphQL Scalar output type of root type Add list type for output type",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  amber: [String]
}`,
    ],
    expect: [["queries/amber", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-008",
    title: "non-null status from field `Query.amber`",
    covers: [
      "cmx:ambro17-gsd:tests/diff/test_field.py::test_field_type_change_nullability_change_on_lists_of_same_type",
    ],
    sdl: [
      `type Query {
  amber: [Boolean]!
}`,
      `type Query {
  amber: [Boolean]
}`,
    ],
    expect: [["queries/amber/nonNull", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-009",
    title: "non-null status from field `Query.amber` (+1 more)",
    covers: ["cmx:ambro17-gsd:tests/diff/test_field.py::test_field_type_changed"],
    sdl: [
      `type Query {
  amber: String!
}`,
      `type Query {
  amber: Int
}`,
    ],
    expect: [
      ["queries/amber/nonNull", "remove", "B", 1],
      ["queries/amber/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-010",
    title: "no change",
    covers: ["cmx:ambro17-gsd:tests/diff/test_field.py::test_no_field_diff"],
    sdl: [
      `type Query {
  amber: Int!
}`,
      `type Query {
  amber: Int!
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-FIELDS-011",
    title: "field `cedar` to interface `Amber`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_interface.py::test_interface_field_added_and_removed"],
    sdl: [
      `interface Amber {
  birch: String
}`,
      `interface Amber {
  birch: String
  cedar: Float
}`,
    ],
    expect: [["components/interfaces/Amber/methods/cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-012",
    title: "field `cedar` from interface `Amber`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_interface.py::test_interface_field_added_and_removed#2"],
    notes: ["RC-TOOL-ambro17-interface-field-removed"],
    sdl: [
      `interface Amber {
  birch: String
  cedar: Float
}`,
      `interface Amber {
  birch: String
}`,
    ],
    expect: [["components/interfaces/Amber/methods/cedar", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-013",
    title: "description of field `Amber.birch` from `Text 1` to `Text 2`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_interface.py::test_interface_field_description_changed"],
    sdl: [
      `interface Amber {
  "Text 1"
  birch: Int
}`,
      `interface Amber {
  "Text 2"
  birch: Int
}`,
    ],
    expect: [["components/interfaces/Amber/methods/birch/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-014",
    title: "type of field `Amber.birch` from `Int` to `Float` (+1 more)",
    covers: ["cmx:ambro17-gsd:tests/diff/test_interface.py::test_interface_field_type_changed"],
    sdl: [
      `interface Amber {
  birch: Int
}`,
      `interface Amber {
  birch: Float!
}`,
    ],
    expect: [
      ["components/interfaces/Amber/methods/birch/type", "replace", "B", 1],
      ["components/interfaces/Amber/methods/birch/nonNull", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-015",
    title: "field `cedar` to object type `Amber`",
    covers: [
      "cmx:ambro17-gsd:tests/diff/test_object_type.py::test_object_type_added_field",
      "cmx:ambro17-gsd:tests/test_validation_rules.py::test_field_added_without_desc",
    ],
    sdl: [
      `type Amber {
  birch: Int
}`,
      `type Amber {
  birch: Int
  cedar: String!
}`,
    ],
    expect: [["components/objects/Amber/methods/cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-016",
    title: "field `cedar` from object type `Amber`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_object_type.py::test_object_type_added_field#2"],
    sdl: [
      `type Amber {
  birch: Int
  cedar: String!
}`,
      `type Amber {
  birch: Int
}`,
    ],
    expect: [["components/objects/Amber/methods/cedar", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-017",
    title: "type of field `Query.amber` from `String` to `Int`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_schema.py::test_schema_query_fields_type_has_changes"],
    sdl: [
      `schema {
  query: Query
}

type Query {
  amber: String!
}`,
      `schema {
  query: Query
}

type Query {
  amber: Int!
}`,
    ],
    expect: [["queries/amber/type", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-018",
    title: "field `amber` from type `Query` (+2 more)",
    covers: ["cmx:ambro17-gsd:tests/test_changes_as_json.py::test_json_dump_changes"],
    sdl: [
      `schema {
  query: Query
}

type Query {
  amber: Int!
}

type Birch {
  cedar(delta: Int = 0): Int!
}`,
      `schema {
  query: Query
}

type Query {
  ember: Int
}

type Birch {
  cedar(delta: Int = 1): Int!
}`,
    ],
    expect: [
      ["queries/amber", "remove", "B", 1],
      ["queries/ember", "add", "N", 1],
      ["components/objects/Birch/methods/cedar/args/delta/default", "replace", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-019",
    title: "field `amber` from type `Query`",
    covers: [
      "cmx:ambro17-gsd:tests/test_cli.py::test_cli_exits_normally_by_default_when_strict_or_tolerant_mode_is_specified",
      "cmx:ambro17-gsd:tests/test_cli.py::test_cli_with_allow_list_does_not_show_allowed_changes",
      "cmx:ambro17-gsd:tests/test_cli.py::test_schema_strict_mode_with_breaking_changes_gives_error_exit_code",
      "cmx:ambro17-gsd:tests/test_cli.py::test_tolerant_mode_doesnt_allow_breaking_changes",
      "cmx:ambro17-gsd:tests/test_cli.py::test_tolerant_mode_doesnt_allow_breaking_changes#2",
      "cmx:ambro17-gsd:tests/test_formatting.py::test_print_diff_shows_difference",
      "cmx:ambro17-gsd:tests/test_formatting.py::test_print_json_shows_difference",
    ],
    sdl: [
      `schema {
  query: Query
}

type Query {
  amber: Int!
}

type Birch {
  cedar(delta: Int = 0): Int!
}`,
      `schema {
  query: Query
}

type Query

type Birch {
  cedar(delta: Int = 0): Int!
}`,
    ],
    expect: [["queries/amber", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-020",
    title: "no change",
    covers: ["cmx:ambro17-gsd:tests/test_cli.py::test_cli_function", "cmx:ambro17-gsd:tests/test_cli.py::test_no_diff"],
    sdl: [
      `schema {
  query: Query
}

type Query

type Amber {
  birch(cedar: Int = 0): Int!
}`,
      `schema {
  query: Query
}

type Query

type Amber {
  birch(cedar: Int = 0): Int!
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-FIELDS-021",
    title: "field `delta` to type `Query` (+1 more)",
    covers: [
      "cmx:ambro17-gsd:tests/test_cli.py::test_schema_default_mode",
      "cmx:ambro17-gsd:tests/test_cli.py::test_schema_default_mode_json_output",
      "cmx:ambro17-gsd:tests/test_cli.py::test_schema_strict_mode",
      "cmx:ambro17-gsd:tests/test_cli.py::test_schema_tolerant_mode",
      "cmx:ambro17-gsd:tests/test_schema_loading.py::test_diff_from_file",
    ],
    sdl: [
      `schema {
  query: Query
}

type Query

type Amber {
  birch(cedar: Int = 0): Int!
}`,
      `schema {
  query: Query
}

type Query {
  delta: Float
}

type Amber {
  birch(cedar: Int = 100): Int!
}`,
    ],
    expect: [
      ["queries/delta", "add", "N", 1],
      ["components/objects/Amber/methods/birch/args/cedar/default", "replace", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-022",
    title: "field `birch` to type `Mutation`",
    covers: ["cmx:ambro17-gsd:tests/test_validation_rules.py::test_cant_create_mutation_with_more_than_10_arguments"],
    sdl: [
      `schema {
  mutation: Mutation
}

type Mutation {
  amber: Int
}`,
      `schema {
  mutation: Mutation
}

type Mutation {
  amber: Int
  birch(cedar: Int, delta: Int, ember: Int, fable: Int, garnet: Int, harbor: Int, indigo: Int, jasper: Int, kestrel: Int, lagoon: Int, maple: Int): Int
}`,
    ],
    expect: [["mutations/birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-023",
    title: "field `cedar` to object type `Amber`",
    covers: ["cmx:ambro17-gsd:tests/test_validation_rules.py::test_field_added_without_desc#2"],
    sdl: [
      `type Amber {
  birch: Int
}`,
      `type Amber {
  birch: Int
  "Text 1"
  cedar: String!
}`,
    ],
    expect: [["components/objects/Amber/methods/cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-024",
    title: "field `cedar` to object type `Birch`",
    covers: ["cmx:ambro17-gsd:tests/test_validation_rules.py::test_schema_added_field_no_desc"],
    sdl: [
      `schema {
  query: Query
}

type Query {
  amber: String!
}

type Birch`,
      `schema {
  query: Query
}

type Query {
  amber: String!
}

type Birch {
  cedar: Int
}`,
    ],
    expect: [["components/objects/Birch/methods/cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-025",
    title: "field `birch` to type `Query`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/argument.test.ts::argument > added to a new field",
      "gi:FIELD_ADDED",
      "gi:FIELD_ARGUMENT_ADDED",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  amber: String
  birch(cedar: Boolean!): String
}`,
    ],
    expect: [["queries/birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-026",
    title: "field `birch` to type `Query`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > introspected schema vs SDL schema > directive usages are reported and onWarning is not called when both schemas are built from SDL",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_ADDED",
      "gi:FIELD_ADDED",
      "gi:FIELD_DEPRECATION_ADDED",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  amber: String
  birch: String @deprecated(reason: "Text 1")
}`,
    ],
    expect: [["queries/birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-027",
    title: "field `cedar` to interface `Amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/interface.test.ts::interface > fields > added",
      "gi:FIELD_ADDED",
    ],
    sdl: [
      `interface Amber {
  birch: String!
}`,
      `interface Amber {
  birch: String!
  cedar: String!
}`,
    ],
    expect: [["components/interfaces/Amber/methods/cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-028",
    title: "description of field `Amber.birch` from `Text 1` to `Text 3` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/interface.test.ts::interface > fields > description changed / added / removed",
      "gi:FIELD_DESCRIPTION_ADDED",
      "gi:FIELD_DESCRIPTION_CHANGED",
      "gi:FIELD_DESCRIPTION_REMOVED",
    ],
    sdl: [
      `interface Amber {
  "Text 1"
  birch: String!
  "Text 2"
  cedar: String!
  delta: String!
}`,
      `interface Amber {
  "Text 3"
  birch: String!
  cedar: String!
  "Text 4"
  delta: String!
}`,
    ],
    expect: [
      ["components/interfaces/Amber/methods/birch/description", "replace", "A", 1],
      ["components/interfaces/Amber/methods/cedar/description", "remove", "A", 1],
      ["components/interfaces/Amber/methods/delta/description", "add", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-029",
    title: "field `cedar` from interface `Amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/interface.test.ts::interface > fields > removed",
      "gi:FIELD_REMOVED",
    ],
    sdl: [
      `interface Amber {
  birch: String!
  cedar: String!
}`,
      `interface Amber {
  birch: String!
}`,
    ],
    expect: [["components/interfaces/Amber/methods/cedar", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-030",
    title: "type of field `Amber.birch` from `String` to `Int` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/interface.test.ts::interface > fields > type changed",
      "gi:FIELD_TYPE_CHANGED",
    ],
    sdl: [
      `interface Amber {
  birch: String!
  cedar: String
  delta: String!
}`,
      `interface Amber {
  birch: Int!
  cedar: String!
  delta: String
}`,
    ],
    expect: [
      ["components/interfaces/Amber/methods/birch/type", "replace", "B", 1],
      ["components/interfaces/Amber/methods/cedar/nonNull", "add", "N", 1],
      ["components/interfaces/Amber/methods/delta/nonNull", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-031",
    title: "field `cedar` to object type `Amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > fields > added",
      "gi:FIELD_ADDED",
    ],
    sdl: [
      `type Amber {
  birch: String!
}`,
      `type Amber {
  birch: String!
  cedar: String!
}`,
    ],
    expect: [["components/objects/Amber/methods/cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-032",
    title: "description of field `Amber.birch` from `Text 1` to `Text 3` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > fields > description changed / added / removed",
      "gi:FIELD_DESCRIPTION_ADDED",
      "gi:FIELD_DESCRIPTION_CHANGED",
      "gi:FIELD_DESCRIPTION_REMOVED",
    ],
    sdl: [
      `type Amber {
  "Text 1"
  birch: String!
  "Text 2"
  cedar: String!
  delta: String!
}`,
      `type Amber {
  "Text 3"
  birch: String!
  cedar: String!
  "Text 4"
  delta: String!
}`,
    ],
    expect: [
      ["components/objects/Amber/methods/birch/description", "replace", "A", 1],
      ["components/objects/Amber/methods/cedar/description", "remove", "A", 1],
      ["components/objects/Amber/methods/delta/description", "add", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-033",
    title: "no change",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > fields > order changed",
    ],
    sdl: [
      `type Amber {
  birch: String!
}`,
      `type Amber {
  birch: String!
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-FIELDS-034",
    title: "field `cedar` from object type `Amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > fields > removal of a deprecated field",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > fields > removal of a deprecated field#2",
      "gi:FIELD_REMOVED",
    ],
    notes: ["RC-HARNESS-gi-opt-in-rule"],
    sdl: [
      `type Amber {
  birch: String!
  cedar: String! @deprecated
}`,
      `type Amber {
  birch: String!
}`,
    ],
    expect: [["components/objects/Amber/methods/cedar", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-035",
    title: "field `cedar` from object type `Amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > fields > removed",
      "gi:FIELD_REMOVED",
    ],
    sdl: [
      `type Amber {
  birch: String!
  cedar: String!
}`,
      `type Amber {
  birch: String!
}`,
    ],
    expect: [["components/objects/Amber/methods/cedar", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-036",
    title: "type of field `Amber.birch` from `String` to `Int` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > fields > type changed",
      "gi:FIELD_TYPE_CHANGED",
    ],
    sdl: [
      `type Amber {
  birch: String!
  cedar: String
  delta: String!
}`,
      `type Amber {
  birch: Int!
  cedar: String!
  delta: String
}`,
    ],
    expect: [
      ["components/objects/Amber/methods/birch/type", "replace", "B", 1],
      ["components/objects/Amber/methods/cedar/nonNull", "add", "N", 1],
      ["components/objects/Amber/methods/delta/nonNull", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-037",
    title: "description of field `Query.cedar` from `Text 1` to `Text 3`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > unchanged field detection > detects a changed %s [0]",
      "gi:FIELD_DESCRIPTION_CHANGED",
    ],
    sdl: [
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION | ARGUMENT_DEFINITION

type Query {
  "Text 1"
  cedar(delta: Int = 1 @amber(birch: "Text 2")): String
}`,
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION | ARGUMENT_DEFINITION

type Query {
  "Text 3"
  cedar(delta: Int = 1 @amber(birch: "Text 2")): String
}`,
    ],
    expect: [["queries/cedar/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-038",
    title: "type of field `Query.cedar` from `String` to `Int`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > unchanged field detection > detects a changed %s [2]",
      "gi:FIELD_TYPE_CHANGED",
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
  ): Int
}`,
    ],
    expect: [["queries/cedar/type", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-039",
    title: "no change",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > unchanged field detection > identical fields report no change",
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
  ): String
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-FIELDS-040",
    title: "no change",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > unchanged field detection > reordered arguments report no change",
    ],
    sdl: [
      `directive @amber repeatable on FIELD_DEFINITION | ARGUMENT_DEFINITION

type Query {
  birch(cedar: Int): String
}`,
      `directive @amber repeatable on FIELD_DEFINITION | ARGUMENT_DEFINITION

type Query {
  birch(cedar: Int): String
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-FIELDS-041",
    title: "field `birch` from object type `Amber` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/consider-usage.test.ts::considerUsage rule > removed field",
      "gi:FIELD_ADDED",
      "gi:FIELD_REMOVED",
    ],
    notes: ["RC-HARNESS-gi-opt-in-rule"],
    sdl: [
      `type Amber {
  birch: String!
}`,
      `type Amber {
  cedar: String!
}`,
    ],
    expect: [
      ["components/objects/Amber/methods/birch", "remove", "B", 1],
      ["components/objects/Amber/methods/cedar", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-042",
    title: "field `cedar` to type `Query` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/ignore-description-changes.test.ts::ignoreDescriptionChanges rule > keeps changes that are not about descriptions",
      "gi:FIELD_ADDED",
    ],
    sdl: [
      `type Query {
  amber: String
}

enum BIRCH {
  AMBER
}`,
      `"Text 1"
type Query {
  amber: String
  cedar: String
}

enum BIRCH {
  AMBER
}`,
    ],
    expect: [
      ["queries/cedar", "add", "N", 1],
      ["rootTypes/query/description", "add", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-043",
    title: "description `Text 2` to enum `BIRCH` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/ignore-description-changes.test.ts::ignoreDescriptionChanges rule > type description added",
    ],
    notes: ["RC-HARNESS-gi-opt-in-rule"],
    sdl: [
      `type Query {
  amber: String
}

enum BIRCH {
  AMBER
}`,
      `"Text 1"
type Query {
  amber: String
}

"Text 2"
enum BIRCH {
  AMBER
}`,
    ],
    expect: [
      ["components/enums/BIRCH/description", "add", "A", 1],
      ["rootTypes/query/description", "add", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-044",
    title: "description of type `Query` from `Text 1` to `Text 3` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/ignore-description-changes.test.ts::ignoreDescriptionChanges rule > type description changed",
    ],
    notes: ["RC-HARNESS-gi-opt-in-rule"],
    sdl: [
      `"Text 1"
type Query {
  amber: String
}

"Text 2"
enum BIRCH {
  AMBER
}`,
      `"Text 3"
type Query {
  amber: String
}

"Text 4"
enum BIRCH {
  AMBER
}`,
    ],
    expect: [
      ["rootTypes/query/description", "replace", "A", 1],
      ["components/enums/BIRCH/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-045",
    title: "description `Text 1` from type `Query` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/ignore-description-changes.test.ts::ignoreDescriptionChanges rule > type description removed",
    ],
    notes: ["RC-HARNESS-gi-opt-in-rule"],
    sdl: [
      `"Text 1"
type Query {
  amber: String
}

"Text 2"
enum BIRCH {
  AMBER
}`,
      `type Query {
  amber: String
}

enum BIRCH {
  AMBER
}`,
    ],
    expect: [
      ["rootTypes/query/description", "remove", "A", 1],
      ["components/enums/BIRCH/description", "remove", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-046",
    title: "field `delta` from object type `Cedar`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/safe-unreachable.test.ts::safeUnreachable rule > removed field",
      "gi:FIELD_REMOVED",
    ],
    notes: ["RC-HARNESS-gi-opt-in-rule"],
    sdl: [
      `type Amber {
  birch: String!
}

type Cedar {
  delta: String
}`,
      `type Amber {
  birch: String!
}

type Cedar`,
    ],
    expect: [["components/objects/Cedar/methods/delta", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-047",
    title: "field `cedar` to object type `Birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > added argument / directive / deprecation / reason on new field",
      "gi:FIELD_ADDED",
    ],
    sdl: [
      `scalar AMBER

type Birch {
  amber: String!
}`,
      `scalar AMBER

type Birch {
  amber: String!
  cedar(cedar: String): String! @deprecated(reason: "Text 1")
}`,
    ],
    expect: [["components/objects/Birch/methods/cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-048",
    title: "argument `birch` to field `Query.amber` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > argument added to an existing field whose description was added",
      "gi:FIELD_ARGUMENT_ADDED",
      "gi:FIELD_DESCRIPTION_ADDED",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  "Text 1"
  amber(birch: String!): String
}`,
    ],
    expect: [
      ["queries/amber/args/birch", "add", "B", 1],
      ["queries/amber/description", "add", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-049",
    title: "type of field `Query.amber` from `String` to `Int` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > type changed on an existing field whose description was added",
      "gi:FIELD_DESCRIPTION_ADDED",
      "gi:FIELD_TYPE_CHANGED",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  "Text 1"
  amber: Int
}`,
    ],
    expect: [
      ["queries/amber/type", "replace", "B", 1],
      ["queries/amber/description", "add", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-050",
    title: "field `birch` from interface `Amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/suppress-removal-of-deprecated-fields.test.ts::suppressRemovalOfDeprecatedFields rule > removed field on interface",
      "gi:FIELD_REMOVED",
    ],
    notes: ["RC-HARNESS-gi-opt-in-rule"],
    sdl: [
      `interface Amber {
  birch: String! @deprecated(reason: "Text 1")
  cedar: String!
}`,
      `interface Amber {
  cedar: String!
}`,
    ],
    expect: [["components/interfaces/Amber/methods/birch", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-051",
    title: "field `birch` from object type `Amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/suppress-removal-of-deprecated-fields.test.ts::suppressRemovalOfDeprecatedFields rule > removed field on object",
      "gi:FIELD_REMOVED",
    ],
    notes: ["RC-HARNESS-gi-opt-in-rule"],
    sdl: [
      `type Amber {
  birch: String! @deprecated(reason: "Text 1")
  cedar: String!
}`,
      `type Amber {
  cedar: String!
}`,
    ],
    expect: [["components/objects/Amber/methods/birch", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-052",
    title: "field `cedar` from interface `Amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema-coordinates.test.ts::schema coordinates in change messages > interface field removed",
      "gi:FIELD_REMOVED",
    ],
    sdl: [
      `interface Amber {
  birch: ID
  cedar: String
}

type Query`,
      `interface Amber {
  birch: ID
}

type Query`,
    ],
    expect: [["components/interfaces/Amber/methods/cedar", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-053",
    title: "field `cedar` to object type `Amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema-coordinates.test.ts::schema coordinates in change messages > object field added",
      "gi:FIELD_ADDED",
    ],
    sdl: [
      `type Amber {
  birch: ID
}

type Query`,
      `type Amber {
  birch: ID
  cedar: String
}

type Query`,
    ],
    expect: [["components/objects/Amber/methods/cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-054",
    title: "non-null status to field `Birch.cedar` (+3 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema.test.ts::Query fields becoming non-nullable is a non-breaking change",
      "gi:FIELD_TYPE_CHANGED",
    ],
    sdl: [
      `scalar Amber

type Birch {
  cedar: Int
  delta: String
  ember: Ember
  amber: Amber
}

type Ember {
  fable: String!
}`,
      `scalar Amber

type Birch {
  cedar: Int!
  delta: String!
  ember: Ember!
  amber: Amber!
}

type Ember {
  fable: String!
}`,
    ],
    expect: [
      ["components/objects/Birch/methods/cedar/nonNull", "add", "N", 1],
      ["components/objects/Birch/methods/delta/nonNull", "add", "N", 1],
      ["components/objects/Birch/methods/ember/nonNull", "add", "N", 1],
      ["components/objects/Birch/methods/amber/nonNull", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-055",
    title: "non-null status from field `Birch.cedar` (+3 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema.test.ts::Query fields becoming nullable is a breaking change",
      "gi:FIELD_TYPE_CHANGED",
    ],
    sdl: [
      `scalar Amber

type Birch {
  cedar: Int!
  delta: String!
  ember: Ember!
  amber: Amber!
}

type Ember {
  fable: String!
}`,
      `scalar Amber

type Birch {
  cedar: Int
  delta: String
  ember: Ember
  amber: Amber
}

type Ember {
  fable: String!
}`,
    ],
    expect: [
      ["components/objects/Birch/methods/cedar/nonNull", "remove", "B", 1],
      ["components/objects/Birch/methods/delta/nonNull", "remove", "B", 1],
      ["components/objects/Birch/methods/ember/nonNull", "remove", "B", 1],
      ["components/objects/Birch/methods/amber/nonNull", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-056",
    title: "non-null status from field `Query.amber` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema.test.ts::new field and field changed",
      "gi:FIELD_ADDED",
      "gi:FIELD_TYPE_CHANGED",
    ],
    sdl: [
      `type Query {
  amber: String!
}`,
      `type Query {
  amber: Int
  birch: String
}`,
    ],
    expect: [
      ["queries/amber/nonNull", "remove", "B", 1],
      ["queries/amber/type", "replace", "B", 1],
      ["queries/birch", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-057",
    title: "field `delta` from interface `Cedar` (+17 more)",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect if a field on a type was deleted or changed type [findBreakingChanges]",
      "gjs:FIELD_CHANGED_KIND",
      "gjs:FIELD_REMOVED",
    ],
    sdl: [
      `type Amber

type Birch

interface Cedar {
  delta: String
  ember: String
  fable: Amber
  garnet: String
  harbor: [String]
  indigo: Int
  jasper: Int!
  kestrel: [Int]!
  lagoon: Int
  maple: [Int]
  nectar: [Int!]
  onyx: [Int]
  pepper: [[Int]]
  quartz: Int!
  raven: [Int]
  saffron: [[Int!]!]
}`,
      `type Amber

type Birch

interface Cedar {
  ember: Boolean
  fable: Birch
  timber: String
  garnet: [String]
  harbor: String
  indigo: Int!
  jasper: Int
  kestrel: [Int]
  lagoon: [Int]!
  maple: [Int!]
  nectar: [Int]
  onyx: [[Int]]
  pepper: [Int]
  quartz: [Int]!
  raven: [Int]!
  saffron: [[Int!]]
}`,
    ],
    expect: [
      ["components/interfaces/Cedar/methods/delta", "remove", "B", 1],
      ["components/interfaces/Cedar/methods/ember/type", "replace", "B", 1],
      ["components/interfaces/Cedar/methods/fable/$ref", "replace", "B", 1],
      ["components/interfaces/Cedar/methods/garnet", "replace", "B", 1],
      ["components/interfaces/Cedar/methods/harbor", "replace", "B", 1],
      ["components/interfaces/Cedar/methods/indigo/nonNull", "add", "N", 1],
      ["components/interfaces/Cedar/methods/jasper/nonNull", "remove", "B", 1],
      ["components/interfaces/Cedar/methods/kestrel/nonNull", "remove", "B", 1],
      ["components/interfaces/Cedar/methods/lagoon", "replace", "B", 1],
      ["components/interfaces/Cedar/methods/lagoon/nonNull", "add", "N", 1],
      ["components/interfaces/Cedar/methods/maple/items/nonNull", "add", "N", 1],
      ["components/interfaces/Cedar/methods/nectar/items/nonNull", "remove", "B", 1],
      ["components/interfaces/Cedar/methods/onyx/items", "replace", "B", 1],
      ["components/interfaces/Cedar/methods/pepper/items", "replace", "B", 1],
      ["components/interfaces/Cedar/methods/quartz", "replace", "B", 1],
      ["components/interfaces/Cedar/methods/raven/nonNull", "add", "N", 1],
      ["components/interfaces/Cedar/methods/saffron/items/nonNull", "remove", "B", 1],
      ["components/interfaces/Cedar/methods/timber", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-058",
    title: "input field `cedar` from input type `Amber` (+15 more)",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect if fields on input types changed kind or were removed [findBreakingChanges]",
      "gjs:FIELD_CHANGED_KIND",
      "gjs:FIELD_REMOVED",
    ],
    sdl: [
      `input Amber {
  birch: String
  cedar: Boolean
  delta: [String]
  ember: String!
  fable: String
  garnet: [Int]
  harbor: [Int]!
  indigo: Int
  jasper: [Int]
  kestrel: [Int!]
  lagoon: [Int]
  maple: [[Int]]
  nectar: Int!
  onyx: [[Int]!]
  pepper: [[Int]!]
}`,
      `input Amber {
  birch: Int
  delta: String
  ember: String
  fable: String!
  garnet: [Int]!
  harbor: [Int]
  indigo: [Int]!
  jasper: [Int!]
  kestrel: [Int]
  lagoon: [[Int]]
  maple: [Int]
  nectar: [Int]!
  onyx: [[Int]]
  pepper: [[Int!]!]
}`,
    ],
    expect: [
      ["components/inputObjects/Amber/properties/cedar", "remove", "B", 1],
      ["components/inputObjects/Amber/properties/birch/type", "replace", "B", 1],
      ["components/inputObjects/Amber/properties/delta", "replace", "B", 1],
      ["components/inputObjects/Amber/properties/ember/nonNull", "remove", "N", 1],
      ["components/inputObjects/Amber/properties/fable/nonNull", "add", "B", 1],
      ["components/inputObjects/Amber/properties/garnet/nonNull", "add", "B", 1],
      ["components/inputObjects/Amber/properties/harbor/nonNull", "remove", "N", 1],
      ["components/inputObjects/Amber/properties/indigo", "replace", "B", 1],
      ["components/inputObjects/Amber/properties/indigo/nonNull", "add", "B", 1],
      ["components/inputObjects/Amber/properties/jasper/items/nonNull", "add", "B", 1],
      ["components/inputObjects/Amber/properties/kestrel/items/nonNull", "remove", "N", 1],
      ["components/inputObjects/Amber/properties/lagoon/items", "replace", "B", 1],
      ["components/inputObjects/Amber/properties/maple/items", "replace", "B", 1],
      ["components/inputObjects/Amber/properties/nectar", "replace", "B", 1],
      ["components/inputObjects/Amber/properties/onyx/items/nonNull", "remove", "N", 1],
      ["components/inputObjects/Amber/properties/pepper/items/items/nonNull", "add", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-FIELDS-059",
    title: "field `birch` to type `Query`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect if a field was added [findSchemaChanges]",
      "cmx:compat-suites:test/compatibility-suites/graphql/general-root-type.test.ts::GraphQL Root Type General Add new root type",
      "gjs:FIELD_ADDED",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  amber: String
  birch: String
}`,
    ],
    expect: [["queries/birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-060",
    title: "type of field `Query.cedar` from `String` to `Int`",
    covers: [
      "cmx:graphql-schema-diff:fabsrc_graphql-schema-diff/src/__tests__/diff.test.ts::getDiff > schema diffing > returns breaking changes",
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
}

type Query {
  cedar: Int
}`,
    ],
    expect: [["queries/cedar/type", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-FIELDS-061",
    title: "no change",
    covers: [
      "cmx:graphql-schema-diff:fabsrc_graphql-schema-diff/src/__tests__/diff.test.ts::getDiff > schema sorting > returns diff between two unsorted, but otherwise equal schemas, when sorting not enabled",
      "cmx:graphql-schema-diff:fabsrc_graphql-schema-diff/src/__tests__/diff.test.ts::getDiff > schema sorting > returns nothing between two unsorted, but otherwise equal schemas, when sorting enabled",
    ],
    notes: ["RC-CONV-gql-field-order"],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  amber: String
}`,
    ],
    expect: [],
  },
]
