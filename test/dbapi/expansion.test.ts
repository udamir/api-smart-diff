import { compareDbApi } from "../../src"
import { exampleDocuments, exampleFiles, loadExampleFile } from "./helpers"

// the verbatim copy of `@dbapi/tools` normalize (D-06), loaded lazily so a missing module fails each test, not the file
const asdNormalize = async (): Promise<(document: object) => Record<string, any>> =>
  (await import("../../src/dbapi/dbapi.normalize")).normalize

const documents = exampleDocuments()

describe("dbapi expansion", () => {
  it("T-05 the 41 example files exist", () => {
    expect(exampleFiles()).toHaveLength(41)
    expect(documents).toHaveLength(38)
  })

  it.each(exampleFiles())("T-05 asd normalize copy equals @dbapi/tools normalize: %s", async (file) => {
    const tools = (await import("@dbapi/tools")) as { normalize: (document: object) => unknown }
    const normalize = await asdNormalize()
    const input = loadExampleFile(file) as object
    if (!input || typeof input !== "object" || !("dbapi" in input)) {
      // fragments of the split example: both functions treat any object the same way
      expect(normalize(structuredClone(input) as object)).toEqual(tools.normalize(structuredClone(input) as object))
      return
    }
    expect(normalize(structuredClone(input))).toEqual(tools.normalize(structuredClone(input)))
  })

  describe.each(documents.map(({ name, document }) => [name, document] as const))("T-06 %s", (_name, document) => {
    it("T-06 compact vs expanded: 0 diffs both ways, merged equals the after input", async () => {
      const normalize = await asdNormalize()
      const expanded = normalize(structuredClone(document))

      const forward = compareDbApi(document, expanded)
      expect(forward.diffs).toEqual([])
      expect(forward.merged).toEqual(expanded)

      const backward = compareDbApi(expanded, document)
      expect(backward.diffs).toEqual([])
      expect(backward.merged).toEqual(document)
    })
  })

  it("T-06 compact enum list equals the expanded {enum} form (list members, D-11)", () => {
    const base = { dbapi: "0.1.0", database: { type: "postgresql" } }
    const compact = { ...base, enums: { order_state: ["new", "paid"] } }
    const expanded = { ...base, enums: { order_state: { enum: ["new", "paid"] } } }

    for (const [before, after] of [
      [compact, expanded],
      [expanded, compact],
    ]) {
      const result = compareDbApi(before, after)
      expect(result.diffs).toEqual([])
      expect(result.merged).toEqual(after)
    }
  })

  describe.each(documents.map(({ name, document }) => [name, document] as const))("T-07 %s", (_name, document) => {
    it("T-07 expandMember of every top-level declaration equals the member of the whole-document normalize", async () => {
      const { expandMember, normalize } = {
        ...(await import("../../src/dbapi/dbapi.expand")),
        normalize: await asdNormalize(),
      }
      const whole = normalize(structuredClone(document))
      let checked = 0
      for (const [collection, members] of Object.entries(document)) {
        if (["dbapi", "info", "database"].includes(collection)) continue
        if (!members || typeof members !== "object" || Array.isArray(members)) continue
        for (const [key, member] of Object.entries(members as Record<string, any>)) {
          if (collection === "extensions") {
            for (const [name, value] of Object.entries(member as Record<string, any>)) {
              expect(expandMember(document, [collection, key, name], structuredClone(value))).toEqual(
                whole[collection][key][name],
              )
              checked++
            }
            continue
          }
          expect(expandMember(document, [collection, key], structuredClone(member))).toEqual(whole[collection][key])
          checked++
        }
      }
      expect(checked).toBeGreaterThan(0)
    })
  })
})
