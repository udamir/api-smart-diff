// OpenAPI scenarios of the cross-tool case matrix (every comparing test of the other diff tools run through asd): the
// originating test documents, unchanged, from test/resources/compat/case-matrix/<tool>/<test> (the tool's license is
// in test/resources/compat/case-matrix/SOURCES.txt), and the minimal pair the disagreement was reduced to. Each case
// carries the area of the existing table it belongs to.

import { readFileSync } from "node:fs"
import { join } from "node:path"

import { annotation, breaking, nonBreaking, unclassified } from "../../../src"
import { type CaseSource, type CompatCase, runCases } from "../../helpers/compat"
import { yaml } from "../../helpers"

const RESOURCES = join(import.meta.dirname, "../../resources/compat/case-matrix")

/** The before and after documents of an originating test, as the case matrix materialized them. */
const original = (dir: string): [unknown, unknown] => [
  JSON.parse(readFileSync(join(RESOURCES, dir, "before.json"), "utf8")),
  JSON.parse(readFileSync(join(RESOURCES, dir, "after.json"), "utf8")),
]

const openapitools = (ref: string, verdict?: string): CaseSource => ({
  tool: "openapi-diff",
  ref,
  ...(verdict ? { verdict } : {}),
})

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
    before: "Pet: oneOf [Cat, Dog, Lizard] with a discriminator; each child allOf [Pet]",
    after: "Dog renamed to MyDog with every reference",
    rationale: "the same schemas under a new name: the comparison ends and reports the rename only",
    annotation: "names both component keys",
    sources: [
      openapitools("OneOfDiffTest.java testDiffSameWithOneOf (oneOf_diff_2.yaml -> oneOf_diff_3.yaml)", "no changes"),
    ],
    docs: original("openapitools/OneOfDiffTest.testDiffSameWithOneOf"),
    expect: [{ at: "components/schemas", action: "rename", type: annotation, mentions: ["Dog", "MyDog"] }],
  },
  {
    kind: "doc",
    id: "OAS-CMX-003",
    area: "refs-components",
    title: "OpenAPITools testDiffDifferentMapping: a discriminator mapping added to a recursive polymorphic schema",
    before: "Pet: oneOf [Cat, Dog, Lizard], discriminator { propertyName }; each child allOf [Pet]",
    after: "discriminator mapping { dog: Dog } added",
    rationale:
      "the comparison ends; a mapping is added (non-breaking in the response): at Pet, at the response that uses it, and in every child that inlines Pet through its allOf",
    annotation: "names the discriminator mapping",
    sources: [
      openapitools(
        "OneOfDiffTest.java testDiffDifferentMapping (oneOf_diff_1.yaml -> oneOf_diff_2.yaml)",
        "changed operation",
      ),
    ],
    docs: original("openapitools/OneOfDiffTest.testDiffDifferentMapping"),
    expect: [
      {
        at: "paths/~1pet~1findByStatus/get/responses/200/content/application~1json/schema/properties/pets/items/discriminator/mapping",
        action: "add",
        type: nonBreaking,
        mentions: ["discriminator mapping"],
      },
      { at: "components/schemas/Pet/discriminator/mapping", action: "add", type: nonBreaking },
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
    before: "Pet: object with pet_type; Cat, Dog, Lizard: allOf [Pet] + own property",
    after: "Pet gains oneOf [Cat, Dog, Lizard] and a discriminator",
    rationale:
      "the comparison ends; the response may now take the shapes of the new branches (breaking in the response, as the originating test asserts incompatible)",
    annotation: "names the oneOf schema",
    sources: [
      openapitools(
        "OneOfDiffTest.java testComposedSchema (composed_schema_1.yaml -> composed_schema_2.yaml)",
        "incompatible",
      ),
    ],
    docs: original("openapitools/OneOfDiffTest.testComposedSchema"),
    expect: [
      {
        at: [
          "paths/~1pet~1findByStatus/get/responses/200/content/application~1json/schema/oneOf/1",
          "paths/~1pet~1findByStatus/get/responses/200/content/application~1json/schema/oneOf/2",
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
]

runCases("openapi", "case-matrix", cases, import.meta.filename)
