import { compareOpenApi } from "../../src"
import { MissingEngineError, UnsupportedSpecError } from "../../src/core/errors"
import { createApiCompare } from "../../src/core/engines"
import { asyncapiEngine } from "../../src/asyncapi/asyncapi.engine"
import { dbapiEngine } from "../../src/dbapi/dbapi.engine"
import { graphapiEngine } from "../../src/graphapi/graphapi.engine"
import { jsonschemaEngine } from "../../src/jsonSchema/jsonschema.engine"
import { openapiEngine } from "../../src/openapi/openapi.engine"
import { protoapiEngine } from "../../src/protoapi/protoapi.engine"
import { ExampleResource, replacePatch } from "../helpers"

const documents = {
  openapi: { openapi: "3.1.0", info: { title: "t", version: "1" }, paths: {} },
  asyncapi: { asyncapi: "2.6.0", info: { title: "t", version: "1" }, channels: {} },
  graphapi: { graphapi: "1.0", queries: {} },
  protoapi: { protoapi: "0.1", services: {} },
  dbapi: { dbapi: "0.1.0", database: { type: "postgresql" }, tables: {} },
} as const

const caught = (fn: () => unknown): any => {
  try {
    fn()
  } catch (error) {
    return error
  }
  throw new Error("expected the call to throw")
}

describe("api-smart-diff#004 createApiCompare", () => {
  it("T-01 a factory with one engine compares its documents like compareOpenApi", () => {
    const petstore = new ExampleResource("petstore.yaml")
    const before = petstore.clone()
    const after = petstore.clone([replacePatch(["info", "version"], "9.9.9")])
    const { apiCompare } = createApiCompare([openapiEngine])

    expect(openapiEngine.compare).toBe(compareOpenApi)
    const result = apiCompare(before, after)
    expect(result.diffs.length).toBeGreaterThan(0)
    expect(result).toEqual(compareOpenApi(before, after))
  })

  it("T-02 a document whose engine was not passed throws MissingEngineError", () => {
    const { apiCompare, detectSpec } = createApiCompare([openapiEngine])
    const cases: [unknown, string][] = [
      [documents.asyncapi, "asyncapi"],
      [documents.graphapi, "graphapi"],
      [documents.protoapi, "protoapi"],
      [documents.dbapi, "dbapi"],
      [{ type: "object" }, "jsonschema"],
      ["a string", "jsonschema"],
    ]
    for (const [document, engine] of cases) {
      for (const run of [() => detectSpec(document), () => apiCompare(document, document)]) {
        const error = caught(run)
        expect(error).toBeInstanceOf(MissingEngineError)
        expect(error).toBeInstanceOf(UnsupportedSpecError)
        expect(error.name).toBe("MissingEngineError")
        expect(error.code).toBe("ERR_ASD_MISSING_ENGINE")
        expect(error.engine).toBe(engine)
        expect(error.message).toContain(`api-smart-diff/${engine === "jsonschema" ? "jsonschema" : engine}`)
      }
    }

    const empty = createApiCompare([])
    const error = caught(() => empty.apiCompare(documents.openapi, documents.openapi))
    expect(error).toBeInstanceOf(MissingEngineError)
    expect(error.engine).toBe("openapi")
    expect(error.before).toBe("3.1.0")
  })

  it("T-03 a forced engine that was not passed throws MissingEngineError", () => {
    const { apiCompare } = createApiCompare([openapiEngine])
    const error = caught(() => apiCompare(documents.openapi, documents.openapi, { engine: "dbapi" }))
    expect(error).toBeInstanceOf(MissingEngineError)
    expect(error.engine).toBe("dbapi")
    expect(error.code).toBe("ERR_ASD_MISSING_ENGINE")
  })

  it("T-05 Swagger is rejected as unsupported, not as a missing engine", () => {
    const { apiCompare, detectSpec } = createApiCompare([dbapiEngine])
    for (const run of [
      () => detectSpec({ swagger: "2.0" }),
      () => apiCompare({ swagger: "2.0" }, { swagger: "2.0" }),
    ]) {
      const error = caught(run)
      expect(error).toBeInstanceOf(UnsupportedSpecError)
      expect(error).not.toBeInstanceOf(MissingEngineError)
      expect(error.message).toBe("Swagger 2.0 is not supported")
    }
  })

  it("T-06 mixed documents: different engines, then a missing engine", () => {
    const both = createApiCompare([openapiEngine, graphapiEngine, jsonschemaEngine])
    const mixed = caught(() => both.apiCompare(documents.openapi, documents.graphapi))
    expect(mixed).toBeInstanceOf(UnsupportedSpecError)
    expect(mixed).not.toBeInstanceOf(MissingEngineError)
    expect(mixed.message).toBe("Cannot compare a openapi document with a graphapi document")

    const onlyOpenApi = createApiCompare([openapiEngine])
    const missing = caught(() => onlyOpenApi.apiCompare(documents.openapi, documents.graphapi))
    expect(missing).toBeInstanceOf(MissingEngineError)
    expect(missing.engine).toBe("graphapi")
  })

  it("T-01 detectSpec of the factory reports engine and version of passed engines", () => {
    const { detectSpec } = createApiCompare([openapiEngine, asyncapiEngine, protoapiEngine, jsonschemaEngine])
    expect(detectSpec(documents.openapi)).toEqual({ engine: "openapi", version: "3.1.0" })
    expect(detectSpec(documents.asyncapi)).toEqual({ engine: "asyncapi", version: "2.6.0" })
    expect(detectSpec({ type: "object" })).toEqual({ engine: "jsonschema" })
  })

  it("T-02 createApiCompare rejects a duplicate or unknown descriptor with TypeError", () => {
    expect(() => createApiCompare([openapiEngine, openapiEngine])).toThrow(TypeError)
    expect(() => createApiCompare([{ ...openapiEngine, name: "nope" as never }])).toThrow(TypeError)
  })
})
