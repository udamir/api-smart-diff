import fs from "node:fs"
import path from "node:path"
import YAML from "js-yaml"

export const EXAMPLES_DIR = path.join(import.meta.dirname, "..", "resources", "dbapi", "examples")

const walk = (dir: string): string[] =>
  fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => (entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]))

/**
 * Every `*.yaml` and `*.json` file under `test/resources/dbapi/examples/` (41 files: 39 YAML and 2 JSON, D-32),
 * relative to the examples folder.
 */
export const exampleFiles = (): string[] =>
  walk(EXAMPLES_DIR)
    .filter((file) => file.endsWith(".yaml") || file.endsWith(".json"))
    .map((file) => path.relative(EXAMPLES_DIR, file))
    .sort()

// YAML is a superset of JSON: `YAML.load` reads both
export const loadExampleFile = (relative: string): unknown =>
  YAML.load(fs.readFileSync(path.join(EXAMPLES_DIR, relative), "utf8"))

/** The example files that are whole DBAPI documents (38 of the 41; the rest are `split/` fragments). */
export const exampleDocuments = (): Array<{ name: string; document: Record<string, any> }> =>
  exampleFiles()
    .map((name) => ({ name, document: loadExampleFile(name) as Record<string, any> }))
    .filter(({ document }) => document && typeof document === "object" && "dbapi" in document)

export const loadExample = (name: string): Record<string, any> =>
  loadExampleFile(`${name}/schema.dbapi.yaml`) as Record<string, any>

export const clone = <T>(value: T): T => structuredClone(value)

export const deepFreeze = <T>(value: T): T => {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.freeze(value)
    for (const child of Object.values(value)) deepFreeze(child)
  }
  return value
}

/** A minimal PostgreSQL document with the given top-level members. */
export const pgDoc = (members: Record<string, unknown> = {}): Record<string, any> => ({
  dbapi: "0.1.0",
  database: { type: "postgresql" },
  ...members,
})
