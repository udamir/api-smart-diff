import { type RefNode, parseRef, resolvePointer } from "allof-merge"

import { isRefNode } from "../own"
import type { JsonPath } from "json-crawl"

import { isSchemaKeyword, jsonSchemaTypes, jsonSchemaTypeProps, jsonSchemaValidators } from "./jsonSchema.consts"
import { acceptsEverything } from "./jsonSchema.semantics"
import type { AllOfNode, JsonSchemaNodeType } from "./jsonSchema.types"
import type { NodeContext } from "../types"
import { isNumber, isObject } from "../utils"

export function isAllOfNode(value: unknown): value is AllOfNode {
  return isObject(value) && "allOf" in value && Array.isArray(value.allOf)
}

export const resolveRefNode = (data: unknown, node: RefNode) => {
  const { $ref } = node
  const _ref = parseRef($ref)
  return !_ref.filePath ? resolvePointer(data, _ref.pointer) : undefined
}

export const isValidType = (maybeType: unknown): maybeType is JsonSchemaNodeType =>
  typeof maybeType === "string" && jsonSchemaTypes.includes(maybeType as JsonSchemaNodeType)

export function inferTypes(fragment: unknown): string[] {
  if (typeof fragment !== "object" || !fragment) {
    return []
  }

  const types: JsonSchemaNodeType[] = []
  for (const type of Object.keys(jsonSchemaTypeProps) as JsonSchemaNodeType[]) {
    if (type === "integer") {
      continue
    }
    const props = jsonSchemaValidators[type]
    for (const prop of props) {
      if (prop in fragment) {
        types.push(type)
        break
      }
    }
  }
  return types
}

export const isValidSchemaTypes = (types: string[], value: unknown): boolean => {
  if (!isObject(value)) {
    return false
  }

  for (const type of types) {
    if (
      !value.type ||
      (Array.isArray(value.type) && value.type.includes(type)) ||
      value.type === type ||
      type === "any"
    ) {
      return true
    }
  }

  return false
}

export function unwrapStringOrNull(value: unknown): string | null {
  return typeof value === "string" ? value : null
}

export function unwrapArrayOrNull(value: unknown): unknown[] | null {
  return Array.isArray(value) ? value : null
}

/** JSON pointer of a path with RFC 6901 escaping (`~` → `~0`, then `/` → `~1`). */
export const buildPath = (path: JsonPath): string => {
  return `/${path.map((i) => String(i).replace(/~/g, "~0").replace(/\//g, "~1")).join("/")}`
}

const isPointerPrefix = (prefix: string, path: string): boolean => {
  if (!path.startsWith(prefix)) {
    return false
  }
  // segment-wise prefix: "#/a" is a prefix of "#/a/b" but not of "#/ab"
  return path.length === prefix.length || path.charAt(prefix.length) === "/" || prefix.endsWith("/")
}

export const isCycleRef = ($ref: string, path: string, refs: Record<string, string[]>) => {
  if (!$ref) {
    return false
  }
  // cycle refs
  // 1. $ref already included in refs
  if (refs[$ref]?.find((p) => isPointerPrefix(p, path))) {
    return true
  }
  // 2. path starts from $ref
  if (isPointerPrefix($ref, path)) {
    return true
  }

  return false
}

export const getCompareId = (beforeRef: string, afterRef: string): string => {
  return beforeRef === afterRef ? beforeRef : `${beforeRef}:${afterRef}`
}

export const resolveRef = (node: unknown, source: unknown) => {
  if (!isRefNode(node)) {
    return node
  }

  return resolveRefNode(source, node)
}

export const getRef = ($ref?: string) => {
  if (!$ref) {
    return ""
  }
  return parseRef($ref).normalized ?? ""
}

/**
 * The keys of a schema node next to `exclude`, split into the schema keywords to lift into the compared conjunction
 * (`lifted`) and the keys that stay where they are written (`kept`): the allowed siblings and every key that is not a
 * schema keyword (an extension, a container of declarations such as `defs`), which has no meaning for the values a
 * branch accepts (ISSUE-424: it was lifted into every branch). `unevaluatedProperties` / `unevaluatedItems` (`outer`)
 * read what the other keywords of their node evaluate, so they stay next to the conjunction, never become an allOf item
 * of their own (ISSUE-443: as an item they evaluated nothing, so `unevaluatedProperties: false` rejected every property,
 * and the allOf merge kept the allOf unmerged).
 */
const splitSiblings = (value: Record<string, unknown>, exclude: string, allowedSibling: string[]) => {
  let lifted: Record<string, unknown> | undefined
  let kept: Record<string, unknown> | undefined
  let outer: Record<string, unknown> | undefined
  for (const key of Object.keys(value)) {
    if (key === exclude) {
      continue
    }
    if (isSchemaKeyword(key) && !allowedSibling.includes(key)) {
      if (key === "unevaluatedProperties" || key === "unevaluatedItems") {
        outer ??= {}
        outer[key] = value[key]
      } else {
        lifted ??= {}
        lifted[key] = value[key]
      }
    } else {
      kept ??= {}
      kept[key] = value[key]
    }
  }
  return { lifted, kept, outer }
}

export const mergeCombinarySibling = (
  value: Record<string, unknown>,
  combiner: string,
  allowedSibling: string[] = [],
) => {
  const { lifted, kept, outer } = splitSiblings(value, combiner, allowedSibling)
  if (!lifted && !outer) {
    return value
  }
  const list = value[combiner]
  return {
    ...(Array.isArray(list)
      ? { [combiner]: list.map((item) => ({ allOf: lifted ? [item, lifted] : [item], ...outer })) }
      : { ...lifted, ...outer }),
    ...kept,
  }
}

export const mergeAllOfSibling = (value: Record<string, unknown>, allowedSibling: string[] = []) => {
  const { lifted, kept, outer } = splitSiblings(value, "allOf", allowedSibling)
  if (!lifted) {
    return value
  }
  const { allOf } = value
  return {
    ...(Array.isArray(allOf) ? { allOf: [...allOf, lifted] } : lifted),
    ...outer,
    ...kept,
  }
}

// a key of `kept` that is not an allowed sibling (an extension or another key that is not a schema keyword)
const hasForeignKey = (kept: Record<string, unknown> | undefined, allowedSibling: string[]) => {
  for (const key in kept) {
    if (!allowedSibling.includes(key)) {
      return true
    }
  }
  return false
}

export const mergeRefSibling = (value: Record<string, unknown>, allowedSibling: string[] = []) => {
  // a plain reference (the common case) has nothing to merge
  let only$ref = true
  for (const key in value) {
    if (key !== "$ref") {
      only$ref = false
      break
    }
  }
  if (only$ref) {
    return value
  }
  const { lifted, kept, outer } = splitSiblings(value, "$ref", allowedSibling)
  // a reference with keys that are no schema keywords is still compared through the merge (as written next to the
  // target's keywords), the keys themselves stay at the node
  if (!lifted && !outer && !hasForeignKey(kept, allowedSibling)) {
    return value
  }
  return {
    allOf: lifted ? [{ $ref: value.$ref }, lifted] : [{ $ref: value.$ref }],
    ...outer,
    ...kept,
  }
}

/**
 * A schema facing a combinator, written as that combinator: the schema is its single branch. A schema that accepts
 * every value (`{}`, only annotations) is every branch of the other side at once (`anyOf: [{}, {}]`), so each branch
 * there is compared with it as a narrowing, never read as an added alternative (ISSUE-419: it was `anyOf: []`, which
 * no value matches, so every branch read as a widening). Keys that are no schema keywords stay at the node, as next to
 * the other side's combinator (ISSUE-424).
 */
/**
 * The branch lists `createEmptyCombiner` wrote: copies of one schema, which match a value together. Read as a union
 * they are an `anyOf` whatever combinator they stand for (ISSUE-476).
 */
export const liftedCombinerLists = new WeakSet<object>()

export const createEmptyCombiner = (
  value: Record<string, unknown>,
  combiner: string,
  allowedSibling: string[] = [],
  branches = 1,
) => {
  const { lifted, kept } = splitSiblings(value, combiner, allowedSibling)
  const sibling = lifted ?? {}
  const count = acceptsEverything(sibling) ? Math.max(branches, 1) : 1
  const list: Record<string, unknown>[] = []
  for (let i = 0; i < count; i++) {
    list.push(i ? { ...sibling } : sibling)
  }
  liftedCombinerLists.add(list)
  return {
    ...kept,
    [combiner]: list,
  }
}

// keywords of a schema whose value is a map of named subschemas (`$defs` and `dependentSchemas` are not named in the
// property path), a list of subschemas, or one subschema
const NAMED_SCHEMA_MAPS = new Set<unknown>(["$defs", "definitions", "dependentSchemas", "dependencies"])
const SCHEMA_LISTS = new Set<unknown>(["allOf", "anyOf", "oneOf", "prefixItems"])
const SCHEMA_VALUES = new Set<unknown>([
  "not",
  "if",
  "then",
  "else",
  "contains",
  "propertyNames",
  "additionalItems",
  "unevaluatedProperties",
  "unevaluatedItems",
  "contentSchema",
])

/**
 * The property path of a node inside a schema and the index of its last segment, read from `root` (the index of the
 * first segment inside the schema): every segment is read in schema terms (a keyword at a schema position, then the
 * name or index its value is keyed by), and the walk ends at a keyword whose value is not a schema (`enum`, `type`,
 * `discriminator`, an extension, …), so a name never reads as a keyword (ISSUE-300). Without `root` (a rule set that
 * does not mark its schema roots, see `CompareRule.kind`) every segment of the path is scanned for the keywords that
 * name properties, as before 2.0.0.
 */
export const schemaPropertyPath = (path: JsonPath, root?: number): { target: string; last: number } => {
  let target = ""
  let last = -1
  if (root === undefined) {
    for (let i = 0; i < path.length; i++) {
      const step = path[i]
      if (step === "properties" && i < path.length - 1) {
        target += target ? `.${String(path[++i])}` : String(path[++i])
        last = i
      } else if (step === "additionalProperties") {
        target += "{.*}"
        last = i
      } else if (step === "patternProperties" && i < path.length - 1) {
        target += `{${String(path[++i])}}`
        last = i
      } else if (step === "items") {
        if (i < path.length - 1 && isNumber(path[i + 1])) {
          target += `[${path[++i]}]`
        } else {
          target += "[]"
        }
        last = i
      }
    }
    return { target, last }
  }
  last = root - 1
  let i = root
  while (i < path.length) {
    const step = path[i]
    if (step === "properties" || step === "patternProperties") {
      if (i === path.length - 1) {
        // the keyword itself is not part of the described rest (as for a named entry)
        last = i + 1
        break
      }
      const name = String(path[i + 1])
      target += step === "properties" ? (target ? `.${name}` : name) : `{${name}}`
      last = i + 1
      i += 2
    } else if (step === "additionalProperties") {
      target += "{.*}"
      last = i
      i++
    } else if (step === "items") {
      if (i < path.length - 1 && isNumber(path[i + 1])) {
        target += `[${path[i + 1]}]`
        last = i + 1
        i += 2
      } else {
        target += "[]"
        last = i
        i++
      }
    } else if (NAMED_SCHEMA_MAPS.has(step) || SCHEMA_LISTS.has(step)) {
      i += 2
    } else if (SCHEMA_VALUES.has(step)) {
      i++
    } else {
      break
    }
  }
  return { target, last }
}

/**
 * The property path of a node inside a schema (`a.b`, `[]`, `{.*}`, `{pattern}`), `undefined` at the schema itself;
 * `root` is the index of the first segment inside the schema (see `schemaPropertyPath`).
 */
export const getTarget = (path: JsonPath, root?: number): string | undefined =>
  schemaPropertyPath(path, root).target || undefined

/**
 * The number of path segments above the schema a node lies in: the innermost node of its context chain whose rule
 * marks a schema root (`kind: "schema"`); `undefined` when no rule marks one (custom rule sets, GraphApi).
 */
export const schemaRootOf = (ctx: { before: NodeContext }): number | undefined => {
  for (let node: NodeContext | undefined = ctx.before; node; node = node.up) {
    if (node.kind === SCHEMA_KIND) {
      return node.path.length
    }
  }
  return undefined
}

/** The `kind` of a rule at the root of a schema (`CompareRule.kind`). */
export const SCHEMA_KIND = "schema"
