// Adopted cases, graphql-schema: 16 asd-authored cases covering 17 original tests of other diff tools
// (ambro17-gsd 3, compat-suites 5, graphql-inspector 8, graphql-schema-diff 1); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-GRAPHQL-SCHEMA-001",
    title: "no change",
    covers: ["cmx:ambro17-gsd:tests/diff/test_schema.py::test_schema_no_diff"],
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
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-SCHEMA-002",
    title: "no change",
    covers: [
      "cmx:ambro17-gsd:tests/test_schema_loading.py::test_diff_from_schema",
      "cmx:ambro17-gsd:tests/test_schema_loading.py::test_diff_from_str",
    ],
    sdl: [
      `schema {
  query: Query
}

type Query {
  amber: ID!
}`,
      `schema {
  query: Query
}

type Query {
  amber: ID!
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-SCHEMA-003",
    title: "object type `BIRCH` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > added",
      "gi:FIELD_ADDED",
      "gi:SCHEMA_MUTATION_TYPE_CHANGED",
      "gi:TYPE_ADDED",
    ],
    sdl: [
      `type AMBER {
  amber: String!
}`,
      `type AMBER {
  amber: String!
}

type BIRCH {
  amber: String!
}

type Mutation {
  cedar: String
}`,
    ],
    expect: [
      ["components/objects/BIRCH", "add", "N", 1],
      ["mutations/cedar", "add", "N", 1],
      ["mutationTypeName", "add", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-SCHEMA-004",
    title: "field `birch` to type `Subscription` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema.test.ts::adding root type should not be breaking",
      "gi:FIELD_ADDED",
      "gi:SCHEMA_SUBSCRIPTION_TYPE_CHANGED",
      "gi:TYPE_ADDED",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  amber: String
}

type Subscription {
  birch: String
}`,
    ],
    expect: [
      ["subscriptions/birch", "add", "N", 1],
      ["subscriptionTypeName", "add", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-SCHEMA-005",
    title: "no change",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema.test.ts::array as default value in argument (same)",
    ],
    sdl: [
      `interface Amber {
  birch(cedar: [String] = ["Text 1"]): String!
}`,
      `interface Amber {
  birch(cedar: [String] = ["Text 1"]): String!
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-SCHEMA-006",
    title: "no change",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema.test.ts::array as default value in input (same)",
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
  amber: [Amber] = [ASC]
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-SCHEMA-007",
    title: "no change",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema.test.ts::input as default value (same)",
    ],
    sdl: [
      `enum Amber {
  BIRCH
}

input Cedar

type Delta {
  ember(fable: Cedar = {amber: ASC, garnet: 3}): String!
}`,
      `enum Amber {
  BIRCH
}

input Cedar

type Delta {
  ember(fable: Cedar = {amber: ASC, garnet: 3}): String!
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-SCHEMA-008",
    title: "query root type name from `Query` to `Birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema.test.ts::renamed query",
      "gi:FIELD_ADDED",
      "gi:SCHEMA_QUERY_TYPE_CHANGED",
      "gi:TYPE_ADDED",
      "gi:TYPE_REMOVED",
    ],
    sdl: [
      `type Query {
  amber: String!
}`,
      `type Birch {
  amber: String!
}

schema {
  query: Birch
}`,
    ],
    expect: [["queryTypeName", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-SCHEMA-009",
    title: "no change",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema.test.ts::same schema",
    ],
    sdl: [
      `type Amber

type Query {
  birch: Amber!
}`,
      `type Amber

type Query {
  birch: Amber!
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-SCHEMA-010",
    title: "no change",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema.test.ts::schema from an introspection result should be the same",
    ],
    sdl: [
      `type Query {
  amber: String!
}`,
      `type Query {
  amber: String!
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-SCHEMA-011",
    title: "no change",
    covers: [
      "cmx:graphql-schema-diff:fabsrc_graphql-schema-diff/src/__tests__/diff.test.ts::getDiff > local schema reading > works with exact path to file",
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
  cedar: String
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-SCHEMA-012",
    title: "description `Text 1` from field `Query.amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/general-root-type.test.ts::GraphQL Root Type General Delete description for root type",
    ],
    sdl: [
      `type Query {
  "Text 1"
  amber: String
}`,
      `type Query {
  amber: String
}`,
    ],
    expect: [["queries/amber/description", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-SCHEMA-013",
    title: "field `birch` from type `Query`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/general-root-type.test.ts::GraphQL Root Type General Delete root type",
    ],
    sdl: [
      `type Query {
  amber: String
  birch: String
}`,
      `type Query {
  amber: String
}`,
    ],
    expect: [["queries/birch", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-SCHEMA-014",
    title: "type of field `Query.amber` from `String` to `Int`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-output-type-of-root-type.test.ts::GraphQL Scalar output type of root type Change output type",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  amber: Int
}`,
    ],
    expect: [["queries/amber/type", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-SCHEMA-015",
    title: "type of field `Query.amber` from `Birch` to `String` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-output-type-of-root-type.test.ts::GraphQL Scalar output type of root type Change output type from enum to string",
    ],
    sdl: [
      `type Query {
  amber: Birch
}

enum Birch {
  cedar
  delta
  ember
}`,
      `type Query {
  amber: String
}`,
    ],
    expect: [
      ["queries/amber", "replace", "B", 1],
      ["components/enums/Birch", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-SCHEMA-016",
    title: "non-null status to field `Query.amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/scalar-output-type-of-root-type.test.ts::GraphQL Scalar output type of root type Mark optional output type as mandatory",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `type Query {
  amber: String!
}`,
    ],
    expect: [["queries/amber/nonNull", "add", "N", 1]],
  },
]
