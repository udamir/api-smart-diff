import { apiCompare, breaking, compareJsonSchema, jsonSchemaRules, nonBreaking } from "../../src"
import { ExampleResource } from "../helpers"

const metaKey = Symbol("diff")
const s = { type: "string" }
const n = { type: "number" }

const withDefs = (props: Record<string, unknown>, $defs: Record<string, unknown>) => ({
  type: "object",
  properties: props,
  $defs,
})

describe("Block B4 — $ref resolution edge cases", () => {
  it("B4.1 $ref -> inline with identical content yields no diffs", () => {
    const before = withDefs({ a: { $ref: "#/$defs/X" } }, { X: s })
    const after = withDefs({ a: s }, { X: s })
    expect(compareJsonSchema(before, after, { metaKey }).diffs).toEqual([])
    expect(compareJsonSchema(after, before, { metaKey }).diffs).toEqual([])
  })

  it("B4.2 renaming a definition without changing content produces no diff at the usage site", () => {
    const before = withDefs({ a: { $ref: "#/$defs/X" } }, { X: s })
    const after = withDefs({ a: { $ref: "#/$defs/Y" } }, { Y: s })
    const { diffs } = compareJsonSchema(before, after, { metaKey })

    expect(diffs.filter((d) => d.path[0] === "properties")).toEqual([])
    expect(diffs.every((d) => d.type === nonBreaking)).toBe(true)
  })

  it("B4.3 renaming a definition and changing its content reports the change at the usage site", () => {
    const before = withDefs({ a: { $ref: "#/$defs/X" } }, { X: s })
    const after = withDefs({ a: { $ref: "#/$defs/Y" } }, { Y: n })
    const { diffs } = compareJsonSchema(before, after, { metaKey })

    expect(diffs).toContainEqual(expect.objectContaining({ path: ["properties", "a", "type"], type: breaking }))
  })

  it("B4.4 chained references are followed to the final target", () => {
    const mk = (leaf: unknown) =>
      withDefs({ a: { $ref: "#/$defs/A" } }, { A: { $ref: "#/$defs/B" }, B: { $ref: "#/$defs/C" }, C: leaf })
    const { diffs } = compareJsonSchema(mk(s), mk(n), { metaKey })

    expect(diffs).toContainEqual(expect.objectContaining({ path: ["properties", "a", "type"], type: breaking }))
  })

  it("B4.5 a self-recursive schema terminates and classifies the inner change", () => {
    const mk = (leaf: unknown) => ({
      $ref: "#/$defs/Node",
      $defs: { Node: { type: "object", properties: { val: leaf, next: { $ref: "#/$defs/Node" } } } },
    })
    const { diffs } = compareJsonSchema(mk(s), mk(n), { metaKey })

    expect(diffs.length).toBeGreaterThanOrEqual(1)
    expect(diffs.every((d) => d.type === breaking && d.path[d.path.length - 1] === "type")).toBe(true)
  })

  it("B4.6 a reference to the document root terminates", () => {
    const mk = (leaf: unknown) => ({ type: "object", properties: { child: { $ref: "#" }, val: leaf } })
    const { diffs } = compareJsonSchema(mk(s), mk(n), { metaKey })
    expect(diffs).toMatchObject([{ path: ["properties", "val", "type"], type: breaking }])
  })

  // ISSUE-07 (fixed): cycle detection is a string-prefix test on JSON pointers; "#/properties/ab" starts with "#/properties/a",
  // so the second usage is mistaken for a cycle and its content is never compared.
  it("B4.7 sibling properties whose names share a prefix are both resolved", () => {
    const mk = (leaf: unknown) => withDefs({ a: { $ref: "#/$defs/X" }, ab: { $ref: "#/$defs/X" } }, { X: leaf })
    const { diffs } = compareJsonSchema(mk(s), mk(n), { metaKey })

    expect(diffs).toContainEqual(expect.objectContaining({ path: ["properties", "a", "type"] }))
    expect(diffs).toContainEqual(expect.objectContaining({ path: ["properties", "ab", "type"] }))
  })

  // ISSUE-07 (fixed): "#/$defs/PetList/items" starts with "#/$defs/Pet", so Pet is never resolved inside PetList.
  it("B4.8 a definition whose name is a prefix of another definition is resolved inside it", () => {
    const mk = (leaf: unknown) => ({
      $defs: {
        Pet: { type: "object", properties: { name: leaf } },
        PetList: { type: "array", items: { $ref: "#/$defs/Pet" } },
      },
    })
    const { diffs } = compareJsonSchema(mk(s), mk(n), { metaKey })

    expect(diffs).toContainEqual(
      expect.objectContaining({ path: ["$defs", "PetList", "items", "properties", "name", "type"] }),
    )
  })

  // ISSUE-08 (fixed): the $ref result cache and the cycle history live in the closure created by `jsonSchemaRules()`; reusing
  // one rules object for a second comparison serves stale results (or stale "cycle" verdicts) from the first one.
  it("B4.9 a rules object can be reused across independent comparisons", () => {
    const rules = jsonSchemaRules()
    const mk = (leaf: unknown) => withDefs({ a: { $ref: "#/$defs/X" } }, { X: leaf })

    const first = compareJsonSchema(mk(s), mk(s), { rules })
    const second = compareJsonSchema(mk(s), mk(n), { rules })

    expect(first.diffs).toEqual([])
    expect(second.diffs).toContainEqual(expect.objectContaining({ path: ["properties", "a", "type"], type: breaking }))
  })

  // ISSUE-09 (fixed): on a cache hit the diffs are re-annotated with the context of the `$ref` node instead of the changed
  // node, so the second usage gets a generic/wrong description.
  it("B4.10 every usage of a changed $ref gets the same specific description", () => {
    const mk = (leaf: unknown) => withDefs({ a: { $ref: "#/$defs/X" }, b: { $ref: "#/$defs/X" } }, { X: leaf })
    const { diffs } = compareJsonSchema(mk(s), mk(n), { metaKey })

    const a = diffs.find((d) => d.path.join("/") === "properties/a/type")
    const b = diffs.find((d) => d.path.join("/") === "properties/b/type")
    expect(a?.description).toBe("[Replaced] type definition of `a` from `string` to `number`")
    expect(b?.description).toBe("[Replaced] type definition of `b` from `string` to `number`")
  })

  // ISSUE-09 (fixed): the cached `merged` subtree object is reused for every usage, so the merged document contains aliases.
  it("B4.11 merged subtrees of different $ref usages are distinct objects", () => {
    const mk = (leaf: unknown) => withDefs({ a: { $ref: "#/$defs/X" }, b: { $ref: "#/$defs/X" } }, { X: leaf })
    const { merged } = compareJsonSchema(mk(s), mk(n), { metaKey })

    expect(merged.properties.a).not.toBe(merged.properties.b)
  })

  it("B4.12 a broken reference does not throw and is compared as a plain value", () => {
    const before = withDefs({ a: { $ref: "#/$defs/Missing" } }, {})
    expect(compareJsonSchema(before, structuredClone(before), { metaKey }).diffs).toEqual([])

    const fixed = withDefs({ a: { $ref: "#/$defs/X" } }, { X: s })
    const { diffs } = compareJsonSchema(before, fixed, { metaKey })
    expect(diffs.length).toBeGreaterThan(0)
  })

  it("B4.13 keywords next to a $ref are merged into the resolved schema and compared", () => {
    const mk = (desc: string) => withDefs({ a: { $ref: "#/$defs/X", description: desc } }, { X: s })
    const { diffs } = compareJsonSchema(mk("one"), mk("two"), { metaKey })
    expect(diffs).toMatchObject([{ path: ["properties", "a", "description"], action: "replace" }])
  })

  it("B4.14 both `definitions` and `$defs` are crawled and classified", () => {
    const def = compareJsonSchema({ definitions: { X: s } }, { definitions: { X: n } }, { metaKey })
    expect(def.diffs).toMatchObject([{ path: ["definitions", "X", "type"], type: breaking }])

    const defs = compareJsonSchema({ $defs: { X: s } }, { $defs: { X: n } }, { metaKey })
    expect(defs.diffs).toMatchObject([{ path: ["$defs", "X", "type"], type: breaking }])
  })

  it("B4.15 external references are left untouched and do not throw", () => {
    const mk = (ref: string) => withDefs({ a: { $ref: ref } }, {})
    expect(compareJsonSchema(mk("ext.json#/X"), mk("ext.json#/X"), { metaKey }).diffs).toEqual([])
    expect(compareJsonSchema(mk("ext.json#/X"), mk("ext.json#/Y"), { metaKey }).diffs).toHaveLength(1)
  })

  it("B4.16 the same $ref used in many places reports every usage", () => {
    const props = Object.fromEntries(Array.from({ length: 5 }, (_, i) => [`p${i}`, { $ref: "#/$defs/X" }]))
    const { diffs } = compareJsonSchema(withDefs(props, { X: s }), withDefs(props, { X: n }), { metaKey })

    const usages = diffs.filter((d) => d.path[0] === "properties")
    expect(usages).toHaveLength(5)
    expect(usages.every((d) => d.type === breaking)).toBe(true)
  })
})

describe("Block B4 — cyclic $ref chains with sibling content (bundled documents)", () => {
  // ISSUE-51 (fixed): `apiCompare(doc, doc)` never returned for bundled documents whose `$ref` cycles carry sibling
  // content (`{ $ref, description }`): the root-level allOf merge resolved the cycle into itself. The compare session
  // now owns `$ref` resolution (reference stack, ancestor check) and the engine guards against cyclic object graphs.
  const self = {
    definitions: {
      thing: { title: "thing", $ref: "#/definitions/thing", description: "points to itself" },
    },
  }
  const pet = {
    title: "pet",
    type: "object",
    properties: {
      age: { $ref: "#/definitions/age" },
      name: { $ref: "#/definitions/name" },
      species: { type: "string", enum: ["cat", "dog", "bird", "fish"] },
    },
  }
  const ancestor = {
    definitions: {
      name: { type: "string" },
      age: { type: "number" },
      person: {
        title: "person",
        properties: {
          spouse: { $ref: "#/definitions/person", description: "extends person" },
          pet: { $ref: "#/definitions/pet", description: "extends pet" },
          name: { type: "string" },
        },
      },
      pet,
    },
  }
  const indirect = {
    definitions: {
      name: { type: "string" },
      age: { type: "number" },
      parent: {
        title: "parent",
        properties: {
          name: { type: "string" },
          children: { items: { $ref: "#/definitions/child", description: "extends child" }, type: "array" },
        },
      },
      child: {
        title: "child",
        properties: {
          parents: { items: { $ref: "#/definitions/parent", description: "extends parent" }, type: "array" },
          pet: { $ref: "#/definitions/pet", description: "extends pet" },
          name: { type: "string" },
        },
      },
      pet,
    },
  }
  const indirectAncestor = {
    definitions: {
      name: { type: "string" },
      age: { type: "number" },
      pet,
      parent: {
        title: "parent",
        properties: {
          name: { type: "string" },
          child: { $ref: "#/definitions/child", description: "extends child" },
        },
      },
      child: {
        title: "child",
        properties: {
          pet: { $ref: "#/definitions/pet", description: "extends pet" },
          name: { type: "string" },
          children: {
            items: { $ref: "#/definitions/child", description: "extends child" },
            type: "array",
            description: "children",
          },
        },
      },
    },
  }
  const fixtures: Record<string, unknown> = {
    self,
    ancestor,
    indirect,
    indirectAncestor,
    "circular-foo": new ExampleResource("circular-foo.json").clone(),
    "circular-bar": new ExampleResource("circular-bar.json").clone(),
  }

  for (const [name, doc] of Object.entries(fixtures)) {
    it(`B4.17 self-comparing the cyclic document "${name}" terminates without diffs`, () => {
      const started = performance.now()
      const { diffs } = apiCompare(structuredClone(doc), structuredClone(doc), { metaKey })
      expect(performance.now() - started).toBeLessThan(2000)
      expect(diffs).toEqual([])
    })
  }

  it("B4.18 a change inside a cyclic chain with sibling content is reported at every usage", () => {
    const after = structuredClone(ancestor)
    after.definitions.age.type = "integer"
    const { diffs } = apiCompare(structuredClone(ancestor), after, { metaKey })
    expect(diffs.length).toBeGreaterThan(0)
    expect(diffs.every((d) => d.path[d.path.length - 1] === "type" && d.type === breaking)).toBe(true)
  })
})

// ISSUE-320 (fixed) (P8f): a plain `$ref` facing an inline combinator was wrapped into a one-branch combinator before
// the reference was resolved, so a reference to `{ oneOf, discriminator }` compared with an identical inline copy moved
// the discriminator ("[Removed] discriminator `kind`" at `oneOf/0` and "[Added]" at the root)
describe("Block B4 — a reference facing an inline combinator (ISSUE-320)", () => {
  it("B4.19 a reference is resolved before it is compared with an inline combinator", () => {
    const cat = { type: "object", properties: { kind: s, meow: s } }
    const poly = { oneOf: [{ $ref: "#/$defs/Cat" }], discriminator: { propertyName: "kind" } }
    const doc = (pet: unknown) => ({ type: "object", properties: { pet }, $defs: { Pet: poly, Cat: cat } })
    expect(compareJsonSchema(doc({ $ref: "#/$defs/Pet" }), doc(poly), { metaKey }).diffs).toEqual([])
    expect(compareJsonSchema(doc(poly), doc({ $ref: "#/$defs/Pet" }), { metaKey }).diffs).toEqual([])
    // a change is reported as between the inline schemas
    const paths = (before: unknown) =>
      compareJsonSchema(doc(before), doc({ oneOf: poly.oneOf }), { metaKey }).diffs.map((d) => d.path.join("/"))
    expect(paths({ $ref: "#/$defs/Pet" })).toEqual(paths(poly))
    expect(paths(poly)).toHaveLength(1)
  })
})

// ISSUE-420: the exact-match pre-pass of the oneOf / anyOf branch pairing compared the raw branches, so `{ $ref: Cat }`
// paired with `{ $ref: Cat }` without comparing them when Cat changed: the change was reported at the declaration only,
// never at the usage
describe("Block B4 — a changed reference as a oneOf / anyOf branch (ISSUE-420)", () => {
  const cat = (purr: string) => ({ type: "object", properties: { purr: { type: purr } } })
  const dog = { type: "object", properties: { bark: { type: "boolean" } } }
  const doc = (version: string, purr: string, schema: unknown, response: boolean) => {
    const content = { "application/json": { schema } }
    return {
      openapi: version,
      info: { title: "t", version: "1" },
      paths: {
        "/pets": response
          ? { get: { responses: { 200: { description: "ok", content } } } }
          : { post: { requestBody: { content }, responses: { 200: { description: "ok" } } } },
      },
      components: { schemas: { Cat: cat(purr), Dog: dog } },
    }
  }
  const usages: Record<string, unknown> = {
    "oneOf [$ref Cat, $ref Dog]": {
      oneOf: [{ $ref: "#/components/schemas/Cat" }, { $ref: "#/components/schemas/Dog" }],
    },
    "anyOf [$ref Cat, string]": { anyOf: [{ $ref: "#/components/schemas/Cat" }, s] },
    "oneOf [{ properties: { cat: $ref Cat } }, string]": {
      oneOf: [{ type: "object", properties: { cat: { $ref: "#/components/schemas/Cat" } } }, s],
    },
  }

  for (const version of ["3.0.3", "3.1.0"]) {
    for (const [name, schema] of Object.entries(usages)) {
      for (const [from, to] of [
        ["boolean", "string"],
        ["string", "boolean"],
      ]) {
        for (const response of [true, false]) {
          // ISSUE-420 (fixed)
          it(`B4.20 ${version} ${name}: Cat.purr ${from} -> ${to} is reported at the ${response ? "response" : "request"} usage`, () => {
            const { diffs } = apiCompare(doc(version, from, schema, response), doc(version, to, schema, response))
            const scope = response ? "response" : "request"
            expect(diffs.map((d) => [d.path[0], d.scope, d.type, d.path[d.path.length - 1]])).toEqual([
              ["paths", scope, breaking, "type"],
              ["components", "components", breaking, "type"],
            ])
          })
        }
      }
    }
  }

  // ISSUE-420 (fixed): an unchanged referenced branch is still paired without a comparison
  it("B4.21 an unchanged referenced branch yields no diffs", () => {
    const schema = usages["oneOf [$ref Cat, $ref Dog]"]
    expect(apiCompare(doc("3.1.0", "string", schema, true), doc("3.1.0", "string", schema, true)).diffs).toEqual([])
    const reordered = { oneOf: [{ $ref: "#/components/schemas/Dog" }, { $ref: "#/components/schemas/Cat" }] }
    expect(apiCompare(doc("3.1.0", "string", schema, true), doc("3.1.0", "string", reordered, true)).diffs).toEqual([])
  })
})

// ISSUE-421: a self-reference with sibling keywords (`{ $ref: Node, description }`) or inside an allOf was merged
// (`allof-merge` inlines the target, its inner self-reference pointing at the merged node), so the cycle closed two
// levels late and every change inside the recursive component was reported three times (title, child.title,
// child.child.title) at the declaration and again at each usage
describe("Block B4 — a self-reference with sibling keywords or in an allOf (ISSUE-421)", () => {
  const NODE = "#/components/schemas/Node"
  const node = (titleType: string, child: unknown) => ({
    type: "object",
    properties: { child, list: { type: "array", items: child }, title: { type: titleType } },
  })
  const doc = (version: string, titleType: string, child: unknown, response: boolean) => {
    const content = { "application/json": { schema: { $ref: NODE } } }
    return {
      openapi: version,
      info: { title: "t", version: "1" },
      paths: {
        "/node": response
          ? { get: { responses: { 200: { description: "ok", content } } } }
          : { post: { requestBody: { content }, responses: { 200: { description: "ok" } } } },
      },
      components: { schemas: { Node: node(titleType, child) } },
    }
  }
  const variants: Record<string, unknown> = {
    "$ref + description": { $ref: NODE, description: "same" },
    "allOf [$ref]": { allOf: [{ $ref: NODE }] },
    "allOf [$ref, { description }]": { allOf: [{ $ref: NODE }, { description: "same" }] },
  }
  const shape = (diffs: { path: (string | number)[]; scope: string; type: string }[]) =>
    diffs
      .map((d) => [d.path.join("/").replace(/^paths\/.*?\/schema\//, "<usage>/"), d.scope, d.type].join(" "))
      .sort((x, y) => x.localeCompare(y))

  for (const version of ["3.0.3", "3.1.0"]) {
    for (const [name, child] of Object.entries(variants)) {
      for (const [from, to] of [
        ["string", "integer"],
        ["integer", "string"],
      ]) {
        for (const response of [true, false]) {
          // ISSUE-421 (fixed)
          it(`B4.22 ${version} ${name}: title ${from} -> ${to} (${response ? "response" : "request"}) is reported once per location`, () => {
            const plain = { $ref: NODE }
            const expected = shape(
              apiCompare(doc(version, from, plain, response), doc(version, to, plain, response)).diffs,
            )
            expect(expected).toHaveLength(2)
            const { diffs } = apiCompare(doc(version, from, child, response), doc(version, to, child, response))
            expect(shape(diffs)).toEqual(expected)
          })
        }
      }
    }
  }

  // ISSUE-421 (fixed): a change of the sibling keyword itself is reported at the self-reference, not one level down
  it("B4.23 a changed sibling of a self-reference is reported where it is written", () => {
    const { diffs } = apiCompare(
      doc("3.1.0", "string", { $ref: NODE, description: "a" }, true),
      doc("3.1.0", "string", { $ref: NODE, description: "b" }, true),
    )
    expect(diffs.length).toBeGreaterThan(0)
    for (const d of diffs) {
      expect(d.path.join("/")).toMatch(/\/properties\/(child|list\/items)\/description$/)
      expect(d.path.join("/")).not.toMatch(/child\/properties\/child/)
    }
  })

  // ISSUE-421 (fixed): the same in a standalone JSON Schema
  it("B4.24 JSON Schema: a self-reference with a sibling reports a change once", () => {
    const schema = (type: string, sibling: Record<string, unknown>) => ({
      type: "object",
      properties: { child: { $ref: "#/$defs/Node" } },
      $defs: {
        Node: { type: "object", properties: { next: { $ref: "#/$defs/Node", ...sibling }, title: { type } } },
      },
    })
    const paths = (sibling: Record<string, unknown>) =>
      compareJsonSchema(schema("string", sibling), schema("integer", sibling), { metaKey })
        .diffs.map((d) => d.path.join("/"))
        .sort()
    expect(paths({ description: "same" })).toEqual(paths({}))
    expect(paths({})).toHaveLength(2)
  })
})

// ISSUE-422: a cached `$ref` result reused at another usage dropped the count of the nominal diffs nested in it (a
// reference inside it naming the same declaration on both sides), so a oneOf / anyOf branch pair got a different weight
// from a cache hit than from a fresh comparison, and the pairing at a usage depended on the order of the usages
describe("Block B4 — a cached reference result in a oneOf / anyOf branch pairing (ISSUE-422)", () => {
  const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` })
  const props = (type: string) => Object.fromEntries(["d1", "d2", "d3", "d4", "d5"].map((k) => [k, { type }]))
  const res = (name: string) => ({
    get: { responses: { 200: { description: "ok", content: { "application/json": { schema: ref(name) } } } } },
  })
  // /x reads A1 -> A2 through U1 (caching that reference pair), /y reads it as a oneOf branch of U
  const doc = (side: 0 | 1, order: string[]) => ({
    openapi: "3.0.3",
    info: { title: "t", version: "1" },
    paths: Object.fromEntries(order.map((p) => [p, res(p === "/x" ? "U1" : "U")])),
    components: {
      schemas: {
        D: { type: "object", properties: props(side ? "integer" : "string") },
        A1: { type: "object", properties: { a: s, d: ref("D") } },
        A2: { type: "object", properties: { a: s, d: ref("D"), extra: s } },
        U1: { type: "object", properties: { p: ref(side ? "A2" : "A1") } },
        U: {
          oneOf: side
            ? [ref("A2"), { type: "object", properties: { a: s, q: s } }]
            : [ref("A1"), { type: "object", properties: { z: s } }],
        },
      },
    },
  })
  const atY = (order: string[]) =>
    apiCompare(doc(0, order), doc(1, order))
      .diffs.filter((d) => d.path[1] === "/y")
      .map((d) => `${d.action} ${d.path.slice(8).join("/")}`)
      .sort()

  // ISSUE-422
  it("B4.25 a branch pair weighs the same whether its reference result is cached or compared", () => {
    // the branches pair as at the declaration: $ref A1 with $ref A2 (D's change is nominal there), X with Y
    const expected = [
      "add oneOf/0/properties/extra",
      "add oneOf/1/properties/a",
      "add oneOf/1/properties/q",
      "remove oneOf/1/properties/z",
      ...["d1", "d2", "d3", "d4", "d5"].map((k) => `replace oneOf/0/properties/d/properties/${k}/type`),
    ].sort()
    expect(atY(["/y", "/x"])).toEqual(expected)
    expect(atY(["/x", "/y"])).toEqual(expected)
  })
})

// ISSUE-420 follow-up (owner decision 2026-12-21: the pairing that the ISSUE-420 fix introduced is replaced): once
// `{ $ref: S }` was compared with `{ $ref: S }` whenever S changed, the branches were paired by their number of diffs,
// so with many such branches a branch was paired with another reference that happened to differ less (a "removed X"
// and "added Y" in the same branch) and every pair of branches was compared (quadratic). Equal branches are paired with
// each other again, and only those whose targets changed are compared
describe("Block B4 — many changed reference branches in one oneOf / anyOf", () => {
  const ref = (k: number) => ({ $ref: `#/components/schemas/S${k}` })
  // S_k holds p_k before and p_{k+1} after: S_k before equals S_{k-1} after, a pairing with fewer diffs than S_k's own
  const doc = (combinator: string, n: number, side: 0 | 1) => ({
    openapi: "3.0.3",
    info: { title: "t", version: "1" },
    paths: {
      "/a": {
        get: {
          responses: {
            200: {
              description: "ok",
              content: {
                "application/json": { schema: { [combinator]: Array.from({ length: n }, (_, k) => ref(k)) } },
              },
            },
          },
        },
      },
    },
    components: {
      schemas: Object.fromEntries(
        Array.from({ length: n }, (_, k) => [`S${k}`, { type: "object", properties: { [`p${k + side}`]: s } }]),
      ),
    },
  })

  for (const combinator of ["oneOf", "anyOf"]) {
    it(`B4.26 ${combinator}: each $ref branch is paired with the same $ref`, () => {
      const n = 12
      const { diffs } = apiCompare(doc(combinator, n, 0), doc(combinator, n, 1))
      const atUsage = diffs.filter((d) => d.path[0] === "paths").map((d) => `${d.action} ${d.path.slice(9).join("/")}`)
      const expected = Array.from({ length: n }, (_, k) => [
        `remove ${k}/properties/p${k}`,
        `add ${k}/properties/p${k + 1}`,
      ]).flat()
      expect(atUsage.sort()).toEqual(expected.sort())
      // and once per declaration
      expect(diffs.filter((d) => d.path[0] === "components")).toHaveLength(2 * n)
    })
  }
})

// owner decision 2026-12-21 (existing behaviour kept): a branch written as `{ $ref: B, nullable: true }` is a schema
// of its own (B with a sibling keyword), so a change of B is reported inside the component that holds that branch and
// at that component's usages, as for the same reference outside a combinator
describe("Block B4 — a change of B in a `{ $ref: B, nullable: true }` branch", () => {
  const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` })
  const doc = (combinator: string, type: string) => ({
    openapi: "3.0.3",
    info: { title: "t", version: "1" },
    paths: {
      "/a": {
        get: { responses: { 200: { description: "ok", content: { "application/json": { schema: ref("A") } } } } },
      },
    },
    components: {
      schemas: {
        A: {
          type: "object",
          properties: {
            acc: combinator
              ? { [combinator]: [{ ...ref("B"), nullable: true }, ref("C")] }
              : { ...ref("B"), nullable: true },
          },
        },
        B: { type: "object", properties: { name: { type } } },
        C: { type: "object", properties: { id: { type: "integer" } } },
      },
    },
  })

  for (const combinator of ["oneOf", "anyOf", ""]) {
    it(`B4.27 ${combinator || "no combinator"}: reported in B, in A and at A's usage`, () => {
      const branch = combinator ? `${combinator}/0/` : ""
      const { diffs } = apiCompare(doc(combinator, "string"), doc(combinator, "integer"))
      expect(diffs.map((d) => [d.path.join("/"), d.type])).toEqual([
        [
          `paths//a/get/responses/200/content/application/json/schema/properties/acc/${branch}properties/name/type`,
          breaking,
        ],
        [`components/schemas/A/properties/acc/${branch}properties/name/type`, breaking],
        ["components/schemas/B/properties/name/type", breaking],
      ])
    })
  }
})

// ISSUE-427 (fixed): a change inside a component used through `allOf: [{ $ref: X }, ...]` was reported at the merged
// usage path without `origin` (the merge inlines the target, so no `$ref` resolution set it), unlike a plain `$ref`
// usage. `origin` now names the declaration when the value comes from a single `$ref` item; `path` is unchanged.
describe("Block B4 — origin of a change from an allOf `$ref` item (ISSUE-427)", () => {
  const C = (name: string) => `#/components/schemas/${name}`
  const doc = (version: string, response: boolean, schema: unknown, schemas: Record<string, unknown>) => ({
    openapi: version,
    info: { title: "t", version: "1" },
    paths: {
      "/p": response
        ? { get: { responses: { 200: { description: "ok", content: { "application/json": { schema } } } } } }
        : { post: { requestBody: { content: { "application/json": { schema } } }, responses: {} } },
    },
    components: { schemas },
  })
  const run = (
    version: string,
    response: boolean,
    schema: unknown,
    [before, after]: [Record<string, unknown>, Record<string, unknown>],
    afterSchema = schema,
  ) => apiCompare(doc(version, response, schema, before), doc(version, response, afterSchema, after), { metaKey }).diffs
  const show = (diffs: { path: unknown[]; action: string; origin?: { before: unknown[]; after: unknown[] } }[]) =>
    diffs.map((d) => [
      d.path.slice(d.path.indexOf("schema") + 1).join("/") || d.path.join("/"),
      d.action,
      d.origin?.before.join("/"),
      d.origin?.after.join("/"),
    ])
  const obj = (properties: Record<string, unknown>, extra: Record<string, unknown> = {}) => ({
    type: "object",
    properties,
    ...extra,
  })
  const Base = obj({ a: s })

  for (const version of ["3.0.3", "3.1.0"]) {
    for (const response of [false, true]) {
      const where = `${version} ${response ? "response" : "request"}`
      const usage = { allOf: [{ $ref: C("Base") }, { $ref: C("Ext") }] }

      it(`B4.40 ${where}: a property added in one of two allOf $ref items has the item's declaration as origin`, () => {
        const diffs = run(version, response, usage, [
          { Base, Ext: obj({ x: s }) },
          { Base, Ext: obj({ x: s, b: s }) },
        ])
        const ext = "components/schemas/Ext/properties/b"
        expect(show(diffs)).toEqual([
          ["properties/b", "add", ext, ext],
          [ext, "add", undefined, undefined],
        ])
        // and back
        expect(
          show(
            run(version, response, usage, [
              { Base, Ext: obj({ x: s, b: s }) },
              { Base, Ext: obj({ x: s }) },
            ]),
          ),
        ).toEqual([
          ["properties/b", "remove", ext, ext],
          [ext, "remove", undefined, undefined],
        ])
      })

      it(`B4.41 ${where}: a type changed in a single allOf $ref item, as for a plain $ref`, () => {
        const before = { Base, Ext: obj({ b: s }) }
        const after = { Base, Ext: obj({ b: n }) }
        const plain = show(run(version, response, { $ref: C("Ext") }, [before, after]))
        const single = show(run(version, response, { allOf: [{ $ref: C("Ext") }] }, [before, after]))
        const type = "components/schemas/Ext/properties/b/type"
        expect(plain[0]).toEqual(["properties/b/type", "replace", type, type])
        expect(single[0]).toEqual(plain[0])
        expect(show(run(version, response, usage, [before, after]))[0]).toEqual(plain[0])
      })

      it(`B4.42 ${where}: a value contributed by several allOf items or an inline item has no origin`, () => {
        // `a` is required by both items: the merged `required` item comes from two declarations
        const both = (required: string[]) => ({
          Base: obj({ a: s }, { required }),
          Ext: obj({ x: s }, { required }),
        })
        expect(show(run(version, response, usage, [both(["a"]), both([])]))).toEqual([
          ["required/0", "remove", undefined, undefined],
          ["components/schemas/Base/required/0", "remove", undefined, undefined],
          ["components/schemas/Ext/required/0", "remove", undefined, undefined],
        ])
        // an inline item of the usage is the usage itself
        const inline = (properties: Record<string, unknown>) => ({ allOf: [{ $ref: C("Base") }, obj(properties)] })
        expect(show(run(version, response, inline({}), [{ Base }, { Base }], inline({ c: s })))).toEqual([
          ["properties/c", "add", undefined, undefined],
        ])
      })

      it(`B4.43 ${where}: a component that is an allOf of $refs, used by a plain $ref`, () => {
        const Pet = { allOf: [{ $ref: C("Base") }, { $ref: C("Ext") }] }
        const diffs = run(version, response, { $ref: C("Pet") }, [
          { Base, Ext: obj({ b: s }), Pet },
          { Base, Ext: obj({ b: n }), Pet },
        ])
        const type = "components/schemas/Ext/properties/b/type"
        expect(show(diffs)).toEqual([
          ["properties/b/type", "replace", type, type],
          ["components/schemas/Ext/properties/b/type", "replace", undefined, undefined],
          ["components/schemas/Pet/properties/b/type", "replace", type, type],
        ])
      })
    }
  }
})
