// Adopted cases, DBAPI DDL: 58 asd-authored cases covering the 58 DDL compatibility tests of the Netcracker fork
// (`compatibility-suites/ddlapi`: column-type 36, column 6, constraints 10, table 6); see test/helpers/adopted.ts. The
// fork compares two `CREATE` scripts; each case here is a pair of DBAPI 0.1 PostgreSQL documents with the same change
// and the verdict of the reader classification table (D-17): widened N, narrowed R, another family B, a constraint
// added R, removed N, a comment annotation, a rename B. Where asd's verdict differs from the fork's the case says why.

import type { AdoptedCase, Row } from "../../helpers/adopted"

const FORK = "cmx:fork:compatibility-suites/ddlapi"
const covers = (file: string, describe: string, name: string) => [`${FORK}/${file}.test.ts::${describe} > ${name}`]
const TYPE = (name: string) => covers("column-type", "DDLApi Column Type: ", name)
const COLUMN = (name: string) => covers("column", "DDLApi Column: ", name)
const CONSTRAINT = (name: string) => covers("constraints", "DDLApi Constraints: ", name)
const TABLE = (name: string) => covers("table", "DDLApi Table: ", name)

const pg = (tables: Record<string, unknown>, more: Record<string, unknown> = {}) => ({
  dbapi: "0.1.0",
  database: { type: "postgresql" },
  ...more,
  tables,
})
const t = (properties: Record<string, unknown>, more: Record<string, unknown> = {}) => ({ t: { properties, ...more } })

let counter = 0
const id = () => `AD-DBAPIDDL-${String(++counter).padStart(3, "0")}`

// bigint / integer to numeric stays breaking, a deliberate difference from the fork: the PostgreSQL type model (design
// § Type model) keeps the integer family and the exact numeric family apart, so the relation is `cross`, and readers
// decode the column as another type (drivers return a decimal instead of an integer, D-17); D-09 only ever raises a
// class, so no data-loss reasoning lowers it
const FAMILY =
  "the fork rates it widened; the PostgreSQL type model keeps the integer and the decimal families apart (D-17)"

// one column type change: `[fork test name, before, after, class letter, note?]`
type TypeRow = [string, string, string, "N" | "R" | "B" | "-", string?]
const TYPES: TypeRow[] = [
  ["widen-smallint-to-integer", "smallint", "integer", "N"],
  ["widen-integer-to-bigint", "integer", "bigint", "N"],
  ["widen-bigint-to-numeric", "bigint", "numeric", "B", FAMILY],
  ["widen-integer-to-numeric", "integer", "numeric", "B", FAMILY],
  ["widen-real-to-double", "real", "double precision", "N"],
  ["boolean-to-integer", "boolean", "integer", "B"],
  ["bytea-to-text", "bytea", "text", "B"],
  ["date-to-timestamp", "date", "timestamp", "B"],
  ["decrease-decimal-precision", "numeric(10,2)", "numeric(8,2)", "R"],
  ["decrease-decimal-scale", "numeric(10,4)", "numeric(10,2)", "R"],
  ["decrease-varchar-size", "varchar(100)", "varchar(50)", "R"],
  ["increase-decimal-precision", "numeric(8,2)", "numeric(10,2)", "N"],
  ["increase-decimal-scale", "numeric(10,2)", "numeric(12,4)", "N"],
  ["increase-varchar-size", "varchar(50)", "varchar(100)", "N"],
  ["integer-to-boolean", "integer", "boolean", "B"],
  ["integer-to-text", "integer", "text", "B"],
  ["integer-to-varchar", "integer", "varchar(20)", "B"],
  ["json-to-jsonb", "json", "jsonb", "R"],
  ["json-to-text", "json", "text", "B"],
  ["jsonb-to-json", "jsonb", "json", "R"],
  ["narrow-bigint-to-smallint", "bigint", "smallint", "R"],
  ["narrow-double-to-real", "double precision", "real", "R"],
  ["numeric-to-integer", "numeric", "integer", "B"],
  ["numeric-to-real", "numeric", "real", "B"],
  ["real-to-numeric", "real", "numeric", "B"],
  ["text-to-bytea", "text", "bytea", "B"],
  ["text-to-json", "text", "json", "B"],
  ["text-to-uuid", "text", "uuid", "B"],
  ["text-to-varchar-limited", "text", "varchar(20)", "R"],
  ["text-to-varchar-unlimited", "text", "varchar", "-", "text and unlimited varchar are the same type"],
  ["timestamp-to-date", "timestamp", "date", "B"],
  ["uuid-to-text", "uuid", "text", "B"],
  ["varchar-to-integer", "varchar(20)", "integer", "B"],
  ["varchar-to-text", "varchar(255)", "text", "N"],
]

const typeCases = (): AdoptedCase[] =>
  TYPES.map(([name, before, after, letter, note]) => ({
    id: id(),
    title: `type of column \`c\` of PostgreSQL table \`t\` from \`${before}\` to \`${after}\``,
    covers: TYPE(name),
    ...(note ? { notes: [note] } : {}),
    docs: [pg(t({ id: "bigint", c: before })), pg(t({ id: "bigint", c: after }))],
    expect: letter === "-" ? [] : ([["tables/t/properties/c/type", "replace", letter, 1]] as Row[]),
  }))

const enumDocs = (column: string): [unknown, unknown] => [
  pg(t({ id: "bigint", c: column === "enum" ? "#/enums/order_state" : "text" }), {
    enums: { order_state: ["new", "paid"] },
  }),
  pg(t({ id: "bigint", c: column === "enum" ? "text" : "#/enums/order_state" }), {
    enums: { order_state: ["new", "paid"] },
  }),
]

const fk = (references: string) => ({
  type: "bigint",
  foreignKeys: { orders_fk: { references } },
})
const orders = (properties: Record<string, unknown>) =>
  pg({
    customers: { properties: { id: "bigint", email: "text" } },
    accounts: { properties: { id: "bigint" } },
    orders: { properties: { id: "bigint", ...properties } },
  })
const pk = (...fields: string[]) => ({ constraints: { primaryKey: { t_pk: fields } } })

const typeRows = typeCases()

export const cases: AdoptedCase[] = [
  ...typeRows.slice(0, 8),
  // enum-to-text widens, text-to-enum narrows (the enum is read as its label set)
  {
    id: id(),
    title: "type of column `c` of PostgreSQL table `t` from `#/enums/order_state` to `text`",
    covers: TYPE("enum-to-text"),
    docs: enumDocs("enum"),
    expect: [["tables/t/properties/c/type", "replace", "N", 1]],
  },
  {
    id: id(),
    title: "type of column `c` of PostgreSQL table `t` from `text` to `#/enums/order_state`",
    covers: TYPE("text-to-enum"),
    docs: enumDocs("text"),
    expect: [["tables/t/properties/c/type", "replace", "R", 1]],
  },
  ...typeRows.slice(8),

  // column
  {
    id: id(),
    title: "column `extra` to PostgreSQL table `t`",
    covers: COLUMN("add-column"),
    docs: [pg(t({ id: "bigint" })), pg(t({ id: "bigint", extra: "text" }))],
    expect: [["tables/t/properties/extra", "add", "N", 1]],
  },
  {
    id: id(),
    title: "comment of column `c` of PostgreSQL table `t`",
    covers: COLUMN("add-column-comment"),
    docs: [pg(t({ id: "bigint", c: "text" })), pg(t({ id: "bigint", c: { type: "text", comment: "label" } }))],
    expect: [["tables/t/properties/c/comment", "add", "A", 1]],
  },
  {
    id: id(),
    title: "column `extra` from PostgreSQL table `t`",
    covers: COLUMN("remove-column"),
    docs: [pg(t({ id: "bigint", extra: "text" })), pg(t({ id: "bigint" }))],
    expect: [["tables/t/properties/extra", "remove", "B", 1]],
  },
  {
    id: id(),
    title: "comment of column `c` of PostgreSQL table `t`",
    covers: COLUMN("remove-column-comment"),
    docs: [pg(t({ id: "bigint", c: { type: "text", comment: "label" } })), pg(t({ id: "bigint", c: "text" }))],
    expect: [["tables/t/properties/c/comment", "remove", "A", 1]],
  },
  {
    id: id(),
    title: "column `c` to `title` of PostgreSQL table `t`",
    covers: COLUMN("rename-column"),
    docs: [pg(t({ id: "bigint", c: "text" })), pg(t({ id: "bigint", title: "text" }))],
    expect: [["tables/t/properties", "rename", "B", 1]],
  },
  {
    id: id(),
    title: "comment of column `c` of PostgreSQL table `t`",
    covers: COLUMN("update-column-comment"),
    docs: [
      pg(t({ id: "bigint", c: { type: "text", comment: "label" } })),
      pg(t({ id: "bigint", c: { type: "text", comment: "title" } })),
    ],
    expect: [["tables/t/properties/c/comment", "replace", "A", 1]],
  },

  // constraints
  {
    id: id(),
    title: "foreign key `orders_fk` to PostgreSQL table `orders`",
    covers: CONSTRAINT("add-foreign-key"),
    docs: [orders({ customer_id: "bigint" }), orders({ customer_id: fk("#/tables/customers/properties/id") })],
    expect: [["tables/orders/properties/customer_id/foreignKeys/**", "add", "R", 1]],
  },
  {
    id: id(),
    title: "foreign key `orders_fk` from PostgreSQL table `orders`",
    covers: CONSTRAINT("remove-foreign-key"),
    docs: [orders({ customer_id: fk("#/tables/customers/properties/id") }), orders({ customer_id: "bigint" })],
    expect: [["tables/orders/properties/customer_id/foreignKeys/**", "remove", "N", 1]],
  },
  {
    id: id(),
    title: "foreign key `orders_fk` of PostgreSQL table `orders` now references table `accounts`",
    covers: CONSTRAINT("change-referenced-table"),
    docs: [
      orders({ customer_id: fk("#/tables/customers/properties/id") }),
      orders({ customer_id: fk("#/tables/accounts/properties/id") }),
    ],
    expect: [["tables/orders/properties/customer_id/foreignKeys/orders_fk/**", "replace", "R", 1]],
  },
  {
    id: id(),
    title: "foreign key `orders_fk` of PostgreSQL table `orders` now references column `email`",
    covers: CONSTRAINT("change-referenced-columns"),
    docs: [
      orders({ customer_id: fk("#/tables/customers/properties/id") }),
      orders({ customer_id: fk("#/tables/customers/properties/email") }),
    ],
    expect: [["tables/orders/properties/customer_id/foreignKeys/orders_fk/**", "replace", "R", 1]],
  },
  {
    id: id(),
    title: "foreign key `orders_fk` moved from column `a` to column `b` of PostgreSQL table `orders`",
    covers: CONSTRAINT("change-foreign-key-columns"),
    notes: ["the source column changes, so the pairs differ and the new foreign key is not a move (D-29)"],
    docs: [
      orders({ a: fk("#/tables/customers/properties/id"), b: "bigint" }),
      orders({ a: "bigint", b: fk("#/tables/customers/properties/id") }),
    ],
    expect: [
      ["tables/orders/properties/a/foreignKeys/**", "remove", "N", 1],
      ["tables/orders/properties/b/foreignKeys/**", "add", "R", 1],
    ],
  },
  {
    id: id(),
    title: "primary key `t_pk` on (id) to PostgreSQL table `t`",
    covers: CONSTRAINT("add-primary-key"),
    docs: [pg(t({ id: "bigint", a: "int" })), pg(t({ id: "bigint", a: "int" }, pk("id")))],
    expect: [["tables/t/constraints/**", "add", "R", 1]],
  },
  {
    id: id(),
    title: "primary key `t_pk` from PostgreSQL table `t`",
    covers: CONSTRAINT("remove-primary-key"),
    docs: [pg(t({ id: "bigint", a: "int" }, pk("id"))), pg(t({ id: "bigint", a: "int" }))],
    expect: [["tables/t/constraints/**", "remove", "N", 1]],
  },
  {
    id: id(),
    title: "primary key `t_pk` of PostgreSQL table `t` gains column `a`",
    covers: CONSTRAINT("add-primary-key-column"),
    docs: [pg(t({ id: "bigint", a: "int" }, pk("id"))), pg(t({ id: "bigint", a: "int" }, pk("id", "a")))],
    expect: [["tables/t/constraints/primaryKey/t_pk/**", "add", "R", 1]],
  },
  {
    id: id(),
    title: "primary key `t_pk` of PostgreSQL table `t` loses column `a`",
    covers: CONSTRAINT("remove-primary-key-column"),
    docs: [pg(t({ id: "bigint", a: "int" }, pk("id", "a"))), pg(t({ id: "bigint", a: "int" }, pk("id")))],
    expect: [["tables/t/constraints/primaryKey/t_pk/**", "remove", "R", 1]],
  },
  {
    id: id(),
    title: "primary key `t_pk` of PostgreSQL table `t` moves from `id` to `a`",
    covers: CONSTRAINT("change-primary-key-columns"),
    docs: [pg(t({ id: "bigint", a: "int" }, pk("id"))), pg(t({ id: "bigint", a: "int" }, pk("a")))],
    expect: [["tables/t/constraints/primaryKey/t_pk/**", "replace", "R", 1]],
  },

  // table
  {
    id: id(),
    title: "PostgreSQL table `u`",
    covers: TABLE("add-table"),
    docs: [pg(t({ id: "bigint" })), pg({ ...t({ id: "bigint" }), u: { properties: { id: "bigint" } } })],
    expect: [["tables/u", "add", "N", 1]],
  },
  {
    id: id(),
    title: "comment of PostgreSQL table `t`",
    covers: TABLE("add-table-comment"),
    docs: [pg(t({ id: "bigint" })), pg(t({ id: "bigint" }, { comment: "rows" }))],
    expect: [["tables/t/comment", "add", "A", 1]],
  },
  {
    id: id(),
    title: "PostgreSQL table `u`",
    covers: TABLE("remove-table"),
    docs: [pg({ ...t({ id: "bigint" }), u: { properties: { id: "bigint" } } }), pg(t({ id: "bigint" }))],
    expect: [["tables/u", "remove", "B", 1]],
  },
  {
    id: id(),
    title: "comment of PostgreSQL table `t`",
    covers: TABLE("remove-table-comment"),
    docs: [pg(t({ id: "bigint" }, { comment: "rows" })), pg(t({ id: "bigint" }))],
    expect: [["tables/t/comment", "remove", "A", 1]],
  },
  {
    id: id(),
    title: "PostgreSQL table `t` to `items`",
    covers: TABLE("rename-table"),
    docs: [pg(t({ id: "bigint", c: "text" })), pg({ items: { properties: { id: "bigint", c: "text" } } })],
    expect: [["tables", "rename", "B", 1]],
  },
  {
    id: id(),
    title: "comment of PostgreSQL table `t`",
    covers: TABLE("update-table-comment"),
    docs: [pg(t({ id: "bigint" }, { comment: "rows" })), pg(t({ id: "bigint" }, { comment: "items" }))],
    expect: [["tables/t/comment", "replace", "A", 1]],
  },
]
