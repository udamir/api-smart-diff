import { pathToFileURL } from "node:url"

import { entryFile, runNode } from "./helpers"

// ESM /core and /openapi plus the CJS builds of the same entries, all in one process
const SCRIPT = `
import { createRequire } from "node:module"
const [coreEsm, openapiEsm, coreCjs, openapiCjs] = process.argv.slice(1)
const esmCore = await import(coreEsm)
const esmOpenapi = await import(openapiEsm)
const require = createRequire(import.meta.url)
const cjsCore = require(coreCjs)
const cjsOpenapi = require(openapiCjs)
const caught = (fn) => { try { fn() } catch (error) { return error } throw new Error("expected a throw") }

// one core per copy: an error thrown through /openapi has the prototype of /core's class
const unsupported = caught(() => esmOpenapi.openapiEngine.detect({ openapi: "4.0.0" }))
const sameCore = Object.getPrototypeOf(unsupported) === esmCore.UnsupportedSpecError.prototype

// a CJS MissingEngineError is an instance of both ESM classes
const missing = caught(() => cjsCore.createApiCompare([]).apiCompare({ openapi: "3.1.0" }, { openapi: "3.1.0" }))
const document = { openapi: "3.1.0", info: { title: "t", version: "1" }, paths: {} }
const changed = { ...document, info: { title: "t", version: "2" } }
const mixed = esmCore.createApiCompare([cjsOpenapi.openapiEngine]).apiCompare(document, changed)
const direct = esmOpenapi.compareOpenApi(document, changed)
console.log(JSON.stringify({
  sameCore,
  missingIsMissing: missing instanceof esmCore.MissingEngineError,
  missingIsUnsupported: missing instanceof esmCore.UnsupportedSpecError,
  missingCode: missing.code,
  mixedEqual: JSON.stringify(mixed) === JSON.stringify(direct),
  mixedDiffs: mixed.diffs.length,
}))
`

describe("api-smart-diff#004 dual load of ESM and CJS", () => {
  it("T-14 one core per copy, and ESM and CJS interoperate", () => {
    const result = JSON.parse(
      runNode(SCRIPT, [
        pathToFileURL(entryFile("core", "import")).href,
        pathToFileURL(entryFile("openapi", "import")).href,
        entryFile("core", "require"),
        entryFile("openapi", "require"),
      ]),
    )
    expect(result).toEqual({
      sameCore: true,
      missingIsMissing: true,
      missingIsUnsupported: true,
      missingCode: "ERR_ASD_MISSING_ENGINE",
      mixedEqual: true,
      mixedDiffs: 1,
    })
  })
})
