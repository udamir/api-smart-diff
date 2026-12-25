import { allBreaking, compareDbApi, dbApiRules, type CompareRules, type Diff } from "../../src"
import { clone, deepFreeze, exampleDocuments, loadExample, pgDoc } from "./helpers"

const SEVERITY = ["breaking", "risky", "unclassified", "non-breaking", "deprecated", "annotation"]
const mostSevere = (diffs: Diff[]) =>
  [...diffs].sort((a, b) => SEVERITY.indexOf(a.type) - SEVERITY.indexOf(b.type))[0].type

// no `database`: generic model, so the cases do not depend on the type model of a provider
const generic = (members: Record<string, unknown>) => ({ dbapi: "0.1.0", ...members })

describe("dbapi output: merged keeps the written form (D-12)", () => {
  it("T-78 compact column type change keeps the compact scalar and one parent meta entry", () => {
    const doc = (type: string) => generic({ tables: { orders: { properties: { total: type, id: "int" } } } })
    const { diffs, merged } = compareDbApi(doc("numeric(10,2)"), doc("numeric(8,2)"))
    expect(diffs).toHaveLength(1)
    const properties = merged.tables.orders.properties
    expect(properties.total).toBe("numeric(8,2)")
    expect(properties.$diff.total).toEqual({ action: "replace", type: mostSevere(diffs), replaced: "numeric(10,2)" })
    expect(Object.keys(properties.$diff)).toEqual(["total"])
  })

  it("T-78 compact index list change keeps the list and one parent meta entry", () => {
    const doc = (keys: string[]) =>
      generic({ tables: { t: { properties: { id: "int", b: "int" }, indexes: { by_id: keys } } } })
    const { diffs, merged } = compareDbApi(doc(["id"]), doc(["id", "b"]))
    expect(diffs.length).toBeGreaterThan(0)
    const indexes = merged.tables.t.indexes
    expect(indexes.by_id).toEqual(["id", "b"])
    expect(indexes.$diff.by_id).toEqual({ action: "replace", type: mostSevere(diffs), replaced: ["id"] })
  })

  it("T-78 compact enum label added keeps the list and one parent meta entry", () => {
    const doc = (labels: string[]) => generic({ enums: { order_state: labels } })
    const { diffs, merged } = compareDbApi(doc(["new", "paid"]), doc(["new", "paid", "refunded"]))
    expect(diffs.length).toBeGreaterThan(0)
    expect(merged.enums.order_state).toEqual(["new", "paid", "refunded"])
    expect(merged.enums.$diff.order_state).toEqual({
      action: "replace",
      type: mostSevere(diffs),
      replaced: ["new", "paid"],
    })
  })

  it("T-78 expanded column changed to compact keeps the after form and the before value as written", () => {
    const before = generic({ tables: { t: { properties: { total: { type: "int" }, id: "int" } } } })
    const after = generic({ tables: { t: { properties: { total: "bigint", id: "int" } } } })
    const { diffs, merged } = compareDbApi(before, after)
    expect(diffs).toHaveLength(1)
    expect(merged.tables.t.properties.total).toBe("bigint")
    expect(merged.tables.t.properties.$diff.total).toEqual({
      action: "replace",
      type: mostSevere(diffs),
      replaced: { type: "int" },
    })
  })

  it("T-78 database.version change does not add the provider default language to merged", () => {
    const doc = (version: string) => ({ dbapi: "0.1.0", database: { type: "postgresql", version }, tables: {} })
    const { diffs, merged } = compareDbApi(doc("16"), doc("17"))
    expect(diffs).toHaveLength(1)
    expect(merged.database.version).toBe("17")
    expect("language" in merged.database).toBe(false)
    expect(merged.database.$diff.version).toEqual({ action: "replace", type: mostSevere(diffs), replaced: "16" })
  })

  it("T-78 a one-column table type change does not add propertyOrder to merged", () => {
    const doc = (type: string) => generic({ tables: { t: { properties: { id: type } } } })
    const { diffs, merged } = compareDbApi(doc("int"), doc("bigint"))
    expect(diffs).toHaveLength(1)
    expect("propertyOrder" in merged.tables.t).toBe(false)
    expect(merged.tables.t.properties.id).toBe("bigint")
    expect(merged.tables.t.properties.$diff.id).toEqual({ action: "replace", type: mostSevere(diffs), replaced: "int" })
  })

  it("T-78 a materialized view refresh change keeps refresh, not materialization, with the meta", () => {
    const doc = (refresh: string) =>
      pgDoc({
        materializedViews: { totals: { $query: "SELECT 1 AS a", properties: { a: "int" }, refresh } },
      })
    const { diffs, merged } = compareDbApi(doc("onInsert"), doc("periodic"))
    expect(diffs.length).toBeGreaterThan(0)
    const view = merged.materializedViews.totals
    expect(view.refresh).toBe("periodic")
    expect("materialization" in view).toBe(false)
    expect(view.$diff.refresh).toEqual({ action: "replace", type: mostSevere(diffs), replaced: "onInsert" })
  })

  // D-12, D-31: a whole member map or list removed keeps the written before value with one meta entry per member
  it("T-78 a removed index map and checks list keep one remove meta per member, as in diffs", () => {
    const before = pgDoc({
      tables: {
        t: {
          properties: { a: "int" },
          indexes: { i: { keys: ["a"] }, j: { keys: ["a"], unique: true } },
          checks: ["a > 0", "a < 10"],
        },
      },
    })
    const after = pgDoc({ tables: { t: { properties: { a: "int" } } } })
    const { diffs, merged } = compareDbApi(before, after)
    expect(diffs.map((diff) => diff.path.join("/")).sort()).toEqual([
      "tables/t/checks/0",
      "tables/t/checks/1",
      "tables/t/indexes/i",
      "tables/t/indexes/j",
    ])
    const t = merged.tables.t
    expect(t.indexes.i).toEqual({ keys: ["a"] })
    expect(t.indexes.$diff).toEqual({
      i: { action: "remove", type: "non-breaking" },
      j: { action: "remove", type: "non-breaking" },
    })
    expect(t.checks).toEqual(["a > 0", "a < 10"])
    expect(t.$diff.checks).toEqual({
      array: { 0: { action: "remove", type: "non-breaking" }, 1: { action: "remove", type: "non-breaking" } },
    })
    expect(t.$diff.indexes).toBeUndefined()
  })

  it("T-78 an emptied checks list has the same per-item meta as a removed one", () => {
    const doc = (checks: string[]) => pgDoc({ tables: { t: { properties: { a: "int" }, checks } } })
    const { merged } = compareDbApi(doc(["a > 0", "a < 10"]), doc([]))
    expect(merged.tables.t.checks).toEqual(["a > 0", "a < 10"])
    expect(merged.tables.t.$diff.checks).toEqual({
      array: { 0: { action: "remove", type: "non-breaking" }, 1: { action: "remove", type: "non-breaking" } },
    })
  })
})

const changedPostgres = () => {
  const before = loadExample("postgresql")
  const after = clone(before)
  after.info.version = "2.2.0"
  after.tables.customers.properties.id = "integer"
  after.enums.order_state = ["new", "paid", "refunded"]
  after.tables.orders.properties.reference = "varchar(40)"
  after.tables.orders.properties.total.type = "numeric(10,2)"
  after.tables.orders.indexes.recent_paid.include = ["total", "discount"]
  after.tables.order_lines.properties.sku = "varchar(20)"
  after.functions.net_amount.volatility = "stable"
  after.views.receipts.$query += "LIMIT 1\n"
  after.tables.orders.checks = ["discount <= total + 1"]
  return { before, after }
}

describe("dbapi output: JSON-safe, immutable, normalized, customizable", () => {
  it("T-79 merged is JSON-safe and the inputs are not mutated (deep-frozen inputs)", () => {
    const { before, after } = changedPostgres()
    const snapshot = { before: clone(before), after: clone(after) }
    const result = compareDbApi(deepFreeze(before), deepFreeze(after))
    expect(result.diffs.length).toBeGreaterThanOrEqual(10)
    expect(result.errors).toBeUndefined()
    expect(JSON.parse(JSON.stringify(result.merged))).toEqual(result.merged)
    expect(before).toEqual(snapshot.before)
    expect(after).toEqual(snapshot.after)
  })

  it("T-79 merged: normalized is the expanded tree", () => {
    const { before, after } = changedPostgres()
    const { merged } = compareDbApi(before, after, { merged: "normalized" } as any)
    expect(typeof merged.tables.customers.properties.id).toBe("object")
    expect(merged.tables.customers.properties.id.type).toBe("integer")
    expect(Array.isArray(merged.enums.order_state.enum)).toBe(true)
    expect(merged.enums.order_state.enum).toContain("refunded")
  })

  it("T-82 options.rules replaces a classifier", () => {
    const rules = { ...dbApiRules(), "/info": { "/title": { $: allBreaking } } } as CompareRules
    const doc = (title: string) => pgDoc({ info: { title, version: "1" }, tables: {} })
    const result = compareDbApi(doc("A"), doc("B"), { rules })
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0].type).toBe("breaking")
  })

  it("T-82 annotateHook supplies the description", () => {
    const before = pgDoc({ tables: { t: { properties: { a: "int" } } } })
    const after = pgDoc({ tables: { t: { properties: { a: "int", b: "text" } } } })
    const result = compareDbApi(before, after, { annotateHook: (diff) => `custom ${diff.path.join("/")}` })
    expect(result.diffs.length).toBeGreaterThan(0)
    for (const diff of result.diffs) expect(diff.description).toBe(`custom ${diff.path.join("/")}`)
  })

  it("T-82 a symbol metaKey carries the meta", () => {
    const metaKey = Symbol("diff")
    const doc = (title: string) => pgDoc({ info: { title, version: "1" }, tables: {} })
    const { merged } = compareDbApi(doc("A"), doc("B"), { metaKey })
    expect(merged.info[metaKey].title).toMatchObject({ action: "replace", replaced: "A" })
    expect("$diff" in merged.info).toBe(false)
  })
})

// final review F1, F2 (D-12, D-19): the before value of a merged meta entry is read through the pairing (a renamed
// member, a reordered list), and nested meta below a compact member of an alternatives owner is lifted to that member
describe("dbapi output: merged meta through pairings and alternatives (D-12, D-19)", () => {
  it("a compact column changed inside a table renamed by id gets the before value of the old table", () => {
    const before = pgDoc({ tables: { orders: { id: "t1", properties: { id: "int", c: "int" } } } })
    const after = pgDoc({ tables: { orders2: { id: "t1", properties: { id: "int", c: "bigint" } } } })
    const { diffs, merged } = compareDbApi(before, after)
    expect(diffs.map((d) => `${d.action} ${d.path.join("/")}`)).toEqual([
      "rename tables",
      "replace tables/orders2/properties/c/type",
    ])
    expect(merged.tables.orders2.properties.c).toBe("bigint")
    expect(merged.tables.orders2.properties.$diff).toEqual({
      c: { action: "replace", type: diffs[1].type, replaced: "int" },
    })
  })

  it("a reordered and edited compact checks list gets the before value of the paired check", () => {
    const doc = (checks: string[]) => pgDoc({ tables: { t: { properties: { a: "int", b: "int" }, checks } } })
    const { diffs, merged } = compareDbApi(doc(["a > 0", "b > 0"]), doc(["b > 0", "a > 1"]))
    expect(diffs).toHaveLength(1)
    expect(diffs[0]).toMatchObject({ before: "a > 0", after: "a > 1" })
    expect(merged.tables.t.checks).toEqual(["b > 0", "a > 1"])
    // the edited check is at after index 1; `b > 0` did not change
    expect(merged.tables.t.$diff.checks).toEqual({
      array: { 1: { action: "replace", type: diffs[0].type, replaced: "a > 0" } },
    })
  })

  it("a compact column changed in a view whose query switches to $query keeps its meta on the column", () => {
    const before = pgDoc({ views: { v: { query: "select 1", properties: { a: "int" } } } })
    const after = pgDoc({ views: { v: { $query: "select 1", properties: { a: "bigint" } } } })
    const { diffs, merged } = compareDbApi(before, after)
    expect(diffs.map((d) => `${d.action} ${d.path.join("/")}`)).toEqual([
      "replace views/v/$query",
      "replace views/v/properties/a/type",
    ])
    const view = merged.views.v
    expect(view.$diff).toEqual({ $query: { action: "replace", type: diffs[0].type, replaced: "select 1" } })
    expect(view.properties.a).toBe("bigint")
    expect(view.properties.$diff).toEqual({ a: { action: "replace", type: diffs[1].type, replaced: "int" } })
  })

  it("a reordered and edited checks list of a domain whose default switches to $default gets the paired before check", () => {
    const doc = (slot: Record<string, unknown>, checks: string[]) =>
      pgDoc({ domains: { d: { type: "int", ...slot, checks } } })
    const { diffs, merged } = compareDbApi(
      doc({ default: 0 }, ["VALUE > 0", "VALUE < 10"]),
      doc({ $default: "0" }, ["VALUE < 10", "VALUE > 1"]),
    )
    expect(diffs.map((d) => `${d.action} ${d.path.join("/")}`)).toEqual([
      "replace domains/d/$default",
      "replace domains/d/checks/0/$check/expression",
    ])
    expect(merged.domains.d.checks).toEqual(["VALUE < 10", "VALUE > 1"])
    expect(merged.domains.d.$diff.checks).toEqual({
      array: { 1: { action: "replace", type: diffs[1].type, replaced: "VALUE > 0" } },
    })
  })

  it("a fan-out usage below a compact column of a view whose query switches to $query is one entry on the column", () => {
    const doc = (labels: string[], query: Record<string, string>) =>
      pgDoc({ enums: { e: labels }, views: { v: { ...query, properties: { s: "#/enums/e" } } } })
    const { diffs, merged } = compareDbApi(doc(["a"], { query: "q" }), doc(["a", "b"], { $query: "q" }))
    expect(diffs.map((d) => `${d.action} ${d.path.join("/")}`)).toEqual([
      "add enums/e/enum/1",
      "replace views/v/$query",
      "add views/v/properties/s/type/enum/1",
    ])
    expect(merged.views.v.properties.s).toBe("#/enums/e")
    expect(merged.views.v.properties.$diff).toEqual({
      s: { action: "replace", type: diffs[2].type, replaced: "#/enums/e" },
    })
  })
})

describe("dbapi output: errors", () => {
  const doc = (query: string, orders: string) => ({
    dbapi: "0.1.0",
    database: { type: "postgresql" },
    tables: { [orders]: { id: "sales-orders", properties: { id: "bigint" } } },
    materializedViews: {
      totals: {
        $query: query,
        properties: { a: "int" },
        refresh: "onInsert",
        materialization: { refresh: "onInsert" },
      },
    },
  })

  it("T-95 a throwing expansion is one transform error, the member is compared as written, other diffs are reported", () => {
    const result = compareDbApi(doc("SELECT 1", "orders"), doc("SELECT 2", "purchases"))
    expect(result.errors?.filter((error) => error.kind === "transform")).toHaveLength(1)
    expect(result.errors?.filter((error) => error.kind === "mapping")).toEqual([])
    expect(
      result.diffs.some((diff) => diff.path[0] === "materializedViews" && diff.path[diff.path.length - 1] === "$query"),
    ).toBe(true)
    expect(result.diffs.some((diff) => diff.path[0] === "tables")).toBe(true)
  })

  // Phase 3 (D-14): the rename finder pairs the tables by `id`
  it("T-95 the table rename by id is still found next to a throwing expansion", () => {
    const result = compareDbApi(doc("SELECT 1", "orders"), doc("SELECT 2", "purchases"))
    const rename = result.diffs.filter((diff) => diff.action === "rename")
    expect(rename).toHaveLength(1)
    expect(rename[0].path).toEqual(["tables"])
    expect(rename[0].type).toBe("breaking")
  })
})

// T-80 (D-13): sourcePaths of every compact position of the 38 example documents. One value is changed at a time; every
// location a diff reports resolves in its input, and the diff of a compact position points at the written position
type Position = { kind: "column" | "check" | "foreignKey" | "label" | "key"; path: (string | number)[] }

const KEY_LISTS = new Set(["primaryKey", "unique", "indexes"])
const positionsOf = (document: unknown): Position[] => {
  const found: Position[] = []
  const walk = (value: unknown, path: (string | number)[]) => {
    const parent = path[path.length - 2]
    const key = path[path.length - 1]
    if (typeof value === "string") {
      if (parent === "properties" && path.length === 4 && path[0] === "tables") found.push({ kind: "column", path })
      else if (key === "$check" || parent === "checks") found.push({ kind: "check", path })
      else if (path.includes("foreignKeys") && value.startsWith("#/")) found.push({ kind: "foreignKey", path })
      else if (typeof key === "number" && path[0] === "enums" && path.length === 3) found.push({ kind: "label", path })
      else if (typeof key === "number" && path.slice(0, -1).some((part) => KEY_LISTS.has(String(part)))) {
        found.push({ kind: "key", path })
      }
      return
    }
    if (typeof value === "object" && value !== null) {
      for (const [k, child] of Object.entries(value)) walk(child, [...path, Array.isArray(value) ? Number(k) : k])
    }
  }
  walk(document, [])
  return found
}

const pointerOf = (path: (string | number)[]) =>
  `#/${path.map((part) => String(part).replace(/~/g, "~0").replace(/\//g, "~1")).join("/")}`

const resolves = (uri: string | undefined, root: unknown): boolean => {
  if (typeof uri !== "string" || !uri.startsWith("#")) return false
  let value: any = root
  for (const segment of uri === "#" ? [] : uri.slice(2).split("/")) {
    const key = decodeURIComponent(segment).replace(/~1/g, "/").replace(/~0/g, "~")
    if (typeof value !== "object" || value === null || !Object.prototype.hasOwnProperty.call(value, key)) return false
    value = value[key]
  }
  return true
}

const changeAt = (document: Record<string, any>, path: (string | number)[]) => {
  const after = clone(document)
  let node: any = after
  for (const part of path.slice(0, -1)) node = node[part]
  node[path[path.length - 1]] = `${node[path[path.length - 1]]}_x`
  return after
}

describe("T-80 dbapi sourcePaths: every compact position (D-13)", () => {
  const cases = exampleDocuments().flatMap(({ name, document }) =>
    positionsOf(document).map((position) => ({ name, document, ...position })),
  )

  it("T-80 the generator reaches the 38 examples and every kind of position", () => {
    expect(exampleDocuments()).toHaveLength(38)
    for (const kind of ["column", "check", "foreignKey", "label", "key"]) {
      expect(cases.some((c) => c.kind === kind)).toBe(true)
    }
  })

  it("T-80 every sourcePaths entry of a single change at a compact position resolves in its input", () => {
    const problems: string[] = []
    for (const { name, document, kind, path } of cases) {
      const after = changeAt(document, path)
      const { diffs } = compareDbApi(document, after, { sourcePaths: true } as any)
      if (diffs.length === 0) problems.push(`${name} ${kind} ${pointerOf(path)}: no diff`)
      for (const diff of diffs) {
        if (!resolves(diff.beforePath, document))
          problems.push(`${name} ${kind} ${diff.path.join("/")}: before ${diff.beforePath}`)
        if (!resolves(diff.afterPath, after))
          problems.push(`${name} ${kind} ${diff.path.join("/")}: after ${diff.afterPath}`)
      }
    }
    expect(problems).toEqual([])
  })

  const exact = (kinds: Position["kind"][], match: (diff: Diff, pointer: string) => boolean) => {
    const problems: string[] = []
    for (const { name, document, kind, path } of cases.filter((c) => kinds.includes(c.kind))) {
      const pointer = pointerOf(path)
      const { diffs } = compareDbApi(document, changeAt(document, path), { sourcePaths: true } as any)
      if (!diffs.some((diff) => match(diff, pointer))) {
        problems.push(
          `${name} ${kind} ${pointer}: ${diffs.map((d) => `${d.action} ${d.beforePath} ${d.afterPath}`).join("; ")}`,
        )
      }
    }
    return problems
  }

  it("T-80 a compact column type change maps to the column scalar on both sides", () => {
    expect(exact(["column"], (d, p) => d.beforePath === p && d.afterPath === p)).toEqual([])
  })

  it("T-80 a $check or FK string change maps to the string on both sides", () => {
    expect(exact(["check", "foreignKey"], (d, p) => d.beforePath === p && d.afterPath === p)).toEqual([])
  })

  // Phase 3 (F3): strict, as for columns, `$check` and FK strings: one diff points at the list element on both sides
  it("T-80 an enum label change maps to the list element on both sides", () => {
    expect(exact(["label"], (d, p) => d.beforePath === p && d.afterPath === p)).toEqual([])
  })

  it("T-80 an index, primary key or unique key change maps to the list element on both sides", () => {
    expect(exact(["key"], (d, p) => d.beforePath === p && d.afterPath === p)).toEqual([])
  })
})
