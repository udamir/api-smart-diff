// Verbatim copy of `normalize.ts` from `@dbapi/tools` 0.1.0 (https://github.com/udamir/dbapi, packages/tools/src/normalize.ts
// at commit b618616 with the ES2020 edit (D-39: `Object.prototype.hasOwnProperty.call`, `/g` replace), MIT, same author).
// Do not edit below this header: `test/dbapi/expansion.test.ts` (T-05) compares it with the vendored package on every
// example document.

// Canonical comparison form for a composed DBAPI revision. No I/O, pointer
// dereferencing or inference of native SQL semantics happens here.
type Fields = Record<string, unknown>;
const record = (value: unknown): value is Fields =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const roots = new Set([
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
]);
const expressions = [
  "$default",
  "$keys",
  "$terms",
  "$bounds",
  "$orderBy",
  "$primaryKey",
  "$clusterBy",
  "$shardBy",
  "$duration",
  "$at",
  "$groupBy",
  "$assignments",
  "$schedule",
  "$compute",
  "$onUpdate",
  "$check",
  "$using",
  "$where",
  "$query",
  "$body",
  "$when",
  "$definition",
  "$ext",
];
const flags = [
  "required",
  "nullable",
  "additionalProperties",
  "cycle",
  "unique",
  "primaryKey",
  "deferrable",
  "nullsNotDistinct",
  "grantOption",
  "adminOption",
  "withData",
  "defaultPartition",
  "unnamed",
];
const defaults = new Map<string, string>();
for (const provider of [
  "access",
  "bigquery",
  "clickhouse",
  "cockroachdb",
  "databricks",
  "db2",
  "duckdb",
  "h2",
  "mariadb",
  "mysql",
  "oracle",
  "postgresql",
  "redshift",
  "snowflake",
  "sqlite",
  "sqlserver",
  "supabase",
  "timescaledb",
])
  defaults.set(provider, "sql");
for (const provider of [
  "cosmosdb",
  "couchdb",
  "dynamodb",
  "elasticsearch",
  "firebase",
  "firestore",
  "milvus",
  "opensearch",
  "pocketbase",
  "qdrant",
])
  defaults.set(provider, "json");
for (const [provider, language] of Object.entries({
  cassandra: "cql",
  couchbase: "sqlpp",
  datomic: "edn",
  hbase: "hbase-shell",
  mongodb: "mongo",
  neo4j: "cypher",
  redis: "resp",
  valkey: "resp",
}))
  defaults.set(provider, language);

// Copy occurrences independently. Shared JS objects can represent a declaration
// in one place and literal data in another. Define own keys even for __proto__.
function copy(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(copy);
  if (!record(value)) return value;
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, copy(v)]));
}

function members(map: unknown, visit: (value: unknown, key: string) => unknown) {
  if (record(map)) for (const [key, value] of Object.entries(map)) map[key] = visit(value, key);
}

function wrap(value: unknown, key: string): unknown {
  return typeof value === "string" ? { [key]: value } : value;
}

function derived(key: string, base: string): boolean {
  return (
    key === base ||
    (key.startsWith(base + "~") && /^(?:[2-9]|[1-9]\d+)$/.test(key.slice(base.length + 1)))
  );
}

function targetKey(references: unknown, owner: string): string {
  const target =
    Array.isArray(references) && record(references[0])
      ? Object.values(references[0])[0]
      : references;
  if (typeof target !== "string" || !target.includes("#/")) return owner;
  const token = target.slice(target.indexOf("#/") + 2).split("/")[1];
  return token ? decodeURIComponent(token).replace(/~1/g, "/").replace(/~0/g, "~") : owner;
}

/** Expand equivalent DBAPI declarations for comparison without changing the source. */
export function normalize<T extends object>(document: T): Record<string, unknown> {
  const root = copy(document);
  if (!record(root)) throw new TypeError("Expected a DBAPI object");
  if (Object.prototype.hasOwnProperty.call(root, "database")) root.database = wrap(root.database, "type");
  const db = record(root.database) ? root.database : {};
  const language = db.language ?? (typeof db.type === "string" ? defaults.get(db.type) : undefined);

  if (language !== undefined) db.language = language;

  // Only process a declaration, never an arbitrary map, vendor payload or
  // literal. In particular, do not recursively unwrap nested language overrides.
  function declaration(v: Fields, key?: string): Fields {
    if (key !== undefined && v.name === key) delete v.name;
    for (const flag of flags) if (v[flag] === false) delete v[flag];
    for (const k of expressions) {
      if (!Object.prototype.hasOwnProperty.call(v, k) || language === undefined) continue;
      const value = v[k];
      if (
        record(value) &&
        Object.keys(value).length === 2 &&
        Object.prototype.hasOwnProperty.call(value, "expression") &&
        Object.prototype.hasOwnProperty.call(value, "language")
      )
        continue;
      v[k] = { language, expression: value };
    }
    return v;
  }

  function constraint(value: unknown, key?: string, unique = false): unknown {
    const c = Array.isArray(value) ? { fields: value } : value;
    if (!record(c)) return c;
    const anonymous =
      unique &&
      key !== undefined &&
      Array.isArray(c.fields) &&
      c.fields.length > 1 &&
      derived(key, c.fields.join("_"));
    return declaration(c, anonymous ? undefined : key);
  }

  function constraints(map: unknown) {
    if (!record(map)) return;
    for (const [kind, value] of Object.entries(map)) {
      if (
        kind === "primaryKey" &&
        (Array.isArray(value) || (record(value) && Array.isArray(value.fields)))
      ) {
        map[kind] = constraint(value);
      } else if (["primaryKey", "unique", "checks"].includes(kind)) {
        members(value, (v, k) => constraint(v, k, kind === "unique"));
      } else {
        map[kind] = constraint(value, kind);
      }
    }
  }

  function propertyKey(v: unknown): unknown {
    if (!record(v)) return v;
    declaration(v);
    return Object.keys(v).length ? v : true;
  }

  function descriptor(value: unknown, key?: string, owner = ""): unknown {
    const v = wrap(value, "type");
    if (!record(v)) return v;
    contract(v, key);
    if (Object.prototype.hasOwnProperty.call(v, "primaryKey")) v.primaryKey = propertyKey(v.primaryKey);
    if (Object.prototype.hasOwnProperty.call(v, "unique")) {
      v.unique = Array.isArray(v.unique) ? v.unique.map(propertyKey) : propertyKey(v.unique);
    }
    members(v.foreignKeys, (entry, name) => {
      const fk = wrap(entry, "references");
      if (!record(fk)) return fk;
      return declaration(fk, derived(name, targetKey(fk.references, owner)) ? undefined : name);
    });
    return v;
  }

  function contract(v: Fields, key?: string) {
    declaration(v, key);
    for (const group of ["properties", "systemFields"]) {
      members(v[group], (field, name) => descriptor(field, name, key));
    }
    for (const field of ["items", "subtype", "keyType", "valueType"]) {
      if (Object.prototype.hasOwnProperty.call(v, field)) v[field] = descriptor(v[field]);
    }
    constraints(v.constraints);
    if (Array.isArray(v.checks)) v.checks = v.checks.map((c) => constraint(wrap(c, "$check")));
    members(v.indexes, (entry, name) => {
      const index = Array.isArray(entry) ? { keys: entry } : entry;
      if (!record(index)) return index;
      if (record(index.storage)) declaration(index.storage);
      return declaration(index, name);
    });
    for (const group of ["policies", "triggers", "lifecycle"]) {
      members(v[group], (item, name) => {
        if (!record(item)) return item;
        if (group === "lifecycle" && record(item.destination)) declaration(item.destination);
        return declaration(item, name);
      });
    }
    for (const [field, keyword] of Object.entries({
      address: "template",
      document: "schema",
      message: "schema",
      rowSecurity: "mode",
    }))
      if (Object.prototype.hasOwnProperty.call(v, field)) v[field] = wrap(v[field], keyword);
    for (const field of [
      "address",
      "document",
      "message",
      "rowSecurity",
      "generation",
      "serialization",
      "storage",
      "partitionOf",
      "partitioning",
      "layout",
      "temporal",
    ])
      if (record(v[field])) declaration(v[field]);
    for (const [group, fields] of [
      ["partitioning", ["terms"]],
      ["layout", ["orderBy", "primaryKey", "clusterBy", "shardBy"]],
    ] as const) {
      const settings = v[group];
      if (record(settings))
        for (const term of fields) {
          const list = settings[term];
          if (Array.isArray(list)) settings[term] = list.map((t) => wrap(t, "field"));
        }
    }
  }

  function materialized(v: Fields) {
    if (Object.prototype.hasOwnProperty.call(v, "refresh") || Object.prototype.hasOwnProperty.call(v, "storage")) {
      if (Object.prototype.hasOwnProperty.call(v, "materialization")) throw Error("Conflicting materialization forms");
      const m: Fields = {};
      if (record(v.refresh)) {
        const { mode, ...settings } = v.refresh;
        if (!mode) throw Error("Expected refresh mode");
        v.materialization = { ...settings, refresh: mode };
      } else {
        if (Object.prototype.hasOwnProperty.call(v, "refresh")) m.refresh = v.refresh;
        v.materialization = m;
      }
      if (record(v.materialization) && Object.prototype.hasOwnProperty.call(v, "storage"))
        v.materialization.storage = v.storage;
      delete v.refresh;
      delete v.storage;
    }
    const m = v.materialization;
    if (!record(m)) return;
    declaration(m);
    if (typeof m.storage === "string") m.storage = { mode: "external", target: m.storage };
    if (record(m.storage)) contract(m.storage);
  }

  declaration(db);
  for (const [kind, map] of Object.entries(root)) {
    if (!roots.has(kind)) continue;
    members(map, (value, key) => {
      if (kind === "enums" && Array.isArray(value)) return { enum: value };
      if (kind === "domains") return descriptor(value, key);
      if (!record(value)) return value;
      if (kind === "materializedViews") materialized(value);
      contract(value, key);
      if (kind === "tables" && record(value.properties) && !Object.prototype.hasOwnProperty.call(value, "propertyOrder")) {
        const columns = Object.keys(value.properties);
        if (columns.length === 1) value.propertyOrder = columns;
      }
      if (kind === "keyPatterns") members(value.parameters, (p, k) => descriptor(p, k));
      if (kind === "functions" || kind === "procedures") {
        members(value.parameters, (p, k) =>
          descriptor(typeof p === "string" ? { type: p, mode: "in" } : p, k),
        );
        if (record(value.parameters) && !Object.prototype.hasOwnProperty.call(value, "parameterOrder")) {
          const names = Object.keys(value.parameters);
          if (names.length <= 1) value.parameterOrder = names;
        }
      }
      if (kind === "aggregates" && Array.isArray(value.inputs))
        value.inputs = value.inputs.map((i) => descriptor(i));
      if (["functions", "procedures", "aggregates"].includes(kind) && Object.prototype.hasOwnProperty.call(value, "returns")) {
        const r = value.returns;
        value.returns = descriptor(typeof r === "string" ? { type: r, cardinality: "one" } : r);
      }
      if (kind === "roles" && Array.isArray(value.memberships)) {
        value.memberships = value.memberships.map((item) => {
          const m = wrap(item, "role");
          return record(m) ? declaration(m) : m;
        });
      }
      if (kind === "edgeTypes") {
        for (const k of ["from", "to"]) if (typeof value[k] === "string") value[k] = [value[k]];
      }
      if (kind === "publications")
        members(value.members, (member) => (record(member) ? declaration(member) : member));
      return value;
    });
  }
  if (record(root.extensions))
    for (const group of Object.values(root.extensions)) {
      members(group, (v, k) => (record(v) ? declaration(v, k) : v));
    }
  return root;
}
