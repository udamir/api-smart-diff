// ISSUE-439 (fixed): descriptions name what changed: a path item's path-level parameter list is not an operation, a
// change on the old side of a renamed component names the component by its new key (as the new side does), and an
// added `items` / `additionalProperties` keyword is named with the schema holding it, not with itself (`[]`).

import { load } from "js-yaml"

import { apiCompare } from "../../src"

const describe_ = (before: unknown, after: unknown) =>
  apiCompare(before, after).diffs.map((diff) => `${diff.path.join("/")} | ${diff.description}`)

const header = `openapi: 3.0.3\ninfo: { title: T, version: "1" }\n`

describe("description names", () => {
  describe("path-level parameters of a path item without operations", () => {
    const pets = `  /pets:\n    get:\n      responses: { "200": { description: ok } }\n`
    const withParams =
      pets +
      `  /pets/{id}:\n    parameters:\n      - { name: id, in: path, required: true, schema: { type: string } }\n`

    // ISSUE-445: the list added or removed as a whole is compared with an empty one, so each parameter is reported
    // (and classified) as a request parameter
    it("an added path item with only parameters names the parameters and the path", () => {
      expect(describe_(load(`${header}paths:\n${pets}`), load(`${header}paths:\n${withParams}`))).toEqual([
        "paths//pets/{id}/parameters/0 | [Added] path parameter `id`",
      ])
    })

    it("a removed one too", () => {
      expect(describe_(load(`${header}paths:\n${withParams}`), load(`${header}paths:\n${pets}`))).toEqual([
        "paths//pets/{id}/parameters/0 | [Removed] path parameter `id`",
      ])
    })
  })

  describe("renamed component", () => {
    const doc = (suffix: string, extra: Record<string, unknown>) => {
      const schema = { type: "object", properties: { a: { type: "string" }, ...extra } }
      return {
        openapi: "3.0.3",
        info: { title: "T", version: "1" },
        paths: {
          "/a": {
            post: {
              requestBody: { $ref: `#/components/requestBodies/Body${suffix}` },
              responses: { "200": { $ref: `#/components/responses/Ok${suffix}` } },
            },
          },
        },
        components: {
          schemas: { [`Pet${suffix}`]: schema },
          requestBodies: {
            [`Body${suffix}`]: {
              description: "b",
              content: { "application/json": { schema: { $ref: `#/components/schemas/Pet${suffix}` } } },
            },
          },
          responses: {
            [`Ok${suffix}`]: {
              description: "ok",
              headers: { "X-Rate": { $ref: `#/components/headers/Rate${suffix}` } },
              content: { "application/json": { schema } },
            },
          },
          headers: { [`Rate${suffix}`]: { description: "r", schema } },
        },
      }
    }
    const declarations = (lines: string[]) => lines.filter((line) => line.startsWith("components/"))

    // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
    it("a removal inside it names the new key, as an addition does", () => {
      expect(declarations(describe_(doc("", { b: { type: "string" } }), doc("2", {})))).toEqual([
        "components/schemas | [Renamed] schema component `Pet` to `Pet2`",
        "components/schemas/Pet2/properties/b | [Removed] property `b` in schema component `Pet2` (renamed from `Pet`)",
        "components/requestBodies | [Renamed] request body component `Body` to `Body2`",
        "components/responses | [Renamed] response component `Ok` to `Ok2`",
        "components/responses/Ok2/content/application/json/schema/properties/b | [Removed] property `b` in Response Ok2 (renamed from `Ok`) content (application/json)",
        "components/headers | [Renamed] header component `Rate` to `Rate2`",
        "components/headers/Rate2/schema/properties/b | [Removed] property `b` in header `Rate2` (renamed from `Rate`)",
      ])
      expect(declarations(describe_(doc("", {}), doc("2", { b: { type: "string" } })))).toEqual([
        "components/schemas | [Renamed] schema component `Pet` to `Pet2`",
        "components/schemas/Pet2/properties/b | [Added] property `b` in schema component `Pet2` (renamed from `Pet`)",
        "components/requestBodies | [Renamed] request body component `Body` to `Body2`",
        "components/responses | [Renamed] response component `Ok` to `Ok2`",
        "components/responses/Ok2/content/application/json/schema/properties/b | [Added] property `b` in Response Ok2 (renamed from `Ok`) content (application/json)",
        "components/headers | [Renamed] header component `Rate` to `Rate2`",
        "components/headers/Rate2/schema/properties/b | [Added] property `b` in header `Rate2` (renamed from `Rate`)",
      ])
    })

    it("a removal inside a renamed request body names its new key", () => {
      const body = (suffix: string, extra: Record<string, unknown>) => ({
        openapi: "3.0.3",
        info: { title: "T", version: "1" },
        paths: { "/a": { post: { requestBody: { $ref: `#/components/requestBodies/Body${suffix}` } } } },
        components: {
          requestBodies: {
            [`Body${suffix}`]: {
              description: "b",
              content: {
                "application/json": {
                  schema: { type: "object", properties: { a: { type: "string" }, ...extra } },
                },
              },
            },
          },
        },
      })
      expect(declarations(describe_(body("", { b: { type: "string" } }), body("2", {})))).toEqual([
        "components/requestBodies | [Renamed] request body component `Body` to `Body2`",
        "components/requestBodies/Body2/content/application/json/schema/properties/b | [Removed] property `b` in Request Body `Body2` (renamed from `Body`) content (application/json)",
      ])
    })
  })

  describe("schema keywords holding a schema", () => {
    const parameter = (schema: string) =>
      load(`${header}paths:
  /items:
    get:
      parameters:
        - { name: ids, in: query, schema: ${schema} }
      responses: { "200": { description: ok } }
`)

    it("an added `items` of a parameter schema names the parameter, not `[]`", () => {
      expect(describe_(parameter("{ type: string }"), parameter("{ type: array, items: { type: string } }"))).toEqual([
        "paths//items/get/parameters/0/schema/type | [Replaced] type definition from `string` to `array` in query parameter `ids`",
        "paths//items/get/parameters/0/schema/items | [Added] schema for array items in query parameter `ids`",
      ])
    })

    it.each([
      ["root items", { type: "array" }, { type: "array", items: { type: "string" } }, "[Added] schema for array items"],
      [
        "items of a property",
        { properties: { tags: { type: "array" } } },
        { properties: { tags: { type: "array", items: { type: "string" } } } },
        "[Added] schema for array items to `tags`",
      ],
      [
        "items of items",
        { type: "array", items: { type: "array" } },
        { type: "array", items: { type: "array", items: { type: "string" } } },
        "[Added] schema for array items to `[]`",
      ],
      [
        "a keyword inside items keeps the items target",
        { type: "array", items: { type: "string" } },
        { type: "array", items: { type: "string", maxLength: 3 } },
        "[Added] maxLength validator with value `3` to `[]`",
      ],
      [
        "root additionalProperties",
        { type: "object" },
        { type: "object", additionalProperties: { type: "string" } },
        "[Added] schema for additional properties",
      ],
      [
        "additionalProperties of a property",
        { properties: { m: { type: "object" } } },
        { properties: { m: { type: "object", additionalProperties: { type: "string" } } } },
        "[Added] schema for additional properties to `m`",
      ],
      [
        "tuple item of a property",
        { $schema: "http://json-schema.org/draft-07/schema#", properties: { p: { items: [{ type: "string" }] } } },
        {
          $schema: "http://json-schema.org/draft-07/schema#",
          properties: { p: { items: [{ type: "string" }, { type: "number" }] } },
        },
        "[Added] array item with index `1` to `p`",
      ],
    ])("%s", (_title, before, after, description) => {
      expect(apiCompare(before, after).diffs.map((diff) => diff.description)).toContain(description)
    })

    it("items that became `false` names the schema holding them", () => {
      const descriptions = apiCompare(
        { properties: { tags: { type: "array", items: { type: "string" } } } },
        { properties: { tags: { type: "array", items: false } } },
      ).diffs.map((diff) => diff.description)
      expect(descriptions).toEqual([expect.stringMatching(/^\[Replaced\] schema for array items .* `tags`$/)])
    })
  })
})
