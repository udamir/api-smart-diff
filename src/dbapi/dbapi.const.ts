/** Format versions the engine compares: DBAPI 0.1 (`0.1`, the YAML number, or `0.1.<patch>`). */
export const DBAPI_VERSION_PATTERN = /^0\.1(\.\d+)?$/

/**
 * Top-level declaration collections of a DBAPI document (the `roots` that `normalize` expands). `operations` is not one:
 * the final 0.1 spec removed it, so a document that still has it is compared as an unknown key (D-08, D-26).
 */
export const DBAPI_COLLECTIONS = [
  "namespaces",
  "tablespaces",
  "tables",
  "collections",
  "keyPatterns",
  "foreignTables",
  "views",
  "materializedViews",
  "sequences",
  "enums",
  "domains",
  "types",
  "collations",
  "functions",
  "procedures",
  "aggregates",
  "roles",
  "grants",
  "defaultPrivileges",
  "servers",
  "mappings",
  "streams",
  "topics",
  "queues",
  "graphs",
  "nodeTypes",
  "edgeTypes",
  "modules",
  "jobs",
  "publications",
  "subscriptions",
] as const

/**
 * Type-model groups of `database.type` (D-10): providers of one group compare with each other; any other provider is
 * a group of its own.
 */
export const PROVIDER_GROUPS: Record<string, string> = {
  postgresql: "postgresql",
  supabase: "postgresql",
  timescaledb: "postgresql",
  clickhouse: "clickhouse",
  mongodb: "mongodb",
  redis: "redis",
  valkey: "redis",
}

/** Provider names in descriptions; any other provider is named as written in `database.type`. */
export const PROVIDER_LABELS: Record<string, string> = {
  postgresql: "PostgreSQL",
  supabase: "Supabase",
  timescaledb: "TimescaleDB",
  clickhouse: "ClickHouse",
  mongodb: "MongoDB",
  redis: "Redis",
  valkey: "Valkey",
}

/** Free-text keys: a change is an annotation (D-08, D-26). */
export const TEXT_KEYS = ["description", "comment", "title", "summary"] as const

/**
 * Keys whose value is a map of named members (columns, indexes, constraints, rules, parameters): the member keys are
 * names, so a member called `description` is a member, not text.
 */
export const NAMED_MAPS = [
  "properties",
  "systemFields",
  "indexes",
  "foreignKeys",
  "policies",
  "triggers",
  "lifecycle",
  "parameters",
  "members",
] as const

/** Collections whose declarations are data objects reads name: their descriptions carry the provider label. */
export const DATA_COLLECTIONS = /*#__PURE__*/ new Set([
  "tables",
  "views",
  "materializedViews",
  "foreignTables",
  "collections",
  "keyPatterns",
])

/** Kind words of the collections (singular); any other collection is named by `componentKindWord`. */
export const COLLECTION_KIND_WORDS: Record<string, string> = {
  tables: "table",
  views: "view",
  materializedViews: "materialized view",
  foreignTables: "foreign table",
  collections: "collection",
  keyPatterns: "key pattern",
  enums: "enum",
  domains: "domain",
  types: "type",
  namespaces: "namespace",
}

/** Word for a member of `properties` / `systemFields`, per collection (default "property"). */
export const MEMBER_WORDS: Record<string, string> = {
  tables: "column",
  views: "column",
  materializedViews: "column",
  foreignTables: "column",
  collections: "field",
  keyPatterns: "hash field",
}
