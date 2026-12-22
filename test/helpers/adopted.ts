// Adopted cases (test/compat/adopted): the comparing tests of other API diff tools, rewritten as asd's own cases. Every
// case is an asd-authored before/after pair that keeps the condition the original test exercises (the same diffs,
// classes and scopes at the corresponding locations, the same errors and the same structural features: references,
// chains, cycles, shared usage, combinators, wildcards, traits, ...); several originals with the same structure share
// one case, and originals that differ only in an independent entry (a property, an extension, a path, a channel, a
// component) are composed into one pair. `covers` lists the original tests (`cmx:<tool>:<test id>`, the checklist
// test/compat/coverage/case-matrix-originals.json; repositories and commits in coverage/sources.json) and the rule ids
// of the other checklists. The expectation is asd's output, which is correct per the specification: the original
// tool agrees, or the review recorded a convention, a wrong originating tool or a harness artifact (`notes`).

import { annotation, breaking, deprecated, type DiffType, nonBreaking, risky, unclassified } from "../../src"
import { ROOT_CAUSES } from "../compat/adopted/root-causes"
import type { Action, CaseSource, CompatCase, ExpectedChange } from "./compat"

type Letter = "B" | "N" | "R" | "A" | "D" | "U"

/** `[at, action, class, count]`: exactly `count` diffs at `at` (a path, `~1` = `/`) */
export type Row = [string, Action, Letter, number]

export interface AdoptedCase {
  id: string
  /** asd's description of the first change, or "no change" */
  title: string
  /** `cmx:<tool>:<test id>` of every original covered, then the rule ids of the other checklists */
  covers: string[]
  /** root-cause ids (`RC-...`) of the review, fixed issues (`ISSUE-NN`), pending owner decisions (`Q1` .. `Q4`) */
  notes?: string[]
  docs?: [unknown, unknown]
  sdl?: [string, string]
  expect: Row[]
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

const rationale = (notes: string[] = []): string => {
  const parts = ["asd's current output, correct per the specification"]
  for (const n of notes) {
    if (PENDING[n]) parts.push(`pending owner decision (${n}: ${PENDING[n]}); asd's current output`)
    else if (n.startsWith("ISSUE-")) parts.push(`${n} fixed`)
    else if (ROOT_CAUSES[n]) parts.push(`${ROOT_CAUSES[n][0]} ${n}: ${ROOT_CAUSES[n][1]}`)
    else parts.push(n)
  }
  return parts.join("; ")
}

/** the original tests a case covers, as case sources */
const sourcesOf = (covers: string[]): CaseSource[] =>
  covers
    .filter((c) => c.startsWith("cmx:"))
    .map((c) => {
      const rest = c.slice(4)
      const i = rest.indexOf(":")
      return { tool: rest.slice(0, i), ref: rest.slice(i + 1) }
    })

/** The compat cases of an adopted table, for `runCases`. */
export const adopted = (area: string, cases: AdoptedCase[]): CompatCase[] =>
  cases.map((c): CompatCase => {
    const expect = c.expect.map(([at, action, letter, count]): ExpectedChange => ({
      at,
      action,
      type: TYPES[letter],
      count,
    }))
    const base = {
      id: c.id,
      area,
      title: c.title,
      before: c.sdl ? "GraphQL schema" : "document before the change",
      after: expect.length ? `${expect.length} expected change(s)` : "no change",
      rationale: rationale(c.notes),
      annotation: "a description that names the changed entity and its location",
      sources: sourcesOf(c.covers),
      covers: c.covers,
      expect,
    }
    if (c.sdl) return { ...base, kind: "graphql", sdl: c.sdl }
    return { ...base, kind: "doc", docs: c.docs as [unknown, unknown] }
  })
