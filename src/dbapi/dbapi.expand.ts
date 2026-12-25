import type { CompareContext, CompareSession, NodeContext } from "../types"
import { isPlainObject } from "../utils"
import { normalize } from "./dbapi.normalize"
import { isRefDirective } from "./dbapi.resolver"

/**
 * Expands one declaration (D-11): `normalize` of `@dbapi/tools` on a minimal document that holds the declaration at
 * its place (`{dbapi, database, [collection]: {[key]: value}}`, `extensions/<kind>/<key>` one level deeper), so the
 * declaration gets the document's effective language and its own key. Equal to the member of the whole-document
 * expansion; `value` is not modified (`normalize` copies). Throws what `normalize` throws.
 */
export const expandMember = (root: unknown, path: readonly (string | number)[], value: unknown): unknown => {
  const wrapper: Record<string, unknown> = {}
  if (isPlainObject(root)) {
    if ("dbapi" in root) {
      wrapper.dbapi = root.dbapi
    }
    if ("database" in root) {
      wrapper.database = root.database
    }
  }
  const [collection, key, name] = path.map(String)
  if (collection === "extensions" && path.length === 3) {
    wrapper.extensions = { [key]: { [name]: value } }
    const expanded = normalize(wrapper) as { extensions: Record<string, Record<string, unknown>> }
    return expanded.extensions[key][name]
  }
  wrapper[collection] = { [key]: value }
  const expanded = normalize(wrapper) as Record<string, Record<string, unknown>>
  return expanded[collection][key]
}

/** `database` as `normalize` reads it: a string is the provider type; the provider's default language is added. */
export const expandDatabase = (root: unknown, value: unknown): unknown => {
  const wrapper: Record<string, unknown> = { database: value }
  if (isPlainObject(root) && "dbapi" in root) {
    wrapper.dbapi = root.dbapi
  }
  return (normalize(wrapper) as Record<string, unknown>).database
}

// per session: the expansion of each declaration object, per document root (the language of a declaration depends on
// its document), so the walk and later passes of one comparison expand a declaration once
type ExpansionCache = Map<unknown, WeakMap<object, unknown>>
const CACHE_KEY = "dbapi.expand"

const sessionCache = (session: CompareSession, root: unknown): WeakMap<object, unknown> => {
  let byRoot = session.caches.get(CACHE_KEY) as ExpansionCache | undefined
  if (!byRoot) {
    byRoot = new Map()
    session.caches.set(CACHE_KEY, byRoot)
  }
  let cache = byRoot.get(root)
  if (!cache) {
    cache = new WeakMap()
    byRoot.set(root, cache)
  }
  return cache
}

/** `expandMember` through the session cache (objects and lists are cached; scalars expand cheaply). */
export const expandCached = (
  session: CompareSession,
  root: unknown,
  path: readonly (string | number)[],
  value: unknown,
): unknown => {
  if (typeof value !== "object" || value === null) {
    return expandMember(root, path, value)
  }
  const cache = sessionCache(session, root)
  if (cache.has(value)) {
    return cache.get(value)
  }
  const expanded = expandMember(root, path, value)
  cache.set(value, expanded)
  // an expanded declaration is its own expansion (`normalize` is idempotent): a list member expanded by the map
  // transform reaches the member transform as the expanded object and is not expanded again
  if (typeof expanded === "object" && expanded !== null) {
    cache.set(expanded, expanded)
  }
  return expanded
}

// a side whose value is still the written one (a collection transform may have expanded a list member already); a
// `$ref` directive is left as written (D-41: its content is in another file, `refDirectiveResolver` compares it)
const expandSide = (session: CompareSession, side: NodeContext, value: unknown): unknown =>
  value === undefined || value !== side.source || isRefDirective(value)
    ? value
    : expandCached(session, side.root, side.path, value)

/**
 * Transform of every top-level declaration (and of `extensions/<kind>/<key>`): both sides in their expanded form. Runs
 * only for declarations the unchanged-subtree check did not skip, so unchanged declarations are never expanded; a
 * `$ref` directive is not expanded (D-41).
 */
export const expandTransform = (before: unknown, after: unknown, ctx?: CompareContext): [unknown, unknown] => {
  if (!ctx) {
    return [before, after]
  }
  return [expandSide(ctx.session, ctx.before, before), expandSide(ctx.session, ctx.after, after)]
}

const expandLists = (session: CompareSession, side: NodeContext, map: unknown): unknown => {
  if (!isPlainObject(map)) {
    return map
  }
  let result: Record<string, unknown> | undefined
  for (const key of Object.keys(map)) {
    const member = map[key]
    if (Array.isArray(member)) {
      result ??= { ...map }
      result[key] = expandCached(session, side.root, [...side.path, key], member)
    }
  }
  return result ?? map
}

/**
 * Transform of every collection map: expands the members written as lists (a compact enum), which the member
 * transform cannot reach (core runs no transform on a list). Other members are left to `expandTransform`.
 */
export const expandListMembers = (before: unknown, after: unknown, ctx?: CompareContext): [unknown, unknown] => {
  if (!ctx) {
    return [before, after]
  }
  return [expandLists(ctx.session, ctx.before, before), expandLists(ctx.session, ctx.after, after)]
}

/** Transform of `database`: the provider type and its default language, as `normalize` expands them. */
export const expandDatabaseTransform = (before: unknown, after: unknown, ctx?: CompareContext): [unknown, unknown] => {
  if (!ctx) {
    return [before, after]
  }
  return [
    before === undefined ? before : expandDatabase(ctx.before.root, before),
    after === undefined ? after : expandDatabase(ctx.after.root, after),
  ]
}
