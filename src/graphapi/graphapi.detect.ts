// Detection of GraphApi documents (no compare code: the root `detectSpec` bundles only the detect modules)
import { UnsupportedSpecError } from "../core/errors"
import { markerVersion } from "../utils"

/** A GraphApi 1.x version (`graphapi: "1.0"`, written by gqlapi 0.6 and later). */
export const GRAPHAPI_VERSION_PATTERN = /^1(\.\d+)*$/

/** A GraphApi 0.x version (0.1.2, written by gqlapi 0.5 and earlier): no longer supported. */
export const LEGACY_GRAPHAPI_VERSION_PATTERN = /^0\.\d+(\.\d+)*$/

/** The message of the error for a GraphApi 0.x document (`version` absent: a document without a `graphapi` field). */
export const legacyGraphApiMessage = (version?: string) =>
  `GraphApi ${version ?? "0.1.2"} is not supported${version === undefined ? " (the document has no `graphapi` field)" : ""}: convert the GraphQL SDL with gqlapi 0.6 or later, which writes GraphApi 1.0`

/** The version of a document with a truthy `graphapi` marker; throws `UnsupportedSpecError` for any version but 1.x. */
export const detectGraphApi = (document: Record<string, unknown>): { version?: string } => {
  const version = markerVersion(document.graphapi)
  if (version !== undefined && GRAPHAPI_VERSION_PATTERN.test(version)) {
    return { version }
  }
  if (version !== undefined && LEGACY_GRAPHAPI_VERSION_PATTERN.test(version)) {
    throw new UnsupportedSpecError(legacyGraphApiMessage(version), version)
  }
  throw new UnsupportedSpecError(`Unsupported GraphApi version: ${String(document.graphapi)}`, version)
}
