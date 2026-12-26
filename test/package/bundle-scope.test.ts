import { build } from "esbuild"
import { explore } from "source-map-explorer"

import { COMPARE_FUNCTION, ENGINE_ENTRIES, entryFile, isAllowedSource, srcFileOf, type EngineEntry } from "./helpers"

// esbuild reads the input source maps linked from the dist files; source-map-explorer then attributes the minified
// bytes to the `src` files (the library maps must stay in dist, D-11, D-16)
const bundle = async (file: string, name: string) => {
  const { outputFiles } = await build({
    stdin: { contents: `export { ${name} } from ${JSON.stringify(file)}`, resolveDir: import.meta.dirname },
    bundle: true,
    minify: true,
    format: "esm",
    platform: "neutral",
    mainFields: ["module", "main"],
    sourcemap: "external",
    outfile: "out.js",
    write: false,
    logLevel: "silent",
  })
  const code = outputFiles.find((output) => output.path.endsWith(".js"))!.text
  const map = outputFiles.find((output) => output.path.endsWith(".map"))!.text
  const { bundles } = await explore({ code: Buffer.from(code), map: Buffer.from(map) }, {
    noBorderChecks: true,
    output: { format: "json" },
  } as never)
  const bytes = new Map<string, number>()
  for (const [source, { size }] of Object.entries(bundles[0].files)) {
    const file = srcFileOf(source)
    if (file !== undefined) {
      bytes.set(file, (bytes.get(file) ?? 0) + size)
    }
  }
  return { size: Buffer.byteLength(code), bytes }
}

describe("api-smart-diff#004 bundle scope of the built package", () => {
  for (const engine of ENGINE_ENTRIES) {
    it(`T-10 a single-engine bundle of ${engine} contains no foreign engine code, from the root and the subpath`, async () => {
      const name = COMPARE_FUNCTION[engine as EngineEntry]
      const fromSubpath = await bundle(entryFile(engine, "import"), name)
      const fromRoot = await bundle(entryFile(".", "import"), name)

      for (const { bytes } of [fromSubpath, fromRoot]) {
        expect(bytes.size).toBeGreaterThan(0)
        const foreign = [...bytes]
          .filter(([file, size]) => size > 0 && !isAllowedSource(engine, file))
          .map(([file]) => file)
        expect(foreign).toEqual([])
      }
      expect(Math.abs(fromRoot.size - fromSubpath.size) / fromSubpath.size).toBeLessThanOrEqual(0.01)
    })
  }
})
