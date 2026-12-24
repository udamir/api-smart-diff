// Compat family `dbapi`, area `edge`: the edge pairs of the fork review, E1 .. E13 (T-51 .. T-62), re-authored as asd's
// own documents. E10 (a domain check changed, at the domain and at each column using it) is the fan-out case
// (T-60).

import type { CompatCase } from "../../helpers/compat"
import { breaking, change, nonBreaking, pair, pg, risky, annotation } from "./helpers"

const one = (properties: Record<string, unknown>, more: Record<string, unknown> = {}) =>
  pg({ t: { properties, ...more } })

const edge = (n: string) => `edge pair ${n}`

export const cases: CompatCase[] = [
  pair({
    id: "DB-EDGE-001",
    title: "T-51 E1: the primary key moves from id to k",
    docs: [
      one({ id: "bigint", k: { type: "bigint", nullable: true } }, { constraints: { primaryKey: { t_pk: ["id"] } } }),
      one({ id: { type: "bigint", nullable: true }, k: "bigint" }, { constraints: { primaryKey: { t_pk: ["k"] } } }),
    ],
    expect: [
      change("tables/t/constraints/primaryKey/t_pk/**", risky, undefined, ["primary key", "PostgreSQL table `t`"]),
      change("tables/t/properties/k/nullable", risky, undefined, ["column `k`", "NOT NULL"]),
      change("tables/t/properties/id/nullable", nonBreaking, undefined, ["column `id`", "nullable"]),
    ],
    why: "new key members may violate the key (data loss); k gets NOT NULL (data loss); id drops NOT NULL (D-34)",
    source: edge("E1"),
  }),
  pair({
    id: "DB-EDGE-002",
    title: "T-52 E2: a foreign key gets ON DELETE CASCADE",
    docs: [
      pg({
        p: { properties: { id: "bigint" } },
        c: {
          properties: { p_id: { type: "bigint", foreignKeys: { p_fk: { references: "#/tables/p/properties/id" } } } },
        },
      }),
      pg({
        p: { properties: { id: "bigint" } },
        c: {
          properties: {
            p_id: {
              type: "bigint",
              foreignKeys: { p_fk: { references: "#/tables/p/properties/id", onDelete: "CASCADE" } },
            },
          },
        },
      }),
    ],
    expect: [
      change("tables/c/properties/p_id/foreignKeys/p_fk/onDelete", risky, undefined, [
        "foreign key `p_fk`",
        "ON DELETE",
        "CASCADE",
      ]),
    ],
    why: "a parent delete removes child rows (data loss, D-09)",
    source: edge("E2"),
  }),
  pair({
    id: "DB-EDGE-003",
    title: "T-53 E3: int to bigint",
    docs: [one({ n: "int" }), one({ n: "bigint" })],
    expect: [
      change("tables/t/properties/n/type", nonBreaking, "replace", ["column `n`", "PostgreSQL table `t`", "widened"]),
    ],
    why: "every old value fits (D-34)",
    source: edge("E3"),
  }),
  pair({
    id: "DB-EDGE-004",
    title: "T-54 E4: bigint to int",
    docs: [one({ n: "bigint" }), one({ n: "int" })],
    expect: [
      change("tables/t/properties/n/type", risky, "replace", ["column `n`", "PostgreSQL table `t`", "narrowed"]),
    ],
    why: "larger values no longer fit (data loss, D-09)",
    source: edge("E4"),
  }),
  pair({
    id: "DB-EDGE-005",
    title: "T-55 E5: text to varchar(20) is one diff",
    docs: [one({ s: "text" }), one({ s: "varchar(20)" })],
    expect: [change("tables/t/properties/s/**", risky, "replace", ["column `s`", "PostgreSQL table `t`", "narrowed"])],
    why: "longer values are truncated or rejected (data loss, D-09); reported once",
    source: edge("E5"),
  }),
  pair({
    id: "DB-EDGE-006",
    title: "T-56 E6: timestamp to timestamptz",
    docs: [one({ at: "timestamp" }), one({ at: "timestamptz" })],
    expect: [
      change("tables/t/properties/at/type", breaking, "replace", [
        "column `at`",
        "PostgreSQL table `t`",
        "different type family",
      ]),
    ],
    why: "the two are distinct families: reads decode another instant (D-03)",
    source: edge("E6"),
  }),
  pair({
    id: "DB-EDGE-007",
    title: "T-57 E7: column order swapped",
    docs: [
      one({ a: "int", b: "text" }, { propertyOrder: ["a", "b"] }),
      one({ a: "int", b: "text" }, { propertyOrder: ["b", "a"] }),
    ],
    expect: [change("tables/t/propertyOrder", risky, "replace", ["column order of PostgreSQL table `t`"])],
    why: "`SELECT *` positions change (D-04)",
    source: edge("E7"),
  }),
  pair({
    id: "DB-EDGE-008",
    title: "T-58 E8: identity added",
    docs: [one({ id: "bigint" }), one({ id: { type: "bigint", generation: { kind: "identity", mode: "always" } } })],
    expect: [change("tables/t/properties/id/generation", nonBreaking, "add", ["column `id`", "PostgreSQL table `t`"])],
    why: "an identity affects later writes only",
    source: edge("E8"),
  }),
  pair({
    id: "DB-EDGE-009",
    title: "T-59 E9: a column comment changed",
    docs: [
      one({ id: { type: "bigint", comment: "primary id" } }),
      one({ id: { type: "bigint", comment: "surrogate id" } }),
    ],
    expect: [change("tables/t/properties/id/comment", annotation, "replace", ["column `id`", "PostgreSQL table `t`"])],
    why: "text only",
    source: edge("E9"),
  }),
  pair({
    id: "DB-EDGE-010",
    title: "T-60 E10: a domain check changed, also at the column using the domain",
    docs: [
      pg(
        { t: { properties: { id: "bigint", qty: { type: "#/domains/positive" } } } },
        { domains: { positive: { type: "integer", checks: ["VALUE > 0"] } } },
      ),
      pg(
        { t: { properties: { id: "bigint", qty: { type: "#/domains/positive" } } } },
        { domains: { positive: { type: "integer", checks: ["VALUE > 10"] } } },
      ),
    ],
    expect: [
      change("domains/positive/checks/**", risky, undefined, ["domain `positive`"]),
      change("tables/t/properties/qty/type/checks/**", risky, undefined, ["column `qty`", "PostgreSQL table `t`"]),
    ],
    why: "the check text is opaque, so its effect cannot be judged; the column inherits the domain's class (R-06)",
    source: edge("E10"),
  }),
  pair({
    id: "DB-EDGE-011",
    title: "T-61 E11: a table moves to schema s",
    docs: [one({ id: "bigint" }), one({ id: "bigint" }, { namespace: "s" })],
    expect: [change("tables/t/namespace", breaking, undefined, ["PostgreSQL table `t`", "namespace"])],
    why: "qualified and default-schema reads fail",
    source: edge("E11"),
  }),
  pair({
    id: "DB-EDGE-012",
    title: "T-62 E12: a unique constraint is added on a column",
    docs: [
      one({ email: "text" }, { constraints: { unique: { t_other_uq: ["email"] } } }),
      one({ email: "text", code: "text" }, { constraints: { unique: { t_other_uq: ["email"], t_code_uq: ["code"] } } }),
    ],
    expect: [
      change("tables/t/properties/code", nonBreaking, "add"),
      change("tables/t/constraints/unique/t_code_uq", risky, "add", [
        "unique constraint `t_code_uq`",
        "PostgreSQL table `t`",
      ]),
    ],
    why: "duplicates must be removed before the constraint can be applied (data loss, D-09)",
    source: edge("E12"),
  }),
  pair({
    id: "DB-EDGE-013",
    title: "T-62 E13: the columns of an index change",
    docs: [
      one({ a: "int", b: "int" }, { indexes: { t_idx: { keys: ["a"] } } }),
      one({ a: "int", b: "int" }, { indexes: { t_idx: { keys: ["b"] } } }),
    ],
    expect: [change("tables/t/indexes/t_idx/**", nonBreaking, undefined, ["index `t_idx`", "PostgreSQL table `t`"])],
    why: "an index never changes what a read returns (D-35)",
    source: edge("E13"),
  }),
]
