// The effect of a change inside an `anyOf` / `oneOf` branch on the whole union (POLICY-160, owner decision Q1;
// ISSUE-474): a branch change is an annotation when the union accepts the same values before and after.

import { parseRefCached as parseRef } from "../core/ref"
import { followRefs } from "../core/ref"
import { documentReferences, findComponentRoot } from "../core/usage"
import type { CompareContext, CompareSession, CompareSide } from "../types"
import { getKeyValue, isArray, isObject, isPlainObject, isString } from "../utils"
import { isSubschema, isUnsatisfiable, schemaTypes } from "./jsonSchema.semantics"
import { liftedCombinerLists } from "./jsonSchema.utils"
import type { MergeRules } from "allof-merge"
import { deepEqual } from "../core/mapping"
import { getSessionMerger } from "./jsonSchema.transform"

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

// the values of a union per JSON type (in `TYPES` order), as the branch parts that admit them; undefined when not
// decided. An `anyOf` accepts a value one of its parts accepts. A `oneOf` accepts a value exactly one branch accepts: a
// type with a single admitting branch keeps that part; a type that at least two branches admit as a whole (every value
// of the type matches both) has no value left (ISSUE-476); any other overlap is not decided.
const typeParts = (combiner: string, branches: unknown[]): unknown[][] | undefined => {
  const result: unknown[][] = []
  for (const type of TYPES) {
    const parts: unknown[] = []
    for (const branch of branches) {
      const part = restrict(branch, type)
      if (part !== undefined) {
        parts.push(part)
      }
    }
    if (combiner === "oneOf" && parts.length > 1) {
      const whole = { type }
      let wholeParts = 0
      for (const part of parts) {
        if (isSubschema(whole, part)) {
          wholeParts++
        }
      }
      if (wholeParts < 2) {
        return
      }
      result.push([])
    } else {
      result.push(parts)
    }
  }
  return result
}

// ---------------------------------------------------------------------------------------------------------------
// a oneOf that typeParts leaves undecided, found from the written branches before they are inlined (the inlining of
// many object branches costs more than the rest of the comparison of the union)

// a written schema rejects some value: a JSON type it does not name (as a property constraint, it rejects some
// object)
const rejectsSomeValue = (schema: unknown): boolean => {
  if (schema === false) {
    return true
  }
  if (!isPlainObject(schema) || isString(schema.$ref) || !validType(schema.type)) {
    return false
  }
  const types = isString(schema.type) ? [schema.type] : (schema.type as string[])
  return TYPES.some((type) => !types.includes(type) && !(type === "null" && schema.nullable === true))
}

// the written branch may accept every value of `type` once inlined (false only when provably not)
const mayBeWhole = (branch: unknown, type: string): boolean => {
  if (!isPlainObject(branch)) {
    return branch !== false
  }
  if (isString(branch.$ref)) {
    return true
  }
  if (validType(branch.type) && !("nullable" in branch)) {
    const types = isString(branch.type) ? [branch.type] : (branch.type as string[])
    if (!types.includes(type)) {
      return false
    }
  }
  if ("enum" in branch || "const" in branch) {
    return type === "boolean" || type === "null"
  }
  const positive = (value: unknown) => typeof value === "number" && value > 0
  switch (type) {
    case "object": {
      const { properties } = branch
      return !(
        (isArray(branch.required) && branch.required.length > 0) ||
        positive(branch.minProperties) ||
        typeof branch.maxProperties === "number" ||
        (isPlainObject(properties) && Object.values(properties).some(rejectsSomeValue))
      )
    }
    case "array":
      return !(positive(branch.minItems) || typeof branch.maxItems === "number" || rejectsSomeValue(branch.items))
    case "string":
      return !(positive(branch.minLength) || typeof branch.maxLength === "number")
    default:
      return true
  }
}

// the written branch has no reference and no `nullable` at any depth: it inlines to itself (up to annotations)
const selfContained = (value: unknown, budget = { left: INLINE_BUDGET }): boolean => {
  if (--budget.left < 0) {
    return false
  }
  if (isArray(value)) {
    return value.every((item) => selfContained(item, budget))
  }
  if (!isPlainObject(value)) {
    return true
  }
  if ("$ref" in value || "nullable" in value) {
    return false
  }
  return Object.values(value).every((item) => selfContained(item, budget))
}

// two written branches admit a JSON type of which at most one branch may be whole: typeParts returns undefined
const oneOfUndecided = (branches: unknown[]): boolean => {
  // the types a branch names, when it names them plainly (no reference, no `nullable`): it admits no other type
  const named = branches.map((branch) =>
    isPlainObject(branch) && !isString(branch.$ref) && !("nullable" in branch) && validType(branch.type)
      ? isString(branch.type)
        ? [branch.type]
        : (branch.type as string[])
      : undefined,
  )
  for (const type of TYPES) {
    let whole = 0
    for (let i = 0; i < branches.length && whole < 2; i++) {
      const types = named[i]
      if ((!types || covers(types, type)) && mayBeWhole(branches[i], type)) {
        whole++
      }
    }
    if (whole > 1) {
      continue
    }
    let admitting = 0
    for (let i = 0; i < branches.length; i++) {
      const types = named[i]
      if (
        (!types || covers(types, type)) &&
        restrict(branches[i], type) !== undefined &&
        selfContained(branches[i]) &&
        ++admitting > 1
      ) {
        return true
      }
    }
  }
  return false
}

// the JSON type of a value (`number` for every number, as in `TYPES`)
const typeOfValue = (value: unknown): string =>
  value === null ? "null" : isArray(value) ? "array" : typeof value === "object" ? "object" : typeof value

// the values a part admits when it lists them (`const`, `enum`), restricted to its JSON type; undefined otherwise
const finiteValues = (part: unknown, type: string): unknown[] | undefined => {
  if (!isPlainObject(part)) {
    return
  }
  const values = "const" in part ? [part.const] : isArray(part.enum) ? part.enum : undefined
  return values?.filter((value) => typeOfValue(value) === type)
}

// every value of a part is accepted by an outer part: the part as a whole by one of them, or, when it lists its values,
// each value by one of them (a branch split into several, ISSUE-477)
const partContained = (part: unknown, outerParts: unknown[], type: string): boolean => {
  if (outerParts.some((other) => isSubschema(part, other))) {
    return true
  }
  const values = outerParts.length > 1 ? finiteValues(part, type) : undefined
  return (
    !!values &&
    values.every((value) => {
      const single = { type: type === "number" && Number.isInteger(value) ? "integer" : type, const: value }
      return outerParts.some((other) => isSubschema(single, other))
    })
  )
}

// every value of every inner part is accepted by an outer part, type by type
const partsContained = (inner: unknown[][], outer: unknown[][]): boolean => {
  for (let t = 0; t < inner.length; t++) {
    const outerParts = outer[t]
    for (const part of inner[t]) {
      if (!partContained(part, outerParts, TYPES[t])) {
        return false
      }
    }
  }
  return true
}

/**
 * How the values a union accepts after relate to the values it accepted before, as far as structurally provable:
 * `same`, `wider` (a strict superset: every old value kept, and a JSON type gains its first values), `narrower` (the
 * reverse), `mixed` (a JSON type loses all its values and another gains its first ones: values are lost and gained,
 * ISSUE-479), `unrelated` (none of these proven), or undefined (not decided).
 */
export type UnionRelation = "same" | "wider" | "narrower" | "mixed" | "unrelated" | undefined

const UNION_CACHE_KEY = "same-union-lists"

export const unionRelation = (
  session: CompareSession,
  combiner: string | [string, string],
  before: unknown,
  after: unknown,
  resolveBefore: Resolve,
  resolveAfter: Resolve,
  nullable: boolean,
): UnionRelation => {
  if (!isArray(before) || !isArray(after) || !before.length || !after.length) {
    return
  }
  if (before.length > MAX_BRANCHES || after.length > MAX_BRANCHES) {
    return
  }
  // per pair of branch lists in a session (a union shared by several usages or components is decided once)
  const [beforeCombiner, afterCombiner] = isString(combiner) ? [combiner, combiner] : combiner
  const cacheKey = `${UNION_CACHE_KEY}|${beforeCombiner}|${afterCombiner}`
  let byBefore = session.caches.get(cacheKey) as WeakMap<object, WeakMap<object, UnionRelation | null>> | undefined
  if (!byBefore) {
    byBefore = new WeakMap()
    session.caches.set(cacheKey, byBefore)
  }
  let byAfter = byBefore.get(before)
  if (!byAfter) {
    byAfter = new WeakMap()
    byBefore.set(before, byAfter)
  }
  let relation = byAfter.get(after)
  if (relation === undefined) {
    relation =
      decideUnion(
        inlineCaches(session, nullable),
        beforeCombiner,
        afterCombiner,
        before,
        after,
        resolveBefore,
        resolveAfter,
        nullable,
      ) ?? null
    byAfter.set(after, relation)
  }
  return relation ?? undefined
}

/** The union of `before` branches accepts the same values as the union of `after` branches (see `unionRelation`). */
export const sameUnion = (
  session: CompareSession,
  combiner: string,
  before: unknown,
  after: unknown,
  resolveBefore: Resolve,
  resolveAfter: Resolve,
  nullable: boolean,
): boolean => unionRelation(session, combiner, before, after, resolveBefore, resolveAfter, nullable) === "same"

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
  beforeCombiner: string,
  afterCombiner: string,
  before: unknown[],
  after: unknown[],
  resolveBefore: Resolve,
  resolveAfter: Resolve,
  nullable: boolean,
): UnionRelation => {
  if ((beforeCombiner === "oneOf" && oneOfUndecided(before)) || (afterCombiner === "oneOf" && oneOfUndecided(after))) {
    return
  }
  try {
    const b = typeParts(
      beforeCombiner,
      before.map((branch) => inlineCached(inlined.before, branch, resolveBefore, nullable)),
    )
    const a =
      b &&
      typeParts(
        afterCombiner,
        after.map((branch) => inlineCached(inlined.after, branch, resolveAfter, nullable)),
      )
    if (!b || !a) {
      return
    }
    const kept = partsContained(b, a)
    const noneNew = partsContained(a, b)
    if (kept && noneNew) {
      return "same"
    }
    // a strict change needs a witness: a JSON type one side has no value of and the other side has
    const gained = b.some((parts, t) => !parts.length && a[t].length > 0)
    const lost = a.some((parts, t) => !parts.length && b[t].length > 0)
    if (kept && gained) {
      return "wider"
    }
    if (noneNew && lost) {
      return "narrower"
    }
    return gained && lost ? "mixed" : "unrelated"
  } catch (error) {
    if (error === UNDECIDED) {
      return
    }
    throw error
  }
}

const resolverOf =
  (session: CompareSession, side: CompareSide, root: unknown): Resolve =>
  (value) =>
    followRefs(value, session, side, root, session.base[side])

/** How the union at a combinator node of the comparison changes (see `unionRelation`). */
export const unionRelationAt = (ctx: CompareContext): UnionRelation => {
  const { before, after, session } = ctx
  const combiner = before.key
  if ((combiner !== "anyOf" && combiner !== "oneOf") || after.key !== combiner) {
    return
  }
  // a side without the combinator in its document was lifted into copies of its schema for the comparison: the copies
  // read as an `anyOf` (one value matches all of them; read as a `oneOf` they would reject everything)
  const sideCombiner = (value: unknown) => (isObject(value) && liftedCombinerLists.has(value) ? "anyOf" : combiner)
  return unionRelation(
    session,
    [sideCombiner(before.value), sideCombiner(after.value)],
    before.value,
    after.value,
    resolverOf(session, "before", before.root),
    resolverOf(session, "after", after.root),
    isOpenApi30(before.root) && isOpenApi30(after.root),
  )
}

/**
 * The effect of one branch of a `oneOf` added (`side` "after") or removed ("before") at a combinator node, as the
 * direction `unionDirected` reads (POLICY-24 (a) revised, ISSUE-479): the union of the other branches of that side
 * against the union with the branch. 1 when values are provably gained only, -1 when lost only (a value of a JSON type
 * the branch accepts as a whole, like another branch, now matches two branches), 2 when values of one type are lost and
 * values of another gained, 0 when not decided (a partial overlap: the branch keeps its own class).
 */
export const branchEffectDirection = (ctx: CompareContext, side: CompareSide, index: number): number => {
  const { before, after, session } = ctx
  const node = ctx[side]
  const list = node.value
  if (
    before.key !== "oneOf" ||
    after.key !== "oneOf" ||
    !isArray(list) ||
    list.length < 2 ||
    list.length > MAX_BRANCHES ||
    liftedCombinerLists.has(list)
  ) {
    return 0
  }
  const rest = list.filter((_, i) => i !== index)
  const resolve = resolverOf(session, side, node.root)
  const nullable = isOpenApi30(before.root) && isOpenApi30(after.root)
  const cache = inlineCaches(session, nullable)[side]
  const [from, to] = side === "after" ? [rest, list] : [list, rest]
  const relation = decideUnion({ before: cache, after: cache }, "oneOf", "oneOf", from, to, resolve, resolve, nullable)
  return relation === "wider" ? 1 : relation === "narrower" ? -1 : relation === "mixed" ? 2 : 0
}

/** The union at a combinator node of the comparison accepts the same values on both sides. */
export const sameUnionAt = (ctx: CompareContext): boolean => unionRelationAt(ctx) === "same"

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

// per local pointer of a document, the combinator paths (`…/anyOf`, `…/oneOf`, `…/allOf`) of its references, sorted
// and joined; null when a reference is not a combinator item. Built once per document and session.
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
      (combiner !== "anyOf" && combiner !== "oneOf" && combiner !== "allOf")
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

// the schema holding the `allOf` at `combinerPath` merges to the same schema in both documents, and the merged schema
// does not refer to the component itself (an item the merge left as a reference, ISSUE-478)
const sameAllOf = (
  session: CompareSession,
  rules: MergeRules,
  bRoot: object,
  aRoot: object,
  combinerPath: readonly (string | number)[],
  pointer: string,
): boolean => {
  const schemaPath = combinerPath.slice(0, -1)
  const merge = (side: CompareSide, root: object) => {
    const source = session.nodeDocument(side, root)
    return getSessionMerger(session, source, rules, { mergeCombinarySibling: false }).merge(valueAt(root, schemaPath), {
      source,
    })
  }
  try {
    const before = merge("before", bRoot)
    const after = merge("after", aRoot)
    const selfRef = `"$ref":${JSON.stringify(pointer)}`
    return deepEqual(before, after) && !JSON.stringify(before).includes(selfRef)
  } catch {
    // a merged schema that closes a cycle is not serializable: undecided
    return false
  }
}

/**
 * A change inside a component (`components.<kind>.<name>`) whose every reference, in both documents, is a branch of an
 * `anyOf` / `oneOf` that accepts the same values before and after (POLICY-160), or an item of an `allOf` whose schema
 * merges to the same schema before and after (ISSUE-478): the change has no effect where the component is used, so it
 * is an annotation. `mergeRules` are the rules the comparison merges `allOf` with; without them (`notMergeAllOf`) an
 * `allOf` usage is not neutral.
 */
export const combinerNeutralComponent =
  (mergeRules?: MergeRules) =>
  (ctx: CompareContext): boolean => {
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
      if (bSites && bSites === aSites && isObject(bRoot) && isObject(aRoot)) {
        const nullable = isOpenApi30(bRoot) && isOpenApi30(aRoot)
        neutral = bSites.split("\n").every((site) => {
          const combinerPath = JSON.parse(site) as (string | number)[]
          const combiner = String(combinerPath[combinerPath.length - 1])
          if (combiner === "allOf") {
            return !!mergeRules && sameAllOf(session, mergeRules, bRoot, aRoot, combinerPath, pointer)
          }
          return sameUnion(
            session,
            combiner,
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

/** {@link combinerNeutralComponent} for union usages only. */
export const unionNeutralComponent = combinerNeutralComponent()
