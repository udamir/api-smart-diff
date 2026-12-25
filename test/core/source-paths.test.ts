import { isDeepStrictEqual } from "node:util"

import { allBreaking, apiCompare, compare, type CompareOptions, type CompareRules, type Diff } from "../../src"
import { setSourcePathChecks } from "../../src/core/sourcePaths"

// every merge run again for its source map must return the value of the first merge (an error is thrown otherwise)
beforeAll(() => setSourcePathChecks(true))
afterAll(() => setSourcePathChecks(false))

type Doc = Record<string, unknown>

const paths = (before: unknown, after: unknown, options: CompareOptions = {}) =>
  apiCompare(before, after, { sourcePaths: true, ...options }).diffs.map((d) => [
    d.action,
    d.path.join("/"),
    d.beforePath,
    d.afterPath,
  ])

const oas = (version: string, pathItems: Doc, schemas: Doc = {}, components: Doc = {}) => ({
  openapi: version,
  info: { title: "x", version: "1" },
  paths: pathItems,
  components: { schemas, ...components },
})
const get = (operation: Doc) => ({ "/pets": { get: { responses: { 200: { description: "ok" } }, ...operation } } })
const body = (schema: Doc) => ({ requestBody: { content: { "application/json": { schema } } } })
const clone = <T>(value: T): T => structuredClone(value)

describe("sourcePaths: where the values of a diff are written", () => {
  describe("option", () => {
    const before = oas("3.1.0", get({}), { P: { type: "string" } })
    const after = oas("3.1.0", get({}), { P: { type: "number" } })

    it("adds no keys without the option", () => {
      for (const options of [{}, { sourcePaths: false }]) {
        const { diffs } = apiCompare(before, after, options)
        expect(diffs.length).toBe(1)
        expect(Object.keys(diffs[0])).not.toContain("beforePath")
        expect(Object.keys(diffs[0])).not.toContain("afterPath")
      }
    })

    it("changes nothing else", () => {
      const on = apiCompare(before, after, { sourcePaths: true })
      const off = apiCompare(before, after)
      expect(on.diffs.map(({ beforePath: _b, afterPath: _a, ...rest }) => rest)).toEqual(off.diffs)
      expect(on.merged).toEqual(off.merged)
      expect(on.diffs[0]).toMatchObject({
        beforePath: "#/components/schemas/P/type",
        afterPath: "#/components/schemas/P/type",
      })
    })
  })

  describe("location kinds", () => {
    const pet = {
      Pet: {
        allOf: [
          { $ref: "#/components/schemas/Base" },
          { type: "object", properties: { legacy: { type: "string" }, name: { type: "string" } } },
        ],
      },
      Base: { type: "object", properties: { id: { type: "integer" } } },
    }
    const usage = get(body({ $ref: "#/components/schemas/Pet" }))

    it("removed value: written on one side, the nearest written ancestor on the other", () => {
      const after = clone(pet)
      delete (after.Pet.allOf[1].properties as Doc).legacy
      expect(paths(oas("3.1.0", usage, pet), oas("3.1.0", usage, after))).toEqual([
        [
          "remove",
          "paths//pets/get/requestBody/content/application/json/schema/properties/legacy",
          "#/components/schemas/Pet/allOf/1/properties/legacy",
          "#/components/schemas/Pet/allOf/1/properties",
        ],
        [
          "remove",
          "components/schemas/Pet/properties/legacy",
          "#/components/schemas/Pet/allOf/1/properties/legacy",
          "#/components/schemas/Pet/allOf/1/properties",
        ],
      ])
    })

    it("$ref item of an allOf: the target, the same at the usage and at the declaration", () => {
      const after = clone(pet)
      after.Base.properties.id.type = "string"
      const result = paths(oas("3.1.0", usage, pet), oas("3.1.0", usage, after))
      expect(result.map((d) => [d[2], d[3]])).toEqual([
        ["#/components/schemas/Base/properties/id/type", "#/components/schemas/Base/properties/id/type"],
        ["#/components/schemas/Base/properties/id/type", "#/components/schemas/Base/properties/id/type"],
        ["#/components/schemas/Base/properties/id/type", "#/components/schemas/Base/properties/id/type"],
      ])
    })

    it("a $ref used twice: the same locations at both usages", () => {
      const twice = { "/a": usage["/pets"], "/b": usage["/pets"] }
      const after = clone(pet)
      ;(after.Pet.allOf[1].properties as Record<string, Doc>).name.type = "number"
      const result = paths(oas("3.1.0", twice, pet), oas("3.1.0", twice, after))
      expect(result.length).toBe(3)
      for (const d of result) {
        expect([d[2], d[3]]).toEqual([
          "#/components/schemas/Pet/allOf/1/properties/name/type",
          "#/components/schemas/Pet/allOf/1/properties/name/type",
        ])
      }
    })

    it("inline allOf items and nested allOf", () => {
      const before = { allOf: [{ allOf: [{ properties: { a: { type: "string" } } }] }, { properties: { b: {} } }] }
      const after = { allOf: [{ allOf: [{ properties: { a: { type: "number" } } }] }, { properties: { b: {} } }] }
      expect(paths(before, after)).toEqual([
        ["replace", "properties/a/type", "#/allOf/0/allOf/0/properties/a/type", "#/allOf/0/allOf/0/properties/a/type"],
      ])
    })

    it("$ref target with allOf", () => {
      const a = (type: string) => ({ allOf: [{ properties: { x: { type } } }, { required: ["x"] }] })
      const use = get(body({ $ref: "#/components/schemas/A" }))
      expect(paths(oas("3.1.0", use, { A: a("string") }), oas("3.1.0", use, { A: a("number") }))).toEqual([
        [
          "replace",
          "paths//pets/get/requestBody/content/application/json/schema/properties/x/type",
          "#/components/schemas/A/allOf/0/properties/x/type",
          "#/components/schemas/A/allOf/0/properties/x/type",
        ],
        [
          "replace",
          "components/schemas/A/properties/x/type",
          "#/components/schemas/A/allOf/0/properties/x/type",
          "#/components/schemas/A/allOf/0/properties/x/type",
        ],
      ])
    })

    it("$ref siblings", () => {
      const schemas = (d: string) => ({ A: { type: "object" }, B: { $ref: "#/components/schemas/A", description: d } })
      expect(paths(oas("3.1.0", {}, schemas("a")), oas("3.1.0", {}, schemas("b")))).toEqual([
        [
          "replace",
          "components/schemas/B/description",
          "#/components/schemas/B/description",
          "#/components/schemas/B/description",
        ],
      ])
    })

    it("keywords lifted into combinator branches: the node that writes them", () => {
      const schemas = (d: string) => ({
        P: {
          type: "object",
          properties: {
            v: { oneOf: [{ type: "string", nullable: true }, { type: "array" }], nullable: true, description: d },
          },
        },
      })
      expect(paths(oas("3.0.3", {}, schemas("a")), oas("3.0.3", {}, schemas("b")))).toEqual([
        [
          "replace",
          "components/schemas/P/properties/v/description",
          "#/components/schemas/P/properties/v/description",
          "#/components/schemas/P/properties/v/description",
        ],
      ])
      const branch = (t: string) => ({
        type: "object",
        properties: { a: {} },
        oneOf: [{ properties: { b: { type: t } } }, { required: ["b"] }],
      })
      expect(paths(branch("string"), branch("number"))).toEqual([
        ["replace", "oneOf/0/properties/b/type", "#/oneOf/0/properties/b/type", "#/oneOf/0/properties/b/type"],
      ])
    })

    it("required merged from two items", () => {
      const before = { allOf: [{ required: ["a"] }, { required: ["b"], properties: { a: {} } }] }
      const after = { allOf: [{ required: ["a"] }, { properties: { a: {} } }] }
      expect(paths(before, after)).toEqual([["remove", "required/1", "#/allOf/1/required/0", "#/allOf/0/required"]])
    })

    it("a contradiction merged to false: the node", () => {
      expect(paths({ allOf: [{ type: "string" }, {}] }, { allOf: [{ type: "string" }, { type: "number" }] })).toEqual([
        ["replace", "", "#", "#"],
      ])
    })

    it("a cycle", () => {
      const n = (t: string) => ({ N: { properties: { next: { $ref: "#/components/schemas/N" }, v: { type: t } } } })
      expect(paths(oas("3.1.0", {}, n("string")), oas("3.1.0", {}, n("number")))).toEqual([
        [
          "replace",
          "components/schemas/N/properties/v/type",
          "#/components/schemas/N/properties/v/type",
          "#/components/schemas/N/properties/v/type",
        ],
      ])
    })

    it("a path-level parameter: where it is written, not the operation", () => {
      const item = (t: string) => ({
        "/pets": {
          parameters: [{ name: "t", in: "query", schema: { type: t } }],
          get: { responses: { 200: { description: "ok" } } },
        },
      })
      expect(paths(oas("3.1.0", item("string")), oas("3.1.0", item("integer")))).toEqual([
        [
          "replace",
          "paths//pets/get/parameters/0/schema/type",
          "#/paths/~1pets/parameters/0/schema/type",
          "#/paths/~1pets/parameters/0/schema/type",
        ],
      ])
    })

    it("a renamed component: its key on each side", () => {
      const use = (name: string) => get(body({ $ref: `#/components/schemas/${name}` }))
      const schema = (t: string) => ({ type: "object", properties: { x: { type: t }, y: { type: "string" } } })
      expect(
        paths(oas("3.1.0", use("A"), { A: schema("string") }), oas("3.1.0", use("B"), { B: schema("integer") })),
      ).toEqual([
        [
          "replace",
          "paths//pets/get/requestBody/content/application/json/schema/properties/x/type",
          "#/components/schemas/A/properties/x/type",
          "#/components/schemas/B/properties/x/type",
        ],
        ["rename", "components/schemas", "#/components/schemas/A", "#/components/schemas/B"],
        [
          "replace",
          // ISSUE-481: a change inside a renamed entry is reported at the after key; its source paths still point at
          // the renamed entries on each side (owner decision 19)
          "components/schemas/B/properties/x/type",
          "#/components/schemas/A/properties/x/type",
          "#/components/schemas/B/properties/x/type",
        ],
      ])
    })

    it("a renamed path: the change inside it at the after key, its sources on each side", () => {
      const item = (t: string) => ({
        get: { responses: { 200: { description: "ok", content: { "application/json": { schema: { type: t } } } } } },
      })
      expect(
        paths(oas("3.1.0", { "/pets/{id}": item("string") }), oas("3.1.0", { "/pets/{petId}": item("number") })),
      ).toEqual([
        ["rename", "paths", "#/paths/~1pets~1%7Bid%7D", "#/paths/~1pets~1%7BpetId%7D"],
        [
          "replace",
          // ISSUE-481 (owner decision 22): `path` uses the after key
          "paths//pets/{petId}/get/responses/200/content/application/json/schema/type",
          "#/paths/~1pets~1%7Bid%7D/get/responses/200/content/application~1json/schema/type",
          "#/paths/~1pets~1%7BpetId%7D/get/responses/200/content/application~1json/schema/type",
        ],
      ])
    })

    it("external documents: the externalSources key and the fragment", () => {
      const ext = (t: string) => ({ "schemas/pet.yaml": { Base: { type: "object", properties: { id: { type: t } } } } })
      const schemas = { Pet: { allOf: [{ $ref: "schemas/pet.yaml#/Base" }, { properties: { n: {} } }] } }
      const result = paths(oas("3.1.0", {}, schemas), oas("3.1.0", {}, schemas), {
        externalSources: { before: ext("integer"), after: ext("string") },
      })
      expect(result).toEqual([
        [
          "replace",
          "components/schemas/Pet/allOf/0/properties/id/type",
          "schemas/pet.yaml#/Base/properties/id/type",
          "schemas/pet.yaml#/Base/properties/id/type",
        ],
      ])
    })

    it("a default the normalization fills in: the node on the side that does not write it", () => {
      const param = (extra: Doc) =>
        get({ parameters: [{ name: "t", in: "query", schema: { type: "string" }, ...extra }] })
      expect(paths(oas("3.1.0", param({})), oas("3.1.0", param({ style: "spaceDelimited" })))).toEqual([
        [
          "replace",
          "paths//pets/get/parameters/0/style",
          "#/paths/~1pets/get/parameters/0",
          "#/paths/~1pets/get/parameters/0/style",
        ],
      ])
      expect(paths(oas("3.0.3", param({ required: false })), oas("3.0.3", param({ required: true })))).toEqual([
        [
          "add",
          "paths//pets/get/parameters/0/required",
          "#/paths/~1pets/get/parameters/0",
          "#/paths/~1pets/get/parameters/0/required",
        ],
      ])
    })

    it("a container the normalization creates: the node that would hold it", () => {
      const item = (extra: Doc) => ({ "/p": { get: { responses: { 200: { description: "a" } }, ...extra } } })
      expect(paths(oas("3.0.3", item({})), oas("3.0.3", item({ tags: ["t"] })))).toEqual([
        ["add", "paths//p/get/tags/0", "#/paths/~1p/get", "#/paths/~1p/get/tags/0"],
      ])
    })

    it("encodes pointer segments for a URI fragment", () => {
      const p = (t: string) => ({ "/a b/{id}": { get: { responses: { 200: { description: t } } } } })
      expect(paths(oas("3.1.0", p("x")), oas("3.1.0", p("y")))[0][2]).toBe(
        "#/paths/~1a%20b~1%7Bid%7D/get/responses/200/description",
      )
    })
  })

  describe("normalizations", () => {
    it("const read as enum", () => {
      expect(paths({ const: "a" }, { const: "b" })).toEqual([["replace", "const", "#/const", "#/const"]])
      expect(paths({ const: "a" }, { enum: ["a", "b"] })).toEqual([["add", "enum/1", "#/const", "#/enum/1"]])
    })

    it("example read as examples", () => {
      expect(
        paths(oas("3.1.0", {}, { P: { example: "a" } }), oas("3.1.0", {}, { P: { examples: ["a", "b"] } })),
      ).toEqual([
        [
          "add",
          "components/schemas/P/examples/1",
          "#/components/schemas/P/example",
          "#/components/schemas/P/examples/1",
        ],
      ])
    })

    it("OpenAPI 3.0 nullable and type lists", () => {
      const v30 = (schema: Doc) => ({
        openapi: "3.0.3",
        info: { title: "x", version: "1" },
        paths: {},
        components: { schemas: { P: schema } },
      })
      expect(paths(v30({ type: "string", nullable: true }), v30({ type: "string" }))).toEqual([
        ["remove", "components/schemas/P/nullable", "#/components/schemas/P/nullable", "#/components/schemas/P"],
      ])
      expect(paths({ type: ["string", "null"] }, { type: ["string"] })).toEqual([
        ["remove", "type/1", "#/type/1", "#/type"],
      ])
    })

    it("draft-04 boolean exclusiveMinimum read as the bound", () => {
      const s = (min: number) => ({
        $schema: "http://json-schema.org/draft-04/schema#",
        minimum: min,
        exclusiveMinimum: true,
      })
      expect(paths(s(1), s(2))).toEqual([["replace", "exclusiveMinimum", "#/minimum", "#/minimum"]])
    })

    it("deduplicated lists: the item by value", () => {
      expect(paths({ enum: ["a", "a", "b"] }, { enum: ["a", "a", "c"] })).toEqual([
        ["replace", "enum/1", "#/enum/2", "#/enum/2"],
      ])
      expect(paths({ required: ["a", "a", "b"] }, { required: ["a", "a"] })).toEqual([
        ["remove", "required/1", "#/required/2", "#/required"],
      ])
    })

    it("an added oneOf branch: the written branch, the list on the other side", () => {
      // classified by its effect on the union (an overlapping branch narrows a request); the locations do not change
      expect(paths({ oneOf: [{ type: "object" }] }, { oneOf: [{ type: "object" }, {}] })).toEqual([
        ["add", "oneOf/1", "#/oneOf", "#/oneOf/1"],
      ])
    })

    it("a schema wrapped into a combinator", () => {
      expect(paths({ anyOf: [{ type: "string" }] }, { type: "number" })).toEqual([
        ["replace", "anyOf/0/type", "#/anyOf/0/type", "#/type"],
      ])
    })

    it("OpenAPI 3.2 dataValue and xml nodeType adapters", () => {
      const ex = (example: Doc) =>
        get({ parameters: [{ name: "t", in: "query", schema: {}, examples: { a: example } }] })
      expect(paths(oas("3.2.0", ex({ value: 1 })), oas("3.2.0", ex({ dataValue: 2 })))).toEqual([
        [
          "replace",
          "paths//pets/get/parameters/0/examples/a/dataValue",
          "#/paths/~1pets/get/parameters/0/examples/a/value",
          "#/paths/~1pets/get/parameters/0/examples/a/dataValue",
        ],
      ])
      const xml = (x: Doc) => oas("3.2.0", {}, { P: { type: "string", xml: x } })
      expect(paths(xml({ attribute: true }), xml({ nodeType: "element" }))).toEqual([
        [
          "replace",
          "components/schemas/P/xml/nodeType",
          "#/components/schemas/P/xml/attribute",
          "#/components/schemas/P/xml/nodeType",
        ],
      ])
    })

    it("OpenAPI 3.1 reference with a description override", () => {
      const p = (d: string) => get({ parameters: [{ $ref: "#/components/parameters/P", description: d }] })
      const parameters = { P: { name: "t", in: "query", description: "x", schema: { type: "string" } } }
      expect(paths(oas("3.1.0", p("a"), {}, { parameters }), oas("3.1.0", p("b"), {}, { parameters }))).toEqual([
        [
          "replace",
          "paths//pets/get/parameters/0/description",
          "#/paths/~1pets/get/parameters/0/description",
          "#/paths/~1pets/get/parameters/0/description",
        ],
      ])
    })
  })
})

// ---- property test over the compatibility corpus ----

const decode = (segment: string) => decodeURIComponent(segment).replace(/~1/g, "/").replace(/~0/g, "~")

const resolveUri = (uri: string, root: unknown, external: Record<string, unknown> | undefined) => {
  const hash = uri.indexOf("#")
  const file = uri.slice(0, hash)
  let value = file ? external?.[file] : root
  if (value === undefined) {
    return { found: false, value: undefined }
  }
  const pointer = uri.slice(hash + 1)
  for (const segment of pointer ? pointer.slice(1).split("/") : []) {
    const key = decode(segment)
    if (typeof value !== "object" || value === null || !Object.prototype.hasOwnProperty.call(value, key)) {
      return { found: false, value: undefined }
    }
    value = (value as Record<string, unknown>)[key]
  }
  return { found: true, value }
}

const isObject = (value: unknown) => typeof value === "object" && value !== null

// the written value is the diff value, holds it (a value wrapped into a list), or is a container it is made from
const contributes = (written: unknown, value: unknown) =>
  isDeepStrictEqual(written, value) ||
  isObject(written) ||
  (Array.isArray(value) && value.some((item) => isDeepStrictEqual(item, written))) ||
  // a keyword the compared one is normalized from (`nullable: true`, `attribute: true`, a boolean bound)
  typeof written === "boolean"

const isDbApiDocument = (document: unknown) => isObject(document) && "dbapi" in (document as object)

// DBAPI (D-13): the location is a written string that the expansion turns into an object, so it is a strict ancestor
// of the diff path (`c: bigint` for `c/nullable`); in a rename at a map it is the renamed member (`properties/qty`)
const compactAncestor = (uri: string, path: (string | number)[], rename: boolean) => {
  const hash = uri.indexOf("#")
  const segments = uri
    .slice(hash + 2)
    .split("/")
    .map(decode)
  const length = Math.min(segments.length, path.length)
  return (
    !uri.slice(0, hash) &&
    (rename ? segments.length === path.length + 1 : segments.length < path.length) &&
    segments.slice(0, length).every((s, i) => s === String(path[i]))
  )
}

const checkDiff = (diff: Diff, before: unknown, after: unknown, options: CompareOptions | undefined): string[] => {
  const problems: string[] = []
  for (const side of ["before", "after"] as const) {
    const uri = side === "before" ? diff.beforePath : diff.afterPath
    const where = `${diff.action} ${diff.path.join("/")} ${side}Path ${uri}`
    if (typeof uri !== "string") {
      problems.push(`${where}: missing`)
      continue
    }
    const external = options?.externalSources?.[side] as Record<string, unknown> | undefined
    const { found, value } = resolveUri(uri, side === "before" ? before : after, external)
    if (!found) {
      problems.push(`${where}: does not resolve`)
      continue
    }
    const absent = (side === "before" && diff.action === "add") || (side === "after" && diff.action === "remove")
    // the keyword is written with the value the engine reads differently (a protobuf type or reference name)
    const sameKeyword = uri.endsWith(`/${String(diff.path[diff.path.length - 1])}`) && typeof value === "string"
    // a value written alone that the normalization reads as a list (`type: x` as `type: [x]`, `const` as `enum`)
    const wrapped = typeof diff.path[diff.path.length - 1] === "number" && !isObject(value)
    // DBAPI (D-13): a declaration or member written in compact form (`c: bigint`) is the location of every value the
    // expansion gives it (`c/nullable`, `c/foreignKeys/fk`) and of the member itself in a rename at its map; a string
    // leaf at the diff path itself (`comment`) is still checked
    const compact =
      isDbApiDocument(before) && typeof value === "string" && compactAncestor(uri, diff.path, diff.action === "rename")
    if (absent || diff.action === "rename") {
      if (!isObject(value) && !wrapped && !compact) {
        problems.push(`${where}: the ancestor of an absent value is not a container`)
      }
    } else if (!contributes(value, diff[side]) && !sameKeyword && !compact) {
      problems.push(`${where}: ${JSON.stringify(value)} is not ${JSON.stringify(diff[side])}`)
    }
  }
  return problems
}

// D-13: a list written as `[...]` that a transform wraps into an object (`{keys: [...]}`) is compared as the child
// `keys`; its location is the written list itself, so `keys/1` maps to the list element
describe("T-81 sourcePaths: list-wrap step (D-13)", () => {
  // the transform of the collection (a transform is not applied to a list itself): each list member becomes `{keys}`
  // holding a copy of the list, as the DBAPI expansion does (the very list object would be found by identity)
  const wrapMembers = (members: unknown): unknown =>
    typeof members === "object" && members !== null
      ? Object.fromEntries(
          Object.entries(members).map(([name, member]) => [
            name,
            Array.isArray(member) ? { keys: structuredClone(member) } : member,
          ]),
        )
      : members
  const rules: CompareRules = {
    "/indexes": {
      $: allBreaking,
      transform: [(before: unknown, after: unknown) => [wrapMembers(before), wrapMembers(after)]],
      "/**": { $: allBreaking },
    },
  }
  const doc = (index: unknown) => ({ indexes: { i: index } })
  const run = (before: unknown, after: unknown) =>
    compare(doc(before), doc(after), { rules, sourcePaths: true }).diffs.map((d) => [
      d.action,
      d.path.join("/"),
      d.beforePath,
      d.afterPath,
    ])

  it("T-81 a label changed in the wrapped list maps to the element on both sides", () => {
    expect(run(["a", "b"], ["a", "c"])).toEqual([["replace", "indexes/i/keys/1", "#/indexes/i/1", "#/indexes/i/1"]])
  })

  it("T-81 an element added to the wrapped list maps to the new element, the before side to the list", () => {
    expect(run(["a"], ["a", "b"])).toEqual([["add", "indexes/i/keys/1", "#/indexes/i", "#/indexes/i/1"]])
  })

  it("T-81 an element removed from the wrapped list maps to the old element, the after side to the list", () => {
    expect(run(["a", "b"], ["a"])).toEqual([["remove", "indexes/i/keys/1", "#/indexes/i/1", "#/indexes/i"]])
  })

  it("T-81 the written object form still maps through its own keys", () => {
    expect(run({ keys: ["a"] }, ["a", "b"])).toEqual([["add", "indexes/i/keys/1", "#/indexes/i/keys", "#/indexes/i/1"]])
  })

  it("T-81 a list on the before side only maps the after side through its written object form", () => {
    expect(run(["a"], { keys: ["a", "b"] })).toEqual([["add", "indexes/i/keys/1", "#/indexes/i", "#/indexes/i/keys/1"]])
  })

  it("T-81 the object form on both sides maps through its own keys", () => {
    expect(run({ keys: ["a", "b"] }, { keys: ["a", "c"] })).toEqual([
      ["replace", "indexes/i/keys/1", "#/indexes/i/keys/1", "#/indexes/i/keys/1"],
    ])
  })

  it("T-81 lists of differing length by more than one map each new element", () => {
    expect(run(["a"], ["a", "b", "c"])).toEqual([
      ["add", "indexes/i/keys/1", "#/indexes/i", "#/indexes/i/1"],
      ["add", "indexes/i/keys/2", "#/indexes/i", "#/indexes/i/2"],
    ])
  })

  it("T-81 an empty list filled maps the new element, the before side to the empty list", () => {
    expect(run([], ["a"])).toEqual([["add", "indexes/i/keys/0", "#/indexes/i", "#/indexes/i/0"]])
  })
})

describe("sourcePaths: property test over the compatibility corpus", async () => {
  const { readdirSync, readFileSync } = await import("node:fs")
  const { join } = await import("node:path")
  process.env.ASD_COMPAT_COLLECT = "1"
  const compat = await import("../helpers/compat")
  try {
    const dir = join(import.meta.dirname, "..", "compat")
    const files = (readdirSync(dir, { recursive: true }) as string[])
      .filter((file) => file.endsWith(".test.ts"))
      .map((file) => join(dir, file))
      .filter((file) => readFileSync(file, "utf8").includes("runCases("))
      .sort()
    for (const file of files) {
      await import(file)
    }
  } finally {
    delete process.env.ASD_COMPAT_COLLECT
  }
  const variants = compat.collected.flatMap((group) => group.variants)

  it("collects the corpus", () => {
    expect(variants.length).toBeGreaterThan(1000)
  })

  it("every path resolves to the diff value, a value it is made of, or the nearest written ancestor; nothing else changes", () => {
    const problems: string[] = []
    let checked = 0
    for (const v of variants) {
      let on, off
      try {
        off = compat.compareVariant(v)
        on = compat.compareVariant({ ...v, options: { ...v.options, sourcePaths: true } })
      } catch {
        continue
      }
      if (off.diffs.some((d) => "beforePath" in d || "afterPath" in d)) {
        problems.push(`${v.id}: paths without the option`)
      }
      const stripped = on.diffs.map(({ beforePath: _b, afterPath: _a, ...rest }) => rest)
      if (!isDeepStrictEqual(stripped, off.diffs)) {
        problems.push(`${v.id}: the diffs differ with the option`)
      }
      for (const diff of on.diffs) {
        checked++
        for (const problem of checkDiff(diff, v.before, v.after, v.options)) {
          problems.push(`${v.id}: ${problem}`)
        }
      }
    }
    expect(checked).toBeGreaterThan(1000)
    expect(problems).toEqual([])
  }, 60_000)
})
