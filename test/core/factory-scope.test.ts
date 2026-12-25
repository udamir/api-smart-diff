import path from "node:path"
import { build } from "esbuild"

const root = path.resolve(import.meta.dirname, "../..")
const src = (file: string) => path.join(root, "src", file)

type Engine = { name: string; folder: string; file: string; descriptor: string }
const engines: Engine[] = [
  { name: "openapi", folder: "openapi", file: "openapi/openapi.engine", descriptor: "openapiEngine" },
  { name: "asyncapi", folder: "asyncapi", file: "asyncapi/asyncapi.engine", descriptor: "asyncapiEngine" },
  { name: "graphapi", folder: "graphapi", file: "graphapi/graphapi.engine", descriptor: "graphapiEngine" },
  { name: "protoapi", folder: "protoapi", file: "protoapi/protoapi.engine", descriptor: "protoapiEngine" },
  { name: "dbapi", folder: "dbapi", file: "dbapi/dbapi.engine", descriptor: "dbapiEngine" },
  { name: "jsonschema", folder: "jsonSchema", file: "jsonSchema/jsonschema.engine", descriptor: "jsonschemaEngine" },
]
const engineFolders = ["openapi", "asyncapi", "graphapi", "protoapi", "dbapi", "jsonSchema"]

/** minified bytes per `src` folder (or file) in the bundle of `contents`, resolved from `src` */
const bundle = async (contents: string) => {
  const result = await build({
    stdin: { contents, resolveDir: root, loader: "ts" },
    bundle: true,
    minify: true,
    write: false,
    metafile: true,
    format: "esm",
    platform: "neutral",
    mainFields: ["module", "main"],
    conditions: ["import"],
    logLevel: "silent",
  })
  const inputs = result.metafile!.outputs[Object.keys(result.metafile!.outputs)[0]].inputs
  const bytes = new Map<string, number>()
  for (const [file, info] of Object.entries(inputs)) {
    const abs = path.resolve(root, file)
    if (!abs.startsWith(path.join(root, "src") + path.sep)) continue
    bytes.set(path.relative(path.join(root, "src"), abs), info.bytesInOutput)
  }
  return bytes
}

const bytesIn = (bytes: Map<string, number>, prefix: string) =>
  [...bytes].filter(([file]) => file === prefix || file.startsWith(prefix + path.sep)).reduce((n, [, b]) => n + b, 0)

describe("api-smart-diff#004 factory scope", () => {
  it.each(engines)("T-23 createApiCompare with $descriptor pulls no foreign engine", async (engine) => {
    const bytes = await bundle(
      `import { createApiCompare } from ${JSON.stringify(src("core/engines"))}
import { ${engine.descriptor} } from ${JSON.stringify(src(engine.file))}
export const api = createApiCompare([${engine.descriptor}])`,
    )

    expect(bytesIn(bytes, "core/engines.ts")).toBeGreaterThan(0)
    expect(bytesIn(bytes, engine.folder)).toBeGreaterThan(0)
    for (const folder of engineFolders.filter((f) => f !== engine.folder)) {
      const allowed =
        // D-05: AsyncAPI keeps the openapi3.schema closure; jsonSchema is shared by the other engines
        (engine.name === "asyncapi" && folder === "openapi") ||
        (folder === "jsonSchema" && !["dbapi"].includes(engine.name) && engine.name !== "jsonschema")
      if (allowed) {
        if (folder === "openapi") {
          const outside = [...bytes].filter(
            ([file, b]) =>
              file.startsWith("openapi" + path.sep) &&
              b > 0 &&
              !/openapi3\.(schema|transform|mapping|utils|profile)\.ts$/.test(file),
          )
          expect(outside.map(([file]) => file)).toEqual([])
        }
        continue
      }
      expect({ folder, bytes: bytesIn(bytes, folder) }).toEqual({ folder, bytes: 0 })
    }
    expect(bytesIn(bytes, "index.ts")).toBe(0)
    expect(bytesIn(bytes, "api.ts")).toBe(0)
  })

  it("T-23 the root detectSpec alone bundles only detection code", async () => {
    const bytes = await bundle(`export { detectSpec } from ${JSON.stringify(src("api"))}`)

    const withBytes = [...bytes].filter(([, b]) => b > 0).map(([file]) => file)
    expect(withBytes.length).toBeGreaterThan(0)
    const allowed = /^(core|types|utils\.ts|own\.ts|api\.ts|[A-Za-z]+[\\/][A-Za-z0-9]+\.detect\.ts)/
    expect(withBytes.filter((file) => !allowed.test(file))).toEqual([])
    expect(bytesIn(bytes, "index.ts")).toBe(0)
  })
})
