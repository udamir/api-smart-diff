import { compareDbApi } from "../../src"
import { weakDescription } from "../helpers/compat"
import { clone, loadExample } from "./helpers"

// T-66: the MongoDB rows of the classification table (design.md § Classification table, D-20, D-23, D-34, D-35, D-37),
// on the MongoDB example as the base document.
const base = loadExample("mongodb")

const change = (edit: (doc: any) => void, from: any = base) => {
  const after = clone(from)
  edit(after)
  const result = compareDbApi(from, after)
  expect(result.errors).toBeUndefined()
  for (const diff of result.diffs) {
    expect(weakDescription(diff), diff.description).toEqual([])
  }
  return result
}
const classes = (result: { diffs: Array<{ type: string }> }) => [...new Set(result.diffs.map((diff) => diff.type))]
const only = (result: any, type: string) => {
  expect(result.diffs.length).toBeGreaterThan(0)
  expect(classes(result)).toEqual([type])
}
const oneDiff = (result: any, type: string) => {
  expect(result.diffs.map((diff: any) => `${diff.type} ${diff.path.join("/")}`)).toHaveLength(1)
  expect(result.diffs[0].type).toBe(type)
  return result.diffs[0]
}
const products = (doc: any) => doc.collections.products
const schema = (doc: any) => products(doc).$ext.validator.$jsonSchema

// a document with a plain index, a numeric field, an enum and a TTL index on both sides, for the rows that need them
const rich = () => {
  const doc = clone(base)
  const p = products(doc)
  p.properties.qty = { type: "long" }
  p.properties.kind = { type: "string" }
  p.indexes.by_qty = { keys: ["qty"] }
  p.indexes.expiry = { keys: ["qty"], $ext: { expireAfterSeconds: 3600 } }
  p.indexes.sku_active = { keys: ["sku"], unique: true, $ext: { partialFilterExpression: { active: true } } }
  p.indexes.by_kind = { keys: ["kind"], $ext: { partialFilterExpression: { active: true } } }
  const s = schema(doc)
  s.properties.qty = { bsonType: "long" }
  s.properties.kind = { bsonType: "string", enum: ["a", "b", "c"] }
  return doc
}

describe("dbapi MongoDB: collections and fields (T-66)", () => {
  it("T-66 the example compared with itself gives no diff", () => {
    expect(compareDbApi(base, clone(base)).diffs).toEqual([])
  })

  it("T-66 a collection added is non-breaking, removed is breaking", () => {
    only(
      change((d) => (d.collections.orders = { properties: { n: "int" } })),
      "non-breaking",
    )
    const removed = change((d) => {
      delete d.views.active_products
      delete d.collections.products
      delete d.grants.catalogReader_products
      delete d.grants.catalogReader_active_products
      delete d.grants.catalogEditor_products
    })
    expect(removed.diffs.some((diff) => diff.type === "breaking" && diff.action === "remove")).toBe(true)
  })

  it("T-66 an optional field added is non-breaking", () => {
    only(
      change((d) => (products(d).properties.note = { type: "string" })),
      "non-breaking",
    )
  })

  it("T-66 a required field added is non-breaking (existing documents never had it, D-37)", () => {
    only(
      change((d) => (products(d).properties.note = { type: "string", required: true })),
      "non-breaking",
    )
  })

  it("T-66 a field removed is breaking", () => {
    const result = change((d) => delete products(d).properties.tags)
    expect(classes(result)).toContain("breaking")
    expect(result.diffs.some((diff) => diff.action === "remove" && diff.type === "breaking")).toBe(true)
  })

  it("T-66 a field renamed is one breaking rename", () => {
    const result = change((d) => {
      products(d).properties.labels = products(d).properties.tags
      delete products(d).properties.tags
    })
    const renames = result.diffs.filter((diff) => diff.action === "rename")
    expect(renames).toHaveLength(1)
    expect(renames[0].type).toBe("breaking")
  })

  it("T-66 field type per relation: widened, narrowed, other family", () => {
    const narrow = rich()
    products(narrow).properties.qty = { type: "int" }
    oneDiff(
      change((d) => (products(d).properties.qty = { type: "long" }), narrow),
      "non-breaking",
    )
    oneDiff(
      change((d) => (products(d).properties.qty = { type: "int" }), rich()),
      "risky",
    )
    oneDiff(
      change((d) => (products(d).properties.title = { type: "int", required: true })),
      "breaking",
    )
  })

  it("T-66 items element type per relation, with the relation word (N3)", () => {
    const diff = oneDiff(
      change((d) => (products(d).properties.tags.items = "int")),
      "breaking",
    )
    expect(diff.description).toContain("different type family")
    expect(diff.description).toContain("tags")
  })

  it("T-66 required true to false and false to true are non-breaking (D-34, D-37)", () => {
    only(
      change((d) => (products(d).properties.title.required = false)),
      "non-breaking",
    )
    only(
      change((d) => (products(d).properties.tags.required = true)),
      "non-breaking",
    )
  })

  it("T-66 additionalProperties false to true, true to false, true to absent are non-breaking", () => {
    only(
      change((d) => (products(d).additionalProperties = false)),
      "non-breaking",
    )
    const closed = clone(base)
    products(closed).additionalProperties = false
    only(
      change((d) => (products(d).additionalProperties = true), closed),
      "non-breaking",
    )
    only(
      change((d) => delete products(d).additionalProperties),
      "non-breaking",
    )
  })
})

describe("dbapi MongoDB: validator rule set (D-23, D-37)", () => {
  it("T-66 validator added is non-breaking", () => {
    const plain = clone(base)
    delete products(plain).$ext
    only(
      change((d) => (products(d).$ext = clone(base.collections.products.$ext)), plain),
      "non-breaking",
    )
  })

  it("T-66 validator tightenings are non-breaking: required item, bsonType narrowed, enum item removed, property, additionalProperties false", () => {
    only(
      change((d) => schema(d).required.push("tags"), rich()),
      "non-breaking",
    )
    only(
      change((d) => (schema(d).properties.qty.bsonType = "int"), rich()),
      "non-breaking",
    )
    only(
      change((d) => schema(d).properties.kind.enum.pop(), rich()),
      "non-breaking",
    )
    only(
      change((d) => (schema(d).properties.note = { bsonType: "string" })),
      "non-breaking",
    )
    only(
      change((d) => (schema(d).additionalProperties = false)),
      "non-breaking",
    )
  })

  it("T-66 validator removed and loosenings are non-breaking (D-34)", () => {
    only(
      change((d) => delete products(d).$ext.validator),
      "non-breaking",
    )
    only(
      change((d) => schema(d).required.pop()),
      "non-breaking",
    )
    // D-24: `double` is not in the integer family, so `long` to `double` is another family (breaking, next test); the
    // loosening is `long` to the `number` union (row "validator | removed, or a loosening (D-34)")
    only(
      change((d) => (schema(d).properties.qty.bsonType = "number"), rich()),
      "non-breaking",
    )
    only(
      change((d) => schema(d).properties.kind.enum.push("d"), rich()),
      "non-breaking",
    )
    only(
      change((d) => delete schema(d).properties.tags),
      "non-breaking",
    )
  })

  it("T-66 validator bsonType to another family is breaking", () => {
    const result = change((d) => (schema(d).properties.title.bsonType = "int"))
    expect(classes(result)).toContain("breaking")
    // D-24: `long` (integer family) to `double` (its own family)
    only(
      change((d) => (schema(d).properties.qty.bsonType = "double"), rich()),
      "breaking",
    )
  })

  it("T-66 a bsonType list is breaking only when no before type keeps its family (D-23)", () => {
    const listed = rich()
    schema(listed).properties.qty.bsonType = ["int", "string"]
    only(
      change((d) => (schema(d).properties.qty.bsonType = ["string", "double"]), listed),
      "non-breaking",
    )
    only(
      change((d) => (schema(d).properties.qty.bsonType = ["bool", "double"]), listed),
      "breaking",
    )
    only(
      change((d) => (schema(d).properties.qty.bsonType = "string"), listed),
      "non-breaking",
    )
  })

  it("T-66 other validator keywords changed are non-breaking (later writes only)", () => {
    only(
      change((d) => (schema(d).properties.title.minLength = 3)),
      "non-breaking",
    )
    only(
      change((d) => (schema(d).properties.title.pattern = "^[a-z]+$")),
      "non-breaking",
    )
  })

  it("T-66 validationLevel and validationAction are non-breaking in both directions", () => {
    only(
      change((d) => (products(d).$ext.validationLevel = "moderate")),
      "non-breaking",
    )
    only(
      change((d) => (products(d).$ext.validationLevel = "off")),
      "non-breaking",
    )
    only(
      change((d) => (products(d).$ext.validationAction = "warn")),
      "non-breaking",
    )
    const loose = clone(base)
    products(loose).$ext.validationLevel = "off"
    products(loose).$ext.validationAction = "warn"
    only(
      change((d) => (products(d).$ext.validationLevel = "strict"), loose),
      "non-breaking",
    )
    only(
      change((d) => (products(d).$ext.validationAction = "error"), loose),
      "non-breaking",
    )
  })

  it("T-66 a validator change is reported in addition to the structured property change (D-23: two facts)", () => {
    const result = change((d) => {
      products(d).properties.title.type = "int"
      schema(d).properties.title.bsonType = "int"
    })
    expect(result.diffs.filter((diff) => diff.type === "breaking")).toHaveLength(2)
  })

  it("T-66 validator descriptions name the property and never leak the expansion key (N2)", () => {
    const result = change((d) => (schema(d).properties.title.bsonType = "int"))
    for (const diff of result.diffs) {
      expect(diff.description).not.toContain("$ext.expression")
      expect(diff.description).not.toContain("expression")
      expect(diff.description).toContain("title")
      expect(diff.description).toContain("MongoDB collection `products`")
    }
  })
})

describe("dbapi MongoDB: indexes (D-20, D-35, D-37)", () => {
  it("T-66 a plain index added, removed, renamed, keys or direction changed is non-breaking", () => {
    only(
      change((d) => (products(d).indexes.by_active = { keys: ["active"] })),
      "non-breaking",
    )
    only(
      change((d) => delete products(d).indexes.by_qty, rich()),
      "non-breaking",
    )
    only(
      change((d) => {
        products(d).indexes.qty_idx = products(d).indexes.by_qty
        delete products(d).indexes.by_qty
      }, rich()),
      "non-breaking",
    )
    only(
      change((d) => (products(d).indexes.by_qty.keys = ["qty", "sku"]), rich()),
      "non-breaking",
    )
    only(
      change((d) => (products(d).indexes.by_qty.keys = [{ field: "qty", direction: "desc" }]), rich()),
      "non-breaking",
    )
  })

  it("T-66 a text index removed or renamed is breaking", () => {
    const removed = change((d) => delete products(d).indexes.title_search)
    expect(removed.diffs.some((diff) => diff.action === "remove" && diff.type === "breaking")).toBe(true)
    const renamed = change((d) => {
      products(d).indexes.search_title = products(d).indexes.title_search
      delete products(d).indexes.title_search
    })
    expect(renamed.diffs.some((diff) => diff.action === "rename" && diff.type === "breaking")).toBe(true)
  })

  it("T-66 a text index added is non-breaking, its keys changed are risky", () => {
    const plain = clone(base)
    delete products(plain).indexes.title_search
    only(
      change((d) => (products(d).indexes.title_search = { keys: ["title"], method: "text" }), plain),
      "non-breaking",
    )
    only(
      change((d) => (products(d).indexes.title_search.keys = ["title", "sku"])),
      "risky",
    )
  })

  it("T-66 an index made unique, or a unique index added, is risky; made non-unique is non-breaking", () => {
    only(
      change((d) => (products(d).indexes.by_qty.unique = true), rich()),
      "risky",
    )
    only(
      change((d) => (products(d).indexes.by_qty_unique = { keys: ["qty"], unique: true }), rich()),
      "risky",
    )
    only(
      change((d) => (products(d).indexes.sku_unique.unique = false)),
      "non-breaking",
    )
    only(
      change((d) => delete products(d).indexes.sku_unique),
      "non-breaking",
    )
  })

  it("T-66 TTL added or shortened is risky: documents deleted", () => {
    only(
      change((d) => (products(d).indexes.by_qty.$ext = { expireAfterSeconds: 3600 }), rich()),
      "risky",
    )
    only(
      change((d) => (products(d).indexes.expiry.$ext.expireAfterSeconds = 60), rich()),
      "risky",
    )
    only(
      change((d) => (products(d).indexes.expiry2 = { keys: ["qty"], $ext: { expireAfterSeconds: 60 } }), rich()),
      "risky",
    )
  })

  it("T-66 TTL removed or lengthened is non-breaking", () => {
    only(
      change((d) => delete products(d).indexes.expiry.$ext, rich()),
      "non-breaking",
    )
    only(
      change((d) => (products(d).indexes.expiry.$ext.expireAfterSeconds = 86400), rich()),
      "non-breaking",
    )
  })

  it("T-66 partialFilterExpression changed is risky on a unique index, non-breaking on another", () => {
    only(
      change((d) => (products(d).indexes.sku_active.$ext.partialFilterExpression = { active: false }), rich()),
      "risky",
    )
    only(
      change((d) => (products(d).indexes.by_kind.$ext.partialFilterExpression = { active: false }), rich()),
      "non-breaking",
    )
  })

  it("T-66 other index $ext keys follow the index rule: non-breaking (D-20)", () => {
    only(
      change((d) => (products(d).indexes.by_qty.$ext = { sparse: true }), rich()),
      "non-breaking",
    )
  })
})

describe("dbapi MongoDB: views (T-66)", () => {
  it("T-66 a view $query pipeline changed is one risky diff", () => {
    oneDiff(
      change((d) => (d.views.active_products.$query[0] = { $match: { active: false } })),
      "risky",
    )
  })

  it("T-66 a view $ext.viewOn changed is one risky diff", () => {
    oneDiff(
      change((d) => (d.views.active_products.$ext.viewOn = "products_archive")),
      "risky",
    )
  })

  it("T-66 a view property removed is breaking, added non-breaking", () => {
    expect(classes(change((d) => delete d.views.active_products.properties.title))).toContain("breaking")
    only(
      change((d) => (d.views.active_products.properties.tags = "array")),
      "non-breaking",
    )
  })
})

describe("dbapi MongoDB: descriptions (D-31)", () => {
  it("T-77 TTL, unique and text index descriptions name the index and the collection", () => {
    const ttl = change((d) => (products(d).indexes.expiry.$ext.expireAfterSeconds = 60), rich())
    expect(ttl.diffs[0].description).toContain("expiry")
    expect(ttl.diffs[0].description).toContain("MongoDB collection `products`")
    expect(ttl.diffs[0].description).toContain("3600")
    expect(ttl.diffs[0].description).toContain("60")
    const text = change((d) => delete products(d).indexes.title_search)
    expect(text.diffs[0].description).toContain("title_search")
    expect(text.diffs[0].description).toContain("MongoDB collection `products`")
  })
})
