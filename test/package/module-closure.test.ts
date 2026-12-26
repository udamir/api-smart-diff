import fs from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"

import { DIST, SUBPATH_ENTRIES, entryFile, isAllowedSource, isFacade, runNode, srcFileOf } from "./helpers"

// a child process loads one entry and records every file it loads through module.registerHooks (D-16)
const ESM_SCRIPT = `
import { registerHooks } from "node:module"
const files = new Set()
registerHooks({ load(url, context, nextLoad) { files.add(url); return nextLoad(url, context) } })
await import(process.argv[1])
console.log(JSON.stringify([...files]))
`
const CJS_SCRIPT = `
import { registerHooks, createRequire } from "node:module"
const files = new Set()
registerHooks({ load(url, context, nextLoad) { files.add(url); return nextLoad(url, context) } })
createRequire(import.meta.url)(process.argv[1])
console.log(JSON.stringify([...files]))
`

/** The `src` files (relative to `src/`) of every dist file a process loaded, read from the chunks' source maps. */
const sourcesLoaded = (entry: string, mode: "import" | "require"): string[] => {
  const file = entryFile(entry, mode)
  const output = runNode(mode === "import" ? ESM_SCRIPT : CJS_SCRIPT, [
    mode === "import" ? pathToFileURL(file).href : file,
  ])
  const loaded = (JSON.parse(output) as string[])
    .filter((url) => url.startsWith("file:"))
    .map((url) => new URL(url).pathname)
    .filter((loadedFile) => loadedFile.startsWith(DIST + path.sep))
  expect(loaded.length).toBeGreaterThan(0)
  const sources = new Set<string>()
  for (const loadedFile of loaded) {
    const mapFile = `${loadedFile}.map`
    if (!fs.existsSync(mapFile)) {
      // a facade entry has no code, so no source map: it re-exports the chunks it loads, which are checked themselves
      expect(isFacade(fs.readFileSync(loadedFile, "utf8")), `${mapFile} exists`).toBe(true)
      continue
    }
    const map = JSON.parse(fs.readFileSync(mapFile, "utf8")) as { sources: string[] }
    for (const source of map.sources) {
      const relative = srcFileOf(source)
      if (relative !== undefined) {
        sources.add(relative)
      }
    }
  }
  return [...sources]
}

describe("api-smart-diff#004 module closure of the built entries", () => {
  for (const entry of SUBPATH_ENTRIES) {
    it(`T-11 importing api-smart-diff/${entry} (ESM) loads only its modules`, () => {
      const sources = sourcesLoaded(entry, "import")
      expect(sources.length).toBeGreaterThan(0)
      expect(sources.filter((file) => !isAllowedSource(entry, file))).toEqual([])
    })

    it(`T-12 requiring api-smart-diff/${entry} (CJS) loads only its modules`, () => {
      const sources = sourcesLoaded(entry, "require")
      expect(sources.length).toBeGreaterThan(0)
      expect(sources.filter((file) => !isAllowedSource(entry, file))).toEqual([])
    })
  }
})
