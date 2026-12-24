import { compareDbApi } from "../../src"
import { weakDescription } from "../helpers/compat"
import { pgDoc } from "./helpers"

// D-31: one change per template of § Descriptions, with the exact string
const table = (members: Record<string, unknown> = {}) => ({ properties: { id: "bigint", c: "text" }, ...members })
const describeChange = (before: any, after: any): string[] => {
  const result = compareDbApi(before, after)
  expect(result.errors).toBeUndefined()
  for (const diff of result.diffs) {
    expect(weakDescription(diff), diff.description).toEqual([])
  }
  return result.diffs.map((diff) => diff.description as string)
}
const pg = (tables: Record<string, any>, more: Record<string, unknown> = {}) => pgDoc({ ...more, tables })

describe("dbapi descriptions: declarations, renames, columns (D-31)", () => {
  it("T-77 declaration added and removed carry the provider label and the kind", () => {
    expect(describeChange(pg({ t: table() }), pg({ t: table(), orders: table() }))).toEqual([
      "[Added] PostgreSQL table `orders`",
    ])
    expect(describeChange(pg({ t: table(), orders: table() }), pg({ t: table() }))).toEqual([
      "[Removed] PostgreSQL table `orders`",
    ])
  })

  it("T-77 the provider label of Supabase, TimescaleDB, ClickHouse, MongoDB, Redis, Valkey and an unknown provider", () => {
    const labels: Array<[string, string, string, string]> = [
      ["supabase", "Supabase", "tables", "table"],
      ["timescaledb", "TimescaleDB", "tables", "table"],
      ["clickhouse", "ClickHouse", "tables", "table"],
      ["mongodb", "MongoDB", "collections", "collection"],
      ["redis", "Redis", "keyPatterns", "key pattern"],
      ["valkey", "Valkey", "keyPatterns", "key pattern"],
      ["oracle", "oracle", "tables", "table"],
    ]
    for (const [type, label, collection, kind] of labels) {
      const doc = (extra: boolean) => ({
        dbapi: "0.1.0",
        database: { type },
        [collection]: {
          a: { properties: { id: "string" } },
          ...(extra ? { b: { properties: { id: "string" } } } : {}),
        },
      })
      expect(describeChange(doc(false), doc(true))).toEqual([`[Added] ${label} ${kind} \`b\``])
    }
  })

  it("T-77 rename carries its method: id, inferred, key only", () => {
    expect(
      describeChange(
        pg({ orders: { id: "sales-orders", ...table() } }),
        pg({ purchases: { id: "sales-orders", ...table() } }),
      ),
    ).toEqual(["[Renamed] PostgreSQL table `orders` to `purchases` (matched by id `sales-orders`)"])
    expect(describeChange(pg({ orders: table() }), pg({ purchases: table() }))).toEqual([
      "[Renamed] PostgreSQL table `orders` to `purchases` (inferred from an identical definition)",
    ])
    expect(
      describeChange(
        pg({ t: { properties: { id: "bigint", customerId: { name: "customer_id", type: "bigint" } } } }),
        pg({ t: { properties: { id: "bigint", customer_id: "bigint" } } }),
      ),
    ).toEqual([
      "[Renamed] column `customerId` to `customer_id` of PostgreSQL table `t` (key only, physical name `customer_id` unchanged)",
    ])
  })

  it("T-77 column added and removed name the column and the table", () => {
    const withNote = pg({
      orders: table({ properties: { id: "bigint", c: "text", note: { type: "text", nullable: true } } }),
    })
    expect(describeChange(pg({ orders: table() }), withNote)).toEqual([
      "[Added] column `note` to PostgreSQL table `orders`",
    ])
    expect(describeChange(withNote, pg({ orders: table() }))).toEqual([
      "[Removed] column `note` from PostgreSQL table `orders`",
    ])
  })

  it("T-77 a column named by its physical name when it differs from the key", () => {
    const doc = (type: string) =>
      pg({ orders: { properties: { id: "bigint", customerId: { name: "customer_id", type } } } })
    const [text] = describeChange(doc("varchar(50)"), doc("varchar(200)"))
    expect(text).toContain("column `customer_id`")
    expect(text).not.toContain("`customerId`")
  })

  it.each([
    ["varchar(50)", "varchar(200)", "widened"],
    ["numeric(10,2)", "numeric(8,2)", "narrowed"],
    ["integer", "text", "different type family"],
    ["json", "jsonb", "converted"],
  ])("T-77 type change %s to %s carries the relation word (%s)", (before, after, word) => {
    const doc = (type: string) => pg({ orders: { properties: { id: "bigint", total: type } } })
    expect(describeChange(doc(before), doc(after))).toEqual([
      `[Replaced] type of column \`total\` of PostgreSQL table \`orders\` from \`${before}\` to \`${after}\` (${word})`,
    ])
  })

  it("T-77 a type change in a provider without a type model reads as an unknown type", () => {
    const doc = (type: string) => ({
      dbapi: "0.1.0",
      database: { type: "oracle" },
      tables: { t: { properties: { id: "NUMBER(10)", c: type } } },
    })
    expect(describeChange(doc("NUMBER(10)"), doc("VARCHAR2(10)"))).toEqual([
      "[Replaced] type of column `c` of oracle table `t` from `NUMBER(10)` to `VARCHAR2(10)` (unknown type)",
    ])
  })

  it("T-77 nullability changes read NOT NULL and nullable", () => {
    const doc = (nullable: boolean) => pg({ orders: { properties: { id: "bigint", c: { type: "text", nullable } } } })
    expect(describeChange(doc(false), doc(true))).toEqual([
      "[Replaced] column `c` of PostgreSQL table `orders` from NOT NULL to nullable",
    ])
    expect(describeChange(doc(true), doc(false))).toEqual([
      "[Replaced] column `c` of PostgreSQL table `orders` from nullable to NOT NULL",
    ])
  })

  it("T-77 a default change names the column", () => {
    const doc = (value: number) =>
      pg({ orders: { properties: { id: "bigint", c: { type: "integer", default: value } } } })
    expect(describeChange(doc(0), doc(100))).toEqual([
      "[Replaced] default of column `c` of PostgreSQL table `orders` from `0` to `100`",
    ])
  })

  it("T-77 a column order change names the table", () => {
    const doc = (order: string[]) => pg({ orders: table({ propertyOrder: order }) })
    const [text] = describeChange(doc(["id", "c"]), doc(["c", "id"]))
    expect(text).toMatch(/^\[Replaced\] column order of PostgreSQL table `orders` from .+ to .+$/)
  })
})

describe("dbapi descriptions: constraints, indexes, enums, fallback (D-31)", () => {
  const owner = (members: Record<string, unknown>) =>
    pg({
      orders: {
        properties: { id: "bigint", customer_id: "bigint", email: "text" },
        indexes: { by_total: { keys: ["id"] } },
        ...members,
      },
    })

  it("T-77 a foreign key added names the constraint, its fields and the table", () => {
    const withFk = pg({
      orders: {
        properties: {
          id: "bigint",
          customer_id: {
            type: "bigint",
            foreignKeys: { customer_fk: { references: "#/tables/customers/properties/id" } },
          },
          email: "text",
        },
        indexes: { by_total: { keys: ["id"] } },
      },
      customers: { properties: { id: "bigint" } },
    })
    const without = pg({
      orders: owner({}).tables.orders,
      customers: { properties: { id: "bigint" } },
    })
    expect(describeChange(without, withFk)).toEqual([
      "[Added] foreign key `customer_fk` on (customer_id) to PostgreSQL table `orders`",
    ])
  })

  it("T-77 a unique constraint and a primary key added", () => {
    expect(describeChange(owner({}), owner({ constraints: { unique: { orders_email_uq: ["email"] } } }))).toEqual([
      "[Added] unique constraint `orders_email_uq` on (email) to PostgreSQL table `orders`",
    ])
    expect(describeChange(owner({}), owner({ constraints: { primaryKey: { orders_pk: ["id"] } } }))).toEqual([
      "[Added] primary key `orders_pk` on (id) to PostgreSQL table `orders`",
    ])
  })

  it("T-77 a named check added is described as a check", () => {
    const [text] = describeChange(
      owner({ constraints: { checks: { id_pos: { $check: "id > 0", fields: ["id"] } } } }),
      owner({
        constraints: {
          checks: {
            id_pos: { $check: "id > 0", fields: ["id"] },
            email_set: { $check: "email <> ''", fields: ["email"] },
          },
        },
      }),
    )
    expect(text).toMatch(/^\[Added\] check `email_set` .*to PostgreSQL table `orders`$/)
  })

  it("T-77 an index added and an index made unique", () => {
    expect(
      describeChange(
        owner({}),
        pg({
          orders: {
            ...owner({}).tables.orders,
            indexes: { by_total: { keys: ["id"] }, by_email: { keys: ["email"] } },
          },
        }),
      ),
    ).toEqual(["[Added] index `by_email` on (email) to PostgreSQL table `orders`"])
    expect(
      describeChange(
        owner({}),
        pg({ orders: { ...owner({}).tables.orders, indexes: { by_total: { keys: ["id"], unique: true } } } }),
      ),
    ).toEqual(["[Replaced] index `by_total` of PostgreSQL table `orders` from non-unique to unique"])
  })

  it("T-77 an enum label added and the label order of an enum changed", () => {
    expect(
      describeChange(
        pgDoc({ enums: { order_state: ["new", "paid"] } }),
        pgDoc({ enums: { order_state: ["new", "paid", "refunded"] } }),
      ),
    ).toEqual(["[Added] label `refunded` to enum `order_state`"])
    const [text] = describeChange(
      pgDoc({ enums: { order_state: ["new", "paid"] } }),
      pgDoc({ enums: { order_state: ["paid", "new"] } }),
    )
    expect(text).toMatch(/^\[Replaced\] label order of enum `order_state` from .+ to .+$/)
  })

  it("T-77 the fallback names the key, the declaration kind and the values", () => {
    const doc = (body: string) => pgDoc({ functions: { net_amount: { returns: "numeric", $body: body } } })
    const [text] = describeChange(doc("SELECT 1"), doc("SELECT 2"))
    expect(text).toMatch(/^\[Replaced\] `\$body` of function `net_amount` from .*SELECT 1.* to .*SELECT 2.*$/)
  })

  it("T-77 no description carries a bare #/ pointer outside quoted values", () => {
    const before = pg({
      customers: { properties: { id: "bigint" } },
      orders: {
        properties: {
          id: "bigint",
          customer_id: { type: "bigint", foreignKeys: { fk: { references: "#/tables/customers/properties/id" } } },
        },
      },
    })
    const after = structuredClone(before)
    after.tables.orders.properties.customer_id.foreignKeys.fk.onDelete = "CASCADE"
    after.tables.orders.properties.customer_id.foreignKeys.fk.references = "#/tables/customers/properties/other"
    for (const text of describeChange(before, after)) {
      expect(text.replace(/`[^`]*`/g, "")).not.toContain("#/")
    }
  })
})

describe("dbapi descriptions: id conflicts and object-valued facets (D-14, D-20, D-31)", () => {
  it("T-77 an id conflict names the object and both ids", () => {
    expect(describeChange(pg({ t: table({ id: "a" }) }), pg({ t: table({ id: "b" }) }))).toEqual([
      "[Replaced] PostgreSQL table `t` by another object: `id` from `a` to `b`",
    ])
    const column = (id: string) => pg({ t: table({ properties: { id: "bigint", c: { type: "text", id } } }) })
    expect(describeChange(column("x"), column("y"))).toEqual([
      "[Replaced] column `c` of PostgreSQL table `t` by another object: `id` from `x` to `y`",
    ])
  })

  it("T-77 storage, row security and partitioning added or removed quote their value", () => {
    const storage = { persistence: "unlogged", fillfactor: 70 }
    expect(describeChange(pg({ t: table() }), pg({ t: table({ storage }) }))).toEqual([
      '[Added] `storage` `{"persistence":"unlogged","fillfactor":70}` to PostgreSQL table `t`',
    ])
    expect(describeChange(pg({ t: table({ rowSecurity: "forced" }) }), pg({ t: table() }))).toEqual([
      '[Removed] `rowSecurity` `{"mode":"forced"}` from PostgreSQL table `t`',
    ])
    const partitioning = { strategy: "range", keys: ["id"] }
    expect(describeChange(pg({ t: table() }), pg({ t: table({ partitioning }) }))).toEqual([
      '[Added] `partitioning` `{"strategy":"range","keys":["id"]}` to PostgreSQL table `t`',
    ])
  })

  it("T-77 a generation added quotes it with its expression as text", () => {
    const generated = { type: "numeric", generation: { kind: "computed", $compute: "id * 2" } }
    const before = pg({ t: table({ properties: { id: "bigint", c: "numeric" } }) })
    const after = pg({ t: table({ properties: { id: "bigint", c: generated } }) })
    expect(describeChange(before, after)).toEqual([
      '[Added] `generation` `{"kind":"computed","$compute":"id * 2"}` to column `c` of PostgreSQL table `t`',
    ])
  })

  it("T-77 a native clause or a view query added or removed quotes its text", () => {
    const indexed = (ext?: string) =>
      pg({ t: table({ indexes: { i: { keys: ["id"], ...(ext === undefined ? {} : { $ext: ext }) } } }) })
    expect(describeChange(indexed(), indexed("WITH (fillfactor=70)"))).toEqual([
      "[Added] `$ext` `WITH (fillfactor=70)` to index `i` of PostgreSQL table `t`",
    ])
    const view = (query?: string) =>
      pg(
        { t: table() },
        { views: { v: { properties: { a: "int" }, ...(query === undefined ? {} : { $query: query }) } } },
      )
    expect(describeChange(view("select 1"), view())).toEqual(["[Removed] `$query` `select 1` from PostgreSQL view `v`"])
  })
})

// final review F8 (D-19, D-31): the replace of an alternatives slot names both forms, and the values when they differ
describe("dbapi descriptions: alternatives slots (D-19, D-31)", () => {
  it("query to $query with the same text names both forms", () => {
    const view = (slot: Record<string, unknown>) => pgDoc({ views: { v: { ...slot, properties: { a: "int" } } } })
    expect(describeChange(view({ query: "select 1" }), view({ $query: "select 1" }))).toEqual([
      "[Replaced] `query` with `$query` of PostgreSQL view `v`",
    ])
  })

  it("default to $default names both forms and the values", () => {
    const doc = (slot: Record<string, unknown>) =>
      pg({ orders: { properties: { id: "bigint", c: { type: "integer", ...slot } } } })
    expect(describeChange(doc({ default: 1 }), doc({ $default: "now()" }))).toEqual([
      "[Replaced] `default` with `$default` of column `c` of PostgreSQL table `orders` from `1` to `now()`",
    ])
  })

  it("$check to check with another text names both forms and the texts", () => {
    const doc = (slot: Record<string, unknown>) =>
      pg({ orders: { properties: { id: "bigint" }, constraints: { checks: { pos: { ...slot, fields: ["id"] } } } } })
    const [text] = describeChange(doc({ $check: "id > 0" }), doc({ check: { op: ">", args: ["id", 1] } }))
    expect(text).toMatch(/^\[Replaced\] `\$check` with `check` of .+ from `id > 0` to .+$/)
  })
})
