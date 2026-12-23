import { apiCompare } from "../../src"

// ISSUE-432 (fixed): the result of a `$ref` pair compared at one usage was reused at every other usage of the same
// scope with the classes of the first. A usage in a document with other usages of the same reference must report
// exactly what it reports when it is the only one, whatever the order of the usages.

const sref = { $ref: "#/components/schemas/X" }
const usages: Record<string, (method: string) => Record<string, unknown>> = {
  body: (method) => ({
    [method]: { requestBody: { content: { "application/json": { schema: sref } } }, responses: {} },
  }),
  response: (method) => ({
    [method]: { responses: { 200: { description: "ok", content: { "application/json": { schema: sref } } } } },
  }),
  query: (method) => ({ [method]: { parameters: [{ name: "q", in: "query", schema: sref }], responses: {} } }),
  header: (method) => ({ [method]: { parameters: [{ name: "X-Q", in: "header", schema: sref }], responses: {} } }),
  "read-only property": (method) => ({
    [method]: {
      requestBody: {
        content: {
          "application/json": {
            schema: { type: "object", properties: { p: { ...sref, readOnly: true } } },
          },
        },
      },
      responses: {},
    },
  }),
  negated: (method) => ({
    [method]: {
      requestBody: { content: { "application/json": { schema: { not: sref } } } },
      responses: {},
    },
  }),
}

const changes: Record<string, [unknown, unknown]> = {
  "string -> array": [{ type: "string" }, { type: "array", items: { type: "string" } }],
  "maxLength raised": [
    { type: "string", maxLength: 5 },
    { type: "string", maxLength: 10 },
  ],
  "enum value added": [
    { type: "string", enum: ["a"] },
    { type: "string", enum: ["a", "b"] },
  ],
  "property required": [
    { type: "object", properties: { a: { type: "string" } } },
    { type: "object", required: ["a"], properties: { a: { type: "string" } } },
  ],
}

const doc = (paths: Record<string, unknown>, x: unknown) => ({
  openapi: "3.1.0",
  info: { title: "t", version: "1" },
  paths,
  components: { schemas: { X: x } },
})

const usageDiffs = (paths: Record<string, unknown>, [b, a]: [unknown, unknown], prefix: string) =>
  apiCompare(doc(paths, b), doc(paths, a))
    .diffs.filter((d) => d.path[0] === "paths" && d.path[1] === prefix)
    .map((d) => `${d.action} ${d.type} ${d.path.slice(2).join("/")}`)
    .sort()

describe("a $ref compared at usages of different kinds (ISSUE-432)", () => {
  for (const [change, pair] of Object.entries(changes)) {
    for (const [first, u1] of Object.entries(usages)) {
      for (const [second, u2] of Object.entries(usages)) {
        if (first === second) {
          continue
        }
        it(`${change}: ${first} then ${second}`, () => {
          const alone1 = usageDiffs({ "/a": u1("post") }, pair, "/a")
          const alone2 = usageDiffs({ "/b": u2("put") }, pair, "/b")
          const paths = { "/a": u1("post"), "/b": u2("put") }
          expect(usageDiffs(paths, pair, "/a")).toEqual(alone1)
          expect(usageDiffs(paths, pair, "/b")).toEqual(alone2)
        })
      }
    }
  }
})
