// Detection of ProtoApi documents (no compare code: the root `detectSpec` bundles only the detect modules)
import { UnsupportedSpecError } from "../core/errors"
import { markerVersion } from "../utils"

/** Value of the `protoapi` field accepted by `detectSpec`: `0.<minor>` with an optional patch (DG-40). */
export const PROTOAPI_VERSION_PATTERN = /^0\.\d+(\.\d+)?$/

/** The version of a document with a truthy `protoapi` marker; throws `UnsupportedSpecError` for an unknown version. */
export const detectProtoApi = (document: Record<string, unknown>): { version?: string } => {
  const version = markerVersion(document.protoapi)
  if (version !== undefined && PROTOAPI_VERSION_PATTERN.test(version)) {
    return { version }
  }
  throw new UnsupportedSpecError(
    `Unsupported ProtoApi version: ${version ?? JSON.stringify(document.protoapi)}`,
    version,
  )
}
