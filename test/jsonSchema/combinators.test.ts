import {
  annotation,
  apiCompare,
  breaking,
  compareJsonSchema,
  jsonSchemaRules,
  nonBreaking,
  unclassified,
} from "../../src"

const metaKey = Symbol("diff")
const s = { type: "string" }
const n = { type: "number" }
const b = { type: "boolean" }

describe("Block B3 — combinators (oneOf / anyOf / allOf / not)", () => {
  it("B3.1 adding a oneOf branch is non-breaking, removing one is breaking", () => {
    const added = compareJsonSchema({ oneOf: [s] }, { oneOf: [s, n] }, { metaKey })
    expect(added.diffs).toMatchObject([{ action: "add", path: ["oneOf", 1], type: nonBreaking }])

    const removed = compareJsonSchema({ oneOf: [s, n] }, { oneOf: [s] }, { metaKey })
    expect(removed.diffs).toMatchObject([{ action: "remove", type: breaking }])
    expect(removed.merged.oneOf).toHaveLength(2)
  })

  it("B3.2 reordering branches without content change yields no diffs", () => {
    expect(compareJsonSchema({ anyOf: [s, n, b] }, { anyOf: [b, s, n] }, { metaKey }).diffs).toEqual([])
  })

  it("B3.3 a change inside a branch is matched to the closest branch and classified normally", () => {
    const before = {
      oneOf: [
        { type: "object", properties: { a: s } },
        { type: "object", properties: { x: s } },
      ],
    }
    const after = {
      oneOf: [
        { type: "object", properties: { x: s } },
        { type: "object", properties: { a: n } },
      ],
    }
    const { diffs, merged } = compareJsonSchema(before, after, { metaKey })

    // decision §11.2 (ISSUE-211 fixed, P5): the diff is reported at the matched branch's merged (after) index 1, where
    // its merge meta is (the path used the before index 0 before P5)
    expect(diffs).toMatchObject([{ action: "replace", path: ["oneOf", 1, "properties", "a", "type"], type: breaking }])
    expect(merged.oneOf[1].properties.a.type).toBe("number")
  })

  it("B3.4 wrapping a plain schema into a oneOf is reported as an added branch", () => {
    const { diffs } = compareJsonSchema(s, { oneOf: [s, n] }, { metaKey })
    expect(diffs).toMatchObject([{ action: "add", path: ["oneOf", 1], type: nonBreaking }])
  })

  it("B3.5 unwrapping a single-branch oneOf back to a plain schema yields no diffs", () => {
    expect(compareJsonSchema({ oneOf: [s] }, s, { metaKey }).diffs).toEqual([])
  })

  // ISSUE-37 (fixed): `jsonSchemaMappingResolver` deliberately maps oneOf <-> anyOf as a rename, but the rename is then
  // classified by the `/**` fallback rule and comes out `unclassified`.
  it("B3.6 oneOf -> anyOf is a classified rename", () => {
    const { diffs } = compareJsonSchema({ oneOf: [s, n] }, { anyOf: [s, n] }, { metaKey })
    expect(diffs).toHaveLength(1)
    expect(diffs[0]).toMatchObject({ action: "rename", before: "oneOf", after: "anyOf" })
    expect(diffs[0].type).not.toBe(unclassified)
  })

  // ISSUE-31 (fixed): keywords placed next to oneOf/anyOf are pushed into every branch (as an allOf), so a single change to a
  // sibling keyword is reported once per branch.
  it("B3.7 a sibling keyword next to oneOf is reported once", () => {
    const { diffs } = compareJsonSchema(
      { oneOf: [s, n], description: "a" },
      { oneOf: [s, n], description: "b" },
      { metaKey },
    )
    expect(diffs).toHaveLength(1)
    expect(diffs[0].type).toBe(annotation)
  })

  it("B3.8 allOf is merged before comparison, so an equivalent flattened schema yields no diffs", () => {
    const composed = {
      allOf: [
        { type: "object", properties: { a: s } },
        { properties: { b: n }, required: ["b"] },
      ],
    }
    const flat = { type: "object", properties: { a: s, b: n }, required: ["b"] }
    expect(compareJsonSchema(composed, flat, { metaKey }).diffs).toEqual([])
  })

  it("B3.9 notMergeAllOf keeps allOf branches and compares them structurally", () => {
    const before = { allOf: [{ type: "object", properties: { a: s } }] }
    const after = { allOf: [{ type: "object", properties: { a: n } }] }
    const { diffs } = compareJsonSchema(before, after, { metaKey, rules: jsonSchemaRules({ notMergeAllOf: true }) })
    expect(diffs).toMatchObject([{ path: ["allOf", 0, "properties", "a", "type"], type: breaking }])
  })

  it("B3.10 changes inside `not` are classified with inverted semantics", () => {
    // forbidding more (not: maximum 10 -> maximum 20 forbids a larger range) is breaking
    const { diffs } = compareJsonSchema(
      { not: { type: "number", maximum: 10 } },
      { not: { type: "number", maximum: 20 } },
      { metaKey },
    )
    expect(diffs).toMatchObject([{ path: ["not", "maximum"], type: breaking }])
  })

  it("B3.11 nested combinators inside properties keep full paths", () => {
    const before = { type: "object", properties: { v: { oneOf: [s, n] } } }
    const after = { type: "object", properties: { v: { oneOf: [s, n, b] } } }
    const { diffs } = compareJsonSchema(before, after, { metaKey })
    expect(diffs).toMatchObject([{ action: "add", path: ["properties", "v", "oneOf", 2], type: nonBreaking }])
  })

  it("B3.12 combinator branches that are $refs are matched by resolved content", () => {
    const mk = (branches: string[]) => ({
      oneOf: branches.map((name) => ({ $ref: `#/$defs/${name}` })),
      $defs: { A: s, B: n, C: b },
    })
    const { diffs } = compareJsonSchema(mk(["A", "B"]), mk(["B", "A", "C"]), { metaKey })
    expect(diffs.filter((d) => d.path[0] === "oneOf")).toMatchObject([
      { action: "add", path: ["oneOf", 2], type: nonBreaking },
    ])
  })

  it("B3.13 an empty combinator array is handled", () => {
    expect(compareJsonSchema({ oneOf: [] }, { oneOf: [] }, { metaKey }).diffs).toEqual([])
    expect(compareJsonSchema({ oneOf: [] }, { oneOf: [s] }, { metaKey }).diffs).toMatchObject([
      { action: "add", type: nonBreaking },
    ])
  })

  it("B3.14 merged output of a combinator keeps array meta on the parent by default", () => {
    const { merged } = compareJsonSchema({ oneOf: [s] }, { oneOf: [s, n] }, { metaKey })
    expect(merged[metaKey]).toEqual({ oneOf: { array: { 1: { action: "add", type: nonBreaking } } } })
  })

  // ISSUE-93 (fixed): the `not` node is classified in the enclosing direction, only its subtree is inverted
  it("B3.15 adding `not` narrows the schema: breaking in a request, non-breaking in a response", () => {
    expect(compareJsonSchema(s, { ...s, not: { const: "" } }, { metaKey }).diffs).toMatchObject([
      { path: ["not"], action: "add", type: breaking },
    ])
    expect(compareJsonSchema({ ...s, not: { const: "" } }, s, { metaKey }).diffs).toMatchObject([
      { path: ["not"], action: "remove", type: nonBreaking },
    ])
  })

  // ISSUE-93 (fixed): inside a component the subtree of `not` takes the opposite of the component's usage scopes
  it("B3.16 `not` inside a component schema is classified against the opposite of its usages", () => {
    const doc = (schema: unknown, response: boolean) => {
      const content = { "application/json": { schema: { $ref: "#/components/schemas/S" } } }
      return {
        openapi: "3.1.0",
        info: { title: "t", version: "1" },
        paths: {
          "/a": response
            ? { get: { responses: { 200: { description: "ok", content } } } }
            : { post: { requestBody: { content }, responses: { 200: { description: "ok" } } } },
        },
        components: { schemas: { S: schema } },
      }
    }
    for (const response of [false, true]) {
      const type = response ? nonBreaking : breaking
      const { diffs } = apiCompare(
        doc({ ...s, not: { maxLength: 5 } }, response),
        doc({ ...s, not: { maxLength: 10 } }, response),
        {
          metaKey,
        },
      )
      expect(diffs.map((d) => [d.path[0], d.type, d.scope])).toEqual([
        ["paths", type, response ? "request" : "response"],
        ["components", type, "components"],
      ])
    }
  })
})

// ISSUE-419: a schema without assertions (`{}`) facing an anyOf / oneOf was wrapped as `anyOf: []` (no value matches),
// so every branch read as a widening and the change was classified in the wrong direction
describe("Block B3 — an empty schema facing a combinator (ISSUE-419)", () => {
  const doc = (version: string, schema: unknown, components: Record<string, unknown> = {}) => ({
    openapi: version,
    info: { title: "t", version: "1" },
    paths: {
      "/x": {
        post: {
          requestBody: { content: { "application/json": { schema } } },
          responses: { 200: { description: "ok", content: { "application/json": { schema } } } },
        },
      },
    },
    components: { schemas: components },
  })
  const types = (version: string, before: unknown, after: unknown, components?: Record<string, unknown>) => {
    const { diffs } = apiCompare(doc(version, before, components), doc(version, after, components), { metaKey })
    return {
      count: diffs.length,
      request: [...new Set(diffs.filter((d) => d.scope === "request").map((d) => d.type))],
      response: [...new Set(diffs.filter((d) => d.scope === "response").map((d) => d.type))],
    }
  }
  const objectBranches = [
    { type: "object", properties: { a: s }, required: ["a"] },
    { type: "object", properties: { b: n }, required: ["b"] },
  ]

  for (const version of ["3.0.3", "3.1.0"]) {
    for (const combiner of ["anyOf", "oneOf"]) {
      // ISSUE-419 (fixed)
      it(`B3.17 ${version}: {} -> ${combiner} [string, number] narrows: request breaking, response non-breaking`, () => {
        expect(types(version, {}, { [combiner]: [s, n] })).toMatchObject({
          request: [breaking],
          response: [nonBreaking],
        })
      })

      // ISSUE-419 (fixed)
      it(`B3.18 ${version}: ${combiner} [string, number] -> {} widens: request non-breaking, response breaking`, () => {
        expect(types(version, { [combiner]: [s, n] }, {})).toMatchObject({
          request: [nonBreaking],
          response: [breaking],
        })
      })

      // ISSUE-419 (fixed): branches that do not collapse into a type list are each compared with the empty schema
      it(`B3.19 ${version}: {} <-> ${combiner} of two object shapes`, () => {
        expect(types(version, {}, { [combiner]: objectBranches })).toMatchObject({
          request: [breaking],
          response: [nonBreaking],
        })
        // a request property removed is risky (POLICY-03), the rest of the widening non-breaking
        const reverse = types(version, { [combiner]: objectBranches }, {})
        expect(reverse.request).not.toContain(breaking)
        expect(reverse.request).toContain(nonBreaking)
        expect(reverse.response).toEqual([breaking])
      })
    }

    // ISSUE-419 (fixed): an annotation next to the empty schema does not make it narrower
    it(`B3.20 ${version}: { description } -> anyOf of two object shapes narrows`, () => {
      expect(types(version, { description: "d" }, { anyOf: objectBranches, description: "d" })).toMatchObject({
        request: [breaking],
        response: [nonBreaking],
      })
    })
  }

  // ISSUE-419 (fixed): a hand-written recursive "any" (an anyOf naming every type) accepts what `{}` accepts. Owner
  // decision 2026-12-21: in OpenAPI 3.0 (no `null` type; `nullable` absent) an anyOf listing all five non-null types
  // (boolean, string, number, object, array; the B3.21 schema also lists integer, a number) counts as accepting any value
  it.each([
    ["3.0.3", false],
    ["3.1.0", true],
  ])("B3.21 %s: {} <-> a recursive anyOf naming every type reports no breaking change", (version, withNull) => {
    const ManualAny = {
      anyOf: [
        b,
        s,
        n,
        { type: "integer" },
        { type: "object", additionalProperties: { $ref: "#/components/schemas/ManualAny" } },
        { type: "array", items: { $ref: "#/components/schemas/ManualAny" } },
        ...(withNull ? [{ type: "null" }] : []),
      ],
    }
    // the same schema written differently: one annotation per usage (as `true` -> `{}`, ISSUE-89 / ISSUE-153)
    const equivalent = { count: 2, request: [annotation], response: [annotation] }
    expect(types(version, {}, { $ref: "#/components/schemas/ManualAny" }, { ManualAny })).toEqual(equivalent)
    expect(types(version, { $ref: "#/components/schemas/ManualAny" }, {}, { ManualAny })).toEqual(equivalent)
  })

  // ISSUE-423 (fixed): an anyOf naming every type was not read as accepting every value as soon as one of its branches
  // carried an annotation (the type-branch collapse keeps branch annotations apart), so `{ description }` facing it was
  // copied into every branch and each branch reported an added `type` (request breaking)
  const everyType = (withNull: boolean, annotate: (type: string) => Record<string, unknown>) => ({
    anyOf: ["boolean", "string", "number", "integer", "object", "array", ...(withNull ? ["null"] : [])].map((type) => ({
      type,
      ...(type === "array" ? { items: { description: "item" } } : {}),
      ...annotate(type),
    })),
  })
  const anyVariants: [string, (type: string) => Record<string, unknown>][] = [
    ["every branch described", () => ({ description: "Same" })],
    ["one branch described", (type) => (type === "string" ? { description: "Same" } : {})],
    ["the integer branch described", (type) => (type === "integer" ? { title: "Int", "x-ext": 1 } : {})],
  ]
  for (const [version, withNull] of [
    ["3.0.3", false],
    ["3.1.0", true],
  ] as const) {
    for (const [label, annotate] of anyVariants) {
      it(`B3.22 ${version}: { description } <-> an anyOf naming every type, ${label}: one annotation per usage`, () => {
        const any = everyType(withNull, annotate)
        const equivalent = { count: 2, request: [annotation], response: [annotation] }
        expect(types(version, { description: "Same" }, any)).toEqual(equivalent)
        expect(types(version, any, { description: "Same" })).toEqual(equivalent)
        expect(types(version, {}, any)).toEqual(equivalent)
      })
    }
  }

  // ISSUE-423 (fixed): annotations are ignored only by the "accepts every value" check; a description changed inside
  // a branch of such an anyOf is still one annotation at the branch
  it("B3.23 a description changed in a branch of an anyOf naming every type is reported at the branch", () => {
    const before = everyType(true, (type) => (type === "string" ? { description: "a" } : {}))
    const after = everyType(true, (type) => (type === "string" ? { description: "b" } : {}))
    const { diffs } = apiCompare(doc("3.1.0", before), doc("3.1.0", after), { metaKey })
    expect(diffs.map((d) => [d.path.slice(-3).join("/"), d.action, d.type])).toEqual([
      ["anyOf/1/description", "replace", annotation],
      ["anyOf/1/description", "replace", annotation],
    ])
  })
})
