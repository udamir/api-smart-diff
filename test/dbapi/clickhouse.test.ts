import { compareDbApi } from "../../src"
import { weakDescription } from "../helpers/compat"
import { clone, loadExample } from "./helpers"

// T-65 (and T-12, lifecycleOrder part): the ClickHouse rows of the classification table (design.md § Classification
// table, D-09, D-20, D-21, D-35, D-37), on the ClickHouse example as the base document.
const base = loadExample("clickhouse")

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
const oneDiff = (result: any, type: string) => {
  expect(result.diffs.map((diff: any) => `${diff.type} ${diff.path.join("/")}`)).toHaveLength(1)
  expect(result.diffs[0].type).toBe(type)
  return result.diffs[0]
}
const only = (result: any, type: string) => {
  expect(result.diffs.length).toBeGreaterThan(0)
  expect(classes(result)).toEqual([type])
}

// a table with a plain String column on both sides, for the wrapper rows
const withCountry = (type: unknown) => {
  const doc = clone(base)
  doc.tables.events.properties.country = type
  doc.tables.events.propertyOrder.push("country")
  return doc
}

describe("dbapi ClickHouse: column rows (D-21, T-65)", () => {
  it("T-65 the example compared with itself gives no diff", () => {
    expect(compareDbApi(base, clone(base)).diffs).toEqual([])
  })

  it("T-65 a column added, removed", () => {
    only(
      change((d) => (d.tables.events.properties.region = "String")),
      "non-breaking",
    )
    const removed = change((d) => {
      delete d.tables.events.properties.tags
      d.tables.events.propertyOrder = ["customer_id", "created", "amount", "comment"]
      delete d.grants.reader_events.columns
    })
    expect(classes(removed)).toContain("breaking")
  })

  it("T-65 T to Nullable(T) with nullable: true is one non-breaking diff (D-21)", () => {
    const result = change(
      (d) => (d.tables.events.properties.amount = { type: "Nullable(Decimal(12, 2))", nullable: true }),
    )
    const diff = oneDiff(result, "non-breaking")
    expect(diff.description).toMatch(/nullable/i)
  })

  it("T-65 Nullable(T) to T is risky: NULLs become default values (D-21)", () => {
    oneDiff(
      change((d) => (d.tables.events.properties.comment = { type: "String", nullable: false })),
      "risky",
    )
  })

  it("T-65 Nullable(T) to T written without the flag on either side is one risky diff at type (D-21)", () => {
    const from = withCountry("Nullable(String)")
    const result = change((d) => (d.tables.events.properties.country = "String"), from)
    const diff = oneDiff(result, "risky")
    expect(diff.path.slice(-2)).toEqual(["country", "type"])
  })

  it("T-65 LowCardinality(T) to T and back is one non-breaking diff (storage encoding)", () => {
    oneDiff(
      change((d) => (d.tables.events.properties.country = "String"), withCountry("LowCardinality(String)")),
      "non-breaking",
    )
    oneDiff(
      change((d) => (d.tables.events.properties.country = "LowCardinality(String)"), withCountry("String")),
      "non-breaking",
    )
  })

  it("T-65 DateTime('UTC') to DateTime('Europe/Berlin') is one risky time zone shift", () => {
    oneDiff(
      change((d) => (d.tables.events.properties.created = "DateTime('Europe/Berlin')")),
      "risky",
    )
  })

  it("T-65 a column type per the ClickHouse model: widened, narrowed, other family", () => {
    oneDiff(
      change((d) => (d.tables.events.properties.customer_id = "UInt128")),
      "non-breaking",
    )
    oneDiff(
      change((d) => (d.tables.events.properties.customer_id = "UInt32")),
      "risky",
    )
    oneDiff(
      change((d) => (d.tables.events.properties.customer_id = "String")),
      "breaking",
    )
  })
})

describe("dbapi ClickHouse: table clauses and layout (D-20, T-65)", () => {
  it("T-65 the engine (storage.$ext) changed is one risky diff, text kept (D-20)", () => {
    const diff = oneDiff(
      change((d) => (d.tables.events.storage.$ext = "ENGINE = ReplacingMergeTree")),
      "risky",
    )
    expect(diff.description).toContain("ENGINE = MergeTree")
    expect(diff.description).toContain("ENGINE = ReplacingMergeTree")
  })

  it("T-65 table SETTINGS ($ext) changed is one risky diff", () => {
    oneDiff(
      change((d) => (d.tables.events.$ext = "SETTINGS index_granularity = 8192, storage_policy = 'hot_cold'")),
      "risky",
    )
  })

  it("T-65 layout.orderBy changed is risky: merge engines merge by the sorting key", () => {
    only(
      change((d) => (d.tables.events.layout.orderBy = ["created", "customer_id"])),
      "risky",
    )
    only(
      change((d) => d.tables.events.layout.orderBy.push("amount")),
      "risky",
    )
  })

  it("T-65 layout.primaryKey changed, item added or removed is non-breaking (sparse index)", () => {
    only(
      change((d) => d.tables.events.layout.primaryKey.push("created")),
      "non-breaking",
    )
    only(
      change((d) => (d.tables.events.layout.primaryKey = ["created"])),
      "non-breaking",
    )
    const from = clone(base)
    from.tables.events.layout.primaryKey = ["customer_id", "created"]
    only(
      change((d) => d.tables.events.layout.primaryKey.pop(), from),
      "non-breaking",
    )
  })

  it("T-65 partitioning changed is risky", () => {
    only(
      change((d) => (d.tables.events.partitioning.$terms = ["toYear(created)"])),
      "risky",
    )
  })

  it("T-65 a skipping index added, removed, changed, with $ext changed is non-breaking", () => {
    only(
      change(
        (d) => (d.tables.events.indexes.by_customer = { purpose: "skipping", method: "set", keys: ["customer_id"] }),
      ),
      "non-breaking",
    )
    only(
      change((d) => delete d.tables.events.indexes.by_amount),
      "non-breaking",
    )
    only(
      change((d) => (d.tables.events.indexes.by_amount.keys = ["created"])),
      "non-breaking",
    )
    only(
      change((d) => (d.tables.events.indexes.by_amount.method = "bloom_filter")),
      "non-breaking",
    )
    only(
      change((d) => (d.tables.events.indexes.by_amount.$ext = "GRANULARITY 8")),
      "non-breaking",
    )
  })

  it("T-65 a skipping index renamed is non-breaking (D-35)", () => {
    const result = change((d) => {
      d.tables.events.indexes.amount_minmax = d.tables.events.indexes.by_amount
      delete d.tables.events.indexes.by_amount
    })
    only(result, "non-breaking")
  })
})

describe("dbapi ClickHouse: lifecycle rules (T-65, T-12)", () => {
  it("T-65 a delete rule added is risky: rows deleted", () => {
    const result = change((d) => {
      d.tables.events.lifecycle.Purge = { $at: "created + INTERVAL 400 DAY", action: "delete" }
      d.tables.events.lifecycleOrder = ["Archive", "Expire", "Purge"]
    })
    expect(classes(result)).toContain("risky")
    expect(result.diffs.map((diff) => diff.description)).toContain(
      "[Added] TTL rule `Purge` (delete at `created + INTERVAL 400 DAY`) to ClickHouse table `events`",
    )
  })

  it("T-65 a delete rule removed is non-breaking", () => {
    const result = change((d) => {
      delete d.tables.events.lifecycle.Expire
      d.tables.events.lifecycleOrder = ["Archive"]
    })
    only(result, "non-breaking")
  })

  it("T-65 a delete rule removed together with its $at is non-breaking, not a generic breaking removal", () => {
    const result = change((d) => {
      delete d.tables.events.lifecycle.Expire.$at
    })
    expect(classes(result)).not.toContain("breaking")
  })

  it("T-65 a rule's $at changed (opaque) is one risky diff", () => {
    oneDiff(
      change((d) => (d.tables.events.lifecycle.Expire.$at = "created + INTERVAL 30 DAY")),
      "risky",
    )
  })

  it("T-65 a rule's action move to delete is risky, delete to move is non-breaking", () => {
    only(
      change((d) => (d.tables.events.lifecycle.Archive.action = "delete")),
      "risky",
    )
    only(
      change((d) => (d.tables.events.lifecycle.Expire.action = "move")),
      "non-breaking",
    )
  })

  it("T-65 a rule's action changed between two actions that lose data is risky (D-09)", () => {
    oneDiff(
      change((d) => (d.tables.events.lifecycle.Expire.action = "aggregate")),
      "risky",
    )
  })

  it("T-65 a move rule added, removed, destination changed is non-breaking", () => {
    only(
      change((d) => {
        d.tables.events.lifecycle.Cool = {
          $at: "created + INTERVAL 7 DAY",
          action: "move",
          destination: { kind: "volume", name: "warm" },
        }
        d.tables.events.lifecycleOrder = ["Cool", "Archive", "Expire"]
      }),
      "non-breaking",
    )
    only(
      change((d) => {
        delete d.tables.events.lifecycle.Archive
        d.tables.events.lifecycleOrder = ["Expire"]
      }),
      "non-breaking",
    )
    only(
      change((d) => (d.tables.events.lifecycle.Archive.destination.name = "frozen")),
      "non-breaking",
    )
  })

  it("T-12 lifecycleOrder swapped is one risky diff at lifecycleOrder (ClickHouse example)", () => {
    const diff = oneDiff(
      change((d) => (d.tables.events.lifecycleOrder = ["Expire", "Archive"])),
      "risky",
    )
    expect(diff.path).toEqual(["tables", "events", "lifecycleOrder"])
  })

  it("T-12 lifecycleOrder absent on one side gives no diff", () => {
    expect(change((d) => delete d.tables.events.lifecycleOrder).diffs).toEqual([])
  })
})

describe("dbapi ClickHouse: materialized views (T-65)", () => {
  it("T-65 a materialized view removed is breaking", () => {
    const result = change((d) => {
      delete d.materializedViews.totals
      delete d.grants.reader_totals
    })
    expect(result.diffs.some((diff) => diff.type === "breaking" && diff.action === "remove")).toBe(true)
  })

  it("T-65 a materialized view added is non-breaking", () => {
    const result = change((d) => {
      d.materializedViews.totals2 = clone(d.materializedViews.totals)
      d.materializedViews.totals2.$query = "SELECT customer_id, count() AS total FROM sales.events GROUP BY customer_id"
    })
    only(result, "non-breaking")
  })

  it("T-65 $query, refresh, storage.mode, engine and layout changed are risky", () => {
    oneDiff(
      change(
        (d) =>
          (d.materializedViews.totals.$query =
            "SELECT customer_id, max(amount) AS total FROM sales.events GROUP BY customer_id"),
      ),
      "risky",
    )
    oneDiff(
      change((d) => (d.materializedViews.totals.refresh = "scheduled")),
      "risky",
    )
    oneDiff(
      change((d) => (d.materializedViews.totals.storage.mode = "target")),
      "risky",
    )
    oneDiff(
      change((d) => (d.materializedViews.totals.storage.$ext = "ENGINE = AggregatingMergeTree")),
      "risky",
    )
    only(
      change((d) => (d.materializedViews.totals.storage.layout.orderBy = ["total"])),
      "risky",
    )
  })

  it("T-65 a materialized view output property added is non-breaking, removed breaking", () => {
    only(
      change((d) => {
        d.materializedViews.totals.properties.n = "UInt64"
        d.materializedViews.totals.propertyOrder.push("n")
      }),
      "non-breaking",
    )
    const removed = change((d) => {
      delete d.materializedViews.totals.properties.total
      d.materializedViews.totals.propertyOrder = ["customer_id"]
    })
    expect(classes(removed)).toContain("breaking")
  })
})

describe("dbapi ClickHouse: descriptions (D-31, N1)", () => {
  it("T-77 layout items quote their value, not only the index", () => {
    const removed = change((d) => (d.tables.events.layout.primaryKey = []))
    expect(removed.diffs.map((diff) => diff.description).join("\n")).toContain("customer_id")
    const added = change((d) => d.tables.events.layout.orderBy.push("amount"))
    expect(added.diffs.map((diff) => diff.description).join("\n")).toContain("amount")
    for (const diff of [...removed.diffs, ...added.diffs]) {
      expect(diff.description).not.toMatch(/item \[\d+\]/)
      expect(diff.description).toContain("ClickHouse table `events`")
    }
  })

  it("T-77 a skipping index and the engine clause name the table with the provider label", () => {
    const index = change((d) => (d.tables.events.indexes.by_amount.keys = ["created"]))
    expect(index.diffs[0].description).toContain("by_amount")
    expect(index.diffs[0].description).toContain("ClickHouse table `events`")
    const engine = change((d) => (d.tables.events.storage.$ext = "ENGINE = ReplacingMergeTree"))
    expect(engine.diffs[0].description).toContain("ClickHouse table `events`")
  })
})
