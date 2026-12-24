import { compareDbApi, type CompareError, type Diff } from "../../src"
import { typeModelOf } from "../../src/dbapi/dbapi.typemodel"
import { pgDoc } from "./helpers"

// Phase 4 (D-16, D-21, D-24, D-33): the per-provider type models, pointer resolution and the `ref` error.
// `parse` takes the written type text; for the structured forms (a MongoDB `array` declaration, a Redis value
// declaration) it takes the declaration map itself. `relate(before, after)` gives the relation of the pair.
type Relation = "equal" | "widen" | "narrow" | "shift" | "cross" | "unknown"
type Model = { parse(input: any): unknown; relate(before: any, after: any): Relation }
const relation = async (provider: string | undefined, before: unknown, after: unknown): Promise<Relation> => {
  const model: Model = typeModelOf(provider)
  const parsedBefore = model.parse(before)
  const parsedAfter = model.parse(after)
  expect(parsedBefore, `parse(${JSON.stringify(before)})`).toBeDefined()
  expect(parsedAfter, `parse(${JSON.stringify(after)})`).toBeDefined()
  return model.relate(parsedBefore, parsedAfter)
}

type Pair = [before: unknown, after: unknown, expected: Relation]

const checkPairs = (provider: string | undefined, pairs: Pair[]) => async () => {
  const mismatches: string[] = []
  for (const [before, after, expected] of pairs) {
    const actual = await relation(provider, before, after)
    if (actual !== expected) {
      mismatches.push(`${JSON.stringify(before)} -> ${JSON.stringify(after)}: expected ${expected}, got ${actual}`)
    }
  }
  expect(mismatches).toEqual([])
}

describe("dbapi type model: PostgreSQL", () => {
  it(
    "T-25 required pairs of R-04",
    checkPairs("postgresql", [
      ["integer", "int4", "equal"],
      ["varchar(50)", "varchar(200)", "widen"],
      ["varchar(100)", "varchar(50)", "narrow"],
      ["numeric(10,2)", "numeric(8,2)", "narrow"],
      ["integer", "text", "cross"],
      ["int", "bigint", "widen"],
      ["bigint", "int", "narrow"],
      ["text", "varchar(20)", "narrow"],
      ["timestamp", "timestamptz", "cross"],
    ]),
  )

  it(
    "T-25 case, whitespace and the pg_catalog prefix do not matter",
    checkPairs("postgresql", [
      ["INTEGER", "integer", "equal"],
      ["pg_catalog.int4", "integer", "equal"],
      ["  VarChar( 10 ) ", "varchar(10)", "equal"],
      ["numeric( 10 , 2 )", "NUMERIC(10,2)", "equal"],
      ["pg_catalog.varchar(10)", "varchar(20)", "widen"],
    ]),
  )

  it(
    "T-25 multi-word spellings equal their canonical names",
    checkPairs("postgresql", [
      ["timestamp with time zone", "timestamptz", "equal"],
      ["timestamp without time zone", "timestamp", "equal"],
      ["time with time zone", "timetz", "equal"],
      ["time without time zone", "time", "equal"],
      ["character varying(10)", "varchar(10)", "equal"],
      ["character(4)", "char(4)", "equal"],
      ["double precision", "float8", "equal"],
      ["timestamp(3) with time zone", "timestamptz(3)", "equal"],
    ]),
  )

  it(
    "T-25 aliases and sizes inside the integer, float and numeric families",
    checkPairs("postgresql", [
      ["int2", "smallint", "equal"],
      ["serial", "integer", "equal"],
      ["bigserial", "int8", "equal"],
      ["smallint", "integer", "widen"],
      ["bigint", "smallint", "narrow"],
      ["numeric(10)", "numeric(10,0)", "equal"],
      ["decimal(10,2)", "numeric(10,2)", "equal"],
      ["numeric(10,2)", "numeric(12,2)", "widen"],
      ["numeric(10,2)", "numeric(12,4)", "widen"],
      ["numeric(10,4)", "numeric(12,2)", "narrow"],
      ["numeric(10,2)", "numeric", "widen"],
      ["numeric", "numeric(10,2)", "narrow"],
      ["float4", "real", "equal"],
      ["float(10)", "real", "equal"],
      ["float(30)", "double precision", "equal"],
      ["real", "double precision", "widen"],
      ["double precision", "real", "narrow"],
    ]),
  )

  it(
    "T-25 string family, one-family types and precision",
    checkPairs("postgresql", [
      ["varchar(10)", "text", "widen"],
      ["char(5)", "varchar(5)", "shift"],
      ["char(5)", "text", "shift"],
      // https://www.postgresql.org/docs/current/datatype-character.html: `char` without a length is `character(1)`,
      // `bpchar` without a length accepts strings of any length; with a length both are the same type
      ["bpchar(4)", "char(4)", "equal"],
      ["char", "character(1)", "equal"],
      ["bpchar", "char", "narrow"],
      ["json", "jsonb", "shift"],
      ["jsonb", "json", "shift"],
      ["timestamp(3)", "timestamp(6)", "widen"],
      ["timestamp(6)", "timestamp(3)", "narrow"],
      // every precision-bearing type keeps its precision (fractional seconds, default 6)
      ["interval(6)", "interval(3)", "narrow"],
      ["interval(3)", "interval(6)", "widen"],
      ["interval", "interval(6)", "equal"],
      ["time(6)", "time(3)", "narrow"],
      ["time(3)", "time", "widen"],
      ["timetz(6)", "timetz(3)", "narrow"],
      ["time(3) with time zone", "timetz(6)", "widen"],
      ["timestamptz(6)", "timestamptz(3)", "narrow"],
      ["timestamp(3) without time zone", "timestamp", "widen"],
      ["uuid", "text", "cross"],
      ["date", "timestamp", "cross"],
      ["boolean", "integer", "cross"],
    ]),
  )

  it(
    "T-25 arrays compare by element",
    checkPairs("postgresql", [
      ["int[]", "integer[]", "equal"],
      ["int[]", "bigint[]", "widen"],
      ["bigint[]", "int[]", "narrow"],
      ["int[]", "int", "cross"],
      ["text[]", "int[]", "cross"],
    ]),
  )

  it(
    "T-25 enums (a resolved enum declaration, `{enum: [labels]}`) are in the string family",
    checkPairs("postgresql", [
      [{ enum: ["new", "paid"] }, "text", "widen"],
      ["text", { enum: ["new", "paid"] }, "narrow"],
      [{ enum: ["new", "paid"] }, { enum: ["new", "paid", "refunded"] }, "widen"],
      [{ enum: ["new", "paid"] }, { enum: ["new"] }, "narrow"],
      [{ enum: ["new", "paid"] }, { enum: ["new", "paid"] }, "equal"],
      [{ enum: ["new", "paid"] }, "varchar(4)", "widen"],
      [{ enum: ["new", "paid"] }, "varchar(3)", "narrow"],
      [{ enum: ["new", "paid"] }, "char(4)", "shift"],
      [{ enum: ["new", "paid"] }, "integer", "cross"],
      [{ type: "numeric(10,2)" }, "numeric(10,2)", "equal"],
    ]),
  )

  it(
    "T-25 other types: equal text or unknown, never an error",
    checkPairs("postgresql", [
      ["geometry", "geometry", "equal"],
      ["geometry", "point", "unknown"],
    ]),
  )

  it("T-25 an unparseable text parses to undefined", async () => {
    const model = typeModelOf("postgresql")
    expect(model.parse("varchar(")).toBeUndefined()
    expect(model.parse("")).toBeUndefined()
  })
})

describe("dbapi type model: relation cache (D-33)", () => {
  it("relateText gives the relation of two texts, the same on a repeated call; unparseable is unknown, equal text equal", () => {
    const model = typeModelOf("postgresql")
    expect(model.relateText("int", "bigint")).toBe("widen")
    expect(model.relateText("int", "bigint")).toBe("widen")
    expect(model.relateText("bigint", "int")).toBe("narrow")
    expect(model.relateText("varchar(", "text")).toBe("unknown")
    expect(model.relateText("varchar(", "varchar(")).toBe("equal")
    expect(model.canonical("int8")).toBe("bigint")
    expect(model.canonical("varchar(")).toBe("varchar(")
  })

  it("the PostgreSQL array suffix is parsed in linear time", () => {
    const model = typeModelOf("postgresql")
    const text = `int${"[]".repeat(100_000)}`
    const start = performance.now()
    expect(model.parse(text)).toMatchObject({ family: "array", text: "integer[]" })
    expect(model.parse(`${text}x`)).toBeUndefined()
    expect(performance.now() - start).toBeLessThan(1000)
  })
})

describe("dbapi type model: ClickHouse", () => {
  it(
    "T-26 the pair table",
    checkPairs("clickhouse", [
      ["Int32", "Int64", "widen"],
      ["UInt32", "Int64", "widen"],
      ["Int64", "UInt64", "narrow"],
      ["Float32", "Float64", "widen"],
      ["Decimal32(2)", "Decimal(9,2)", "equal"],
      ["BIGINT", "Int64", "equal"],
      ["FixedString(8)", "String", "widen"],
      ["Date", "Date32", "widen"],
      ["DateTime('UTC')", "DateTime('Europe/Berlin')", "shift"],
      ["Date", "DateTime", "cross"],
      ["Array(Int32)", "Array(Int64)", "widen"],
      ["Decimal(12, 2)", "Decimal(12,2)", "equal"],
    ]),
  )

  it(
    "T-26 aliases, sizes and containers",
    checkPairs("clickhouse", [
      ["INT", "Int32", "equal"],
      ["DOUBLE", "Float64", "equal"],
      ["FLOAT", "Float32", "equal"],
      ["VARCHAR", "String", "equal"],
      ["TEXT", "String", "equal"],
      ["BOOL", "Bool", "equal"],
      ["Decimal64(4)", "Decimal(18,4)", "equal"],
      ["Decimal128(4)", "Decimal(38,4)", "equal"],
      ["Int8", "Int16", "widen"],
      ["Int32", "Int16", "narrow"],
      ["UInt8", "UInt16", "widen"],
      ["UInt32", "UInt16", "narrow"],
      ["String", "FixedString(8)", "narrow"],
      ["Date32", "Date", "narrow"],
      ["DateTime", "DateTime64(3)", "widen"],
      ["DateTime64(3)", "DateTime64(6)", "widen"],
      ["DateTime64(6)", "DateTime64(3)", "narrow"],
      ["String", "UUID", "cross"],
      ["Int32", "String", "cross"],
      ["Array(Int32)", "Array(String)", "cross"],
      ["Array(Int32)", "Map(String, Int32)", "cross"],
      ["Map(String, Int32)", "Map(String, Int64)", "widen"],
      ["Tuple(Int32, String)", "Tuple(Int64, String)", "widen"],
      // vendor documentation rows (sources in implementation-report.md, Phase 4.2)
      ["INT UNSIGNED", "UInt32", "equal"],
      ["DOUBLE PRECISION", "Float64", "equal"],
      ["Decimal", "Decimal(10, 0)", "equal"],
      ["Decimal(5)", "Decimal(5,0)", "equal"],
      ["UInt8", "Int16", "widen"],
      ["UInt16", "Int16", "narrow"],
      ["DateTime64", "DateTime64(3)", "equal"],
      // DateTime64 precision 9 holds 1677..2262 only: a higher precision can narrow the range
      ["DateTime64(3)", "DateTime64(9)", "narrow"],
      ["DateTime", "DateTime64(9)", "widen"],
      ["DateTime", "DateTime('UTC')", "shift"],
      ["Enum8('a' = 1, 'b' = 2)", "Enum16('a' = 1, 'b' = 2)", "widen"],
      ["Enum8('a', 'b')", "Enum8('a' = 1, 'b' = 2)", "equal"],
      ["Tuple(a Int32, b String)", "Tuple(a Int64, b String)", "widen"],
      ["Tuple(a Int32, b String)", "Tuple(x Int32, b String)", "cross"],
      ["JSON", "JSON", "equal"],
      ["JSON", "Dynamic", "unknown"],
    ]),
  )

  it(
    "T-26 Nullable and LowCardinality compare the inner types (D-21)",
    checkPairs("clickhouse", [
      ["Int32", "Nullable(Int32)", "equal"],
      ["Nullable(Int32)", "Int32", "equal"],
      ["Nullable(Int32)", "Nullable(Int64)", "widen"],
      ["Nullable(Int64)", "Nullable(Int32)", "narrow"],
      ["String", "LowCardinality(String)", "equal"],
      ["LowCardinality(String)", "String", "equal"],
      ["LowCardinality(Nullable(String))", "Nullable(String)", "equal"],
      ["LowCardinality(String)", "LowCardinality(FixedString(8))", "narrow"],
    ]),
  )

  it(
    "T-26 Enum8 labels: add widens, remove narrows, a code change shifts",
    checkPairs("clickhouse", [
      ["Enum8('a' = 1, 'b' = 2)", "Enum8('a' = 1, 'b' = 2, 'c' = 3)", "widen"],
      ["Enum8('a' = 1, 'b' = 2, 'c' = 3)", "Enum8('a' = 1, 'b' = 2)", "narrow"],
      ["Enum8('a' = 1, 'b' = 2)", "Enum8('a' = 1, 'b' = 3)", "shift"],
      ["Enum8('a' = 1, 'b' = 2)", "Enum8('a'=1,'b'=2)", "equal"],
    ]),
  )
})

describe("dbapi type model: MongoDB", () => {
  it(
    "T-27 BSON pairs",
    checkPairs("mongodb", [
      ["int", "long", "widen"],
      ["long", "int", "narrow"],
      ["int", "double", "cross"],
      ["string", "objectId", "cross"],
      ["int", "number", "widen"],
      ["number", "int", "narrow"],
    ]),
  )

  it(
    "T-27 integer, double and decimal are separate families (D-24); number is the union of the four",
    checkPairs("mongodb", [
      ["double", "decimal", "cross"],
      ["decimal", "double", "cross"],
      ["int", "decimal", "cross"],
      ["long", "number", "widen"],
      ["double", "number", "widen"],
      ["decimal", "number", "widen"],
      ["number", "double", "narrow"],
      ["number", "string", "cross"],
      ["int", "int", "equal"],
      ["bool", "string", "cross"],
      ["date", "timestamp", "cross"],
    ]),
  )

  it(
    "T-27 array items string to int is cross; equal items are equal",
    checkPairs("mongodb", [
      [{ type: "array", items: "string" }, { type: "array", items: "int" }, "cross"],
      [{ type: "array", items: "int" }, { type: "array", items: "long" }, "widen"],
      [{ type: "array", items: "string" }, { type: "array", items: "string" }, "equal"],
    ]),
  )
})

describe("dbapi type model: Redis", () => {
  const value = (serialization: Record<string, unknown>) => ({ type: "bytes", serialization })

  it(
    "T-28 value types: storageType, encoding, format and precision",
    checkPairs("redis", [
      [{ storageType: "hash" }, { storageType: "string" }, "cross"],
      [value({ encoding: "utf8" }), value({ encoding: "latin1" }), "cross"],
      [value({ format: "integer-string" }), value({ format: "json" }), "cross"],
      [value({ precision: 2 }), value({ precision: 4 }), "widen"],
      [value({ precision: 4 }), value({ precision: 2 }), "narrow"],
    ]),
  )

  it(
    "T-28 equal declarations are equal; Valkey uses the Redis model",
    checkPairs("valkey", [
      [value({ encoding: "utf8" }), value({ encoding: "utf8" }), "equal"],
      [{ storageType: "hash" }, { storageType: "hash" }, "equal"],
      [value({ precision: 2 }), value({ precision: 4 }), "widen"],
    ]),
  )
})

describe("dbapi type model: generic", () => {
  it(
    "T-29 an unlisted database: equal canonical text, otherwise unknown",
    checkPairs("oracle", [
      ["NUMBER(10)", "number( 10 )", "equal"],
      ["NUMBER(10)", "VARCHAR2(10)", "unknown"],
    ]),
  )

  it(
    "T-29 no database gives the generic model",
    checkPairs(undefined, [
      ["NUMBER(10)", "number( 10 )", "equal"],
      ["int", "bigint", "unknown"],
    ]),
  )
})

const column = (type: string) => pgDoc({ tables: { t: { properties: { c: type } } } })
const refErrors = (errors: CompareError[] | undefined) => (errors ?? []).filter((error) => error.kind === "ref")

describe("dbapi type pointers", () => {
  it("T-25 a domain pointer is read as its base type: the same type written as a pointer gives no diff", () => {
    const withDomain = (type: string) =>
      pgDoc({
        domains: { money: { type: "numeric(10,2)" } },
        tables: { t: { properties: { price: type } } },
      })
    const result = compareDbApi(withDomain("#/domains/money"), withDomain("numeric(10,2)"))
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toEqual([])
  })

  it("T-13 an unresolvable local pointer is one ref error, compared as text, and the walk continues", () => {
    const before = pgDoc({ tables: { t: { properties: { c: "#/enums/missing", d: "text" } } } })
    const after = pgDoc({ tables: { t: { properties: { c: "text", d: "text", e: "int" } } } })
    const result = compareDbApi(before, after)
    const errors = refErrors(result.errors)
    expect(errors).toHaveLength(1)
    expect(errors[0].message).toContain("#/enums/missing")
    expect(errors[0].path.join("/")).toContain("tables/t/properties/c")
    // the strings are compared as text, and the walk reaches the added column
    expect(result.diffs.map((diff: Diff) => [diff.action, diff.path.join("/")]).sort()).toEqual([
      ["add", "tables/t/properties/e"],
      ["replace", "tables/t/properties/c/type"],
    ])
  })

  it("T-13 the same unresolvable pointer used twice is reported once", () => {
    const before = pgDoc({ tables: { t: { properties: { a: "#/enums/missing", b: "#/enums/missing" } } } })
    const after = pgDoc({ tables: { t: { properties: { a: "text", b: "text" } } } })
    expect(refErrors(compareDbApi(before, after).errors)).toHaveLength(1)
  })

  it("T-13 a resolvable pointer and an external pointer give no ref error", () => {
    const withEnum = (type: string) =>
      pgDoc({ enums: { state: ["new", "paid"] }, tables: { t: { properties: { c: type, f: "./types.json#/money" } } } })
    expect(refErrors(compareDbApi(withEnum("#/enums/state"), withEnum("text")).errors)).toEqual([])
    expect(refErrors(compareDbApi(column("./types.json#/a"), column("./types.json#/b")).errors)).toEqual([])
  })

  it("T-13 onError receives the ref error instead of result.errors", () => {
    const seen: CompareError[] = []
    const result = compareDbApi(column("#/enums/missing"), column("text"), { onError: (error) => seen.push(error) })
    expect(result.errors).toBeUndefined()
    expect(refErrors(seen)).toHaveLength(1)
  })
})

const typeDiffs = (before: Record<string, any>, after: Record<string, any>) =>
  compareDbApi(before, after).diffs.map((diff: Diff) => [diff.action, diff.path.join("/"), diff.type])

describe("dbapi type resolver (D-16, § Type model classes)", () => {
  const withEnum = (type: string) =>
    pgDoc({ enums: { state: ["new", "paid"] }, tables: { t: { properties: { c: type } } } })

  it("T-25 an enum pointer is read as its label set: enum to text widens (non-breaking), text to enum narrows (risky)", () => {
    expect(typeDiffs(withEnum("#/enums/state"), withEnum("text"))).toEqual([
      ["replace", "tables/t/properties/c/type", "non-breaking"],
    ])
    expect(typeDiffs(withEnum("text"), withEnum("#/enums/state"))).toEqual([
      ["replace", "tables/t/properties/c/type", "risky"],
    ])
  })

  it("T-25 a chain of domains resolves to the base type; equal spellings give no diff, a cross is breaking", () => {
    const doc = (type: string) =>
      pgDoc({
        domains: { amount: { type: "#/domains/money" }, money: "numeric(10,2)" },
        tables: { t: { properties: { price: type } } },
      })
    expect(typeDiffs(doc("#/domains/amount"), doc("NUMERIC( 10 , 2 )"))).toEqual([])
    expect(typeDiffs(doc("#/domains/amount"), doc("numeric(12,2)"))).toEqual([
      ["replace", "tables/t/properties/price/type", "non-breaking"],
    ])
    expect(typeDiffs(doc("#/domains/amount"), doc("text"))).toEqual([
      ["replace", "tables/t/properties/price/type", "breaking"],
    ])
  })

  it("T-25 relation classes: widen non-breaking, narrow and shift risky, cross breaking, unknown risky", () => {
    expect(typeDiffs(column("int"), column("bigint"))).toEqual([
      ["replace", "tables/t/properties/c/type", "non-breaking"],
    ])
    expect(typeDiffs(column("bigint"), column("int"))).toEqual([["replace", "tables/t/properties/c/type", "risky"]])
    expect(typeDiffs(column("json"), column("jsonb"))).toEqual([["replace", "tables/t/properties/c/type", "risky"]])
    expect(typeDiffs(column("timestamp"), column("timestamptz"))).toEqual([
      ["replace", "tables/t/properties/c/type", "breaking"],
    ])
    expect(typeDiffs(column("geometry"), column("point"))).toEqual([["replace", "tables/t/properties/c/type", "risky"]])
    expect(typeDiffs(column("integer"), column("int4"))).toEqual([])
  })

  it("T-26 ClickHouse wrappers (D-21): LowCardinality is one non-breaking diff; Nullable with the flag gives no type diff", () => {
    const ch = (properties: Record<string, unknown>) =>
      ({ dbapi: "0.1.0", database: { type: "clickhouse" }, tables: { t: { properties } } }) as Record<string, any>
    expect(typeDiffs(ch({ c: "LowCardinality(String)" }), ch({ c: "String" }))).toEqual([
      ["replace", "tables/t/properties/c/type", "non-breaking"],
    ])
    const flagged = typeDiffs(ch({ c: "Int32" }), ch({ c: { type: "Nullable(Int32)", nullable: true } }))
    expect(flagged.filter(([, path]) => path === "tables/t/properties/c/type")).toEqual([])
    expect(flagged).toHaveLength(1)
    expect(typeDiffs(ch({ c: "Int32" }), ch({ c: "Nullable(Int32)" }))).toEqual([
      ["replace", "tables/t/properties/c/type", "non-breaking"],
    ])
    expect(typeDiffs(ch({ c: "Nullable(Int32)" }), ch({ c: "Int32" }))).toEqual([
      ["replace", "tables/t/properties/c/type", "risky"],
    ])
  })

  const chDoc = (properties: Record<string, unknown>) =>
    ({ dbapi: "0.1.0", database: { type: "clickhouse" }, tables: { t: { properties } } }) as Record<string, any>
  const chType = (before: string, after: string) => typeDiffs(chDoc({ c: before }), chDoc({ c: after }))
  const at = (type: string) => [["replace", "tables/t/properties/c/type", type]]

  it("T-26 wrappers nested in containers (D-21): Nullable removed risky, added non-breaking, LowCardinality non-breaking", () => {
    expect(chType("Array(Nullable(Int32))", "Array(Int32)")).toEqual(at("risky"))
    expect(chType("Array(Int32)", "Array(Nullable(Int32))")).toEqual(at("non-breaking"))
    expect(chType("Map(String, Nullable(Int32))", "Map(String, Int32)")).toEqual(at("risky"))
    expect(chType("Map(String, Int32)", "Map(String, Nullable(Int32))")).toEqual(at("non-breaking"))
    expect(chType("Map(LowCardinality(String), Int32)", "Map(String, Int32)")).toEqual(at("non-breaking"))
    expect(chType("Tuple(Nullable(String), Int32)", "Tuple(String, Int32)")).toEqual(at("risky"))
    expect(chType("Array(Array(Nullable(Int32)))", "Array(Array(Int32))")).toEqual(at("risky"))
    // a wrapper and an element change: the stricter class
    expect(chType("Array(Nullable(Int32))", "Array(Int64)")).toEqual(at("risky"))
    expect(chType("Array(Int32)", "Array(Nullable(String))")).toEqual(at("breaking"))
  })

  it("T-26 a Nullable change together with an inner type change gets the stricter class (D-09 never lowers)", () => {
    expect(chType("Nullable(Int32)", "Int64")).toEqual(at("risky"))
    expect(chType("Int32", "Nullable(Int64)")).toEqual(at("non-breaking"))
    expect(chType("Nullable(Int64)", "Int32")).toEqual(at("risky"))
    expect(chType("Nullable(Int32)", "String")).toEqual(at("breaking"))
    expect(chType("LowCardinality(String)", "FixedString(8)")).toEqual(at("risky"))
  })

  it("T-25 domain cycles and the 8-hop limit end as an opaque type (risky), never a hang or an error", () => {
    const withDomains = (domains: Record<string, unknown>, type: string) =>
      pgDoc({ domains, tables: { t: { properties: { c: type } } } })
    const cycle = { a: { type: "#/domains/b" }, b: { type: "#/domains/a" } }
    const self = { a: { type: "#/domains/a" } }
    const compact = { a: "#/domains/b", b: "#/domains/a" }
    for (const domains of [cycle, self, compact]) {
      const result = compareDbApi(withDomains(domains, "#/domains/a"), withDomains(domains, "text"))
      expect(result.errors).toBeUndefined()
      expect(result.diffs.map((diff: Diff) => [diff.action, diff.path.join("/"), diff.type])).toEqual(at("risky"))
    }
    // a chain of n domains, the last one `integer`: 8 domains resolve, 9 exceed the limit
    const chain = (n: number) => {
      const domains: Record<string, unknown> = {}
      for (let i = 0; i < n; i++) {
        domains[`d${i}`] = { type: i === n - 1 ? "integer" : `#/domains/d${i + 1}` }
      }
      return domains
    }
    expect(typeDiffs(withDomains(chain(8), "#/domains/d0"), withDomains(chain(8), "int4"))).toEqual([])
    expect(typeDiffs(withDomains(chain(9), "#/domains/d0"), withDomains(chain(9), "int4"))).toEqual(at("risky"))
  })

  it("T-25 a pointer to a composite type or another declaration is opaque: unknown (risky), no ref error", () => {
    const doc = (type: string) =>
      pgDoc({
        types: {
          addr: { kind: "composite", properties: { city: "text" } },
          geo: { kind: "composite", properties: { x: "int" } },
        },
        tables: { other: { properties: { k: "int" } }, t: { properties: { c: type } } },
      })
    for (const [before, after] of [
      ["#/types/addr", "#/types/geo"],
      ["#/types/addr", "text"],
      ["#/tables/other/properties/k", "int"],
    ]) {
      const result = compareDbApi(doc(before), doc(after))
      expect(result.errors).toBeUndefined()
      expect(result.diffs.map((diff: Diff) => [diff.action, diff.path.join("/"), diff.type])).toEqual(at("risky"))
    }
  })

  it("T-25 interval and time precisions are part of the type: interval(3) and interval(6) infer no rename", () => {
    expect(typeDiffs(column("interval(6)"), column("interval(3)"))).toEqual(at("risky"))
    expect(typeDiffs(column("interval(3)"), column("interval(6)"))).toEqual(at("non-breaking"))
    for (const [b, a] of [
      ["interval(3)", "interval(6)"],
      ["time(3)", "time(6)"],
      ["timetz(3)", "timetz(6)"],
      ["timestamp(3)", "timestamp(6)"],
      ["timestamptz(3)", "timestamptz(6)"],
    ]) {
      const before = pgDoc({ tables: { t: { properties: { id: "int", x: b } } } })
      const after = pgDoc({ tables: { t: { properties: { id: "int", y: a } } } })
      expect(
        compareDbApi(before, after)
          .diffs.map((diff: Diff) => diff.action)
          .sort(),
      ).toEqual(["add", "remove"])
    }
  })

  it("T-13 database.type and JSON Schema `type` keywords are not type descriptors", () => {
    const doc = (type: string) => pgDoc({ components: { schemas: { s: { type } } } })
    expect(typeDiffs(doc("string"), doc("integer"))).toEqual([["replace", "components/schemas/s/type", "risky"]])
  })
})

describe("dbapi inference canonicalizes types (D-14 step 4)", () => {
  it("T-16 a column renamed with its type written bigint on one side and int8 on the other is one inferred rename", () => {
    const before = pgDoc({ tables: { t: { properties: { id: "int", old_ref: "bigint" } } } })
    const after = pgDoc({ tables: { t: { properties: { id: "int", new_ref: "int8" } } } })
    const result = compareDbApi(before, after)
    expect(result.errors).toBeUndefined()
    expect(result.diffs.map((diff: Diff) => diff.action)).toEqual(["rename"])
    expect(result.diffs[0]).toMatchObject({ before: "old_ref", after: "new_ref" })
  })

  it("T-16 a different type family still pairs nothing", () => {
    const before = pgDoc({ tables: { t: { properties: { id: "int", old_ref: "bigint" } } } })
    const after = pgDoc({ tables: { t: { properties: { id: "int", new_ref: "text" } } } })
    expect(
      compareDbApi(before, after)
        .diffs.map((diff: Diff) => diff.action)
        .sort(),
    ).toEqual(["add", "remove"])
  })
})
