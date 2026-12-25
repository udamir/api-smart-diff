// Detection of OpenAPI documents (no compare code: the root `detectSpec` bundles only the detect modules)
import { UnsupportedSpecError } from "../core/errors"
import { markerVersion } from "../utils"

/** An OpenAPI 3.x version (`openapi: "3.1.0"`, or the YAML number `3.1`). */
export const OPENAPI_VERSION_PATTERN = /^3(\.\d+)*$/

/** The version of a document with the `openapi` marker; throws `UnsupportedSpecError` for any version but 3.x. */
export const detectOpenApi = (document: Record<string, unknown>): { version?: string } => {
  const version = markerVersion(document.openapi)
  if (version !== undefined && OPENAPI_VERSION_PATTERN.test(version)) {
    return { version }
  }
  throw new UnsupportedSpecError(`Unsupported OpenAPI version: ${String(document.openapi)}`, version)
}
