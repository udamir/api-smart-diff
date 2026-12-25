import { compareDbApi, type CompareResult, type Diff } from "../../src"
import { pgDoc } from "./helpers"

// R-06 / D-18: a changed enum, domain or composite type is reported at its declaration and at every usage (an
// expanded column `{type: "#/..."}` and a compact one `"#/..."`), with `origin` = the declaration path, the class of
// the declaration diff, and the pointer string kept in `merged`.

const at = (diff: Diff) => diff.path.join("/")
const under = (diffs: Diff[], prefix: string) =>
  diffs.filter((diff) => at(diff) === prefix || at(diff).startsWith(`${prefix}/`))
const mongoDoc = (members: Record<string, unknown>) => ({
  dbapi: "0.1.0",
  database: { type: "mongodb" },
  ...members,
})

describe("dbapi fan-out: enums (D-18)", () => {
  const doc = (labels: string[]) =>
    pgDoc({
      enums: { order_state: labels, other_state: ["a", "b"] },
      tables: {
        orders: { properties: { id: "bigint", state: { type: "#/enums/order_state" } } },
        audit: { properties: { id: "bigint", state: "#/enums/order_state" } },
        misc: { properties: { id: "bigint", flag: { type: "#/enums/other_state" } } },
      },
    })

  it("T-72 a label added is one declaration diff and one usage diff per column, expanded and compact, same class", () => {
    const result = compareDbApi(doc(["new", "paid"]), doc(["new", "paid", "refunded"]))
    expect(result.errors).toBeUndefined()
    expect(result.diffs.map(at).sort()).toEqual([
      "enums/order_state/enum/2",
      "tables/audit/properties/state/type/enum/2",
      "tables/orders/properties/state/type/enum/2",
    ])
    const declaration = result.diffs.find((diff) => at(diff) === "enums/order_state/enum/2")!
    expect(declaration).toMatchObject({ action: "add", type: "non-breaking" })
    expect(declaration.origin).toBeUndefined()
    for (const table of ["orders", "audit"]) {
      const usage = result.diffs.find((diff) => at(diff) === `tables/${table}/properties/state/type/enum/2`)!
      expect(usage).toMatchObject({ action: "add", type: declaration.type })
      expect(usage.origin).toEqual({
        before: ["enums", "order_state", "enum", 2],
        after: ["enums", "order_state", "enum", 2],
      })
      expect(usage.description).toContain("refunded")
      expect(usage.description).toContain(`used by column \`state\` of PostgreSQL table \`${table}\``)
    }
  })

  it("T-72 a table that uses another, unchanged enum gets no usage diff", () => {
    const result = compareDbApi(doc(["new", "paid"]), doc(["new", "paid", "refunded"]))
    expect(under(result.diffs, "tables/misc")).toEqual([])
  })

  it("T-72 a label removed is risky at the declaration and at each usage", () => {
    const result = compareDbApi(doc(["new", "paid", "refunded"]), doc(["new", "paid"]))
    expect(result.diffs).toHaveLength(3)
    for (const diff of result.diffs) {
      expect(diff).toMatchObject({ action: "remove", type: "risky" })
    }
    expect(result.diffs.filter((diff) => diff.origin)).toHaveLength(2)
  })

  it("T-72 usage sourcePaths: the after side points into the enum (the label, or its list)", () => {
    const result = compareDbApi(doc(["new", "paid"]), doc(["new", "paid", "refunded"]), { sourcePaths: true })
    for (const table of ["orders", "audit"]) {
      const usage = result.diffs.find((diff) => at(diff) === `tables/${table}/properties/state/type/enum/2`)!
      expect(usage.afterPath).toMatch(/^#\/enums\/order_state(\/enum)?(\/2)?$/)
    }
  })

  it("T-72 merged keeps the pointer as written and marks the type key (expanded) or the column (compact)", () => {
    const { merged } = compareDbApi(doc(["new", "paid"]), doc(["new", "paid", "refunded"]))
    expect(merged.tables.orders.properties.state.type).toBe("#/enums/order_state")
    expect(merged.tables.orders.properties.state.$diff.type).toMatchObject({ action: "replace", type: "non-breaking" })
    expect(merged.tables.audit.properties.state).toBe("#/enums/order_state")
    expect(merged.tables.audit.properties.$diff.state).toMatchObject({ type: "non-breaking" })
  })

  it("T-72 a changed enum is reported at the usage even when the table is written identically (fast path)", () => {
    const result = compareDbApi(doc(["new", "paid"]), doc(["new", "paid", "refunded"]))
    expect(under(result.diffs, "tables/orders")).toHaveLength(1)
    expect(under(result.diffs, "tables/audit")).toHaveLength(1)
  })
})

describe("dbapi fan-out: domains (D-18)", () => {
  const pgDomain = (base: string) =>
    pgDoc({
      domains: { amount: { type: base } },
      tables: {
        t: {
          properties: {
            id: "bigint",
            total: { type: "#/domains/amount" },
            fee: "#/domains/amount",
          },
        },
      },
    })

  it("T-73 a domain base type change is risky at the domain and at the expanded and the compact column", () => {
    const result = compareDbApi(pgDomain("numeric(12,2)"), pgDomain("numeric(10,2)"))
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(3)
    expect(under(result.diffs, "domains/amount")).toHaveLength(1)
    expect(under(result.diffs, "tables/t/properties/total")).toHaveLength(1)
    expect(under(result.diffs, "tables/t/properties/fee")).toHaveLength(1)
    for (const diff of result.diffs) {
      expect(diff.type).toBe("risky")
    }
    const usage = under(result.diffs, "tables/t/properties/total")[0]
    expect(usage.origin?.before).toEqual(["domains", "amount", "type"])
    expect(usage.description).toContain("used by column `total` of PostgreSQL table `t`")
  })

  it("T-73 merged keeps each pointer as written, with a risky $diff on its key", () => {
    const { merged } = compareDbApi(pgDomain("numeric(12,2)"), pgDomain("numeric(10,2)"))
    expect(merged.tables.t.properties.total.type).toBe("#/domains/amount")
    expect(merged.tables.t.properties.total.$diff.type).toMatchObject({ type: "risky" })
    expect(merged.tables.t.properties.fee).toBe("#/domains/amount")
    expect(merged.tables.t.properties.$diff.fee).toMatchObject({ type: "risky" })
  })

  it("T-73 a MongoDB-style items pointer is a usage too", () => {
    const mongo = (base: string) =>
      mongoDoc({
        domains: { amount: { type: base } },
        collections: {
          events: { properties: { amounts: { type: "array", items: "#/domains/amount" } } },
        },
      })
    const result = compareDbApi(mongo("long"), mongo("int"))
    expect(result.errors).toBeUndefined()
    expect(under(result.diffs, "domains/amount")).toHaveLength(1)
    const usages = under(result.diffs, "collections/events/properties/amounts")
    expect(usages).toHaveLength(1)
    expect(usages[0].origin?.before).toEqual(["domains", "amount", "type"])
    expect(usages[0].type).toBe(under(result.diffs, "domains/amount")[0].type)
  })
})

describe("dbapi fan-out: composite types (D-18)", () => {
  const withType = (zip: string) =>
    pgDoc({
      types: { address: { kind: "composite", properties: { street: "text", zip } } },
      tables: { t: { properties: { id: "bigint", home: { type: "#/types/address" }, work: "#/types/address" } } },
    })

  it("T-72 a composite member changed is reported at the type and at each column using it", () => {
    const result = compareDbApi(withType("varchar(5)"), withType("varchar(10)"))
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(3)
    const declaration = under(result.diffs, "types/address")
    expect(declaration).toHaveLength(1)
    expect(declaration[0].type).toBe("non-breaking")
    for (const column of ["home", "work"]) {
      const usage = under(result.diffs, `tables/t/properties/${column}`)
      expect(usage).toHaveLength(1)
      expect(usage[0].type).toBe(declaration[0].type)
      expect(usage[0].origin?.before.slice(0, 2)).toEqual(["types", "address"])
      expect(usage[0].description).toContain(`used by column \`${column}\` of PostgreSQL table \`t\``)
    }
  })
})

describe("dbapi fan-out: form-only change and renames (D-18, D-07)", () => {
  it("T-74 an enum written as a list then as `{enum}` gives no diff, at the declaration or at a usage", () => {
    const doc = (order_state: unknown) =>
      pgDoc({
        enums: { order_state },
        tables: {
          t: { properties: { id: "bigint", state: { type: "#/enums/order_state" }, s2: "#/enums/order_state" } },
        },
      })
    const result = compareDbApi(doc(["new", "paid"]), doc({ enum: ["new", "paid"] }))
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toEqual([])
  })

  it("T-75 an enum renamed by id, usages repointed, is one breaking rename and no usage diff", () => {
    const doc = (name: string) =>
      pgDoc({
        enums: { [name]: { id: "state-enum", enum: ["new", "paid"] } },
        tables: {
          t: { properties: { id: "bigint", state: { type: `#/enums/${name}` }, s2: `#/enums/${name}` } },
        },
      })
    const result = compareDbApi(doc("order_state"), doc("order_status"))
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "rename", type: "breaking", path: ["enums"] })
  })
})

describe("dbapi fan-out: chains and the recursion guard (D-18)", () => {
  const chain = (labels: string[], compact: boolean) =>
    pgDoc({
      enums: { e: labels },
      domains: compact
        ? { b: "#/enums/e", a: "#/domains/b" }
        : { b: { type: "#/enums/e" }, a: { type: "#/domains/b" } },
      tables: { t: { properties: { id: "bigint", c: { type: "#/domains/a" } } } },
    })

  it.each([
    ["expanded", false],
    ["compact", true],
  ])("T-92 a label added to enum e reaches domain b, domain a and the column (%s domains)", (_name, compact) => {
    const result = compareDbApi(chain(["x", "y"], compact), chain(["x", "y", "z"], compact))
    expect(result.errors).toBeUndefined()
    expect(under(result.diffs, "enums/e")).toHaveLength(1)
    expect(under(result.diffs, "domains/b").length).toBeGreaterThanOrEqual(1)
    expect(under(result.diffs, "domains/a").length).toBeGreaterThanOrEqual(1)
    expect(under(result.diffs, "tables/t/properties/c").length).toBeGreaterThanOrEqual(1)
    for (const diff of result.diffs) {
      expect(diff.type).toBe("non-breaking")
    }
    for (const diff of result.diffs.filter((d) => !at(d).startsWith("enums/"))) {
      expect(diff.origin?.before.slice(0, 2)).toEqual(["enums", "e"])
    }
  })

  it("T-92 a cycle of domains ends without error or hang, one diff per changed declaration, and the column is reported", () => {
    const cyclic = (check: string[]) =>
      pgDoc({
        domains: { a: { type: "#/domains/b", checks: check }, b: { type: "#/domains/a" } },
        tables: { t: { properties: { id: "bigint", c: { type: "#/domains/a" } } } },
      })
    let result: CompareResult | undefined
    expect(() => {
      result = compareDbApi(cyclic(["VALUE > 0"]), cyclic(["VALUE > 0", "VALUE < 10"]))
    }).not.toThrow()
    const diffs = result!.diffs
    expect(under(diffs, "domains/a/checks")).toHaveLength(1)
    expect(diffs.length).toBeLessThanOrEqual(8)
    const column = under(diffs, "tables/t/properties/c")
    expect(column.length).toBeGreaterThanOrEqual(1)
    expect(column[0].origin?.before.slice(0, 2)).toEqual(["domains", "a"])
  })
})

describe("dbapi fan-out: depth guard and the hook switch-off (D-18)", () => {
  const longChain = (labels: string[], reversed: boolean) => {
    const ids = Array.from({ length: 12 }, (_, i) => i)
    if (reversed) {
      ids.reverse()
    }
    const domains: Record<string, string> = {}
    for (const i of ids) {
      domains[`d${i}`] = i === 11 ? "#/enums/e" : `#/domains/d${i + 1}`
    }
    return pgDoc({ enums: { e: labels }, domains, tables: { t: { properties: { id: "bigint", c: "#/domains/d0" } } } })
  }
  const summary = (result: CompareResult) =>
    result.diffs.map((diff) => `${diff.type} ${diff.action} ${at(diff)}`).sort()

  it("T-92 a 12-domain chain gives the same diffs in either key order, up to 8 pointer hops from each usage", () => {
    const forward = compareDbApi(longChain(["x"], false), longChain(["x", "y"], false))
    const backward = compareDbApi(longChain(["x"], true), longChain(["x", "y"], true))
    expect(forward.errors).toBeUndefined()
    expect(summary(forward)).toEqual(summary(backward))
    // the enum, and the domains d4 .. d11 (at most 8 hops from the enum); not d0 .. d3 or the column (9 or more)
    expect(summary(forward)).toHaveLength(9)
    expect(under(forward.diffs, "domains/d4")).toHaveLength(1)
    expect(under(forward.diffs, "domains/d3")).toEqual([])
    expect(under(forward.diffs, "tables/t")).toEqual([])
  })

  it.each([
    ["expanded", (ptr: string) => ({ type: ptr })],
    ["compact", (ptr: string) => ptr],
  ])("a column repointed from enum a to enum b with identical enum maps is one risky replace (%s)", (_name, column) => {
    const doc = (ptr: string) =>
      pgDoc({
        enums: { a: ["x", "y"], b: ["x", "z"] },
        tables: { t: { properties: { id: "bigint", c: column(ptr) } } },
      })
    const result = compareDbApi(doc("#/enums/a"), doc("#/enums/b"))
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({
      action: "replace",
      type: "risky",
      path: ["tables", "t", "properties", "c", "type"],
    })
  })
})
