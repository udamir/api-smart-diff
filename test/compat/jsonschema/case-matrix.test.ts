// JSON Schema scenarios of the cross-tool case matrix (every comparing test of the other diff tools run through asd):
// the originating test schemas rewritten with asd's own names and texts (the tool, revision and test named in `sources`) and
// the minimal pair the disagreement was reduced to. Each case carries the area of the existing table it belongs to.

import { annotation, breaking, nonBreaking } from "../../../src"
import { type CaseSource, type CompatCase, risky, runCases } from "../../helpers/compat"

// getsentry/json-schema-diff @ b06e6f41, tests/test.rs from_fixtures (fixtures in tests/fixtures)
const sentry = (fixture: string, verdict?: string): CaseSource => ({
  tool: "json-schema-diff (getsentry)",
  ref: `getsentry/json-schema-diff tests/fixtures/${fixture}`,
  ...(verdict ? { verdict } : {}),
})

const cases: CompatCase[] = [
  // ISSUE-453: a `type` added next to a removed `const` / `enum` whose values are all of that type widens the schema;
  // the added type was classified in isolation, as a narrowing of an untyped schema
  {
    kind: "schema",
    id: "JS-CMX-001",
    area: "types",
    title: "enum replaced by the type of its values",
    before: "enum [a, b]",
    after: "type string",
    rationale:
      "every value of the enum is a string: the schema widens (request non-breaking); a response can return other strings (the removed enum is risky)",
    annotation: "names the removed enum and the added type",
    sources: [sentry("type/extend_from_const.json (enum form)")],
    schema: [{ enum: ["a", "b"] }, { type: "string" }],
    expect: [
      { at: "enum", action: "remove", type: { request: nonBreaking, response: risky }, mentions: ["`a`"] },
      { at: "type", action: "add", type: nonBreaking, mentions: ["type"] },
    ],
  },
  {
    kind: "schema",
    id: "JS-CMX-002",
    area: "types",
    title: "type added next to an enum of values of that type",
    before: "enum [a, b]",
    after: "type string, enum [a, b]",
    rationale: "the type rejects no value of the enum: the same values are valid (annotation)",
    annotation: "names the added type",
    sources: [sentry("type/extend_from_const.json (enum kept)")],
    schema: [{ enum: ["a", "b"] }, { type: "string", enum: ["a", "b"] }],
    expect: [{ at: "type", action: "add", type: annotation, mentions: ["type"] }],
  },
  {
    kind: "schema",
    id: "JS-CMX-003",
    area: "types",
    title: "type added next to an enum with values of another type",
    before: "enum [a, 1]",
    after: "type string",
    rationale: "the value 1 becomes invalid: breaking in a request (control case)",
    annotation: "names the added type",
    sources: [sentry("type/extend_from_const.json (control)")],
    schema: [{ enum: ["a", 1] }, { type: "string" }],
    expect: [
      { at: "enum", action: "remove", type: { request: nonBreaking, response: risky }, mentions: ["`a`"] },
      { at: "type", action: "add", type: { request: breaking, response: nonBreaking }, mentions: ["type"] },
    ],
  },
  {
    kind: "schema",
    id: "JS-CMX-004",
    area: "types",
    title: "getsentry json-schema-diff type/extend_from_const.json",
    before: "const amber",
    after: "type [string]",
    rationale:
      "amber is a string: every string is accepted now, a widening (getsentry: TypeAdd string, TypeRemove of the other types, ConstRemove; non-breaking)",
    annotation: "names the removed constant and the added type",
    sources: [sentry("type/extend_from_const.json", "non-breaking")],
    schema: [{ const: "amber" }, { type: ["string"] }],
    expect: [
      { at: "const", action: "remove", type: { request: nonBreaking, response: breaking }, mentions: ["amber"] },
      { at: "type", action: "add", type: nonBreaking, mentions: ["type"] },
    ],
  },
  // ISSUE-454: an anyOf branch that gains a title and a type was paired with a branch inserted before it, which
  // differs from it in as many keywords; an annotation diff now weighs half in the pairing. The class of the added
  // `type: object` (narrowing a branch whose objects the sibling branches still accept) is left as it is: case-matrix
  // open question Q1 (anyOf narrowing covered by a sibling branch)
  {
    kind: "schema",
    id: "JS-CMX-005",
    area: "combinators",
    title: "anyOf branch gaining a title and a type with a branch inserted before it",
    before: "anyOf [{ properties { foo } }, { properties { type: const bar } }]",
    after: "anyOf [boolean, { title, type object, properties { foo } }, { properties { type: const bar } }]",
    rationale:
      "the first branch is the second one now (a title and a type added); the boolean branch is new (a response gains no value: the third branch accepts every boolean); nothing is removed from the first branch",
    annotation: "names the title, the type and the added anyOf branch",
    sources: [sentry("any_of/objects_2.json (reduced)")],
    schema: [
      { anyOf: [{ properties: { foo: {} } }, { properties: { type: { const: "bar" } } }] },
      {
        anyOf: [
          { type: "boolean" },
          { title: "t", type: "object", properties: { foo: {} } },
          { properties: { type: { const: "bar" } } },
        ],
      },
    ],
    expect: [
      { at: "anyOf/1/title", action: "add", type: annotation, mentions: ["title"] },
      { at: "anyOf/1/type", action: "add", type: { request: breaking, response: nonBreaking }, mentions: ["object"] },
      { at: "anyOf/0", action: "add", type: nonBreaking, mentions: ["anyOf"] },
    ],
  },
  {
    kind: "schema",
    id: "JS-CMX-006",
    area: "combinators",
    title: "getsentry json-schema-diff any_of/objects_2.json",
    before: "anyOf [{ properties { amber } }, { properties { type: const birch } }]",
    after: "anyOf [boolean, { title event record, type object, properties { amber } }, the second branch]",
    rationale:
      "the union only widens (getsentry: no breaking change); asd pairs the edited branch with its new position and reports the inserted boolean branch",
    annotation: "names the title, the type and the added anyOf branch",
    sources: [sentry("any_of/objects_2.json", "no breaking change")],
    schema: [
      { anyOf: [{ properties: { amber: {} } }, { properties: { type: { const: "birch" } } }] },
      {
        anyOf: [
          { type: "boolean" },
          { title: "event record", type: "object", properties: { amber: {} } },
          { properties: { type: { const: "birch" } } },
        ],
      },
    ],
    expect: [
      { at: "anyOf/1/title", action: "add", type: annotation, mentions: ["event record"] },
      { at: "anyOf/1/type", action: "add", type: { request: breaking, response: nonBreaking }, mentions: ["object"] },
      { at: "anyOf/0", action: "add", type: nonBreaking, mentions: ["anyOf"] },
    ],
  },
  // ISSUE-453 (follow-up): the reverse of JS-CMX-002, found by the mutation oracle (the forward change was an
  // annotation, the reverse breaking in a response)
  {
    kind: "schema",
    id: "JS-CMX-007",
    area: "types",
    title: "type removed next to an enum of values of that type",
    before: "type string, enum [a, b]",
    after: "enum [a, b]",
    rationale: "the enum admits strings only either way: the same values are valid (annotation)",
    annotation: "names the removed type",
    sources: [{ tool: "asd", ref: "temp/logic-audit mutate.cjs (type removed next to an enum)" }],
    schema: [{ type: "string", enum: ["a", "b"] }, { enum: ["a", "b"] }],
    expect: [{ at: "type", action: "remove", type: annotation, mentions: ["type"] }],
  },
]

runCases("jsonschema", "case-matrix", cases, import.meta.filename)
