import { buildFromProto } from "protoapi"

import { graphapi } from "../helpers"
import type { EngineEntry } from "./helpers"

type Pair = { before: unknown; after: unknown }

const proto = (field: string) =>
  buildFromProto({ "a.proto": `syntax = "proto3"; package p; message M { ${field} }` }).document

/** One before/after pair per engine, each with at least one diff. */
export const PAIRS: Record<EngineEntry, Pair> = {
  openapi: {
    before: {
      openapi: "3.1.0",
      info: { title: "t", version: "1" },
      paths: { "/a": { get: { responses: { "200": { description: "ok" } } } } },
    },
    after: {
      openapi: "3.1.0",
      info: { title: "t", version: "1" },
      paths: { "/a": { get: { responses: { "200": { description: "ok" }, "404": { description: "missing" } } } } },
    },
  },
  asyncapi: {
    before: {
      asyncapi: "2.6.0",
      info: { title: "t", version: "1" },
      channels: { a: { publish: { message: { payload: { type: "string" } } } } },
    },
    after: {
      asyncapi: "2.6.0",
      info: { title: "t", version: "1" },
      channels: { a: { publish: { message: { payload: { type: "number" } } } } },
    },
  },
  jsonschema: {
    before: { type: "object", properties: { a: { type: "string" } } },
    after: { type: "object", properties: { a: { type: "number" } } },
  },
  graphapi: {
    before: graphapi`type Query { a: String }`,
    after: graphapi`type Query { a: String, b: Int }`,
  },
  protoapi: { before: proto("int64 id = 1;"), after: proto("int64 id = 1; string name = 2;") },
  dbapi: {
    before: { dbapi: "0.1.0", tables: { t: { properties: { a: "int" } } } },
    after: { dbapi: "0.1.0", tables: { t: { properties: { a: "bigint" } } } },
  },
}
