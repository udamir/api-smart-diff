import { compareDbApi } from "../../src"
import { pgDoc } from "./helpers"

const column = (descriptor: unknown) => pgDoc({ tables: { t: { properties: { c: descriptor, d: "int" } } } })

describe("dbapi SPEC comparison and preservation", () => {
  // SPEC item 1: absent, null, false and empty are different or equal as the SPEC says
  it("T-08 default absent vs null is a diff", () => {
    const result = compareDbApi(column({ type: "text" }), column({ type: "text", default: null }))
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0].path.slice(0, 4)).toEqual(["tables", "t", "properties", "c"])
    expect(result.diffs[0].description).toBeTruthy()
  })

  it("T-08 unique: false vs absent is no diff", () => {
    const result = compareDbApi(column({ type: "text" }), column({ type: "text", unique: false }))
    expect(result.diffs).toEqual([])
  })

  it("T-08 comment empty string vs absent is a diff", () => {
    const result = compareDbApi(column({ type: "text" }), column({ type: "text", comment: "" }))
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0].path.slice(-1)[0]).toBe("comment")
  })

  it("T-08 nullable: false vs absent is no diff", () => {
    const result = compareDbApi(column({ type: "text" }), column({ type: "text", nullable: false }))
    expect(result.diffs).toEqual([])
  })
})
