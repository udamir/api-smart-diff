// Detection of AsyncAPI documents (no compare code: the root `detectSpec` bundles only the detect modules)
import { UnsupportedSpecError } from "../core/errors"
import { markerVersion } from "../utils"

/** An AsyncAPI 2.x or 3.x version. */
export const ASYNCAPI_VERSION_PATTERN = /^[23](\.\d+)*$/

/** The version of a document with the `asyncapi` marker; throws `UnsupportedSpecError` for any version but 2.x / 3.x. */
export const detectAsyncApi = (document: Record<string, unknown>): { version?: string } => {
  const version = markerVersion(document.asyncapi)
  if (version !== undefined && ASYNCAPI_VERSION_PATTERN.test(version)) {
    return { version }
  }
  throw new UnsupportedSpecError(`Unsupported AsyncAPI version: ${String(document.asyncapi)}`, version)
}
