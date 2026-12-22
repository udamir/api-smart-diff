// The effect of a change inside an `anyOf` / `oneOf` branch on the whole union (POLICY-160, owner decision Q1;
// ISSUE-474): a branch change is an annotation when the union accepts the same values before and after.

import { parseRefCached as parseRef } from "../core/ref"
import { followRefs } from "../core/ref"
import { documentReferences, findComponentRoot } from "../core/usage"
import type { CompareContext, CompareSession, CompareSide } from "../types"
import { getKeyValue, isArray, isObject, isPlainObject, isString } from "../utils"
import { disjointByType, isSubschema, isUnsatisfiable, schemaTypes } from "./jsonSchema.semantics"

type Schema = Record<string, unknown>
type Resolve = (value: unknown) => unknown

// the JSON types a value can have (`integer` values are `number` values)
const TYPES = ["array", "boolean", "null", "number", "object", "string"]

// nodes inlined per branch: a larger branch is not decided
const INLINE_BUDGET = 2000
// unions with more branches are not decided
const MAX_BRANCHES = 64

class Undecided extends Error {}
const UNDECIDED = new Undecided()

// keywords the subschema check reads as annotations that change a classification in asd (a format, a content
// encoding, a default, read-only / write-only, the XML mapping): they must be equal, so they are renamed out of the
// annotation keywords
const COMPARED_ANNOTATIONS = new Set([
  "format",
  "contentMediaType",
  "contentEncoding",
  "default",
  "readOnly",
  "writeOnly",
  "xml",
])
const COMPARED_PREFIX = "asd:"

// keywords whose value is a schema, a list of schemas or a map of schemas
const SCHEMA_KEYWORDS = new Set([
  "items",
  "additionalItems",
  "unevaluatedItems",
  "contains",
  "additionalProperties",
  "unevaluatedProperties",
  "propertyNames",
  "not",
  "if",
  "then",
  "else",
  "contentSchema",
])
const SCHEMA_LISTS = new Set(["allOf", "anyOf", "oneOf", "prefixItems", "items"])
const SCHEMA_MAPS = new Set(["properties", "patternProperties", "dependentSchemas", "$defs", "definitions"])

const JSON_TYPES = new Set(["array", "boolean", "integer", "null", "number", "object", "string"])

// a `type` value that names JSON types only
const validType = (type: unknown) =>
  (isString(type) && JSON_TYPES.has(type)) ||
  (isArray(type) && type.length > 0 && type.every((t) => isString(t) && JSON_TYPES.has(t)))

const isOpenApi30 = (root: unknown) => {
  const version = getKeyValue(root, "openapi")
  return isString(version) && version.startsWith("3.0.")
}

// inlined `$ref` targets of one side, with the number of nodes each holds
type TargetMemo = WeakMap<object, { value: unknown; size: number }>

/**
 * A copy of a schema with every `$ref` replaced by its target (a reference with sibling keywords, a cycle or an
 * unresolved target is not decided) and OpenAPI 3.0 `nullable` written as a `null` type. An inlined target is kept in
 * `memo` and shared by every schema that references it.
 */
const inlineSchema = (value: unknown, resolve: Resolve, nullable: boolean, memo: TargetMemo): unknown => {
  let used = 0
  const stack = new Set<unknown>()
  const visit = (node: unknown): unknown => {
    if (++used > INLINE_BUDGET) {
      throw UNDECIDED
    }
    if (isArray(node)) {
      return node.map(visit)
    }
    if (!isPlainObject(node)) {
      return node
    }
    if (isString(node.$ref)) {
      if (Object.keys(node).length > 1) {
        throw UNDECIDED
      }
      const target = resolve(node)
      if (target === undefined || target === node || stack.has(target)) {
        throw UNDECIDED
      }
      if (isObject(target)) {
        const hit = memo.get(target)
        if (hit) {
          used += hit.size
          if (used > INLINE_BUDGET) {
            throw UNDECIDED
          }
          return hit.value
        }
      }
      stack.add(target)
      const start = used
      const result = visit(target)
      stack.delete(target)
      if (isObject(target)) {
        memo.set(target, { value: result, size: used - start })
      }
      return result
    }
    if ("type" in node && !validType(node.type)) {
      throw UNDECIDED
    }
    const result: Schema = {}
    for (const key of Object.keys(node)) {
      if (COMPARED_ANNOTATIONS.has(key)) {
        result[`${COMPARED_PREFIX}${key}`] = node[key]
        continue
      }
      const value = node[key]
      if (SCHEMA_KEYWORDS.has(key) || (SCHEMA_LISTS.has(key) && isArray(value))) {
        result[key] = isArray(value) ? value.map(visit) : visit(value)
      } else if (SCHEMA_MAPS.has(key) && isPlainObject(value)) {
        const map: Schema = {}
        for (const name of Object.keys(value)) {
          map[name] = visit(value[name])
        }
        result[key] = map
      } else {
        // values (enum, const, required, examples, a discriminator, ...): copied as they are
        result[key] = value
      }
    }
    if ("nullable" in result) {
      if (!nullable) {
        throw UNDECIDED
      }
      const flag = result.nullable
      delete result.nullable
      if (flag === true) {
        const type = result.type
        if (isString(type)) {
          result.type = [type, "null"]
        } else if (isArray(type)) {
          result.type = type.includes("null") ? type : [...type, "null"]
        } else {
          throw UNDECIDED
        }
      }
    }
    return result
  }
  return visit(value)
}

const covers = (types: string[], type: string) =>
  types.includes(type) || (type === "number" && types.includes("integer"))

// the part of a schema that admits values of one JSON type; undefined when it admits none of that type
const restrict = (schema: unknown, type: string): unknown => {
  if (schema === true || schema === false) {
    return schema === true ? { type } : undefined
  }
  if (!isPlainObject(schema)) {
    return
  }
  const types = schemaTypes(schema)
  if (types && !covers(types, type)) {
    return
  }
  // `number` keeps an `integer` type of its own (the integers are the numbers that schema admits)
  const own = type === "number" && types && !types.includes("number") ? "integer" : type
  const restricted = { ...schema, type: own }
  return isUnsatisfiable(restricted) ? undefined : restricted
}

// every value of every branch of `inner` is accepted by a branch of `outer` (type by type)
const branchesContained = (inner: unknown[], outer: unknown[]): boolean => {
  for (const type of TYPES) {
    const outerParts = outer.map((branch) => restrict(branch, type)).filter((part) => part !== undefined)
    for (const branch of inner) {
      const part = restrict(branch, type)
      if (part !== undefined && !outerParts.some((other) => isSubschema(part, other))) {
        return false
      }
    }
  }
  return true
}

/**
 * The union of `before` branches accepts the same values as the union of `after` branches, as far as structurally
 * provable: every branch of each side is contained, type by type, in a branch of the other side. A `oneOf` must have
 * branches that no value matches twice (by type) on both sides, so that it reads as an `anyOf`.
 */
const UNION_CACHE_KEY = "same-union-lists"

export const sameUnion = (
  session: CompareSession,
  combiner: string,
  before: unknown,
  after: unknown,
  resolveBefore: Resolve,
  resolveAfter: Resolve,
  nullable: boolean,
): boolean => {
  if (!isArray(before) || !isArray(after) || !before.length || !after.length) {
    return false
  }
  if (before.length > MAX_BRANCHES || after.length > MAX_BRANCHES) {
    return false
  }
  // per pair of branch lists in a session (a union shared by several usages or components is decided once)
  let byBefore = session.caches.get(UNION_CACHE_KEY) as WeakMap<object, WeakMap<object, boolean>> | undefined
  if (!byBefore) {
    byBefore = new WeakMap()
    session.caches.set(UNION_CACHE_KEY, byBefore)
  }
  let byAfter = byBefore.get(before)
  if (!byAfter) {
    byAfter = new WeakMap()
    byBefore.set(before, byAfter)
  }
  let same = byAfter.get(after)
  if (same === undefined) {
    same = decideUnion(inlineCaches(session, nullable), combiner, before, after, resolveBefore, resolveAfter, nullable)
    byAfter.set(after, same)
  }
  return same
}

// the top level of a branch (its `$ref` chain followed) with OpenAPI 3.0 `nullable` as a `null` type: enough for the
// type check of a `oneOf`, which reads only the top-level `type`; undefined when not decided
const branchTop = (branch: unknown, resolve: Resolve, nullable: boolean): unknown => {
  let node = branch
  for (let hops = 0; isPlainObject(node) && isString(node.$ref); hops++) {
    if (hops > 32 || Object.keys(node).length > 1) {
      return
    }
    node = resolve(node)
  }
  if (!isPlainObject(node)) {
    return
  }
  if (nullable && node.nullable === true && isString(node.type)) {
    return { type: [node.type, "null"] }
  }
  return node
}

// a `oneOf` reads as an `anyOf` only when no value matches two of its branches (by type): checked on the top levels
// first, before the branches are inlined
const disjointTops = (branches: unknown[], resolve: Resolve, nullable: boolean): boolean =>
  disjointByType(branches.map((branch) => branchTop(branch, resolve, nullable)))

interface InlineCache {
  // per branch object (UNDECIDED included)
  branches: WeakMap<object, unknown>
  targets: TargetMemo
}

// a branch inlined once per side and session (the same component is a branch of many unions); UNDECIDED is cached too
const inlineCached = (cache: InlineCache, branch: unknown, resolve: Resolve, nullable: boolean): unknown => {
  if (!isObject(branch)) {
    return inlineSchema(branch, resolve, nullable, cache.targets)
  }
  let result = cache.branches.get(branch)
  if (result === undefined) {
    try {
      result = inlineSchema(branch, resolve, nullable, cache.targets)
    } catch (error) {
      if (error !== UNDECIDED) {
        throw error
      }
      result = UNDECIDED
    }
    cache.branches.set(branch, result)
  }
  if (result === UNDECIDED) {
    throw UNDECIDED
  }
  return result
}

const INLINE_CACHE_KEY = "union-inlined-branches"

const inlineCaches = (session: CompareSession, nullable: boolean): { before: InlineCache; after: InlineCache } => {
  const key = `${INLINE_CACHE_KEY}${nullable ? "|30" : ""}`
  let caches = session.caches.get(key) as { before: InlineCache; after: InlineCache } | undefined
  if (!caches) {
    caches = {
      before: { branches: new WeakMap(), targets: new WeakMap() },
      after: { branches: new WeakMap(), targets: new WeakMap() },
    }
    session.caches.set(key, caches)
  }
  return caches
}

const decideUnion = (
  inlined: { before: InlineCache; after: InlineCache },
  combiner: string,
  before: unknown[],
  after: unknown[],
  resolveBefore: Resolve,
  resolveAfter: Resolve,
  nullable: boolean,
): boolean => {
  if (
    combiner === "oneOf" &&
    (!disjointTops(before, resolveBefore, nullable) || !disjointTops(after, resolveAfter, nullable))
  ) {
    return false
  }
  try {
    const b = before.map((branch) => inlineCached(inlined.before, branch, resolveBefore, nullable))
    const a = after.map((branch) => inlineCached(inlined.after, branch, resolveAfter, nullable))
    if (combiner === "oneOf" && (!disjointByType(b) || !disjointByType(a))) {
      return false
    }
    return branchesContained(b, a) && branchesContained(a, b)
  } catch (error) {
    if (error === UNDECIDED) {
      return false
    }
    throw error
  }
}

const resolverOf =
  (session: CompareSession, side: CompareSide, root: unknown): Resolve =>
  (value) =>
    followRefs(value, session, side, root, session.base[side])

/** The union at a combinator node of the comparison accepts the same values on both sides. */
export const sameUnionAt = (ctx: CompareContext): boolean => {
  const { before, after, session } = ctx
  const combiner = before.key
  if ((combiner !== "anyOf" && combiner !== "oneOf") || after.key !== combiner) {
    return false
  }
  return sameUnion(
    session,
    combiner,
    before.value,
    after.value,
    resolverOf(session, "before", before.root),
    resolverOf(session, "after", after.root),
    isOpenApi30(before.root) && isOpenApi30(after.root),
  )
}

// ---------------------------------------------------------------------------------------------------------------
// a change inside a component used only as union branches

const COMPONENT_CACHE_KEY = "union-neutral-components"

const valueAt = (root: unknown, path: readonly (string | number)[]): unknown => {
  let value = root
  for (const key of path) {
    value = getKeyValue(value, key as string)
    if (value === undefined) {
      return
    }
  }
  return value
}

const SITES_CACHE_KEY = "union-branch-sites"

// per local pointer of a document, the combinator paths (`…/anyOf`, `…/oneOf`) of its references, sorted and joined;
// null when a reference is not a union branch. Built once per document and session.
const branchSiteIndex = (session: CompareSession, root: object): Map<string, string | null> => {
  let byRoot = session.caches.get(SITES_CACHE_KEY) as WeakMap<object, Map<string, string | null>> | undefined
  if (!byRoot) {
    byRoot = new WeakMap()
    session.caches.set(SITES_CACHE_KEY, byRoot)
  }
  let index = byRoot.get(root)
  if (index) {
    return index
  }
  const sites = new Map<string, string[] | null>()
  for (const { path, ref } of documentReferences(session, root).refs) {
    const { filePath, normalized } = parseRef(ref)
    if (filePath) {
      continue
    }
    const list = sites.get(normalized)
    if (list === null) {
      continue
    }
    const combiner = path[path.length - 2]
    if (
      path.length < 2 ||
      typeof path[path.length - 1] !== "number" ||
      (combiner !== "anyOf" && combiner !== "oneOf")
    ) {
      sites.set(normalized, null)
      continue
    }
    const site = JSON.stringify(path.slice(0, -1))
    if (list) {
      list.push(site)
    } else {
      sites.set(normalized, [site])
    }
  }
  index = new Map()
  for (const [pointer, list] of sites) {
    index.set(pointer, list && list.sort().join("\n"))
  }
  byRoot.set(root, index)
  return index
}

/**
 * A change inside a component (`components.<kind>.<name>`) whose every reference, in both documents, is a branch of an
 * `anyOf` / `oneOf` that accepts the same values before and after: the change has no effect where the component is
 * used, so it is an annotation (POLICY-160).
 */
export const unionNeutralComponent = (ctx: CompareContext): boolean => {
  const componentRoot = findComponentRoot(ctx)
  if (!componentRoot) {
    return false
  }
  const path = componentRoot.origin ?? componentRoot.path
  if (path[0] !== "components" || path.length !== 3) {
    return false
  }
  const { session } = ctx
  const pointer = `#/${path.map((step) => String(step).replace(/~/g, "~0").replace(/\//g, "~1")).join("/")}`
  let cache = session.caches.get(COMPONENT_CACHE_KEY) as Map<string, boolean> | undefined
  if (!cache) {
    cache = new Map()
    session.caches.set(COMPONENT_CACHE_KEY, cache)
  }
  let neutral = cache.get(pointer)
  if (neutral === undefined) {
    neutral = false
    const bRoot = ctx.before.root
    const aRoot = ctx.after.root
    const bSites = isObject(bRoot) ? branchSiteIndex(session, bRoot).get(pointer) : undefined
    const aSites = isObject(aRoot) ? branchSiteIndex(session, aRoot).get(pointer) : undefined
    if (bSites && bSites === aSites) {
      const nullable = isOpenApi30(bRoot) && isOpenApi30(aRoot)
      neutral = bSites.split("\n").every((site) => {
        const combinerPath = JSON.parse(site) as (string | number)[]
        return sameUnion(
          session,
          String(combinerPath[combinerPath.length - 1]),
          valueAt(bRoot, combinerPath),
          valueAt(aRoot, combinerPath),
          (value) => followRefs(value, session, "before", bRoot),
          (value) => followRefs(value, session, "after", aRoot),
          nullable,
        )
      })
    }
    cache.set(pointer, neutral)
  }
  return neutral
}
