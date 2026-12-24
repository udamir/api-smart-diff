import { compareDbApi } from "../../src"
import { weakDescription } from "../helpers/compat"
import { clone, loadExample } from "./helpers"

// T-67: the Redis rows of the classification table (design.md § Classification table, D-17, D-22, D-35, F8), on the
// Redis example as the base document.
const base = loadExample("redis")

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
const cart = (doc: any) => doc.keyPatterns.Cart

// a hash key pattern with a precision field and a search index, on both sides, for the rows that need them
const rich = () => {
  const doc = clone(base)
  cart(doc).properties.price = { type: "bytes", serialization: { format: "decimal-string", precision: 4 } }
  cart(doc).indexes = { cart_idx: { $keys: ["currency", "item_count"] } }
  doc.extensions.searchIndexes = {
    carts_events: {
      dependsOn: ["#/keyPatterns/Cart", "#/keyPatterns/Wish"],
      $keys: ["currency"],
    },
  }
  doc.keyPatterns.Wish = {
    address: "wish:{buyer}",
    parameters: { buyer: { type: "bytes", required: true } },
    storageType: "set",
  }
  return doc
}

// a string key pattern, nothing else, for the single-diff rows
const single = (storageType = "string") => ({
  dbapi: "0.1.0",
  database: { type: "redis" },
  keyPatterns: {
    K: { address: "k:{id}", parameters: { id: { type: "bytes", required: true } }, storageType },
  },
})

describe("dbapi Redis: key patterns and addresses (T-67)", () => {
  it("T-67 the example compared with itself gives no diff", () => {
    expect(compareDbApi(base, clone(base)).diffs).toEqual([])
  })

  it("T-67 a key pattern added is non-breaking, removed is breaking", () => {
    only(
      change(
        (d) =>
          (d.keyPatterns.Wish = {
            address: "wish:{buyer}",
            parameters: { buyer: { type: "bytes" } },
            storageType: "set",
          }),
      ),
      "non-breaking",
    )
    const removed = change((d) => {
      delete d.keyPatterns.Cart
      delete d.grants["cart-service_carts"]
      delete d.extensions.functionLibraries.cart.dependsOn[0]
      d.extensions.functionLibraries.cart.dependsOn = ["#/streams/cart:events"]
    })
    expect(removed.diffs.some((diff) => diff.action === "remove" && diff.type === "breaking")).toBe(true)
  })

  it("T-67 an address template changed is one breaking diff", () => {
    const diff = oneDiff(
      change((d) => (cart(d).address = "cart:v2:{buyer}")),
      "breaking",
    )
    expect(diff.path.join("/")).toContain("address")
  })

  it("T-67 an address in object form with a changed template is breaking", () => {
    const objectForm = clone(base)
    cart(objectForm).address = { template: "cart:{buyer}" }
    expect(classes(change((d) => (cart(d).address.template = "basket:{buyer}"), objectForm))).toContain("breaking")
  })

  it("T-67 a placeholder renamed together with its parameter gives no address diff; the parameter rename is reported non-breaking", () => {
    const result = change((d) => {
      cart(d).address = "cart:{user}"
      cart(d).parameters.user = cart(d).parameters.buyer
      delete cart(d).parameters.buyer
    })
    expect(result.diffs.filter((diff) => diff.path.includes("address"))).toEqual([])
    expect(result.diffs.some((diff) => diff.action === "rename")).toBe(true)
    only(result, "non-breaking")
  })

  it("T-67 a placeholder renamed in the address only (parameter kept) is breaking", () => {
    expect(classes(change((d) => (cart(d).address = "cart:{user}")))).toContain("breaking")
  })

  it("T-67 storageType hash to string is one breaking diff (WRONGTYPE, F8)", () => {
    const diff = oneDiff(compareDbApi(single("hash"), single("string")), "breaking")
    expect(diff.path.join("/")).toContain("storageType")
    expect(diff.description).toContain("storageType")
    expect(diff.description).toContain("Redis key pattern `K`")
  })

  it("T-67 storageType on the example's Cart (hash to set) is breaking", () => {
    expect(classes(change((d) => (cart(d).storageType = "set")))).toContain("breaking")
  })
})

describe("dbapi Redis: parameters (T-67)", () => {
  it("T-67 parameter serialization changed is breaking", () => {
    const diff = change((d) => (cart(d).parameters.buyer.serialization.encoding = "ascii"))
    only(diff, "breaking")
  })

  it("T-67 a parameter added or removed is reported at the address (breaking)", () => {
    const added = change((d) => {
      cart(d).address = "cart:{buyer}:{region}"
      cart(d).parameters.region = { type: "bytes", required: true }
    })
    expect(added.diffs.some((diff) => diff.type === "breaking" && diff.path.join("/").includes("address"))).toBe(true)
    const removed = change((d) => {
      cart(d).address = "cart:all"
      delete cart(d).parameters.buyer
    })
    expect(removed.diffs.some((diff) => diff.type === "breaking" && diff.path.join("/").includes("address"))).toBe(true)
  })

  it("T-67 a parameter's required changed is risky", () => {
    oneDiff(
      change((d) => (cart(d).parameters.buyer.required = false)),
      "risky",
    )
  })
})

describe("dbapi Redis: hash fields (T-67)", () => {
  it("T-67 a hash field added is non-breaking, removed is breaking", () => {
    only(
      change((d) => (cart(d).properties.coupon = { type: "bytes" })),
      "non-breaking",
    )
    const removed = change((d) => delete cart(d).properties.currency)
    expect(removed.diffs.some((diff) => diff.action === "remove" && diff.type === "breaking")).toBe(true)
  })

  it("T-67 a hash field serialization encoding or format changed is breaking", () => {
    oneDiff(
      change((d) => (cart(d).properties.currency.serialization.encoding = "ascii")),
      "breaking",
    )
    oneDiff(
      change((d) => (cart(d).properties.item_count.serialization.format = "binary")),
      "breaking",
    )
  })

  it("T-67 a hash field serialization precision wider is non-breaking, narrower is risky", () => {
    oneDiff(
      change((d) => (cart(d).properties.price.serialization.precision = 8), rich()),
      "non-breaking",
    )
    oneDiff(
      change((d) => (cart(d).properties.price.serialization.precision = 2), rich()),
      "risky",
    )
  })

  it("T-67 additionalProperties true to absent, true to false, false to true are non-breaking (as MongoDB)", () => {
    only(
      change((d) => delete cart(d).additionalProperties),
      "non-breaking",
    )
    const closed = clone(base)
    cart(closed).additionalProperties = false
    only(
      change((d) => (cart(d).additionalProperties = true), closed),
      "non-breaking",
    )
  })
})

describe("dbapi Redis: TTL rules (D-22, T-67)", () => {
  const withoutTtl = () => {
    const doc = clone(base)
    delete cart(doc).lifecycle
    return doc
  }

  it("T-67 a TTL rule added is risky: keys deleted", () => {
    const result = change(
      (d) => (cart(d).lifecycle = { IdleTimeout: { action: "expire", duration: { value: 1800, unit: "seconds" } } }),
      withoutTtl(),
    )
    expect(classes(result)).toContain("risky")
  })

  it("T-67 a TTL shortened (1800 s to 600 s) is risky", () => {
    const result = change((d) => (cart(d).lifecycle.IdleTimeout.duration.value = 600))
    only(result, "risky")
    expect(result.diffs[0].description).toContain("shorter")
    expect(result.diffs[0].description).toContain("Redis key pattern `Cart`")
  })

  it("T-67 a TTL lengthened (1800 s to 3600 s) is non-breaking", () => {
    const result = change((d) => (cart(d).lifecycle.IdleTimeout.duration.value = 3600))
    only(result, "non-breaking")
  })

  it("T-67 a TTL removed is non-breaking", () => {
    only(
      change((d) => delete cart(d).lifecycle),
      "non-breaking",
    )
  })

  it("T-67 the same duration in other units (1800 s = 30 min) gives no diff (D-22)", () => {
    expect(change((d) => (cart(d).lifecycle.IdleTimeout.duration = { value: 30, unit: "minutes" })).diffs).toEqual([])
    expect(change((d) => (cart(d).lifecycle.IdleTimeout.duration = { value: 1800000, unit: "ms" })).diffs).toEqual([])
  })

  it("T-67 a shorter duration written in other units is risky, a longer one non-breaking", () => {
    only(
      change((d) => (cart(d).lifecycle.IdleTimeout.duration = { value: 10, unit: "minutes" })),
      "risky",
    )
    only(
      change((d) => (cart(d).lifecycle.IdleTimeout.duration = { value: 1, unit: "hours" })),
      "non-breaking",
    )
  })

  it("T-67 a unit named like an Object.prototype member, or a negative value, is not comparable: risky, no length word (D-22)", () => {
    for (const duration of [
      { value: 1, unit: "constructor" },
      { value: 1, unit: "__proto__" },
      { value: -600, unit: "seconds" },
    ]) {
      const result = change((d) => (cart(d).lifecycle.IdleTimeout.duration = duration))
      const diff = oneDiff(result, "risky")
      expect(diff.description).not.toMatch(/shorter|longer/)
    }
  })

  it("T-67 a calendar or unknown unit changed is risky (D-22)", () => {
    const monthly = clone(base)
    cart(monthly).lifecycle.IdleTimeout.duration = { value: 1, unit: "months" }
    only(
      change((d) => (cart(d).lifecycle.IdleTimeout.duration.value = 2), monthly),
      "risky",
    )
  })
})

describe("dbapi Redis: search indexes (T-67)", () => {
  it("T-67 a search index added (key pattern index and extensions.searchIndexes) is non-breaking", () => {
    only(
      change((d) => (cart(d).indexes = { cart_idx: { $keys: ["currency"] } })),
      "non-breaking",
    )
    only(
      change(
        (d) =>
          (d.extensions.searchIndexes = { carts_events: { dependsOn: ["#/keyPatterns/Cart"], $keys: ["currency"] } }),
      ),
      "non-breaking",
    )
  })

  it("T-67 a search index removed is breaking (FT.SEARCH on it fails)", () => {
    const own = change((d) => delete cart(d).indexes, rich())
    expect(own.diffs.some((diff) => diff.action === "remove" && diff.type === "breaking")).toBe(true)
    const shared = change((d) => delete d.extensions.searchIndexes, rich())
    expect(shared.diffs.some((diff) => diff.action === "remove" && diff.type === "breaking")).toBe(true)
  })

  it("T-67 a search index renamed is breaking", () => {
    const own = change((d) => {
      cart(d).indexes.cart_search = cart(d).indexes.cart_idx
      delete cart(d).indexes.cart_idx
    }, rich())
    expect(own.diffs.some((diff) => diff.action === "rename" && diff.type === "breaking")).toBe(true)
    const shared = change((d) => {
      d.extensions.searchIndexes.carts_search = d.extensions.searchIndexes.carts_events
      delete d.extensions.searchIndexes.carts_events
    }, rich())
    expect(shared.diffs.some((diff) => diff.action === "rename" && diff.type === "breaking")).toBe(true)
  })

  it("T-67 a search index's $keys changed is risky", () => {
    only(
      change((d) => (cart(d).indexes.cart_idx.$keys = ["currency"]), rich()),
      "risky",
    )
    only(
      change((d) => (d.extensions.searchIndexes.carts_events.$keys = ["item_count"]), rich()),
      "risky",
    )
  })

  it("T-67 descriptions name the search index and the key pattern", () => {
    const result = change((d) => delete cart(d).indexes, rich())
    expect(result.diffs[0].description).toContain("cart_idx")
    expect(result.diffs[0].description).toContain("Redis key pattern `Cart`")
  })
})

describe("dbapi Redis: descriptions (D-31)", () => {
  it("T-77 a TTL added names the rule, the unit and the key pattern", () => {
    const doc = clone(base)
    delete cart(doc).lifecycle
    const result = change(
      (d) => (cart(d).lifecycle = { IdleTimeout: { action: "expire", duration: { value: 1800, unit: "seconds" } } }),
      doc,
    )
    expect(result.diffs[0].description).toContain("IdleTimeout")
    expect(result.diffs[0].description).toContain("Redis key pattern `Cart`")
  })

  it("T-77 a valkey document is labelled Valkey and rated like Redis", () => {
    const valkey = clone(base)
    valkey.database.type = "valkey"
    const result = change((d) => (cart(d).storageType = "set"), valkey)
    expect(classes(result)).toContain("breaking")
    expect(result.diffs[0].description).toContain("Valkey key pattern `Cart`")
  })
})
