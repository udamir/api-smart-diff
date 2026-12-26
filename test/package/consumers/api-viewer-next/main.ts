// Scratch consumer of the api-viewer-next usage: dynamic root import, `compare`, `objectMappingResolver`, `CompareContext`, `MapKeysResult`.
import { type CompareContext, compare, type MapKeysResult, objectMappingResolver } from "api-smart-diff"

const mapObject = (
  before: Record<string, unknown>,
  after: Record<string, unknown>,
  ctx: CompareContext,
): MapKeysResult<string> => objectMappingResolver(before, after, ctx)
const mapped = mapObject({ a: 1 }, { a: 2 }, {} as CompareContext)

const { apiCompare } = await import("api-smart-diff")

const generic = compare({ a: 1, b: { c: 1 } }, { a: 2, b: { c: 1 }, d: 1 })
const openapi = apiCompare(
  { openapi: "3.1.0", info: { title: "t", version: "1" }, paths: {} },
  { openapi: "3.1.0", info: { title: "t", version: "2" }, paths: {} },
)
console.log(
  JSON.stringify({
    mapped: Object.keys(mapped.mapped).length,
    generic: generic.diffs.length,
    openapi: openapi.diffs.length,
  }),
)
