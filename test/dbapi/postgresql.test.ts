import { annotation, breaking, compareDbApi, type Diff, nonBreaking, risky } from "../../src"
import { type ExpectedChange, expectChange } from "../helpers/compat"
import { pgDoc } from "./helpers"

const orderDiffs = (diffs: Diff[]) => diffs.filter((diff) => diff.path.includes("propertyOrder"))

describe("dbapi PostgreSQL: column order (D-04, D-27)", () => {
  const table = (columns: string[], order?: string[]) =>
    pgDoc({
      tables: {
        t: {
          properties: Object.fromEntries(columns.map((name) => [name, "int"])),
          ...(order ? { propertyOrder: order } : {}),
        },
      },
    })

  it("T-69 a column appended at the end gives no order diff, only the non-breaking add", () => {
    const result = compareDbApi(table(["a", "b"], ["a", "b"]), table(["a", "b", "c"], ["a", "b", "c"]))
    expect(orderDiffs(result.diffs)).toEqual([])
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "add", type: "non-breaking" })
  })

  it("T-69 a column inserted in the middle is one risky order diff at /propertyOrder", () => {
    const result = compareDbApi(table(["a", "b"], ["a", "b"]), table(["a", "c", "b"], ["a", "c", "b"]))
    const order = orderDiffs(result.diffs)
    expect(order).toHaveLength(1)
    expect(order[0]).toMatchObject({ action: "replace", type: "risky", path: ["tables", "t", "propertyOrder"] })
    expect(result.diffs).toHaveLength(2)
  })

  it("T-69 two columns swapped is one risky order diff at /propertyOrder", () => {
    const result = compareDbApi(table(["a", "b", "c"], ["a", "b", "c"]), table(["a", "b", "c"], ["a", "c", "b"]))
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "replace", type: "risky", path: ["tables", "t", "propertyOrder"] })
  })

  it("T-69 a removed column gives no order diff, only the breaking remove", () => {
    const result = compareDbApi(table(["a", "b", "c"], ["a", "b", "c"]), table(["a", "c"], ["a", "c"]))
    expect(orderDiffs(result.diffs)).toEqual([])
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "remove", type: "breaking" })
  })

  it("T-69 propertyOrder absent on one side gives no diff, in both directions", () => {
    expect(compareDbApi(table(["a", "b"]), table(["a", "b"], ["a", "b"])).diffs).toEqual([])
    expect(compareDbApi(table(["a", "b"], ["a", "b"]), table(["a", "b"])).diffs).toEqual([])
  })

  it("T-69 a MongoDB collection's propertyOrder swapped is one annotation diff", () => {
    const doc = (order: string[]) => ({
      dbapi: "0.1.0",
      database: { type: "mongodb" },
      collections: { products: { properties: { a: "string", b: "string" }, propertyOrder: order } },
    })
    const result = compareDbApi(doc(["a", "b"]), doc(["b", "a"]))
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ type: "annotation", path: ["collections", "products", "propertyOrder"] })
  })
})

describe("dbapi PostgreSQL: lifecycleOrder on one side (D-27, V3-03)", () => {
  const doc = (order?: string[]) =>
    pgDoc({
      tables: {
        t: {
          properties: { created: "timestamp" },
          lifecycle: {
            Archive: { $at: "created + INTERVAL 30 DAY", action: "move" },
            Expire: { $at: "created + INTERVAL 365 DAY", action: "delete" },
          },
          ...(order ? { lifecycleOrder: order } : {}),
        },
      },
    })

  it("T-69 lifecycleOrder absent on one side gives no diff, in both directions", () => {
    expect(compareDbApi(doc(), doc(["Archive", "Expire"])).diffs).toEqual([])
    expect(compareDbApi(doc(["Archive", "Expire"]), doc()).diffs).toEqual([])
  })
})

// ---------------------------------------------------------------------------------------------------------------
// Phase 5: the PostgreSQL rows of the classification table (D-01, D-09, D-17, D-25, D-34, D-35, D-37)

const baseDoc = (): Record<string, any> =>
  pgDoc({
    enums: { order_state: ["new", "paid"] },
    domains: { money: { type: "numeric(12,2)", checks: ["VALUE >= 0"] } },
    tables: {
      customers: {
        properties: { id: "bigint", email: "text" },
        constraints: { primaryKey: { customers_pk: ["id"] } },
      },
      orders: {
        properties: {
          id: "bigint",
          customer_id: {
            type: "bigint",
            foreignKeys: { customer_fk: { references: "#/tables/customers/properties/id" } },
          },
          note: { type: "text", nullable: true },
          qty: "integer",
          total: "numeric(10,2)",
          label: { type: "varchar(50)", default: "x" },
        },
        constraints: {
          primaryKey: { orders_pk: ["id"] },
          unique: { orders_label_uq: ["label"] },
          checks: { total_pos: { $check: "total >= 0", fields: ["total"] } },
        },
        indexes: { by_customer: { keys: ["customer_id"] } },
      },
    },
    views: {
      receipts: {
        security: "invoker",
        $query: "SELECT id, total FROM orders",
        properties: { id: "bigint", total: "numeric" },
      },
    },
    materializedViews: {
      daily: {
        $query: "SELECT count(*) AS n FROM orders",
        properties: { n: "bigint" },
        refresh: "manual",
        withData: true,
      },
    },
  })

type Rows = ExpectedChange[]
const at = (pattern: string, type: ExpectedChange["type"], action?: ExpectedChange["action"]): ExpectedChange => ({
  at: pattern,
  type,
  ...(action ? { action } : {}),
  count: 1,
})

// `[name, mutate the after document, rows, mutate the before document]`
type Row = [string, (doc: any) => void, Rows, ((doc: any) => void)?]

const check = (rows: Row[]) =>
  it.each(rows)("%s", (_name, mutate, expected, mutateBefore) => {
    const before = baseDoc()
    mutateBefore?.(before)
    const after = baseDoc()
    mutate(after)
    expectChange({ before, after }, expected)
  })

const orders = (doc: any) => doc.tables.orders
const computed = ($compute: string) => ({
  type: "numeric(10,2)",
  generation: { kind: "computed", mode: "stored", $compute },
})
const identity = (start: number) => ({ type: "bigint", generation: { kind: "identity", mode: "always", start } })
const col = (doc: any, name: string) => doc.tables.orders.properties[name]

describe("dbapi PostgreSQL classification: tables and columns (T-63)", () => {
  check([
    [
      "T-63 table added is non-breaking",
      (d) => (d.tables.invoices = { properties: { id: "bigint" } }),
      [at("tables/invoices", nonBreaking, "add")],
    ],
    ["T-63 table removed is breaking", (d) => delete d.tables.customers, [at("tables/customers", breaking, "remove")]],
    [
      "T-63 table renamed is one breaking rename",
      (d) => {
        d.tables.clients = d.tables.customers
        delete d.tables.customers
      },
      [at("tables", breaking, "rename")],
    ],
    [
      "T-63 table namespace added is breaking",
      (d) => (orders(d).namespace = "s"),
      [at("tables/orders/namespace", breaking)],
    ],
    [
      "T-63 column added nullable is non-breaking",
      (d) => (orders(d).properties.extra = { type: "text", nullable: true }),
      [at("tables/orders/properties/extra", nonBreaking, "add")],
    ],
    [
      "T-63 column added NOT NULL without default is non-breaking",
      (d) => (orders(d).properties.extra = "integer"),
      [at("tables/orders/properties/extra", nonBreaking, "add")],
    ],
    [
      "T-63 column added with a default is non-breaking",
      (d) => (orders(d).properties.extra = { type: "integer", default: 0 }),
      [at("tables/orders/properties/extra", nonBreaking, "add")],
    ],
    [
      "T-63 column removed is breaking",
      (d) => delete orders(d).properties.qty,
      [at("tables/orders/properties/qty", breaking, "remove")],
    ],
    [
      "T-63 column renamed is one breaking rename",
      (d) => {
        orders(d).properties.quantity = orders(d).properties.qty
        delete orders(d).properties.qty
      },
      [at("tables/orders/properties", breaking, "rename")],
    ],
    [
      "T-63 column type widened is non-breaking",
      (d) => (col(d, "label").type = "varchar(200)"),
      [at("tables/orders/properties/label/type", nonBreaking)],
    ],
    [
      "T-63 column type narrowed is risky",
      (d) => (orders(d).properties.total = "numeric(8,2)"),
      [at("tables/orders/properties/total/type", risky)],
    ],
    [
      "T-63 column type to another family is breaking",
      (d) => (orders(d).properties.qty = "text"),
      [at("tables/orders/properties/qty/type", breaking)],
    ],
    [
      "T-63 column nullable false to true (drop NOT NULL) is non-breaking",
      (d) => (orders(d).properties.qty = { type: "integer", nullable: true }),
      [at("tables/orders/properties/qty/nullable", nonBreaking)],
    ],
    [
      "T-63 column nullable true to false (set NOT NULL) is risky",
      (d) => (orders(d).properties.note = "text"),
      [at("tables/orders/properties/note/nullable", risky)],
    ],
    [
      "T-63 column default added is non-breaking",
      (d) => (orders(d).properties.total = { type: "numeric(10,2)", default: 0 }),
      [at("tables/orders/properties/total/default", nonBreaking, "add")],
    ],
    [
      "T-63 column default removed is non-breaking",
      (d) => (orders(d).properties.label = "varchar(50)"),
      [at("tables/orders/properties/label/default", nonBreaking, "remove")],
    ],
    [
      "T-63 column default changed is non-breaking",
      (d) => (col(d, "label").default = "y"),
      [at("tables/orders/properties/label/default", nonBreaking, "replace")],
    ],
    [
      "T-63 column default kind changed (default to $default) is non-breaking",
      (d) => {
        delete col(d, "label").default
        col(d, "label").$default = "'x'"
      },
      [at("tables/orders/properties/label/$default", nonBreaking, "replace")],
    ],
    [
      "T-63 column collation changed is risky",
      (d) => (col(d, "label").collation = "POSIX"),
      [at("tables/orders/properties/label/collation", risky)],
      (d) => (col(d, "label").collation = "C"),
    ],
    [
      "T-63 computed generation added is risky",
      (d) =>
        (orders(d).properties.total = {
          type: "numeric(10,2)",
          generation: { kind: "computed", mode: "stored", $compute: "qty * 2" },
        }),
      [at("tables/orders/properties/total/generation", risky)],
    ],
    [
      "T-63 computed generation removed is non-breaking",
      (d) => (orders(d).properties.total = "numeric(10,2)"),
      [at("tables/orders/properties/total/generation", nonBreaking)],
      (d) =>
        (orders(d).properties.total = {
          type: "numeric(10,2)",
          generation: { kind: "computed", mode: "stored", $compute: "qty * 2" },
        }),
    ],
    [
      "T-63 computed generation expression changed is risky",
      (d) => (orders(d).properties.total = computed("qty * 3")),
      [at("tables/orders/properties/total/generation/**", risky)],
      (d) => (orders(d).properties.total = computed("qty * 2")),
    ],
    [
      "T-63 identity generation added is non-breaking",
      (d) => (orders(d).properties.id = { type: "bigint", generation: { kind: "identity", mode: "always" } }),
      [at("tables/orders/properties/id/generation", nonBreaking)],
    ],
    [
      "T-63 identity generation removed is non-breaking",
      (d) => (orders(d).properties.id = "bigint"),
      [at("tables/orders/properties/id/generation", nonBreaking)],
      (d) => (orders(d).properties.id = { type: "bigint", generation: { kind: "identity", mode: "always" } }),
    ],
    [
      "T-63 identity generation options changed is non-breaking",
      (d) => (orders(d).properties.id = identity(100)),
      [at("tables/orders/properties/id/generation/**", nonBreaking)],
      (d) => (orders(d).properties.id = identity(1)),
    ],
  ])
})

describe("dbapi PostgreSQL classification: constraints (T-63)", () => {
  check([
    [
      "T-63 primary key added is risky",
      (d) => (d.tables.customers.constraints = { primaryKey: { customers_pk: ["id"] } }),
      [at("tables/customers/constraints/**", risky)],
      (d) => delete d.tables.customers.constraints,
    ],
    [
      "T-63 primary key removed is non-breaking",
      (d) => delete d.tables.customers.constraints,
      [at("tables/customers/constraints/**", nonBreaking)],
    ],
    [
      "T-63 primary key members changed is risky",
      (d) => d.tables.customers.constraints.primaryKey.customers_pk.push("email"),
      [at("tables/customers/constraints/primaryKey/customers_pk/**", risky)],
    ],
    [
      "T-63 primary key name only changed is non-breaking",
      (d) => {
        d.tables.customers.constraints.primaryKey = { customers_key: ["id"] }
      },
      [at("tables/customers/constraints/primaryKey", nonBreaking, "rename")],
    ],
    [
      "T-63 unique constraint added is risky",
      (d) => (orders(d).constraints.unique.orders_note_uq = ["note"]),
      [at("tables/orders/constraints/unique/orders_note_uq", risky, "add")],
    ],
    [
      "T-63 unique constraint fields changed is risky",
      (d) => orders(d).constraints.unique.orders_label_uq.push("note"),
      [at("tables/orders/constraints/unique/orders_label_uq/**", risky)],
    ],
    [
      "T-63 unique constraint removed is non-breaking",
      (d) => delete orders(d).constraints.unique,
      [at("tables/orders/constraints/unique/**", nonBreaking)],
    ],
    [
      "T-63 unique constraint renamed is non-breaking",
      (d) => (orders(d).constraints.unique = { orders_label_key: ["label"] }),
      [at("tables/orders/constraints/unique", nonBreaking, "rename")],
    ],
    [
      "T-63 unique column flag added is risky",
      (d) => (col(d, "note").unique = true),
      [at("tables/orders/properties/note/unique", risky)],
    ],
    [
      "T-63 unique column flag removed is non-breaking",
      (d) => delete col(d, "note").unique,
      [at("tables/orders/properties/note/unique", nonBreaking)],
      (d) => (col(d, "note").unique = true),
    ],
    [
      "T-63 unique nullsNotDistinct false to true is risky",
      (d) => (d.tables.orders.constraints.unique.orders_label_uq = { fields: ["label"], nullsNotDistinct: true }),
      [at("tables/orders/constraints/unique/orders_label_uq/nullsNotDistinct", risky)],
    ],
    [
      "T-63 unique nullsNotDistinct true to false is non-breaking",
      (d) => (d.tables.orders.constraints.unique.orders_label_uq = ["label"]),
      [at("tables/orders/constraints/unique/orders_label_uq/nullsNotDistinct", nonBreaking)],
      (d) => (d.tables.orders.constraints.unique.orders_label_uq = { fields: ["label"], nullsNotDistinct: true }),
    ],
    [
      "T-63 named check added is risky",
      (d) => (orders(d).constraints.checks.qty_pos = { $check: "qty > 0", fields: ["qty"] }),
      [at("tables/orders/constraints/checks/qty_pos", risky, "add")],
    ],
    [
      "T-63 named check expression changed is risky",
      (d) => (orders(d).constraints.checks.total_pos.$check = "total > 0"),
      [at("tables/orders/constraints/checks/total_pos/**", risky)],
    ],
    [
      "T-63 named check removed is non-breaking",
      (d) => delete orders(d).constraints.checks,
      [at("tables/orders/constraints/checks/**", nonBreaking)],
    ],
    [
      "T-63 unnamed check added is risky",
      (d) => (orders(d).checks = ["qty > 0"]),
      [at("tables/orders/checks/**", risky)],
    ],
    [
      "T-63 unnamed check removed is non-breaking",
      (d) => delete orders(d).checks,
      [at("tables/orders/checks/**", nonBreaking)],
      (d) => (orders(d).checks = ["qty > 0"]),
    ],
    [
      "T-63 foreign key added is risky",
      (d) => (col(d, "customer_id").foreignKeys.other_fk = { references: "#/tables/customers/properties/email" }),
      [at("tables/orders/properties/customer_id/foreignKeys/other_fk", risky, "add")],
    ],
    [
      "T-63 foreign key removed is non-breaking",
      (d) => delete col(d, "customer_id").foreignKeys,
      [at("tables/orders/properties/customer_id/foreignKeys/**", nonBreaking, "remove")],
    ],
    [
      "T-63 foreign key target changed is risky",
      (d) => (col(d, "customer_id").foreignKeys.customer_fk.references = "#/tables/customers/properties/email"),
      [at("tables/orders/properties/customer_id/foreignKeys/customer_fk/**", risky)],
    ],
    [
      "T-63 foreign key onDelete CASCADE added is risky",
      (d) => (col(d, "customer_id").foreignKeys.customer_fk.onDelete = "CASCADE"),
      [at("tables/orders/properties/customer_id/foreignKeys/customer_fk/onDelete", risky)],
    ],
    [
      "T-63 foreign key onUpdate SET NULL added is risky",
      (d) => (col(d, "customer_id").foreignKeys.customer_fk.onUpdate = "SET NULL"),
      [at("tables/orders/properties/customer_id/foreignKeys/customer_fk/onUpdate", risky)],
    ],
    [
      "T-63 foreign key onDelete SET DEFAULT added is risky",
      (d) => (col(d, "customer_id").foreignKeys.customer_fk.onDelete = "SET DEFAULT"),
      [at("tables/orders/properties/customer_id/foreignKeys/customer_fk/onDelete", risky)],
    ],
    [
      "T-63 foreign key onDelete CASCADE to NO ACTION is non-breaking",
      (d) => (col(d, "customer_id").foreignKeys.customer_fk.onDelete = "NO ACTION"),
      [at("tables/orders/properties/customer_id/foreignKeys/customer_fk/onDelete", nonBreaking)],
      (d) => (col(d, "customer_id").foreignKeys.customer_fk.onDelete = "CASCADE"),
    ],
    [
      "T-63 foreign key onDelete RESTRICT added is non-breaking",
      (d) => (col(d, "customer_id").foreignKeys.customer_fk.onDelete = "RESTRICT"),
      [at("tables/orders/properties/customer_id/foreignKeys/customer_fk/onDelete", nonBreaking)],
    ],
    [
      "T-63 foreign key match added is non-breaking",
      (d) => (col(d, "customer_id").foreignKeys.customer_fk.match = "full"),
      [at("tables/orders/properties/customer_id/foreignKeys/customer_fk/match", nonBreaking)],
    ],
    [
      "T-63 foreign key deferrable added is non-breaking",
      (d) => (col(d, "customer_id").foreignKeys.customer_fk.deferrable = true),
      [at("tables/orders/properties/customer_id/foreignKeys/customer_fk/deferrable", nonBreaking)],
    ],
    [
      "T-63 foreign key initially added is non-breaking",
      (d) => (col(d, "customer_id").foreignKeys.customer_fk.initially = "deferred"),
      [at("tables/orders/properties/customer_id/foreignKeys/customer_fk/initially", nonBreaking)],
    ],
  ])
})

describe("dbapi PostgreSQL classification: indexes, storage, security (T-63)", () => {
  check([
    [
      "T-63 index added is non-breaking",
      (d) => (orders(d).indexes.by_total = { keys: ["total"] }),
      [at("tables/orders/indexes/by_total", nonBreaking, "add")],
    ],
    [
      "T-63 index removed is non-breaking",
      () => {},
      [at("tables/orders/indexes/by_total", nonBreaking, "remove")],
      (d) => (orders(d).indexes.by_total = { keys: ["total"] }),
    ],
    [
      "T-63 index renamed is non-breaking",
      (d) => (orders(d).indexes = { by_cust: { keys: ["customer_id"] } }),
      [at("tables/orders/indexes", nonBreaking, "rename")],
    ],
    [
      "T-63 index keys changed is non-breaking",
      (d) => (orders(d).indexes.by_customer.keys = ["customer_id", "total"]),
      [at("tables/orders/indexes/by_customer/**", nonBreaking)],
    ],
    [
      "T-63 index method added is non-breaking",
      (d) => (orders(d).indexes.by_customer.method = "hash"),
      [at("tables/orders/indexes/by_customer/method", nonBreaking)],
    ],
    [
      "T-63 index include added is non-breaking",
      (d) => (orders(d).indexes.by_customer.include = ["total"]),
      [at("tables/orders/indexes/by_customer/include", nonBreaking)],
    ],
    [
      "T-63 index $where added is non-breaking",
      (d) => (orders(d).indexes.by_customer.$where = "total > 0"),
      [at("tables/orders/indexes/by_customer/$where", nonBreaking)],
    ],
    [
      "T-63 index unique false to true is risky",
      (d) => (orders(d).indexes.by_customer.unique = true),
      [at("tables/orders/indexes/by_customer/unique", risky)],
    ],
    [
      "T-63 index unique true to false is non-breaking",
      (d) => delete orders(d).indexes.by_customer.unique,
      [at("tables/orders/indexes/by_customer/unique", nonBreaking)],
      (d) => (orders(d).indexes.by_customer.unique = true),
    ],
    [
      "T-63 unique index added is risky",
      (d) => (orders(d).indexes.by_label = { keys: ["label"], unique: true }),
      [at("tables/orders/indexes/by_label", risky, "add")],
    ],
    [
      "T-63 index keys to $keys is non-breaking",
      (d) => {
        delete orders(d).indexes.by_customer.keys
        orders(d).indexes.by_customer.$keys = ["customer_id"]
      },
      [at("tables/orders/indexes/by_customer/$keys", nonBreaking, "replace")],
    ],
    [
      "T-63 persistence to unlogged is risky",
      (d) => (orders(d).storage = { persistence: "unlogged" }),
      [at("tables/orders/storage/persistence", risky)],
      (d) => (orders(d).storage = { persistence: "permanent" }),
    ],
    [
      "T-63 persistence to logged is non-breaking",
      (d) => (orders(d).storage = { persistence: "permanent" }),
      [at("tables/orders/storage/persistence", nonBreaking)],
      (d) => (orders(d).storage = { persistence: "unlogged" }),
    ],
    [
      "T-63 partitioning changed is risky",
      (d) => (orders(d).partitioning = { method: "range", terms: ["total"] }),
      [at("tables/orders/partitioning/**", risky)],
      (d) => (orders(d).partitioning = { method: "range", terms: ["id"] }),
    ],
    [
      "T-63 partitionOf changed is risky",
      (d) =>
        (d.tables.part = {
          properties: { id: "bigint" },
          partitionOf: { table: "#/tables/orders", bounds: { values: [2] } },
        }),
      [at("tables/part/partitionOf/**", risky)],
      (d) =>
        (d.tables.part = {
          properties: { id: "bigint" },
          partitionOf: { table: "#/tables/orders", bounds: { values: [1] } },
        }),
    ],
    [
      "T-63 rowSecurity enabled is risky",
      (d) => (orders(d).rowSecurity = "enabled"),
      [at("tables/orders/rowSecurity", risky)],
    ],
    [
      "T-63 rowSecurity disabled is non-breaking",
      (d) => delete orders(d).rowSecurity,
      [at("tables/orders/rowSecurity", nonBreaking)],
      (d) => (orders(d).rowSecurity = "enabled"),
    ],
    [
      "T-63 policy added is risky",
      (d) => (orders(d).policies = { p: { command: "select", mode: "permissive", $using: "true" } }),
      [at("tables/orders/policies/**", risky)],
    ],
    [
      "T-63 policy removed is risky",
      (d) => delete orders(d).policies,
      [at("tables/orders/policies/**", risky)],
      (d) => (orders(d).policies = { p: { command: "select", mode: "permissive", $using: "true" } }),
    ],
    [
      "T-63 policy changed is risky",
      (d) => (orders(d).policies = { p: { command: "select", mode: "permissive", $using: "false" } }),
      [at("tables/orders/policies/p/**", risky)],
      (d) => (orders(d).policies = { p: { command: "select", mode: "permissive", $using: "true" } }),
    ],
  ])
})

describe("dbapi PostgreSQL classification: enums, domains, views (T-63)", () => {
  check([
    [
      "T-63 enum label added is non-breaking",
      (d) => d.enums.order_state.push("shipped"),
      [at("enums/order_state/**", nonBreaking, "add")],
    ],
    [
      "T-63 enum label removed is risky",
      (d) => d.enums.order_state.pop(),
      [at("enums/order_state/**", risky, "remove")],
    ],
    [
      "T-63 enum added is non-breaking, removed is breaking",
      (d) => (d.enums.kind = ["a"]),
      [at("enums/kind", nonBreaking, "add")],
    ],
    ["T-63 enum removed is breaking", (d) => delete d.enums.order_state, [at("enums/order_state", breaking, "remove")]],
    [
      "T-63 domain base type narrowed is risky",
      (d) => (d.domains.money.type = "numeric(10,2)"),
      [at("domains/money/type", risky)],
    ],
    [
      "T-63 domain base type widened is non-breaking",
      (d) => (d.domains.money.type = "numeric(14,2)"),
      [at("domains/money/type", nonBreaking)],
    ],
    [
      "T-63 domain nullable true to false is risky",
      (d) => (d.domains.money.nullable = false),
      [at("domains/money/nullable", risky)],
      (d) => (d.domains.money.nullable = true),
    ],
    [
      "T-63 domain default added is non-breaking",
      (d) => (d.domains.money.default = 0),
      [at("domains/money/default", nonBreaking)],
    ],
    [
      "T-63 domain check added is risky",
      (d) => d.domains.money.checks.push("VALUE < 1000"),
      [at("domains/money/checks/**", risky)],
    ],
    [
      "T-63 view $query changed is risky",
      (d) => (d.views.receipts.$query = "SELECT id FROM orders"),
      [at("views/receipts/$query/**", risky)],
    ],
    [
      "T-63 view output column added is non-breaking",
      (d) => (d.views.receipts.properties.qty = "integer"),
      [at("views/receipts/properties/qty", nonBreaking, "add")],
    ],
    [
      "T-63 view output column removed is breaking",
      (d) => delete d.views.receipts.properties.total,
      [at("views/receipts/properties/total", breaking, "remove")],
    ],
    [
      "T-63 view output column type changed is per relation",
      (d) => (d.views.receipts.properties.id = "text"),
      [at("views/receipts/properties/id/type", breaking)],
    ],
    [
      "T-63 view security changed is risky",
      (d) => (d.views.receipts.security = "definer"),
      [at("views/receipts/security", risky)],
    ],
    [
      "T-63 materialized view $query changed is risky",
      (d) => (d.materializedViews.daily.$query = "SELECT 1 AS n"),
      [at("materializedViews/daily/$query/**", risky)],
    ],
    [
      "T-63 materialized view withData changed is risky",
      (d) => (d.materializedViews.daily.withData = false),
      [at("materializedViews/daily/withData", risky)],
    ],
    [
      "T-63 materialized view refresh changed is risky",
      (d) => (d.materializedViews.daily.refresh = "periodic"),
      [at("materializedViews/daily/**", risky)],
    ],
    [
      "T-63 materialized view output column removed is breaking, another added is non-breaking",
      (d) => (d.materializedViews.daily.properties = { m: "text" }),
      [
        at("materializedViews/daily/properties/n", breaking, "remove"),
        at("materializedViews/daily/properties/m", nonBreaking, "add"),
      ],
    ],
  ])
})

describe("dbapi PostgreSQL data-loss rows (T-64, D-09, D-37)", () => {
  check([
    [
      "T-64 persistence to unlogged is risky (data lost on crash)",
      (d) => (orders(d).storage = { persistence: "unlogged" }),
      [at("tables/orders/storage/persistence", risky)],
      (d) => (orders(d).storage = { persistence: "permanent" }),
    ],
    [
      "T-64 computed generation added is risky (stored values replaced)",
      (d) =>
        (orders(d).properties.total = {
          type: "numeric(10,2)",
          generation: { kind: "computed", mode: "stored", $compute: "qty * 2" },
        }),
      [at("tables/orders/properties/total/generation", risky)],
    ],
    [
      "T-64 foreign key onDelete CASCADE added is risky (parent deletes remove child rows)",
      (d) => (col(d, "customer_id").foreignKeys.customer_fk.onDelete = "CASCADE"),
      [at("tables/orders/properties/customer_id/foreignKeys/customer_fk/onDelete", risky)],
    ],
    [
      "T-64 unique index toggled on is risky (duplicates must be removed)",
      (d) => (orders(d).indexes.by_customer.unique = true),
      [at("tables/orders/indexes/by_customer/unique", risky)],
    ],
    [
      "T-64 unique index toggled off is non-breaking",
      (d) => delete orders(d).indexes.by_customer.unique,
      [at("tables/orders/indexes/by_customer/unique", nonBreaking)],
      (d) => (orders(d).indexes.by_customer.unique = true),
    ],
    [
      "T-64 collation changed is risky (sort and equality of reads change)",
      (d) => (col(d, "label").collation = "POSIX"),
      [at("tables/orders/properties/label/collation", risky)],
      (d) => (col(d, "label").collation = "C"),
    ],
    [
      "T-64 rowSecurity enabled is risky",
      (d) => (orders(d).rowSecurity = "enabled"),
      [at("tables/orders/rowSecurity", risky)],
    ],
    [
      "T-64 NOT NULL set is risky (existing NULLs must be filled)",
      (d) => (orders(d).properties.note = "text"),
      [at("tables/orders/properties/note/nullable", risky)],
    ],
    [
      "T-64 type narrowed is risky (values truncated)",
      (d) => (orders(d).properties.total = "numeric(8,2)"),
      [at("tables/orders/properties/total/type", risky)],
    ],
    [
      "T-64 enum label removed is risky (rows holding it must change)",
      (d) => d.enums.order_state.pop(),
      [at("enums/order_state/**", risky, "remove")],
    ],
  ])

  it("T-64 data loss never lowers a breaking removal: a column removal stays breaking", () => {
    const before = baseDoc()
    const after = baseDoc()
    delete after.tables.orders.properties.qty
    expectChange({ before, after }, [at("tables/orders/properties/qty", breaking, "remove")])
  })
})

describe("dbapi PostgreSQL foreign key moved between properties (T-70, D-29)", () => {
  const doc = (owner: "tenant_id" | "customer_id") => {
    const order = owner === "tenant_id" ? ["tenant_id", "customer_id"] : ["customer_id", "tenant_id"]
    const references = order.map((name) => ({ [name]: `#/tables/customers/properties/${name}` }))
    return pgDoc({
      tables: {
        customers: { properties: { tenant_id: "bigint", customer_id: "bigint" } },
        orders: {
          properties: {
            tenant_id:
              owner === "tenant_id" ? { type: "bigint", foreignKeys: { customer_fk: { references } } } : "bigint",
            customer_id:
              owner === "customer_id" ? { type: "bigint", foreignKeys: { customer_fk: { references } } } : "bigint",
          },
        },
      },
    })
  }

  it("T-70 the sources reordered give a remove and an add, both non-breaking, the add described as moved from column `tenant_id`", () => {
    const result = compareDbApi(doc("tenant_id"), doc("customer_id"))
    expect(result.errors).toBeUndefined()
    const fkDiffs = result.diffs.filter((diff) => diff.path.includes("foreignKeys"))
    expect(fkDiffs.map((diff) => diff.action).sort()).toEqual(["add", "remove"])
    expect(fkDiffs.every((diff) => diff.type === "non-breaking")).toBe(true)
    expect(fkDiffs.find((diff) => diff.action === "add")?.description).toContain("moved from column `tenant_id`")
    expect(result.diffs.filter((diff) => diff.type !== "non-breaking")).toEqual([])
  })

  it("T-70 a foreign key moved to a column with other source or target pairs is not a move: the add is risky", () => {
    const before = doc("tenant_id")
    const after = doc("customer_id")
    after.tables.orders.properties.customer_id.foreignKeys.customer_fk.references[1] = {
      tenant_id: "#/tables/customers/properties/customer_id",
    }
    const result = compareDbApi(before, after)
    const added = result.diffs.find((diff) => diff.action === "add" && diff.path.includes("foreignKeys"))
    expect(added?.type).toBe("risky")
  })
})

describe("dbapi PostgreSQL primary key flag vs constraint (T-93, D-30)", () => {
  it("T-93 a column primaryKey flag replaced by constraints.primaryKey gives two diffs: flag removed non-breaking, constraint added risky", () => {
    const before = pgDoc({ tables: { t: { properties: { id: { type: "bigint", primaryKey: true } } } } })
    const after = pgDoc({ tables: { t: { properties: { id: "bigint" }, constraints: { primaryKey: ["id"] } } } })
    const result = compareDbApi(before, after)
    expect(result.diffs).toHaveLength(2)
    const removed = result.diffs.find((diff) => diff.path.includes("properties") && diff.action === "remove")
    const added = result.diffs.find((diff) => diff.path.includes("constraints") && diff.action === "add")
    expect(removed).toMatchObject({ type: "non-breaking", path: ["tables", "t", "properties", "id", "primaryKey"] })
    expect(added).toMatchObject({ type: "risky" })
  })
})

describe("dbapi PostgreSQL: id and annotation rows (classification table, shared rows)", () => {
  it("T-63 id added on the same table is an annotation", () => {
    const result = compareDbApi(
      baseDoc(),
      (() => {
        const d = baseDoc()
        d.tables.orders.id = "sales-orders"
        return d
      })(),
    )
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ type: annotation, action: "add", path: ["tables", "orders", "id"] })
  })

  it("T-63 id removed from the same table is an annotation, not a breaking removal", () => {
    const before = baseDoc()
    before.tables.orders.id = "sales-orders"
    const result = compareDbApi(before, baseDoc())
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ type: annotation, action: "remove", path: ["tables", "orders", "id"] })
  })

  it("T-63 owner and dependsOn changes are non-breaking", () => {
    const before = baseDoc()
    const after = baseDoc()
    after.views.receipts.dependsOn = ["#/tables/orders"]
    after.tables.orders.owner = "#/roles/sales_owner"
    const result = compareDbApi(before, after)
    expect(result.diffs).toHaveLength(2)
    expect(result.diffs.every((diff) => diff.type === "non-breaking")).toBe(true)
  })

  it("T-63 table, column and constraint descriptions and comments are annotations", () => {
    const before = baseDoc()
    const after = baseDoc()
    after.tables.orders.comment = "orders"
    after.tables.orders.properties.qty = { type: "integer", description: "items" }
    after.tables.orders.constraints.checks.total_pos.comment = "no negatives"
    const result = compareDbApi(before, after)
    expect(result.diffs).toHaveLength(3)
    expect(result.diffs.every((diff) => diff.type === "annotation")).toBe(true)
  })
})

describe("dbapi native clauses $ext (D-20, classification table)", () => {
  const extDoc = (ext: { index?: unknown; column?: unknown; table?: unknown }, type = "postgresql") => ({
    dbapi: "0.1.0",
    database: { type },
    tables: {
      t: {
        properties: { a: { type: "int", ...(ext.column === undefined ? {} : { $ext: ext.column }) } },
        indexes: { i: { keys: ["a"], ...(ext.index === undefined ? {} : { $ext: ext.index }) } },
        ...(ext.table === undefined ? {} : { $ext: ext.table }),
      },
    },
  })
  const single = (before: object, after: object) => {
    const result = compareDbApi(before, after)
    expect(result.diffs).toHaveLength(1)
    return result.diffs[0]
  }

  it("T-63 $ext of a PostgreSQL index changed is non-breaking", () => {
    const diff = single(extDoc({ index: "WITH (fillfactor=70)" }), extDoc({ index: "WITH (fillfactor=80)" }))
    expect(diff).toMatchObject({ type: nonBreaking, path: ["tables", "t", "indexes", "i", "$ext", "expression"] })
  })

  it("T-63 $ext of a PostgreSQL index added or removed is non-breaking", () => {
    expect(single(extDoc({}), extDoc({ index: "TABLESPACE fast" }))).toMatchObject({ type: nonBreaking, action: "add" })
    expect(single(extDoc({ index: "TABLESPACE fast" }), extDoc({}))).toMatchObject({
      type: nonBreaking,
      action: "remove",
    })
  })

  it("T-63 $ext of a column changed or added is risky", () => {
    expect(single(extDoc({ column: "COMPRESSION lz4" }), extDoc({ column: "COMPRESSION pglz" }))).toMatchObject({
      type: risky,
      path: ["tables", "t", "properties", "a", "$ext", "expression"],
    })
    expect(single(extDoc({}), extDoc({ column: "COMPRESSION lz4" }))).toMatchObject({ type: risky, action: "add" })
  })

  it("T-63 $ext of a table changed, added or removed is risky", () => {
    expect(single(extDoc({ table: "WITH (fillfactor=70)" }), extDoc({ table: "WITH (fillfactor=80)" }))).toMatchObject({
      type: risky,
      path: ["tables", "t", "$ext", "expression"],
    })
    expect(single(extDoc({}), extDoc({ table: "WITH (fillfactor=80)" }))).toMatchObject({ type: risky, action: "add" })
    expect(single(extDoc({ table: "WITH (fillfactor=80)" }), extDoc({}))).toMatchObject({
      type: risky,
      action: "remove",
    })
  })

  // MongoDB index options are rated by their own rows (Phase 6): a TTL shortened is risky (test/dbapi/mongodb.test.ts)
  it("T-63 $ext of a MongoDB index is not rated by the PostgreSQL index rule", () => {
    const before = extDoc({ index: { expireAfterSeconds: 3600 } }, "mongodb")
    const after = extDoc({ index: { expireAfterSeconds: 60 } }, "mongodb")
    const result = compareDbApi(before, after)
    expect(result.diffs.length).toBeGreaterThan(0)
    expect(result.diffs.every((diff) => diff.type === risky)).toBe(true)
  })
})
