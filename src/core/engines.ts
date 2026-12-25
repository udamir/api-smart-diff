import type { CompareEngineName, CompareOptions, CompareResult, DetectedSpec, EngineDescriptor } from "../types"
import { isObject, markerVersion } from "../utils"
import { MissingEngineError, UnsupportedSpecError } from "./errors"

/** The detect function of an engine (`EngineDescriptor.detect`). */
export type EngineDetector = EngineDescriptor["detect"]

// the specification markers in detection order: the first one present in a document decides its engine, whatever
// the order of the engines passed (`truthy`: the marker counts only with a truthy value). `swagger` has no engine.
const MARKERS: readonly { key: string; engine?: CompareEngineName; truthy: boolean }[] = [
  { key: "openapi", engine: "openapi", truthy: false },
  { key: "swagger", truthy: false },
  { key: "asyncapi", engine: "asyncapi", truthy: false },
  { key: "graphapi", engine: "graphapi", truthy: true },
  { key: "protoapi", engine: "protoapi", truthy: true },
  { key: "dbapi", engine: "dbapi", truthy: true },
]

const ENGINE_NAMES: ReadonlySet<string> = /*#__PURE__*/ new Set<CompareEngineName>([
  "openapi",
  "asyncapi",
  "graphapi",
  "protoapi",
  "dbapi",
  "jsonschema",
])

const detected = (engine: CompareEngineName, { version }: { version?: string }): DetectedSpec =>
  version === undefined ? { engine } : { engine, version }

/**
 * A `detectSpec` over the given detectors: the first specification marker present in a document names its engine
 * (no marker: `jsonschema`); Swagger throws `UnsupportedSpecError`, an engine without a detector `MissingEngineError`.
 */
export const createDetectSpec =
  (detectorOf: (engine: CompareEngineName) => EngineDetector | undefined) =>
  (document: unknown): DetectedSpec => {
    if (isObject(document)) {
      for (const { key, engine, truthy } of MARKERS) {
        if (!(key in document) || (truthy && !document[key])) {
          continue
        }
        const version = markerVersion(document[key])
        if (engine === undefined) {
          throw new UnsupportedSpecError(`Swagger ${String(document[key])} is not supported`, version)
        }
        const detect = detectorOf(engine)
        if (detect === undefined) {
          throw new MissingEngineError(engine, version)
        }
        return detected(engine, detect(document))
      }
    }

    const detect = detectorOf("jsonschema")
    if (detect === undefined) {
      throw new MissingEngineError("jsonschema")
    }
    return detected("jsonschema", isObject(document) ? detect(document) : {})
  }

/**
 * Builds `apiCompare` and `detectSpec` over the given engines: a document is compared with the engine its
 * specification marker names (no marker: JSON Schema), regardless of the order of `engines`. A document whose engine
 * was not passed, or a forced `options.engine` that was not passed, throws `MissingEngineError`. Throws `TypeError`
 * for an unknown or duplicate engine name.
 */
export const createApiCompare = (
  engines: readonly EngineDescriptor[],
): {
  apiCompare(before: unknown, after: unknown, options?: CompareOptions): CompareResult
  detectSpec(document: unknown): DetectedSpec
} => {
  const byName = new Map<CompareEngineName, EngineDescriptor>()
  for (const engine of engines) {
    if (!ENGINE_NAMES.has(engine.name)) {
      throw new TypeError(`Unknown engine: ${String(engine.name)}`)
    }
    if (byName.has(engine.name)) {
      throw new TypeError(`Duplicate engine: ${engine.name}`)
    }
    byName.set(engine.name, engine)
  }

  const engineOf = (name: CompareEngineName, version?: string): EngineDescriptor => {
    const engine = byName.get(name)
    if (engine === undefined) {
      throw new MissingEngineError(name, version)
    }
    return engine
  }

  const detectSpec = createDetectSpec((name) => {
    const engine = byName.get(name)
    return engine && ((document) => engine.detect(document))
  })

  const apiCompare = (before: unknown, after: unknown, options: CompareOptions = {}): CompareResult => {
    if (options.engine) {
      if (!ENGINE_NAMES.has(options.engine)) {
        throw new TypeError(`Unknown engine: ${String(options.engine)}`)
      }
      return engineOf(options.engine).compare(before, after, options)
    }

    const b = detectSpec(before)
    const a = detectSpec(after)
    if (b.engine !== a.engine) {
      throw new UnsupportedSpecError(
        `Cannot compare a ${b.engine} document with a ${a.engine} document`,
        b.version ?? b.engine,
        a.version ?? a.engine,
      )
    }

    return engineOf(b.engine).compare(before, after, options)
  }

  return { apiCompare, detectSpec }
}
