/**
 * Synthetic PostgreSQL DBAPI corpus of the DBAPI performance test (T-85) and of the benchmark type `dbapi` (fixture
 * `dbapi-pg-500`; `benchmark/fixtures/dbapi.js` carries the same generator in JavaScript): `tables` tables of 12 columns
 * each, written as a user writes them (compact type strings next to expanded column objects), 20 enums written as
 * compact label lists, each used by the `state` (`e0` … `e9`) or `kind` (`e10` … `e19`) column of every tenth table,
 * a foreign key from every table to the previous one, a primary key, one index and an `id` per table.
 *
 * The after side (`changed`) carries 21 scripted changes on a 500-table corpus: 5 columns widened (`integer` → `bigint`),
 * 5 narrowed (`varchar(100)` → `varchar(50)`), 4 columns added, 4 dropped, 2 tables renamed with the same `id` (the
 * foreign key of the next table follows the rename) and one label added to enum `e3`, which 50 tables use.
 */

export const DBAPI_ENUMS = 20

// tables whose columns are edited on the after side (all below 500, so every size from 500 up has all 21 changes)
export const DBAPI_WIDENED = [10, 60, 110, 160, 210]
export const DBAPI_NARROWED = [20, 70, 120, 170, 220]
export const DBAPI_ADDED = [30, 130, 230, 330]
export const DBAPI_DROPPED = [40, 140, 240, 340]
export const DBAPI_RENAMED = [250, 450]
// the enum that gains a label, used by the `state` column of every table t with t % 10 === 3
export const DBAPI_CHANGED_ENUM = 3

const tableKey = (t: number, changed: boolean) => (changed && DBAPI_RENAMED.includes(t) ? `r${t}` : `t${t}`)

const table = (t: number, changed: boolean) => {
  const properties: Record<string, unknown> = {
    id: "bigint",
    parent_id:
      t > 0
        ? {
            type: "bigint",
            nullable: true,
            foreignKeys: { [`t${t}_parent_fk`]: { references: `#/tables/${tableKey(t - 1, changed)}/properties/id` } },
          }
        : "bigint",
    name: changed && DBAPI_NARROWED.includes(t) ? "varchar(50)" : "varchar(100)",
    amount: "numeric(12,2)",
    created_at: { type: "timestamp with time zone", $default: "CURRENT_TIMESTAMP" },
    note: { type: "text", nullable: true },
    state: `#/enums/e${t % 10}`,
    kind: `#/enums/e${10 + (t % 10)}`,
    qty: changed && DBAPI_WIDENED.includes(t) ? "bigint" : "integer",
    flag: { type: "boolean", default: false },
    code: { type: "varchar(20)", unique: true },
    payload: { type: "jsonb", nullable: true },
  }
  if (changed && DBAPI_DROPPED.includes(t)) {
    delete properties.note
  }
  if (changed && DBAPI_ADDED.includes(t)) {
    properties.extra = { type: "text", nullable: true }
  }
  return {
    id: `table-${t}`,
    properties,
    constraints: { primaryKey: { [`t${t}_pk`]: ["id"] } },
    indexes: { [`t${t}_name_idx`]: { keys: ["name"] } },
  }
}

/** A PostgreSQL DBAPI document with `tables` tables; `changed` gives the after side of the scripted change set. */
export const dbApiCorpus = (tables: number, changed = false): Record<string, unknown> => {
  const enums: Record<string, string[]> = {}
  for (let e = 0; e < DBAPI_ENUMS; e++) {
    enums[`e${e}`] = changed && e === DBAPI_CHANGED_ENUM ? ["a", "b", "c", "d"] : ["a", "b", "c"]
  }
  const all: Record<string, unknown> = {}
  for (let t = 0; t < tables; t++) {
    all[tableKey(t, changed)] = table(t, changed)
  }
  return {
    dbapi: "0.1.0",
    info: { title: "Bench", version: "1.0.0" },
    database: { type: "postgresql", version: "17" },
    enums,
    tables: all,
  }
}
