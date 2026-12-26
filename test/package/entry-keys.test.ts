import { pathToFileURL } from "node:url"

import { ENTRY_EXPORTS } from "../core/entry-exports"
import { entryFile, runNode } from "./helpers"

// the runtime keys of a built entry, loaded in a fresh process (ESM `import`, or CJS `require`)
const SCRIPT = `
import { createRequire } from "node:module"
const [mode, target] = process.argv.slice(1)
const entry = mode === "import" ? await import(target) : createRequire(import.meta.url)(target)
console.log(JSON.stringify(Object.keys(entry)))
`

const keysOf = (entry: string, mode: "import" | "require"): string[] => {
  const file = entryFile(entry, mode)
  const target = mode === "import" ? pathToFileURL(file).href : file
  return (JSON.parse(runNode(SCRIPT, [mode, target])) as string[]).sort()
}

const sorted = (names: string[]) => [...names].sort()

const ROOT_EXPORTS = sorted(["apiCompare", "detectSpec", ...Object.values(ENTRY_EXPORTS).flat()])

describe("api-smart-diff#004 runtime keys of the built entries", () => {
  for (const mode of ["import", "require"] as const) {
    it(`T-25 the root (${mode}) exports exactly the 65 public names`, () => {
      expect(ROOT_EXPORTS).toHaveLength(65)
      expect(keysOf(".", mode)).toEqual(ROOT_EXPORTS)
    })

    for (const [entry, expected] of Object.entries(ENTRY_EXPORTS)) {
      it(`T-25 api-smart-diff/${entry} (${mode}) exports exactly its pinned list (D-15)`, () => {
        expect(keysOf(entry, mode)).toEqual(sorted(expected))
      })
    }
  }
})
