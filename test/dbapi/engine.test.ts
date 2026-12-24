import fs from "node:fs"
import path from "node:path"

import { apiCompare, compareDbApi, dbApiRules, detectSpec, UnsupportedSpecError } from "../../src"
import type { CompareRules } from "../../src"
import { annotation, breaking, nonBreaking, risky } from "../../src"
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

describe("dbapi engine: provider groups (T-04, D-10)", () => {
  const withDatabase = (database: unknown, extra: Record<string, unknown> = {}) => ({
    dbapi: "0.1.0",
    ...(database === undefined ? {} : { database }),
    tables: { t: { properties: { id: "int" } } },
    ...extra,
  })

  it("T-04 postgresql against mongodb throws UnsupportedSpecError", () => {
    expect(() => compareDbApi(withDatabase({ type: "postgresql" }), withDatabase({ type: "mongodb" }))).toThrow(
      UnsupportedSpecError,
    )
  })

  it("T-04 postgresql to supabase is one risky diff at /database/type", () => {
    const result = compareDbApi(withDatabase({ type: "postgresql" }), withDatabase({ type: "supabase" }))
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ type: risky, action: "replace", path: ["database", "type"] })
    expect(result.diffs[0].description).toContain("PostgreSQL")
  })

  it("T-04 database.version 16 to 17 is one non-breaking diff", () => {
    const result = compareDbApi(
      withDatabase({ type: "postgresql", version: "16" }),
      withDatabase({ type: "postgresql", version: "17" }),
    )
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ type: nonBreaking, path: ["database", "version"] })
  })

  it("T-04 info.title changed is an annotation", () => {
    const result = compareDbApi(
      withDatabase({ type: "postgresql" }, { info: { title: "A", version: "1" } }),
      withDatabase({ type: "postgresql" }, { info: { title: "B", version: "1" } }),
    )
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ type: annotation, path: ["info", "title"] })
  })

  it("T-04 a document without database compares with the generic model: a type change is risky (unknown relation)", () => {
    const doc = (type: string) => withDatabase(undefined, { tables: { t: { properties: { id: type } } } })
    const result = compareDbApi(doc("int"), doc("bigint"))
    expect(result.errors).toBeUndefined()
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ type: risky, action: "replace" })
    expect(result.diffs[0].path).toEqual(["tables", "t", "properties", "id", "type"])
  })
})

describe("dbapi engine: database-level names (T-91, D-38)", () => {
  const doc = (database: Record<string, unknown>, tables: Record<string, unknown>) => ({
    dbapi: "0.1.0",
    database: { type: "postgresql", ...database },
    tables,
  })
  const plain = { orders: { properties: { id: "int" } } }

  it("T-91 database.name changed is breaking", () => {
    const result = compareDbApi(doc({ name: "a" }, plain), doc({ name: "b" }, plain))
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ type: breaking, path: ["database", "name"] })
  })

  it("T-91 database.catalog changed is breaking", () => {
    const result = compareDbApi(doc({ catalog: "a" }, plain), doc({ catalog: "b" }, plain))
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ type: breaking, path: ["database", "catalog"] })
  })

  it("T-91 defaultNamespace changed with a table that has no own namespace is breaking", () => {
    const result = compareDbApi(doc({ defaultNamespace: "a" }, plain), doc({ defaultNamespace: "b" }, plain))
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ type: breaking, path: ["database", "defaultNamespace"] })
  })

  it("T-91 defaultNamespace changed with every table qualified is non-breaking", () => {
    const qualified = { orders: { namespace: "s", properties: { id: "int" } } }
    const result = compareDbApi(doc({ defaultNamespace: "a" }, qualified), doc({ defaultNamespace: "b" }, qualified))
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ type: nonBreaking, path: ["database", "defaultNamespace"] })
  })

  it("T-91 defaultNamespace changed with a namespaces declaration and every table qualified is non-breaking", () => {
    const qualified = { orders: { namespace: "s", properties: { id: "int" } } }
    const before = { ...doc({ defaultNamespace: "a" }, qualified), namespaces: { s: {} } }
    const after = { ...doc({ defaultNamespace: "b" }, qualified), namespaces: { s: {} } }
    const result = compareDbApi(before, after)
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ type: nonBreaking, path: ["database", "defaultNamespace"] })
  })

  it("T-91 defaultNamespace changed with a namespaces declaration and an unqualified table is breaking", () => {
    const mixed = { orders: { namespace: "s", properties: { id: "int" } }, items: { properties: { id: "int" } } }
    const before = { ...doc({ defaultNamespace: "a" }, mixed), namespaces: { s: {} } }
    const after = { ...doc({ defaultNamespace: "b" }, mixed), namespaces: { s: {} } }
    const result = compareDbApi(before, after)
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ type: breaking, path: ["database", "defaultNamespace"] })
  })

  it("T-91 encoding and collation changed are risky", () => {
    const encoding = compareDbApi(doc({ encoding: "UTF8" }, plain), doc({ encoding: "LATIN1" }, plain))
    expect(encoding.diffs).toHaveLength(1)
    expect(encoding.diffs[0]).toMatchObject({ type: risky, path: ["database", "encoding"] })
    const collation = compareDbApi(doc({ collation: "C" }, plain), doc({ collation: "en_US" }, plain))
    expect(collation.diffs).toHaveLength(1)
    expect(collation.diffs[0]).toMatchObject({ type: risky, path: ["database", "collation"] })
  })
})

// final review F4 (D-18, D-28): a sub-node compared with a `SourceContext` reads the type declarations and the
// effective language of its document roots
describe("dbapi engine: sub-node comparison with a SourceContext", () => {
  const root = dbApiRules() as Record<string, any>
  // the rules of the `tables` map, with the root hooks (type pointers and renames) a sub-node comparison needs
  const tablesRules = {
    ...root["/tables"],
    stringReference: root.stringReference,
    referenceRenames: root.referenceRenames,
  }
  const compareTables = (before: any, after: any) =>
    compareDbApi(
      before.tables,
      after.tables,
      { rules: tablesRules as CompareRules },
      { before: { source: before, jsonPath: ["tables"] }, after: { source: after, jsonPath: ["tables"] } },
    )

  it("an enum changed in the root is reported at its usage inside the compared tables", () => {
    const doc = (labels: string[]) =>
      pgDoc({ enums: { e: labels }, tables: { t: { properties: { id: "int", s: "#/enums/e" } } } })
    const { diffs } = compareTables(doc(["a"]), doc(["a", "b"]))
    expect(diffs.map((d) => `${d.type} ${d.action} ${d.path.join("/")}`)).toEqual([
      `${nonBreaking} add tables/t/properties/s/type/enum/1`,
    ])
  })

  it("a database language changed in the root is reported at every expression of the compared tables", () => {
    const doc = (language: string) => ({
      ...pgDoc({ tables: { t: { properties: { id: "int" }, checks: ["id > 0"] } } }),
      database: { type: "postgresql", language },
    })
    const { diffs } = compareTables(doc("sql"), doc("plpgsql"))
    expect(diffs.map((d) => `${d.type} ${d.path.join("/")}`)).toEqual([`${risky} tables/t/checks/0/$check/language`])
  })
})
