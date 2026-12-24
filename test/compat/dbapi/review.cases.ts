// Compat family `dbapi`, area `review`: the 21 examples of the fork review (T-30 .. T-50), re-authored as asd's own
// documents with the verdicts of design § Re-rated verdicts. Examples 14 and 15 (enum label added / removed, also at
// each usage) are the fan-out cases (T-43, T-44). Every description is checked for the provider label, the table
// and the column or object it names (D-31).

import type { CompatCase } from "../../helpers/compat"
import { breaking, change, nonBreaking, pair, pg, risky } from "./helpers"

const customers = () => ({ properties: { id: "bigint", email: "text" } })
const orders = (properties: Record<string, unknown>, more: Record<string, unknown> = {}) => ({
  orders: { properties: { id: "bigint", total: "numeric(10,2)", ...properties }, ...more },
})

const base = (n: string) => `review example ${n}`

const enumDoc = (labels: string[]) =>
  pg(
    { orders: { properties: { id: "bigint", status: { type: "#/enums/order_status" } } } },
    { enums: { order_status: labels } },
  )

const enumCases: CompatCase[] = [
  pair({
    id: "DB-REV-014",
    title: "T-43 example 14: add an enum value, also at the column using the enum",
    docs: [enumDoc(["new", "paid"]), enumDoc(["new", "paid", "refunded"])],
    expect: [
      change("enums/order_status/enum/2", nonBreaking, "add", ["label `refunded`", "enum `order_status`"]),
      change("tables/orders/properties/status/type/enum/2", nonBreaking, "add", [
        "label `refunded`",
        "column `status`",
        "PostgreSQL table `orders`",
      ]),
    ],
    why: "readers decode a wider value set; every usage of the enum is reported with the declaration's class (D-34, R-06)",
    source: base("14"),
  }),
  pair({
    id: "DB-REV-015",
    title: "T-44 example 15: remove an enum value, also at the column using the enum",
    docs: [enumDoc(["new", "paid", "cancelled"]), enumDoc(["new", "paid"])],
    expect: [
      change("enums/order_status/enum/2", risky, "remove", ["label `cancelled`", "enum `order_status`"]),
      change("tables/orders/properties/status/type/enum/2", risky, "remove", [
        "label `cancelled`",
        "column `status`",
        "PostgreSQL table `orders`",
      ]),
    ],
    why: "rows holding the removed value must be changed or deleted (data loss, D-09, R-06)",
    source: base("15"),
  }),
]

export const cases: CompatCase[] = [
  pair({
    id: "DB-REV-001",
    title: "T-30 example 1: add a nullable column, no order diff",
    docs: [
      pg(orders({}, { propertyOrder: ["id", "total"] })),
      pg(orders({ note: { type: "text", nullable: true } }, { propertyOrder: ["id", "total", "note"] })),
    ],
    expect: [
      change("tables/orders/properties/note", nonBreaking, "add", ["column `note` to PostgreSQL table `orders`"]),
    ],
    why: "appending a column changes no read and is not an order diff (D-04)",
    source: base("01"),
  }),
  pair({
    id: "DB-REV-002",
    title: "T-31 example 2: add a NOT NULL column without a default",
    docs: [pg(orders({})), pg(orders({ tax: "numeric(10,2)" }))],
    expect: [change("tables/orders/properties/tax", nonBreaking, "add", ["column `tax` to PostgreSQL table `orders`"])],
    why: "no read fails; the migration needs a default but discards nothing (D-01)",
    source: base("02"),
  }),
  pair({
    id: "DB-REV-003",
    title: "T-32 example 3: drop a column, no order diff",
    docs: [
      pg(orders({ note: { type: "text", nullable: true } }, { propertyOrder: ["id", "total", "note"] })),
      pg(orders({}, { propertyOrder: ["id", "total"] })),
    ],
    expect: [
      change("tables/orders/properties/note", breaking, "remove", ["column `note` from PostgreSQL table `orders`"]),
    ],
    why: "a read of the column fails (D-02)",
    source: base("03"),
  }),
  pair({
    id: "DB-REV-004",
    title: "T-33 example 4: varchar(50) to varchar(200) is widened",
    docs: [pg(orders({ name: "varchar(50)" })), pg(orders({ name: "varchar(200)" }))],
    expect: [
      change("tables/orders/properties/name/type", nonBreaking, "replace", [
        "column `name`",
        "PostgreSQL table `orders`",
        "widened",
      ]),
    ],
    why: "every old value fits and the shape is the same (D-34)",
    source: base("04"),
  }),
  pair({
    id: "DB-REV-005",
    title: "T-34 example 5: varchar(100) to varchar(50) is narrowed",
    docs: [pg(orders({ name: "varchar(100)" })), pg(orders({ name: "varchar(50)" }))],
    expect: [
      change("tables/orders/properties/name/type", risky, "replace", [
        "column `name`",
        "PostgreSQL table `orders`",
        "narrowed",
      ]),
    ],
    why: "values longer than 50 are truncated or rejected (data loss, D-09)",
    source: base("05"),
  }),
  pair({
    id: "DB-REV-006",
    title: "T-35 example 6: numeric(10,2) to numeric(8,2) is narrowed",
    docs: [pg(orders({})), pg(orders({ total: "numeric(8,2)" }))],
    expect: [
      change("tables/orders/properties/total/type", risky, "replace", [
        "column `total`",
        "PostgreSQL table `orders`",
        "narrowed",
      ]),
    ],
    why: "larger values no longer fit (data loss, D-09)",
    source: base("06"),
  }),
  pair({
    id: "DB-REV-007",
    title: "T-36 example 7: integer to text is another type family",
    docs: [pg(orders({ qty: "integer" })), pg(orders({ qty: "text" }))],
    expect: [
      change("tables/orders/properties/qty/type", breaking, "replace", [
        "column `qty`",
        "PostgreSQL table `orders`",
        "different type family",
      ]),
    ],
    why: "the column decodes in another family (D-17)",
    source: base("07"),
  }),
  pair({
    id: "DB-REV-008",
    title: "T-37 example 8: integer to int4 is the same type",
    docs: [pg(orders({ qty: "integer" })), pg(orders({ qty: "int4" }))],
    expect: [],
    why: "equivalent spellings give no diff (D-03)",
    source: base("08"),
  }),
  pair({
    id: "DB-REV-009",
    title: "T-38 example 9: add a foreign key",
    docs: [
      pg({ customers: customers(), ...orders({ customer_id: "bigint" }) }),
      pg({
        customers: customers(),
        ...orders({
          customer_id: {
            type: "bigint",
            foreignKeys: { customer_fk: { references: "#/tables/customers/properties/id" } },
          },
        }),
      }),
    ],
    expect: [
      change("tables/orders/properties/customer_id/foreignKeys/**", risky, "add", [
        "foreign key `customer_fk`",
        "PostgreSQL table `orders`",
      ]),
    ],
    why: "orphan rows must be removed before the constraint can be applied (data loss, D-09)",
    source: base("09"),
  }),
  pair({
    id: "DB-REV-010",
    title: "T-39 example 10: drop a foreign key",
    docs: [
      pg({
        customers: customers(),
        ...orders({
          customer_id: {
            type: "bigint",
            foreignKeys: { customer_fk: { references: "#/tables/customers/properties/id" } },
          },
        }),
      }),
      pg({ customers: customers(), ...orders({ customer_id: "bigint" }) }),
    ],
    expect: [
      change("tables/orders/properties/customer_id/foreignKeys/**", nonBreaking, "remove", [
        "foreign key `customer_fk`",
        "PostgreSQL table `orders`",
      ]),
    ],
    why: "no read changes and no data is lost (D-35)",
    source: base("10"),
  }),
  pair({
    id: "DB-REV-011",
    title: "T-40 example 11: add a unique index",
    docs: [
      pg(orders({ reference: "text" }, { indexes: { by_total: { keys: ["total"] } } })),
      pg(
        orders(
          { reference: "text" },
          { indexes: { by_total: { keys: ["total"] }, by_reference: { keys: ["reference"], unique: true } } },
        ),
      ),
    ],
    expect: [
      change("tables/orders/indexes/by_reference", risky, "add", ["index `by_reference`", "PostgreSQL table `orders`"]),
    ],
    why: "duplicates must be removed before the unique index can be built (data loss, D-09)",
    source: base("11"),
  }),
  pair({
    id: "DB-REV-012",
    title: "T-41 example 12: rename a column, references and order follow",
    docs: [
      pg({
        customers: {
          properties: { id: "bigint", name: "text" },
          propertyOrder: ["id", "name"],
          indexes: { by_name: { keys: ["name"] } },
          constraints: { unique: { customers_name_uq: ["name"] } },
        },
        orders: {
          properties: {
            id: "bigint",
            customer_name: {
              type: "text",
              foreignKeys: { name_fk: { references: "#/tables/customers/properties/name" } },
            },
          },
        },
      }),
      pg({
        customers: {
          properties: { id: "bigint", full_name: "text" },
          propertyOrder: ["id", "full_name"],
          indexes: { by_name: { keys: ["full_name"] } },
          constraints: { unique: { customers_name_uq: ["full_name"] } },
        },
        orders: {
          properties: {
            id: "bigint",
            customer_name: {
              type: "text",
              foreignKeys: { name_fk: { references: "#/tables/customers/properties/full_name" } },
            },
          },
        },
      }),
    ],
    expect: [
      change("tables/customers/properties", breaking, "rename", [
        "column `name` to `full_name`",
        "PostgreSQL table `customers`",
      ]),
    ],
    why: "reads by the old name fail (D-05); pointers and local names that follow the rename are unchanged (D-07, D-15)",
    source: base("12"),
  }),
  pair({
    id: "DB-REV-013",
    title: "T-42 example 13: rename a table, references follow",
    docs: [
      pg({
        orders: { properties: { id: "bigint", total: "numeric(10,2)" } },
        order_lines: {
          properties: {
            order_id: { type: "bigint", foreignKeys: { order_fk: { references: "#/tables/orders/properties/id" } } },
          },
        },
      }),
      pg({
        purchases: { properties: { id: "bigint", total: "numeric(10,2)" } },
        order_lines: {
          properties: {
            order_id: { type: "bigint", foreignKeys: { order_fk: { references: "#/tables/purchases/properties/id" } } },
          },
        },
      }),
    ],
    expect: [change("tables", breaking, "rename", ["PostgreSQL table `orders` to `purchases`"])],
    why: "reads by the old table name fail (D-05)",
    source: base("13"),
  }),
  pair({
    id: "DB-REV-016",
    title: "T-45 example 16: a view changes its query text",
    docs: [
      pg(
        {},
        { views: { receipts: { security: "invoker", $query: "SELECT id FROM orders", properties: { id: "bigint" } } } },
      ),
      pg(
        {},
        {
          views: {
            receipts: { security: "invoker", $query: "SELECT id, total FROM orders", properties: { id: "bigint" } },
          },
        },
      ),
    ],
    expect: [change("views/receipts/$query/**", risky, "replace", ["$query", "PostgreSQL view `receipts`"])],
    why: "the query text is opaque: the effect cannot be judged (D-17)",
    source: base("16"),
  }),
  pair({
    id: "DB-REV-017",
    title: "T-46 example 17: set NOT NULL",
    docs: [pg(orders({ note: { type: "text", nullable: true } })), pg(orders({ note: "text" }))],
    expect: [
      change("tables/orders/properties/note/nullable", risky, undefined, [
        "column `note`",
        "PostgreSQL table `orders`",
        "NOT NULL",
      ]),
    ],
    why: "existing NULLs must be filled or the rows deleted (data loss, D-09)",
    source: base("17"),
  }),
  pair({
    id: "DB-REV-018",
    title: "T-47 example 18: drop NOT NULL",
    docs: [pg(orders({ note: "text" })), pg(orders({ note: { type: "text", nullable: true } }))],
    expect: [
      change("tables/orders/properties/note/nullable", nonBreaking, undefined, [
        "column `note` of PostgreSQL table `orders` from NOT NULL to nullable",
      ]),
    ],
    why: "NULLs may be read, the shape is the same (D-34)",
    source: base("18"),
  }),
  pair({
    id: "DB-REV-019",
    title: "T-48 example 19: drop a table",
    docs: [pg({ customers: customers(), ...orders({}) }), pg({ customers: customers() })],
    expect: [change("tables/orders", breaking, "remove", ["PostgreSQL table `orders`"])],
    why: "reads of the table fail (D-02)",
    source: base("19"),
  }),
  pair({
    id: "DB-REV-020",
    title: "T-49 example 20: default 0 to 100",
    docs: [
      pg(orders({ discount: { type: "integer", default: 0 } })),
      pg(orders({ discount: { type: "integer", default: 100 } })),
    ],
    expect: [
      change("tables/orders/properties/discount/default", nonBreaking, "replace", [
        "default of column `discount`",
        "PostgreSQL table `orders`",
      ]),
    ],
    why: "a default affects later writes only (D-17)",
    source: base("20"),
  }),
  pair({
    id: "DB-REV-021",
    title: "T-50 example 21: add a CHECK",
    docs: [pg(orders({})), pg(orders({}, { checks: ["total >= 0"] }))],
    expect: [change("tables/orders/checks/**", risky, "add", ["PostgreSQL table `orders`"])],
    why: "violating rows must be changed or deleted before the check can be applied (data loss, D-09)",
    source: base("21"),
  }),
  ...enumCases,
]
