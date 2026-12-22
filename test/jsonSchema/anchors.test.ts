import { apiCompare, breaking } from "../../src"

// ISSUE-434 (fixed): a plain-name fragment reference (`$ref: "#item"` to a schema with `$anchor: item`) was read as a
// JSON pointer to the document root and compared as a cycle: the change was reported at the declaration only, the
// usage lost without an error

const run = (before: unknown, after: unknown) => {
  const result = apiCompare(before, after)
  return {
    diffs: result.diffs.map((d) => `${d.action} ${d.type} ${d.path.join("/")}`).sort(),
    errors: (result.errors ?? []).map((e) => e.message),
  }
}

const draft2020 = "https://json-schema.org/draft/2020-12/schema"

describe("anchor references (ISSUE-434)", () => {
  it("follows $anchor (2020-12)", () => {
    const doc = (type: string) => ({
      $schema: draft2020,
      type: "object",
      properties: { item: { $ref: "#item" } },
      $defs: { Item: { $anchor: "item", type } },
    })
    const result = run(doc("string"), doc("integer"))
    expect(result.errors).toEqual([])
    expect(result.diffs).toEqual([`replace ${breaking} $defs/Item/type`, `replace ${breaking} properties/item/type`])
  })

  it("follows an anchor declared in an array item", () => {
    const doc = (type: string) => ({
      $schema: draft2020,
      type: "object",
      properties: { item: { $ref: "#second" } },
      $defs: { List: { anyOf: [{ type: "null" }, { $anchor: "second", type }] } },
    })
    const result = run(doc("string"), doc("integer"))
    expect(result.errors).toEqual([])
    expect(result.diffs).toContain(`replace ${breaking} properties/item/type`)
  })

  it("follows $dynamicAnchor as a plain anchor and a draft-07 $id fragment", () => {
    const dynamic = (type: string) => ({
      $schema: draft2020,
      type: "object",
      properties: { item: { $ref: "#node" } },
      $defs: { Node: { $dynamicAnchor: "node", type } },
    })
    expect(run(dynamic("string"), dynamic("integer")).diffs).toContain(`replace ${breaking} properties/item/type`)
    const draft07 = (type: string) => ({
      $schema: "http://json-schema.org/draft-07/schema#",
      type: "object",
      properties: { item: { $ref: "#item" } },
      definitions: { Item: { $id: "#item", type } },
    })
    const result = run(draft07("string"), draft07("integer"))
    expect(result.errors).toEqual([])
    expect(result.diffs).toContain(`replace ${breaking} properties/item/type`)
  })

  it("follows an anchor in an OpenAPI 3.1 schema", () => {
    const doc = (type: string) => ({
      openapi: "3.1.0",
      info: { title: "t", version: "1" },
      paths: {
        "/a": {
          post: {
            requestBody: { content: { "application/json": { schema: { $ref: "#pet" } } } },
            responses: {},
          },
        },
      },
      components: { schemas: { Pet: { $anchor: "pet", type: "object", properties: { id: { type } } } } },
    })
    const result = run(doc("string"), doc("integer"))
    expect(result.errors).toEqual([])
    expect(result.diffs).toContain(
      `replace ${breaking} paths//a/post/requestBody/content/application/json/schema/properties/id/type`,
    )
  })

  it("reports a reference to an unknown or ambiguous anchor as unresolvable", () => {
    const missing = { type: "object", properties: { item: { $ref: "#nothing" } } }
    expect(run(missing, structuredClone(missing)).errors).toEqual(["Cannot resolve $ref: #nothing"])
    const ambiguous = {
      type: "object",
      properties: { item: { $ref: "#twice" } },
      $defs: { A: { $anchor: "twice", type: "string" }, B: { $anchor: "twice", type: "integer" } },
    }
    const changed = structuredClone(ambiguous)
    changed.$defs.A.type = "boolean"
    expect(run(ambiguous, changed).errors).toEqual(["Cannot resolve $ref: #twice"])
  })
})
