// Adopted cases, graphql-types: 110 asd-authored cases covering 111 original tests of other diff tools
// (ambro17-gsd 18, compat-suites 47, graphql-inspector 20, graphql-js 26); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-GRAPHQL-TYPES-001",
    title: "no change",
    covers: ["cmx:ambro17-gsd:tests/diff/test_interface.py::test_interface_no_changes"],
    sdl: [
      `interface Amber {
  birch: String
}`,
      `interface Amber {
  birch: String
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-TYPES-002",
    title: "interface `Delta` (+2 more)",
    covers: ["cmx:ambro17-gsd:tests/diff/test_interface.py::test_type_implements_new_interface"],
    sdl: [
      `interface Amber {
  birch: Int
}

type Cedar implements Amber`,
      `interface Amber {
  birch: Int
}

interface Delta {
  ember: String
}

type Cedar implements Amber & Delta {
  ember: String
}`,
    ],
    expect: [
      ["components/interfaces/Delta", "add", "N", 1],
      ["components/objects/Cedar/interfaces/1", "add", "R", 1],
      ["components/objects/Cedar/methods/ember", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-003",
    title: "interface `Cedar` (+2 more)",
    covers: ["cmx:ambro17-gsd:tests/diff/test_interface.py::test_type_implements_new_interface#2"],
    sdl: [
      `interface Amber {
  birch: Int
}

interface Cedar {
  delta: String
}

type Ember implements Amber & Cedar {
  delta: String
}`,
      `interface Amber {
  birch: Int
}

type Ember implements Amber`,
    ],
    expect: [
      ["components/interfaces/Cedar", "remove", "B", 1],
      ["components/objects/Ember/interfaces/1", "remove", "B", 1],
      ["components/objects/Ember/methods/delta", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-004",
    title: "description of object type `Amber` from `Text 1` to `Text 2`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_object_type.py::test_object_type_description_changed"],
    sdl: [
      `"Text 1"
type Amber {
  birch: Int
}`,
      `"Text 2"
type Amber {
  birch: Int
}`,
    ],
    expect: [["components/objects/Amber/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-005",
    title: "object type `Amber` (+1 more)",
    covers: ["cmx:ambro17-gsd:tests/diff/test_object_type.py::test_type_kind_change"],
    sdl: [
      `type Amber {
  birch: Int
}`,
      `input Amber {
  birch: Int
}`,
    ],
    expect: [
      ["components/objects/Amber", "remove", "B", 1],
      ["components/inputObjects/Amber", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-006",
    title: "input type `Amber` (+1 more)",
    covers: ["cmx:ambro17-gsd:tests/diff/test_schema.py::test_named_typed_changed_type"],
    sdl: [
      `input Amber {
  birch: String!
}`,
      `type Amber {
  birch: String!
}`,
    ],
    expect: [
      ["components/inputObjects/Amber", "remove", "B", 1],
      ["components/objects/Amber", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-007",
    title: "object type `Birch`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_schema.py::test_schema_added_type"],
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
  amber: String!
}

type Birch {
  cedar: Int
}`,
    ],
    expect: [["components/objects/Birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-008",
    title: "field `birch` to type `Mutation` (+1 more)",
    covers: ["cmx:ambro17-gsd:tests/diff/test_schema.py::test_schema_mutation_root_changed"],
    notes: ["RC-TOOL-ambro17-root-added"],
    sdl: [
      `schema {
  query: Query
}

type Query {
  amber: String!
}`,
      `schema {
  query: Query
  mutation: Mutation
}

type Query {
  amber: String!
}

type Mutation {
  birch: Int
}`,
    ],
    expect: [
      ["mutations/birch", "add", "N", 1],
      ["mutationTypeName", "add", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-009",
    title: "query root type name from `Query` to `Birch`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_schema.py::test_schema_query_root_changed"],
    sdl: [
      `schema {
  query: Query
}

type Query {
  amber: String!
}`,
      `schema {
  query: Birch
}

type Birch {
  amber: String!
}`,
    ],
    expect: [["queryTypeName", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-010",
    title: "object type `Birch`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_schema.py::test_schema_removed_type"],
    sdl: [
      `schema {
  query: Query
}

type Query {
  amber: String!
}

type Birch {
  cedar: Int
}`,
      `schema {
  query: Query
}

type Query {
  amber: String!
}`,
    ],
    expect: [["components/objects/Birch", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-011",
    title: "subscription root type name from `Subscription` to `Cedar` (+1 more)",
    covers: ["cmx:ambro17-gsd:tests/diff/test_schema.py::test_schema_suscription_root_changed"],
    sdl: [
      `schema {
  subscription: Subscription
}

type Query {
  amber: String!
}

type Subscription {
  birch: Int
}`,
      `schema {
  subscription: Cedar
}

type Query {
  amber: String!
}

type Cedar {
  birch: Int
}

type Subscription {
  birch: Int
}`,
    ],
    expect: [
      ["subscriptionTypeName", "replace", "B", 1],
      ["components/objects/Subscription", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-012",
    title: "field `fable` to type `Query` (+6 more)",
    covers: ["cmx:ambro17-gsd:tests/test_cli.py::test_schema_rules_mode"],
    sdl: [
      `schema {
  query: Query
}

type Query

"Text 1"
type Amber {
  "Text 2"
  birch(cedar: Int = 0): Int!
}

enum Delta {
  "Text 3"
  EMBER
}`,
      `schema {
  query: Query
}

type Query {
  fable: Garnet
}

type Amber {
  birch(cedar: Int = 0): Int!
}

type Garnet {
  harbor: Int
}

enum Indigo {
  JASPER
}

enum Delta {
  EMBER
  KESTREL
}`,
    ],
    expect: [
      ["queries/fable", "add", "N", 1],
      ["components/objects/Amber/description", "remove", "A", 1],
      ["components/objects/Amber/methods/birch/description", "remove", "A", 1],
      ["components/objects/Garnet", "add", "N", 1],
      ["components/enums/Delta/values/EMBER/description", "remove", "A", 1],
      ["components/enums/Delta/values/KESTREL", "add", "R", 1],
      ["components/enums/Indigo", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-013",
    title: "description `Text 3` from type `Query` (+41 more)",
    covers: ["cmx:ambro17-gsd:tests/test_schema_integration.py::test_compare_from_schema_string_sdl"],
    sdl: [
      `directive @amber on FIELD

schema {
  query: Query
}

input Birch {
  "Text 1"
  cedar: String = "Text 2"
  delta: String!
}

"Text 3"
type Query {
  "Text 4"
  cedar(ember: String): String!
  delta: Fable
}

type Fable {
  cedar: String
}

type Garnet {
  cedar: String @deprecated(reason: "Text 5")
  harbor: Int!
  indigo(jasper: Int): String
}

union Kestrel = Garnet | Fable

interface Lagoon

interface Maple {
  nectar: String
}

type Onyx implements Lagoon & Maple

type Pepper {
  cedar(
    "Text 6"
    cedar: Int
    delta: String
  ): String
  delta(jasper: Int = 1): String
}

enum Quartz {
  HARBOR
  RAVEN
  SAFFRON @deprecated(reason: "Text 7")
}

"Text 7"
directive @timber(
  "Text 8"
  umber: Boolean!
  velvet: String!
  amber: Boolean!
) on FIELD | FRAGMENT_SPREAD | INLINE_FRAGMENT

type Amber {
  cedar: String
}`,
      `schema {
  query: Query
}

input Birch {
  cedar: Int = 1
  harbor: String!
}

type Query {
  cedar: String!
  delta: Int!
}

input Fable {
  cedar: String!
}

type Garnet implements Lagoon {
  cedar(jasper: Int): String @deprecated(reason: "Text 9")
  delta: Int!
  indigo(jasper: Int = 10): String
}

type Willow {
  delta: Int!
}

union Kestrel = Garnet | Willow

interface Lagoon

interface Maple {
  delta: Int
}

type Onyx implements Lagoon

type Pepper {
  cedar(cedar: Int, delta: String!): String
  delta(jasper: Int = 2): String
}

enum Quartz {
  INDIGO
  RAVEN @deprecated
  SAFFRON @deprecated(reason: "Text 10")
}

directive @timber(umber: String!, velvet: String! = "Text 11") on FIELD | FIELD_DEFINITION

directive @yarrow(umber: String!) on FIELD`,
    ],
    expect: [
      ["rootTypes/query/description", "remove", "A", 1],
      ["queries/cedar/description", "remove", "A", 1],
      ["queries/cedar/args/ember", "remove", "B", 1],
      ["queries/delta", "replace", "B", 1],
      ["queries/delta/nonNull", "add", "N", 1],
      ["components/inputObjects/Birch/properties/delta", "remove", "B", 1],
      ["components/inputObjects/Birch/properties/cedar/description", "remove", "A", 1],
      ["components/inputObjects/Birch/properties/cedar/type", "replace", "B", 1],
      ["components/inputObjects/Birch/properties/cedar/default", "replace", "R", 1],
      ["components/inputObjects/Birch/properties/harbor", "add", "B", 1],
      ["components/inputObjects/Fable", "add", "N", 1],
      ["components/objects/Fable", "remove", "B", 1],
      ["components/objects/Amber", "remove", "B", 1],
      ["components/objects/Garnet/methods/harbor", "remove", "B", 1],
      ["components/objects/Garnet/methods/cedar/deprecation/reason", "replace", "D", 1],
      ["components/objects/Garnet/methods/cedar/args/jasper", "add", "N", 1],
      ["components/objects/Garnet/methods/indigo/args/jasper/default", "add", "R", 1],
      ["components/objects/Garnet/methods/delta", "add", "N", 1],
      ["components/objects/Garnet/interfaces", "add", "R", 1],
      ["components/objects/Onyx/interfaces/1", "remove", "B", 1],
      ["components/objects/Pepper/methods/cedar/args/cedar/description", "remove", "A", 1],
      ["components/objects/Pepper/methods/cedar/args/delta/nonNull", "add", "B", 1],
      ["components/objects/Pepper/methods/delta/args/jasper/default", "replace", "R", 1],
      ["components/objects/Willow", "add", "N", 1],
      ["components/unions/Kestrel/oneOf/1", "remove", "B", 1],
      ["components/unions/Kestrel/oneOf/1", "add", "R", 1],
      ["components/interfaces/Maple/methods/nectar", "remove", "B", 1],
      ["components/interfaces/Maple/methods/delta", "add", "N", 1],
      ["components/enums/Quartz/values/HARBOR", "remove", "B", 1],
      ["components/enums/Quartz/values/RAVEN/deprecation", "add", "D", 1],
      ["components/enums/Quartz/values/SAFFRON/deprecation/reason", "replace", "D", 1],
      ["components/enums/Quartz/values/INDIGO", "add", "R", 1],
      ["components/directives/amber", "remove", "B", 1],
      ["components/directives/timber/description", "remove", "A", 1],
      ["components/directives/timber/locations/1", "remove", "B", 1],
      ["components/directives/timber/locations/2", "remove", "B", 1],
      ["components/directives/timber/locations/1", "add", "N", 1],
      ["components/directives/timber/args/amber", "remove", "B", 1],
      ["components/directives/timber/args/umber/description", "remove", "A", 1],
      ["components/directives/timber/args/umber/type", "replace", "B", 1],
      ["components/directives/timber/args/velvet/default", "add", "N", 1],
      ["components/directives/yarrow", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-014",
    title: "object type `Cedar`",
    covers: ["cmx:ambro17-gsd:tests/test_validation_rules.py::test_type_added_with_desc"],
    sdl: [
      `type Amber {
  birch: Int
}`,
      `type Amber {
  birch: Int
}

"Text 1"
type Cedar {
  "Text 2"
  delta: String!
}`,
    ],
    expect: [["components/objects/Cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-015",
    title: "object type `Cedar`",
    covers: [
      "cmx:ambro17-gsd:tests/test_validation_rules.py::test_type_added_with_desc_but_missing_desc_on_its_fields",
    ],
    sdl: [
      `type Amber {
  birch: Int
}`,
      `type Amber {
  birch: Int
}

"Text 1"
type Cedar {
  "Text 2"
  delta: String!
  ember: Int!
}`,
    ],
    expect: [["components/objects/Cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-016",
    title: "object type `Cedar`",
    covers: ["cmx:ambro17-gsd:tests/test_validation_rules.py::test_type_added_without_desc"],
    sdl: [
      `type Amber {
  birch: Int
}`,
      `type Amber {
  birch: Int
}

type Cedar {
  delta: String!
}`,
    ],
    expect: [["components/objects/Cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-017",
    title: "description `Text 1` from object type `Amber`",
    covers: ["cmx:ambro17-gsd:tests/test_validation_rules.py::test_type_changed_desc_removed"],
    sdl: [
      `"Text 1"
type Amber {
  birch: Int
}`,
      `type Amber {
  birch: Int
}`,
    ],
    expect: [["components/objects/Amber/description", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-018",
    title: "description `Text 1` from object type `Amber`",
    covers: ["cmx:ambro17-gsd:tests/test_validation_rules.py::test_type_changed_desc_removed#2"],
    sdl: [
      `"Text 1"
type Amber {
  birch: Int
}`,
      `""""""
type Amber {
  birch: Int
}`,
    ],
    expect: [["components/objects/Amber/description", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-019",
    title: "enum `birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/enum.test.ts::enum > added",
      "gi:ENUM_VALUE_ADDED",
      "gi:ENUM_VALUE_DESCRIPTION_CHANGED",
      "gi:TYPE_ADDED",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  amber: String
}

enum birch {
  "Text 1"
  CEDAR
  DELTA
}`,
    ],
    expect: [["components/enums/birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-020",
    title: "description of enum `birch` from `Text 1` to `Text 2`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/enum.test.ts::enum > description changed",
      "gi:TYPE_DESCRIPTION_CHANGED",
    ],
    sdl: [
      `type Query {
  amber: String
}

"Text 1"
enum birch {
  CEDAR
}`,
      `type Query {
  amber: String
}

"Text 2"
enum birch {
  CEDAR
}`,
    ],
    expect: [["components/enums/birch/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-021",
    title: "input type `Birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/input.test.ts::input > fields > added to an added input",
      "gi:INPUT_FIELD_ADDED",
      "gi:TYPE_ADDED",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  amber: String
}

input Birch {
  cedar: String!
}`,
    ],
    expect: [["components/inputObjects/Birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-022",
    title: "no change",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/interface.test.ts::interface > fields > order changed",
    ],
    sdl: [
      `interface Amber {
  birch: String!
}`,
      `interface Amber {
  birch: String!
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-TYPES-023",
    title: "interface `DELTA` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > interfaces > added",
      "gi:FIELD_ADDED",
      "gi:OBJECT_TYPE_INTERFACE_ADDED",
      "gi:TYPE_ADDED",
    ],
    sdl: [
      `interface AMBER {
  amber: String!
}

interface BIRCH

type Cedar implements AMBER & BIRCH`,
      `interface AMBER {
  amber: String!
}

interface BIRCH

interface DELTA implements BIRCH {
  birch: String!
  delta: String!
}

type Cedar implements AMBER & BIRCH & DELTA {
  delta: String!
}`,
    ],
    expect: [
      ["components/interfaces/DELTA", "add", "N", 1],
      ["components/objects/Cedar/interfaces/2", "add", "R", 1],
      ["components/objects/Cedar/methods/delta", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-024",
    title: "interface `CEDAR` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > interfaces > removed",
      "gi:FIELD_REMOVED",
      "gi:OBJECT_TYPE_INTERFACE_REMOVED",
      "gi:TYPE_REMOVED",
    ],
    sdl: [
      `interface AMBER {
  amber: String!
}

interface BIRCH

interface CEDAR {
  cedar: String!
}

type Delta implements AMBER & BIRCH & CEDAR {
  cedar: String!
}`,
      `interface AMBER {
  amber: String!
}

interface BIRCH

type Delta implements AMBER & BIRCH`,
    ],
    expect: [
      ["components/interfaces/CEDAR", "remove", "B", 1],
      ["components/objects/Delta/interfaces/2", "remove", "B", 1],
      ["components/objects/Delta/methods/cedar", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-025",
    title: "field `birch` from type `Query` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/consider-usage.test.ts::considerUsage rule > removed type",
      "gi:FIELD_REMOVED",
      "gi:TYPE_REMOVED",
    ],
    notes: ["RC-HARNESS-gi-opt-in-rule"],
    sdl: [
      `type Query {
  amber: String!
  birch: Birch!
}

type Birch {
  cedar: String!
}`,
      `type Query {
  amber: String!
}`,
    ],
    expect: [
      ["queries/birch", "remove", "B", 1],
      ["components/objects/Birch", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-026",
    title: "object type `Cedar`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/ignore-description-changes.test.ts::ignoreDescriptionChanges rule > description of a newly added type",
      "gi:FIELD_ADDED",
      "gi:TYPE_ADDED",
    ],
    sdl: [
      `type Query {
  amber: String
}

enum BIRCH {
  AMBER
}`,
      `type Query {
  amber: String
}

enum BIRCH {
  AMBER
}

"Text 1"
type Cedar {
  "Text 2"
  amber: String
}`,
    ],
    expect: [["components/objects/Cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-027",
    title: "scalar `BIRCH`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/safe-unreachable.test.ts::safeUnreachable rule > removed scalar",
      "gi:TYPE_REMOVED",
    ],
    notes: ["RC-HARNESS-gi-opt-in-rule"],
    sdl: [
      `type Query {
  amber: String!
}

scalar BIRCH`,
      `type Query {
  amber: String!
}`,
    ],
    expect: [["components/scalars/BIRCH", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-028",
    title: "object type `Birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/safe-unreachable.test.ts::safeUnreachable rule > removed type",
      "gi:TYPE_REMOVED",
    ],
    notes: ["RC-HARNESS-gi-opt-in-rule"],
    sdl: [
      `type Query {
  amber: String!
}

type Birch {
  cedar: String!
}`,
      `type Query {
  amber: String!
}`,
    ],
    expect: [["components/objects/Birch", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-029",
    title: "interface `Birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > added field on new interface",
      "gi:TYPE_ADDED",
    ],
    sdl: [
      `scalar AMBER`,
      `scalar AMBER

interface Birch {
  amber(cedar: String): String! @deprecated(reason: "Text 1")
}`,
    ],
    expect: [["components/interfaces/Birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-030",
    title: "object type `Birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > added field on new object",
      "gi:TYPE_ADDED",
    ],
    sdl: [
      `scalar AMBER`,
      `scalar AMBER

type Birch {
  amber(cedar: String): String! @deprecated(reason: "Text 1")
}`,
    ],
    expect: [["components/objects/Birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-031",
    title: "enum `BIRCH`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > added value on new enum",
      "gi:TYPE_ADDED",
    ],
    sdl: [
      `scalar AMBER`,
      `scalar AMBER

"Text 1"
enum BIRCH {
  "Text 2"
  CEDAR @deprecated(reason: "Text 3")
  DELTA
}`,
    ],
    expect: [["components/enums/BIRCH", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-032",
    title: "field `birch` from type `Query` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > fields changed on an existing type that gained an interface",
      "gi:FIELD_ADDED",
      "gi:FIELD_REMOVED",
      "gi:OBJECT_TYPE_INTERFACE_ADDED",
    ],
    sdl: [
      `interface Amber

type Query {
  birch: String
}`,
      `interface Amber

type Query implements Amber {
  cedar: ID
}`,
    ],
    expect: [
      ["queries/birch", "remove", "B", 1],
      ["queries/cedar", "add", "N", 1],
      ["rootTypes/query/interfaces/0", "add", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-033",
    title: "object type `Birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > removed field on a removed object",
      "gi:TYPE_REMOVED",
    ],
    sdl: [
      `scalar AMBER

type Birch {
  amber(cedar: String): String! @deprecated(reason: "Text 1")
}`,
      `scalar AMBER`,
    ],
    expect: [["components/objects/Birch", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-034",
    title: "enum `BIRCH`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > removed value on removed enum",
      "gi:TYPE_REMOVED",
    ],
    sdl: [
      `scalar AMBER

"Text 1"
enum BIRCH {
  "Text 2"
  CEDAR @deprecated(reason: "Text 3")
  DELTA
}`,
      `scalar AMBER`,
    ],
    expect: [["components/enums/BIRCH", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-035",
    title: "object type `Birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > skipping nested additions > rules running before simplifyChanges do not see changes nested under an addition",
      "gi:TYPE_ADDED",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  amber: String
}

type Birch {
  amber(cedar: String): String
}`,
    ],
    expect: [["components/objects/Birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-036",
    title: "object type `Cedar` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/suppress-removal-of-deprecated-fields.test.ts::suppressRemovalOfDeprecatedFields rule > removed field with custom types",
      "gi:FIELD_REMOVED",
      "gi:TYPE_REMOVED",
    ],
    notes: ["RC-HARNESS-gi-opt-in-rule"],
    sdl: [
      `type Amber {
  birch: Cedar! @deprecated(reason: "Text 1")
  delta: String!
}

type Cedar {
  ember: String!
  fable: String!
}`,
      `type Amber {
  delta: String!
}`,
    ],
    expect: [
      ["components/objects/Cedar", "remove", "B", 1],
      ["components/objects/Amber/methods/birch", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-037",
    title: "object type `DELTA` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/union.test.ts::union > member added",
      "gi:FIELD_ADDED",
      "gi:TYPE_ADDED",
      "gi:UNION_MEMBER_ADDED",
    ],
    sdl: [
      `type AMBER {
  amber: String!
}

type BIRCH

union Cedar = AMBER | BIRCH`,
      `type AMBER {
  amber: String!
}

type BIRCH

type DELTA {
  DELTA: String!
}

union Cedar = AMBER | BIRCH | DELTA`,
    ],
    expect: [
      ["components/objects/DELTA", "add", "N", 1],
      ["components/unions/Cedar/oneOf/2", "add", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-038",
    title: "object type `CEDAR` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/union.test.ts::union > member removed",
      "gi:TYPE_REMOVED",
      "gi:UNION_MEMBER_REMOVED",
    ],
    sdl: [
      `type AMBER {
  amber: String!
}

type BIRCH

type CEDAR {
  CEDAR: String!
}

union Delta = AMBER | BIRCH | CEDAR`,
      `type AMBER {
  amber: String!
}

type BIRCH

union Delta = AMBER | BIRCH`,
    ],
    expect: [
      ["components/objects/CEDAR", "remove", "B", 1],
      ["components/unions/Delta/oneOf/2", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-039",
    title: "non-null status from argument `cedar` of field `Amber.birch`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should consider args that move away from NonNull as non-breaking [findBreakingChanges]",
    ],
    notes: ["RC-HARNESS-gjs-breaking-only"],
    sdl: [
      `type Amber {
  birch(cedar: String!): String
}`,
      `type Amber {
  birch(cedar: String): String
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/args/cedar/nonNull", "remove", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-040",
    title: "object type `Raven` (+13 more)",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect all breaking changes [findBreakingChanges]",
      "gjs:ARG_CHANGED_KIND",
      "gjs:DIRECTIVE_ARG_REMOVED",
      "gjs:DIRECTIVE_LOCATION_REMOVED",
      "gjs:DIRECTIVE_REMOVED",
      "gjs:DIRECTIVE_REPEATABLE_REMOVED",
      "gjs:FIELD_CHANGED_KIND",
      "gjs:FIELD_REMOVED",
      "gjs:IMPLEMENTED_INTERFACE_REMOVED",
      "gjs:REQUIRED_DIRECTIVE_ARG_ADDED",
      "gjs:TYPE_CHANGED_KIND",
      "gjs:TYPE_REMOVED",
      "gjs:TYPE_REMOVED_FROM_UNION",
    ],
    sdl: [
      `directive @Amber on FIELD_DEFINITION

directive @Birch(cedar: String) on FIELD_DEFINITION

directive @Delta on FIELD_DEFINITION

directive @Ember repeatable on FIELD_DEFINITION

directive @Fable on FIELD_DEFINITION | QUERY

type Garnet {
  harbor(indigo: Float): String
}

enum Jasper {
  KESTREL
  LAGOON
}

interface Maple

type Nectar implements Maple

type Onyx

type Pepper

union Quartz = Onyx | Pepper

type Raven

type Saffron

interface Timber {
  harbor: String
  umber: String
}`,
      `directive @Birch on FIELD_DEFINITION

directive @Delta(cedar: Boolean!) on FIELD_DEFINITION

directive @Ember on FIELD_DEFINITION

directive @Fable on FIELD_DEFINITION

type Garnet {
  harbor(indigo: String): String
}

enum Jasper {
  LAGOON
}

interface Maple

type Nectar

type Onyx

type Pepper

union Quartz = Onyx

interface Raven

interface Timber {
  umber: Boolean
}`,
    ],
    expect: [
      ["components/objects/Raven", "remove", "B", 1],
      ["components/objects/Saffron", "remove", "B", 1],
      ["components/objects/Garnet/methods/harbor/args/indigo/type", "replace", "B", 1],
      ["components/objects/Nectar/interfaces", "remove", "B", 1],
      ["components/enums/Jasper/values/KESTREL", "remove", "B", 1],
      ["components/interfaces/Timber/methods/harbor", "remove", "B", 1],
      ["components/interfaces/Timber/methods/umber/type", "replace", "B", 1],
      ["components/interfaces/Raven", "add", "N", 1],
      ["components/unions/Quartz/oneOf/1", "remove", "B", 1],
      ["components/directives/Amber", "remove", "B", 1],
      ["components/directives/Birch/args/cedar", "remove", "B", 1],
      ["components/directives/Delta/args/cedar", "add", "B", 1],
      ["components/directives/Ember/repeatable", "replace", "B", 1],
      ["components/directives/Fable/locations/1", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-041",
    title: "type of field `Query.amber` from `Float` to `String`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect if a standard scalar was removed [findBreakingChanges]",
      "gjs:FIELD_CHANGED_KIND",
      "gjs:TYPE_REMOVED",
    ],
    sdl: [
      `type Query {
  amber: Float
}`,
      `type Query {
  amber: String
}`,
    ],
    expect: [["queries/amber/type", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-042",
    title: "no change",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect if a standard scalar was removed [findBreakingChanges]#2",
    ],
    sdl: [
      `type Query {
  amber: Float
}`,
      `type Query {
  amber: Float
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-TYPES-043",
    title: "scalar `Amber` (+5 more)",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect if a type changed its type [findBreakingChanges]",
      "gjs:TYPE_CHANGED_KIND",
    ],
    sdl: [
      `scalar Amber

interface Birch

type Cedar`,
      `enum Amber

union Birch

input Cedar`,
    ],
    expect: [
      ["components/scalars/Amber", "remove", "B", 1],
      ["components/interfaces/Birch", "remove", "B", 1],
      ["components/objects/Cedar", "remove", "B", 1],
      ["components/unions/Birch", "add", "N", 1],
      ["components/enums/Amber", "add", "N", 1],
      ["components/inputObjects/Cedar", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-044",
    title: "object type `Amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect if a type was removed or not [findBreakingChanges]",
      "gjs:TYPE_REMOVED",
    ],
    sdl: [
      `type Amber

type Birch`,
      `type Birch`,
    ],
    expect: [["components/objects/Amber", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-045",
    title: "no change",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect if a type was removed or not [findBreakingChanges]#2",
    ],
    sdl: [`type Amber`, `type Amber`],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-TYPES-046",
    title: "implemented interface `Amber` from interface `Birch`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect interfaces removed from interfaces [findBreakingChanges]",
      "gjs:IMPLEMENTED_INTERFACE_REMOVED",
    ],
    sdl: [
      `interface Amber

interface Birch implements Amber`,
      `interface Amber

interface Birch`,
    ],
    expect: [["components/interfaces/Birch/interfaces", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-047",
    title: "implemented interface `Amber` from object type `Birch`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect interfaces removed from types [findBreakingChanges]",
      "gjs:IMPLEMENTED_INTERFACE_REMOVED",
    ],
    sdl: [
      `interface Amber

type Birch implements Amber`,
      `interface Amber

type Birch`,
    ],
    expect: [["components/objects/Birch/interfaces", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-048",
    title: "no change",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should ignore changes in order of interfaces [findBreakingChanges]",
    ],
    sdl: [
      `interface Amber

type Birch implements Amber`,
      `interface Amber

type Birch implements Amber`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-TYPES-049",
    title: "no change",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should not flag args with the same type signature as breaking [findBreakingChanges]",
    ],
    sdl: [
      `input Amber

type Birch {
  cedar(delta: Int!): Int
}`,
      `input Amber

type Birch {
  cedar(delta: Int!): Int
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-TYPES-050",
    title: "no change",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findDangerousChanges > should detect if a defaultValue changed on an argument [findDangerousChanges]",
    ],
    sdl: [
      `input Amber

type Birch {
  cedar(delta: String = "Text 1", ember: [Int!] = [], fable: [[String]], garnet: Amber = {harbor: [{indigo: [1, 2, 3]}]}): String
}`,
      `input Amber

type Birch {
  cedar(delta: String = "Text 1", ember: [Int!] = [], fable: [[String]], garnet: Amber = {harbor: [{indigo: [1, 2, 3]}]}): String
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-TYPES-051",
    title: "no change",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findDangerousChanges > should detect if a defaultValue changed on an input field [findDangerousChanges]",
    ],
    sdl: [
      `input Amber {
  birch: String = "Text 1"
  cedar: [Int!] = []
}

type Query {
  delta(ember: Amber): String
}`,
      `input Amber {
  birch: String = "Text 1"
  cedar: [Int!] = []
}

type Query {
  delta(ember: Amber): String
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-TYPES-052",
    title: "implemented interface `Birch` to interface `Cedar`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findDangerousChanges > should detect interfaces added to interfaces [findDangerousChanges]",
      "gjs:IMPLEMENTED_INTERFACE_ADDED",
    ],
    sdl: [
      `interface Amber

interface Birch

interface Cedar implements Amber`,
      `interface Amber

interface Birch

interface Cedar implements Amber & Birch`,
    ],
    expect: [["components/interfaces/Cedar/interfaces/1", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-053",
    title: "implemented interface `Birch` to object type `Cedar`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findDangerousChanges > should detect interfaces added to types [findDangerousChanges]",
      "gjs:IMPLEMENTED_INTERFACE_ADDED",
    ],
    sdl: [
      `interface Amber

interface Birch

type Cedar implements Amber`,
      `interface Amber

interface Birch

type Cedar implements Amber & Birch`,
    ],
    expect: [["components/objects/Cedar/interfaces/1", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-054",
    title: "no change",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findDangerousChanges > should ignore changes in field definitions order [findDangerousChanges]",
    ],
    sdl: [
      `input Amber

type Birch {
  cedar(delta: Amber = {ember: "Text 1", fable: "Text 2", garnet: "Text 3"}): String
}`,
      `input Amber

type Birch {
  cedar(delta: Amber = {ember: "Text 1", fable: "Text 2", garnet: "Text 3"}): String
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-TYPES-055",
    title: "no change",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findDangerousChanges > should ignore changes in field order of defaultValue [findDangerousChanges]",
    ],
    sdl: [
      `input Amber

type Birch {
  cedar(delta: Amber = {ember: "Text 1", fable: "Text 2", garnet: "Text 3"}): String
}`,
      `input Amber

type Birch {
  cedar(delta: Amber = {garnet: "Text 3", fable: "Text 2", ember: "Text 1"}): String
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-TYPES-056",
    title: "description `Text 1` to field `Query.amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect a field changing description [findSchemaChanges]",
      "cmx:compat-suites:test/compatibility-suites/graphql/general-root-type.test.ts::GraphQL Root Type General Add description for root type",
      "gjs:DESCRIPTION_CHANGED",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  "Text 1"
  amber: String
}`,
    ],
    expect: [["queries/amber/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-057",
    title: "description `Text 1` to object type `Amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect a type changing description [findSchemaChanges]",
      "gjs:DESCRIPTION_CHANGED",
    ],
    sdl: [
      `type Amber`,
      `"Text 1"
type Amber`,
    ],
    expect: [["components/objects/Amber/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-058",
    title: "description `Text 1` to argument `birch` of directive `@Amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect if a directive arg changes description [findSchemaChanges]",
      "gjs:DESCRIPTION_CHANGED",
    ],
    sdl: [
      `directive @Amber(birch: String) on FIELD_DEFINITION

type Query {
  amber: String
}`,
      `directive @Amber(
  "Text 1"
  birch: String
) on FIELD_DEFINITION

type Query {
  amber: String
}`,
    ],
    expect: [["components/directives/Amber/args/birch/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-059",
    title: "description `Text 1` to directive `@Amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect if a directive changes description [findSchemaChanges]",
      "gjs:DESCRIPTION_CHANGED",
    ],
    sdl: [
      `directive @Amber on FIELD_DEFINITION

type Query {
  amber: String
}`,
      `"Text 1"
directive @Amber on FIELD_DEFINITION

type Query {
  amber: String
}`,
    ],
    expect: [["components/directives/Amber/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-060",
    title: "object type `Birch`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect if a type was added [findSchemaChanges]",
      "gjs:TYPE_ADDED",
    ],
    sdl: [
      `type Amber`,
      `type Amber

type Birch`,
    ],
    expect: [["components/objects/Birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-061",
    title: "description `Text 1` to argument `birch` of field `Query.amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect if an arg value changes description [findSchemaChanges]",
      "gjs:DESCRIPTION_CHANGED",
    ],
    sdl: [
      `type Query {
  amber(birch: String!): String
}`,
      `type Query {
  amber(
    "Text 1"
    birch: String!
  ): String
}`,
    ],
    expect: [["queries/amber/args/birch/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-062",
    title: "description `Text 1` to enum value `Amber.BIRCH`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect if an enum member changes description [findSchemaChanges]",
      "gjs:DESCRIPTION_CHANGED",
    ],
    sdl: [
      `enum Amber {
  BIRCH
}

type Query {
  amber: String
}`,
      `enum Amber {
  "Text 1"
  BIRCH
}

type Query {
  amber: String
}`,
    ],
    expect: [["components/enums/Amber/values/BIRCH/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-063",
    title: "description `Text 1` to input field `Amber.birch`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect if an input field changes description [findSchemaChanges]",
      "gjs:DESCRIPTION_CHANGED",
    ],
    sdl: [
      `input Amber {
  birch: String
}

type Query {
  amber: String
}`,
      `input Amber {
  "Text 1"
  birch: String
}

type Query {
  amber: String
}`,
    ],
    expect: [["components/inputObjects/Amber/properties/birch/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-064",
    title: "no change",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should not detect if a directive argument default value does not change [findSchemaChanges]",
    ],
    sdl: [
      `directive @Amber(amber: String = "Text 1") on FIELD_DEFINITION

type Query {
  amber: String
}`,
      `directive @Amber(amber: String = "Text 1") on FIELD_DEFINITION

type Query {
  amber: String
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-TYPES-065",
    title: "description `Text 1` to field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/interface-output-type-of-root-type.test.ts::GraphQL Interface Output Type of Root Type Add description for field of output interface",
    ],
    sdl: [
      `type Query

interface Amber {
  birch: ID
}`,
      `type Query

interface Amber {
  "Text 1"
  birch: ID
}`,
    ],
    expect: [["components/interfaces/Amber/methods/birch/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-066",
    title: "description `Text 1` to interface `Birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/interface-output-type-of-root-type.test.ts::GraphQL Interface Output Type of Root Type Add description for output interface",
    ],
    sdl: [
      `type Query {
  amber: Birch
}

interface Birch`,
      `type Query {
  amber: Birch
}

"Text 1"
interface Birch`,
    ],
    expect: [["components/interfaces/Birch/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-067",
    title: "field `cedar` to interface `Birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/interface-output-type-of-root-type.test.ts::GraphQL Interface Output Type of Root Type Add new field in output interface",
    ],
    sdl: [
      `type Query {
  amber: Birch
}

interface Birch`,
      `type Query {
  amber: Birch
}

interface Birch {
  cedar: String
}`,
    ],
    expect: [["components/interfaces/Birch/methods/cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-068",
    title: "type of field `Amber.birch` from `ID` to `Int`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/interface-output-type-of-root-type.test.ts::GraphQL Interface Output Type of Root Type Change field type of output interface",
    ],
    sdl: [
      `type Query

interface Amber {
  birch: ID
}`,
      `type Query

interface Amber {
  birch: Int
}`,
    ],
    expect: [["components/interfaces/Amber/methods/birch/type", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-069",
    title: "type of field `Amber.birch` from `Cedar` to `String` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/interface-output-type-of-root-type.test.ts::GraphQL Interface Output Type of Root Type Change field type of output interface from enum to string",
    ],
    sdl: [
      `type Query

interface Amber {
  birch: Cedar
}

enum Cedar {
  delta
  ember
}`,
      `type Query

interface Amber {
  birch: String
}`,
    ],
    expect: [
      ["components/interfaces/Amber/methods/birch", "replace", "B", 1],
      ["components/enums/Cedar", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-070",
    title: "description `Text 1` from field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/interface-output-type-of-root-type.test.ts::GraphQL Interface Output Type of Root Type Delete description for field of output interface",
    ],
    sdl: [
      `type Query

interface Amber {
  "Text 1"
  birch: ID
}`,
      `type Query

interface Amber {
  birch: ID
}`,
    ],
    expect: [["components/interfaces/Amber/methods/birch/description", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-071",
    title: "description `Text 1` from interface `Birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/interface-output-type-of-root-type.test.ts::GraphQL Interface Output Type of Root Type Delete description of output interface",
    ],
    sdl: [
      `type Query {
  amber: Birch
}

"Text 1"
interface Birch`,
      `type Query {
  amber: Birch
}

interface Birch`,
    ],
    expect: [["components/interfaces/Birch/description", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-072",
    title: "non-null status from field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/interface-output-type-of-root-type.test.ts::GraphQL Interface Output Type of Root Type Mark mandatory field of output interface as optional",
    ],
    sdl: [
      `type Query

interface Amber {
  birch: ID!
}`,
      `type Query

interface Amber {
  birch: ID
}`,
    ],
    expect: [["components/interfaces/Amber/methods/birch/nonNull", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-073",
    title: "non-null status to field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/interface-output-type-of-root-type.test.ts::GraphQL Interface Output Type of Root Type Mark optional field of output interface as mandatory",
    ],
    sdl: [
      `type Query

interface Amber {
  birch: ID
}`,
      `type Query

interface Amber {
  birch: ID!
}`,
    ],
    expect: [["components/interfaces/Amber/methods/birch/nonNull", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-074",
    title: "field `cedar` from interface `Birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/interface-output-type-of-root-type.test.ts::GraphQL Interface Output Type of Root Type Remove field from output interface",
    ],
    sdl: [
      `type Query {
  amber: Birch
}

interface Birch {
  cedar: String
}`,
      `type Query {
  amber: Birch
}

interface Birch`,
    ],
    expect: [["components/interfaces/Birch/methods/cedar", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-075",
    title: "description of field `Amber.birch` from `Text 1` to `Text 2`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/interface-output-type-of-root-type.test.ts::GraphQL Interface Output Type of Root Type Update description for field of output interface",
    ],
    sdl: [
      `type Query

interface Amber {
  "Text 1"
  birch: ID
}`,
      `type Query

interface Amber {
  "Text 2"
  birch: ID
}`,
    ],
    expect: [["components/interfaces/Amber/methods/birch/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-076",
    title: "description of interface `Birch` from `Text 1` to `Text 2`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/interface-output-type-of-root-type.test.ts::GraphQL Interface Output Type of Root Type Update description of output interface",
    ],
    sdl: [
      `type Query {
  amber: Birch
}

"Text 1"
interface Birch`,
      `type Query {
  amber: Birch
}

"Text 2"
interface Birch`,
    ],
    expect: [["components/interfaces/Birch/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-077",
    title: "description `Text 2` to field `Amber.birch` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type-that-implements-interface.test.ts::GraphQL Object Output Type of Root Type that Implements Interface Add description for field of interface type",
    ],
    notes: ["RC-conv-graphql-convention"],
    sdl: [
      `interface Amber {
  birch: ID
  cedar: String
}

type Delta implements Amber {
  "Text 1"
  cedar: String
}

type Query {
  ember: [Delta]
}`,
      `interface Amber {
  "Text 2"
  birch: ID
  "Text 3"
  cedar: String
}

type Delta implements Amber {
  "Text 1"
  cedar: String
}

type Query {
  ember: [Delta]
}`,
    ],
    expect: [
      ["components/interfaces/Amber/methods/birch/description", "add", "A", 1],
      ["components/interfaces/Amber/methods/cedar/description", "add", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-078",
    title: "description `Text 1` to interface `Amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type-that-implements-interface.test.ts::GraphQL Object Output Type of Root Type that Implements Interface Add description for interface type",
    ],
    notes: ["RC-conv-graphql-convention"],
    sdl: [
      `interface Amber

type Birch implements Amber

type Query {
  cedar: [Birch]
}`,
      `"Text 1"
interface Amber

type Birch implements Amber

type Query {
  cedar: [Birch]
}`,
    ],
    expect: [["components/interfaces/Amber/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-079",
    title: "implemented interface `Amber` to object type `Birch` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type-that-implements-interface.test.ts::GraphQL Object Output Type of Root Type that Implements Interface Add interface for object type",
    ],
    notes: ["RC-fork-graphql-interface-implementation-dropped"],
    sdl: [
      `interface Amber

type Birch

interface Cedar

type Delta

type Query {
  ember: [Birch]
}`,
      `interface Amber

type Birch implements Amber

interface Cedar

type Delta implements Cedar

type Query {
  ember: [Birch]
}`,
    ],
    expect: [
      ["components/objects/Birch/interfaces", "add", "R", 1],
      ["components/objects/Delta/interfaces", "add", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-080",
    title: "field `delta` to interface `Amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type-that-implements-interface.test.ts::GraphQL Object Output Type of Root Type that Implements Interface Add new field in interface type",
    ],
    notes: ["RC-harness-fork-test-assertion-subset"],
    sdl: [
      `interface Amber

type Birch implements Amber

type Query {
  cedar: [Birch]
}`,
      `interface Amber {
  delta: String
}

type Birch implements Amber

type Query {
  cedar: [Birch]
}`,
    ],
    expect: [["components/interfaces/Amber/methods/delta", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-081",
    title: "type of field `Amber.birch` from `ID` to `Int` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type-that-implements-interface.test.ts::GraphQL Object Output Type of Root Type that Implements Interface Change field type of interface type",
    ],
    sdl: [
      `interface Amber {
  birch: ID
}

type Cedar implements Amber {
  birch: ID
}

type Query {
  delta: [Cedar]
}`,
      `interface Amber {
  birch: Int
}

type Cedar implements Amber {
  birch: Int
}

type Query {
  delta: [Cedar]
}`,
    ],
    expect: [
      ["components/interfaces/Amber/methods/birch/type", "replace", "B", 1],
      ["components/objects/Cedar/methods/birch/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-082",
    title: "implemented interface `Amber` from object type `Birch` (+3 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type-that-implements-interface.test.ts::GraphQL Object Output Type of Root Type that Implements Interface Change interface for object type",
    ],
    notes: ["RC-fork-graphql-interface-implementation-dropped"],
    sdl: [
      `interface Amber

type Birch implements Amber

interface Cedar

type Delta implements Cedar

type Query {
  ember: [Birch]
}`,
      `interface Amber

type Birch implements Cedar

interface Cedar

type Delta implements Amber

type Query {
  ember: [Birch]
}`,
    ],
    expect: [
      ["components/objects/Birch/interfaces/0", "remove", "B", 1],
      ["components/objects/Birch/interfaces/0", "add", "R", 1],
      ["components/objects/Delta/interfaces/0", "remove", "B", 1],
      ["components/objects/Delta/interfaces/0", "add", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-083",
    title: "description `Text 1` from field `Amber.birch` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type-that-implements-interface.test.ts::GraphQL Object Output Type of Root Type that Implements Interface Delete description for field of interface type",
    ],
    notes: ["RC-conv-graphql-convention"],
    sdl: [
      `interface Amber {
  "Text 1"
  birch: ID
  "Text 2"
  cedar: String
}

type Delta implements Amber {
  "Text 3"
  cedar: String
}

type Query {
  ember: [Delta]
}`,
      `interface Amber {
  birch: ID
  cedar: String
}

type Delta implements Amber {
  "Text 3"
  cedar: String
}

type Query {
  ember: [Delta]
}`,
    ],
    expect: [
      ["components/interfaces/Amber/methods/birch/description", "remove", "A", 1],
      ["components/interfaces/Amber/methods/cedar/description", "remove", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-084",
    title: "description `Text 1` from interface `Amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type-that-implements-interface.test.ts::GraphQL Object Output Type of Root Type that Implements Interface Delete description for interface type",
    ],
    notes: ["RC-conv-graphql-convention"],
    sdl: [
      `"Text 1"
interface Amber

type Birch implements Amber

type Query {
  cedar: [Birch]
}`,
      `interface Amber

type Birch implements Amber

type Query {
  cedar: [Birch]
}`,
    ],
    expect: [["components/interfaces/Amber/description", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-085",
    title: "implemented interface `Amber` from object type `Birch` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type-that-implements-interface.test.ts::GraphQL Object Output Type of Root Type that Implements Interface Delete interface for object type",
    ],
    notes: ["RC-fork-graphql-interface-implementation-dropped"],
    sdl: [
      `interface Amber

type Birch implements Amber

interface Cedar

type Delta implements Cedar

type Query {
  ember: [Birch]
}`,
      `interface Amber

type Birch

interface Cedar

type Delta

type Query {
  ember: [Birch]
}`,
    ],
    expect: [
      ["components/objects/Birch/interfaces", "remove", "B", 1],
      ["components/objects/Delta/interfaces", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-086",
    title: "non-null status from field `Amber.birch` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type-that-implements-interface.test.ts::GraphQL Object Output Type of Root Type that Implements Interface Mark mandatory field of interface type as optional",
    ],
    sdl: [
      `interface Amber {
  birch: ID!
}

type Cedar implements Amber {
  birch: ID!
}

type Query {
  delta: [Cedar]
}`,
      `interface Amber {
  birch: ID
}

type Cedar implements Amber {
  birch: ID
}

type Query {
  delta: [Cedar]
}`,
    ],
    expect: [
      ["components/interfaces/Amber/methods/birch/nonNull", "remove", "B", 1],
      ["components/objects/Cedar/methods/birch/nonNull", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-087",
    title: "non-null status to field `Amber.birch` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type-that-implements-interface.test.ts::GraphQL Object Output Type of Root Type that Implements Interface Mark optional field of interface type as mandatory",
    ],
    sdl: [
      `interface Amber {
  birch: ID
}

type Cedar implements Amber {
  birch: ID
}

type Query {
  delta: [Cedar]
}`,
      `interface Amber {
  birch: ID!
}

type Cedar implements Amber {
  birch: ID!
}

type Query {
  delta: [Cedar]
}`,
    ],
    expect: [
      ["components/interfaces/Amber/methods/birch/nonNull", "add", "N", 1],
      ["components/objects/Cedar/methods/birch/nonNull", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-088",
    title: "field `birch` from interface `Amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type-that-implements-interface.test.ts::GraphQL Object Output Type of Root Type that Implements Interface Remove field from interface type",
    ],
    notes: ["RC-harness-fork-test-assertion-subset"],
    sdl: [
      `interface Amber {
  birch: String
}

type Cedar implements Amber

type Query {
  delta: [Cedar]
}`,
      `interface Amber

type Cedar implements Amber

type Query {
  delta: [Cedar]
}`,
    ],
    expect: [["components/interfaces/Amber/methods/birch", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-089",
    title: "description of field `Amber.birch` from `Text 1` to `Text 3` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type-that-implements-interface.test.ts::GraphQL Object Output Type of Root Type that Implements Interface Update description for field of interface type",
    ],
    notes: ["RC-conv-graphql-convention"],
    sdl: [
      `interface Amber {
  "Text 1"
  birch: ID
  "Text 2"
  cedar: String
}

type Delta implements Amber

type Query {
  ember: [Delta]
}`,
      `interface Amber {
  "Text 3"
  birch: ID
  "Text 4"
  cedar: String
}

type Delta implements Amber

type Query {
  ember: [Delta]
}`,
    ],
    expect: [
      ["components/interfaces/Amber/methods/birch/description", "replace", "A", 1],
      ["components/interfaces/Amber/methods/cedar/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-090",
    title: "description of interface `Amber` from `Text 1` to `Text 2`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type-that-implements-interface.test.ts::GraphQL Object Output Type of Root Type that Implements Interface Update description for interface type",
    ],
    notes: ["RC-conv-graphql-convention"],
    sdl: [
      `"Text 1"
interface Amber

type Birch implements Amber

type Query {
  cedar: [Birch]
}`,
      `"Text 2"
interface Amber

type Birch implements Amber

type Query {
  cedar: [Birch]
}`,
    ],
    expect: [["components/interfaces/Amber/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-091",
    title: "description `Text 1` to field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type.test.ts::GraphQL Object Output Type of Root Type Add description for field of output object type",
    ],
    sdl: [
      `type Query

type Amber {
  birch: ID
}`,
      `type Query

type Amber {
  "Text 1"
  birch: ID
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-092",
    title: "description `Text 1` to object type `Birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type.test.ts::GraphQL Object Output Type of Root Type Add description for output object type",
    ],
    sdl: [
      `type Query {
  amber: Birch
}

type Birch`,
      `type Query {
  amber: Birch
}

"Text 1"
type Birch`,
    ],
    expect: [["components/objects/Birch/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-093",
    title: "field `cedar` to object type `Birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type.test.ts::GraphQL Object Output Type of Root Type Add new field in output object type",
    ],
    sdl: [
      `type Query {
  amber: Birch
}

type Birch`,
      `type Query {
  amber: Birch
}

type Birch {
  cedar: String
}`,
    ],
    expect: [["components/objects/Birch/methods/cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-094",
    title: "type of field `Amber.birch` from `ID` to `Int`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type.test.ts::GraphQL Object Output Type of Root Type Change field type of output object type",
    ],
    sdl: [
      `type Query

type Amber {
  birch: ID
}`,
      `type Query

type Amber {
  birch: Int
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/type", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-095",
    title: "type of field `Amber.birch` from `Cedar` to `String` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type.test.ts::GraphQL Object Output Type of Root Type Change field type of output object type from enum to string",
    ],
    sdl: [
      `type Query

type Amber {
  birch: Cedar
}

enum Cedar {
  delta
  ember
}`,
      `type Query

type Amber {
  birch: String
}`,
    ],
    expect: [
      ["components/objects/Amber/methods/birch", "replace", "B", 1],
      ["components/enums/Cedar", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-TYPES-096",
    title: "description `Text 1` from field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type.test.ts::GraphQL Object Output Type of Root Type Delete description for field of output object type",
    ],
    sdl: [
      `type Query

type Amber {
  "Text 1"
  birch: ID
}`,
      `type Query

type Amber {
  birch: ID
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/description", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-097",
    title: "description `Text 1` from object type `Birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type.test.ts::GraphQL Object Output Type of Root Type Delete description of output object type",
    ],
    sdl: [
      `type Query {
  amber: Birch
}

"Text 1"
type Birch`,
      `type Query {
  amber: Birch
}

type Birch`,
    ],
    expect: [["components/objects/Birch/description", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-098",
    title: "non-null status from field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type.test.ts::GraphQL Object Output Type of Root Type Mark mandatory field of output object type as optional",
    ],
    sdl: [
      `type Query

type Amber {
  birch: ID!
}`,
      `type Query

type Amber {
  birch: ID
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/nonNull", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-099",
    title: "non-null status to field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type.test.ts::GraphQL Object Output Type of Root Type Mark optional field of output object type as mandatory",
    ],
    sdl: [
      `type Query

type Amber {
  birch: ID
}`,
      `type Query

type Amber {
  birch: ID!
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/nonNull", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-100",
    title: "field `cedar` from object type `Birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type.test.ts::GraphQL Object Output Type of Root Type Remove field from output object type",
    ],
    sdl: [
      `type Query {
  amber: Birch
}

type Birch {
  cedar: String
}`,
      `type Query {
  amber: Birch
}

type Birch`,
    ],
    expect: [["components/objects/Birch/methods/cedar", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-101",
    title: "description of field `Amber.birch` from `Text 1` to `Text 2`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type.test.ts::GraphQL Object Output Type of Root Type Update description for field of output object type",
    ],
    sdl: [
      `type Query

type Amber {
  "Text 1"
  birch: ID
}`,
      `type Query

type Amber {
  "Text 2"
  birch: ID
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-102",
    title: "description of object type `Birch` from `Text 1` to `Text 2`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/object-output-type-of-root-type.test.ts::GraphQL Object Output Type of Root Type Update description of output object type",
    ],
    sdl: [
      `type Query {
  amber: Birch
}

"Text 1"
type Birch`,
      `type Query {
  amber: Birch
}

"Text 2"
type Birch`,
    ],
    expect: [["components/objects/Birch/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-103",
    title: "non-null status from field `Query.amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-output-type-of-root-type.test.ts::GraphQL Scalar output type of root type Mark mandatory output as optional",
    ],
    sdl: [
      `type Query {
  amber: String!
}`,
      `type Query {
  amber: String
}`,
    ],
    expect: [["queries/amber/nonNull", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-104",
    title: "description `Text 1` to field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/union-output-type-of-root-type.test.ts::GraphQL Union Output Type of Root Type Add field description in object type from union type",
    ],
    sdl: [
      `type Amber {
  birch: ID
}

union Cedar

type Query {
  delta: [Cedar]
}`,
      `type Amber {
  "Text 1"
  birch: ID
}

union Cedar

type Query {
  delta: [Cedar]
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-105",
    title: "field `delta` to object type `Amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/union-output-type-of-root-type.test.ts::GraphQL Union Output Type of Root Type Add new field in object type from union type",
    ],
    sdl: [
      `type Amber

union Birch

type Query {
  cedar: [Birch]
}`,
      `type Amber {
  delta: String
}

union Birch

type Query {
  cedar: [Birch]
}`,
    ],
    expect: [["components/objects/Amber/methods/delta", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-106",
    title: "type of field `Amber.birch` from `ID` to `Int`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/union-output-type-of-root-type.test.ts::GraphQL Union Output Type of Root Type Change field type in object type from union type",
    ],
    sdl: [
      `type Amber {
  birch: ID
}

union Cedar

type Query {
  delta: [Cedar]
}`,
      `type Amber {
  birch: Int
}

union Cedar

type Query {
  delta: [Cedar]
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/type", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-107",
    title: "description `Text 1` from field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/union-output-type-of-root-type.test.ts::GraphQL Union Output Type of Root Type Delete field description in object type from union type",
    ],
    sdl: [
      `type Amber {
  "Text 1"
  birch: ID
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
    expect: [["components/objects/Amber/methods/birch/description", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-108",
    title: "non-null status to field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/union-output-type-of-root-type.test.ts::GraphQL Union Output Type of Root Type Mark optional field as mandatory in object type from union type",
    ],
    sdl: [
      `type Amber {
  birch: ID
}

union Cedar

type Query {
  delta: [Cedar]
}`,
      `type Amber {
  birch: ID!
}

union Cedar

type Query {
  delta: [Cedar]
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/nonNull", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-109",
    title: "field `birch` from object type `Amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/union-output-type-of-root-type.test.ts::GraphQL Union Output Type of Root Type Remove field in object type from union type",
    ],
    sdl: [
      `type Amber {
  birch: String
}

union Cedar

type Query {
  delta: [Cedar]
}`,
      `type Amber

union Cedar

type Query {
  delta: [Cedar]
}`,
    ],
    expect: [["components/objects/Amber/methods/birch", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-TYPES-110",
    title: "description of field `Amber.birch` from `Text 1` to `Text 2`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/union-output-type-of-root-type.test.ts::GraphQL Union Output Type of Root Type Update field description in object type from union type",
    ],
    sdl: [
      `type Amber {
  "Text 1"
  birch: ID
}

union Cedar

type Query {
  delta: [Cedar]
}`,
      `type Amber {
  "Text 2"
  birch: ID
}

union Cedar

type Query {
  delta: [Cedar]
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/description", "replace", "A", 1]],
  },
]
