import { apiCompare, detectSpec } from "../../src"
import { createApiCompare } from "../../src/core/engines"
import { openapiEngine } from "../../src/openapi/openapi.engine"

describe("api-smart-diff#004 detection edge cases", () => {
  it("T-04 a non-scalar marker value is named in the unsupported-version message", () => {
    expect(() => detectSpec({ protoapi: { v: 1 } })).toThrow('Unsupported ProtoApi version: {"v":1}')
    expect(() => detectSpec({ dbapi: [1] })).toThrow("Unsupported DBAPI version: [1]")
    expect(() => detectSpec({ openapi: null })).toThrow("Unsupported OpenAPI version: null")
    expect(() => detectSpec({ asyncapi: true })).toThrow("Unsupported AsyncAPI version: true")
    expect(() => detectSpec({ graphapi: {} })).toThrow("Unsupported GraphApi version: [object Object]")
  })

  it("T-03 an unknown forced engine name is a TypeError, never MissingEngineError", () => {
    const document = { openapi: "3.1.0", paths: {} }
    expect(() => apiCompare(document, document, { engine: "nope" as never })).toThrow(TypeError)
    expect(() => createApiCompare([openapiEngine]).apiCompare(document, document, { engine: "nope" as never })).toThrow(
      "Unknown engine: nope",
    )
  })

  it("T-06 a mixed pair names the engine of a document without a version", () => {
    let error: any
    try {
      apiCompare({ type: "object" }, { openapi: "3.0.0" })
    } catch (e) {
      error = e
    }
    expect(error.message).toBe("Cannot compare a jsonschema document with a openapi document")
    expect([error.before, error.after]).toEqual(["jsonschema", "3.0.0"])
    expect(() => apiCompare({ openapi: "3.0.0" }, { type: "object" })).toThrow(
      "Cannot compare a openapi document with a jsonschema document",
    )
  })
})
