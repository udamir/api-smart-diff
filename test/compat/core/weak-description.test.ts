import fs from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"

import { compareDbApi, type Diff } from "../../../src"
import { cases as adoptedDdlCases } from "../adopted/dbapi-ddl.cases"
import { cases as edgeCases } from "../dbapi/edge.cases"
import { cases as reviewCases } from "../dbapi/review.cases"
import { exampleDocuments } from "../../dbapi/helpers"
import { namesItselfAsContainer, weakDescription } from "../../helpers/compat"

// POLICY-90 decided: the weak-description check flags a name used both as the changed key and as its own container,
// never a repeat inside a "from … to …" value pair. The benchmark's corpus scorer (main worktree,
// bench/lib/corpus-score.js `weakReasons` / `ownContainer`, reused by bench/lib/vocab.js `weak`, POLICY-93) implements
// the same rule; the parity test runs when the main worktree is next to this one.

const ownContainer = [
  "[Added] `limit` to `limit` in input type `SearchFilter`",
  "[Removed] `age` from `age` in object type `User`",
  "[Replaced] `home` of `home` in object type `User`",
  "[Added] `limit` to Argument `limit` of property `search(...)` in type `Query`",
  "[Removed] `term` from Argument `term` of property `search(...)` in type `Query`",
  "[Replaced] `filter` of Argument `filter` of property `search(...)` in type `Query`",
  "[Added] `size` Argument `size` of directive `@limit`",
  "[Added] `to` to `to` in input type `Range`",
]

const strong = [
  "[Replaced] `address` of channel `user` from `user` to `user/{userId}`",
  "[Replaced] `url` of server `https://api.example.com/v1` from `https://api.example.com/v1` to `https://api.example.com/v2`",
  "[Replaced] description of input type `Filter` from `Filter` to `Search filter`",
  "[Replaced] type from `Status` to `Status` of field `User.status`",
  "[Added] argument `limit` to field `Query.search`",
  "[Removed] input field `tag` from input type `SearchFilter`",
  "[Added] field `User` to object type `User`",
  "[Added] property `id` to `items`",
]

const diffOf = (description: string): Diff => ({
  type: "non-breaking",
  action: description.startsWith("[Added]") ? "add" : description.startsWith("[Removed]") ? "remove" : "replace",
  path: [],
  description,
  scope: "#",
})

const benchScorer = path.join(
  import.meta.dirname,
  "..",
  "..",
  "..",
  "..",
  "api-smart-diff",
  "bench",
  "lib",
  "corpus-score.js",
)

describe("compat core / weak descriptions (POLICY-90)", () => {
  it("X-WEAK-001 flags the changed item named as its own container", () => {
    for (const text of ownContainer) {
      expect(namesItselfAsContainer(text), text).toBe(true)
      expect(weakDescription(diffOf(text)), text).toContain("names the changed item as its own container")
    }
  })

  it("X-WEAK-002 accepts a repeat inside a from … to … value pair and distinct names", () => {
    for (const text of strong) {
      expect(namesItselfAsContainer(text), text).toBe(false)
      expect(weakDescription(diffOf(text)), text).toEqual([])
    }
  })

  it.skipIf(!fs.existsSync(benchScorer))("X-WEAK-003 the benchmark scorers apply the same rule (POLICY-93)", () => {
    const require = createRequire(import.meta.url)
    const scorer = require(benchScorer)
    const vocab = require(path.join(path.dirname(benchScorer), "vocab.js"))
    for (const text of ownContainer) {
      const diff = diffOf(text)
      expect(scorer.ownContainer(text), text).toBe(true)
      expect(scorer.weakReasons(diff), text).toBe(true)
      expect(vocab.weak(text, { action: diff.action, cls: diff.type }), text).toBe(true)
    }
    for (const text of strong) {
      const diff = diffOf(text)
      expect(scorer.weakReasons(diff), text).toBe(false)
      expect(vocab.weak(text, { action: diff.action, cls: diff.type }), text).toBe(false)
    }
    // the remaining weak reasons agree as well
    for (const diff of [
      { ...diffOf("[Added] x"), description: "[Added] x" },
      { ...diffOf("[Removed] `a` from `b`"), action: "add" as const },
      { ...diffOf("[Added] annotation (description) to `a`") },
    ]) {
      expect(scorer.weakReasons(diff), diff.description).toBe(weakDescription(diff).length > 0)
      expect(vocab.weak(diff.description, { action: diff.action, cls: diff.type })).toBe(
        weakDescription(diff).length > 0,
      )
    }
  })
})

// T-76: every diff of the DBAPI compat cases and of single changes at sampled positions of the 38 example documents has a
// strong description and no bare `#/` pointer outside quoted values
const leaves = (value: unknown, path: (string | number)[] = [], out: (string | number)[][] = []) => {
  if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value))
      leaves(child, [...path, Array.isArray(value) ? Number(key) : key], out)
  } else {
    out.push(path)
  }
  return out
}

const at = (doc: any, path: (string | number)[]) => path.reduce((node, key) => node[key], doc)

const mutated = (document: any, path: (string | number)[], mode: "change" | "remove") => {
  const copy = structuredClone(document)
  const parent = at(copy, path.slice(0, -1))
  const key = path[path.length - 1]
  if (mode === "remove") {
    if (Array.isArray(parent)) parent.splice(Number(key), 1)
    else delete parent[key]
    return copy
  }
  const value = parent[key]
  parent[key] =
    typeof value === "string"
      ? `${value}_changed`
      : typeof value === "number"
        ? value + 1
        : value === null
          ? "x"
          : !value
  return copy
}

const bareFindings = (diff: Diff): string[] => {
  const reasons = weakDescription(diff).map((reason) => `${reason}: ${diff.description}`)
  const unquoted = String(diff.description)
    .replace(/`[^`]*`/g, "")
    .replace(/"[^"]*"/g, "")
  if (unquoted.includes("#/")) reasons.push(`bare pointer: ${diff.description}`)
  return reasons
}

describe("compat core / weak descriptions of DBAPI diffs (T-76)", () => {
  it("X-WEAK-004 T-76 every diff of the review, edge and adopted DBAPI cases has a strong description", () => {
    const findings: string[] = []
    const pairs = [...reviewCases, ...edgeCases].flatMap((c) =>
      c.kind === "doc" && Array.isArray(c.docs) ? [c.docs] : [],
    )
    pairs.push(...adoptedDdlCases.flatMap((c) => (c.docs ? [c.docs] : [])))
    for (const [before, after] of pairs) {
      for (const diff of compareDbApi(before, after).diffs) findings.push(...bareFindings(diff))
    }
    expect(findings).toEqual([])
  })

  it("X-WEAK-005 T-76 every diff of a single change at sampled positions of the 38 examples has a strong description", () => {
    const findings: string[] = []
    for (const { name, document } of exampleDocuments()) {
      const positions = leaves(document).filter(
        (path) => path.length > 1 && path[0] !== "dbapi" && !(path[0] === "database" && path[1] === "type"),
      )
      const step = Math.max(1, Math.floor(positions.length / 30))
      for (let i = 0; i < positions.length; i += step) {
        for (const mode of ["change", "remove"] as const) {
          const after = mutated(document, positions[i], mode)
          const diffs = compareDbApi(document, after).diffs
          for (const diff of diffs)
            findings.push(...bareFindings(diff).map((text) => `${name} ${mode} /${positions[i].join("/")}: ${text}`))
        }
      }
    }
    expect([...new Set(findings)].slice(0, 20)).toEqual([])
  })
})
