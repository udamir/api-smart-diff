import { breaking, invertedScopes, nonBreaking } from "../core/constants"
import { followRefs } from "../core/ref"
import { transformClassifyRule } from "../core/rules"
import { acceptsEverything, isAnnotationKeyword } from "../jsonSchema/jsonSchema.semantics"
import type { ClassifyRule, CompareContext, CompareRules, CompareSide, NodeContext } from "../types"
import { getKeyValue, isArray, isObject, isString } from "../utils"

/**
 * Wire semantics of serialized parameters (POLICY-162, owner decision Q3; ISSUE-472).
 *
 * A query, header, path or cookie parameter with a `schema` reaches the server as text, serialized by its `style` and
 * `explode` (OpenAPI 3.x §Style Values). Its schema is read here as the set of texts it accepts:
 *
 * - a scalar of type `t` is one text of the text class of `t`; the classes nest as integer ⊂ number ⊂ string and
 *   boolean ⊂ string (every text is a string); `null` has no text of its own (RFC 6570 leaves an undefined value out),
 *   so only `null` covers it;
 * - an array of items of type `t` is, with a *repeated* serialization (`form`, `matrix`, `spaceDelimited` and
 *   `pipeDelimited` with `explode: true`: `?a=1&a=2`), zero or more occurrences of the parameter, each a text of `t`;
 *   with a *delimited* serialization (`simple`, `label`, `form` / `matrix` / `spaceDelimited` / `pipeDelimited` with
 *   `explode: false`: `a=1,2`), one text made of item texts joined by the delimiter.
 *
 * A value must keep its meaning: a scalar is a one-item array of the same item type when it is sent as one occurrence
 * (repeated), or when its text cannot contain the delimiter (delimited: an integer or a boolean; a number unless the
 * delimiter is the `.` of an exploded `label`; never a string, whose `a,b` would be read as two items); an array is
 * only covered by an array (a joined text read as one string, or several occurrences read as one value, change the
 * value). A schema with an
 * object type, without a type, with a type the model does not know, or with a constraint on the side that must accept
 * the other side's texts (anything but `type`, `items`, `nullable` and annotations; `format` counts as a constraint) is
 * not decided, nor is a `deepObject` parameter or one whose serialization changes: such changes keep the class of their
 * JSON Schema rule. Constraints on the other side only make its set smaller, so they never matter.
 */

type TextType = "string" | "number" | "integer" | "boolean" | "null"

const TEXT_TYPES = new Set<string>(["string", "number", "integer", "boolean", "null"])

interface WireShape {
  /** text classes of a single (scalar) value */
  scalars: Set<TextType>
  /** text classes of the array items, when the schema accepts arrays */
  items?: Set<TextType>
  /** the root has no constraint (only `type`, `items`, `nullable` and annotations) */
  rootOpen: boolean
  /** the item schema has no constraint (only `type` and annotations) */
  itemsOpen: boolean
}

/** Repeated occurrences, or one text whose items are joined by the delimiter. */
type Mode = { repeated: true } | { repeated: false; delimiter: string }

const isPlain = (value: unknown): value is Record<string, unknown> => isObject(value) && !isArray(value)

// only annotations (and the keywords listed in `allowed`) on the schema: it adds no constraint to its type
const isOpen = (schema: Record<string, unknown>, allowed: Set<string>): boolean => {
  for (const key of Object.keys(schema)) {
    if (allowed.has(key) || (key !== "format" && isAnnotationKeyword(key))) {
      continue
    }
    return false
  }
  return true
}

const ROOT_KEYS = new Set(["type", "items", "nullable"])
const ITEM_KEYS = new Set(["type"])

// the text classes named by a `type` value; undefined when it names another type or none
const textTypes = (type: unknown, nullable: unknown): Set<TextType> | undefined => {
  const list = isArray(type) ? type : [type]
  if (!list.length) {
    return
  }
  const result = new Set<TextType>()
  for (const t of list) {
    if (!isString(t) || !TEXT_TYPES.has(t)) {
      return
    }
    result.add(t as TextType)
  }
  if (nullable === true) {
    result.add("null")
  }
  return result
}

type Resolve = (value: unknown) => unknown

const shapeOf = (schema: unknown, resolve: Resolve): WireShape | undefined => {
  const root = resolve(schema)
  if (!isPlain(root)) {
    return
  }
  const type = root.type
  const list = isArray(type) ? type : [type]
  const hasArray = list.includes("array")
  const scalars = hasArray ? list.filter((t) => t !== "array") : list
  const scalarTypes = scalars.length ? textTypes(scalars, root.nullable) : new Set<TextType>()
  if (!scalarTypes || (!hasArray && !scalarTypes.size)) {
    return
  }
  const shape: WireShape = { scalars: scalarTypes, rootOpen: isOpen(root, ROOT_KEYS), itemsOpen: true }
  if (hasArray) {
    const items = resolve(root.items)
    if (items === undefined || acceptsEverything(items)) {
      // any item is any text
      shape.items = new Set(["string"])
    } else {
      if (!isPlain(items)) {
        return
      }
      // an item schema without a type accepts every text it does not constrain: as wide as a string
      const types = items.type === undefined ? new Set<TextType>(["string"]) : textTypes(items.type, items.nullable)
      if (!types) {
        return
      }
      shape.items = types
      shape.itemsOpen = isOpen(items, ITEM_KEYS)
    }
  }
  return shape
}

const covers = (t: TextType, set: Set<TextType> | undefined): boolean =>
  !!set && (set.has(t) || (t !== "null" && set.has("string")) || (t === "integer" && set.has("number")))

// the text of a scalar of this class may contain the delimiter, so it would be read as several items
const mayContain = (t: TextType, delimiter: string): boolean => t === "string" || (t === "number" && delimiter === ".")

const coversAll = (types: Set<TextType>, set: Set<TextType> | undefined): boolean => {
  for (const t of types) {
    if (!covers(t, set)) {
      return false
    }
  }
  return true
}

/** Every text the parameter accepted with schema `a` is accepted with schema `b`. */
const wireIncluded = (a: WireShape, b: WireShape, mode: Mode): boolean => {
  if (!b.rootOpen || (b.items && !b.itemsOpen)) {
    return false
  }
  // one value: a text of a scalar, or a one-item array (one occurrence, or a text without the delimiter)
  for (const t of a.scalars) {
    if (!covers(t, b.scalars) && !((mode.repeated || !mayContain(t, mode.delimiter)) && covers(t, b.items))) {
      return false
    }
  }
  // several values: an array with items of the same or a wider class
  return !a.items || coversAll(a.items, b.items)
}

const DEFAULT_STYLE: Record<string, string> = { query: "form", cookie: "form", path: "simple", header: "simple" }

// how the parameter puts several values on the wire; undefined when the model does not decide its serialization
const modeOf = (param: unknown): Mode | undefined => {
  const location = getKeyValue(param, "in")
  if (!isString(location) || !(location in DEFAULT_STYLE) || getKeyValue(param, "content") !== undefined) {
    return
  }
  const style = getKeyValue(param, "style") ?? DEFAULT_STYLE[location]
  const explode = getKeyValue(param, "explode") ?? style === "form"
  switch (style) {
    case "simple":
      return { repeated: false, delimiter: "," }
    case "label":
      return { repeated: false, delimiter: explode === true ? "." : "," }
    case "form":
    case "matrix":
      return explode === true ? { repeated: true } : { repeated: false, delimiter: "," }
    case "spaceDelimited":
      return explode === true ? { repeated: true } : { repeated: false, delimiter: " " }
    case "pipeDelimited":
      return explode === true ? { repeated: true } : { repeated: false, delimiter: "|" }
    default:
      // deepObject (objects only) or an unknown style
      return
  }
}

// the parameter node above a node of its schema, and the keys from the parameter down to the node
const parameterAbove = (
  node: NodeContext | undefined,
): { param: NodeContext; keys: (string | number)[] } | undefined => {
  const keys: (string | number)[] = []
  for (let current = node; current; current = current.up) {
    if (current.kind === "parameter") {
      return { param: current, keys: keys.reverse() }
    }
    keys.push(current.key)
    if (keys.length > 5) {
      return
    }
  }
}

// the keywords of a parameter schema whose changes the wire model decides: the type (and its list entries), the items
// and their type, nullable
const isWireKeyword = (keys: (string | number)[]): boolean => {
  if (keys[0] !== "schema" || keys.length < 2) {
    return false
  }
  const [, first, second, third] = keys
  if (first === "type" || first === "nullable") {
    return keys.length <= 3
  }
  if (first !== "items") {
    return false
  }
  return (
    keys.length === 2 ||
    ((second === "type" || second === "nullable") &&
      (keys.length === 3 || (keys.length === 4 && typeof third === "number")))
  )
}

const sideParameter = (ctx: CompareContext, side: CompareSide) => {
  const found = parameterAbove(ctx[side])
  return found && isWireKeyword(found.keys) ? found.param : undefined
}

const resolver =
  (ctx: CompareContext, side: CompareSide): Resolve =>
  (value) =>
    followRefs(value, ctx.session, side, ctx[side].root, ctx.session?.base[side])

const CACHE_KEY = "openapi:wire-relation"

// 1: before ⊆ after, 2: after ⊆ before, 3: both, 0: neither or undecided
const compareParameters = (ctx: CompareContext, before: unknown, after: unknown): number => {
  const mode = modeOf(before)
  const other = modeOf(after)
  if (
    !mode ||
    !other ||
    mode.repeated !== other.repeated ||
    (!mode.repeated && !other.repeated && mode.delimiter !== other.delimiter) ||
    getKeyValue(before, "in") !== getKeyValue(after, "in")
  ) {
    return 0
  }
  const a = shapeOf(getKeyValue(before, "schema"), resolver(ctx, "before"))
  const b = shapeOf(getKeyValue(after, "schema"), resolver(ctx, "after"))
  if (!a || !b) {
    return 0
  }
  return (wireIncluded(a, b, mode) ? 1 : 0) | (wireIncluded(b, a, mode) ? 2 : 0)
}

const wireRelation = (ctx: CompareContext): number => {
  const bParam = sideParameter(ctx, "before")
  const aParam = sideParameter(ctx, "after")
  const before = bParam?.value
  const after = aParam?.value
  if (!isPlain(before) || !isPlain(after)) {
    return 0
  }
  let results = ctx.session.caches.get(CACHE_KEY) as WeakMap<object, WeakMap<object, number>> | undefined
  if (!results) {
    results = new WeakMap()
    ctx.session.caches.set(CACHE_KEY, results)
  }
  let byAfter = results.get(before)
  if (!byAfter) {
    byAfter = new WeakMap()
    results.set(before, byAfter)
  }
  let relation = byAfter.get(after)
  if (relation === undefined) {
    relation = compareParameters(ctx, before, after)
    byAfter.set(after, relation)
  }
  return relation
}

const wireRules = new WeakMap<object, ClassifyRule>()

/**
 * A classifier of a parameter schema keyword (type, items, nullable) read on the wire: a breaking change is
 * non-breaking when every text the parameter accepted is still accepted (a request), or when every text it may carry
 * was accepted before (a parameter the API sends, read as response data).
 */
export const wireAware = (rule: ClassifyRule): ClassifyRule => {
  let result = wireRules.get(rule)
  if (!result) {
    result = transformClassifyRule(rule, (type, ctx) => {
      if (type !== breaking) {
        return type
      }
      const relation = wireRelation(ctx)
      return relation & (invertedScopes.has(ctx.scope) ? 2 : 1) ? nonBreaking : type
    })
    wireRules.set(rule, result)
  }
  return result
}

/** A keyword rule whose classifier is read on the wire. */
export const wireRule = (rules: CompareRules): CompareRules => (rules.$ ? { ...rules, $: wireAware(rules.$) } : rules)

/** The rules of a parameter schema `type`: the keyword (with the given classifier) and its list entries. */
export const wireTypeRules = (rules: CompareRules, classify: ClassifyRule): CompareRules => {
  const entry = rules["/*"] as CompareRules | undefined
  return { ...rules, $: wireAware(classify), ...(entry ? { "/*": wireRule(entry) } : {}) }
}

type RuleFunction = (node: { value: unknown }) => CompareRules

const wireItems = new WeakMap<object, CompareRules>()

/**
 * The rules of a parameter schema `items` (a rule function of the item value): the keyword itself, the item `type`
 * and `nullable`, memoized per returned rule object.
 */
export const wireItemsRules = (rules: unknown): unknown => {
  if (typeof rules !== "function") {
    return isPlain(rules) ? wrapItems(rules as CompareRules) : rules
  }
  const fn = rules as RuleFunction
  return (node: { value: unknown }) => {
    const result = fn(node)
    return isPlain(result) ? wrapItems(result) : result
  }
}

const wrapItems = (rules: CompareRules): CompareRules => {
  let result = wireItems.get(rules)
  if (!result) {
    const type = rules["/type"] as CompareRules | undefined
    const nullable = rules["/nullable"] as CompareRules | undefined
    result = {
      ...wireRule(rules),
      ...(type ? { "/type": wireTypeRules(type, type.$ as ClassifyRule) } : {}),
      ...(nullable ? { "/nullable": wireRule(nullable) } : {}),
    }
    wireItems.set(rules, result)
  }
  return result
}
