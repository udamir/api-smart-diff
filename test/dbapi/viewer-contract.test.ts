// T-88 (R-12): the contract between the DBAPI `merged` document and its consumer, the api-diff-viewer. The viewer
// projects `merged` with `outline()` (a copy in test/helpers/dbapi-outline.ts) into items with change counts and
// references; these tests pin what that projection reads (design § Cross-project contract, items 2–7 and 9).

import { apiCompare } from "../../src"
import { type DbApiItem, outline, pointerPath } from "../helpers/dbapi-outline"
import { clone, loadExample } from "./helpers"

const byPointer = (items: DbApiItem[]) => new Map(items.map((item) => [item.pointer, item]))

// the PostgreSQL example after a compact column change, a table rename by `id`, an enum label added, a column
// reorder, a column flag removed and an index removed; the pointers that name the renamed table follow the rename
const changedPostgres = () => {
  const before = loadExample("postgresql")
  const edited = clone(before)
  edited.tables.customers.properties.id = "integer"
  edited.tables.customers.propertyOrder = ["email", "id"]
  delete edited.tables.customers.properties.email.unique
  edited.enums.order_state = ["new", "paid", "shipped"]
  const { orders, ...tables } = edited.tables
  delete orders.indexes.note_search
  edited.tables = { ...tables, purchases: orders }
  const after = JSON.parse(JSON.stringify(edited).replace(/#\/tables\/orders\//g, "#/tables/purchases/"))
  return { before, after }
}

describe("T-88 DBAPI viewer contract", () => {
  it("the viewer's own document: one type change gives the counts [1, 1, 0]", () => {
    const doc = (type: string) => ({
      dbapi: "0.1.0",
      tables: { "a/b ~": { properties: { id: { type } } } },
      extensions: { labels: { L: { target: "#/tables/a~1b%20~0" } } },
    })
    const { diffs, merged } = apiCompare(doc("int"), doc("bigint"))
    expect(diffs.map((diff) => [diff.type, diff.action, diff.path.join("/")])).toEqual([
      ["risky", "replace", "tables/a/b ~/properties/id/type"],
    ])
    const items = outline(merged)
    expect(items.map((item) => item.changes)).toEqual([1, 1, 0])
    expect(pointerPath(items[1].pointer)).toEqual(["tables", "a/b ~", "properties", "id"])
    expect(items[2].references).toEqual([items[0].pointer])
    expect(() => pointerPath("other.yaml#/tables/T")).toThrow()
    expect(outline({ openapi: "3.0.0" })).toEqual([])
  })

  it("an unchanged document: the root keeps `dbapi`, compact members get no item, every count is 0", () => {
    const before = loadExample("postgresql")
    const { diffs, merged } = apiCompare(before, clone(before))
    expect(diffs).toEqual([])
    expect((merged as Record<string, unknown>).dbapi).toBe("0.1.0")
    const items = outline(merged)
    expect(items).toEqual(outline(before))
    expect(items.every((item) => item.changes === 0)).toBe(true)
    // `id: bigint` is a compact (string) column: no item of its own
    expect(byPointer(items).has("#/tables/customers/properties/id")).toBe(false)
  })

  describe("a changed PostgreSQL document", () => {
    const { before, after } = changedPostgres()
    const { diffs, merged } = apiCompare(before, after)
    const items = byPointer(outline(merged))
    const tables = (merged as Record<string, any>).tables

    it("the comparison reports each change once", () => {
      expect(diffs.map((diff) => `${diff.type} ${diff.action} ${diff.path.join("/")}`).sort()).toEqual(
        [
          "breaking rename tables",
          "non-breaking add enums/order_state/enum/2",
          "non-breaking add tables/order_audit/properties/new_state/type/enum/2",
          "non-breaking add tables/order_audit/properties/old_state/type/enum/2",
          "non-breaking add tables/purchases/properties/state/type/enum/2",
          "non-breaking remove tables/customers/properties/email/unique",
          "non-breaking remove tables/purchases/indexes/note_search",
          "risky replace tables/customers/properties/id/type",
          "risky replace tables/customers/propertyOrder",
        ].sort(),
      )
    })

    it("item 2-3: a changed compact column stays compact, with one meta entry in its parent", () => {
      expect(tables.customers.properties.id).toBe("integer")
      expect(tables.customers.properties.$diff).toEqual({
        id: { action: "replace", type: "risky", replaced: "bigint" },
      })
      expect(items.has("#/tables/customers/properties/id")).toBe(false)
      // the table counts the column change, the column order and the `unique` flag of `email`
      expect(items.get("#/tables/customers")!.changes).toBe(3)
      expect(items.get("#/tables/customers/properties/email")!.changes).toBe(1)
    })

    it("item 4: a rename is one meta under the new key, counted once by the renamed item", () => {
      expect(tables.$diff).toEqual({ purchases: { action: "rename", type: "breaking", replaced: "orders" } })
      expect(items.has("#/tables/orders")).toBe(false)
      // own rename + the enum change at `state` + the removed index
      expect(items.get("#/tables/purchases")!.changes).toBe(3)
    })

    it("item 5: an enum change is a `type` meta on every column that uses it", () => {
      expect(tables.purchases.properties.state.$diff).toEqual({ type: { action: "replace", type: "non-breaking" } })
      expect(items.get("#/tables/purchases/properties/state")!.changes).toBe(1)
      expect(items.get("#/tables/order_audit/properties/old_state")!.changes).toBe(1)
      // `new_state` is a compact column: its table counts the change
      expect(items.has("#/tables/order_audit/properties/new_state")).toBe(false)
      expect(items.get("#/tables/order_audit")!.changes).toBe(2)
    })

    it("item 6: a column order change is one array meta at `propertyOrder`", () => {
      expect(tables.customers.$diff).toEqual({
        propertyOrder: { action: "replace", type: "risky", replaced: ["id", "email"] },
      })
      expect(tables.customers.propertyOrder.$diff).toBeUndefined()
    })

    it("item 7: a removed declaration stays with remove meta; references are kept as written", () => {
      const removed = items.get("#/tables/purchases/indexes/note_search")!
      expect(removed.changes).toBe(1)
      expect(tables.purchases.indexes.$diff.note_search).toMatchObject({ action: "remove" })
      expect(removed.references).toEqual(["#/extensions/textSearchConfigurations/order_notes"])
      for (const item of outline(after)) {
        expect({ pointer: item.pointer, references: items.get(item.pointer)?.references }).toEqual({
          pointer: item.pointer,
          references: item.references,
        })
      }
    })
  })
})
