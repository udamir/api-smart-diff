import fs from "node:fs"
import path from "node:path"

import { apiCompare, compareDbApi, detectSpec, UnsupportedSpecError } from "../../src"
import { loadExample, pgDoc } from "./helpers"

describe("dbapi engine: detection, dispatch, rejection, dependencies", () => {
  it("T-01 detects dbapi 0.1.x documents", () => {
    expect(detectSpec({ dbapi: "0.1.0" })).toEqual({ engine: "dbapi", version: "0.1.0" })
    expect(detectSpec({ dbapi: 0.1 })).toEqual({ engine: "dbapi", version: "0.1" })
    expect(detectSpec({ dbapi: "0.1.3", tables: {} })).toEqual({ engine: "dbapi", version: "0.1.3" })
  })

  it("T-02 apiCompare dispatches to compareDbApi and options.engine forces it", () => {
    const before = loadExample("postgresql")
    const after = structuredClone(before)
    after.tables.customers.properties.email = "varchar(80)"

    const direct = compareDbApi(before, after)
    expect(direct.diffs.length).toBeGreaterThan(0)
    expect(apiCompare(before, after)).toEqual(direct)

    // forced: a document without the marker is compared by the dbapi engine
    const plainBefore = { tables: { t: { properties: { a: "int" } } } }
    const plainAfter = { tables: { t: { properties: { a: "bigint" } } } }
    const forced = apiCompare(plainBefore, plainAfter, { engine: "dbapi" })
    expect(forced.diffs.length).toBeGreaterThan(0)
    expect(forced.diffs[0].path[0]).toBe("tables")
    expect(forced.diffs[0].description).toContain("a")
  })

  it.each(["0.2.0", "0.4.0", "1.0"])("T-03 rejects dbapi version %s", (version) => {
    expect(() => detectSpec({ dbapi: version })).toThrow(UnsupportedSpecError)
    expect(() => apiCompare({ dbapi: version }, { dbapi: version })).toThrow(UnsupportedSpecError)
  })

  it("T-03 rejects mixed specifications and mixed dbapi versions", () => {
    expect(() =>
      apiCompare(pgDoc({ tables: {} }), { openapi: "3.1.0", info: { title: "t", version: "1" }, paths: {} }),
    ).toThrow(UnsupportedSpecError)
    expect(() => compareDbApi({ dbapi: "0.1.0" }, { dbapi: "0.2.0" })).toThrow(UnsupportedSpecError)
    expect(() => compareDbApi({ dbapi: "0.2.0" }, { dbapi: "0.1.0" })).toThrow(UnsupportedSpecError)
  })

  it("T-84 runtime dependencies are exactly allof-merge and json-crawl; @dbapi/tools is a devDependency only", () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "..", "..", "package.json"), "utf8"))
    expect(Object.keys(pkg.dependencies).sort()).toEqual(["allof-merge", "json-crawl"])
    expect(Object.keys(pkg.devDependencies)).toContain("@dbapi/tools")
    expect(Object.keys(pkg.dependencies)).not.toContain("@dbapi/tools")
    expect(Object.keys(pkg.peerDependencies ?? {})).not.toContain("@dbapi/tools")
    expect(Object.keys(pkg.optionalDependencies ?? {})).not.toContain("@dbapi/tools")
  })
})
