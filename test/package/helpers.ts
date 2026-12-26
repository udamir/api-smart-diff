// Helpers of the `package` project: the tests run against the built `dist/` (run `pnpm build` first), never `src/`.

import { spawnSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

export const ROOT = path.resolve(import.meta.dirname, "..", "..")
export const DIST = path.join(ROOT, "dist")

/** The seven subpath entries (D-03); the root entry is `.`. */
export const SUBPATH_ENTRIES = ["core", "jsonschema", "openapi", "asyncapi", "graphapi", "protoapi", "dbapi"] as const
export const ENGINE_ENTRIES = ["jsonschema", "openapi", "asyncapi", "graphapi", "protoapi", "dbapi"] as const
export type EngineEntry = (typeof ENGINE_ENTRIES)[number]

export const COMPARE_FUNCTION: Record<EngineEntry, string> = {
  jsonschema: "compareJsonSchema",
  openapi: "compareOpenApi",
  asyncapi: "compareAsyncApi",
  graphapi: "compareGraphApi",
  protoapi: "compareProtoApi",
  dbapi: "compareDbApi",
}

export const ENGINE_DESCRIPTOR: Record<EngineEntry, string> = {
  jsonschema: "jsonschemaEngine",
  openapi: "openapiEngine",
  asyncapi: "asyncapiEngine",
  graphapi: "graphapiEngine",
  protoapi: "protoapiEngine",
  dbapi: "dbapiEngine",
}

const packageJson = (): { exports: Record<string, unknown> } =>
  JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"))

/**
 * The file `exports` maps an entry to for `import` or `require` (the `default` of the condition, or the string itself).
 * Throws when `exports` has no such entry: a missing subpath is a failure of the package, not of the test.
 */
export const entryFile = (entry: string, mode: "import" | "require"): string => {
  const key = entry === "." ? "." : `./${entry}`
  const target = packageJson().exports[key] as Record<string, unknown> | string | undefined
  if (target === undefined) {
    throw new Error(`package.json "exports" has no "${key}" entry`)
  }
  const condition = typeof target === "string" ? target : (target[mode] as Record<string, string> | string | undefined)
  const file = typeof condition === "string" ? condition : condition?.default
  if (!file) {
    throw new Error(`package.json "exports"["${key}"] has no "${mode}" file`)
  }
  const resolved = path.resolve(ROOT, file)
  if (!fs.existsSync(resolved)) {
    throw new Error(`${file} does not exist: run "pnpm build" first`)
  }
  return resolved
}

/**
 * Whether a dist file is a facade: only re-export statements, that is `import … from` and `export { … }` /
 * `export * from` (ESM), or `require` calls and `exports.x = y.x` assignments (CJS), no code of its own. The bundler
 * writes no source map for a facade, as it maps no `src` line: an entry whose modules are all shared with other
 * entries is one (every entry is, as the root imports them all).
 */
export const isFacade = (code: string): boolean =>
  code
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "")
    .every((line) =>
      /^import (?:(?:\{[^}]*\}|\* as [\w$]+) from )?"[^"]+";$|^export (?:\{[^}]*\}|\*(?: as [\w$]+)?)(?: from "[^"]+")?;$|^const [\w$]+ = require\("[^"]+"\);$|^exports\.[\w$]+ = [\w$.]+;$|^Object\.defineProperty\(exports, Symbol\.toStringTag/.test(
        line,
      ),
    )

/**
 * Runs an ES module script in a fresh `node` process (cwd: the repository root) and returns its stdout. With `-e`,
 * the script's arguments start at `process.argv[1]`.
 */
export const runNode = (script: string, args: string[] = []): string => {
  const result = spawnSync(process.execPath, ["--input-type=module", "-e", script, "--", ...args], {
    cwd: ROOT,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  })
  if (result.status !== 0) {
    throw new Error(`node exited with ${result.status}: ${result.stderr}`)
  }
  return result.stdout
}

/** The folder (or root file) of `src/` a source path belongs to: `core`, `openapi`, `utils`, ...; undefined outside `src/`. */
export const srcFolderOf = (source: string): string | undefined => {
  if (source.includes("node_modules")) {
    return undefined
  }
  const match = /(?:^|\/)src\/(.+)$/.exec(source.split("\\").join("/"))
  if (!match) {
    return undefined
  }
  const [first, ...rest] = match[1].split("/")
  return rest.length === 0 ? first.replace(/\.ts$/, "") : first
}

/** `src/`-relative path of a source path (`openapi/openapi3.schema.ts`), undefined outside `src/`. */
export const srcFileOf = (source: string): string | undefined => {
  if (source.includes("node_modules")) {
    return undefined
  }
  return /(?:^|\/)src\/(.+)$/.exec(source.split("\\").join("/"))?.[1]
}

const ALWAYS_ALLOWED = ["core", "types", "utils", "own"]

const ASYNCAPI_OPENAPI_CLOSURE = /^openapi\/openapi3\.(schema|transform|mapping|utils|profile)\.ts$/

/** Whether a source file (relative to `src/`) may be part of the closure of an entry (T-10 to T-12, D-04, D-05). */
export const isAllowedSource = (entry: string, file: string): boolean => {
  const folder = file.includes("/") ? file.split("/")[0] : file.replace(/\.ts$/, "")
  if (ALWAYS_ALLOWED.includes(folder)) {
    return true
  }
  switch (entry) {
    case "core":
      return false
    case "dbapi":
      return folder === "dbapi"
    case "jsonschema":
      return folder === "jsonSchema"
    case "openapi":
      return folder === "jsonSchema" || folder === "openapi"
    case "asyncapi":
      return folder === "jsonSchema" || folder === "asyncapi" || ASYNCAPI_OPENAPI_CLOSURE.test(file)
    case "graphapi":
      return folder === "jsonSchema" || folder === "graphapi"
    case "protoapi":
      return folder === "jsonSchema" || folder === "protoapi"
    default:
      return false
  }
}
