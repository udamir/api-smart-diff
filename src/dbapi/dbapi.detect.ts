// Detection of DBAPI documents (no compare code: the root `detectSpec` bundles only the detect modules)
import { UnsupportedSpecError } from "../core/errors"
import { markerVersion } from "../utils"

/** Format versions the engine compares: DBAPI 0.1 (`0.1`, the YAML number, or `0.1.<patch>`). */
export const DBAPI_VERSION_PATTERN = /^0\.1(\.\d+)?$/

/** The version of a document with a truthy `dbapi` marker; throws `UnsupportedSpecError` for any version but 0.1.x. */
export const detectDbApi = (document: Record<string, unknown>): { version?: string } => {
  const version = markerVersion(document.dbapi)
  if (version !== undefined && DBAPI_VERSION_PATTERN.test(version)) {
    return { version }
  }
  throw new UnsupportedSpecError(`Unsupported DBAPI version: ${version ?? JSON.stringify(document.dbapi)}`, version)
}
