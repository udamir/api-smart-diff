// Original cases of other API diff tools (test/compat/originals): every comparing test of a tool, run on its own
// documents as the cross-tool case matrix materialized them (test/resources/compat/originals/<tool>.json, licenses and
// commits in SOURCES.txt and licenses/). A table is data: per case the original test, the review verdict and the
// expected diffs (path, action, class, count), which are asd's output where it is correct per the specification:
// verdict `agree`, a documented convention (`convention`, the root cause names it), a wrong originating tool
// (`tool-error`) or a harness artifact whose asd output was checked. A case whose current output is not correct
// carries an ISSUE id and the correct expectation (`it.fails`); a case that waits for an owner decision is marked
// `pending` and expects asd's current output.

import { readFileSync } from "node:fs"
import { join } from "node:path"

import { annotation, breaking, deprecated, type DiffType, nonBreaking, risky, unclassified } from "../../src"
import type { Action, CaseSource, CompatCase, ExpectedChange } from "./compat"

const RESOURCES = join(import.meta.dirname, "../resources/compat/originals")

type Letter = "B" | "N" | "R" | "A" | "D" | "U"

/** `[at, action, class, count?, "?"]`: `count` 0 = any number, `"?"` = the diff may be absent */
type ExpectRow = [string, Action, Letter, number?, "?"?]

interface OriginalCase {
  id: string
  /** test id inside the tool's repository (`<file>::<test name>`) */
  ref: string
  title: string
  category: string
  kind: "doc" | "graphql"
  /** review verdict of the cross-tool case matrix */
  verdict: "agree" | "convention" | "tool-error" | "harness-artifact" | "asd-bug"
  /** level the originating test asserts (`none` = no change) */
  level?: string
  before: string
  after: string
  expect: ExpectRow[]
  rootCause?: string
  note?: string
  kinds?: string[]
  covers: string[]
  issue?: string
  /** the ISSUE id of a defect this case found, fixed since (the case runs as a plain `it`) */
  fixed?: string
  /** open question of temp/case-matrix/REPORT.md waiting for the owner (asd's current output is expected) */
  pending?: string
  /** the documents have unresolvable references (asd reports them in `errors`) */
  documentErrors?: boolean
}

interface OriginalTable {
  tool: string
  repository: string
  commit: string | null
  license: string
  docs: Record<string, unknown>
  cases: OriginalCase[]
}

const TYPES: Record<Letter, DiffType> = {
  B: breaking,
  N: nonBreaking,
  R: risky,
  A: annotation,
  D: deprecated,
  U: unclassified,
}

const PENDING: Record<string, string> = {
  Q1: "anyOf / oneOf narrowing whose effect a sibling branch may cover",
  Q2: "request default changed or removed",
  Q3: "query parameter with a type list changed to a form-exploded array",
  Q4: "oneOf branches that reference two definitions whose contents are swapped",
}

const rationale = (c: OriginalCase, tool: string): string => {
  const why = c.note ? `: ${c.note}` : ""
  const parts = [
    c.verdict === "agree"
      ? `asd agrees with ${tool}`
      : c.verdict === "convention"
        ? `convention ${c.rootCause}${why}`
        : c.verdict === "tool-error"
          ? `${tool} is wrong (${c.rootCause})${why}`
          : c.verdict === "harness-artifact"
            ? `the originating expectation is a harness artifact (${c.rootCause})${why}; asd's output checked`
            : `asd bug of the case matrix (${c.rootCause}), fixed`,
  ]
  if (c.fixed) parts.push(`${c.fixed} fixed`)
  if (c.pending) parts.push(`pending owner decision (${c.pending}: ${PENDING[c.pending]}); asd's current output`)
  if (c.documentErrors) parts.push("the documents have unresolvable references")
  return parts.join("; ")
}

/** The compat cases of one tool's table, for `runCases`. */
export const originalCases = (file: string): CompatCase[] => {
  const table: OriginalTable = JSON.parse(readFileSync(join(RESOURCES, `${file}.json`), "utf8"))
  return table.cases.map((c): CompatCase => {
    const expect = c.expect.map(([at, action, letter, count, optional]): ExpectedChange => ({
      at,
      action,
      type: TYPES[letter],
      ...(optional ? { optional: true } : { count: count || 1 }),
    }))
    const source: CaseSource = { tool: table.tool, ref: c.ref, ...(c.level ? { verdict: c.level } : {}) }
    const base = {
      id: c.id,
      area: c.category,
      title: c.title,
      before: `original before document ${c.before}`,
      after: `original after document ${c.after}`,
      rationale: rationale(c, table.tool),
      annotation: "a description that names the changed entity and its location",
      sources: [source],
      covers: c.covers,
      expect,
      ...(c.issue ? { issue: c.issue } : {}),
    }
    if (c.kind === "graphql") {
      return { ...base, kind: "graphql", sdl: [table.docs[c.before] as string, table.docs[c.after] as string] }
    }
    return { ...base, kind: "doc", docs: [table.docs[c.before], table.docs[c.after]] }
  })
}
