// The public API of api-smart-diff, the package root: the union of the seven entry points (`src/entries/*.ts`, each
// published as a subpath `api-smart-diff/<name>`) plus the all-in-one `apiCompare` and `detectSpec`. Everything else
// in `src/` is internal and may change in any release; internal modules import each other directly, never through
// this file or the entries. The exact lists are pinned by `test/core/public-api.test.ts` and documented in
// `docs/guide/api.md`.

export { apiCompare, detectSpec } from "./api"

export * from "./entries/core"
export * from "./entries/jsonschema"
export * from "./entries/openapi"
export * from "./entries/asyncapi"
export * from "./entries/graphapi"
export * from "./entries/protoapi"
export * from "./entries/dbapi"
