import { spawnSync } from "node:child_process"
import path from "node:path"
import { pathToFileURL } from "node:url"

import { ROOT, entryFile } from "./helpers"

// D-16: the minimum of N interleaved fresh-process runs, never a median. If a CI runner flakes, raise N to 15, keep the bounds
const RUNS = 9

const BASELINE_ALIAS = "api-smart-diff-2-2-0"
const SCRIPT = `const start = performance.now(); await import(process.argv[1]); console.log(performance.now() - start)`

/** Load time (ms) of an ES module in a fresh `node` process. */
const loadMs = (specifier: string): number => {
  const result = spawnSync(process.execPath, ["--input-type=module", "-e", SCRIPT, "--", specifier], {
    cwd: ROOT,
    encoding: "utf8",
  })
  if (result.status !== 0) {
    throw new Error(`node exited with ${result.status}: ${result.stderr}`)
  }
  return Number(result.stdout.trim())
}

/** Minimum load time per label, the runs of the labels interleaved (A, B, C, A, B, C, ...). */
const minimums = (targets: Record<string, string>): Record<string, number> => {
  const labels = Object.keys(targets)
  const best = Object.fromEntries(labels.map((label) => [label, Number.POSITIVE_INFINITY]))
  for (const label of labels) {
    loadMs(targets[label]) // warms the file cache; not counted
  }
  for (let run = 0; run < RUNS; run++) {
    for (const label of labels) {
      best[label] = Math.min(best[label], loadMs(targets[label]))
    }
  }
  return best
}

const fileUrl = (entry: string) => pathToFileURL(entryFile(entry, "import")).href

describe("api-smart-diff#004 load time", () => {
  it("T-21 one engine loads at most 0.85 x the root (minimum of 9 interleaved fresh processes)", () => {
    const min = minimums({
      root: fileUrl("."),
      dbapi: fileUrl("dbapi"),
      graphapi: fileUrl("graphapi"),
      openapi: fileUrl("openapi"),
    })
    for (const engine of ["dbapi", "graphapi", "openapi"]) {
      expect(min[engine], `${engine} ${min[engine]} ms against root ${min.root} ms`).toBeLessThanOrEqual(
        0.85 * min.root,
      )
    }
  })

  it("T-24 the root loads at most 1.35 x 2.2.0 (minimum of 9 interleaved fresh processes)", () => {
    // 2.2.0 is the devDependency alias `api-smart-diff-2-2-0` (D-12)
    const baseline = pathToFileURL(path.join(ROOT, "node_modules", BASELINE_ALIAS, "dist", "index.js")).href
    const min = minimums({ root: fileUrl("."), baseline })
    expect(min.root, `root ${min.root} ms against 2.2.0 ${min.baseline} ms`).toBeLessThanOrEqual(1.35 * min.baseline)
  })
})
