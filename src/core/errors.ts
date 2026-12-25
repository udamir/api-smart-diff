import type { CompareEngineName } from "../types/compare"

const UNSUPPORTED_SPEC = "ERR_ASD_UNSUPPORTED_SPEC"
const MISSING_ENGINE = "ERR_ASD_MISSING_ENGINE"

/** The `code` of the errors thrown by `apiCompare`, `detectSpec` and the engines. */
export type UnsupportedSpecErrorCode = typeof UNSUPPORTED_SPEC | typeof MISSING_ENGINE

const prototypeCheck = Function.prototype[Symbol.hasInstance]

/** An `Error` whose `code` is one of `codes` (an error of another copy of api-smart-diff 2.3 or later). */
const hasCode = (value: unknown, codes: readonly string[]): boolean =>
  value instanceof Error && codes.includes((value as { code?: unknown }).code as string)

/**
 * Thrown by `apiCompare` when the documents are not a supported specification (or two different ones). `code` is
 * `ERR_ASD_UNSUPPORTED_SPEC`; `instanceof UnsupportedSpecError` also matches the errors of another copy of
 * api-smart-diff 2.3 or later (and of the other ESM / CJS instance) by their `code`.
 */
export class UnsupportedSpecError extends Error {
  readonly code: UnsupportedSpecErrorCode = UNSUPPORTED_SPEC

  constructor(
    message: string,
    public readonly before?: string,
    public readonly after?: string,
  ) {
    super(message)
    this.name = "UnsupportedSpecError"
  }

  static override [Symbol.hasInstance](value: unknown): boolean {
    return (
      prototypeCheck.call(this, value) ||
      (this === UnsupportedSpecError && hasCode(value, [UNSUPPORTED_SPEC, MISSING_ENGINE]))
    )
  }
}

/**
 * Thrown by an `apiCompare` of `createApiCompare` for a document whose engine was not passed to it (the root
 * `apiCompare` has every engine and never throws it). `code` is `ERR_ASD_MISSING_ENGINE`, `before` the version of the
 * document.
 */
export class MissingEngineError extends UnsupportedSpecError {
  override readonly code: typeof MISSING_ENGINE = MISSING_ENGINE

  constructor(
    public readonly engine: CompareEngineName,
    version?: string,
  ) {
    super(
      `The ${engine} engine is not loaded: import { ${engine}Engine } from "api-smart-diff/${engine}" and pass it to createApiCompare()`,
      version,
    )
    this.name = "MissingEngineError"
  }

  static override [Symbol.hasInstance](value: unknown): boolean {
    return prototypeCheck.call(this, value) || (this === MissingEngineError && hasCode(value, [MISSING_ENGINE]))
  }
}
