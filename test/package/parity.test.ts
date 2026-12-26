import { pathToFileURL } from "node:url"

import * as src from "../../src"
import { COMPARE_FUNCTION, ENGINE_DESCRIPTOR, ENGINE_ENTRIES, entryFile, runNode } from "./helpers"
import { PAIRS } from "./fixtures"

// one child process per path; it prints, per engine, the JSON of the `diffs` and `merged` of its result
const SCRIPT = `
import { createRequire } from "node:module"
const [kind, file, spec] = process.argv.slice(1)
const { pairs, compareNames, descriptorNames, fileOfEntry } = JSON.parse(spec)
const load = async (target) => (kind.endsWith("esm") ? await import(target) : createRequire(import.meta.url)(target))
const root = await load(file)
const out = {}
for (const [engine, pair] of Object.entries(pairs)) {
  let result
  if (kind === "factory-esm") {
    const core = await load(fileOfEntry.core)
    const sub = await load(fileOfEntry[engine])
    result = core.createApiCompare([sub[descriptorNames[engine]]]).apiCompare(pair.before, pair.after)
  } else if (kind.startsWith("subpath")) {
    const sub = await load(fileOfEntry[engine])
    result = sub[compareNames[engine]](pair.before, pair.after)
  } else {
    result = root.apiCompare(pair.before, pair.after, { engine })
  }
  out[engine] = JSON.stringify({ diffs: result.diffs, merged: result.merged })
}
console.log(JSON.stringify(out))
`

const compareFromSrc = (engine: string, before: unknown, after: unknown) =>
  (src as unknown as Record<string, (a: unknown, b: unknown) => { diffs: unknown; merged: unknown }>)[
    COMPARE_FUNCTION[engine as keyof typeof COMPARE_FUNCTION]
  ](before, after)

const expected = Object.fromEntries(
  ENGINE_ENTRIES.map((engine) => {
    const { diffs, merged } = compareFromSrc(engine, PAIRS[engine].before, PAIRS[engine].after)
    return [engine, JSON.stringify({ diffs, merged })]
  }),
)

const run = (kind: string, file: string, files: Record<string, string>): Record<string, string> =>
  JSON.parse(
    runNode(SCRIPT, [
      kind,
      kind.endsWith("esm") ? pathToFileURL(file).href : file,
      JSON.stringify({
        pairs: PAIRS,
        compareNames: COMPARE_FUNCTION,
        descriptorNames: ENGINE_DESCRIPTOR,
        fileOfEntry: files,
      }),
    ]),
  )

describe("api-smart-diff#004 parity of the built package", () => {
  it("T-13 root, subpath and factory results of every engine equal compareX from src", () => {
    for (const engine of ENGINE_ENTRIES) {
      expect(JSON.parse(expected[engine]).diffs.length).toBeGreaterThan(0)
    }
    const esm = Object.fromEntries(
      ["core", ...ENGINE_ENTRIES].map((entry) => [entry, pathToFileURL(entryFile(entry, "import")).href]),
    )
    const cjs = Object.fromEntries(["core", ...ENGINE_ENTRIES].map((entry) => [entry, entryFile(entry, "require")]))
    expect(run("root-esm", entryFile(".", "import"), esm)).toEqual(expected)
    expect(run("root-cjs", entryFile(".", "require"), cjs)).toEqual(expected)
    expect(run("subpath-esm", entryFile(".", "import"), esm)).toEqual(expected)
    expect(run("subpath-cjs", entryFile(".", "require"), cjs)).toEqual(expected)
    expect(run("factory-esm", entryFile(".", "import"), esm)).toEqual(expected)
  })
})
