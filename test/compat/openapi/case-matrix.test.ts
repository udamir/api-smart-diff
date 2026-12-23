// OpenAPI scenarios of the cross-tool case matrix (every comparing test of the other diff tools run through asd): the
// originating tests rewritten as asd's own documents (case-matrix.docs.ts, keyed by <tool>/<test>; minimal pairs with
// asd-chosen names and texts that report the same diffs) and the minimal pair the disagreement was reduced to. Each case
// carries the area of the existing table it belongs to.

import YAML from "js-yaml"

import { annotation, breaking, nonBreaking, unclassified } from "../../../src"
import { type CaseSource, type CompatCase, risky, runCases } from "../../helpers/compat"
import { DOCS } from "./case-matrix.docs"

/** A YAML document written inline (the test helpers' `yaml`, which the case report cannot load). */
const yaml = (strings: TemplateStringsArray): object => YAML.load(strings[0]) as object

/** The rewritten before and after documents of an originating test. */
const rewritten = (key: string): [unknown, unknown] => DOCS[key]

const openapitools = (ref: string, verdict?: string): CaseSource => ({
  tool: "openapi-diff",
  ref,
  ...(verdict ? { verdict } : {}),
})

const fork = (ref: string, verdict?: string): CaseSource => ({ tool: "fork", ref, ...(verdict ? { verdict } : {}) })

const oasdiff = (ref: string, verdict?: string): CaseSource => ({
  tool: "oasdiff",
  ref,
  ...(verdict ? { verdict } : {}),
})
const info = { title: "t", version: "1" }
const ok = { 200: { description: "ok" } }
const withQuery = (schema: unknown) => ({
  openapi: "3.1.0",
  info,
  paths: { "/a": { get: { parameters: [{ name: "token", in: "query", schema }], responses: ok } } },
})

const body = (schema: unknown, components?: unknown) => ({
  openapi: "3.1.0",
  info,
  paths: { "/a": { post: { requestBody: { content: { "application/json": { schema } } }, responses: ok } } },
  ...(components ? { components } : {}),
})
const BODY = "paths/~1a/post/requestBody/content/application~1json/schema"
const response = (schema: unknown) => ({
  openapi: "3.1.0",
  info,
  paths: { "/a": { get: { responses: { 200: { description: "ok", content: { "application/json": { schema } } } } } } },
})
const RESPONSE = "paths/~1a/get/responses/200/content/application~1json/schema"

const libopenapi = (ref: string, verdict?: string): CaseSource => ({
  tool: "libopenapi",
  ref,
  ...(verdict ? { verdict } : {}),
})
const pathItem = (item: Record<string, unknown>, openapi = "3.1.0", extra: Record<string, unknown> = {}) => ({
  openapi,
  info,
  paths: { "/x": { summary: "hello", ...item }, ...extra },
})
const burgerId = { in: "query", name: "burgerId", required: true, schema: { type: "string" } }
const q = { in: "query", name: "q", required: false, schema: { type: "string" } }

const cases: CompatCase[] = [
  // ISSUE-440: a oneOf branch whose target allOf-references the schema holding the oneOf (the polymorphism pattern
  // `Pet: { oneOf: [Dog] }`, `Dog: { allOf: [Pet] }`) made the allOf merge inline Pet into the branch, whose oneOf
  // is Dog again, at every level: the comparison never finished (out of memory)
  {
    kind: "doc",
    id: "OAS-CMX-001",
    area: "refs-components",
    title: "property added to a oneOf branch whose target allOf-references the parent",
    before: "Pet: { type: object, oneOf: [Dog] }, Dog: { allOf: [Pet], properties: { bark } }",
    after: "Dog gains the property x",
    rationale:
      "the comparison ends; the property is added to Dog, and Pet's branch reads it through the reference (no operation uses them: unclassified)",
    annotation: "names the property and the component",
    sources: [openapitools("core/src/test/java/org/openapitools/openapidiff/core/OneOfDiffTest.java (cycle reduced)")],
    docs: [
      yaml`
        openapi: 3.0.0
        info: {title: t, version: '1'}
        paths: {}
        components:
          schemas:
            Pet:
              type: object
              oneOf:
                - $ref: '#/components/schemas/Dog'
            Dog:
              allOf:
                - $ref: '#/components/schemas/Pet'
              type: object
              properties:
                bark: {type: string}
      `,
      yaml`
        openapi: 3.0.0
        info: {title: t, version: '1'}
        paths: {}
        components:
          schemas:
            Pet:
              type: object
              oneOf:
                - $ref: '#/components/schemas/Dog'
            Dog:
              allOf:
                - $ref: '#/components/schemas/Pet'
              type: object
              properties:
                bark: {type: string}
                x: {type: string}
      `,
    ],
    expect: [
      { at: "components/schemas/Dog/properties/x", action: "add", type: unclassified, mentions: ["x", "Dog"] },
      { at: "components/schemas/Pet/oneOf/0/properties/x", action: "add", type: unclassified, mentions: ["x", "Pet"] },
    ],
  },
  // ISSUE-440: the originating tests (oneOf_diff_2.yaml -> oneOf_diff_3.yaml and the two below)
  {
    kind: "doc",
    id: "OAS-CMX-002",
    area: "refs-components",
    title: "OpenAPITools testDiffSameWithOneOf: a oneOf branch component renamed, every child allOf-references Pet",
    before: "Amber: oneOf [Cat, Garnet, Lizard] with a discriminator; each child allOf [Amber]",
    after: "Garnet renamed to Jasper with every reference",
    rationale: "the same schemas under a new name: the comparison ends and reports the rename only",
    annotation: "names both component keys",
    sources: [
      openapitools("OneOfDiffTest.java testDiffSameWithOneOf (oneOf_diff_2.yaml -> oneOf_diff_3.yaml)", "no changes"),
    ],
    docs: rewritten("openapitools/OneOfDiffTest.testDiffSameWithOneOf"),
    expect: [{ at: "components/schemas", action: "rename", type: annotation, mentions: ["Garnet", "Jasper"] }],
  },
  {
    kind: "doc",
    id: "OAS-CMX-003",
    area: "refs-components",
    title: "OpenAPITools testDiffDifferentMapping: a discriminator mapping added to a recursive polymorphic schema",
    before: "Amber: oneOf [Garnet, Harbor, Indigo], discriminator { propertyName }; each child allOf [Amber]",
    after: "discriminator mapping { harbor: Harbor } added",
    rationale:
      "the comparison ends; a mapping is added (non-breaking in the response): at Amber, at the response that uses it, and in every child that inlines Amber through its allOf",
    annotation: "names the discriminator mapping",
    sources: [
      openapitools(
        "OneOfDiffTest.java testDiffDifferentMapping (oneOf_diff_1.yaml -> oneOf_diff_2.yaml)",
        "changed operation",
      ),
    ],
    docs: rewritten("openapitools/OneOfDiffTest.testDiffDifferentMapping"),
    expect: [
      {
        at: "paths/~1amber~1birch/get/responses/200/content/application~1json/schema/properties/ember/items/discriminator/mapping",
        action: "add",
        type: nonBreaking,
        mentions: ["discriminator mapping"],
      },
      { at: "components/schemas/Amber/discriminator/mapping", action: "add", type: nonBreaking },
      {
        at: ["**/oneOf/*/discriminator/mapping", "components/schemas/*/discriminator/mapping"],
        action: "add",
        type: nonBreaking,
      },
    ],
  },
  {
    kind: "doc",
    id: "OAS-CMX-004",
    area: "refs-components",
    title: "OpenAPITools testComposedSchema: a response schema gains oneOf of children that allOf-reference it",
    before: "Amber: object with fable; Garnet, Harbor, Jasper: allOf [Amber] + own property",
    after: "Amber gains oneOf [Garnet, Harbor, Jasper] and a discriminator",
    rationale:
      "the comparison ends; the response may now take the shapes of the new branches (breaking in the response, as the originating test asserts incompatible)",
    annotation: "names the oneOf schema",
    sources: [
      openapitools(
        "OneOfDiffTest.java testComposedSchema (composed_schema_1.yaml -> composed_schema_2.yaml)",
        "incompatible",
      ),
    ],
    docs: rewritten("openapitools/OneOfDiffTest.testComposedSchema"),
    expect: [
      {
        at: [
          "paths/~1amber~1birch/get/responses/200/content/application~1json/schema/oneOf/1",
          "paths/~1amber~1birch/get/responses/200/content/application~1json/schema/oneOf/2",
        ],
        action: "add",
        type: breaking,
        mentions: ["oneOf"],
        count: 2,
      },
      // the children inline Pet through their allOf, so they change with it; their diffs are classified by the
      // response that uses Pet
      { at: "**", type: {} },
    ],
  },
  // ISSUE-441: the reference closing a recursion repointed to another schema was compared as an opaque node, one
  // unclassified `$ref` replace: the type change behind it was not reported
  {
    kind: "doc",
    id: "OAS-CMX-005",
    area: "refs-components",
    title: "back-edge of a recursive schema repointed to a schema with another property type",
    before: "Item { name: string, children: [$ref Item] } in a response",
    after: "children: [$ref Child], Child { name: integer }",
    rationale:
      "the items of children are compared by their targets: name string -> integer in a response is breaking, the nested children property is removed (non-breaking in a response)",
    annotation: "names the property and the type change",
    sources: [
      fork("test/bugs.test.ts Real Data Ref with array to self - cycled path (reduced)"),
      { tool: "oasdiff", ref: "response-property-type-changed", verdict: "ERR" },
    ],
    docs: [
      yaml`
        openapi: 3.0.3
        info: {title: t, version: '1'}
        paths:
          /items:
            get:
              responses:
                '200':
                  description: ok
                  content:
                    application/json:
                      schema: {$ref: '#/components/schemas/Item'}
        components:
          schemas:
            Item:
              type: object
              properties:
                name: {type: string}
                children:
                  type: array
                  items: {$ref: '#/components/schemas/Item'}
      `,
      yaml`
        openapi: 3.0.3
        info: {title: t, version: '1'}
        paths:
          /items:
            get:
              responses:
                '200':
                  description: ok
                  content:
                    application/json:
                      schema: {$ref: '#/components/schemas/Item'}
        components:
          schemas:
            Item:
              type: object
              properties:
                name: {type: string}
                children:
                  type: array
                  items: {$ref: '#/components/schemas/Child'}
            Child:
              type: object
              properties:
                name: {type: integer}
      `,
    ],
    expect: [
      {
        at: [
          "paths/~1items/get/responses/200/**/children/items/properties/name/type",
          "components/schemas/Item/properties/children/items/properties/name/type",
        ],
        action: "replace",
        type: breaking,
        mentions: ["name", "integer"],
        count: 2,
      },
      {
        at: [
          "paths/~1items/get/responses/200/**/children/items/properties/children",
          "components/schemas/Item/properties/children/items/properties/children",
        ],
        action: "remove",
        type: nonBreaking,
        mentions: ["children"],
        count: 2,
      },
      { at: "components/schemas/Child", action: "add", type: nonBreaking, mentions: ["Child"] },
    ],
  },
  {
    kind: "doc",
    id: "OAS-CMX-006",
    area: "refs-components",
    title: "fork: a recursive component behind a $ref chain inlined into the referencing component",
    before: "DictionaryItem: $ref Garnet; Garnet { ember: [$ref Garnet] }",
    after: "DictionaryItem { x-harbor, ember: [$ref DictionaryItem] }, Garnet removed",
    rationale:
      "the same recursive structure: only the extension is added (an annotation, reported at the declaration) and the component that is no longer used is removed (unclassified, POLICY-150)",
    annotation: "names the extension and the component",
    sources: [fork("test/bugs.test.ts Real Data Ref with array to self - cycled path")],
    docs: rewritten("fork/bugs.real-data-ref-with-array-to-self-cycled-path"),
    expect: [
      { at: "components/schemas/DictionaryItem/x-harbor", action: "add", type: annotation, mentions: ["x-harbor"] },
      { at: "components/schemas/Garnet", action: "remove", type: unclassified, mentions: ["Garnet"] },
    ],
  },
  // ISSUE-442: a form-style query parameter changed from a string to an array was non-breaking whatever the items
  // accept: a single value is sent as a one-element array, so it must still match the items
  {
    kind: "doc",
    id: "OAS-CMX-007",
    area: "parameters",
    title: "query parameter string -> array of constrained items",
    before: "token: string",
    after: "token: array of integer (or of strings matching ^[a-z]+$); array of strings as the control",
    rationale:
      "token=abc was valid and is rejected by the new items: breaking; items that accept every string keep every former request valid (non-breaking)",
    annotation: "names the parameter and both types",
    sources: [
      oasdiff(
        "data/cases/type/request-query-param-scalar-to-constrained-array-breaking",
        "ERR request-parameter-type-changed",
      ),
    ],
    docs: {
      integers: [withQuery({ type: "string" }), withQuery({ type: "array", items: { type: "integer" } })],
      pattern: [
        withQuery({ type: "string" }),
        withQuery({ type: "array", items: { type: "string", pattern: "^[a-z]+$" } }),
      ],
      strings: [withQuery({ type: "string" }), withQuery({ type: "array", items: { type: "string" } })],
    },
    expect: [
      {
        at: "paths/~1a/get/parameters/0/schema/type",
        action: "replace",
        type: { integers: breaking, pattern: breaking, strings: nonBreaking },
        mentions: ["token", "string", "array"],
      },
      { at: "paths/~1a/get/parameters/0/schema/items", action: "add", type: nonBreaking, mentions: ["token"] },
    ],
  },
  {
    kind: "doc",
    id: "OAS-CMX-008",
    area: "parameters",
    title: "oasdiff request-query-param-scalar-to-constrained-array-breaking",
    before: "query parameter delta: string",
    after: "delta: array of strings matching ^[a-z]+$",
    rationale: "a value the pattern rejects (ABC) was valid before: breaking",
    annotation: "names the parameter and both types",
    sources: [
      oasdiff(
        "data/cases/type/request-query-param-scalar-to-constrained-array-breaking",
        "ERR request-parameter-type-changed",
      ),
    ],
    docs: rewritten("oasdiff/type.request-query-param-scalar-to-constrained-array-breaking"),
    expect: [
      {
        at: "paths/~1amber~1birch.0~1cedar/post/parameters/0/schema/type",
        action: "replace",
        type: breaking,
        mentions: ["delta", "array"],
      },
      {
        at: "paths/~1amber~1birch.0~1cedar/post/parameters/0/schema/items",
        action: "add",
        type: nonBreaking,
        mentions: ["delta"],
      },
    ],
  },
  // ISSUE-443: `unevaluatedProperties` next to `allOf` was lifted into an allOf item of its own, which evaluates no
  // property (it rejected every property), and the merge kept such an allOf unmerged: the merged properties of the
  // before side were reported as removed and the closing of the object was missed
  {
    kind: "doc",
    id: "OAS-CMX-009",
    area: "request-body",
    title: "unevaluatedProperties: false added next to allOf",
    before: "request body allOf [$ref Base { name }]",
    after: "unevaluatedProperties: false added next to the allOf; the Base property changed as a second variant",
    rationale:
      "the object is closed to properties Base does not name: breaking in a request; nothing of Base is removed, and a change inside Base is reported at the merged property",
    annotation: "names unevaluated properties",
    sources: [
      oasdiff(
        "diff/openapi31_test.go TestOpenAPI31_UnevaluatedPropertiesBool (reduced)",
        "WARN request-body-unevaluated-properties-narrowed",
      ),
    ],
    docs: {
      closed: [
        body(
          { allOf: [{ $ref: "#/components/schemas/Base" }] },
          { schemas: { Base: { type: "object", properties: { name: { type: "string" } } } } },
        ),
        body(
          { unevaluatedProperties: false, allOf: [{ $ref: "#/components/schemas/Base" }] },
          { schemas: { Base: { type: "object", properties: { name: { type: "string" } } } } },
        ),
      ],
      inner: [
        body(
          { unevaluatedProperties: false, allOf: [{ $ref: "#/components/schemas/Base" }] },
          { schemas: { Base: { type: "object", properties: { name: { type: "string" } } } } },
        ),
        body(
          { unevaluatedProperties: false, allOf: [{ $ref: "#/components/schemas/Base" }] },
          { schemas: { Base: { type: "object", properties: { name: { type: "integer" } } } } },
        ),
      ],
    },
    expect: {
      closed: [
        { at: `${BODY}/unevaluatedProperties`, action: "add", type: breaking, mentions: ["unevaluated properties"] },
      ],
      inner: [
        { at: `${BODY}/properties/name/type`, action: "replace", type: breaking, mentions: ["name", "integer"] },
        {
          at: "components/schemas/Base/properties/name/type",
          action: "replace",
          type: breaking,
          mentions: ["name", "integer"],
        },
      ],
    },
  },
  {
    kind: "doc",
    id: "OAS-CMX-010",
    area: "request-body",
    title:
      "oasdiff TestOpenAPI31_UnevaluatedPropertiesBool: unevaluatedProperties: false next to additionalProperties: true",
    before: "object, additionalProperties: true, allOf [$ref Birch] (request and response)",
    after: "unevaluatedProperties: false added",
    rationale:
      "additionalProperties already evaluates every property Birch does not name, so unevaluatedProperties applies to none: an annotation (oasdiff's test asserts the keyword diff only)",
    annotation: "names unevaluated properties",
    sources: [
      oasdiff(
        "diff/openapi31_test.go TestOpenAPI31_UnevaluatedPropertiesBool",
        "UnevaluatedPropertiesAllowedDiff (no level)",
      ),
    ],
    docs: rewritten("oasdiff/openapi31_test.TestOpenAPI31_UnevaluatedPropertiesBool"),
    expect: [
      {
        at: [
          "paths/~1amber/post/requestBody/content/application~1json/schema/unevaluatedProperties",
          "paths/~1amber/post/responses/200/content/application~1json/schema/unevaluatedProperties",
        ],
        action: "add",
        type: annotation,
        mentions: ["unevaluated properties"],
        count: 2,
      },
    ],
  },
  // ISSUE-445: the path-level `parameters` key added or removed as a whole on a path item without operations was read
  // as an operation `PARAMETERS` (added: non-breaking, removed: breaking); each parameter is a request parameter
  // (POLICY-149)
  {
    kind: "doc",
    id: "OAS-CMX-011",
    area: "parameters",
    title: "path-level parameters key added to / removed from a path item without operations",
    before: "path item /x with a summary only (or with an optional query parameter q)",
    after: "a required query parameter burgerId added with the parameters key (or the key with q removed)",
    rationale:
      "the path-level parameters are request parameters (POLICY-149): a new required one is breaking, a new optional one non-breaking, a removed one breaking",
    annotation: "names the parameter",
    sources: [
      libopenapi("what-changed/model/path_item_test.go TestComparePathItem_V3_AddParamRequired (reduced)", "breaking"),
      oasdiff("data/cases/parameters/optional-request-parameters-added (path /api/test4, reduced)", "no change"),
    ],
    docs: {
      required: [pathItem({}), pathItem({ parameters: [burgerId] })],
      optional: [pathItem({}), pathItem({ parameters: [q] })],
      removed: [pathItem({ parameters: [q] }), pathItem({})],
    },
    expect: {
      required: [{ at: "paths/~1x/parameters/0", action: "add", type: breaking, mentions: ["burgerId"] }],
      optional: [{ at: "paths/~1x/parameters/0", action: "add", type: nonBreaking, mentions: ["q"] }],
      removed: [{ at: "paths/~1x/parameters/0", action: "remove", type: breaking, mentions: ["q"] }],
    },
  },
  {
    kind: "doc",
    id: "OAS-CMX-012",
    area: "paths",
    title: "additionalOperations key added to a 3.1 path item",
    before: "path item /x with a summary only (OpenAPI 3.1)",
    after: "additionalOperations { QUERY } added",
    rationale: "additionalOperations is not a field of a 3.1 path item (3.2 only): not an operation, unclassified",
    annotation: "names the key and the path",
    sources: [libopenapi("what-changed/model/path_item_test.go (3.2-only key on a 3.1 path item)")],
    docs: [pathItem({}), pathItem({ additionalOperations: { QUERY: { responses: ok } } })],
    expect: [
      {
        at: "paths/~1x/additionalOperations",
        action: "add",
        type: unclassified,
        mentions: ["additionalOperations", "/x"],
      },
    ],
  },
  {
    kind: "doc",
    id: "OAS-CMX-013",
    area: "parameters",
    title: "libopenapi TestComparePathItem_V3_AddParamRequired",
    before: "path item /x without operations, with a summary only",
    after: "parameters with a required parameter amber (in: head) added",
    rationale: "a required path-level request parameter added: breaking (libopenapi: 1 breaking change)",
    annotation: "names the parameter",
    sources: [libopenapi("what-changed/model/path_item_test.go TestComparePathItem_V3_AddParamRequired", "breaking 1")],
    docs: rewritten("libopenapi/path_item_test.TestComparePathItem_V3_AddParamRequired"),
    expect: [{ at: "paths/~1x/parameters/0", action: "add", type: breaking, mentions: ["amber"] }],
  },
  {
    kind: "doc",
    id: "OAS-CMX-014",
    area: "parameters",
    title: "oasdiff optional-request-parameters-added",
    before: "path-level parameters on four paths (one of them without operations)",
    after: "the path-level parameters removed, optional operation parameters added",
    rationale:
      "the removed parameters are breaking (a removed request parameter, oasdiff WARN), the added optional ones non-breaking; the path without operations reports its removed parameter as a request parameter (POLICY-149)",
    annotation: "names the parameters",
    sources: [
      oasdiff(
        "data/cases/parameters/optional-request-parameters-added",
        "WARN request-parameter-removed, INFO new-optional-request-parameter",
      ),
    ],
    docs: rewritten("oasdiff/parameters.optional-request-parameters-added"),
    expect: [
      {
        at: [
          "paths/~1amber~1birch/get/parameters/0",
          "paths/~1amber~1birch/post/parameters/0",
          "paths/~1amber~1delta/get/parameters/0",
          "paths/~1amber~1garnet/parameters/0",
        ],
        action: "remove",
        type: breaking,
        count: 4,
      },
      {
        at: [
          "paths/~1amber~1birch/get/parameters/0",
          "paths/~1amber~1delta/get/parameters/0",
          "paths/~1amber~1fable/get/parameters/0",
        ],
        action: "add",
        type: nonBreaking,
        count: 3,
      },
    ],
  },
  // ISSUE-446: a request body restructured into oneOf branches that each contain the old shape: every payload that
  // was valid now matches two branches and the oneOf rejects it; POLICY-24 decided (a) (an added branch overlapping an
  // existing one is a widening) is narrowed to the case where some old value still matches a single branch
  {
    kind: "doc",
    id: "OAS-CMX-015",
    area: "request-body",
    title: "request body split into overlapping oneOf branches",
    before: "object { foo, bar }, required [foo, bar]",
    after: "object { foo, bar }, oneOf [required [foo], required [bar]]",
    rationale:
      "every payload valid before has both foo and bar, so it matches both branches and the oneOf rejects it: the added branch is breaking (oasdiff: request-body-wrapped-in-one-of ERR); dropping bar from the required list of the first branch widens",
    annotation: "names the added oneOf branch and the request body",
    sources: [oasdiff("data/cases/properties/request-property-one-of-wrapping-is-breaking (reduced)")],
    docs: [
      body({
        type: "object",
        required: ["foo", "bar"],
        properties: { foo: { type: "string" }, bar: { type: "string" } },
      }),
      body({
        type: "object",
        properties: { foo: { type: "string" }, bar: { type: "string" } },
        oneOf: [{ required: ["foo"] }, { required: ["bar"] }],
      }),
    ],
    expect: [
      { at: `${BODY}/oneOf/0/required/1`, action: "remove", type: nonBreaking, mentions: ["bar"] },
      { at: `${BODY}/oneOf/1`, action: "add", type: breaking, mentions: ["oneOf"] },
    ],
  },
  {
    kind: "doc",
    id: "OAS-CMX-016",
    area: "request-body",
    title: "oasdiff request-property-one-of-wrapping-is-breaking",
    before: "object { amber, birch, cedar }, required [amber, birch]",
    after: "oneOf [the object with required [amber], the object with required [birch]]",
    rationale:
      "every payload valid before matches both branches: breaking (oasdiff: request-body-wrapped-in-one-of ERR)",
    annotation: "names the added oneOf branch",
    sources: [
      oasdiff(
        "data/cases/properties/request-property-one-of-wrapping-is-breaking",
        "ERR request-body-wrapped-in-one-of",
      ),
    ],
    docs: rewritten("oasdiff/properties.request-property-one-of-wrapping-is-breaking"),
    expect: [
      {
        at: "paths/~1example/post/requestBody/content/application~1json/schema/oneOf/0/required/1",
        action: "remove",
        type: nonBreaking,
      },
      {
        at: "paths/~1example/post/requestBody/content/application~1json/schema/oneOf/1",
        action: "add",
        type: breaking,
      },
    ],
  },
  // ISSUE-447: a type list is a set; a replaced type counts only when the other side's list does not admit it
  // (`integer` under `number`): the per-index comparison reported `integer -> number` as a breaking replacement
  {
    kind: "doc",
    id: "OAS-CMX-017",
    area: "request-body",
    title: "integer replaced by number in a type list",
    before: "type [integer, string]",
    after: "type [number, string]",
    rationale:
      "every integer is a number: the request accepts every value it accepted (non-breaking); a response can now return fractions (breaking)",
    annotation: "names the replaced type",
    sources: [oasdiff("data/cases/type/request-path-param-type-integer-to-number (reduced)")],
    docs: {
      request: [body({ type: ["integer", "string"] }), body({ type: ["number", "string"] })],
      response: [response({ type: ["integer", "string"] }), response({ type: ["number", "string"] })],
    },
    expect: {
      request: [{ at: `${BODY}/type/0`, action: "replace", type: nonBreaking, mentions: ["integer"] }],
      response: [{ at: `${RESPONSE}/type/0`, action: "replace", type: breaking, mentions: ["integer"] }],
    },
  },
  {
    kind: "doc",
    id: "OAS-CMX-018",
    area: "parameters",
    title: "oasdiff request-path-param-type-integer-to-number",
    before: "path parameter groupId: type [integer, string]",
    after: "type [number, string]",
    rationale:
      "a generalization of the path parameter: non-breaking (oasdiff: INFO request-parameter-type-generalized)",
    annotation: "names the replaced type and the parameter",
    sources: [
      oasdiff("data/cases/type/request-path-param-type-integer-to-number", "INFO request-parameter-type-generalized"),
    ],
    docs: rewritten("oasdiff/type.request-path-param-type-integer-to-number"),
    expect: [
      {
        at: "paths/~1cedar~1delta.0~1ember/post/parameters/0/schema/type/0",
        action: "replace",
        type: nonBreaking,
        mentions: ["integer", "groupId"],
      },
    ],
  },
  // ISSUE-448: the name of an apiKey header scheme is an HTTP header name, compared case-insensitively
  {
    kind: "doc",
    id: "OAS-CMX-019",
    area: "security",
    title: "apiKey scheme header name changed only in case",
    before: "apiKey scheme k: in header (or query), name X-API-Key, required by GET /a",
    after: "name x-api-key",
    rationale:
      "header names are case-insensitive (RFC 9110 §5.1): the credential goes in the same header (annotation); a query parameter name is case-sensitive (breaking)",
    annotation: "names the scheme and both names",
    sources: [oasdiff("data/cases/security/component-security-api-key-header-name-case-changed (reduced)")],
    docs: Object.fromEntries(
      (["header", "query"] as const).map((where) => [
        where,
        ["X-API-Key", "x-api-key"].map((name) => ({
          openapi: "3.1.0",
          info,
          paths: { "/a": { get: { security: [{ k: [] }], responses: ok } } },
          components: { securitySchemes: { k: { type: "apiKey", in: where, name } } },
        })) as [unknown, unknown],
      ]),
    ),
    expect: {
      header: [{ at: "components/securitySchemes/k/name", action: "replace", type: annotation, mentions: ["k"] }],
      query: [{ at: "components/securitySchemes/k/name", action: "replace", type: breaking, mentions: ["k"] }],
    },
  },
  {
    kind: "doc",
    id: "OAS-CMX-020",
    area: "security",
    title: "oasdiff component-security-api-key-header-name-case-changed",
    before: "apiKey scheme amber in header X-BIRCH-Key, used by the root security",
    after: "name x-birch-key",
    rationale: "the same header: no API change (oasdiff: no change; asd reports the case change as an annotation)",
    annotation: "names the scheme",
    sources: [oasdiff("data/cases/security/component-security-api-key-header-name-case-changed", "no change")],
    docs: rewritten("oasdiff/security.component-security-api-key-header-name-case-changed"),
    expect: [{ at: "components/securitySchemes/amber/name", action: "replace", type: annotation, mentions: ["amber"] }],
  },
  // ISSUE-449: a tuple whose entries equal the items schema next to it validates every position as before
  {
    kind: "doc",
    id: "OAS-CMX-021",
    area: "request-body",
    title: "prefixItems equal to items added or removed",
    before: "array, items string",
    after: "array, items string, prefixItems [string] (or the reverse)",
    rationale: "position 0 is validated by the same schema either way: the same arrays are valid (annotation)",
    annotation: "names the tuple item schemas",
    sources: [oasdiff("data/cases/prefix-items/body-prefix-items-same-as-items (reduced)")],
    docs: {
      added: [
        body({ type: "array", items: { type: "string" } }),
        body({ type: "array", items: { type: "string" }, prefixItems: [{ type: "string" }] }),
      ],
      removed: [
        body({ type: "array", items: { type: "string" }, prefixItems: [{ type: "string" }] }),
        body({ type: "array", items: { type: "string" } }),
      ],
      response: [
        response({ type: "array", items: { type: "string" } }),
        response({ type: "array", items: { type: "string" }, prefixItems: [{ type: "string" }] }),
      ],
    },
    expect: {
      added: [{ at: `${BODY}/prefixItems`, action: "add", type: annotation, mentions: ["tuple"] }],
      removed: [{ at: `${BODY}/prefixItems`, action: "remove", type: annotation, mentions: ["tuple"] }],
      response: [{ at: `${RESPONSE}/prefixItems`, action: "add", type: annotation, mentions: ["tuple"] }],
    },
  },
  {
    kind: "doc",
    id: "OAS-CMX-022",
    area: "request-body",
    title: "oasdiff body-prefix-items-same-as-items",
    before: "request and response arrays with items string",
    after: "prefixItems [string] added next to items",
    rationale: "the same arrays are valid: no API change (oasdiff: no change; asd: annotation)",
    annotation: "names the tuple item schemas",
    sources: [oasdiff("data/cases/prefix-items/body-prefix-items-same-as-items", "no change")],
    docs: rewritten("oasdiff/prefix-items.body-prefix-items-same-as-items"),
    expect: [
      {
        at: [
          "paths/~1amber/post/requestBody/content/application~1json/schema/prefixItems",
          "paths/~1amber/post/responses/200/content/application~1json/schema/prefixItems",
        ],
        action: "add",
        type: annotation,
        count: 2,
      },
    ],
  },
  // ISSUE-450: a media type without a schema accepts any payload, as `schema: true` or `schema: {}` does
  {
    kind: "doc",
    id: "OAS-CMX-023",
    area: "media-types",
    title: "schema true or {} added to or removed from a media type",
    before: "request body application/json without a schema",
    after: "schema: {} (or schema: true removed, or added in a response)",
    rationale: "a missing schema and `true` / `{}` accept the same payloads: annotation in both directions",
    annotation: "names the schema and the media type",
    sources: [
      oasdiff("data/cases/media-type/media-type-schema-added-as-true (reduced)"),
      oasdiff("data/cases/media-type/media-type-schema-true-removed (reduced)"),
    ],
    docs: {
      empty: [
        {
          openapi: "3.1.0",
          info,
          paths: { "/a": { post: { requestBody: { content: { "application/json": {} } }, responses: ok } } },
        },
        body({}),
      ],
      removed: [
        body(true),
        {
          openapi: "3.1.0",
          info,
          paths: { "/a": { post: { requestBody: { content: { "application/json": {} } }, responses: ok } } },
        },
      ],
      response: [
        {
          openapi: "3.1.0",
          info,
          paths: { "/a": { get: { responses: { 200: { description: "ok", content: { "application/json": {} } } } } } },
        },
        response(true),
      ],
    },
    expect: {
      empty: [{ at: BODY, action: "add", type: annotation, mentions: ["schema"] }],
      removed: [{ at: BODY, action: "remove", type: annotation, mentions: ["schema"] }],
      response: [{ at: RESPONSE, action: "add", type: annotation, mentions: ["schema"] }],
    },
  },
  ...(["media-type-schema-added-as-true", "media-type-schema-true-removed"] as const).map((name, i): CompatCase => ({
    kind: "doc",
    id: `OAS-CMX-0${24 + i}`,
    area: "media-types",
    title: `oasdiff ${name}`,
    before: i
      ? "request and response media types with schema: true"
      : "request and response media types without a schema",
    after: i ? "the schemas removed" : "schema: true added",
    rationale: "the same payloads are accepted: no API change (oasdiff: no change; asd: annotation)",
    annotation: "names the schema and the media type",
    sources: [oasdiff(`data/cases/media-type/${name}`, "no change")],
    docs: rewritten(`oasdiff/media-type.${name}`),
    expect: [
      {
        at: [
          "paths/~1items/post/requestBody/content/application~1json/schema",
          "paths/~1items/post/responses/200/content/application~1json/schema",
        ],
        action: i ? "remove" : "add",
        type: annotation,
        count: 2,
      },
    ],
  })),
  // ISSUE-451: a oneOf / anyOf of a $ref branch and single-type branches collapses into a type list like the inline
  // branches do (ISSUE-98): the $ref branch is read as its target
  {
    kind: "doc",
    id: "OAS-CMX-026",
    area: "refs-components",
    title: "nullable object type list rewritten as oneOf [$ref, null]",
    before: "type [object, null], properties { a: string }",
    after: "oneOf [$ref C, { type: null }], C: object { a: string } (or the reverse)",
    rationale:
      "both schemas accept an object with the properties or null: no change at the usage; only the new component is reported (or the removed one, unclassified)",
    annotation: "names the component",
    sources: [
      libopenapi(
        "what-changed/model/schema_composition_wrap_test.go TestCompareSchemas_InlineObjectWrappedInOneOfRefIsNotBreaking (reduced)",
      ),
    ],
    docs: (() => {
      const object = { type: "object", properties: { a: { type: "string" } } }
      const list = body({ ...object, type: ["object", "null"] })
      const ref = body({ oneOf: [{ $ref: "#/components/schemas/C" }, { type: "null" }] }, { schemas: { C: object } })
      return { wrapped: [list, ref], unwrapped: [ref, list] }
    })(),
    expect: {
      wrapped: [{ at: "components/schemas/C", action: "add", type: nonBreaking, mentions: ["C"] }],
      unwrapped: [{ at: "components/schemas/C", action: "remove", type: unclassified, mentions: ["C"] }],
    },
  },
  {
    kind: "doc",
    id: "OAS-CMX-027",
    area: "refs-components",
    title: "libopenapi TestCompareSchemas_InlineObjectWrappedInOneOfRefIsNotBreaking",
    before: "Amber.birch: type [object, null] with properties, used in a request and a response",
    after: "Amber.birch: oneOf [$ref Birch, { type: null }], Birch the same object",
    rationale: "the same values are accepted: not breaking (libopenapi: 0 breaking changes); only Birch is added",
    annotation: "names the component",
    sources: [
      libopenapi(
        "what-changed/model/schema_composition_wrap_test.go TestCompareSchemas_InlineObjectWrappedInOneOfRefIsNotBreaking",
        "breaking 0",
      ),
    ],
    docs: rewritten(
      "libopenapi/schema_composition_wrap_test.TestCompareSchemas_InlineObjectWrappedInOneOfRefIsNotBreaking",
    ),
    expect: [{ at: "components/schemas/Birch", action: "add", type: nonBreaking, mentions: ["Birch"] }],
  },
  // ISSUE-452: a webhook or callback request is sent by the API: its parameters follow response rules (POLICY-12 (a)),
  // as its body and parameter schemas already did; the parameter rules were fixed to the request direction
  {
    kind: "doc",
    id: "OAS-CMX-028",
    area: "callbacks-webhooks-links",
    title: "webhook parameter made required, added or removed",
    before: "webhook newPet with a path-level query parameter limit (required: false), or a required one",
    after: "limit required: true; a required parameter added; a required parameter removed",
    rationale:
      "the API sends the webhook request (POLICY-12): a parameter that is always sent, or a new one, breaks no receiver; a required parameter no longer sent does",
    annotation: "names the parameter",
    sources: [oasdiff("checker/request_parameter_positions_test.go TestRequestParameterWebhookPathLevel (3.1)")],
    docs: (() => {
      const webhook = (parameters: unknown[]) => ({
        openapi: "3.1.0",
        info,
        paths: {},
        webhooks: { newPet: { parameters, post: { responses: ok } } },
      })
      const limit = (required: boolean) => ({ name: "limit", in: "query", required, schema: { type: "integer" } })
      return {
        required: [webhook([limit(false)]), webhook([limit(true)])],
        added: [webhook([]), webhook([limit(true)])],
        removed: [webhook([limit(true)]), webhook([])],
      }
    })(),
    expect: {
      required: [
        { at: "webhooks/newPet/post/parameters/0/required", action: "add", type: nonBreaking, mentions: ["limit"] },
      ],
      added: [{ at: "webhooks/newPet/post/parameters/0", action: "add", type: nonBreaking, mentions: ["limit"] }],
      removed: [{ at: "webhooks/newPet/post/parameters/0", action: "remove", type: breaking, mentions: ["limit"] }],
    },
  },
  {
    kind: "doc",
    id: "OAS-CMX-029",
    area: "callbacks-webhooks-links",
    title: "oasdiff TestRequestParameterWebhookPathLevel",
    before: "OpenAPI 3.0.3 document with webhooks.amber and a path-level query parameter birch, optional",
    after: "birch required",
    rationale: "`webhooks` is not an OpenAPI 3.0 field: unclassified (oasdiff: INFO request-parameter-became-required)",
    annotation: "names the parameter position and the webhook",
    sources: [
      oasdiff(
        "checker/request_parameter_positions_test.go TestRequestParameterWebhookPathLevel",
        "INFO request-parameter-became-required",
      ),
    ],
    docs: rewritten("oasdiff/request_parameter_positions_test.TestRequestParameterWebhookPathLevel"),
    expect: [
      { at: "webhooks/amber/parameters/0/required", action: "replace", type: unclassified, mentions: ["amber"] },
    ],
  },
  // ISSUE-455: a oneOf branch (or an allOf) contradicting the keywords next to it merges into `false` on both sides,
  // and two `false` schemas were equal: a changed example written in the branch was dropped; the keywords as written
  // are now compared, every change an annotation
  {
    kind: "doc",
    id: "OAS-CMX-030",
    area: "refs-components",
    title: "example changed in a oneOf branch that contradicts the parent type",
    before:
      "SomePayload: type object, oneOf [{ type array, items string, example { oh: my } }], used by a request body",
    after: "example { oh: why }",
    rationale:
      "the schema accepts no value either way (an array is no object): the example is documentation only, an annotation, reported at the component (POLICY-60)",
    annotation: "names the example key and the component",
    sources: [
      libopenapi("what-changed/model/schema_test.go TestCompareSchemas_Schema_AddExamplesMap (used by an operation)"),
    ],
    docs: (["my", "why"] as const).map((oh) => ({
      openapi: "3.0.0",
      info,
      paths: {
        "/a": {
          post: {
            requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/SomePayload" } } } },
            responses: ok,
          },
        },
      },
      components: {
        schemas: {
          SomePayload: { type: "object", oneOf: [{ type: "array", items: { type: "string" }, example: { oh } }] },
        },
      },
    })) as [unknown, unknown],
    expect: [
      {
        at: "components/schemas/SomePayload/oneOf/0/example/oh",
        action: "replace",
        type: annotation,
        mentions: ["SomePayload"],
      },
    ],
  },
  ...(
    [
      ["AddExamplesMap", "oneOf/0/example/birch", "replace", 1],
      ["AddExamplesArray", "oneOf/0/example/*", "add", 2],
      ["AddExamplesArray_AllOf", "allOf/0/example/*", "add", 2],
    ] as const
  ).map(([name, at, action, count], i): CompatCase => ({
    kind: "doc",
    id: `OAS-CMX-0${31 + i}`,
    area: "refs-components",
    title: `libopenapi TestCompareSchemas_Schema_${name}`,
    before: "Amber: type object with a contradicting array subschema carrying an example (no operation uses it)",
    after: "the example changed",
    rationale:
      "a documentation change of an unused component: unclassified (libopenapi: 1 non-breaking change); before, two unsatisfiable schemas were equal and nothing was reported",
    annotation: "names the example and the component",
    sources: [libopenapi(`what-changed/model/schema_test.go TestCompareSchemas_Schema_${name}`, "non-breaking")],
    docs: rewritten(`libopenapi/schema_test.TestCompareSchemas_Schema_${name}`),
    expect: [{ at: `components/schemas/Amber/${at}`, action, type: unclassified, count, mentions: ["Amber"] }],
  })),
  // ISSUE-439 (fixed) re-checked for the case matrix: inside a renamed component the inner diffs name the new
  // component and the old one; they sit at the before path (the after path is in `origin`), as every mapped node
  {
    kind: "doc",
    id: "OAS-CMX-034",
    area: "refs-components",
    title: "property changes inside a renamed component",
    before: "TypeB { a, b, fieldB } used by a request body",
    after: "TypeC { a, b, fieldC }, the request body referencing TypeC",
    rationale:
      "TypeB is renamed to TypeC (more than half of the fields equal, the reference repointed); fieldB removed (risky) and fieldC added (non-breaking) at the usage and in the component",
    annotation: "names the component as `TypeC` (renamed from `TypeB`)",
    sources: [
      openapitools("core/src/test/java/org/openapitools/openapidiff/core/SchemaDiffTest.java testAnyOfDiff (reduced)"),
    ],
    docs: (
      [
        ["TypeB", "fieldB"],
        ["TypeC", "fieldC"],
      ] as const
    ).map(([name, field]) => ({
      openapi: "3.0.3",
      info,
      paths: {
        "/a": {
          post: {
            requestBody: { content: { "application/json": { schema: { $ref: `#/components/schemas/${name}` } } } },
            responses: ok,
          },
        },
      },
      components: {
        schemas: {
          [name]: {
            type: "object",
            properties: { a: { type: "string" }, b: { type: "string" }, [field]: { type: "string" } },
          },
        },
      },
    })) as [unknown, unknown],
    expect: [
      { at: `${BODY}/properties/fieldB`, action: "remove", type: risky, mentions: ["fieldB"] },
      { at: `${BODY}/properties/fieldC`, action: "add", type: nonBreaking, mentions: ["fieldC"] },
      { at: "components/schemas", action: "rename", type: annotation, mentions: ["TypeB", "TypeC"] },
      {
        // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
        at: "components/schemas/TypeC/properties/fieldB",
        action: "remove",
        type: risky,
        mentions: ["`TypeC` (renamed from `TypeB`)"],
      },
      {
        // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
        at: "components/schemas/TypeC/properties/fieldC",
        action: "add",
        type: nonBreaking,
        mentions: ["`TypeC` (renamed from `TypeB`)"],
      },
    ],
  },
  // ISSUE-455 (follow-up): of two schemas that accept no value, only what an annotation keyword says is reported; a
  // validation keyword written differently changes nothing
  {
    kind: "doc",
    id: "OAS-CMX-035",
    area: "request-body",
    title: "fork array of types no changes when null moves in combiner hierarchy",
    before: "allOf [allOf [null, string], allOf [integer, boolean]] (accepts nothing)",
    after: "allOf [allOf [string], allOf [null, integer, boolean]] (accepts nothing)",
    rationale: "both schemas accept no value: no change (the fork's test expects none)",
    annotation: "none",
    sources: [
      fork(
        "test/json-schema.array-of-types.test.ts OAS 3.1 array of types no changes when null moves in combiner hierarchy",
        "no changes",
      ),
    ],
    docs: rewritten("fork/json-schema.array-of-types.null-moves-in-combiner-hierarchy"),
    expect: [],
  },
  // ISSUE-441 (follow-up): a reference that leads only to references back to itself (`OK: { $ref: OK }`) has no schema
  // to expand; the chain end of the other side must not mark the pair as compared
  {
    kind: "doc",
    id: "OAS-CMX-036",
    area: "refs-components",
    title: "libopenapi TestCompareSchemas_CheckRefChangeCircular_Left",
    before: "OK: { $ref: OK } (a reference to itself), used by a request and a response",
    after: "OK: { $ref: Amber }, Amber: { type: int }",
    rationale:
      "the before schema is no schema (a reference loop): the reference is replaced, unclassified, at the component and at each usage",
    annotation: "names the reference",
    sources: [
      libopenapi("what-changed/model/schema_test.go TestCompareSchemas_CheckRefChangeCircular_Left", "modified"),
    ],
    docs: rewritten("libopenapi/schema_test.TestCompareSchemas_CheckRefChangeCircular_Left"),
    expect: [
      {
        at: [
          "components/schemas/OK/$ref",
          "paths/~1x/post/requestBody/content/application~1json/schema/$ref",
          "paths/~1x/get/responses/200/content/application~1json/schema/$ref",
        ],
        action: "replace",
        type: unclassified,
        count: 3,
      },
    ],
  },
  {
    // ISSUE-440 follow-up: an allOf inside a property of the merged target inlined its reference above every node
    kind: "doc",
    id: "OAS-CMX-037",
    area: "refs-components",
    title: "a component used inside an allOf-merged parent, once through a property allOf and once as array items",
    before: "Issue: allOf [IssueBase]; IssueBase.properties: { owner: allOf [User], assignees: items User }",
    after: "User.following_url type string -> integer",
    rationale:
      "the merge of Issue inlines IssueBase only; User under assignees is a usage like any other, so the type change is reported there as well as at the merged owner (allOf merges inline User in the components that merge it)",
    annotation: "names the property",
    sources: [{ tool: "bench", ref: "parity fixture oas-github-1000: simple-user under issue assignees" }],
    docs: [false, true].map((changed) => ({
      openapi: "3.0.0",
      info,
      paths: {
        "/a": {
          get: {
            responses: {
              200: {
                description: "ok",
                content: { "application/json": { schema: { $ref: "#/components/schemas/Issue" } } },
              },
            },
          },
        },
      },
      components: {
        schemas: {
          Issue: { allOf: [{ $ref: "#/components/schemas/IssueBase" }] },
          IssueBase: {
            type: "object",
            properties: {
              owner: { allOf: [{ $ref: "#/components/schemas/User" }] },
              assignees: { type: "array", items: { $ref: "#/components/schemas/User" } },
            },
          },
          User: { type: "object", properties: { following_url: { type: changed ? "integer" : "string" } } },
        },
      },
    })) as [unknown, unknown],
    expect: [
      {
        at: [
          "components/schemas/User/properties/following_url/type",
          "components/schemas/IssueBase/properties/owner/properties/following_url/type",
          "components/schemas/Issue/properties/owner/properties/following_url/type",
          `${RESPONSE}/properties/owner/properties/following_url/type`,
          `${RESPONSE}/properties/assignees/items/properties/following_url/type`,
        ],
        action: "replace",
        type: breaking,
        mentions: ["following_url"],
        count: 5,
      },
    ],
  },
  {
    // ISSUE-440 follow-up: a reference the allOf merge inlined was kept opaque wherever it was used below the merge
    kind: "doc",
    id: "OAS-CMX-038",
    area: "refs-components",
    title: "a component merged by allOf and also used by a property next to that allOf",
    before: "Issue: { allOf: [Base], properties: { parent: Base, list: items Base } }",
    after: "Base.id type string -> integer",
    rationale:
      "Base is no cycle: each use is expanded, so the type change is reported at the merged Issue and at both properties, as well as at the components",
    annotation: "names the property",
    sources: [{ tool: "asd", ref: "temp/case-matrix-fixes/sib (sibling usage of a component inlined by allOf)" }],
    docs: [false, true].map((changed) => ({
      openapi: "3.0.0",
      info,
      paths: {
        "/a": {
          get: {
            responses: {
              200: {
                description: "ok",
                content: { "application/json": { schema: { $ref: "#/components/schemas/Issue" } } },
              },
            },
          },
        },
      },
      components: {
        schemas: {
          Issue: {
            allOf: [{ $ref: "#/components/schemas/Base" }],
            properties: {
              parent: { $ref: "#/components/schemas/Base" },
              list: { type: "array", items: { $ref: "#/components/schemas/Base" } },
            },
          },
          Base: { type: "object", properties: { id: { type: changed ? "integer" : "string" } } },
        },
      },
    })) as [unknown, unknown],
    expect: [
      {
        at: [
          "components/schemas/Base/properties/id/type",
          "components/schemas/Issue/properties/id/type",
          `${RESPONSE}/properties/id/type`,
          `${RESPONSE}/properties/parent/properties/id/type`,
          `${RESPONSE}/properties/list/items/properties/id/type`,
        ],
        action: "replace",
        type: breaking,
        mentions: ["id"],
        count: 5,
      },
    ],
  },
  {
    // ISSUE-456 (fixed): the OpenAPI 3.1 form of AD-COMBINATORS-143 (openapitools RecursiveSchemaTest testDiffAllOfWrappedAgainstBareCycle) (a reference with a sibling description, which the
    // normalization turns into an allOf wrapper, replaced by the bare reference inside a recursion)
    kind: "doc",
    id: "OAS-CMX-039",
    area: "refs-components",
    title: "a description next to a reference into a recursion removed",
    before: "Entry.first: { $ref: First, description }, First.second: Second, Second.first: First",
    after: "Entry.first: { $ref: First }",
    rationale:
      "only the description is removed: the recursion behind the reference is the same on both sides and unrolls to the same depth",
    annotation: "names the property and the component",
    sources: [
      {
        tool: "asd",
        ref: "temp/originals-fixes/i456b (OpenAPI 3.1 form of AD-COMBINATORS-143 (openapitools RecursiveSchemaTest testDiffAllOfWrappedAgainstBareCycle))",
      },
    ],
    docs: [true, false].map((described) => ({
      openapi: "3.1.0",
      info,
      paths: {
        "/a": {
          get: {
            responses: {
              200: {
                description: "ok",
                content: { "application/json": { schema: { $ref: "#/components/schemas/Entry" } } },
              },
            },
          },
        },
      },
      components: {
        schemas: {
          Entry: {
            type: "object",
            properties: {
              first: { $ref: "#/components/schemas/First", ...(described ? { description: "d" } : {}) },
            },
          },
          First: {
            type: "object",
            properties: {
              name: { type: "string" },
              second: { $ref: "#/components/schemas/Second", description: "s" },
            },
          },
          Second: {
            type: "object",
            properties: { first: { $ref: "#/components/schemas/First", description: "f" } },
          },
        },
      },
    })) as [unknown, unknown],
    expect: [
      {
        at: "components/schemas/Entry/properties/first/description",
        action: "remove",
        type: annotation,
        mentions: ["first"],
      },
    ],
  },
  {
    // ISSUE-459 (fixed): the reverse direction of AD-REFS-COMPONENTS-072 (oasdiff TestCircularSchemaRefs); a reference closing a
    // cycle replaced by an inline schema was compared opaquely (the `$ref` removed, the inline keywords added)
    kind: "doc",
    id: "OAS-CMX-040",
    area: "refs-components",
    title: "a reference to the containing schema replaced by an inline schema",
    before: "Node.children.items: { $ref: Node }",
    after: "Node.children.items: { type: object, properties: { name } }",
    rationale:
      "the inline schema is compared with the content of the schema the reference named: the nested `children` property is removed, no `$ref` or `type` diff",
    annotation: "names the property and its location",
    sources: [{ tool: "oasdiff", ref: "diff/diff_test.go TestCircularSchemaRefs (reversed)" }],
    docs: [true, false].map((recursive) => ({
      openapi: "3.0.1",
      info,
      paths: {
        "/a": {
          get: {
            responses: {
              200: {
                description: "ok",
                content: { "application/json": { schema: { $ref: "#/components/schemas/Node" } } },
              },
            },
          },
        },
      },
      components: {
        schemas: {
          Node: {
            type: "object",
            properties: {
              name: { type: "string" },
              children: {
                type: "array",
                items: recursive
                  ? { $ref: "#/components/schemas/Node" }
                  : { type: "object", properties: { name: { type: "string" } } },
              },
            },
          },
        },
      },
    })) as [unknown, unknown],
    expect: [
      {
        at: [
          "components/schemas/Node/properties/children/items/properties/children",
          `${RESPONSE}/properties/children/items/properties/children`,
        ],
        action: "remove",
        type: nonBreaking,
        mentions: ["children"],
        count: 2,
      },
    ],
  },
]

runCases("openapi", "case-matrix", cases, import.meta.filename)
