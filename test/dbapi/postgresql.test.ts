import { compareDbApi, type Diff } from "../../src"
import { pgDoc } from "./helpers"

const orderDiffs = (diffs: Diff[]) => diffs.filter((diff) => diff.path.includes("propertyOrder"))

describe("dbapi PostgreSQL: column order (D-04, D-27)", () => {
  const table = (columns: string[], order?: string[]) =>
    pgDoc({
      tables: {
        t: {
          properties: Object.fromEntries(columns.map((name) => [name, "int"])),
          ...(order ? { propertyOrder: order } : {}),
        },
      },
    })

  it("T-69 a column appended at the end gives no order diff, only the non-breaking add", () => {
    const result = compareDbApi(table(["a", "b"], ["a", "b"]), table(["a", "b", "c"], ["a", "b", "c"]))
    expect(orderDiffs(result.diffs)).toEqual([])
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "add", type: "non-breaking" })
  })

  it("T-69 a column inserted in the middle is one risky order diff at /propertyOrder", () => {
    const result = compareDbApi(table(["a", "b"], ["a", "b"]), table(["a", "c", "b"], ["a", "c", "b"]))
    const order = orderDiffs(result.diffs)
    expect(order).toHaveLength(1)
    expect(order[0]).toMatchObject({ action: "replace", type: "risky", path: ["tables", "t", "propertyOrder"] })
    expect(result.diffs).toHaveLength(2)
  })

  it("T-69 two columns swapped is one risky order diff at /propertyOrder", () => {
    const result = compareDbApi(table(["a", "b", "c"], ["a", "b", "c"]), table(["a", "b", "c"], ["a", "c", "b"]))
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "replace", type: "risky", path: ["tables", "t", "propertyOrder"] })
  })

  it("T-69 a removed column gives no order diff, only the breaking remove", () => {
    const result = compareDbApi(table(["a", "b", "c"], ["a", "b", "c"]), table(["a", "c"], ["a", "c"]))
    expect(orderDiffs(result.diffs)).toEqual([])
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ action: "remove", type: "breaking" })
  })

  it("T-69 propertyOrder absent on one side gives no diff, in both directions", () => {
    expect(compareDbApi(table(["a", "b"]), table(["a", "b"], ["a", "b"])).diffs).toEqual([])
    expect(compareDbApi(table(["a", "b"], ["a", "b"]), table(["a", "b"])).diffs).toEqual([])
  })

  it("T-69 a MongoDB collection's propertyOrder swapped is one annotation diff", () => {
    const doc = (order: string[]) => ({
      dbapi: "0.1.0",
      database: { type: "mongodb" },
      collections: { products: { properties: { a: "string", b: "string" }, propertyOrder: order } },
    })
    const result = compareDbApi(doc(["a", "b"]), doc(["b", "a"]))
    expect(result.diffs).toHaveLength(1)
    expect(result.diffs[0]).toMatchObject({ type: "annotation", path: ["collections", "products", "propertyOrder"] })
  })
})

describe("dbapi PostgreSQL: lifecycleOrder on one side (D-27, V3-03)", () => {
  const doc = (order?: string[]) =>
    pgDoc({
      tables: {
        t: {
          properties: { created: "timestamp" },
          lifecycle: {
            Archive: { $at: "created + INTERVAL 30 DAY", action: "move" },
            Expire: { $at: "created + INTERVAL 365 DAY", action: "delete" },
          },
          ...(order ? { lifecycleOrder: order } : {}),
        },
      },
    })

  it("T-69 lifecycleOrder absent on one side gives no diff, in both directions", () => {
    expect(compareDbApi(doc(), doc(["Archive", "Expire"])).diffs).toEqual([])
    expect(compareDbApi(doc(["Archive", "Expire"]), doc()).diffs).toEqual([])
  })
})
