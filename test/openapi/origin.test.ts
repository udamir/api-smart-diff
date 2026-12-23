// ISSUE-438 (fixed): a diff reported at a location that exists in neither input (a path-level parameter compared inside
// an operation, an `additionalOperations` entry compared as its method key, a change inside a renamed component) has
// `origin` pointing at the declaration in the documents.

import { apiCompare } from "../../src"
import type { Diff } from "../../src"
import { load } from "js-yaml"

const at = (diff: Diff) => diff.path.join("/")
const originOf = (diff: Diff) =>
  diff.origin && { before: diff.origin.before.join("/"), after: diff.origin.after.join("/") }
const report = (before: unknown, after: unknown) =>
  apiCompare(before, after).diffs.map((diff) => ({ at: at(diff), action: diff.action, origin: originOf(diff) }))

const header = `openapi: 3.0.3\ninfo: { title: T, version: "1" }\n`

describe("origin of locations that exist in neither input", () => {
  const pathLevel = (type: string, operations: string) =>
    load(`${header}paths:
  /users/{id}:
    parameters:
      - { name: id, in: path, required: true, schema: { type: string } }
      - { name: tenant, in: query, schema: { type: ${type} } }
${operations}`)

  it("a path-level parameter compared inside each operation points at its path-level declaration", () => {
    const operations = `    get:
      parameters:
        - { name: verbose, in: query, schema: { type: boolean } }
      responses: { "200": { description: ok } }
    post:
      responses: { "200": { description: ok } }
`
    const declared = {
      before: "paths//users/{id}/parameters/1/schema/type",
      after: "paths//users/{id}/parameters/1/schema/type",
    }
    expect(report(pathLevel("string", operations), pathLevel("integer", operations))).toEqual([
      { at: "paths//users/{id}/get/parameters/2/schema/type", action: "replace", origin: declared },
      { at: "paths//users/{id}/post/parameters/1/schema/type", action: "replace", origin: declared },
    ])
  })

  it("a parameter overridden by the operation has no path-level origin", () => {
    const operations = (type: string) => `    get:
      parameters:
        - { name: tenant, in: query, schema: { type: ${type} } }
      responses: { "200": { description: ok } }
`
    expect(report(pathLevel("string", operations("string")), pathLevel("string", operations("integer")))).toEqual([
      { at: "paths//users/{id}/get/parameters/0/schema/type", action: "replace", origin: undefined },
    ])
  })

  it("a parameter moved from the path level into the operation points at the path level on the before side", () => {
    const before = pathLevel("string", `    get:\n      responses: { "200": { description: ok } }\n`)
    const after = load(`${header}paths:
  /users/{id}:
    parameters:
      - { name: id, in: path, required: true, schema: { type: string } }
    get:
      parameters:
        - { name: tenant, in: query, schema: { type: integer } }
      responses: { "200": { description: ok } }
`)
    expect(report(before, after)).toEqual([
      {
        at: "paths//users/{id}/get/parameters/1/schema/type",
        action: "replace",
        origin: {
          before: "paths//users/{id}/parameters/1/schema/type",
          after: "paths//users/{id}/get/parameters/0/schema/type",
        },
      },
    ])
  })

  it("a path-level parameter through a `$ref` points at the referenced component", () => {
    const doc = (type: string) =>
      load(`${header}paths:
  /users:
    parameters:
      - { $ref: "#/components/parameters/Tenant" }
    get:
      responses: { "200": { description: ok } }
components:
  parameters:
    Tenant: { name: tenant, in: query, schema: { type: ${type} } }
`)
    const declared = {
      before: "components/parameters/Tenant/schema/type",
      after: "components/parameters/Tenant/schema/type",
    }
    expect(report(doc("string"), doc("integer"))).toEqual([
      { at: "paths//users/get/parameters/0/schema/type", action: "replace", origin: declared },
      { at: "components/parameters/Tenant/schema/type", action: "replace", origin: undefined },
    ])
  })

  it("a parameter of a referenced path item points at the path-level declaration in the component", () => {
    const doc = (type: string) =>
      load(`openapi: 3.1.0
info: { title: T, version: "1" }
paths:
  /users/{id}: { $ref: "#/components/pathItems/User" }
components:
  pathItems:
    User:
      parameters:
        - { name: id, in: path, required: true, schema: { type: ${type} } }
      get:
        responses: { "200": { description: ok } }
`)
    const declared = {
      before: "components/pathItems/User/parameters/0/schema/type",
      after: "components/pathItems/User/parameters/0/schema/type",
    }
    expect(report(doc("string"), doc("integer"))).toEqual([
      { at: "paths//users/{id}/get/parameters/0/schema/type", action: "replace", origin: declared },
      { at: "components/pathItems/User/get/parameters/0/schema/type", action: "replace", origin: declared },
    ])
  })

  it("an `additionalOperations` entry compared as its method key points at the entry", () => {
    const doc = (type: string) =>
      load(`openapi: 3.2.0
info: { title: T, version: "1" }
paths:
  /search:
    additionalOperations:
      QUERY:
        parameters:
          - { name: q, in: query, schema: { type: ${type} } }
        responses: { "200": { description: ok } }
`)
    const declared = {
      before: "paths//search/additionalOperations/QUERY/parameters/0/schema/type",
      after: "paths//search/additionalOperations/QUERY/parameters/0/schema/type",
    }
    expect(report(doc("string"), doc("integer"))).toEqual([
      { at: "paths//search/query/parameters/0/schema/type", action: "replace", origin: declared },
    ])
  })

  describe("renamed component", () => {
    const doc = (name: string, required: string) =>
      load(`${header}paths:
  /pets:
    post:
      requestBody:
        content:
          application/json:
            schema: { $ref: "#/components/schemas/${name}" }
      responses: { "200": { description: ok } }
components:
  schemas:
    ${name}: { type: object, required: [${required}], properties: { name: { type: string }, tag: { type: string } } }
`)
    const renamed = { before: "components/schemas/Pet/required/1", after: "components/schemas/Animal/required/1" }

    it("a change inside it has the new key in `origin.after`, as at its usage", () => {
      expect(report(doc("Pet", "name"), doc("Animal", "name, tag"))).toEqual([
        {
          at: "paths//pets/post/requestBody/content/application/json/schema/required/1",
          action: "add",
          origin: renamed,
        },
        { at: "components/schemas", action: "rename", origin: undefined },
        // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
        { at: "components/schemas/Animal/required/1", action: "add", origin: renamed },
      ])
    })

    it("a removal inside it too", () => {
      expect(report(doc("Pet", "name, tag"), doc("Animal", "name"))).toEqual([
        {
          at: "paths//pets/post/requestBody/content/application/json/schema/required/1",
          action: "remove",
          origin: renamed,
        },
        { at: "components/schemas", action: "rename", origin: undefined },
        // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
        { at: "components/schemas/Animal/required/1", action: "remove", origin: renamed },
      ])
    })

    it("a component that is not renamed has no origin at its declaration", () => {
      expect(report(doc("Pet", "name"), doc("Pet", "name, tag"))).toEqual([
        {
          at: "paths//pets/post/requestBody/content/application/json/schema/required/1",
          action: "add",
          origin: { before: "components/schemas/Pet/required/1", after: "components/schemas/Pet/required/1" },
        },
        { at: "components/schemas/Pet/required/1", action: "add", origin: undefined },
      ])
    })
  })
})
