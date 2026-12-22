// JSON Schema scenarios of the cross-tool case matrix (every comparing test of the other diff tools run through asd):
// the originating test schemas (small ones written out here, with the tool, revision and test named in `sources`) and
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
    before: "const hello",
    after: "type [string]",
    rationale:
      "hello is a string: every string is accepted now, a widening (getsentry: TypeAdd string, TypeRemove of the other types, ConstRemove; non-breaking)",
    annotation: "names the removed constant and the added type",
    sources: [sentry("type/extend_from_const.json", "non-breaking")],
    schema: [{ const: "hello" }, { type: ["string"] }],
    expect: [
      { at: "const", action: "remove", type: { request: nonBreaking, response: breaking }, mentions: ["hello"] },
      { at: "type", action: "add", type: nonBreaking, mentions: ["type"] },
    ],
  },
]

runCases("jsonschema", "case-matrix", cases, import.meta.filename)
