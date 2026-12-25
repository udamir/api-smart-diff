"use strict"
// DBAPI fixtures (type `dbapi`, family `dbapi`): database schemas as DBAPI 0.1 documents, written as a user writes them
// (compact type strings next to expanded column objects, enums as compact label lists).
//
// - dbapi-pg-500: a synthetic PostgreSQL schema of 500 tables × 12 columns and 20 enums with 21 scripted changes and
//   the 50 usages of a changed enum; the same generator as test/helpers/dbapi-corpus.ts of the repository (its
//   performance test T-85)
// - dbapi-pg-500-identical: its before document compared with itself
//
// The expected classes are the rows of the DBAPI classification (reader effect and data loss): a widened type and an
// added column or enum label are non-breaking, a narrowed type is risky (values may be truncated), a dropped column and
// a renamed table are breaking (reads by the old name fail); a label added to an enum is reported at the enum and at
// every column that uses it.

const B = "breaking"
const R = "risky"
const N = "non-breaking"

// ---------------------------------------------------------------- the generator (test/helpers/dbapi-corpus.ts)
const ENUMS = 20
const WIDENED = [10, 60, 110, 160, 210]
const NARROWED = [20, 70, 120, 170, 220]
const ADDED = [30, 130, 230, 330]
const DROPPED = [40, 140, 240, 340]
const RENAMED = [250, 450]
const CHANGED_ENUM = 3

const tableKey = (t, changed) => (changed && RENAMED.includes(t) ? `r${t}` : `t${t}`)

const table = (t, changed) => {
  const properties = {
    id: "bigint",
    parent_id:
      t > 0
        ? { type: "bigint", nullable: true, foreignKeys: { [`t${t}_parent_fk`]: { references: `#/tables/${tableKey(t - 1, changed)}/properties/id` } } }
        : "bigint",
    name: changed && NARROWED.includes(t) ? "varchar(50)" : "varchar(100)",
    amount: "numeric(12,2)",
    created_at: { type: "timestamp with time zone", $default: "CURRENT_TIMESTAMP" },
    note: { type: "text", nullable: true },
    state: `#/enums/e${t % 10}`,
    kind: `#/enums/e${10 + (t % 10)}`,
    qty: changed && WIDENED.includes(t) ? "bigint" : "integer",
    flag: { type: "boolean", default: false },
    code: { type: "varchar(20)", unique: true },
    payload: { type: "jsonb", nullable: true },
  }
  if (changed && DROPPED.includes(t)) delete properties.note
  if (changed && ADDED.includes(t)) properties.extra = { type: "text", nullable: true }
  return { id: `table-${t}`, properties, constraints: { primaryKey: { [`t${t}_pk`]: ["id"] } }, indexes: { [`t${t}_name_idx`]: { keys: ["name"] } } }
}

const dbApiCorpus = (tables, changed = false) => {
  const enums = {}
  for (let e = 0; e < ENUMS; e++) enums[`e${e}`] = changed && e === CHANGED_ENUM ? ["a", "b", "c", "d"] : ["a", "b", "c"]
  const all = {}
  for (let t = 0; t < tables; t++) all[tableKey(t, changed)] = table(t, changed)
  return { dbapi: "0.1.0", info: { title: "Bench", version: "1.0.0" }, database: { type: "postgresql", version: "17" }, enums, tables: all }
}

// tokens: every entry must occur in a diff's haystack (an array = one of them); api-smart-diff haystacks carry the
// document path (`/tables/t10/properties/qty/type/`), the description and the values (adapters.js)
const col = (t, c) => `/tables/t${t}/properties/${c}/`
const expected = (tables) => [
  ...WIDENED.map((t) => ({ id: `W${t}`, what: `t${t}.qty integer -> bigint`, class: N, tokens: [col(t, "qty")], row: "column type widened" })),
  ...NARROWED.map((t) => ({ id: `S${t}`, what: `t${t}.name varchar(100) -> varchar(50)`, class: R, tokens: [col(t, "name")], row: "column type narrowed" })),
  ...ADDED.map((t) => ({ id: `A${t}`, what: `t${t}.extra added (nullable text)`, class: N, tokens: [col(t, "extra")], row: "column added" })),
  ...DROPPED.map((t) => ({ id: `D${t}`, what: `t${t}.note dropped`, class: B, tokens: [col(t, "note")], row: "column removed" })),
  ...RENAMED.map((t) => ({ id: `R${t}`, what: `table t${t} renamed r${t} (same id; the foreign key of t${t + 1} follows it)`, class: B, tokens: [`\`t${t}\``, `\`r${t}\``], row: "table renamed" })),
  { id: "E", what: `label d added to enum e${CHANGED_ENUM}`, class: N, tokens: [`/enums/e${CHANGED_ENUM}/`], row: "enum label added" },
  // the usages of the changed enum: the `state` column of every table t with t % 10 === CHANGED_ENUM
  ...Array.from({ length: Math.ceil((tables - CHANGED_ENUM) / 10) }, (_, i) => i * 10 + CHANGED_ENUM).map((t) => ({
    id: `U${t}`,
    what: `label d of enum e${CHANGED_ENUM} at its usage t${t}.state`,
    class: N,
    tokens: [col(t, "state")],
    row: "enum label added, at a column that uses the enum",
  })),
]

const pg = (tables) => ({
  name: `dbapi-pg-${tables}`,
  family: "dbapi",
  spec: "dbapi01",
  kind: "synthetic",
  group: "dbapi-pg",
  size: "≈ 305 KB",
  desc: `synthetic PostgreSQL schema, ${tables} tables × 12 columns, 20 enums; 21 scripted changes (5 widened, 5 narrowed, 4 added and 4 dropped columns, 2 tables renamed by id, an enum label added) and the enum's ${Math.ceil((tables - CHANGED_ENUM) / 10)} usages`,
  generate: () => ({ before: dbApiCorpus(tables), after: dbApiCorpus(tables, true), expected: expected(tables) }),
})

const fixtures = [
  pg(500),
  {
    name: "dbapi-pg-500-identical",
    family: "dbapi",
    spec: "dbapi01",
    kind: "identical",
    desc: "dbapi-pg-500 before document compared with itself",
    generate: () => ({ before: dbApiCorpus(500), after: dbApiCorpus(500) }),
  },
]

module.exports = { fixtures, dbApiCorpus }
