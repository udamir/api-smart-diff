# Database schemas (DBAPI)

api-smart-diff compares database schemas in their **DBAPI** encoding. [DBAPI](https://github.com/udamir/dbapi) is a document format for the data contract of one database (format version `dbapi: "0.1.0"`): tables, columns, indexes, constraints, enums, domains, types, views, materialized views, collections and key patterns, with the provider named in `database.type`. Each version of the document is one schema revision; comparing two revisions tells you what changes for the applications that read the data.

The result is what api-smart-diff gives for the other specifications: classified diffs with descriptions and a merged document with change metadata. Descriptions name the provider, the kind of object and its name:

```
[Replaced] type of column `reference` of PostgreSQL table `orders` from `varchar(100)` to `varchar(50)` (narrowed)
[Renamed] PostgreSQL table `orders` to `purchases` (matched by id `orders-table`)
[Removed] label `cancelled` from enum `order_state` used by column `state` of PostgreSQL table `orders`
[Added] TTL rule `Expire` (delete at `created + INTERVAL 365 DAY`) to ClickHouse table `events`
```

Try it in the [examples](/examples/#database-schemas-dbapi) or the [online demo](/demo).

## Usage

`apiCompare` detects DBAPI documents by their `dbapi` field (`0.1.x`, also the YAML number `0.1`); `compareDbApi` skips the detection.

```ts
import { apiCompare, compareDbApi } from "api-smart-diff"

const { diffs, merged } = apiCompare(before, after)

for (const diff of diffs) {
  console.log(diff.type, diff.description)
}

// the same engine, without the detection; `merged: "normalized"` gives the expanded form
const result = compareDbApi(before, after, { merged: "normalized" })
```

Another `dbapi` version, and two databases of different providers (a PostgreSQL document against a MongoDB one), throw `UnsupportedSpecError`. Providers of one family compare with each other: `postgresql`, `supabase` and `timescaledb`; `redis` and `valkey`.

### Compose split files first

A DBAPI document can be split into files joined with `$ref` directives (`tables: { orders: { $ref: "./tables/orders.json" } }`). The engine does not read files: compose both revisions into one document each before comparing. In an uncomposed document a directive is compared by its file reference only: an equal reference is no change, even when the file behind it changed; a changed reference, or a directive replaced by an inline declaration, is one risky diff.

## Who a change is rated for

A change is rated for the applications that **read** the data (`SELECT`, `find`, a `GET` of a key), in the classes of the [diff types](./classification):

- **breaking:** an existing read stops working or reads another shape: a table, column, view, collection, field, key pattern, enum, domain or type it names is removed, renamed or moved, or a value decodes in another type family;
- **risky:** reads keep working, but data can be lost (deleted, truncated, rewritten, or it must be changed before the change can be applied), or the effect cannot be judged (an expression or provider-specific text changed, an unknown type);
- **non-breaking:** reads keep working and get the same shape, possibly with values they could not get before (a type widened, NOT NULL dropped, an enum label added, a constraint removed);
- **annotation:** descriptions, comments, titles and `info`.

**Any change that can lose data is at least risky**, even when reads keep working. Data loss only raises a class: a removal that breaks readers stays breaking. A write rejected after the change, with the existing data left as it is (a MongoDB validator tightened), is not data loss and is rated by its effect on reads.

## Types

Types are compared with a model of the provider, so different spellings of one type give no diff (`int4` and `integer`, `timestamp with time zone` and `timestamptz`, `Decimal64(2)` and `Decimal(18, 2)`). Two types of one family are related by direction:

| Relation | Example | Class |
| --- | --- | --- |
| widened: every old value fits | `integer` → `bigint`, `varchar(50)` → `varchar(200)`, `UInt32` → `UInt64`, `int` → `long` | non-breaking |
| narrowed: some old values do not fit | `bigint` → `integer`, `numeric(10,2)` → `numeric(8,2)`, `text` → `varchar(20)` | risky |
| converted: values are read differently | `char(10)` → `varchar(10)`, `json` → `jsonb`, `DateTime('UTC')` → `DateTime('Europe/Berlin')` | risky |
| another type family | `integer` → `text`, `timestamp` → `timestamp with time zone` | breaking |
| unknown type, or no model for the provider | `geometry` → `geography` | risky |

Models exist for **PostgreSQL** (also Supabase and TimescaleDB), **ClickHouse** (`Nullable` and `LowCardinality` wrappers, `Array`, `Map` and `Tuple` element by element, `Decimal`, `DateTime64` precision), **MongoDB** (BSON types: `int` and `long` one integer family, `double` and `decimal` their own, `number` their union) and **Redis** (the storage type, and for stored bytes their `serialization`: an encoding or format change is breaking, a precision change wider or narrower). Every other provider is compared with a generic model: equal text is no change, any other type change is risky.

A column whose type is an enum, a domain or a composite type (`state: "#/enums/order_state"`) is compared through it: a label removed from `order_state` is reported at the enum and again at every column that uses it, with `origin` pointing at the enum. A domain is compared as its base type. A description or comment change of an enum, domain or type is reported once, at the declaration, not at each column that uses it.

## Classification

The main rules; every change gets a class and a description, and objects without a row are rated by the general rule (added non-breaking, removed breaking, changed risky, text an annotation).

| Object | Change | Class |
| --- | --- | --- |
| table, view, materialized view, collection, key pattern, enum, domain, type, namespace | added | non-breaking |
| same | removed, or renamed | breaking |
| same | key changed, same physical `name` | non-breaking |
| table, view, collection | `namespace` changed | breaking |
| column, field, hash field | added | non-breaking |
| column, field, hash field | removed, or renamed | breaking |
| column | NOT NULL dropped | non-breaking |
| column | NOT NULL set | risky (existing NULLs must be filled) |
| column | default added, removed or changed | non-breaking |
| column | computed generation added or its expression changed | risky |
| column | `collation` changed | risky |
| column order (`propertyOrder`) | a column appended | no diff |
| column order | a move, a swap or a column inserted in the middle | risky (`SELECT *` positions change) |
| primary key, unique, check, foreign key | added, or members changed | risky (existing rows may violate it) |
| primary key, unique, check, foreign key | removed or renamed | non-breaking |
| foreign key | `onDelete` / `onUpdate` to `CASCADE`, `SET NULL` or `SET DEFAULT` | risky |
| index (not unique) | added, removed, renamed, keys or method changed | non-breaking |
| index | made unique, or a unique index added | risky |
| enum | label added | non-breaking |
| enum | label removed, or labels reordered | risky |
| view, materialized view | query changed | risky |
| row security, policies | enabled, added, removed or changed | risky (disabling row security is non-breaking) |
| ClickHouse column | `T` → `Nullable(T)` with `nullable: true` | non-breaking (one diff) |
| ClickHouse column | `Nullable(T)` → `T` | risky (NULLs become default values) |
| ClickHouse column | `LowCardinality(T)` ↔ `T` | non-breaking |
| ClickHouse table | engine, `SETTINGS`, `layout.orderBy` or partitioning changed | risky |
| ClickHouse table | `layout.primaryKey` changed; skipping index changed | non-breaking |
| lifecycle (TTL) rule that deletes, expires or aggregates data | added, or its duration shortened | risky |
| lifecycle rule | its `$at` condition changed or added | risky |
| lifecycle rule | removed, its duration lengthened; a `move` rule added or removed | non-breaking |
| MongoDB validator | added, tightened or loosened; `validationLevel` / `validationAction` changed | non-breaking (it applies to later writes) |
| MongoDB validator | `bsonType` to another family | breaking |
| MongoDB TTL index (`expireAfterSeconds`) | added or shortened | risky |
| MongoDB text index, Redis search index | removed or renamed | breaking |
| Redis key pattern | `address` template or `storageType` changed | breaking |
| Redis key pattern | a placeholder renamed with its parameter | non-breaking |
| `database` | `name` or `catalog` changed | breaking |
| `database` | `defaultNamespace` changed while a declaration has no own `namespace` | breaking |
| `database` | `encoding`, `collation` or the expression `language` changed | risky |
| `database` | `version` changed | non-breaking |
| functions, roles, grants, triggers, sequences, `components`, extensions, unknown keys | added / removed / changed / text | non-breaking / breaking / risky / annotation |

Durations are compared in one unit: `1800 seconds` and `30 minutes` are the same expiry. Expression text (`$query`, `$check`, `$where`, `$ext` and other `$`-prefixed values) is compared exactly, never parsed: any change of it is risky, or non-breaking inside an index.

## Pairing and renames

Declarations and members (columns, indexes, constraints, lifecycle rules, parameters) are paired:

1. **by `id`**: a declaration with the same `id` under another key is one `rename`;
2. **by key**;
3. **by physical name** (`name`, or the key when no `name` is written): a key change that keeps the physical name is non-breaking, since reads name the physical object;
4. **by an identical definition**: one removed and one added member with the same definition, and no other candidate, are one `rename`.

A rename is one breaking `rename` diff (reads by the old name fail), and the old and new definitions are then compared as usual. Pointers that follow a rename (a foreign key's `references`, `dependsOn`, a column `type`) are unchanged: `#/tables/orders/properties/id` and `#/tables/purchases/properties/id` name the same column after `orders` is renamed to `purchases`. A rename of an object reads never name (an index, a constraint, a TTL rule) is non-breaking.

## Compact forms and `merged`

DBAPI lets you write a declaration in a compact form (`id: bigint`, `order_state: [new, paid]`, an index as a list of keys) or expanded (`id: { type: bigint }`). Both revisions are compared in the expanded form, so a declaration rewritten from one form to the other gives no diff, and only changed declarations are expanded.

`merged` keeps each declaration in the form the after document writes it. A changed compact member, such as a column type `bigint` → `integer` written as `id: integer`, stays compact and gets one change entry in its parent's metadata (`properties.$diff.id`). `compareDbApi(before, after, { merged: "normalized" })` gives the expanded tree instead, with the metadata at the expanded keys. Pointers are kept as written, and removed declarations stay in `merged` with their remove metadata, as for the other specifications.

## Options

| Option | Default | Effect |
| --- | --- | --- |
| `merged` | `"written"` | `"normalized"` returns `merged` in the expanded form |

The common options (`onError`, `metaKey`, `sourcePaths`, `rules`, `annotateHook`, …) work as for the other specifications, see [Options](./options). With `sourcePaths: true`, a change inside a compact form points at the written value (a label of an enum written as a list points at the list element). `dbApiRules()` is the built-in rule tree, which custom `rules` can extend, and `dbApiAnnotateHook` the built-in descriptions (see [Custom rules](./custom-rules)).

## Limitations

- **Composed input only:** split files are not read; a `$ref` directive is compared by its file reference (above).
- **Opaque expressions:** queries, checks and other expression text are compared as written, so a reformatted query is a risky change.
- **Renames without `id` of tables that reference each other:** when a table that references itself, or two tables that reference each other, are renamed without an `id`, the rename is not found and each shows as a removal plus an addition. Give such declarations an `id` to pair them.
- **Primary key or unique as a column flag vs a table constraint:** moving `primaryKey: true` from a column to `constraints.primaryKey` (or the reverse) is two diffs, the flag and the constraint.
- **Long domain chains:** a domain based on another domain is followed up to 8 levels; a change further down a longer chain is reported at the declaration that changed, not at the columns that use it.
- **Very deep ClickHouse types:** a type nested deeper than about 1500 levels (`Array(Array(…))`) cannot be parsed; the comparison continues, reports an error through `onError` and rates the type change risky.
- **A column that becomes compact:** when a column loses its last detail and is written in the compact form (`customer_id: bigint` after a foreign key was removed from it), `merged` holds one change entry on the column for everything removed from it; `diffs` still lists each change.
