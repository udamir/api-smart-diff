import fs from "node:fs"
import path from "node:path"
import vm from "node:vm"

import { DIST } from "./helpers"
import { PAIRS } from "./fixtures"

describe("api-smart-diff#004 browser build", () => {
  it("T-16 the IIFE stays all-in-one with the 65 root exports and no per-engine IIFE", () => {
    const code = fs.readFileSync(path.join(DIST, "api-smart-diff.min.js"), "utf8")
    const context = vm.createContext({ console })
    vm.runInContext(code, context)
    const global = vm.runInContext("ApiSmartDiff", context) as Record<string, unknown>

    expect(Object.keys(global)).toHaveLength(65)
    for (const name of [
      "apiCompare",
      "detectSpec",
      "createApiCompare",
      "MissingEngineError",
      "openapiEngine",
      "dbapiEngine",
    ]) {
      expect(global[name], name).toBeDefined()
    }
    const apiCompare = global.apiCompare as (a: unknown, b: unknown) => { diffs: unknown[] }
    for (const [engine, { before, after }] of Object.entries(PAIRS)) {
      expect(apiCompare(before, after).diffs.length, engine).toBeGreaterThan(0)
    }

    const minified = fs.readdirSync(DIST).filter((file) => file.endsWith(".min.js"))
    expect(minified).toEqual(["api-smart-diff.min.js"])

    // the IIFE map is not published (D-11), so the build writes neither the map nor a comment pointing at it
    expect(code).not.toContain("sourceMappingURL")
    expect(fs.existsSync(path.join(DIST, "api-smart-diff.min.js.map"))).toBe(false)
  })
})
