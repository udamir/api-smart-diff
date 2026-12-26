// Scratch consumer of the dbapi-examples usage: `compare` and `compareJsonSchema`.
import { compare, compareJsonSchema } from "api-smart-diff"

const schema = compareJsonSchema(
  { type: "object", properties: { a: { type: "string" } } },
  { type: "object", properties: { a: { type: "number" } } },
)
const generic = compare({ tables: { t: 1 } }, { tables: { t: 2 } })
console.log(JSON.stringify({ schema: schema.diffs.length, generic: generic.diffs.length }))
