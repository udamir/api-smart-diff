import { breaking, nonBreaking, unclassified } from "../../../src"
import { type CompatCase, runCases } from "../../helpers/compat"

// Structural preconditions no other case table has: parameters, request bodies and headers reached through a chain of
// `$ref`s or through an external document, at path level and at operation level.

const info = { title: "compat", version: "1.0.0" }
const ok = { 200: { description: "ok" } }
const oas = (paths: Record<string, unknown>, components: Record<string, unknown> = {}, openapi = "3.0.3") => ({
  openapi,
  info,
  paths,
  ...(Object.keys(components).length ? { components } : {}),
})
const pref = (name: string) => ({ $ref: `#/components/parameters/${name}` })
const ext = (name: string) => ({ $ref: `common.yaml#/parameters/${name}` })
const limitBase = (type = "integer") => ({ name: "limit", in: "query", required: true, schema: { type } })
const idBase = { name: "id", in: "path", required: true, schema: { type: "string" } }
const aBase = { name: "a", in: "query", schema: { type: "string" } }
const bBase = { name: "b", in: "query", required: true, schema: { type: "integer" } }
// every parameter declared behind one more reference (`Limit` -> `LimitBase`)
const chained = (limitType = "integer") => ({
  parameters: {
    Id: pref("IdBase"),
    IdBase: idBase,
    Limit: pref("LimitBase"),
    LimitBase: limitBase(limitType),
    Trace: pref("TraceBase"),
    TraceBase: { name: "X-Trace", in: "header", schema: { type: "string" } },
    A: pref("ABase"),
    ABase: aBase,
    B: pref("BBase"),
    BBase: bBase,
  },
})
const pathItem = (pathParams: unknown[] | undefined, opParams: unknown[]) => ({
  "/users/{id}": {
    ...(pathParams ? { parameters: pathParams } : {}),
    get: { parameters: opParams, responses: ok },
  },
})
const USERS = "paths/~1users~1{id}"
const common = { parameters: { Id: idBase, Limit: limitBase(), A: aBase, B: bBase } }
const externalSources = { before: { "common.yaml": common }, after: { "common.yaml": common } }

const cases: CompatCase[] = [
  // ISSUE-431 (fixed): a parameter, request body or header reached through a chain of references (or an external
  // document) was identified and classified as written: `in` and `name` read from the reference object itself
  {
    kind: "doc",
    id: "OAS-RCH-001",
    title: "path-level parameter behind a reference chain changes type; the operation has a chained parameter",
    before: "/users/{id} parameters [$ref Limit -> LimitBase (limit integer)], GET parameters [$ref Id -> IdBase]",
    after: "LimitBase schema type string",
    rationale:
      "the operation inherits `limit` from the path item (its own parameter is `id`): the type change is reported at the operation and at the declaration; on the wire every integer is a string, so callers keep working",
    annotation: "names `limit` at the operation and at the declaration",
    sources: [{ tool: "asd", ref: "temp/logic-audit P01a" }],
    docs: [
      oas(pathItem([pref("Limit")], [pref("Id")]), chained()),
      oas(pathItem([pref("Limit")], [pref("Id")]), chained("string")),
    ],
    // POLICY-162 (owner decision Q3): a query parameter is read on the wire, where every integer text is a string:
    // integer -> string is non-breaking at the operation and at the declaration (the former expectation was breaking)
    expect: [
      { at: `${USERS}/get/parameters/1/schema/type`, action: "replace", type: nonBreaking, mentions: ["`limit`"] },
      {
        at: "components/parameters/LimitBase/schema/type",
        action: "replace",
        type: nonBreaking,
        mentions: ["`limit`"],
      },
    ],
  },
  {
    kind: "doc",
    id: "OAS-RCH-002",
    title: "required path-level parameter added through a reference chain or an external reference",
    before: "/users/{id} parameters [$ref Trace] (or none), GET parameters [$ref Id] (chained or external)",
    after: "path-level parameters gain $ref Limit (required query parameter limit)",
    rationale: "existing callers do not send `limit` and are rejected",
    annotation: "names the added query parameter `limit`",
    sources: [{ tool: "asd", ref: "temp/logic-audit P01b, P09b" }],
    compareOptions: { externalSources },
    docs: {
      chain: [
        oas(pathItem([pref("Trace")], [pref("Id")]), chained()),
        oas(pathItem([pref("Trace"), pref("Limit")], [pref("Id")]), chained()),
      ],
      external: [oas(pathItem([], [ext("Id")])), oas(pathItem([ext("Limit")], [ext("Id")]))],
    },
    expect: {
      chain: [{ at: `${USERS}/get/parameters/2`, action: "add", type: breaking, mentions: ["`limit`"] }],
      external: [{ at: `${USERS}/get/parameters/1`, action: "add", type: breaking, mentions: ["`limit`"] }],
    },
  },
  {
    kind: "doc",
    id: "OAS-RCH-003",
    title: "operation parameters behind reference chains or external references reordered",
    before: "GET parameters [$ref A, $ref B] (chained or external)",
    after: "GET parameters [$ref B, $ref A]",
    rationale: "parameters are identified by `in` and `name`: the order carries no meaning",
    annotation: "no diff",
    sources: [{ tool: "asd", ref: "temp/logic-audit P01c, P09c" }],
    compareOptions: { externalSources },
    docs: {
      chain: [
        oas(pathItem(undefined, [pref("A"), pref("B")]), chained()),
        oas(pathItem(undefined, [pref("B"), pref("A")]), chained()),
      ],
      external: [
        oas(pathItem(undefined, [ext("Id"), ext("Limit")])),
        oas(pathItem(undefined, [ext("Limit"), ext("Id")])),
      ],
      "path-level": [
        oas(pathItem([pref("A"), pref("B")], [pref("Id")]), chained()),
        oas(pathItem([pref("B"), pref("A")], [pref("Id")]), chained()),
      ],
    },
    expect: { chain: [], external: [], "path-level": [] },
  },
  {
    kind: "doc",
    id: "OAS-RCH-004",
    title: "an optional chained parameter replaced by a different required chained parameter",
    before: "GET parameters [$ref A -> ABase (a, optional)]",
    after: "GET parameters [$ref B -> BBase (b, required)]",
    rationale: "two different parameters: `a` is no longer accepted, `b` must now be sent",
    annotation: "names the removed `a` and the added `b`",
    sources: [{ tool: "asd", ref: "temp/logic-audit P01d" }],
    docs: [oas(pathItem(undefined, [pref("A")]), chained()), oas(pathItem(undefined, [pref("B")]), chained())],
    expect: [
      { at: `${USERS}/get/parameters/0`, action: "remove", type: breaking, mentions: ["`a`"] },
      { at: `${USERS}/get/parameters/0`, action: "add", type: breaking, mentions: ["`b`"] },
    ],
  },
  {
    kind: "doc",
    id: "OAS-RCH-005",
    title: "required query parameter and required request body added through reference chains",
    before: "POST /pets without parameters and request body",
    after: "parameters [$ref Limit -> LimitBase (required)] or requestBody $ref Body -> BodyBase (required)",
    rationale: "existing callers do not send `limit` (or a body) and are rejected",
    annotation: "names the added query parameter `limit` or the request body",
    sources: [{ tool: "asd", ref: "temp/logic-audit P02a, P02b" }],
    docs: (() => {
      const components = {
        ...chained(),
        requestBodies: {
          Body: { $ref: "#/components/requestBodies/BodyBase" },
          BodyBase: { required: true, content: { "application/json": { schema: { type: "object" } } } },
        },
      }
      const post = (o: Record<string, unknown>) => oas({ "/pets": { post: { ...o, responses: ok } } }, components)
      return {
        parameter: [post({}), post({ parameters: [pref("Limit")] })],
        body: [post({}), post({ requestBody: { $ref: "#/components/requestBodies/Body" } })],
      }
    })(),
    expect: {
      parameter: [{ at: "paths/~1pets/post/parameters/0", action: "add", type: breaking, mentions: ["`limit`"] }],
      body: [{ at: "paths/~1pets/post/requestBody", action: "add", type: breaking }],
    },
  },
  {
    kind: "doc",
    id: "OAS-RCH-006",
    title: "required response header behind a reference chain removed",
    before:
      "GET /items response 200 headers { X-Rate: $ref Rate -> RateBase (required) } (with or without another header)",
    after: "the X-Rate header removed",
    rationale: "clients reading the required header no longer receive it",
    annotation: "names the response and the header",
    sources: [{ tool: "asd", ref: "temp/logic-audit P03f" }],
    docs: (() => {
      const components = {
        headers: {
          Rate: { $ref: "#/components/headers/RateBase" },
          RateBase: { required: true, schema: { type: "integer" } },
        },
      }
      const doc = (headers?: Record<string, unknown>) =>
        oas(
          { "/items": { get: { responses: { 200: { description: "ok", ...(headers ? { headers } : {}) } } } } },
          components,
        )
      const rate = { $ref: "#/components/headers/Rate" }
      const other = { schema: { type: "string" } }
      return {
        only: [doc({ "X-Rate": rate }), doc()],
        "one of two": [doc({ "X-Rate": rate, "X-Other": other }), doc({ "X-Other": other })],
      }
    })(),
    expect: {
      only: [{ at: "paths/~1items/get/responses/200/headers", action: "remove", type: breaking, mentions: ["X-Rate"] }],
      "one of two": [
        {
          at: "paths/~1items/get/responses/200/headers/X-Rate",
          action: "remove",
          type: breaking,
          mentions: ["X-Rate"],
        },
      ],
    },
  },
  {
    kind: "doc",
    id: "OAS-RCH-007",
    title: "optional chained parameter added next to a chained path parameter",
    before: "GET parameters [$ref Id -> IdBase]",
    after: "GET parameters [$ref Id, $ref A -> ABase (optional)]",
    rationale: "existing callers keep working without `a`",
    annotation: "names the added query parameter `a`",
    sources: [{ tool: "asd", ref: "temp/logic-audit F1 (non-breaking control)" }],
    docs: [
      oas(pathItem(undefined, [pref("Id")]), chained()),
      oas(pathItem(undefined, [pref("Id"), pref("A")]), chained()),
    ],
    expect: [{ at: `${USERS}/get/parameters/1`, action: "add", type: nonBreaking, mentions: ["`a`"] }],
  },
  // ISSUE-432: the result of a `$ref` compared at one usage was reused at the other usages of the same scope with the
  // classes of the first: a classifier that reads the usage (the parameter's `in` and `style`, parameter schema vs body
  // schema rules) classified every usage like the one compared first
  ...((): CompatCase[] => {
    const ids = (type: string) => ({
      schemas: { Ids: type === "string" ? { type } : { type, items: { type: "string" } } },
    })
    const sref = { $ref: "#/components/schemas/Ids" }
    const query = { name: "ids", in: "query", schema: sref }
    const header = { name: "X-Ids", in: "header", schema: sref }
    const body = { content: { "application/json": { schema: sref } } }
    const params = (...parameters: unknown[]) => ({ "/items": { get: { parameters, responses: ok } } })
    const paramsAt = (path: string, parameter: unknown) => ({
      [`/${path}`]: { post: { parameters: [parameter], responses: ok } },
    })
    const bodyAt = (path: string) => ({ [`/${path}`]: { post: { requestBody: body, responses: ok } } })
    const pair = (paths: Record<string, unknown>): [unknown, unknown] => [
      oas(paths, ids("string")),
      oas(paths, ids("array")),
    ]
    const items = (at: string) => ({ at: `${at}/items`, action: "add" as const, type: nonBreaking })
    const component = [
      { at: "components/schemas/Ids/type", action: "replace" as const, type: breaking },
      items("components/schemas/Ids"),
    ]
    const P = "paths/~1items/get/parameters"
    const BODY = (path: string) => `paths/~1${path}/post/requestBody/content/application~1json/schema`
    const QUERY = (path: string) => `paths/~1${path}/post/parameters/0/schema`
    return [
      {
        kind: "doc" as const,
        id: "OAS-RCH-008",
        title: "a schema used by a form query parameter and a header parameter changes string -> array",
        before:
          "GET /items parameters [query ids, header X-Ids] (or the reverse order), both schema $ref Ids { type string }",
        after: "Ids { type array, items string }",
        rationale:
          "a form query parameter serializes a single value like a one-item array (non-breaking); a header parameter does not (breaking); each usage is classified by its own parameter, whatever the order",
        annotation: "names each parameter",
        sources: [{ tool: "asd", ref: "temp/logic-audit P08a, P08b" }],
        docs: { "query first": pair(params(query, header)), "header first": pair(params(header, query)) },
        expect: {
          "query first": [
            { at: `${P}/0/schema/type`, action: "replace" as const, type: nonBreaking, mentions: ["`ids`"] },
            items(`${P}/0/schema`),
            { at: `${P}/1/schema/type`, action: "replace" as const, type: breaking, mentions: ["`X-Ids`"] },
            items(`${P}/1/schema`),
            ...component,
          ],
          "header first": [
            { at: `${P}/0/schema/type`, action: "replace" as const, type: breaking, mentions: ["`X-Ids`"] },
            items(`${P}/0/schema`),
            { at: `${P}/1/schema/type`, action: "replace" as const, type: nonBreaking, mentions: ["`ids`"] },
            items(`${P}/1/schema`),
            ...component,
          ],
        },
      },
      {
        kind: "doc" as const,
        id: "OAS-RCH-009",
        title: "a schema used by a request body and a form query parameter changes string -> array",
        before:
          "POST /a and POST /b: one request body and one query parameter ids (either order), schema $ref Ids { type string }",
        after: "Ids { type array, items string }",
        rationale:
          "a request body that must be an array rejects every string sent before (breaking); a form query parameter accepts the single value (non-breaking), whatever the order",
        annotation: "names the request body and the parameter",
        sources: [{ tool: "asd", ref: "temp/logic-audit P08c, P08d" }],
        docs: {
          "body first": pair({ ...bodyAt("a"), ...paramsAt("b", query) }),
          "query first": pair({ ...paramsAt("a", query), ...bodyAt("b") }),
        },
        expect: {
          "body first": [
            { at: `${BODY("a")}/type`, action: "replace" as const, type: breaking, mentions: ["Request Body"] },
            items(BODY("a")),
            { at: `${QUERY("b")}/type`, action: "replace" as const, type: nonBreaking, mentions: ["`ids`"] },
            items(QUERY("b")),
            ...component,
          ],
          "query first": [
            { at: `${QUERY("a")}/type`, action: "replace" as const, type: nonBreaking, mentions: ["`ids`"] },
            items(QUERY("a")),
            { at: `${BODY("b")}/type`, action: "replace" as const, type: breaking, mentions: ["Request Body"] },
            items(BODY("b")),
            ...component,
          ],
        },
      },
    ]
  })(),
  // ISSUE-436: an added component was classified like an addition at its usages even when every usage replaced an
  // identical inline value (extraction): the symmetric case of POLICY-150 (a removed component is unclassified)
  ...((): CompatCase[] => {
    const tenant = { name: "tenant", in: "query", required: true, schema: { type: "string" } }
    const petSchema = { type: "object", required: ["name"], properties: { name: { type: "string" } } }
    const rate = { required: true, schema: { type: "integer" } }
    const json = (schema: unknown) => ({ content: { "application/json": { schema } } })
    const get = (o: Record<string, unknown>) => ({ "/items": { get: { ...o, responses: o.responses ?? ok } } })
    const base = { kind: "doc" as const, sources: [{ tool: "asd", ref: "temp/logic-audit P03g, F6" }] }
    return [
      {
        ...base,
        id: "OAS-RCH-010",
        title: "inline values extracted into components (pure refactoring)",
        before: "inline required query parameter / request and response schema / required response header",
        after: "the same values moved into components and referenced",
        rationale:
          "no request or response changes: the added component is unclassified, like a removed one (POLICY-150), and the usages report nothing",
        annotation: "names the added component",
        docs: {
          parameter: [
            oas(get({ parameters: [tenant] })),
            oas(get({ parameters: [{ $ref: "#/components/parameters/Tenant" }] }), { parameters: { Tenant: tenant } }),
          ],
          schema: [
            oas({
              "/pets": {
                post: { requestBody: json(petSchema), responses: { 200: { description: "ok", ...json(petSchema) } } },
              },
            }),
            oas(
              {
                "/pets": {
                  post: {
                    requestBody: json({ $ref: "#/components/schemas/Pet" }),
                    responses: { 200: { description: "ok", ...json({ $ref: "#/components/schemas/Pet" }) } },
                  },
                },
              },
              { schemas: { Pet: petSchema } },
            ),
          ],
          header: [
            oas(get({ responses: { 200: { description: "ok", headers: { "X-Rate": rate } } } })),
            oas(
              get({
                responses: { 200: { description: "ok", headers: { "X-Rate": { $ref: "#/components/headers/Rate" } } } },
              }),
              {
                headers: { Rate: rate },
              },
            ),
          ],
        },
        expect: {
          parameter: [
            { at: "components/parameters/Tenant", action: "add", type: unclassified, mentions: ["`tenant`"] },
          ],
          schema: [{ at: "components/schemas/Pet", action: "add", type: unclassified, mentions: ["`Pet`"] }],
          header: [{ at: "components/headers/Rate", action: "add", type: unclassified, mentions: ["Rate"] }],
        },
      },
      {
        ...base,
        id: "OAS-RCH-011",
        title: "an added component used by a new parameter, or extracted at one usage and new at another",
        before: "GET /items without parameters (or with the inline tenant parameter, and POST /items without it)",
        after: "GET /items (and POST /items) parameters [$ref Tenant (required)]",
        rationale:
          "a real addition: the usage reports the added required parameter (breaking), and the component keeps the class of its usages",
        annotation: "names the added parameter and the component",
        docs: {
          new: [
            oas(get({})),
            oas(get({ parameters: [{ $ref: "#/components/parameters/Tenant" }] }), { parameters: { Tenant: tenant } }),
          ],
          partial: [
            oas({ "/items": { get: { parameters: [tenant], responses: ok }, post: { responses: ok } } }),
            oas(
              {
                "/items": {
                  get: { parameters: [{ $ref: "#/components/parameters/Tenant" }], responses: ok },
                  post: { parameters: [{ $ref: "#/components/parameters/Tenant" }], responses: ok },
                },
              },
              { parameters: { Tenant: tenant } },
            ),
          ],
        },
        expect: {
          new: [
            { at: "paths/~1items/get/parameters/0", action: "add", type: breaking, mentions: ["`tenant`"] },
            { at: "components/parameters/Tenant", action: "add", type: breaking, mentions: ["`tenant`"] },
          ],
          partial: [
            { at: "paths/~1items/post/parameters/0", action: "add", type: breaking, mentions: ["`tenant`"] },
            { at: "components/parameters/Tenant", action: "add", type: breaking, mentions: ["`tenant`"] },
          ],
        },
      },
    ]
  })(),
]

runCases("openapi", "reference-edges", cases, import.meta.filename)
