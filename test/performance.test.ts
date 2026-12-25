import { spawnSync } from "node:child_process"

import { type CompareResult, compareDbApi, compareJsonSchema, compareOpenApi, compareProtoApi } from "../src"
import { normalize } from "../src/dbapi/dbapi.normalize"
import { buildProto } from "./helpers"
import {
  DBAPI_ADDED,
  DBAPI_CHANGED_ENUM,
  DBAPI_DROPPED,
  DBAPI_ENUMS,
  DBAPI_NARROWED,
  DBAPI_RENAMED,
  DBAPI_WIDENED,
  dbApiCorpus,
} from "./helpers/dbapi-corpus"
import { onePercent, protoCorpus, type ProtoCorpusOptions } from "./helpers/proto-corpus"

// T-85: every expansion of a DBAPI declaration (`expandMember`) is one `normalize` call of a document holding that
// declaration; `expandDatabase` (the effective language, read once per side) calls it with `dbapi` and `database` only
vi.mock("../src/dbapi/dbapi.normalize", async (importOriginal) => {
  const original = await importOriginal<typeof import("../src/dbapi/dbapi.normalize")>()
  return { ...original, normalize: vi.fn(original.normalize) }
})

const wide = (n: number, firstType: string) => ({
  type: "object",
  properties: Object.fromEntries(
    Array.from({ length: n }, (_, i) => [`p${i}`, { type: i === 0 ? firstType : "string" }]),
  ),
})
const deep = (depth: number, leaf: unknown): any =>
  depth === 0 ? leaf : { type: "object", properties: { c: deep(depth - 1, leaf) } }

const oas = (schema: unknown, response: boolean) => ({
  openapi: "3.0.0",
  paths: {
    "/p": {
      post: response
        ? { responses: { 200: { description: "ok", content: { "application/json": { schema } } } } }
        : { requestBody: { content: { "application/json": { schema } } }, responses: {} },
    },
  },
})

/** minimum wall time of `runs` executions, to dampen scheduler noise */
const time = (fn: () => unknown, runs = 2) => {
  let best = Number.POSITIVE_INFINITY
  for (let i = 0; i < runs; i++) {
    const started = performance.now()
    fn()
    best = Math.min(best, performance.now() - started)
  }
  return best
}

describe("Block F — performance characteristics", () => {
  it("F1 a 2000-property object schema compares in well under a second", () => {
    expect(time(() => compareJsonSchema(wide(2000, "string"), wide(2000, "number")))).toBeLessThan(1500)
  })

  // ISSUE-05 (fixed): the root key was recomputed for every child (quadratic in object width); 1000 -> 4000 properties
  // now scales linearly.
  it("F2 comparison time grows linearly with the number of sibling properties", () => {
    const small = time(() => compareJsonSchema(wide(1000, "string"), wide(1000, "number")))
    const large = time(() => compareJsonSchema(wide(4000, "string"), wide(4000, "number")))
    expect(large / small).toBeLessThan(5.5)
  })

  // ISSUE-06 (fixed): reversed (response) rules are produced by `transformCompareRules`, which wraps every function rule so
  // that its result is re-cloned on every invocation; response schemas therefore compare several times slower than
  // request schemas of the same shape.
  it("F3 response schemas compare in a similar time to request schemas", () => {
    const request = time(() => compareOpenApi(oas(wide(1500, "s"), false), oas(wide(1500, "n"), false)))
    const response = time(() => compareOpenApi(oas(wide(1500, "s"), true), oas(wide(1500, "n"), true)))
    expect(response / request).toBeLessThan(2)
  })

  it("F4 a 150-level deep schema compares quickly despite allOf merging at every level", () => {
    expect(time(() => compareJsonSchema(deep(150, { type: "string" }), deep(150, { type: "number" })))).toBeLessThan(
      1000,
    )
  })

  it("F5 many usages of the same $ref are served from the result cache", () => {
    const refs = (n: number, type: string) => ({
      openapi: "3.0.0",
      paths: Object.fromEntries(
        Array.from({ length: n }, (_, i) => [
          `/p${i}`,
          {
            get: {
              responses: {
                200: {
                  description: "ok",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/E" } } },
                },
              },
            },
          },
        ]),
      ),
      components: { schemas: { E: { type: "object", properties: { code: { type } } } } },
    })
    expect(time(() => compareOpenApi(refs(500, "string"), refs(500, "integer")))).toBeLessThan(1500)
  })

  it("F6 combinator matching of 40 x 40 branches stays fast", () => {
    const combo = (n: number, type: string) => ({
      oneOf: Array.from({ length: n }, (_, i) => ({
        type: "object",
        properties: { [`k${i}`]: { type: i === 0 ? type : "string" } },
      })),
    })
    expect(time(() => compareJsonSchema(combo(40, "string"), combo(40, "number")))).toBeLessThan(1000)
  })

  // DESIGN_PROPOSALS §8: a large real-world-sized document (petstore replicated 60x, ~770 KB per side)
  const big = (n: number, mutate: boolean) => {
    const seed = {
      openapi: "3.0.0",
      paths: {
        "/pet": {
          post: {
            requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Pet" } } } },
            responses: {
              200: {
                description: "ok",
                content: { "application/json": { schema: { $ref: "#/components/schemas/Pet" } } },
              },
            },
          },
        },
        "/pet/{id}": {
          get: {
            parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
            responses: {
              200: {
                description: "ok",
                content: { "application/json": { schema: { $ref: "#/components/schemas/Pet" } } },
              },
            },
          },
        },
      },
      components: {
        schemas: {
          Pet: {
            type: "object",
            required: ["id", "name"],
            properties: {
              id: { type: "integer" },
              name: { type: "string" },
              tags: { type: "array", items: { $ref: "#/components/schemas/Tag" } },
            },
          },
          Tag: { type: "object", properties: { id: { type: "integer" }, name: { type: "string" } } },
        },
      },
    }
    const doc: any = { openapi: "3.0.0", paths: {}, components: { schemas: {} } }
    for (let i = 0; i < n; i++) {
      const text = JSON.stringify(seed).replace(
        /#\/components\/schemas\/(\w+)"/g,
        (_m, name) => `#/components/schemas/${name}${i}"`,
      )
      const copy = JSON.parse(text)
      for (const [p, item] of Object.entries(copy.paths)) doc.paths[`/v${i}${p}`] = item
      for (const [name, schema] of Object.entries(copy.components.schemas))
        doc.components.schemas[`${name}${i}`] = schema
    }
    if (mutate) {
      doc.components.schemas.Pet0.properties.name.type = "integer"
    }
    return doc
  }

  it("F7 a large document (hundreds of paths and schemas) compares within budget", () => {
    const before = big(300, false)
    const after = big(300, true)
    expect(time(() => compareOpenApi(before, after))).toBeLessThan(3000)
  })

  it("F8 merged does not alias the inputs of a large document", () => {
    const before = big(20, false)
    const after = big(20, true)
    const { merged } = compareOpenApi(before, after)
    merged.components.schemas.Pet1.properties.name.type = "boolean"
    merged.paths["/v1/pet"].post.responses[200].description = "changed"
    expect(after.components.schemas.Pet1.properties.name.type).toBe("string")
    expect(after.paths["/v1/pet"].post.responses[200].description).toBe("ok")
    expect(before.paths["/v1/pet"].post.responses[200].description).toBe("ok")
  })

  // `n` schemas S0 … S<n-1>, each referencing the previous one and holding its own field `x`, with only S0 used (by a
  // request body); the `x` of every 10th schema changes type
  const chainDoc = (n: number, type: string) => ({
    openapi: "3.1.0",
    info: { title: "t", version: "1" },
    paths: {
      "/p": {
        post: {
          requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/S0" } } } },
          responses: { "204": { description: "none" } },
        },
      },
    },
    components: {
      schemas: Object.fromEntries(
        Array.from({ length: n }, (_, i) => [
          `S${i}`,
          {
            type: "object",
            properties: {
              ...(i ? { next: { $ref: `#/components/schemas/S${i - 1}` } } : {}),
              x: { type: i % 10 === 0 ? type : "string" },
            },
          },
        ]),
      ),
    },
  })

  // ISSUE-412, ISSUE-413 (fixed, found by the ProtoApi performance test F11): the way to a difference handed to the walk
  // ran through every target of a reference chain (× 12.9 here with only that fix missing), and the usage scopes were
  // walked from every changed schema up the whole chain (× 20); with both, 1,500 → 9,000 schemas took 160 → 3 700 ms
  // (× 23) and the change in S0 came out `unclassified` (ISSUE-410)
  it("F14 a 9,000-schema reference chain with 10 % of the schemas changed compares linearly in the chain length", () => {
    const run = (n: number) => {
      const before = chainDoc(n, "string")
      const after = chainDoc(n, "integer")
      let result!: CompareResult
      const elapsed = time(() => (result = compareOpenApi(before, after)), 2)
      expect(result.errors ?? []).toEqual([])
      expect(result.diffs.length).toBe(n / 10 + 1)
      return elapsed
    }
    const small = run(1_500)
    const large = run(9_000)
    expect(large).toBeLessThan(2000)
    // 6 × the schemas (and 6 × the changes): at most 1.5 × a linear growth
    expect(large / small).toBeLessThan(6 * 1.5)
  }, 60_000)

  // a oneOf / anyOf of n `$ref` branches whose targets all changed: every pair of branches was compared in full
  // (80 branches: 750 ms, quadratic); equal branches are paired with each other and only those pairs are compared
  it("F15 an anyOf of 400 changed $ref branches compares linearly in the number of branches", () => {
    const ref = (k: number) => ({ $ref: `#/components/schemas/S${k}` })
    const doc = (n: number, side: number) => ({
      openapi: "3.0.3",
      info: { title: "t", version: "1" },
      paths: {
        "/a": {
          get: {
            responses: {
              200: {
                description: "ok",
                content: { "application/json": { schema: { anyOf: Array.from({ length: n }, (_, k) => ref(k)) } } },
              },
            },
          },
        },
      },
      components: {
        schemas: Object.fromEntries(
          Array.from({ length: n }, (_, k) => [
            `S${k}`,
            { type: "object", properties: { [`p${k + side}`]: { type: "string" } } },
          ]),
        ),
      },
    })
    const run = (n: number) => {
      const before = doc(n, 0)
      const after = doc(n, 1)
      let result!: CompareResult
      const elapsed = time(() => (result = compareOpenApi(before, after)), 3)
      expect(result.diffs).toHaveLength(4 * n)
      return elapsed
    }
    const small = run(100)
    const large = run(400)
    expect(large).toBeLessThan(500)
    // 4 × the branches: at most 1.5 × a linear growth
    expect(large / small).toBeLessThan(4 * 1.5)
  })

  // ISSUE-200 (fixed, P5): the walk recursed (≈ 3 frames per level), so a deeply nested document exceeded the call stack
  // (node, default stack: ≈ 440 levels at gate B1, ≈ 750 after P3b; bun ≈ 3 000); it now keeps the open containers on
  // an explicit stack (≥ 5 000 levels under node). Time and memory still grow with depth² (one path array per node,
  // ISSUE-210)
  it("F9 a schema nested 4 000 levels deep compares without exceeding the call stack", () => {
    // in a child process: JavaScriptCore needs seconds to collect the ≈ 0.3 GB of path arrays this depth takes
    // (ISSUE-210), which would slow down the timed tests after this one
    const script = `
      const { compareJsonSchema } = require(${JSON.stringify(`${import.meta.dirname}/../src`)})
      const deep = (depth, leaf) => (depth === 0 ? leaf : { type: "object", properties: { c: deep(depth - 1, leaf) } })
      console.log(compareJsonSchema(deep(4000, { type: "string" }), deep(4000, { type: "number" })).diffs.length)
    `
    const child = spawnSync(process.execPath, ["--import", "vite-plus/register", "-e", script], { encoding: "utf8" })
    expect(child.stderr).toBe("")
    expect(child.stdout.trim()).toBe("1")
  })
})

// PROTOAPI_DESIGN §9.1: the synthetic corpus of the research proof of concept (test/helpers/proto-corpus.ts), built once
// per size with protoapi outside the timed region; 1 % of the messages are edited so that the Q4 / Q5 transforms run
// (numeric spelling, bound pair, lifted keywords and their folds, the field shape and the record merge)
describe("Block F — ProtoApi performance characteristics", () => {
  const docs = (messages: number, options: ProtoCorpusOptions = {}, mutate = onePercent(messages)) => ({
    before: buildProto({ "a.proto": protoCorpus(messages, "bench.p", options) }).document,
    after: buildProto({ "a.proto": protoCorpus(messages, "bench.p", { ...options, mutate }) }).document,
  })
  // the records of a mutated message (7 per message: retype with the bound, min length, max length, required,
  // deprecated, added field, enum value) at every level, none unclassified, no engine error
  const expectRecords = (result: CompareResult, mutated: number) => {
    expect(result.errors ?? []).toEqual([])
    expect(result.diffs.length).toBe(mutated * 7)
    expect(result.diffs.filter((d) => d.type === "unclassified")).toEqual([])
  }

  let medium: { before: unknown; after: unknown }
  let mediumTime = 0
  beforeAll(() => {
    medium = docs(1700)
  }, 60_000)

  it("F10 1,700 messages (1.4 MB of .proto) with 1 % of them edited compare within 1,500 ms", () => {
    let result!: CompareResult
    mediumTime = time(() => (result = compareProtoApi(medium.before, medium.after)), 3)
    expectRecords(result, 17)
    expect(mediumTime).toBeLessThan(1500)
  })

  // ISSUE-412, ISSUE-413 (fixed): the way to a difference handed to the walk ran through every target of a reference
  // chain, and the usage scopes were walked from every changed component up the whole chain, so this corpus (every
  // message references the previous one) compared in O(n²): 178 ms → 2 011 ms for 1,700 → 10,200 messages (× 11.3)
  it("F11 10,200 messages (8.6 MB of .proto) compare within 9,000 ms, linear in the corpus size", () => {
    const large = docs(10_200)
    let result!: CompareResult
    const largeTime = time(() => (result = compareProtoApi(large.before, large.after)), 2)
    expectRecords(result, 102)
    expect(largeTime).toBeLessThan(9000)
    // 6 × the messages (and 6 × the edits): at most 1.5 × a linear growth
    const base = mediumTime || time(() => compareProtoApi(medium.before, medium.after), 3)
    expect(largeTime / base).toBeLessThan(6 * 1.5)
  }, 120_000)

  it("F12 500 rpcs on 50 messages compare within 500 ms (usage index, unchanged-subtree walk)", () => {
    const methods = docs(50, { services: { services: 10, methods: 500 } }, new Set([3, 17]))
    let result!: CompareResult
    const elapsed = time(() => (result = compareProtoApi(methods.before, methods.after)), 3)
    expectRecords(result, 2)
    expect(elapsed).toBeLessThan(500)
  })

  it("F13 the WIRE level compares within 1.2 × the time of the FILE level", () => {
    let file = Number.POSITIVE_INFINITY
    let wire = Number.POSITIVE_INFINITY
    let result!: CompareResult
    // interleaved, so that a slower phase of the machine affects both levels
    for (let i = 0; i < 3; i++) {
      file = Math.min(
        file,
        time(() => compareProtoApi(medium.before, medium.after, { compatibility: "FILE" }), 1),
      )
      wire = Math.min(
        wire,
        time(() => (result = compareProtoApi(medium.before, medium.after, { compatibility: "WIRE" })), 1),
      )
    }
    expectRecords(result, 17)
    expect(wire / file).toBeLessThan(1.2)
  })
})

// T-85 (R-10, D-33): the 500-table PostgreSQL corpus of test/helpers/dbapi-corpus.ts (benchmark fixture `dbapi-pg-500`):
// 21 scripted changes (5 widened and 5 narrowed columns, 4 added and 4 dropped columns, 2 tables renamed by `id`, an
// enum label added) and the 50 usages of the changed enum. Budget: 2 × the prototype's 42 ms measured in phase 0 (P0.8),
// timed as P0.8 did: the first call in a fresh process (the inputs built before it), median of 5 processes, so a
// loaded machine moves single runs but rarely the median.
describe("Block F — DBAPI performance characteristics", () => {
  const BUDGET_MS = 2 * 42
  // the identical pair takes the fast path (about 4 ms measured): about 10 × that, still tolerant of a loaded machine
  const IDENTICAL_BUDGET_MS = 45
  const firstCall = (pair: "changed" | "identical") => {
    const script = `
      const { compareDbApi } = require(${JSON.stringify(`${import.meta.dirname}/../src`)})
      const { dbApiCorpus } = require(${JSON.stringify(`${import.meta.dirname}/helpers/dbapi-corpus`)})
      const before = dbApiCorpus(500)
      const after = ${pair === "changed" ? "dbApiCorpus(500, true)" : "dbApiCorpus(500)"}
      const started = performance.now()
      const result = compareDbApi(before, after)
      const ms = performance.now() - started
      console.log(JSON.stringify({ ms, diffs: result.diffs.length, errors: (result.errors || []).length }))
    `
    const runs = Array.from({ length: 5 }, () => {
      const child = spawnSync(process.execPath, ["--import", "vite-plus/register", "-e", script], { encoding: "utf8" })
      expect(child.stderr).toBe("")
      return JSON.parse(child.stdout.trim()) as { ms: number; diffs: number; errors: number }
    })
    const ms = runs.map((r) => r.ms).sort((x, y) => x - y)
    // `ASD_PERF_LOG=1 pnpm exec vp test run test/performance.test.ts` prints the measured times
    if (process.env.ASD_PERF_LOG)
      console.log(`T-85 ${pair}: median ${ms[2].toFixed(1)} ms (${ms.map((x) => x.toFixed(1)).join(", ")})`)
    return { median: ms[2], runs }
  }

  it("T-85 500 tables with 21 changes and an enum used by 50 tables compare within 2 × the prototype baseline", () => {
    const { median, runs } = firstCall("changed")
    for (const r of runs) expect(r).toMatchObject({ diffs: 71, errors: 0 })
    expect(median).toBeLessThanOrEqual(BUDGET_MS)
  }, 60_000)

  it("T-85 the identical 500-table pair takes the fast path within 45 ms", () => {
    const { median, runs } = firstCall("identical")
    for (const r of runs) expect(r).toMatchObject({ diffs: 0, errors: 0 })
    expect(median).toBeLessThanOrEqual(IDENTICAL_BUDGET_MS)
  }, 60_000)

  // the declarations expanded by `expandMember`: `normalize` of a document that holds one declaration, as
  // `<collection>/<key>`, one entry per call
  const expandedDeclarations = () =>
    vi.mocked(normalize).mock.calls.flatMap(([doc]) =>
      Object.entries(doc as Record<string, unknown>)
        .filter(([k]) => k !== "dbapi" && k !== "database")
        .map(([k, v]) => `${k}/${Object.keys(v as object).join(",")}`),
    )

  it("T-85 the identical pair expands no declaration; the changed pair only the declarations it compares", () => {
    const before = dbApiCorpus(500)
    vi.mocked(normalize).mockClear()
    expect(compareDbApi(before, dbApiCorpus(500)).diffs).toEqual([])
    expect(expandedDeclarations()).toEqual([])

    vi.mocked(normalize).mockClear()
    expect(compareDbApi(before, dbApiCorpus(500, true)).diffs).toHaveLength(71)
    const expanded = expandedDeclarations()
    // the compared tables: 18 edited, the 2 renamed under both keys, the 2 whose foreign key follows a rename and the
    // 50 that use the changed enum; each expanded once per side (a renamed table on its own side only)
    const compared = new Set(
      [
        ...[...DBAPI_WIDENED, ...DBAPI_NARROWED, ...DBAPI_ADDED, ...DBAPI_DROPPED].map((t) => `t${t}`),
        ...DBAPI_RENAMED.flatMap((t) => [`t${t}`, `r${t}`, `t${t + 1}`]),
        ...Array.from({ length: 50 }, (_, i) => `t${i * 10 + DBAPI_CHANGED_ENUM}`),
      ].map((key) => `tables/${key}`),
    )
    const tables = expanded.filter((d) => d.startsWith("tables/"))
    expect(tables.filter((d) => !compared.has(d))).toEqual([])
    const perTable = new Map<string, number>()
    for (const d of tables) perTable.set(d, (perTable.get(d) ?? 0) + 1)
    // a renamed table exists on one side only (`t250` before, `r250` after)
    const oneSided = new Set(DBAPI_RENAMED.flatMap((t) => [`tables/t${t}`, `tables/r${t}`]))
    expect(Object.fromEntries(perTable)).toEqual(
      Object.fromEntries([...compared].map((key) => [key, oneSided.has(key) ? 1 : 2])),
    )
    // besides them only the members of the changed enum map (compact lists, expanded by the map transform), each
    // once per side: the member transform reuses the map transform's expansion
    const enums = expanded.filter((d) => d.startsWith("enums/"))
    const perEnum = new Map<string, number>()
    for (const d of enums) perEnum.set(d, (perEnum.get(d) ?? 0) + 1)
    expect(perEnum.size).toBe(DBAPI_ENUMS)
    expect([...perEnum.values()].every((n) => n === 2)).toBe(true)
    expect(expanded.filter((d) => !d.startsWith("tables/") && !d.startsWith("enums/"))).toEqual([])
  })
})
