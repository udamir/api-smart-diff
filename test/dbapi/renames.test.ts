import { compareDbApi, type Diff } from "../../src"
import { pgDoc } from "./helpers"

// SPEC "Comparison and preservation" item 2 (D-14, D-15, D-35): pairing by `id`, key, physical name and a single
// identical match. A rename is one diff at the map (`path` is the map, `before` and `after` are the keys)
const renamesOf = (diffs: Diff[]) => diffs.filter((diff) => diff.action === "rename")

const mongoDoc = (members: Record<string, unknown>) => ({
  dbapi: "0.1.0",
  database: { type: "mongodb" },
  ...members,
})
const redisDoc = (members: Record<string, unknown>) => ({
  dbapi: "0.1.0",
  database: { type: "redis" },
  ...members,
})

describe("dbapi renames: tables, collections, key patterns", () => {
  const table = (key: string, extra: Record<string, unknown> = {}, id?: string) =>
    pgDoc({
      tables: {
        [key]: { ...(id ? { id } : {}), properties: { id: "bigint", total: "numeric(12,2)", ...extra } },
      },
    })

  it("T-15 a table renamed by id, with a column added, is one breaking rename and one non-breaking add", () => {
    const result = compareDbApi(
      table("orders", {}, "sales-orders"),
      table("purchases", { note: "text" }, "sales-orders"),
    )
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(2)
    const rename = renamesOf(result.diffs)
    expect(rename).toHaveLength(1)
    expect(rename[0]).toMatchObject({
      action: "rename",
      type: "breaking",
      path: ["tables"],
      before: "orders",
      after: "purchases",
    })
    expect(rename[0].description).toContain("matched by id")
    expect(rename[0].description).toContain("sales-orders")
    const add = result.diffs.find((diff) => diff.action === "add")
    expect(add).toMatchObject({ type: "non-breaking" })
    expect(add?.path.slice(0, 4)).toEqual(["tables", "purchases", "properties", "note"])
  })

  it("T-16 a table with an identical definition and no id under a new key is one breaking inferred rename", () => {
    const result = compareDbApi(table("orders"), table("purchases"))
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({
      action: "rename",
      type: "breaking",
      path: ["tables"],
      before: "orders",
      after: "purchases",
    })
    expect(result.diffs[0].description).toContain("inferred")
  })

  it("T-19 a MongoDB collection renamed, by id and inferred, is one breaking rename each", () => {
    const collection = (key: string, id?: string) =>
      mongoDoc({
        collections: {
          [key]: { ...(id ? { id } : {}), properties: { sku: { type: "string", required: true }, title: "string" } },
        },
      })
    for (const [before, after] of [
      [collection("products", "catalog-products"), collection("items", "catalog-products")],
      [collection("products"), collection("items")],
    ]) {
      const result = compareDbApi(before, after)
      expect(result.errors).toBeUndefined()
      expect(result.diffs).toHaveLength(1)
      expect(result.diffs[0]).toMatchObject({
        action: "rename",
        type: "breaking",
        path: ["collections"],
        before: "products",
        after: "items",
      })
    }
  })

  it("T-19 a Redis key pattern renamed, by id and inferred, is one breaking rename each", () => {
    const pattern = (key: string, id?: string) =>
      redisDoc({
        keyPatterns: {
          [key]: {
            ...(id ? { id } : {}),
            address: "cart:{buyer}",
            parameters: { buyer: { type: "bytes", required: true } },
            storageType: "hash",
            properties: { currency: "bytes" },
          },
        },
      })
    for (const [before, after] of [
      [pattern("Cart", "cart-pattern"), pattern("Basket", "cart-pattern")],
      [pattern("Cart"), pattern("Basket")],
    ]) {
      const result = compareDbApi(before, after)
      expect(result.errors).toBeUndefined()
      expect(result.diffs).toHaveLength(1)
      expect(result.diffs[0]).toMatchObject({
        action: "rename",
        type: "breaking",
        path: ["keyPatterns"],
        before: "Cart",
        after: "Basket",
      })
    }
  })
})

describe("dbapi renames: columns and repointing", () => {
  // the renamed column is named by a PK list, a unique constraint, an index, `propertyOrder` and a foreign key of
  // another table (D-07, D-15)
  const customers = (name: string, id?: string) =>
    pgDoc({
      tables: {
        customers: {
          properties: { id: "bigint", [name]: id ? { id, type: "text" } : "text" },
          constraints: {
            primaryKey: { customers_pk: ["id", name] },
            unique: { customers_name_key: [name] },
          },
          indexes: { by_name: { method: "btree", keys: [name] } },
          propertyOrder: ["id", name],
        },
        orders: {
          properties: {
            id: "bigint",
            customer_name: {
              type: "text",
              foreignKeys: { customer_fk: { references: `#/tables/customers/properties/${name}` } },
            },
          },
        },
      },
    })

  it.each([
    ["without id", undefined],
    ["with id", "customer-name"],
  ])("T-17 a column renamed %s: one breaking rename, every local and global pointer follows it", (_label, id) => {
    const result = compareDbApi(customers("name", id), customers("full_name", id))
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({
      action: "rename",
      type: "breaking",
      path: ["tables", "customers", "properties"],
      before: "name",
      after: "full_name",
    })
    expect(result.diffs[0].description).toContain(id ? "matched by id" : "inferred")
  })

  it("T-17 a pointer that really moves elsewhere is still reported next to a column rename", () => {
    const before = customers("name")
    const after = customers("full_name")
    after.tables.orders.properties.customer_name.foreignKeys.customer_fk.references = "#/tables/customers/properties/id"
    const result = compareDbApi(before, after)
    expect(renamesOf(result.diffs)).toHaveLength(1)
    expect(result.diffs).toHaveLength(2)
    expect(result.diffs.some((diff) => diff.path.includes("references"))).toBe(true)
  })
})

describe("dbapi renames: indexes (D-35)", () => {
  const pgIndex = (key: string, id?: string) =>
    pgDoc({
      tables: {
        t: {
          properties: { id: "bigint", email: "text" },
          indexes: { [key]: { ...(id ? { id } : {}), method: "btree", keys: ["email"] } },
        },
      },
    })
  const textIndex = (key: string, id?: string) =>
    mongoDoc({
      collections: {
        products: {
          properties: { title: "string" },
          indexes: { [key]: { ...(id ? { id } : {}), method: "text", keys: ["title"] } },
        },
      },
    })

  it.each([
    ["by id", pgIndex("by_email", "idx-email"), pgIndex("email_idx", "idx-email")],
    ["inferred", pgIndex("by_email"), pgIndex("email_idx")],
  ])("T-18 a PostgreSQL index renamed %s is one non-breaking rename", (_label, before, after) => {
    const result = compareDbApi(before, after)
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({
      action: "rename",
      type: "non-breaking",
      path: ["tables", "t", "indexes"],
      before: expect.stringMatching(/^(by_email|email_idx)$/),
    })
  })

  it.each([
    ["by id", textIndex("title_search", "idx-title"), textIndex("title_text", "idx-title")],
    ["inferred", textIndex("title_search"), textIndex("title_text")],
  ])("T-18 a MongoDB text index renamed %s is one breaking rename", (_label, before, after) => {
    const result = compareDbApi(before, after)
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({
      action: "rename",
      type: "breaking",
      path: ["collections", "products", "indexes"],
      before: "title_search",
      after: "title_text",
    })
  })
})

describe("dbapi renames: ambiguity, key-only changes, inference (G3, G4)", () => {
  const columns = (properties: Record<string, unknown>) => pgDoc({ tables: { t: { properties } } })

  it("T-20 two identical columns removed and two added pair nothing, next to an unambiguous rename", () => {
    const before = columns({ id: "bigint", a: "text", b: "text", e: "date" })
    const after = columns({ id: "bigint", c: "text", d: "text", f: "date" })
    const result = compareDbApi(before, after)
    const renames = renamesOf(result.diffs)
    expect(renames).toHaveLength(1)
    expect(renames[0]).toMatchObject({ before: "e", after: "f" })
    expect(result.diffs.filter((diff) => diff.action === "remove")).toHaveLength(2)
    expect(result.diffs.filter((diff) => diff.action === "add")).toHaveLength(2)
    expect(result.diffs).toHaveLength(5)
  })

  it("T-20 two identical columns removed and two added are 2 removes and 2 adds, no rename", () => {
    const result = compareDbApi(
      columns({ id: "bigint", a: "text", b: "text" }),
      columns({ id: "bigint", c: "text", d: "text" }),
    )
    expect(renamesOf(result.diffs)).toEqual([])
    expect(result.diffs.filter((diff) => diff.action === "remove")).toHaveLength(2)
    expect(result.diffs.filter((diff) => diff.action === "add")).toHaveLength(2)
    expect(result.diffs).toHaveLength(4)
  })

  it("T-21 a key-only change with an unchanged physical name is one non-breaking rename", () => {
    const result = compareDbApi(
      columns({ id: "bigint", customerId: { name: "customer_id", type: "bigint" } }),
      columns({ id: "bigint", customer_id: "bigint" }),
    )
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({
      action: "rename",
      type: "non-breaking",
      path: ["tables", "t", "properties"],
      before: "customerId",
      after: "customer_id",
    })
    expect(result.diffs[0].description).toContain("physical name `customer_id` unchanged")
  })

  it("T-22 inference ignores comments: a rename plus the comment annotation", () => {
    const result = compareDbApi(
      columns({ id: "bigint", email: { type: "text", comment: "x" } }),
      columns({ id: "bigint", mail: { type: "text", comment: "y" } }),
    )
    expect(result.diffs).toHaveLength(2)
    expect(renamesOf(result.diffs)).toMatchObject([{ type: "breaking", before: "email", after: "mail" }])
    const comment = result.diffs.find((diff) => diff.action !== "rename")
    expect(comment).toMatchObject({ type: "annotation" })
    expect(comment?.path).toEqual(["tables", "t", "properties", "mail", "comment"])
  })

  it("T-22 with a changed type there is no rename: a remove and an add", () => {
    const result = compareDbApi(
      columns({ id: "bigint", email: { type: "text", comment: "x" } }),
      columns({ id: "bigint", mail: { type: "varchar(50)", comment: "y" } }),
    )
    expect(renamesOf(result.diffs)).toEqual([])
    expect(result.diffs.filter((diff) => diff.action === "remove")).toHaveLength(1)
    expect(result.diffs.filter((diff) => diff.action === "add")).toHaveLength(1)
    expect(result.diffs).toHaveLength(2)
  })
})

describe("dbapi renames: id conflict (D-14)", () => {
  it("T-23 an id conflict on an equal key is one breaking replace of the whole declaration", () => {
    const before = pgDoc({ tables: { orders: { id: "a", properties: { id: "bigint" } } } })
    const after = pgDoc({ tables: { orders: { id: "b", properties: { id: "bigint", note: "text" } } } })
    const result = compareDbApi(before, after)
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "replace", type: "breaking", path: ["tables", "orders"] })
    expect(renamesOf(result.diffs)).toEqual([])
    expect(result.merged.tables.orders).toEqual(after.tables.orders)
    expect(Object.keys(result.merged.tables.$diff)).toEqual(["orders"])
    expect(result.merged.tables.$diff.orders).toEqual({
      action: "replace",
      type: "breaking",
      replaced: before.tables.orders,
    })
  })
})

describe("dbapi renames: pointers into a renamed table (D-07, D-15)", () => {
  const doc = (table: string) =>
    pgDoc({
      tables: { [table]: { id: "sales-orders", properties: { id: "bigint" } } },
      views: {
        v: { dependsOn: [`#/tables/${table}`], $query: "SELECT id FROM t", properties: { id: "bigint" } },
      },
      roles: { reader: {} },
      grants: { g: { target: `#/tables/${table}`, grantee: "#/roles/reader", privileges: ["SELECT"] } },
      extensions: {
        projections: { by_id: { target: `#/tables/${table}`, $definition: "PROJECTION by_id (SELECT * ORDER BY id)" } },
      },
    })

  it("T-24 an extension target, a view dependsOn and a grant target follow the table: only the rename", () => {
    const result = compareDbApi(doc("orders"), doc("purchases"))
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({
      action: "rename",
      type: "breaking",
      path: ["tables"],
      before: "orders",
      after: "purchases",
    })
  })
})

// Phase 3 fix cycle 1: local member names in further lists (V3-01, D-15)
describe("dbapi renames: further local-name lists follow a rename (D-15)", () => {
  it("T-17 a routine parameter renamed by id: parameterOrder follows it, only the rename", () => {
    const doc = (name: string) =>
      pgDoc({
        functions: {
          f: {
            $definition: "SELECT 1",
            parameters: { [name]: { id: "p-old", type: "int" }, z: "int" },
            parameterOrder: [name, "z"],
          },
        },
      })
    const result = compareDbApi(doc("old"), doc("new"))
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "rename", path: ["functions", "f", "parameters"], after: "new" })
  })

  it("T-17 a column renamed by id: FK deleteFields, temporal.period and a lifecycle groupBy follow it, only the rename", () => {
    const doc = (name: string) =>
      pgDoc({
        tables: {
          u: { properties: { id: "bigint" } },
          t: {
            properties: {
              [name]: { id: "c-created", type: "timestamp" },
              e: "timestamp",
              r: {
                type: "bigint",
                foreignKeys: { fk: { references: "#/tables/u/properties/id", deleteFields: [name] } },
              },
            },
            temporal: { period: [name, "e"] },
            lifecycle: { L1: { action: "delete", $at: "e + 1", groupBy: [name] } },
          },
        },
      })
    const result = compareDbApi(doc("created"), doc("made"))
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "rename", path: ["tables", "t", "properties"], after: "made" })
  })
})

describe("dbapi renames: pairing edges (D-14, V3-02, V3-08)", () => {
  const columns = (properties: Record<string, unknown>) => pgDoc({ tables: { t: { properties } } })

  it("T-21 a member matched by id whose physical name is unchanged is one non-breaking rename", () => {
    const result = compareDbApi(
      columns({ id: "bigint", customerId: { id: "x", name: "customer_id", type: "bigint" } }),
      columns({ id: "bigint", customer_id: { id: "x", type: "bigint" } }),
    )
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "rename", type: "non-breaking", before: "customerId" })
    expect(result.diffs[0].description).toContain("matched by id `x`")
  })

  it("T-20 a duplicate id pairs nothing: a remove and two adds", () => {
    const result = compareDbApi(
      columns({ a: { id: "x", type: "text" } }),
      columns({ b: { id: "x", type: "int" }, c: { id: "x", type: "date" } }),
    )
    expect(renamesOf(result.diffs)).toEqual([])
    expect(result.diffs.map((diff) => diff.action).sort()).toEqual(["add", "add", "remove"])
  })

  it("T-16 an id on one side only does not block inference: the rename and a diff at the id", () => {
    const result = compareDbApi(columns({ a: { id: "x", type: "text" } }), columns({ b: { type: "text" } }))
    expect(renamesOf(result.diffs)).toMatchObject([{ before: "a", after: "b" }])
    expect(result.diffs).toHaveLength(2)
    expect(result.diffs.find((diff) => diff.action !== "rename")?.path).toEqual([
      "tables",
      "t",
      "properties",
      "b",
      "id",
    ])
  })

  it("T-15 a rename by id with a type change is the rename and the type change", () => {
    const result = compareDbApi(columns({ a: { id: "x", type: "text" } }), columns({ b: { id: "x", type: "int" } }))
    expect(result.diffs).toHaveLength(2)
    expect(renamesOf(result.diffs)).toMatchObject([{ before: "a", after: "b", type: "breaking" }])
    expect(result.diffs.find((diff) => diff.action === "replace")?.path).toEqual([
      "tables",
      "t",
      "properties",
      "b",
      "type",
    ])
  })

  it("T-23 an id conflict on an index and on a foreign key is one non-breaking replace each (D-35)", () => {
    const doc = (id: string) =>
      pgDoc({
        tables: {
          u: { properties: { id: "bigint" } },
          t: {
            properties: {
              a: { type: "bigint", foreignKeys: { fk: { id, references: "#/tables/u/properties/id" } } },
            },
            indexes: { i: { id, keys: ["a"] } },
          },
        },
      })
    const result = compareDbApi(doc("one"), doc("two"))
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(2)
    expect(result.diffs).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ action: "replace", type: "non-breaking", path: ["tables", "t", "indexes", "i"] }),
        expect.objectContaining({
          action: "replace",
          type: "non-breaking",
          path: ["tables", "t", "properties", "a", "foreignKeys", "fk"],
        }),
      ]),
    )
  })
})

describe("dbapi renames: extensions and named indexes (D-35, V3-06)", () => {
  const redis = (members: Record<string, unknown>) => ({ dbapi: "0.1.0", database: { type: "redis" }, ...members })

  it("T-18 a Redis search index in extensions.searchIndexes renamed by id is one breaking rename", () => {
    const doc = (key: string) => redis({ extensions: { searchIndexes: { [key]: { id: "s", $definition: "x" } } } })
    const result = compareDbApi(doc("old"), doc("new"))
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "rename", type: "breaking", path: ["extensions", "searchIndexes"] })
  })

  it("T-18 another extension entry renamed by id is one risky rename (D-26)", () => {
    const doc = (key: string) =>
      pgDoc({ extensions: { projections: { [key]: { id: "p", target: "#/tables/t", $definition: "x" } } } })
    const result = compareDbApi(doc("old"), doc("new"))
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "rename", type: "risky", path: ["extensions", "projections"] })
  })

  it("T-18 an index with method text outside MongoDB is an ordinary index: a non-breaking rename", () => {
    const doc = (key: string) =>
      pgDoc({ tables: { t: { properties: { a: "text" }, indexes: { [key]: { method: "text", keys: ["a"] } } } } })
    const result = compareDbApi(doc("old"), doc("new"))
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "rename", type: "non-breaking" })
  })
})
