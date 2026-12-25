// Shared helpers of the compat family `dbapi` (T-30 .. T-62): case ids `DB-REV-NNN` (review examples) and `DB-EDGE-NNN`
// (edge pairs), documents authored for asd. Not a test file: the case tables are the `*.cases.ts` files of this folder.

import { annotation, breaking, nonBreaking, risky } from "../../../src"
import type { CompatCase, ExpectedChange } from "../../helpers/compat"

export { annotation, breaking, nonBreaking, risky }

/** A PostgreSQL document with the given tables and extra top-level members. */
export const pg = (tables: Record<string, unknown>, more: Record<string, unknown> = {}) => ({
  dbapi: "0.1.0",
  database: { type: "postgresql" },
  ...more,
  tables,
})

export const change = (
  at: string,
  type: ExpectedChange["type"],
  action?: ExpectedChange["action"],
  mentions: string[] = [],
): ExpectedChange => ({ at, type, ...(action ? { action } : {}), count: 1, ...(mentions.length ? { mentions } : {}) })

interface PairInput {
  id: string
  /** `T-nn` plus the short title: the test name carries the test id (`kanban trace`) */
  title: string
  docs: [unknown, unknown]
  expect: ExpectedChange[]
  why: string
  source: string
}

/** One before / after pair as a compat case; the documents are asd's own (the review's are not stored). */
export const pair = (c: PairInput): CompatCase => ({
  kind: "doc",
  id: c.id,
  title: c.title,
  before: "PostgreSQL document before the change",
  after: c.expect.length ? `${c.expect.length} expected change(s)` : "no change",
  rationale: c.why,
  annotation: "a description that names the changed object, its table and the provider",
  sources: [{ tool: "dbapi-review", ref: c.source }],
  docs: c.docs,
  expect: c.expect,
})
