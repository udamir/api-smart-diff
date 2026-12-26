import { MissingEngineError, UnsupportedSpecError } from "../../src/core/errors"

const UNSUPPORTED = "ERR_ASD_UNSUPPORTED_SPEC"
const MISSING = "ERR_ASD_MISSING_ENGINE"

describe("api-smart-diff#004 errors", () => {
  it("T-07 errors carry stable codes and keep their names", () => {
    const unsupported = new UnsupportedSpecError("x", "1", "2")
    const missing = new MissingEngineError("graphapi", "1.0")

    expect((unsupported as any).code).toBe(UNSUPPORTED)
    expect(unsupported.name).toBe("UnsupportedSpecError")
    expect((missing as any).code).toBe(MISSING)
    expect(missing.name).toBe("MissingEngineError")
    expect(missing.engine).toBe("graphapi")
    expect(missing.before).toBe("1.0")
    expect(missing.message).toBe(
      'The graphapi engine is not loaded: import { graphapiEngine } from "api-smart-diff/graphapi" and pass it to createApiCompare()',
    )
    expect(missing).toBeInstanceOf(UnsupportedSpecError)
    expect(unsupported).not.toBeInstanceOf(MissingEngineError)
  })

  it("T-07 errors from a second module instance match by code", async () => {
    vi.resetModules()
    const other = await import("../../src/core/errors")
    expect(other.UnsupportedSpecError).not.toBe(UnsupportedSpecError)

    const foreignUnsupported = new other.UnsupportedSpecError("x")
    const foreignMissing = new other.MissingEngineError("dbapi")

    expect(foreignUnsupported).toBeInstanceOf(UnsupportedSpecError)
    expect(foreignMissing).toBeInstanceOf(MissingEngineError)
    expect(foreignMissing).toBeInstanceOf(UnsupportedSpecError)
    expect(new MissingEngineError("dbapi")).toBeInstanceOf(other.UnsupportedSpecError)
    expect(foreignUnsupported).not.toBeInstanceOf(MissingEngineError)
  })

  it("T-07 a user subclass matches only by prototype; a plain object matches neither class", () => {
    class UserError extends Error {
      code = "ERR_USER"
    }
    class UserSpecError extends UnsupportedSpecError {}

    expect(new UserError("x")).not.toBeInstanceOf(UnsupportedSpecError)
    expect(new UserSpecError("x")).toBeInstanceOf(UnsupportedSpecError)
    expect(new UserSpecError("x")).not.toBeInstanceOf(MissingEngineError)
    expect(new UnsupportedSpecError("x")).not.toBeInstanceOf(UserSpecError)

    const plain = { code: UNSUPPORTED, message: "x" }
    expect(plain).not.toBeInstanceOf(UnsupportedSpecError)
    expect(plain).not.toBeInstanceOf(MissingEngineError)
    expect({ code: MISSING }).not.toBeInstanceOf(MissingEngineError)
    expect(null).not.toBeInstanceOf(UnsupportedSpecError)
  })

  it("T-07 an Error carrying a code of the other class matches only where the design says", () => {
    const foreignMissingLike = Object.assign(new Error("x"), { code: MISSING })
    const foreignUnsupportedLike = Object.assign(new Error("x"), { code: UNSUPPORTED })

    expect(foreignMissingLike).toBeInstanceOf(UnsupportedSpecError)
    expect(foreignMissingLike).toBeInstanceOf(MissingEngineError)
    expect(foreignUnsupportedLike).toBeInstanceOf(UnsupportedSpecError)
    expect(foreignUnsupportedLike).not.toBeInstanceOf(MissingEngineError)
  })
})
