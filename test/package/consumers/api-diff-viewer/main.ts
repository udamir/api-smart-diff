// Scratch consumer of the aspec-next/api-diff-viewer usage: `apiCompare`, `DiffAction`, result types.
import { apiCompare, DiffAction, type CompareResult, type Diff } from "api-smart-diff"

const result: CompareResult = apiCompare(
  {
    openapi: "3.1.0",
    info: { title: "t", version: "1" },
    paths: { "/a": { get: { responses: { "200": { description: "ok" } } } } },
  },
  {
    openapi: "3.1.0",
    info: { title: "t", version: "1" },
    paths: { "/a": { get: { responses: { "200": { description: "ok" }, "404": { description: "x" } } } } },
  },
)
const added = result.diffs.filter((diff: Diff) => diff.action === DiffAction.add)
console.log(JSON.stringify({ diffs: result.diffs.length, added: added.length }))
