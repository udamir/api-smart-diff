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

  // SPEC item 3, D-19 (Phase 3: the shape of the alternative switch; the class is Phase 5, so none is asserted here)
  describe("alternatives in one slot (D-19)", () => {
    const withDefault = (slot: Record<string, unknown>) =>
      pgDoc({
        tables: { t: { properties: { id: "int", c: { type: "int", nullable: false, name: "c", ...slot } } } },
      })

    it("T-09 default to $default is one replace at the after key, no rename, merged keeps nullable and name as written", () => {
      const result = compareDbApi(withDefault({ default: 0 }), withDefault({ $default: "0" }), { sourcePaths: true })
      expect(result.errors).toBeUndefined()
      expect(result.diffs).toHaveLength(1)
      const [diff] = result.diffs
      expect(diff.action).toBe("replace")
      expect(diff.path).toEqual(["tables", "t", "properties", "c", "$default"])
      expect(diff.origin?.before).toEqual(["tables", "t", "properties", "c", "default"])
      expect(diff.beforePath).toBe("#/tables/t/properties/c/default")
      expect(diff.afterPath).toBe("#/tables/t/properties/c/$default")
      const merged = result.merged.tables.t.properties.c
      expect(merged.$default).toBe("0")
      expect("default" in merged).toBe(false)
      expect(merged.nullable).toBe(false)
      expect(merged.name).toBe("c")
      expect(merged.$diff.$default).toMatchObject({ action: "replace", replaced: 0 })
    })

    it("T-09 defaultSequence to default is one replace, no rename", () => {
      const doc = (slot: Record<string, unknown>) =>
        pgDoc({
          sequences: { s: { type: "bigint" } },
          tables: { t: { properties: { c: { type: "bigint", ...slot } } } },
        })
      const result = compareDbApi(doc({ defaultSequence: "#/sequences/s" }), doc({ default: 0 }), { sourcePaths: true })
      expect(result.errors).toBeUndefined()
      expect(result.diffs).toHaveLength(1)
      expect(result.diffs[0].action).toBe("replace")
      expect(result.diffs[0].path).toEqual(["tables", "t", "properties", "c", "default"])
      expect(result.diffs[0].origin?.before).toEqual(["tables", "t", "properties", "c", "defaultSequence"])
      expect(result.diffs[0].beforePath).toBe("#/tables/t/properties/c/defaultSequence")
      expect(result.diffs[0].afterPath).toBe("#/tables/t/properties/c/default")
    })

    it("T-11 keys to $keys with the same field is one replace, no rename", () => {
      const doc = (slot: Record<string, unknown>) =>
        pgDoc({ tables: { t: { properties: { id: "int", customer_id: "int" }, indexes: { by_customer: slot } } } })
      const result = compareDbApi(doc({ keys: ["customer_id"] }), doc({ $keys: ["customer_id"] }))
      expect(result.errors).toBeUndefined()
      expect(result.diffs).toHaveLength(1)
      expect(result.diffs[0].action).toBe("replace")
      expect(result.diffs[0].path).toEqual(["tables", "t", "indexes", "by_customer", "$keys"])
    })
  })

  // SPEC item 3, D-27 (the order parts that D-27's resolvers decide: enum labels, `lifecycleOrder`, map key order)
  describe("order (D-27)", () => {
    it("T-12 enum labels swapped is one risky diff on the enum", () => {
      const doc = (labels: string[]) => pgDoc({ enums: { order_state: labels } })
      const result = compareDbApi(doc(["new", "paid"]), doc(["paid", "new"]))
      expect(result.diffs).toHaveLength(1)
      expect(result.diffs[0].type).toBe("risky")
      expect(result.diffs[0].path.slice(0, 2)).toEqual(["enums", "order_state"])
    })

    it("T-12 lifecycleOrder swapped is one risky diff at lifecycleOrder", () => {
      const doc = (order: string[]) =>
        pgDoc({
          tables: {
            t: {
              properties: { created: "timestamp" },
              lifecycle: {
                Archive: { $at: "created + INTERVAL 30 DAY", action: "move" },
                Expire: { $at: "created + INTERVAL 365 DAY", action: "delete" },
              },
              lifecycleOrder: order,
            },
          },
        })
      const result = compareDbApi(doc(["Archive", "Expire"]), doc(["Expire", "Archive"]))
      expect(result.diffs).toHaveLength(1)
      expect(result.diffs[0].type).toBe("risky")
      expect(result.diffs[0].path).toEqual(["tables", "t", "lifecycleOrder"])
    })

    it("T-12 reordered map keys are no diff", () => {
      const before = pgDoc({ tables: { t: { properties: { a: "int", b: "text" } }, u: { properties: { x: "int" } } } })
      const after = pgDoc({ tables: { u: { properties: { x: "int" } }, t: { properties: { b: "text", a: "int" } } } })
      expect(compareDbApi(before, after).diffs).toEqual([])
    })
  })
})

// D-19 exclusions (V3-08): no alternatives inside components or literal values, `$ref` never paired
describe("dbapi alternatives: exclusions (D-19, D-41)", () => {
  const slotReplaces = (diffs: { origin?: { before: (string | number)[] } }[]) => diffs.filter((diff) => diff.origin)

  it("T-09 JSON Schema $id to id in components.schemas is a remove and an add, not one slot replace", () => {
    const doc = (schema: Record<string, unknown>) =>
      pgDoc({ components: { schemas: { S: { type: "object", ...schema } } } })
    const result = compareDbApi(doc({ $id: "x" }), doc({ id: "x" }))
    expect(result.diffs.map((diff) => diff.action).sort()).toEqual(["add", "remove"])
    expect(slotReplaces(result.diffs)).toEqual([])
  })

  it("T-09 keys of a literal default and of an $ext payload are data: a remove and an add each", () => {
    const doc = (literal: Record<string, unknown>) =>
      pgDoc({ tables: { t: { properties: { d: { type: "jsonb", default: literal } }, $ext: literal } } })
    const result = compareDbApi(doc({ a: 1 }), doc({ $a: 1 }))
    expect(result.diffs.map((diff) => diff.action).sort()).toEqual(["add", "add", "remove", "remove"])
    expect(slotReplaces(result.diffs)).toEqual([])
  })

  it("T-09 ref to $ref is never an alternative pair", () => {
    const doc = (slot: Record<string, unknown>) =>
      pgDoc({ tables: { t: { properties: { c: { type: "int", ...slot } } } } })
    const result = compareDbApi(doc({ ref: "x" }), doc({ $ref: "x" }))
    expect(result.diffs.map((diff) => diff.action).sort()).toEqual(["add", "remove"])
    expect(slotReplaces(result.diffs)).toEqual([])
  })
})
