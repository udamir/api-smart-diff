import {
  annotation,
  apiCompare,
  breaking,
  compareJsonSchema,
  jsonSchemaRules,
  nonBreaking,
  risky,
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
      // ISSUE-428 (fixed), owner decision 2026-12-22: `scope` names the direction of the location; the opposite
      // direction is used for the classification only (it read `response` for a request body before)
      expect(diffs.map((d) => [d.path[0], d.type, d.scope])).toEqual([
        ["paths", type, response ? "response" : "request"],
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

// ISSUE-424 (fixed): every key next to a combinator (or a `$ref`, or an allOf) except `$defs`, `definitions`, `$schema`
// and `$id` was lifted into every branch, unknown keys included: with the declarations under a key that is not a schema
// keyword (`#/defs/A`), each branch carried them, the branches paired by their lowest diff count and a swap of the
// targets' types was lost (only the declarations were reported, unclassified). Only schema keywords are lifted now.
describe("Block B3 — unknown keys next to a combinator (ISSUE-424)", () => {
  const where = (diffs: { path: unknown[]; action: string; type: string; origin?: { before: unknown[] } }[]) =>
    diffs.map((d) => [d.path.join("/"), d.action, d.type, d.origin?.before.join("/")])
  const container = (key: string, value: unknown): Record<string, unknown> => {
    const [first, second] = key.split("/")
    return second ? { [first]: { [second]: value } } : { [key]: value }
  }

  for (const key of ["defs", "foo/bar", "components/schemas"]) {
    for (const combiner of ["oneOf", "anyOf"]) {
      const doc = (a: string, b: string) => ({
        [combiner]: [{ $ref: `#/${key}/A` }, { $ref: `#/${key}/B` }],
        ...container(key, { A: { type: a }, B: { type: b } }),
      })

      it(`B3.24 ${combiner} of references into #/${key}: swapped target types are reported at the usage`, () => {
        const { diffs } = compareJsonSchema(doc("string", "integer"), doc("integer", "string"), { metaKey })
        // POLICY-160 (owner decision Q1): the union accepts the same values, so the branch changes are annotations;
        // under `components` an annotation at a usage is dropped when the declaration reports the change (POLICY-60)
        const usages: unknown[] =
          key === "components/schemas"
            ? []
            : [
                [`${combiner}/0/type`, "replace", annotation, `${key}/A/type`],
                [`${combiner}/1/type`, "replace", annotation, `${key}/B/type`],
              ]
        expect(where(diffs)).toEqual([
          ...usages,
          // a declaration under a key that is not a schema keyword is not classified; its usages are
          [`${key}/A/type`, "replace", unclassified, undefined],
          [`${key}/B/type`, "replace", unclassified, undefined],
        ])
      })

      it(`B3.25 ${combiner} of references into #/${key}: one target changed`, () => {
        const { diffs, merged } = compareJsonSchema(doc("string", "integer"), doc("boolean", "integer"), { metaKey })
        expect(where(diffs)).toEqual([
          [`${combiner}/0/type`, "replace", breaking, `${key}/A/type`],
          [`${key}/A/type`, "replace", unclassified, undefined],
        ])
        // the unknown key stays at the parent in the merged document
        expect(Object.keys(merged[combiner][0])).not.toContain(key.split("/")[0])
      })
    }
  }

  it("B3.26 a root $ref or allOf next to an unknown container is compared with its target", () => {
    const defs = (a: string) => ({ A: { type: a } })
    for (const [before, after] of [
      [
        { $ref: "#/defs/A", defs: defs("string") },
        { $ref: "#/defs/A", defs: defs("boolean") },
      ],
      [
        { allOf: [{ $ref: "#/defs/A" }], defs: defs("string") },
        { allOf: [{ $ref: "#/defs/A" }], defs: defs("boolean") },
      ],
    ]) {
      const { diffs } = compareJsonSchema(before, after, { metaKey })
      expect(diffs.map((d) => [d.path.join("/"), d.type])).toEqual([
        ["type", breaking],
        ["defs/A/type", unclassified],
      ])
    }
  })

  it("B3.27 an extension or an unknown key next to a combinator is reported once, at the parent", () => {
    const branches = { oneOf: [s, { type: "integer" }] }
    for (const [key, type] of [
      ["x-ext", annotation],
      ["foo", unclassified],
    ] as const) {
      const { diffs, merged } = compareJsonSchema({ ...branches, [key]: 1 }, { ...branches, [key]: 2 }, { metaKey })
      expect(diffs.map((d) => [d.path.join("/"), d.action, d.type])).toEqual([[key, "replace", type]])
      expect(merged.oneOf.some((branch: object) => key in branch)).toBe(false)
    }
  })

  it("B3.28 a property declared next to a oneOf under an unknown container is compared in the branches", () => {
    const doc = (type: string) => ({
      properties: { x: { oneOf: [{ $ref: "#/defs/A" }, { $ref: "#/defs/B" }] } },
      defs: { A: { type }, B: { type: "integer" } },
    })
    const { diffs } = compareJsonSchema(doc("string"), doc("boolean"), { metaKey })
    expect(where(diffs)).toEqual([
      ["properties/x/oneOf/0/type", "replace", breaking, "defs/A/type"],
      ["defs/A/type", "replace", unclassified, undefined],
    ])
  })
})

// ISSUE-425 (fixed): a keyword next to a combinator is lifted into every branch and its changes are reported once, at
// the parent; a branch that declares the keyword itself kept every change of the merged value in the branch, so an item
// added next to the oneOf was reported twice, once at a path that exists in neither document (`oneOf/0/required/2`)
describe("Block B3 — a keyword next to a combinator that a branch also declares (ISSUE-425)", () => {
  const str = { type: "string" }
  const doc = (version: string, response: boolean, schema: unknown) => ({
    openapi: version,
    info: { title: "t", version: "1" },
    paths: {
      "/p": response
        ? { get: { responses: { 200: { description: "ok", content: { "application/json": { schema } } } } } }
        : { post: { requestBody: { content: { "application/json": { schema } } }, responses: {} } },
    },
  })
  const prefix = (response: boolean) =>
    response
      ? "paths//p/get/responses/200/content/application/json/schema/"
      : "paths//p/post/requestBody/content/application/json/schema/"
  const run = (version: string, response: boolean, before: unknown, after: unknown) =>
    apiCompare(doc(version, response, before), doc(version, response, after), { metaKey }).diffs.map((d) => [
      d.path.join("/").replace(prefix(response), ""),
      d.action,
      d.type,
    ])
  const owner = { type: "object", required: ["memberId", "memberName"], properties: { eventType: str, memberId: str } }
  const other = { type: "object", properties: { eventType: str } }

  for (const version of ["3.0.3", "3.1.0"]) {
    for (const response of [false, true]) {
      const where = `${version} ${response ? "response" : "request"}`
      const added = response ? nonBreaking : breaking
      // as for the same keyword without a combinator (a required property dropped from a response is risky, POLICY-03)
      const declared = { type: "object", properties: { eventType: str } }
      const removed = run(version, response, { ...declared, required: ["eventType"] }, declared)[0][2]
      for (const combiner of ["oneOf", "anyOf"]) {
        it(`B3.29 ${where}: required added next to a ${combiner} whose branch has its own required: one diff`, () => {
          const before = { type: "object", [combiner]: [owner, other] }
          const after = { type: "object", required: ["eventType"], [combiner]: [owner, other] }
          expect(run(version, response, before, after)).toEqual([["required/0", "add", added]])
          expect(run(version, response, after, before)).toEqual([["required/0", "remove", removed]])
        })
      }

      it(`B3.30 ${where}: every branch declares required: one diff at the parent`, () => {
        const branches = [owner, { ...other, required: ["eventType"] }]
        const before = { type: "object", required: ["a"], oneOf: branches }
        const after = { type: "object", required: ["a", "memberId"], oneOf: branches }
        expect(run(version, response, before, after)).toEqual([["required/1", "add", added]])
      })

      it(`B3.31 ${where}: a property added next to a oneOf whose branches declare properties: one diff`, () => {
        const branches = [owner, other]
        const before = { type: "object", properties: { a: str }, oneOf: branches }
        const after = { type: "object", properties: { a: str, c: str }, oneOf: branches }
        expect(run(version, response, before, after)).toEqual([["properties/c", "add", nonBreaking]])
      })

      it(`B3.32 ${where}: a required item added inside a branch stays at the branch`, () => {
        const before = { type: "object", required: ["eventType"], oneOf: [owner, other] }
        const after = {
          type: "object",
          required: ["eventType"],
          oneOf: [{ ...owner, required: ["memberId", "memberName", "x"] }, other],
        }
        expect(run(version, response, before, after)).toEqual([["oneOf/0/required/2", "add", added]])
      })
    }
  }
})

// ISSUE-426 (fixed): the set-level equivalence shortcut proves `not: {}` (or `anyOf: [{}]`) on both sides equal and
// reported the whole schema as replaced with an equivalent one, hiding an annotation changed inside it; a pair that is
// equal once the annotation keywords are left out is now compared keyword by keyword
describe("Block B3 — an annotation inside a degenerate subschema (ISSUE-426)", () => {
  const doc = (version: string, response: boolean, schema: unknown) => ({
    openapi: version,
    info: { title: "t", version: "1" },
    paths: {
      "/p": response
        ? { get: { responses: { 200: { description: "ok", content: { "application/json": { schema } } } } } }
        : { post: { requestBody: { content: { "application/json": { schema } } }, responses: {} } },
    },
  })
  const run = (version: string, response: boolean, before: unknown, after: unknown) =>
    apiCompare(doc(version, response, before), doc(version, response, after), { metaKey }).diffs.map((d) => [
      d.path.slice(d.path.indexOf("schema") + 1).join("/"),
      d.action,
      d.type,
    ])
  const cases: [string, unknown, unknown, string, string][] = [
    ["not: {}", { not: {} }, { not: { "x-ext": 1 } }, "not/x-ext", "add"],
    ["anyOf: [{}]", { anyOf: [{}] }, { anyOf: [{ "x-ext": 1 }] }, "anyOf/0/x-ext", "add"],
    ["oneOf: [{}]", { oneOf: [{}] }, { oneOf: [{ "x-ext": 1 }] }, "oneOf/0/x-ext", "add"],
    [
      "not: {} with a description",
      { not: {}, description: "a" },
      { not: {}, description: "b" },
      "description",
      "replace",
    ],
    [
      "not: { description }",
      { not: { description: "a" } },
      { not: { description: "b" } },
      "not/description",
      "replace",
    ],
  ]
  for (const version of ["3.0.3", "3.1.0"]) {
    for (const response of [false, true]) {
      for (const [label, before, after, at, action] of cases) {
        it(`B3.33 ${version} ${response ? "response" : "request"}: an annotation changed in ${label} is reported in place`, () => {
          expect(run(version, response, before, after)).toEqual([[at, action, annotation]])
          const back = action === "add" ? "remove" : action
          expect(run(version, response, after, before)).toEqual([[at, back, annotation]])
        })
      }
    }
  }

  it("B3.34 schemas written differently that accept the same values are still one equivalent-schema annotation", () => {
    const arr = (extra: object) => ({ type: "array", ...extra })
    const { diffs } = compareJsonSchema(arr({ maxItems: 0 }), arr({ items: false }), { metaKey })
    expect(diffs.map((d) => [d.path.join("/"), d.action, d.type])).toEqual([["", "replace", annotation]])
    expect(diffs[0].description).toMatch(/equivalent/)
  })
})

// ISSUE-428 (fixed): a diff inside `not` reported the scope its subtree is classified in (the opposite direction), so a
// change in a request body read `scope: "response"`; the scope now names the direction of the location, the inverted
// scope is kept for the classification only (as `components-negated` was already reported as `components`)
describe("Block B3 — the scope of a diff inside `not` (ISSUE-428)", () => {
  const doc = (version: string, schema: unknown, components: Record<string, unknown> = {}) => ({
    openapi: version,
    info: { title: "t", version: "1" },
    paths: {
      "/p": {
        post: {
          requestBody: { content: { "application/json": { schema } } },
          responses: { 200: { description: "ok", content: { "application/json": { schema } } } },
        },
      },
    },
    components: { schemas: components },
  })
  const run = (
    version: string,
    before: unknown,
    after: unknown,
    components?: [Record<string, unknown>, Record<string, unknown>],
  ) =>
    apiCompare(doc(version, before, components?.[0]), doc(version, after, components?.[1]), { metaKey }).diffs.map(
      (d) => [
        d.path[0] === "components" ? "components" : d.path.includes("requestBody") ? "request" : "response",
        d.path.slice(-2).join("/"),
        d.scope,
        d.type,
      ],
    )

  for (const version of ["3.0.3", "3.1.0"]) {
    it(`B3.35 ${version}: a change inside not keeps the class of B3.10 and names the direction of its location`, () => {
      const before = { not: { type: "number", maximum: 10 } }
      const after = { not: { type: "number", maximum: 20 } }
      expect(run(version, before, after)).toEqual([
        ["request", "not/maximum", "request", breaking],
        ["response", "not/maximum", "response", nonBreaking],
      ])
    })

    it(`B3.36 ${version}: not added, an annotation inside not, and a double negation`, () => {
      expect(run(version, s, { ...s, not: { enum: ["x"] } })).toEqual([
        ["request", "schema/not", "request", breaking],
        ["response", "schema/not", "response", nonBreaking],
      ])
      expect(run(version, { not: s }, { not: { ...s, "x-ext": 1 } })).toEqual([
        ["request", "not/x-ext", "request", annotation],
        ["response", "not/x-ext", "response", annotation],
      ])
      const twice = (maximum: number) => ({ not: { not: { type: "number", maximum } } })
      expect(run(version, twice(10), twice(20))).toEqual([
        ["request", "not/maximum", "request", nonBreaking],
        // a raised maximum of a response, read in its own direction again (POLICY-05)
        ["response", "not/maximum", "response", risky],
      ])
    })

    it(`B3.37 ${version}: a change inside not in a component is reported in the components scope`, () => {
      const ref = { $ref: "#/components/schemas/A" }
      const A = (maximum: number) => ({ not: { type: "number", maximum } })
      const diffs = run(version, ref, ref, [{ A: A(10) }, { A: A(20) }])
      expect(diffs.map(([where, , scope]) => [where, scope])).toEqual([
        ["request", "request"],
        ["response", "response"],
        ["components", "components"],
      ])
    })
  }
})

// ISSUE-479 (fixed; POLICY-24 (a) revised): an added or removed oneOf branch is classified by its own effect on the
// union when the overlap analysis decides it: a value that matches two branches is rejected
describe("Block B3 — an added or removed oneOf branch that overlaps another branch (ISSUE-479)", () => {
  const oas = (schema: unknown) => ({
    openapi: "3.1.0",
    info: { title: "t", version: "1" },
    paths: {
      "/a": {
        post: {
          requestBody: { content: { "application/json": { schema } } },
          responses: { "200": { description: "ok", content: { "application/json": { schema } } } },
        },
      },
    },
  })
  const run = (before: unknown, after: unknown) =>
    apiCompare(oas(before), oas(after)).diffs.map((d) => [d.scope, d.action, d.path.slice(-2).join("/"), d.type])

  it("B3.38 a branch accepting a whole JSON type that another branch accepts makes the oneOf reject it", () => {
    // every string now matches two branches: fewer values (breaking in a request, non-breaking in a response)
    expect(
      run({ oneOf: [s, { type: "integer" }] }, { oneOf: [s, { type: "integer" }, { ...s, description: "x" }] }),
    ).toEqual([
      ["request", "add", "oneOf/2", breaking],
      ["response", "add", "oneOf/2", nonBreaking],
    ])
    // an untyped schema wrapped next to a `null` branch no longer accepts `null`
    expect(run({ required: ["a"] }, { oneOf: [{ type: "null" }, { required: ["a"] }] })).toEqual([
      ["request", "add", "oneOf/0", breaking],
      ["response", "add", "oneOf/0", nonBreaking],
    ])
  })

  it("B3.39 a branch that loses one JSON type and adds another is breaking in both directions", () => {
    expect(run({ oneOf: [s] }, { oneOf: [s, { type: ["string", "integer"] }] })).toEqual([
      ["request", "add", "oneOf/1", breaking],
      ["response", "add", "oneOf/1", breaking],
    ])
  })

  it("B3.40 removing a branch that overlapped another accepts its values again", () => {
    expect(run({ oneOf: [{}, n] }, { oneOf: [{}] })).toEqual([
      ["request", "remove", "oneOf/1", nonBreaking],
      ["response", "remove", "oneOf/1", breaking],
    ])
    // unwrapped: a oneOf of two string branches (no string valid) replaced by one of them
    expect(run({ oneOf: [s, { ...s, description: "x" }] }, s)).toEqual([
      ["request", "remove", "oneOf/1", nonBreaking],
      ["response", "remove", "oneOf/1", breaking],
    ])
  })

  it("B3.41 a partial overlap is not decided: the branch keeps its own class", () => {
    const p = (name: string) => ({ type: "object", properties: { [name]: s } })
    expect(run({ oneOf: [p("p1")] }, { oneOf: [p("p1"), p("p2")] })).toEqual([
      ["request", "add", "oneOf/1", nonBreaking],
      ["response", "add", "oneOf/1", breaking],
    ])
    expect(run({ oneOf: [s] }, { oneOf: [s, { ...s, maxLength: 3 }] })).toEqual([
      ["request", "add", "oneOf/1", nonBreaking],
      ["response", "add", "oneOf/1", nonBreaking],
    ])
    // an anyOf is never narrowed by an added branch
    expect(run({ anyOf: [s] }, { anyOf: [s, n] })).toEqual([
      ["request", "add", "anyOf/1", nonBreaking],
      ["response", "add", "anyOf/1", breaking],
    ])
  })
})
