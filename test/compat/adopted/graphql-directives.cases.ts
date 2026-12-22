// Adopted cases, graphql-directives: 146 asd-authored cases covering 153 original tests of other diff tools
// (ambro17-gsd 15, compat-suites 47, fork 1, graphql-inspector 80, graphql-js 9, graphql-schema-diff 1); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-GRAPHQL-DIRECTIVES-001",
    title: "directive `@birch`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_directive.py::test_added_removed_directive"],
    sdl: [
      `type AMBER {
  amber: String
}`,
      `directive @birch on FIELD_DEFINITION

type AMBER {
  amber: String
}`,
    ],
    expect: [["components/directives/birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-002",
    title: "directive `@amber`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_directive.py::test_added_removed_directive#2"],
    sdl: [
      `directive @amber on FIELD_DEFINITION

type BIRCH {
  birch: String
}`,
      `type BIRCH {
  birch: String
}`,
    ],
    expect: [["components/directives/amber", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-003",
    title: "directive `@birch`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_directive.py::test_added_removed_directive#3"],
    sdl: [
      `type AMBER {
  amber: String
}`,
      `directive @birch on FIELD_DEFINITION | QUERY

type AMBER {
  amber: String
}`,
    ],
    expect: [["components/directives/birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-004",
    title: "description of directive `@amber` from `Text 1` to `Text 3` (+2 more)",
    covers: ["cmx:ambro17-gsd:tests/diff/test_directive.py::test_description_changed"],
    sdl: [
      `"Text 1"
directive @amber on FIELD_DEFINITION

directive @birch on FIELD_DEFINITION

"Text 2"
directive @cedar on FIELD_DEFINITION

type DELTA {
  delta: String
}`,
      `"Text 3"
directive @amber on FIELD_DEFINITION

"Text 4"
directive @birch on FIELD_DEFINITION

directive @cedar on FIELD_DEFINITION

type DELTA {
  delta: String
}`,
    ],
    expect: [
      ["components/directives/amber/description", "replace", "A", 1],
      ["components/directives/birch/description", "add", "A", 1],
      ["components/directives/cedar/description", "remove", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-005",
    title: "argument `birch` from directive `@amber` (+1 more)",
    covers: ["cmx:ambro17-gsd:tests/diff/test_directive.py::test_directive_argument_changes"],
    sdl: [
      `directive @amber(birch: String) on FIELD_DEFINITION

type CEDAR {
  cedar: String
}`,
      `directive @amber(delta: ID) on FIELD_DEFINITION

type CEDAR {
  cedar: String
}`,
    ],
    expect: [
      ["components/directives/amber/args/birch", "remove", "B", 1],
      ["components/directives/amber/args/delta", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-006",
    title: "description `Text 1` to argument `birch` of directive `@amber`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_directive.py::test_directive_argument_description_changed"],
    sdl: [
      `directive @amber(birch: Int) on FIELD_DEFINITION

type CEDAR {
  cedar: String
}`,
      `directive @amber(
  "Text 1"
  birch: Int
) on FIELD_DEFINITION

type CEDAR {
  cedar: String
}`,
    ],
    expect: [["components/directives/amber/args/birch/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-007",
    title: "description of argument `birch` of directive `@amber` from `Text 1` to `Text 2`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_directive.py::test_directive_argument_description_changed#2"],
    sdl: [
      `directive @amber(
  "Text 1"
  birch: Int
) on FIELD_DEFINITION

type CEDAR {
  cedar: String
}`,
      `directive @amber(
  "Text 2"
  birch: Int
) on FIELD_DEFINITION

type CEDAR {
  cedar: String
}`,
    ],
    expect: [["components/directives/amber/args/birch/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-008",
    title: "description `Text 1` from argument `birch` of directive `@amber`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_directive.py::test_directive_argument_description_changed#3"],
    sdl: [
      `directive @amber(
  "Text 1"
  birch: Int
) on FIELD_DEFINITION

type CEDAR {
  cedar: String
}`,
      `directive @amber(birch: Int) on FIELD_DEFINITION

type CEDAR {
  cedar: String
}`,
    ],
    expect: [["components/directives/amber/args/birch/description", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-009",
    title: "type of argument `birch` of directive `@amber` from `Int` to `Float`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_directive.py::test_directive_argument_type_changed"],
    sdl: [
      `directive @amber(birch: Int) on FIELD_DEFINITION

type CEDAR {
  cedar: String
}`,
      `directive @amber(birch: Float) on FIELD_DEFINITION

type CEDAR {
  cedar: String
}`,
    ],
    expect: [["components/directives/amber/args/birch/type", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-010",
    title: "default value of argument `birch` of directive `@amber` from `100` to `0`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_directive.py::test_directive_default_value_changed"],
    sdl: [
      `directive @amber(birch: Int = 100) on FIELD_DEFINITION

type CEDAR {
  cedar: String
}`,
      `directive @amber(birch: Int = 0) on FIELD_DEFINITION

type CEDAR {
  cedar: String
}`,
    ],
    expect: [["components/directives/amber/args/birch/default", "replace", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-011",
    title: "description `Text 1` to directive `@amber`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_directive.py::test_directive_description_changed"],
    sdl: [
      `directive @amber on FIELD

type BIRCH {
  birch: String
}`,
      `"Text 1"
directive @amber on FIELD

type BIRCH {
  birch: String
}`,
    ],
    expect: [["components/directives/amber/description", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-012",
    title: "description of directive `@amber` from `Text 1` to `Text 2`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_directive.py::test_directive_description_changed#2"],
    sdl: [
      `"Text 1"
directive @amber on FIELD

type BIRCH {
  birch: String
}`,
      `"Text 2"
directive @amber on FIELD

type BIRCH {
  birch: String
}`,
    ],
    expect: [["components/directives/amber/description", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-013",
    title: "description `Text 1` from directive `@amber`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_directive.py::test_directive_description_changed#3"],
    sdl: [
      `"Text 1"
directive @amber on FIELD

type BIRCH {
  birch: String
}`,
      `directive @amber on FIELD

type BIRCH {
  birch: String
}`,
    ],
    expect: [["components/directives/amber/description", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-014",
    title: "location `FIELD` to directive `@amber`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_directive.py::test_directive_location_added_and_removed"],
    sdl: [
      `directive @amber on FIELD_DEFINITION

type BIRCH {
  birch: String
}`,
      `directive @amber on FIELD_DEFINITION | FIELD

type BIRCH {
  birch: String
}`,
    ],
    expect: [["components/directives/amber/locations/1", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-015",
    title: "location `FIELD` from directive `@amber`",
    covers: ["cmx:ambro17-gsd:tests/diff/test_directive.py::test_directive_location_added_and_removed#2"],
    sdl: [
      `directive @amber on FIELD_DEFINITION | FIELD

type BIRCH {
  birch: String
}`,
      `directive @amber on FIELD_DEFINITION

type BIRCH {
  birch: String
}`,
    ],
    expect: [["components/directives/amber/locations/1", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-016",
    title: "argument `url` of directive `@amber` on the schema from `Text 1` to `Text 3`",
    covers: [
      "cmx:fork:test/graphapi.synthetic.test.ts::GraphAPI federation and synthetic definitions classifies schema-level @link directive argument updates as annotation",
    ],
    sdl: [
      `directive @amber(url: String, birch: [String]) repeatable on SCHEMA

extend schema @amber(url: "Text 1", birch: ["Text 2"])

type Query {
  cedar: String
}`,
      `directive @amber(url: String, birch: [String]) repeatable on SCHEMA

extend schema @amber(url: "Text 3", birch: ["Text 2"])

type Query {
  cedar: String
}`,
    ],
    expect: [["directives/0/meta/url", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-017",
    title: "item [1] `Text 3` of cedar.directives[0].meta.birch in type `Query` from `Text 2` to `Text 3`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > argument values > changed nested value is reported",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_REMOVED",
    ],
    sdl: [
      `directive @amber(birch: [String]) on FIELD_DEFINITION

type Query {
  cedar: String @amber(birch: ["Text 1", "Text 2"])
}`,
      `directive @amber(birch: [String]) on FIELD_DEFINITION

type Query {
  cedar: String @amber(birch: ["Text 1", "Text 3"])
}`,
    ],
    expect: [["queries/cedar/directives/0/meta/birch/1", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-018",
    title: "no change",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > argument values > identical arguments report no change",
    ],
    sdl: [
      `directive @amber(birch: Int, cedar: [String]) on FIELD_DEFINITION

type Query {
  delta: String @amber(birch: 1, cedar: ["Text 1", "Text 2"])
}`,
      `directive @amber(birch: Int, cedar: [String]) on FIELD_DEFINITION

type Query {
  delta: String @amber(birch: 1, cedar: ["Text 1", "Text 2"])
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-019",
    title: "no change",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > argument values > reordered arguments report no change",
    ],
    sdl: [
      `directive @amber(birch: Int, cedar: String, delta: [String]) on FIELD_DEFINITION

type Query {
  ember: String @amber(birch: 1, cedar: "Text 1")
}`,
      `directive @amber(birch: Int, cedar: String, delta: [String]) on FIELD_DEFINITION

type Query {
  ember: String @amber(cedar: "Text 1", birch: 1)
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-020",
    title: "directive `@amber` to argument `cedar` of field `Birch.cedar`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > argument-definition directives > added directive",
      "gi:DIRECTIVE_USAGE_ARGUMENT_DEFINITION_ADDED",
    ],
    sdl: [
      `directive @amber on ARGUMENT_DEFINITION

type Birch {
  cedar(cedar: String): String
}`,
      `directive @amber on ARGUMENT_DEFINITION

type Birch {
  cedar(cedar: String @amber): String
}`,
    ],
    expect: [["components/objects/Birch/methods/cedar/args/cedar/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-021",
    title: "directive `@amber` from argument `cedar` of field `Birch.cedar`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > argument-definition directives > removed directive",
      "gi:DIRECTIVE_USAGE_ARGUMENT_DEFINITION_REMOVED",
    ],
    sdl: [
      `directive @amber on ARGUMENT_DEFINITION

type Birch {
  cedar(cedar: String @amber): String
}`,
      `directive @amber on ARGUMENT_DEFINITION

type Birch {
  cedar(cedar: String): String
}`,
    ],
    expect: [["components/objects/Birch/methods/cedar/args/cedar/directives", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-022",
    title: "directive `@amber` to enum `cedar`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > enum-level directives > added directive",
      "gi:DIRECTIVE_USAGE_ENUM_ADDED",
    ],
    sdl: [
      `directive @amber on ENUM

type Query {
  birch: String
}

enum cedar {
  DELTA
}`,
      `directive @amber on ENUM

type Query {
  birch: String
}

enum cedar @amber {
  DELTA
}`,
    ],
    expect: [["components/enums/cedar/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-023",
    title: "directive `@amber` from enum `cedar`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > enum-level directives > removed directive",
      "gi:DIRECTIVE_USAGE_ENUM_REMOVED",
    ],
    sdl: [
      `directive @amber on ENUM

type Query {
  birch: String
}

enum cedar @amber {
  DELTA
}`,
      `directive @amber on ENUM

type Query {
  birch: String
}

enum cedar {
  DELTA
}`,
    ],
    expect: [["components/enums/cedar/directives", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-024",
    title: "directive `@amber` to enum value `cedar.DELTA`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > enum-value-level directives > added directive",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > enum-value-level directives > removed directive",
      "gi:DIRECTIVE_USAGE_ENUM_VALUE_ADDED",
    ],
    sdl: [
      `directive @amber on ENUM_VALUE

type Query {
  birch: String
}

enum cedar {
  DELTA
}`,
      `directive @amber on ENUM_VALUE

type Query {
  birch: String
}

enum cedar {
  DELTA @amber
}`,
    ],
    expect: [["components/enums/cedar/values/DELTA/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-025",
    title: "directive `@amber` to field `Query.birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > field-level directives > added directive",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_ADDED",
    ],
    sdl: [
      `directive @amber on FIELD_DEFINITION

type Query {
  birch: String
}`,
      `directive @amber on FIELD_DEFINITION

type Query {
  birch: String @amber
}`,
    ],
    expect: [["queries/birch/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-026",
    title: "field `cedar` to type `Query` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > field-level directives > added directive on added field",
      "gi:DIRECTIVE_ADDED",
      "gi:DIRECTIVE_LOCATION_ADDED",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_ADDED",
      "gi:FIELD_ADDED",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `directive @birch on FIELD_DEFINITION

type Query {
  amber: String
  cedar: String @birch
}`,
    ],
    expect: [
      ["queries/cedar", "add", "N", 1],
      ["components/directives/birch", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-027",
    title: "directive `@oneOf` to field `Query.amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > field-level directives > added oneOf directive",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_ADDED",
    ],
    notes: ["RC-TOOL-gi-oneOf-by-name"],
    sdl: [
      `directive @oneOf on FIELD_DEFINITION

type Query {
  amber: String
}`,
      `directive @oneOf on FIELD_DEFINITION

type Query {
  amber: String @oneOf
}`,
    ],
    expect: [["queries/amber/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-028",
    title: "directive `@amber` from field `Query.birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > field-level directives > removed directive",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > introspected schema vs SDL schema > SDL old schema vs introspected new schema reports no removed directive usages",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_REMOVED",
    ],
    notes: ["RC-HARNESS-gi-introspection"],
    sdl: [
      `directive @amber on FIELD_DEFINITION

type Query {
  birch: String @amber
}`,
      `directive @amber on FIELD_DEFINITION

type Query {
  birch: String
}`,
    ],
    expect: [["queries/birch/directives", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-029",
    title: "directive `@oneOf` from field `Query.amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > field-level directives > removed oneOf directive",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_REMOVED",
    ],
    sdl: [
      `directive @oneOf on FIELD_DEFINITION

type Query {
  amber: String @oneOf
}`,
      `directive @oneOf on FIELD_DEFINITION

type Query {
  amber: String
}`,
    ],
    expect: [["queries/amber/directives", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-030",
    title: "directive `@amber` to input field `Birch.cedar`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > input-field-level directives > added directive",
      "gi:DIRECTIVE_USAGE_INPUT_FIELD_DEFINITION_ADDED",
    ],
    sdl: [
      `directive @amber on INPUT_FIELD_DEFINITION

input Birch {
  cedar: String
}`,
      `directive @amber on INPUT_FIELD_DEFINITION

input Birch {
  cedar: String @amber
}`,
    ],
    expect: [["components/inputObjects/Birch/properties/cedar/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-031",
    title: "directive `@amber` from input field `Birch.cedar`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > input-field-level directives > removed directive",
      "gi:DIRECTIVE_USAGE_INPUT_FIELD_DEFINITION_REMOVED",
    ],
    sdl: [
      `directive @amber on INPUT_FIELD_DEFINITION

input Birch {
  cedar: String @amber
}`,
      `directive @amber on INPUT_FIELD_DEFINITION

input Birch {
  cedar: String
}`,
    ],
    expect: [["components/inputObjects/Birch/properties/cedar/directives", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-032",
    title: "directive `@amber` to input type `Birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > input-object-level directives > added directive",
      "gi:DIRECTIVE_USAGE_INPUT_OBJECT_ADDED",
    ],
    sdl: [
      `directive @amber on INPUT_OBJECT

input Birch {
  cedar: String
}`,
      `directive @amber on INPUT_OBJECT

input Birch @amber {
  cedar: String
}`,
    ],
    expect: [["components/inputObjects/Birch/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-033",
    title: "directive `@amber` from input type `Birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > input-object-level directives > removed directive",
      "gi:DIRECTIVE_USAGE_INPUT_OBJECT_REMOVED",
    ],
    sdl: [
      `directive @amber on INPUT_OBJECT

input Birch @amber {
  cedar: String
}`,
      `directive @amber on INPUT_OBJECT

input Birch {
  cedar: String
}`,
    ],
    expect: [["components/inputObjects/Birch/directives", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-034",
    title: "directive `@amber` to interface `Birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > interface-level directives > added directive",
      "gi:DIRECTIVE_USAGE_INTERFACE_ADDED",
    ],
    sdl: [
      `directive @amber on INTERFACE

interface Birch {
  cedar: String
}`,
      `directive @amber on INTERFACE

interface Birch @amber {
  cedar: String
}`,
    ],
    expect: [["components/interfaces/Birch/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-035",
    title: "directive `@amber` from interface `Birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > interface-level directives > removed directive",
      "gi:DIRECTIVE_USAGE_INTERFACE_REMOVED",
    ],
    sdl: [
      `directive @amber on INTERFACE

interface Birch @amber {
  cedar: String
}`,
      `directive @amber on INTERFACE

interface Birch {
  cedar: String
}`,
    ],
    expect: [["components/interfaces/Birch/directives", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-036",
    title: "no change",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > introspected schema vs SDL schema > built-in @deprecated on a field is not reported as added",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > introspected schema vs SDL schema > onWarning is called once when directive usages were not compared",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > introspected schema vs SDL schema > onWarning is not called and nothing is reported when both schemas are introspection-built",
    ],
    sdl: [
      `type Query {
  amber: String @deprecated(reason: "Text 1")
}`,
      `type Query {
  amber: String @deprecated(reason: "Text 1")
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-037",
    title: "directive `@amber` to scalar `Birch` (+4 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > introspected schema vs SDL schema > custom directives on enum values, input fields, arguments, unions and scalars are not reported",
    ],
    notes: ["RC-HARNESS-gi-introspection"],
    sdl: [
      `directive @amber on ENUM_VALUE | INPUT_FIELD_DEFINITION | ARGUMENT_DEFINITION | UNION | SCALAR

scalar Birch

union CEDAR

type DELTA {
  delta(ember: String): String
}

enum FABLE {
  GARNET
}

input HARBOR {
  indigo: String
}

type Query`,
      `directive @amber on ENUM_VALUE | INPUT_FIELD_DEFINITION | ARGUMENT_DEFINITION | UNION | SCALAR

scalar Birch @amber

union CEDAR @amber

type DELTA {
  delta(ember: String @amber): String
}

enum FABLE {
  GARNET @amber
}

input HARBOR {
  indigo: String @amber
}

type Query`,
    ],
    expect: [
      ["components/scalars/Birch/directives", "add", "A", 1],
      ["components/unions/CEDAR/directives", "add", "A", 1],
      ["components/objects/DELTA/methods/delta/args/ember/directives", "add", "A", 1],
      ["components/enums/FABLE/values/GARNET/directives", "add", "A", 1],
      ["components/inputObjects/HARBOR/properties/indigo/directives", "add", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-038",
    title: "directives `@amber`, `@birch` from the schema",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > introspected schema vs SDL schema > schema and extension directives are not compared against an introspected schema",
    ],
    notes: ["RC-HARNESS-gi-introspection"],
    sdl: [
      `directive @amber on SCHEMA

directive @birch on SCHEMA

schema @amber {
  query: Query
}

extend schema @birch

type Query {
  cedar: String
}`,
      `directive @amber on SCHEMA

directive @birch on SCHEMA

type Query {
  cedar: String
}`,
    ],
    expect: [["directives", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-039",
    title: "directive `@amber` to object type `Birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > object-level directives > added directive",
      "gi:DIRECTIVE_USAGE_OBJECT_ADDED",
    ],
    sdl: [
      `directive @amber on OBJECT

type Birch {
  cedar: String
}`,
      `directive @amber on OBJECT

type Birch @amber {
  cedar: String
}`,
    ],
    expect: [["components/objects/Birch/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-040",
    title: "directive `@amber` from object type `Birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > object-level directives > removed directive",
      "gi:DIRECTIVE_USAGE_OBJECT_REMOVED",
    ],
    sdl: [
      `directive @amber on OBJECT

type Birch @amber {
  cedar: String
}`,
      `directive @amber on OBJECT

type Birch {
  cedar: String
}`,
    ],
    expect: [["components/objects/Birch/directives", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-041",
    title: 'directives `@amber`, `@amber(birch: "Text 1")`, `@amber` to field `Query.cedar`',
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > repeatable directives > adding multiple times",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_ADDED",
    ],
    sdl: [
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION

type Query {
  cedar: String
}`,
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION

type Query {
  cedar: String @amber @amber(birch: "Text 1") @amber
}`,
    ],
    expect: [["queries/cedar/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-042",
    title: 'directive `@amber(birch: "Text 2")` to field `Query.cedar`',
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > repeatable directives > adding with different args",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_ADDED",
    ],
    sdl: [
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION

type Query {
  cedar: String @amber(birch: "Text 1")
}`,
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION

type Query {
  cedar: String @amber(birch: "Text 1") @amber(birch: "Text 2")
}`,
    ],
    expect: [["queries/cedar/directives/1", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-043",
    title: "directive `@amber` to field `Query.cedar`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > repeatable directives > adding with no args",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_ADDED",
    ],
    sdl: [
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION

type Query {
  cedar: String @amber
}`,
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION

type Query {
  cedar: String @amber @amber
}`,
    ],
    expect: [["queries/cedar/directives/1", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-044",
    title: "argument `birch` of directive `@amber` on field `Query.cedar` from `Text 1` to `Text 2`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > repeatable directives > changing arguments of the second usage",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_REMOVED",
    ],
    sdl: [
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION

type Query {
  cedar: String @amber @amber(birch: "Text 1")
}`,
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION

type Query {
  cedar: String @amber @amber(birch: "Text 2")
}`,
    ],
    expect: [["queries/cedar/directives/1/meta/birch", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-045",
    title: 'directive `@amber(birch: "Text 1")` from field `Query.cedar` (+1 more)',
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > repeatable directives > removing in from beginning and end",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_REMOVED",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_REMOVED",
    ],
    sdl: [
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION

type Query {
  cedar: String @amber(birch: "Text 1") @amber(birch: "Text 2") @amber(birch: "Text 3")
}`,
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION

type Query {
  cedar: String @amber(birch: "Text 2")
}`,
    ],
    expect: [
      ["queries/cedar/directives/0", "remove", "A", 1],
      ["queries/cedar/directives/2", "remove", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-046",
    title: 'directive `@amber(birch: "Text 2")` from field `Query.cedar`',
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > repeatable directives > removing with different args",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_REMOVED",
    ],
    sdl: [
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION

type Query {
  cedar: String @amber(birch: "Text 1") @amber(birch: "Text 2")
}`,
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION

type Query {
  cedar: String @amber(birch: "Text 1")
}`,
    ],
    expect: [["queries/cedar/directives/1", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-047",
    title: "directive `@amber` from field `Query.cedar`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > repeatable directives > removing with no args",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_REMOVED",
    ],
    sdl: [
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION

type Query {
  cedar: String @amber @amber
}`,
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION

type Query {
  cedar: String @amber
}`,
    ],
    expect: [["queries/cedar/directives/1", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-048",
    title: "directive `@amber` to scalar `Birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > scalar-level directives > added directive",
      "gi:DIRECTIVE_USAGE_SCALAR_ADDED",
    ],
    sdl: [
      `directive @amber on SCALAR

scalar Birch`,
      `directive @amber on SCALAR

scalar Birch @amber`,
    ],
    expect: [["components/scalars/Birch/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-049",
    title: "directive `@amber` from scalar `Birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > scalar-level directives > removed directive",
      "gi:DIRECTIVE_USAGE_SCALAR_REMOVED",
    ],
    sdl: [
      `directive @amber on SCALAR

scalar Birch @amber`,
      `directive @amber on SCALAR

scalar Birch`,
    ],
    expect: [["components/scalars/Birch/directives", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-050",
    title: "directive `@amber` to the schema",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > schema directives > added directive",
      "gi:DIRECTIVE_USAGE_SCHEMA_ADDED",
    ],
    sdl: [
      `directive @amber on SCHEMA

schema {
  query: Birch
}

type Birch {
  cedar(cedar: String): String
}`,
      `directive @amber on SCHEMA

schema @amber {
  query: Birch
}

type Birch {
  cedar(cedar: String): String
}`,
    ],
    expect: [["directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-051",
    title: "directive `@amber` from the schema",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > schema directives > removed directive",
      "gi:DIRECTIVE_USAGE_SCHEMA_REMOVED",
    ],
    sdl: [
      `directive @amber on SCHEMA

schema @amber {
  query: Birch
}

type Birch {
  cedar(cedar: String): String
}`,
      `directive @amber on SCHEMA

schema {
  query: Birch
}

type Birch {
  cedar(cedar: String): String
}`,
    ],
    expect: [["directives", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-052",
    title: "directive `@amber` to union `Cedar`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > union-level directives > added directive",
      "gi:DIRECTIVE_USAGE_UNION_MEMBER_ADDED",
    ],
    sdl: [
      `directive @amber on UNION

type BIRCH {
  birch: String!
}

union Cedar`,
      `directive @amber on UNION

type BIRCH {
  birch: String!
}

union Cedar @amber`,
    ],
    expect: [["components/unions/Cedar/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-053",
    title: "directive `@oneOf` to union `Birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > union-level directives > added oneOf directive",
      "gi:DIRECTIVE_USAGE_UNION_MEMBER_ADDED",
    ],
    notes: ["RC-TOOL-gi-oneOf-by-name"],
    sdl: [
      `directive @oneOf on UNION

type AMBER {
  amber: String!
}

union Birch`,
      `directive @oneOf on UNION

type AMBER {
  amber: String!
}

union Birch @oneOf`,
    ],
    expect: [["components/unions/Birch/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-054",
    title: "directive `@amber` from union `Cedar`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > union-level directives > remove directive",
      "gi:DIRECTIVE_USAGE_UNION_MEMBER_REMOVED",
    ],
    sdl: [
      `directive @amber on UNION

type BIRCH {
  birch: String!
}

union Cedar @amber`,
      `directive @amber on UNION

type BIRCH {
  birch: String!
}

union Cedar`,
    ],
    expect: [["components/unions/Cedar/directives", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-055",
    title: "directive `@oneOf` from union `Birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive-usage.test.ts::directive-usage > union-level directives > removed oneOf directive",
      "gi:DIRECTIVE_USAGE_UNION_MEMBER_REMOVED",
    ],
    sdl: [
      `directive @oneOf on UNION

type AMBER {
  amber: String!
}

union Birch @oneOf`,
      `directive @oneOf on UNION

type AMBER {
  amber: String!
}

union Birch`,
    ],
    expect: [["components/unions/Birch/directives", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-056",
    title: "directive `@cedar`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive.test.ts::directive > added",
      "gi:DIRECTIVE_ADDED",
      "gi:DIRECTIVE_LOCATION_ADDED",
    ],
    sdl: [
      `type Amber {
  birch: String
}`,
      `directive @cedar on FIELD

type Amber {
  birch: String
}`,
    ],
    expect: [["components/directives/cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-057",
    title: "argument `ember` to directive `@amber` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive.test.ts::directive > arguments > added",
      "gi:DIRECTIVE_ARGUMENT_ADDED",
    ],
    sdl: [
      `directive @amber on FIELD

directive @birch on FIELD

type Cedar {
  delta: String
}`,
      `directive @amber(ember: String) on FIELD

directive @birch(ember: String!) on FIELD

type Cedar {
  delta: String
}`,
    ],
    expect: [
      ["components/directives/amber/args/ember", "add", "N", 1],
      ["components/directives/birch/args/ember", "add", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-058",
    title: "argument `cedar` to directive `@amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive.test.ts::directive > arguments > added non-nullable with default value",
      "gi:DIRECTIVE_ARGUMENT_ADDED",
    ],
    notes: ["RC-CONV-gql-default-removed-non-null"],
    sdl: [
      `directive @amber on FIELD

type Query {
  birch: Int
}`,
      `directive @amber(cedar: Int! = 1) on FIELD

type Query {
  birch: Int
}`,
    ],
    expect: [["components/directives/amber/args/cedar", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-059",
    title: "argument `cedar` to directive `@amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive.test.ts::directive > arguments > added nullable with default value",
      "gi:DIRECTIVE_ARGUMENT_ADDED",
    ],
    sdl: [
      `directive @amber on FIELD

type Query {
  birch: Int
}`,
      `directive @amber(cedar: Int = 1) on FIELD

type Query {
  birch: Int
}`,
    ],
    expect: [["components/directives/amber/args/cedar", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-060",
    title: "directive `@birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive.test.ts::directive > arguments > added to a new directive",
      "gi:DIRECTIVE_ADDED",
      "gi:DIRECTIVE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_LOCATION_ADDED",
    ],
    sdl: [
      `type Query {
  amber: Int
}`,
      `directive @birch(cedar: Int!) on FIELD

type Query {
  amber: Int
}`,
    ],
    expect: [["components/directives/birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-061",
    title: "type of argument `birch` of directive `@amber` from `String` to `Int` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive.test.ts::directive > arguments > changed",
      "gi:DIRECTIVE_ARGUMENT_TYPE_CHANGED",
    ],
    sdl: [
      `directive @amber(birch: String) on FIELD

directive @cedar(birch: String!) on FIELD

directive @delta(birch: String) on FIELD

type Ember {
  fable: String
}`,
      `directive @amber(birch: Int) on FIELD

directive @cedar(birch: String) on FIELD

directive @delta(birch: String!) on FIELD

type Ember {
  fable: String
}`,
    ],
    expect: [
      ["components/directives/amber/args/birch/type", "replace", "B", 1],
      ["components/directives/cedar/args/birch/nonNull", "remove", "N", 1],
      ["components/directives/delta/args/birch/nonNull", "add", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-062",
    title: "no change",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive.test.ts::directive > arguments > detects changed programmatic defaults",
      "gi:DIRECTIVE_ARGUMENT_DEFAULT_VALUE_CHANGED",
    ],
    notes: ["RC-HARNESS-gi-programmatic-default"],
    sdl: [
      `directive @amber(birch: Int) on FIELD

type Query {
  cedar: String
}`,
      `directive @amber(birch: Int) on FIELD

type Query {
  cedar: String
}`,
    ],
    expect: [],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-063",
    title: "argument `birch` from directive `@amber` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive.test.ts::directive > arguments > removed",
      "gi:DIRECTIVE_ARGUMENT_REMOVED",
    ],
    sdl: [
      `directive @amber(birch: String) on FIELD

directive @cedar(birch: String!) on FIELD

type Delta {
  ember: String
}`,
      `directive @amber on FIELD

directive @cedar on FIELD

type Delta {
  ember: String
}`,
    ],
    expect: [
      ["components/directives/amber/args/birch", "remove", "B", 1],
      ["components/directives/cedar/args/birch", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-064",
    title: "default value of argument `birch` of directive `@amber` from `Text 1` to `Text 4` (+4 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive.test.ts::directive > default value",
      "gi:DIRECTIVE_ARGUMENT_DEFAULT_VALUE_CHANGED",
    ],
    notes: ["RC-CONV-gql-default-removed-non-null"],
    sdl: [
      `directive @amber(birch: String! = "Text 1") on FIELD

directive @cedar(birch: String) on FIELD

directive @delta(birch: String!) on FIELD

directive @ember(birch: String! = "Text 2") on FIELD

directive @fable(birch: String = "Text 3") on FIELD

type Garnet {
  harbor: String
}`,
      `directive @amber(birch: String! = "Text 4") on FIELD

directive @cedar(birch: String = "Text 5") on FIELD

directive @delta(birch: String! = "Text 6") on FIELD

directive @ember(birch: String!) on FIELD

directive @fable(birch: String) on FIELD

type Garnet {
  harbor: String
}`,
    ],
    expect: [
      ["components/directives/amber/args/birch/default", "replace", "R", 1],
      ["components/directives/cedar/args/birch/default", "add", "R", 1],
      ["components/directives/delta/args/birch/default", "add", "N", 1],
      ["components/directives/ember/args/birch/default", "remove", "B", 1],
      ["components/directives/fable/args/birch/default", "remove", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-065",
    title: "description of directive `@amber` from `Text 1` to `Text 3` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive.test.ts::directive > description",
      "gi:DIRECTIVE_DESCRIPTION_CHANGED",
    ],
    sdl: [
      `"Text 1"
directive @amber on FIELD

directive @birch on FIELD

"Text 2"
directive @cedar on FIELD

type Delta {
  ember: String
}`,
      `"Text 3"
directive @amber on FIELD

"Text 4"
directive @birch on FIELD

directive @cedar on FIELD

type Delta {
  ember: String
}`,
    ],
    expect: [
      ["components/directives/amber/description", "replace", "A", 1],
      ["components/directives/birch/description", "add", "A", 1],
      ["components/directives/cedar/description", "remove", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-066",
    title: "location `ENUM_VALUE` to directive `@amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive.test.ts::directive > location > added",
      "gi:DIRECTIVE_LOCATION_ADDED",
    ],
    sdl: [
      `directive @amber on FIELD

type Birch {
  cedar: String
}`,
      `directive @amber on FIELD | ENUM_VALUE

type Birch {
  cedar: String
}`,
    ],
    expect: [["components/directives/amber/locations/1", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-067",
    title: "location `ENUM_VALUE` from directive `@amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive.test.ts::directive > location > removed",
      "gi:DIRECTIVE_LOCATION_REMOVED",
    ],
    sdl: [
      `directive @amber on FIELD | ENUM_VALUE

type Birch {
  cedar: String
}`,
      `directive @amber on FIELD

type Birch {
  cedar: String
}`,
    ],
    expect: [["components/directives/amber/locations/1", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-068",
    title: "directive `@amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive.test.ts::directive > removed",
      "gi:DIRECTIVE_REMOVED",
    ],
    sdl: [
      `directive @amber on FIELD

type Birch {
  cedar: String
}`,
      `type Birch {
  cedar: String
}`,
    ],
    expect: [["components/directives/amber", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-069",
    title: "repeatable status to directive `@amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive.test.ts::directive > repeatable > added",
      "gi:DIRECTIVE_REPEATABLE_ADDED",
    ],
    sdl: [
      `directive @amber on FIELD

type Birch {
  cedar: String
}`,
      `directive @amber repeatable on FIELD

type Birch {
  cedar: String
}`,
    ],
    expect: [["components/directives/amber/repeatable", "replace", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-070",
    title: 'directive `@amber(amber: "Text 2")` to object type `Birch` (+2 more)',
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive.test.ts::directive > repeatable > complex remove",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_REMOVED",
      "gi:DIRECTIVE_USAGE_OBJECT_ADDED",
    ],
    sdl: [
      `directive @amber(amber: String!) repeatable on OBJECT

type Birch @amber(amber: "Text 1") {
  cedar: Int!
}`,
      `directive @amber(amber: String!) repeatable on OBJECT

type Birch @amber(amber: "Text 2") @amber(amber: "Text 1") @amber(amber: "Text 3") @amber(amber: "Text 4") {
  cedar: Int!
}`,
    ],
    expect: [
      ["components/objects/Birch/directives/0", "add", "A", 1],
      ["components/objects/Birch/directives/2", "add", "A", 1],
      ["components/objects/Birch/directives/3", "add", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-071",
    title: "repeatable status from directive `@amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/directive.test.ts::directive > repeatable > removed",
      "gi:DIRECTIVE_REPEATABLE_REMOVED",
    ],
    notes: ["RC-CONV-gql-repeatable-removed"],
    sdl: [
      `directive @amber repeatable on FIELD

type Birch {
  cedar: String
}`,
      `directive @amber on FIELD

type Birch {
  cedar: String
}`,
    ],
    expect: [["components/directives/amber/repeatable", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-072",
    title: "argument `birch` of directive `@amber` on field `Query.cedar` from `Text 2` to `Text 3`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > unchanged field detection > detects a changed %s [3]",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_REMOVED",
    ],
    sdl: [
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION | ARGUMENT_DEFINITION

type Query {
  cedar(
    "Text 1"
    delta: Int = 1
  ): String @amber(birch: "Text 2")
}`,
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION | ARGUMENT_DEFINITION

type Query {
  cedar(
    "Text 1"
    delta: Int = 1
  ): String @amber(birch: "Text 3")
}`,
    ],
    expect: [["queries/cedar/directives/0/meta/birch", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-073",
    title: "directive `@amber` to field `Query.cedar`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > unchanged field detection > detects a changed %s [4]",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_ADDED",
    ],
    sdl: [
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION | ARGUMENT_DEFINITION

type Query {
  cedar(
    "Text 1"
    delta: Int = 1
  ): String @amber(birch: "Text 2")
}`,
      `directive @amber(birch: String) repeatable on FIELD_DEFINITION | ARGUMENT_DEFINITION

type Query {
  cedar(
    "Text 1"
    delta: Int = 1
  ): String @amber(birch: "Text 2") @amber
}`,
    ],
    expect: [["queries/cedar/directives/1", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-074",
    title:
      "argument `birch` of directive `@amber` on argument `delta` of field `Query.cedar` from `Text 2` to `Text 3`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/object.test.ts::object > unchanged field detection > detects a changed %s [8]",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_REMOVED",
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
    delta: Int = 1 @amber(birch: "Text 3")
  ): String
}`,
    ],
    expect: [["queries/cedar/args/delta/directives/0/meta/birch", "replace", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-075",
    title: "directive `@birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > added argument / location / description on new directive",
      "gi:DIRECTIVE_ADDED",
    ],
    sdl: [
      `scalar AMBER`,
      `scalar AMBER

directive @birch(reason: String) on UNION | FIELD_DEFINITION`,
    ],
    expect: [["components/directives/birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-076",
    title: "object type `Cedar` (+2 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > added type / directive / directive argument on new union",
      "gi:DIRECTIVE_ADDED",
      "gi:TYPE_ADDED",
    ],
    sdl: [
      `scalar AMBER`,
      `scalar AMBER

directive @birch(reason: String) on UNION

type Cedar {
  amber: String!
}

union Delta @birch(reason: "Text 1") = Cedar`,
    ],
    expect: [
      ["components/objects/Cedar", "add", "N", 1],
      ["components/unions/Delta", "add", "N", 1],
      ["components/directives/birch", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-077",
    title: "location `FIELD_DEFINITION` from directive `@amber` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > location removed from an existing directive that gained a location",
      "gi:DIRECTIVE_LOCATION_ADDED",
      "gi:DIRECTIVE_LOCATION_REMOVED",
    ],
    sdl: [
      `directive @amber on FIELD_DEFINITION

type Query {
  birch: String
}`,
      `directive @amber on OBJECT

type Query {
  birch: String
}`,
    ],
    expect: [
      ["components/directives/amber/locations/0", "remove", "B", 1],
      ["components/directives/amber/locations/0", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-078",
    title: "field `amber` from type `Query` (+15 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > skipping nested additions > produces the same result as filtering afterwards (%s) [1]",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > skipping nested additions > produces the same result as filtering afterwards (%s) [1]#2",
      "gi:DIRECTIVE_ADDED",
      "gi:DIRECTIVE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_LOCATION_ADDED",
      "gi:DIRECTIVE_REPEATABLE_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_ENUM_ADDED",
      "gi:DIRECTIVE_USAGE_ENUM_VALUE_ADDED",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_ADDED",
      "gi:DIRECTIVE_USAGE_INPUT_FIELD_DEFINITION_ADDED",
      "gi:DIRECTIVE_USAGE_INPUT_OBJECT_ADDED",
      "gi:DIRECTIVE_USAGE_INTERFACE_ADDED",
      "gi:DIRECTIVE_USAGE_OBJECT_ADDED",
      "gi:DIRECTIVE_USAGE_SCHEMA_ADDED",
      "gi:FIELD_ADDED",
      "gi:FIELD_REMOVED",
      "gi:OBJECT_TYPE_INTERFACE_ADDED",
      "gi:TYPE_ADDED",
      "gi:TYPE_DESCRIPTION_ADDED",
    ],
    sdl: [
      `type Query {
  amber: Int
}`,
      `schema @birch(url: "Text 1") {
  query: Query
}

directive @birch(url: String) on SCHEMA

directive @cedar(delta: String! = "Text 2" @deprecated(reason: "Text 3")) repeatable on FIELD_DEFINITION | OBJECT | INPUT_FIELD_DEFINITION | ARGUMENT_DEFINITION | ENUM_VALUE | ENUM | UNION | SCALAR | INTERFACE | INPUT_OBJECT

"Text 4"
interface EMBER @cedar(delta: "Text 5") {
  "Text 6"
  fable: ID! @cedar(delta: "Text 1") @deprecated(reason: "Text 7")
}

interface GARNET implements EMBER {
  fable: ID!
}

"Text 8"
type Query implements EMBER & GARNET @cedar(delta: "Text 8") {
  fable: ID!
  "Text 6"
  harbor(
    "Text 9"
    indigo: Int = 1 @cedar(delta: "Text 2") @deprecated(reason: "Text 10")
    jasper: Kestrel
  ): LAGOON @cedar(delta: "Text 11") @deprecated(reason: "Text 12")
}

union LAGOON @cedar(delta: "Text 13") = Query

"Text 14"
input Kestrel @cedar(delta: "Text 14") {
  "Text 1"
  maple: Int = 2 @cedar(delta: "Text 1") @deprecated(reason: "Text 4")
  nectar: NECTAR = A
}

enum NECTAR @cedar(delta: "Text 15") {
  "Text 2"
  INDIGO @cedar(delta: "Text 2") @deprecated(reason: "Text 16")
  JASPER
}

scalar ONYX @cedar(delta: "Text 17") @specifiedBy(url: "Text 13")`,
    ],
    expect: [
      ["queries/amber", "remove", "B", 1],
      ["queries/fable", "add", "N", 1],
      ["queries/harbor", "add", "N", 1],
      ["components/scalars/ONYX", "add", "N", 1],
      ["components/interfaces/EMBER", "add", "N", 1],
      ["components/interfaces/GARNET", "add", "N", 1],
      ["components/unions/LAGOON", "add", "N", 1],
      ["components/enums/NECTAR", "add", "N", 1],
      ["components/inputObjects/Kestrel", "add", "N", 1],
      ["components/directives/birch", "add", "N", 1],
      ["components/directives/cedar", "add", "N", 1],
      ["rootTypes/query/interfaces/0", "add", "R", 1],
      ["rootTypes/query/interfaces/1", "add", "R", 1],
      ["rootTypes/query/directives/0", "add", "A", 1],
      ["rootTypes/query/description", "add", "A", 1],
      ["directives", "add", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-079",
    title: 'directive `@amber(birch: "Text 1")` from field `Query.cedar` (+27 more)',
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > skipping nested additions > produces the same result as filtering afterwards (%s) [2]",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > skipping nested additions > produces the same result as filtering afterwards (%s) [2]#2",
      "gi:DIRECTIVE_ADDED",
      "gi:DIRECTIVE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_ARGUMENT_DEFAULT_VALUE_CHANGED",
      "gi:DIRECTIVE_LOCATION_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_ENUM_ADDED",
      "gi:DIRECTIVE_USAGE_ENUM_VALUE_ADDED",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_ADDED",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_REMOVED",
      "gi:DIRECTIVE_USAGE_INPUT_FIELD_DEFINITION_ADDED",
      "gi:DIRECTIVE_USAGE_INPUT_OBJECT_ADDED",
      "gi:DIRECTIVE_USAGE_INTERFACE_ADDED",
      "gi:DIRECTIVE_USAGE_OBJECT_ADDED",
      "gi:DIRECTIVE_USAGE_SCHEMA_ADDED",
      "gi:ENUM_VALUE_ADDED",
      "gi:ENUM_VALUE_DEPRECATION_REASON_ADDED",
      "gi:ENUM_VALUE_DESCRIPTION_CHANGED",
      "gi:FIELD_ADDED",
    ],
    sdl: [
      `directive @amber(birch: String!) repeatable on FIELD_DEFINITION | OBJECT

type Query {
  cedar: ID! @amber(birch: "Text 1")
}

enum DELTA {
  EMBER
}`,
      `schema @fable(url: "Text 2") {
  query: Query
}

directive @fable(url: String) on SCHEMA

directive @amber(birch: String! = "Text 3" @deprecated(reason: "Text 4")) repeatable on FIELD_DEFINITION | OBJECT | INPUT_FIELD_DEFINITION | ARGUMENT_DEFINITION | ENUM_VALUE | ENUM | UNION | SCALAR | INTERFACE | INPUT_OBJECT

"Text 5"
interface GARNET @amber(birch: "Text 6") {
  "Text 7"
  cedar: ID! @amber(birch: "Text 2") @deprecated(reason: "Text 8")
}

interface HARBOR implements GARNET {
  cedar: ID!
}

"Text 9"
type Query implements GARNET & HARBOR @amber(birch: "Text 9") {
  cedar: ID!
  "Text 7"
  indigo(
    "Text 10"
    ember: Int = 1 @amber(birch: "Text 3") @deprecated(reason: "Text 11")
    jasper: Kestrel
  ): LAGOON @amber(birch: "Text 12") @deprecated(reason: "Text 1")
}

union LAGOON @amber(birch: "Text 13") = Query

"Text 14"
input Kestrel @amber(birch: "Text 14") {
  "Text 2"
  maple: Int = 2 @amber(birch: "Text 2") @deprecated(reason: "Text 5")
  delta: DELTA = A
}

enum DELTA @amber(birch: "Text 15") {
  "Text 3"
  EMBER @amber(birch: "Text 3") @deprecated(reason: "Text 16")
  JASPER
}

scalar NECTAR @amber(birch: "Text 17") @specifiedBy(url: "Text 13")`,
    ],
    expect: [
      ["queries/cedar/directives", "remove", "A", 1],
      ["queries/indigo", "add", "N", 1],
      ["components/enums/DELTA/values/EMBER/description", "add", "A", 1],
      ["components/enums/DELTA/values/EMBER/deprecation", "add", "D", 1],
      ["components/enums/DELTA/values/EMBER/directives", "add", "A", 1],
      ["components/enums/DELTA/values/JASPER", "add", "N", 1],
      ["components/enums/DELTA/directives", "add", "A", 1],
      ["components/directives/amber/locations/2", "add", "N", 1],
      ["components/directives/amber/locations/3", "add", "N", 1],
      ["components/directives/amber/locations/4", "add", "N", 1],
      ["components/directives/amber/locations/5", "add", "N", 1],
      ["components/directives/amber/locations/6", "add", "N", 1],
      ["components/directives/amber/locations/7", "add", "N", 1],
      ["components/directives/amber/locations/8", "add", "N", 1],
      ["components/directives/amber/locations/9", "add", "N", 1],
      ["components/directives/amber/args/birch/deprecation", "add", "D", 1],
      ["components/directives/amber/args/birch/default", "add", "N", 1],
      ["components/directives/fable", "add", "N", 1],
      ["components/scalars/NECTAR", "add", "N", 1],
      ["components/interfaces/GARNET", "add", "N", 1],
      ["components/interfaces/HARBOR", "add", "N", 1],
      ["components/unions/LAGOON", "add", "N", 1],
      ["components/inputObjects/Kestrel", "add", "N", 1],
      ["rootTypes/query/interfaces/0", "add", "R", 1],
      ["rootTypes/query/interfaces/1", "add", "R", 1],
      ["rootTypes/query/directives/0", "add", "A", 1],
      ["rootTypes/query/description", "add", "A", 1],
      ["directives", "add", "A", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-080",
    title: 'directive `@amber(url: "Text 1")` from the schema (+15 more)',
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > skipping nested additions > produces the same result as filtering afterwards (%s) [3]",
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > skipping nested additions > produces the same result as filtering afterwards (%s) [3]#2",
      "gi:DIRECTIVE_REMOVED",
      "gi:DIRECTIVE_USAGE_OBJECT_REMOVED",
      "gi:DIRECTIVE_USAGE_SCHEMA_REMOVED",
      "gi:FIELD_ADDED",
      "gi:FIELD_REMOVED",
      "gi:OBJECT_TYPE_INTERFACE_REMOVED",
      "gi:TYPE_DESCRIPTION_REMOVED",
      "gi:TYPE_REMOVED",
    ],
    sdl: [
      `schema @amber(url: "Text 1") {
  query: Query
}

directive @amber(url: String) on SCHEMA

directive @birch(cedar: String! = "Text 2" @deprecated(reason: "Text 3")) repeatable on FIELD_DEFINITION | OBJECT | INPUT_FIELD_DEFINITION | ARGUMENT_DEFINITION | ENUM_VALUE | ENUM | UNION | SCALAR | INTERFACE | INPUT_OBJECT

"Text 4"
interface DELTA @birch(cedar: "Text 5") {
  "Text 6"
  ember: ID! @birch(cedar: "Text 1") @deprecated(reason: "Text 7")
}

interface FABLE implements DELTA {
  ember: ID!
}

"Text 8"
type Query implements DELTA & FABLE @birch(cedar: "Text 8") {
  ember: ID!
  "Text 6"
  garnet(
    "Text 9"
    harbor: Int = 1 @birch(cedar: "Text 2") @deprecated(reason: "Text 10")
    indigo: Jasper
  ): KESTREL @birch(cedar: "Text 11") @deprecated(reason: "Text 12")
}

union KESTREL @birch(cedar: "Text 13") = Query

"Text 14"
input Jasper @birch(cedar: "Text 14") {
  "Text 1"
  lagoon: Int = 2 @birch(cedar: "Text 1") @deprecated(reason: "Text 4")
  maple: MAPLE = A
}

enum MAPLE @birch(cedar: "Text 15") {
  "Text 2"
  HARBOR @birch(cedar: "Text 2") @deprecated(reason: "Text 16")
  INDIGO
}

scalar NECTAR @birch(cedar: "Text 17") @specifiedBy(url: "Text 13")`,
      `type Query {
  onyx: Int
}`,
    ],
    expect: [
      ["directives", "remove", "A", 1],
      ["rootTypes/query/description", "remove", "A", 1],
      ["rootTypes/query/directives/0", "remove", "A", 1],
      ["rootTypes/query/interfaces/0", "remove", "B", 1],
      ["rootTypes/query/interfaces/1", "remove", "B", 1],
      ["queries/ember", "remove", "B", 1],
      ["queries/garnet", "remove", "B", 1],
      ["queries/onyx", "add", "N", 1],
      ["components/interfaces/DELTA", "remove", "B", 1],
      ["components/interfaces/FABLE", "remove", "B", 1],
      ["components/unions/KESTREL", "remove", "B", 1],
      ["components/inputObjects/Jasper", "remove", "B", 1],
      ["components/enums/MAPLE", "remove", "B", 1],
      ["components/scalars/NECTAR", "remove", "B", 1],
      ["components/directives/amber", "remove", "B", 1],
      ["components/directives/birch", "remove", "B", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-081",
    title: "type of argument `birch` of directive `@amber` from `Int` to `String` (+1 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/rules/simplify-changes.test.ts::simplifyChanges rule > type changed on an existing directive argument when another argument was added",
      "gi:DIRECTIVE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_ARGUMENT_TYPE_CHANGED",
    ],
    sdl: [
      `directive @amber(birch: Int) on FIELD_DEFINITION

type Query {
  cedar: String
}`,
      `directive @amber(birch: String, delta: Int) on FIELD_DEFINITION

type Query {
  cedar: String
}`,
    ],
    expect: [
      ["components/directives/amber/args/birch/type", "replace", "B", 1],
      ["components/directives/amber/args/delta", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-082",
    title: "directive `@birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema-coordinates.test.ts::schema coordinates in change messages > directive added",
      "gi:DIRECTIVE_ADDED",
      "gi:DIRECTIVE_LOCATION_ADDED",
    ],
    sdl: [
      `type Query {
  amber: ID
}`,
      `directive @birch on FIELD_DEFINITION

type Query {
  amber: ID
}`,
    ],
    expect: [["components/directives/birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-083",
    title: "argument `cedar` to directive `@amber`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema-coordinates.test.ts::schema coordinates in change messages > directive argument added",
      "gi:DIRECTIVE_ARGUMENT_ADDED",
    ],
    sdl: [
      `directive @amber on FIELD_DEFINITION

type Query {
  birch: ID
}`,
      `directive @amber(cedar: String) on FIELD_DEFINITION

type Query {
  birch: ID
}`,
    ],
    expect: [["components/directives/amber/args/cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-084",
    title: "directive `@amber` to argument `cedar` of field `Query.birch`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema-coordinates.test.ts::schema coordinates in change messages > directive usage added to argument",
      "gi:DIRECTIVE_USAGE_ARGUMENT_DEFINITION_ADDED",
    ],
    sdl: [
      `directive @amber on ARGUMENT_DEFINITION

type Query {
  birch(cedar: ID): String
}`,
      `directive @amber on ARGUMENT_DEFINITION

type Query {
  birch(cedar: ID @amber): String
}`,
    ],
    expect: [["queries/birch/args/cedar/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-085",
    title: "directive `@amber` to field `Birch.cedar`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema-coordinates.test.ts::schema coordinates in change messages > directive usage added to field",
      "gi:DIRECTIVE_USAGE_FIELD_DEFINITION_ADDED",
    ],
    sdl: [
      `directive @amber on FIELD_DEFINITION

type Birch {
  cedar: String
}

type Query`,
      `directive @amber on FIELD_DEFINITION

type Birch {
  cedar: String @amber
}

type Query`,
    ],
    expect: [["components/objects/Birch/methods/cedar/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-086",
    title: "directive `@amber` to union `Delta`",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema-coordinates.test.ts::schema coordinates in change messages > directive usage added to union",
      "gi:DIRECTIVE_USAGE_UNION_MEMBER_ADDED",
    ],
    sdl: [
      `directive @amber on UNION

type Birch {
  cedar: ID
}

union Delta

type Query`,
      `directive @amber on UNION

type Birch {
  cedar: ID
}

union Delta @amber

type Query`,
    ],
    expect: [["components/unions/Delta/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-087",
    title: "directive `@amber` to the schema",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema.test.ts::adding directive using extend schema",
      "gi:DIRECTIVE_USAGE_SCHEMA_ADDED",
    ],
    sdl: [
      `directive @amber on SCHEMA

type Query {
  amber: String
}`,
      `directive @amber on SCHEMA

extend schema @amber

type Query {
  amber: String
}`,
    ],
    expect: [["directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-088",
    title: "description of type `Query` from `Text 4` to `Text 12` (+43 more)",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema.test.ts::huge test",
      "gi:DIRECTIVE_ADDED",
      "gi:DIRECTIVE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_ARGUMENT_DEFAULT_VALUE_CHANGED",
      "gi:DIRECTIVE_ARGUMENT_DESCRIPTION_CHANGED",
      "gi:DIRECTIVE_ARGUMENT_REMOVED",
      "gi:DIRECTIVE_ARGUMENT_TYPE_CHANGED",
      "gi:DIRECTIVE_DESCRIPTION_CHANGED",
      "gi:DIRECTIVE_LOCATION_ADDED",
      "gi:DIRECTIVE_LOCATION_REMOVED",
      "gi:DIRECTIVE_REMOVED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_ADDED",
      "gi:DIRECTIVE_USAGE_ARGUMENT_REMOVED",
    ],
    sdl: [
      `schema {
  query: Query
}

input Amber {
  "Text 1"
  birch: String = "Text 2"
  cedar: String!
}

input Delta {
  birch: [String] = ["Text 3"]
}

"Text 4"
type Query {
  "Text 5"
  birch(ember: String): String!
  cedar: Fable
}

type Fable {
  birch: String
}

type Garnet {
  birch: String @deprecated(reason: "Text 6")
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
  birch(
    "Text 7"
    birch: Int
    cedar: String
  ): String
  cedar(jasper: Int = 1): String
}

enum Quartz {
  BIRCH
  HARBOR
  RAVEN
  SAFFRON @deprecated(reason: "Text 8")
}

"Text 8"
directive @timber(
  "Text 9"
  umber: Boolean!
  velvet: String!
  willow: Boolean!
) on FIELD | FRAGMENT_SPREAD | INLINE_FRAGMENT

type Willow {
  birch: String
}

directive @willow on FIELD`,
      `schema {
  query: Query
}

input Amber {
  "Text 10"
  birch: Int = 1
  harbor: String!
}

input Delta {
  birch: [String] = ["Text 11"]
}

"Text 12"
type Query {
  "Text 13"
  birch: String!
  cedar: Int!
}

input Fable {
  birch: String!
}

type Garnet implements Lagoon {
  birch(jasper: Int): String @deprecated(reason: "Text 14")
  cedar: Int!
  indigo(jasper: Int = 10): String
}

type Yarrow {
  cedar: Int!
}

union Kestrel = Garnet | Yarrow

interface Lagoon

interface Maple {
  cedar: Int
}

type Onyx implements Lagoon

type Pepper {
  birch(
    "Text 15"
    birch: Int
    cedar: String!
  ): String
  cedar(jasper: Int = 2): String
}

enum Quartz {
  "Text 16"
  BIRCH
  INDIGO
  RAVEN @deprecated
  SAFFRON @deprecated(reason: "Text 17")
}

"Text 17"
directive @timber(
  "Text 18"
  umber: String!
  velvet: String! = "Text 19"
) on FIELD | FIELD_DEFINITION

directive @zephyr(
  "Text 9"
  umber: String!
) on FIELD`,
    ],
    expect: [
      ["rootTypes/query/description", "replace", "A", 1],
      ["queries/birch/description", "replace", "A", 1],
      ["queries/birch/args/ember", "remove", "B", 1],
      ["queries/cedar", "replace", "B", 1],
      ["queries/cedar/nonNull", "add", "N", 1],
      ["components/inputObjects/Amber/properties/cedar", "remove", "B", 1],
      ["components/inputObjects/Amber/properties/birch/description", "replace", "A", 1],
      ["components/inputObjects/Amber/properties/birch/type", "replace", "B", 1],
      ["components/inputObjects/Amber/properties/birch/default", "replace", "R", 1],
      ["components/inputObjects/Amber/properties/harbor", "add", "B", 1],
      ["components/inputObjects/Delta/properties/birch/default", "replace", "R", 1],
      ["components/inputObjects/Fable", "add", "N", 1],
      ["components/objects/Fable", "remove", "B", 1],
      ["components/objects/Willow", "remove", "B", 1],
      ["components/objects/Garnet/methods/harbor", "remove", "B", 1],
      ["components/objects/Garnet/methods/birch/deprecation/reason", "replace", "D", 1],
      ["components/objects/Garnet/methods/birch/args/jasper", "add", "N", 1],
      ["components/objects/Garnet/methods/indigo/args/jasper/default", "add", "R", 1],
      ["components/objects/Garnet/methods/cedar", "add", "N", 1],
      ["components/objects/Garnet/interfaces", "add", "R", 1],
      ["components/objects/Onyx/interfaces/1", "remove", "B", 1],
      ["components/objects/Pepper/methods/birch/args/birch/description", "replace", "A", 1],
      ["components/objects/Pepper/methods/birch/args/cedar/nonNull", "add", "B", 1],
      ["components/objects/Pepper/methods/cedar/args/jasper/default", "replace", "R", 1],
      ["components/objects/Yarrow", "add", "N", 1],
      ["components/unions/Kestrel/oneOf/1", "remove", "B", 1],
      ["components/unions/Kestrel/oneOf/1", "add", "R", 1],
      ["components/interfaces/Maple/methods/nectar", "remove", "B", 1],
      ["components/interfaces/Maple/methods/cedar", "add", "N", 1],
      ["components/enums/Quartz/values/HARBOR", "remove", "B", 1],
      ["components/enums/Quartz/values/BIRCH/description", "add", "A", 1],
      ["components/enums/Quartz/values/RAVEN/deprecation", "add", "D", 1],
      ["components/enums/Quartz/values/SAFFRON/deprecation/reason", "replace", "D", 1],
      ["components/enums/Quartz/values/INDIGO", "add", "R", 1],
      ["components/directives/willow", "remove", "B", 1],
      ["components/directives/timber/description", "replace", "A", 1],
      ["components/directives/timber/locations/1", "remove", "B", 1],
      ["components/directives/timber/locations/2", "remove", "B", 1],
      ["components/directives/timber/locations/1", "add", "N", 1],
      ["components/directives/timber/args/willow", "remove", "B", 1],
      ["components/directives/timber/args/umber/description", "replace", "A", 1],
      ["components/directives/timber/args/umber/type", "replace", "B", 1],
      ["components/directives/timber/args/velvet/default", "add", "N", 1],
      ["components/directives/zephyr", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-089",
    title: "directive `@amber` from the schema",
    covers: [
      "cmx:graphql-inspector:graphql-hive_graphql-inspector/packages/core/__tests__/diff/schema.test.ts::removing directive using extend schema",
      "gi:DIRECTIVE_USAGE_SCHEMA_REMOVED",
    ],
    sdl: [
      `directive @amber on SCHEMA

extend schema @amber

type Query {
  amber: String
}`,
      `directive @amber on SCHEMA

type Query {
  amber: String
}`,
    ],
    expect: [["directives", "remove", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-090",
    title: "argument `birch` from directive `@Amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect if a directive argument was removed [findBreakingChanges]",
      "gjs:DIRECTIVE_ARG_REMOVED",
    ],
    sdl: [`directive @Amber(birch: String) on FIELD_DEFINITION`, `directive @Amber on FIELD_DEFINITION`],
    expect: [["components/directives/Amber/args/birch", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-091",
    title: "directive `@Amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect if a directive was explicitly removed [findBreakingChanges]",
      "gjs:DIRECTIVE_REMOVED",
    ],
    sdl: [
      `directive @Amber on FIELD_DEFINITION

directive @Birch on FIELD_DEFINITION`,
      `directive @Birch on FIELD_DEFINITION`,
    ],
    expect: [["components/directives/Amber", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-092",
    title: "argument `birch` to directive `@Amber` (+2 more)",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect if an optional directive argument was added [findBreakingChanges]",
      "gjs:REQUIRED_DIRECTIVE_ARG_ADDED",
    ],
    sdl: [
      `directive @Amber on FIELD_DEFINITION`,
      `directive @Amber(birch: String!, cedar: Int, delta: Int! = 0) on FIELD_DEFINITION`,
    ],
    expect: [
      ["components/directives/Amber/args/birch", "add", "B", 1],
      ["components/directives/Amber/args/cedar", "add", "N", 1],
      ["components/directives/Amber/args/delta", "add", "R", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-093",
    title: "location `QUERY` from directive `@Amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect locations removed from a directive [findBreakingChanges]",
      "gjs:DIRECTIVE_LOCATION_REMOVED",
    ],
    sdl: [`directive @Amber on FIELD_DEFINITION | QUERY`, `directive @Amber on FIELD_DEFINITION`],
    expect: [["components/directives/Amber/locations/1", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-094",
    title: "repeatable status from directive `@Amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findBreakingChanges-test.ts::findBreakingChanges > should detect removal of repeatable flag [findBreakingChanges]",
      "gjs:DIRECTIVE_REPEATABLE_REMOVED",
    ],
    sdl: [`directive @Amber repeatable on OBJECT`, `directive @Amber on OBJECT`],
    expect: [["components/directives/Amber/repeatable", "replace", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-095",
    title: "location `QUERY` to directive `@Amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect if a directive adds locations [findSchemaChanges]",
      "gjs:DIRECTIVE_LOCATION_ADDED",
    ],
    sdl: [
      `directive @Amber on FIELD_DEFINITION

type Query {
  amber: String
}`,
      `directive @Amber on FIELD_DEFINITION | QUERY

type Query {
  amber: String
}`,
    ],
    expect: [["components/directives/Amber/locations/1", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-096",
    title: "argument `birch` to directive `@Amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect if a directive arg gets added [findSchemaChanges]",
      "gjs:OPTIONAL_DIRECTIVE_ARG_ADDED",
    ],
    sdl: [
      `directive @Amber on FIELD_DEFINITION

type Query {
  amber: String
}`,
      `directive @Amber(birch: String) on FIELD_DEFINITION

type Query {
  amber: String
}`,
    ],
    expect: [["components/directives/Amber/args/birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-097",
    title: "repeatable status to directive `@Amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect if a directive becomes repeatable [findSchemaChanges]",
      "gjs:DIRECTIVE_REPEATABLE_ADDED",
    ],
    sdl: [
      `directive @Amber on FIELD_DEFINITION

type Query {
  amber: String
}`,
      `directive @Amber repeatable on FIELD_DEFINITION

type Query {
  amber: String
}`,
    ],
    expect: [["components/directives/Amber/repeatable", "replace", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-098",
    title: "directive `@Amber`",
    covers: [
      "cmx:graphql-js:graphql_graphql-js/src/utilities/__tests__/findSchemaChanges-test.ts::findSchemaChanges > should detect if a directive was added [findSchemaChanges]",
      "gjs:DIRECTIVE_ADDED",
    ],
    sdl: [
      `type Query {
  amber: String
}`,
      `directive @Amber on FIELD_DEFINITION

type Query {
  amber: String
}`,
    ],
    expect: [["components/directives/Amber", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-099",
    title: 'directive `@amber(birch: "Text 1")` to type `Query`',
    covers: [
      "cmx:graphql-schema-diff:fabsrc_graphql-schema-diff/src/__tests__/diff.test.ts::getDiff > schema diffing > returns the diff between two schemas with changed directives",
    ],
    sdl: [
      `directive @amber(birch: String!) repeatable on FIELD_DEFINITION | INTERFACE | OBJECT | UNION | INPUT_FIELD_DEFINITION | ENUM | INPUT_OBJECT

type Query {
  amber: String
}`,
      `directive @amber(birch: String!) repeatable on FIELD_DEFINITION | INTERFACE | OBJECT | UNION | INPUT_FIELD_DEFINITION | ENUM | INPUT_OBJECT

type Query @amber(birch: "Text 1") {
  amber: String
}`,
    ],
    expect: [["rootTypes/query/directives/0", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-100",
    title: "default value `0` to argument `birch` of directive `@amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives add argument default value for schema directive",
    ],
    sdl: [
      `directive @amber(birch: Int) on FIELD_DEFINITION

type Query {
  cedar: [Delta]
}

type Delta {
  ember: ID @amber
}`,
      `directive @amber(birch: Int = 0) on FIELD_DEFINITION

type Query {
  cedar: [Delta]
}

type Delta {
  ember: ID @amber
}`,
    ],
    expect: [["components/directives/amber/args/birch/default", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-101",
    title: "default value `0` to argument `birch` of directive `@amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives add argument default value of executable directive with no usage",
    ],
    sdl: [
      `directive @amber(birch: Int) on FIELD

type Query {
  cedar: [String]
}`,
      `directive @amber(birch: Int = 0) on FIELD

type Query {
  cedar: [String]
}`,
    ],
    expect: [["components/directives/amber/args/birch/default", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-102",
    title: "default value `0` to argument `birch` of directive `@amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives add argument default value of schema directive with no usage",
    ],
    notes: ["RC-conv-graphql-unused-directive-definitions"],
    sdl: [
      `directive @amber(birch: Int) on FIELD_DEFINITION

type Query {
  cedar: [String]
}`,
      `directive @amber(birch: Int = 0) on FIELD_DEFINITION

type Query {
  cedar: [String]
}`,
    ],
    expect: [["components/directives/amber/args/birch/default", "add", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-103",
    title: "argument `cedar` to directive `@amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives add argument for executable directive with no usage",
    ],
    sdl: [
      `directive @amber on FIELD

type Query {
  birch: [String]
}`,
      `directive @amber(cedar: Int) on FIELD

type Query {
  birch: [String]
}`,
    ],
    expect: [["components/directives/amber/args/cedar", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-104",
    title: "argument `ember` to directive `@amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives add argument for schema directive",
    ],
    sdl: [
      `directive @amber on FIELD_DEFINITION

type Query {
  birch: [Cedar]
}

type Cedar {
  delta: ID @amber
}`,
      `directive @amber(ember: Int) on FIELD_DEFINITION

type Query {
  birch: [Cedar]
}

type Cedar {
  delta: ID @amber
}`,
    ],
    expect: [["components/directives/amber/args/ember", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-105",
    title: "argument `delta` to directive `@amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives add argument for schema directive with no usage",
    ],
    notes: ["RC-conv-graphql-unused-directive-definitions"],
    sdl: [
      `directive @amber on FIELD_DEFINITION

scalar BIRCH

type Query {
  cedar: [String]
}`,
      `directive @amber(delta: BIRCH) on FIELD_DEFINITION

scalar BIRCH

type Query {
  cedar: [String]
}`,
    ],
    expect: [["components/directives/amber/args/delta", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-106",
    title: "deprecation with reason `No longer supported` to enum value `Birch.cedar`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives add default deprecated directive for enum value",
    ],
    sdl: [
      `type Query {
  amber: [Birch]
}

enum Birch {
  cedar
}`,
      `type Query {
  amber: [Birch]
}

enum Birch {
  cedar @deprecated
}`,
    ],
    expect: [["components/enums/Birch/values/cedar/deprecation", "add", "D", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-107",
    title: "deprecation with reason `No longer supported` to field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives add default deprecated directive for field definition",
    ],
    sdl: [
      `type Query

type Amber {
  birch: String
}`,
      `type Query

type Amber {
  birch: String @deprecated
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/deprecation", "add", "D", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-108",
    title: "deprecation with reason `Text 1` to enum value `Birch.cedar`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives add deprecated directive with reason for enum value",
    ],
    sdl: [
      `type Query {
  amber: [Birch]
}

enum Birch {
  cedar
}`,
      `type Query {
  amber: [Birch]
}

enum Birch {
  cedar @deprecated(reason: "Text 1")
}`,
    ],
    expect: [["components/enums/Birch/values/cedar/deprecation", "add", "D", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-109",
    title: "deprecation with reason `Text 1` to field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives add deprecated directive with reason for field definition",
    ],
    sdl: [
      `type Query

type Amber {
  birch: String
}`,
      `type Query

type Amber {
  birch: String @deprecated(reason: "Text 1")
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/deprecation", "add", "D", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-110",
    title: "directive `@birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives add executable directive with no usage",
    ],
    sdl: [
      `type Query {
  amber: [String]
}`,
      `directive @birch on FIELD

type Query {
  amber: [String]
}`,
    ],
    expect: [["components/directives/birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-111",
    title: "location `FIELD` to directive `@amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives add executable location to directive",
    ],
    sdl: [
      `directive @amber(birch: Int = 0) on FRAGMENT_DEFINITION`,
      `directive @amber(birch: Int = 0) on FRAGMENT_DEFINITION | FIELD`,
    ],
    expect: [["components/directives/amber/locations/1", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-112",
    title: "location `ENUM_VALUE` to directive `@amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives add new schema location to directive",
    ],
    sdl: [
      `directive @amber(birch: Int = 0) on FIELD_DEFINITION

type Query {
  cedar: [Delta]
}

type Delta {
  ember: ID @amber
}`,
      `directive @amber(birch: Int = 0) on FIELD_DEFINITION | ENUM_VALUE

type Query {
  cedar: [Delta]
}

type Delta {
  ember: ID @amber
}`,
    ],
    expect: [["components/directives/amber/locations/1", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-113",
    title: "deprecation reason of enum value `Birch.cedar` from `No longer supported` to `Text 1`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives add reason for deprecated directive",
    ],
    sdl: [
      `type Query {
  amber: [Birch]
}

enum Birch {
  cedar @deprecated
}`,
      `type Query {
  amber: [Birch]
}

enum Birch {
  cedar @deprecated(reason: "Text 1")
}`,
    ],
    expect: [["components/enums/Birch/values/cedar/deprecation/reason", "replace", "D", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-114",
    title: "deprecation reason of field `Amber.birch` from `No longer supported` to `Text 1`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives add reason of deprecated directive in field definition",
    ],
    sdl: [
      `type Query

type Amber {
  birch: String @deprecated
}`,
      `type Query

type Amber {
  birch: String @deprecated(reason: "Text 1")
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/deprecation/reason", "replace", "D", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-115",
    title: "directive `@birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives add schema directive with no usage",
    ],
    notes: ["RC-conv-graphql-unused-directive-definitions"],
    sdl: [
      `type Query {
  amber: [String]
}`,
      `directive @birch on FIELD_DEFINITION

type Query {
  amber: [String]
}`,
    ],
    expect: [["components/directives/birch", "add", "N", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-116",
    title: "directive `@amber` to argument `cedar` of field `Query.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives apply schema directive to argument definition",
    ],
    sdl: [
      `directive @amber on ARGUMENT_DEFINITION

type Query {
  birch(cedar: ID): [String]
}`,
      `directive @amber on ARGUMENT_DEFINITION

type Query {
  birch(cedar: ID @amber): [String]
}`,
    ],
    expect: [["queries/birch/args/cedar/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-117",
    title: "directive `@amber` to enum `Delta`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives apply schema directive to enum",
    ],
    sdl: [
      `directive @amber on ENUM

type Query {
  birch(cedar: Delta): String
}

enum Delta {
  EMBER
}`,
      `directive @amber on ENUM

type Query {
  birch(cedar: Delta): String
}

enum Delta @amber {
  EMBER
}`,
    ],
    expect: [["components/enums/Delta/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-118",
    title: "directive `@amber` to enum value `Delta.EMBER`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives apply schema directive to enum value",
    ],
    sdl: [
      `directive @amber on ENUM_VALUE

type Query {
  birch(cedar: Delta): String
}

enum Delta {
  EMBER
}`,
      `directive @amber on ENUM_VALUE

type Query {
  birch(cedar: Delta): String
}

enum Delta {
  EMBER @amber
}`,
    ],
    expect: [["components/enums/Delta/values/EMBER/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-119",
    title: "directive `@amber` to field `Cedar.delta`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives apply schema directive to field definition",
    ],
    sdl: [
      `directive @amber on FIELD_DEFINITION

type Query {
  birch: [Cedar]
}

type Cedar {
  delta: ID
}`,
      `directive @amber on FIELD_DEFINITION

type Query {
  birch: [Cedar]
}

type Cedar {
  delta: ID @amber
}`,
    ],
    expect: [["components/objects/Cedar/methods/delta/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-120",
    title: "directive `@amber` to input field `Cedar.delta`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives apply schema directive to input field definition",
    ],
    sdl: [
      `directive @amber on INPUT_FIELD_DEFINITION

type Query {
  birch: [Cedar]
}

input Cedar {
  delta: ID
}`,
      `directive @amber on INPUT_FIELD_DEFINITION

type Query {
  birch: [Cedar]
}

input Cedar {
  delta: ID @amber
}`,
    ],
    expect: [["components/inputObjects/Cedar/properties/delta/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-121",
    title: "directive `@amber` to input type `Delta`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives apply schema directive to input object",
    ],
    sdl: [
      `directive @amber on INPUT_OBJECT

type Query {
  birch(cedar: Delta): String
}

input Delta`,
      `directive @amber on INPUT_OBJECT

type Query {
  birch(cedar: Delta): String
}

input Delta @amber`,
    ],
    expect: [["components/inputObjects/Delta/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-122",
    title: "directive `@amber` to interface `Cedar`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives apply schema directive to interface",
    ],
    sdl: [
      `directive @amber on INTERFACE

type Query {
  birch: [Cedar]
}

interface Cedar`,
      `directive @amber on INTERFACE

type Query {
  birch: [Cedar]
}

interface Cedar @amber`,
    ],
    expect: [["components/interfaces/Cedar/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-123",
    title: "directive `@amber` to object type `Cedar`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives apply schema directive to object",
    ],
    sdl: [
      `directive @amber on OBJECT

type Query {
  birch: [Cedar]
}

type Cedar`,
      `directive @amber on OBJECT

type Query {
  birch: [Cedar]
}

type Cedar @amber`,
    ],
    expect: [["components/objects/Cedar/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-124",
    title: "directive `@cedar` to scalar `Birch` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives apply schema directive to scalar",
    ],
    sdl: [
      `type Query {
  amber: Birch
}

scalar Birch`,
      `directive @cedar on SCALAR

type Query {
  amber: Birch
}

scalar Birch @cedar`,
    ],
    expect: [
      ["components/scalars/Birch/directives", "add", "A", 1],
      ["components/directives/cedar", "add", "N", 1],
    ],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-125",
    title: "directive `@amber` to union `Birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives apply schema directive to union",
    ],
    sdl: [
      `directive @amber on UNION

union Birch

type Query {
  cedar: [Birch]
}`,
      `directive @amber on UNION

union Birch @amber

type Query {
  cedar: [Birch]
}`,
    ],
    expect: [["components/unions/Birch/directives", "add", "A", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-126",
    title: "default value `0` from argument `birch` of directive `@amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives delete argument default value for schema directive",
    ],
    sdl: [
      `directive @amber(birch: Int = 0) on FIELD_DEFINITION

type Query {
  cedar: [Delta]
}

type Delta {
  ember: ID @amber
}`,
      `directive @amber(birch: Int) on FIELD_DEFINITION

type Query {
  cedar: [Delta]
}

type Delta {
  ember: ID @amber
}`,
    ],
    expect: [["components/directives/amber/args/birch/default", "remove", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-127",
    title: "default value `0` from argument `birch` of directive `@amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives delete argument default value of executable directive with no usage",
    ],
    sdl: [
      `directive @amber(birch: Int = 0) on FIELD

type Query {
  cedar: [String]
}`,
      `directive @amber(birch: Int) on FIELD

type Query {
  cedar: [String]
}`,
    ],
    expect: [["components/directives/amber/args/birch/default", "remove", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-128",
    title: "default value `0` from argument `birch` of directive `@amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives delete argument default value of schema directive with no usage",
    ],
    notes: ["RC-fork-graphql-classification"],
    sdl: [
      `directive @amber(birch: Int = 0) on FIELD_DEFINITION

type Query {
  cedar: [String]
}`,
      `directive @amber(birch: Int) on FIELD_DEFINITION

type Query {
  cedar: [String]
}`,
    ],
    expect: [["components/directives/amber/args/birch/default", "remove", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-129",
    title: "argument `birch` from directive `@amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives delete argument for schema directive",
    ],
    notes: ["RC-fork-graphql-asd-right"],
    sdl: [
      `directive @amber(birch: Int) on FIELD_DEFINITION

type Query {
  cedar: [Delta]
}

type Delta {
  ember: ID @amber
}`,
      `directive @amber on FIELD_DEFINITION

type Query {
  cedar: [Delta]
}

type Delta {
  ember: ID @amber
}`,
    ],
    expect: [["components/directives/amber/args/birch", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-130",
    title: "argument `birch` from directive `@amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives delete argument for schema directive with no usage",
    ],
    notes: ["RC-fork-graphql-classification"],
    sdl: [
      `directive @amber(birch: CEDAR) on FIELD_DEFINITION

scalar CEDAR

type Query {
  delta: [String]
}`,
      `directive @amber on FIELD_DEFINITION

scalar CEDAR

type Query {
  delta: [String]
}`,
    ],
    expect: [["components/directives/amber/args/birch", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-131",
    title: "argument `birch` from directive `@amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives delete argument in executable directive with no usage",
    ],
    sdl: [
      `directive @amber(birch: Int) on FIELD

type Query {
  cedar: [String]
}`,
      `directive @amber on FIELD

type Query {
  cedar: [String]
}`,
    ],
    expect: [["components/directives/amber/args/birch", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-132",
    title: "directive `@amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives delete executable directive with no usage",
    ],
    sdl: [
      `directive @amber on FIELD

type Query {
  birch: [String]
}`,
      `type Query {
  birch: [String]
}`,
    ],
    expect: [["components/directives/amber", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-133",
    title: "location `FIELD` from directive `@amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives delete executable location to directive",
    ],
    sdl: [
      `directive @amber(birch: Int = 0) on FRAGMENT_DEFINITION | FIELD`,
      `directive @amber(birch: Int = 0) on FRAGMENT_DEFINITION`,
    ],
    expect: [["components/directives/amber/locations/1", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-134",
    title: "directive `@amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives delete schema directive with no usage",
    ],
    notes: ["RC-conv-graphql-unused-directive-definitions"],
    sdl: [
      `directive @amber on FIELD_DEFINITION

type Query {
  birch: [String]
}`,
      `type Query {
  birch: [String]
}`,
    ],
    expect: [["components/directives/amber", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-135",
    title: "location `ENUM_VALUE` from directive `@amber`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives delete schema location in directive",
    ],
    notes: ["RC-fork-graphql-asd-right"],
    sdl: [
      `directive @amber(birch: Int = 0) on FIELD_DEFINITION | ENUM_VALUE

type Query {
  cedar: [Delta]
}

type Delta {
  ember: ID @amber
}`,
      `directive @amber(birch: Int = 0) on FIELD_DEFINITION

type Query {
  cedar: [Delta]
}

type Delta {
  ember: ID @amber
}`,
    ],
    expect: [["components/directives/amber/locations/1", "remove", "B", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-136",
    title: "deprecation with reason `No longer supported` from field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives remove default deprecated directive for field definition",
    ],
    sdl: [
      `type Query

type Amber {
  birch: String @deprecated
}`,
      `type Query

type Amber {
  birch: String
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/deprecation", "remove", "D", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-137",
    title: "deprecation with reason `No longer supported` from enum value `Birch.cedar`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives remove deprecated directive from enum value",
    ],
    sdl: [
      `type Query {
  amber: [Birch]
}

enum Birch {
  cedar @deprecated
}`,
      `type Query {
  amber: [Birch]
}

enum Birch {
  cedar
}`,
    ],
    expect: [["components/enums/Birch/values/cedar/deprecation", "remove", "D", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-138",
    title: "deprecation with reason `Text 1` from enum value `Birch.cedar`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives remove deprecated directive with reason from enum value",
    ],
    sdl: [
      `type Query {
  amber: [Birch]
}

enum Birch {
  cedar @deprecated(reason: "Text 1")
}`,
      `type Query {
  amber: [Birch]
}

enum Birch {
  cedar
}`,
    ],
    expect: [["components/enums/Birch/values/cedar/deprecation", "remove", "D", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-139",
    title: "deprecation with reason `Text 1` from field `Amber.birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives remove deprecated directive with reason in field definition",
    ],
    sdl: [
      `type Query

type Amber {
  birch: String @deprecated(reason: "Text 1")
}`,
      `type Query

type Amber {
  birch: String
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/deprecation", "remove", "D", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-140",
    title: "deprecation reason of enum value `Birch.cedar` from `Text 1` to `No longer supported`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives remove reason for deprecated directive",
    ],
    sdl: [
      `type Query {
  amber: [Birch]
}

enum Birch {
  cedar @deprecated(reason: "Text 1")
}`,
      `type Query {
  amber: [Birch]
}

enum Birch {
  cedar @deprecated
}`,
    ],
    expect: [["components/enums/Birch/values/cedar/deprecation/reason", "replace", "D", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-141",
    title: "deprecation reason of field `Amber.birch` from `Text 1` to `No longer supported`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives remove reason of deprecated directive in field definition",
    ],
    sdl: [
      `type Query

type Amber {
  birch: String @deprecated(reason: "Text 1")
}`,
      `type Query

type Amber {
  birch: String @deprecated
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/deprecation/reason", "replace", "D", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-142",
    title: "default value of argument `birch` of directive `@amber` from `0` to `1`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives update argument default value for schema directive",
    ],
    sdl: [
      `directive @amber(birch: Int = 0) on FIELD_DEFINITION

type Query {
  cedar: [Delta]
}

type Delta {
  ember: ID @amber
}`,
      `directive @amber(birch: Int = 1) on FIELD_DEFINITION

type Query {
  cedar: [Delta]
}

type Delta {
  ember: ID @amber
}`,
    ],
    expect: [["components/directives/amber/args/birch/default", "replace", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-143",
    title: "default value of argument `birch` of directive `@amber` from `0` to `1`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives update argument default value of executable directive with no usage",
    ],
    sdl: [
      `directive @amber(birch: Int = 0) on FIELD

type Query {
  cedar: [String]
}`,
      `directive @amber(birch: Int = 1) on FIELD

type Query {
  cedar: [String]
}`,
    ],
    expect: [["components/directives/amber/args/birch/default", "replace", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-144",
    title: "default value of argument `birch` of directive `@amber` from `0` to `1`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives update argument default value of schema directive with no usage",
    ],
    notes: ["RC-conv-graphql-unused-directive-definitions"],
    sdl: [
      `directive @amber(birch: Int = 0) on FIELD_DEFINITION

type Query {
  cedar: [String]
}`,
      `directive @amber(birch: Int = 1) on FIELD_DEFINITION

type Query {
  cedar: [String]
}`,
    ],
    expect: [["components/directives/amber/args/birch/default", "replace", "R", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-145",
    title: "deprecation reason of enum value `Birch.cedar` from `Text 1` to `Text 2`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives update reason for deprecated directive",
    ],
    sdl: [
      `type Query {
  amber: [Birch]
}

enum Birch {
  cedar @deprecated(reason: "Text 1")
}`,
      `type Query {
  amber: [Birch]
}

enum Birch {
  cedar @deprecated(reason: "Text 2")
}`,
    ],
    expect: [["components/enums/Birch/values/cedar/deprecation/reason", "replace", "D", 1]],
  },
  {
    id: "AD-GRAPHQL-DIRECTIVES-146",
    title: "deprecation reason of field `Amber.birch` from `Text 1` to `Text 2`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/graphql/directives.test.ts::GraphQL Directives update reason for deprecated directive in field definition",
    ],
    sdl: [
      `type Query

type Amber {
  birch: String @deprecated(reason: "Text 1")
}`,
      `type Query

type Amber {
  birch: String @deprecated(reason: "Text 2")
}`,
    ],
    expect: [["components/objects/Amber/methods/birch/deprecation/reason", "replace", "D", 1]],
  },
]
