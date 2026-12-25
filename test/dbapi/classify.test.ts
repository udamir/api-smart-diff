import { annotation, breaking, deprecated, type DiffType, nonBreaking, risky, unclassified } from "../../src"
import { mostSevere } from "../../src/core"
import * as classify from "../../src/dbapi/dbapi.classify"

// `readerClass` is a Phase 5 export of dbapi.classify.ts; read through the namespace so a missing export fails at the call
const readerClass = (classify as { readerClass?: (reader: DiffType, loss: boolean) => DiffType }).readerClass

const ALL: DiffType[] = [breaking, risky, nonBreaking, deprecated, annotation, unclassified]
const SEVERITY: DiffType[] = [unclassified, annotation, deprecated, nonBreaking, risky, breaking]

describe("dbapi classify: readerClass (D-09, D-17)", () => {
  it("T-71 readerClass is exported by dbapi.classify", () => {
    expect(typeof readerClass).toBe("function")
  })

  it.each(ALL)("T-71 loss=false keeps the reader class %s", (reader) => {
    expect(readerClass?.(reader, false)).toBe(reader)
  })

  it.each(ALL)("T-71 loss=true gives mostSevere(%s, risky)", (reader) => {
    expect(readerClass?.(reader, true)).toBe(mostSevere([reader, risky]))
  })

  it("T-71 data loss raises annotation, deprecated, unclassified and non-breaking to risky", () => {
    for (const reader of [annotation, deprecated, unclassified, nonBreaking]) {
      expect(readerClass?.(reader, true)).toBe(risky)
    }
  })

  it("T-71 data loss never lowers a class: a breaking reader stays breaking, risky stays risky", () => {
    expect(readerClass?.(breaking, true)).toBe(breaking)
    expect(readerClass?.(risky, true)).toBe(risky)
  })

  it("T-71 the result is never less severe than the reader class, for every class and both loss flags", () => {
    for (const reader of ALL) {
      for (const loss of [true, false]) {
        const result = readerClass?.(reader, loss)
        expect(result, `${reader} loss=${loss}`).toBeDefined()
        expect(SEVERITY.indexOf(result as DiffType), `${reader} loss=${loss}`).toBeGreaterThanOrEqual(
          SEVERITY.indexOf(reader),
        )
      }
    }
  })
})
