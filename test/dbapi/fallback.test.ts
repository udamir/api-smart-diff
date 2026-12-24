import { compareDbApi, type CompareOptions, type Diff } from "../../src"
import { weakDescription } from "../helpers/compat"
import { pgDoc } from "./helpers"

const base = () =>
  pgDoc({
    tables: { t: { properties: { a: "int" } } },
    functions: {
      net_amount: { returns: "numeric", description: "Net", $body: "SELECT 1" },
    },
    roles: { analyst: { description: "Read only", login: false } },
    components: {
      schemas: { Order: { type: "object", properties: { id: { type: "integer" } } } },
    },
  })

const without = (collection: string, key: string) => {
  const doc = base()
  delete doc[collection][key]
  return doc
}

const edit = (collection: string, key: string, change: (declaration: any) => void) => {
  const doc = base()
  change(doc[collection][key])
  return doc
}

const expectOne = (diffs: Diff[], type: string, action: string, name: string) => {
  expect(diffs).toHaveLength(1)
  expect(diffs[0].type).toBe(type)
  expect(diffs[0].action).toBe(action)
  expect(diffs[0].description).toContain(name)
  expect(weakDescription(diffs[0])).toEqual([])
}

const cases: Array<[string, string, (declaration: any) => void]> = [
  ["functions", "net_amount", (d) => (d.$body = "SELECT 2")],
  ["roles", "analyst", (d) => (d.login = true)],
]

describe("dbapi generic fallback (D-08, D-26)", () => {
  it.each(["functions/net_amount", "roles/analyst"])("T-68 %s added is non-breaking, removed is breaking", (id) => {
    const [collection, key] = id.split("/")
    expectOne(compareDbApi(without(collection, key), base()).diffs, "non-breaking", "add", key)
    expectOne(compareDbApi(base(), without(collection, key)).diffs, "breaking", "remove", key)
  })

  it.each(cases)("T-68 %s/%s a changed value is risky with a readable description", (collection, key, change) => {
    expectOne(compareDbApi(base(), edit(collection, key, change)).diffs, "risky", "replace", key)
  })

  it.each(["functions/net_amount", "roles/analyst"])("T-68 %s description change is an annotation", (id) => {
    const [collection, key] = id.split("/")
    const after = edit(collection, key, (d) => (d.description = "Changed text"))
    expectOne(compareDbApi(base(), after).diffs, "annotation", "replace", key)
  })

  it("T-68 a components.schemas entry change is risky", () => {
    const after = base()
    after.components.schemas.Order.properties.id.type = "string"
    const { diffs } = compareDbApi(base(), after)
    expect(diffs).toHaveLength(1)
    expect(diffs[0]).toMatchObject({ action: "replace", type: "risky" })
    expect(diffs[0].path.slice(0, 3)).toEqual(["components", "schemas", "Order"])
    expect(weakDescription(diffs[0])).toEqual([])
  })

  it("T-68 a root `operations` key (old-spec document) is an unknown key: one diff at `operations`", () => {
    const old = () => {
      const doc = base()
      doc.operations = {
        findReceipt: { description: "Find a receipt", command: { language: "sql", statement: "SELECT 1" } },
      }
      return doc
    }
    const removed = compareDbApi(old(), base()).diffs
    expect(removed).toHaveLength(1)
    expect(removed[0]).toMatchObject({ action: "remove", type: "breaking", path: ["operations"] })
    expect(removed[0].description).toBe("[Removed] `operations`")

    const added = compareDbApi(base(), old()).diffs
    expect(added).toHaveLength(1)
    expect(added[0]).toMatchObject({ action: "add", type: "non-breaking", path: ["operations"] })
    expect(added[0].description).toBe("[Added] `operations`")
  })

  it("T-68 a column type change in a mysql document is risky with a readable description", () => {
    const doc = (type: string) => ({
      dbapi: "0.1.0",
      database: { type: "mysql", language: "sql" },
      tables: { customers: { properties: { email: type } } },
    })
    const { diffs } = compareDbApi(doc("VARCHAR(80)"), doc("VARCHAR(255)"))
    expect(diffs).toHaveLength(1)
    expect(diffs[0].type).toBe("risky")
    expect(diffs[0].description).toContain("email")
    expect(diffs[0].description).toContain("customers")
    expect(weakDescription(diffs[0])).toEqual([])
  })
})

describe("dbapi uncomposed $ref directives (D-36, D-41)", () => {
  const ordersTable = { id: "sales-orders", properties: { id: "bigint", total: "numeric(10,2)" } }

  it("T-94 a changed directive is one risky replace at <member>/$ref, no error", () => {
    const doc = (file: string) => pgDoc({ tables: { orders: { $ref: file } } })
    const result = compareDbApi(doc("./orders.yaml"), doc("./orders-v2.yaml"))
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "replace", type: "risky", path: ["tables", "orders", "$ref"] })
    expect(result.diffs[0].description).toBe(
      "[Replaced] file reference of PostgreSQL table `orders` from `./orders.yaml` to `./orders-v2.yaml`",
    )
    expect(result.merged.tables.orders).toEqual({
      $ref: "./orders-v2.yaml",
      $diff: { $ref: { action: "replace", type: "risky", replaced: "./orders.yaml" } },
    })
  })

  it("T-94 a changed directive with a fragment is one risky replace", () => {
    const doc = (file: string) => pgDoc({ views: { paid_orders: { $ref: file } } })
    const result = compareDbApi(doc("./views.json#/paid_orders"), doc("./views.json#/open_orders"))
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({
      action: "replace",
      type: "risky",
      path: ["views", "paid_orders", "$ref"],
    })
    expect(weakDescription(result.diffs[0])).toEqual([])
  })

  it.each([
    ["without externalSources", {}],
    [
      "with externalSources holding the file",
      {
        externalSources: {
          before: { "./orders.yaml": ordersTable },
          after: { "./orders.yaml": { ...ordersTable, properties: { id: "int" } } },
        },
      },
    ],
  ])("T-94 equal directives give 0 diffs and no errors (%s)", (_name, options) => {
    const doc = () =>
      pgDoc({
        tables: { orders: { $ref: "./orders.yaml" } },
        extensions: { functionLibraries: { carts: { $ref: "./libraries.yaml#/carts" } } },
      })
    for (const compareUnchanged of [false, true]) {
      const result = compareDbApi(doc(), doc(), { ...(options as CompareOptions), compareUnchanged })
      expect(result.diffs).toEqual([])
      expect(result.errors).toBeUndefined()
    }
  })

  it("T-94 a directive replaced by an inline declaration is one risky replace at the member, no remove", () => {
    const before = pgDoc({ tables: { orders: { $ref: "./orders.yaml" } } })
    const after = pgDoc({ tables: { orders: ordersTable } })
    const result = compareDbApi(before, after, { sourcePaths: true })
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({
      action: "replace",
      type: "risky",
      path: ["tables", "orders"],
      beforePath: "#/tables/orders",
      afterPath: "#/tables/orders",
    })
    expect(result.diffs[0].description).toBe(
      "[Replaced] PostgreSQL table `orders` from file reference `./orders.yaml` to an inline declaration",
    )
    const { $diff, ...orders } = result.merged.tables
    expect(orders).toEqual({ orders: ordersTable })
    expect($diff).toEqual({ orders: { action: "replace", type: "risky", replaced: { $ref: "./orders.yaml" } } })
  })

  it("T-94 an inline declaration replaced by a directive is one risky replace at the member, no remove", () => {
    const before = pgDoc({ tables: { orders: ordersTable } })
    const after = pgDoc({ tables: { orders: { $ref: "./orders.yaml" } } })
    const result = compareDbApi(before, after)
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "replace", type: "risky", path: ["tables", "orders"] })
    expect(result.diffs[0].description).toBe(
      "[Replaced] PostgreSQL table `orders` from an inline declaration to file reference `./orders.yaml`",
    )
    expect(result.merged.tables.orders).toEqual({ $ref: "./orders.yaml" })
    expect(result.merged.tables.$diff.orders).toEqual({ action: "replace", type: "risky", replaced: ordersTable })
  })

  it("T-94 a compact enum replaced by a directive is one risky replace at the member", () => {
    const before = pgDoc({ enums: { order_state: ["new", "paid"] } })
    const after = pgDoc({ enums: { order_state: { $ref: "./enums.yaml#/order_state" } } })
    const result = compareDbApi(before, after)
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "replace", type: "risky", path: ["enums", "order_state"] })
    expect(result.merged.enums.order_state).toEqual({ $ref: "./enums.yaml#/order_state" })
  })

  it("T-94 an added or removed directive member is a declaration add or removal named by its key", () => {
    const without = pgDoc({ tables: {} })
    const withRef = pgDoc({ tables: { orders: { $ref: "./tables/orders.json" } } })

    const added = compareDbApi(without, withRef).diffs
    expect(added).toHaveLength(1)
    expect(added[0]).toMatchObject({ action: "add", type: "non-breaking", path: ["tables", "orders"] })
    expect(added[0].description).toBe("[Added] PostgreSQL table `orders` (file reference `./tables/orders.json`)")

    const removed = compareDbApi(withRef, without).diffs
    expect(removed).toHaveLength(1)
    expect(removed[0]).toMatchObject({ action: "remove", type: "breaking", path: ["tables", "orders"] })
    expect(removed[0].description).toBe("[Removed] PostgreSQL table `orders` (file reference `./tables/orders.json`)")
  })

  it("T-94 a grouped extension member directive is recognized", () => {
    const doc = (file: string) => pgDoc({ extensions: { functionLibraries: { carts: { $ref: file } } } })
    const result = compareDbApi(doc("./a.yaml"), doc("./b.yaml"))
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({
      action: "replace",
      type: "risky",
      path: ["extensions", "functionLibraries", "carts", "$ref"],
    })
    expect(result.diffs[0].description).toBe(
      "[Replaced] file reference of extension `carts` of kind `functionLibraries` from `./a.yaml` to `./b.yaml`",
    )
  })
})

describe("dbapi $ref outside directive positions (D-41, D-15)", () => {
  it("T-96 a JSON Schema $ref in components.schemas to another file is one risky fallback replace", () => {
    const doc = (ref: string) => pgDoc({ components: { schemas: { Order: { $ref: ref } } } })
    const result = compareDbApi(doc("./order.schema.json#/$defs/Order"), doc("./order-v2.schema.json#/$defs/Order"))
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({
      action: "replace",
      type: "risky",
      path: ["components", "schemas", "Order", "$ref"],
    })
    expect(weakDescription(result.diffs[0])).toEqual([])
  })

  it("T-96 a local JSON Schema $ref is not expanded: a change of A is one diff at A, none in B", () => {
    const doc = (type: string) =>
      pgDoc({
        components: {
          schemas: {
            A: { type: "object", properties: { id: { type } } },
            B: { $ref: "#/components/schemas/A" },
          },
        },
      })
    const result = compareDbApi(doc("integer"), doc("string"))
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0].path.slice(0, 3)).toEqual(["components", "schemas", "A"])
  })

  const defaultDoc = (target: string) =>
    pgDoc({ tables: { t: { properties: { doc: { type: "jsonb", default: { $ref: target } } } } } })

  it("T-96 a $ref inside a default is a literal: one replace, no error", () => {
    const result = compareDbApi(defaultDoc("x"), defaultDoc("y"))
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "replace" })
    expect(result.diffs[0].path.slice(0, 5)).toEqual(["tables", "t", "properties", "doc", "default"])
  })

  // Phase 5 (D-17): a default change is non-breaking for readers; the Phase 1 fallback rates it risky
  it.fails("T-96 a $ref inside a default changed is one non-breaking default replace", () => {
    const result = compareDbApi(defaultDoc("x"), defaultDoc("y"))
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "replace", type: "non-breaking" })
  })

  const renamedTableDocs = () => {
    const before = pgDoc({
      tables: { orders: { id: "sales-orders", properties: { id: "bigint" } } },
      views: { v: { $ref: "#/tables/orders" } },
    })
    const after = pgDoc({
      tables: { purchases: { id: "sales-orders", properties: { id: "bigint" } } },
      views: { v: { $ref: "#/tables/purchases" } },
    })
    return { before, after }
  }

  it("T-96 a directive value naming a renamed table is not repointed: one risky replace at /views/v/$ref", () => {
    const { before, after } = renamedTableDocs()
    const result = compareDbApi(before, after)
    expect(result.errors).toBeUndefined()
    const views = result.diffs.filter((diff) => diff.path[0] === "views")
    expect(views).toHaveLength(1)
    expect(views[0]).toMatchObject({ action: "replace", type: "risky", path: ["views", "v", "$ref"] })
  })

  // Phase 3 (D-14): the table pair by `id` is one rename
  it("T-96 the table rename plus one risky replace at /views/v/$ref, nothing else", () => {
    const { before, after } = renamedTableDocs()
    const result = compareDbApi(before, after)
    expect(result.diffs).toHaveLength(2)
    expect(result.diffs.find((diff) => diff.action === "rename")).toMatchObject({ path: ["tables"], type: "breaking" })
    expect(result.diffs.find((diff) => diff.path[0] === "views")).toMatchObject({
      action: "replace",
      type: "risky",
      path: ["views", "v", "$ref"],
    })
  })

  const refColumnDocs = () => {
    const before = pgDoc({
      enums: { state: { id: "state-enum", enum: ["new", "paid"] } },
      tables: { t: { properties: { $ref: { type: "#/enums/state" }, id: "bigint" } } },
    })
    const after = pgDoc({
      enums: { order_state: { id: "state-enum", enum: ["new", "paid"] } },
      tables: { t: { properties: { $ref: { type: "#/enums/order_state" }, id: "bigint" } } },
    })
    return { before, after }
  }

  // Phase 3: with the enum rename of `refColumnDocs` the pointer is repointed (next test), so the column's type is
  // changed to another enum that both documents declare
  it("T-96 a column keyed `$ref` is a member, not a directive: its type is compared as a column field", () => {
    const enums = { state: { enum: ["new", "paid"] }, kind: { enum: ["a", "b"] } }
    const before = pgDoc({ enums, tables: { t: { properties: { $ref: { type: "#/enums/state" }, id: "bigint" } } } })
    const after = pgDoc({ enums, tables: { t: { properties: { $ref: { type: "#/enums/kind" }, id: "bigint" } } } })
    const result = compareDbApi(before, after)
    expect(result.errors).toBeUndefined()
    const tables = result.diffs.filter((diff) => diff.path[0] === "tables")
    expect(tables).toHaveLength(1)
    expect(tables[0]).toMatchObject({ action: "replace", path: ["tables", "t", "properties", "$ref", "type"] })
  })

  // Phase 3 (D-14, D-15): the enum pair by `id` is one rename and the column's pointer follows it
  it("T-96 an enum rename repoints the pointer of a column keyed `$ref`: only the enum rename", () => {
    const { before, after } = refColumnDocs()
    const result = compareDbApi(before, after)
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "rename", path: ["enums"] })
  })

  it("T-96 an external type pointer is compared as a string: one risky replace, no ref error, same with externalSources", () => {
    const doc = (type: string) => pgDoc({ tables: { customers: { properties: { email: { type } } } } })
    const before = doc("./types.yaml#/domains/Email")
    const after = doc("./types.yaml#/domains/Mail")
    const types = { domains: { Email: { type: "text" }, Mail: { type: "varchar(200)" } } }
    const plain = compareDbApi(before, after)
    const withSources = compareDbApi(before, after, {
      externalSources: { before: { "./types.yaml": types }, after: { "./types.yaml": types } },
    })
    for (const result of [plain, withSources]) {
      expect(result.errors).toBeUndefined()
      expect(result.diffs).toHaveLength(1)
      expect(result.diffs[0]).toMatchObject({
        action: "replace",
        type: "risky",
        path: ["tables", "customers", "properties", "email", "type"],
      })
    }
    expect(withSources.diffs).toEqual(plain.diffs)
  })
})
