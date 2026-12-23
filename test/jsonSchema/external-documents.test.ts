import { apiCompare, breaking, nonBreaking } from "../../src"

// ISSUE-433 (fixed): a local reference (`#/...`) written inside an external document was resolved against the main
// document: a change there was lost without an error (or a valid reference reported as unresolvable)

const run = (
  before: unknown,
  after: unknown,
  sources: [Record<string, unknown>, Record<string, unknown>],
  options: Record<string, unknown> = {},
) => {
  const result = apiCompare(before, after, { externalSources: { before: sources[0], after: sources[1] }, ...options })
  return {
    diffs: result.diffs.map((d) => `${d.action} ${d.type} ${d.path.join("/")}`),
    errors: (result.errors ?? []).map((e) => e.message),
  }
}

const ext = (yType: string) => ({
  X: { type: "object", properties: { y: { $ref: "#/Y" } } },
  Y: { type: yType },
})

describe("local references inside an external document (ISSUE-433)", () => {
  for (const compareUnchanged of [false, true]) {
    const options = { compareUnchanged }
    it(`resolves #/Y against the external document when the main document has an unchanged /Y${compareUnchanged ? " (compareUnchanged)" : ""}`, () => {
      const doc = { type: "object", properties: { a: { $ref: "ext.json#/X" } }, Y: { type: "string" } }
      const result = run(
        doc,
        structuredClone(doc),
        [{ "ext.json": ext("string") }, { "ext.json": ext("integer") }],
        options,
      )
      expect(result.errors).toEqual([])
      expect(result.diffs).toEqual([`replace ${breaking} properties/a/properties/y/type`])
    })

    it(`resolves #/Y against the external document when the main document has none${compareUnchanged ? " (compareUnchanged)" : ""}`, () => {
      const doc = { type: "object", properties: { a: { $ref: "ext.json#/X" } } }
      const result = run(
        doc,
        structuredClone(doc),
        [{ "ext.json": ext("string") }, { "ext.json": ext("integer") }],
        options,
      )
      expect(result.errors).toEqual([])
      expect(result.diffs).toEqual([`replace ${breaking} properties/a/properties/y/type`])
    })
  }

  it("reports nothing when only the main document's /Y changes", () => {
    const doc = (type: string) => ({ type: "object", properties: { a: { $ref: "ext.json#/X" } }, Y: { type } })
    const sources = { "ext.json": ext("string") }
    const result = run(doc("string"), doc("integer"), [sources, sources])
    expect(result.errors).toEqual([])
    expect(result.diffs.filter((d) => d.includes("properties/a"))).toEqual([])
  })

  it("merges an allOf of the external document with its own references", () => {
    const source = (type: string) => ({
      "ext.json": {
        X: { allOf: [{ $ref: "#/Base" }, { properties: { b: { type: "string" } } }] },
        Base: { properties: { a: { type } } },
      },
    })
    const doc = { type: "object", properties: { x: { $ref: "ext.json#/X" } } }
    const result = run(doc, structuredClone(doc), [source("string"), source("integer")])
    expect(result.errors).toEqual([])
    expect(result.diffs).toEqual([`replace ${breaking} properties/x/properties/a/type`])
  })

  it("follows a reference from one external document into another and back to a local one there", () => {
    const sources = (type: string) => ({
      "a.json": { A: { $ref: "b.json#/B" } },
      "b.json": { B: { type: "object", properties: { c: { $ref: "#/C" } } }, C: { type } },
    })
    const doc = { type: "object", properties: { p: { $ref: "a.json#/A" } } }
    const result = run(doc, structuredClone(doc), [sources("string"), sources("boolean")])
    expect(result.errors).toEqual([])
    expect(result.diffs).toEqual([`replace ${breaking} properties/p/properties/c/type`])
  })

  it("compares an OpenAPI parameter of an external document whose schema refers into that document", () => {
    const common = (type: string) => ({
      parameters: { Limit: { name: "limit", in: "query", schema: { $ref: "#/schemas/Limit" } } },
      schemas: { Limit: { type } },
    })
    const doc = {
      openapi: "3.0.3",
      info: { title: "t", version: "1" },
      paths: { "/pets": { get: { parameters: [{ $ref: "common.yaml#/parameters/Limit" }], responses: {} } } },
      schemas: { Limit: { type: "integer" } },
    }
    const result = run(doc, structuredClone(doc), [
      { "common.yaml": common("integer") },
      { "common.yaml": common("string") },
    ])
    expect(result.errors).toEqual([])
    // POLICY-162 (owner decision Q3): integer -> string is a widening on the wire (the former expectation was breaking)
    expect(result.diffs).toEqual([`replace ${nonBreaking} paths//pets/get/parameters/0/schema/type`])
    // the wire model reads the schema of the external document: string -> integer narrows it
    const narrowed = run(doc, structuredClone(doc), [
      { "common.yaml": common("string") },
      { "common.yaml": common("integer") },
    ])
    expect(narrowed.diffs).toEqual([`replace ${breaking} paths//pets/get/parameters/0/schema/type`])
  })
})
