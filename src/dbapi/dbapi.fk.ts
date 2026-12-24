import type { JsonPath } from "json-crawl"
import type { CompareContext, CompareSession } from "../types"
import { isPlainObject } from "../utils"
import { expandCached } from "./dbapi.expand"

type Side = "before" | "after"

// the (source, target) pairs of a foreign key declared on property `owner`: a string `references` names the target of
// the owner itself, a list (or one map) of `{source: target}` maps names every participating source
const pairsOf = (owner: string, fk: unknown): string | undefined => {
  const references = isPlainObject(fk) ? fk.references : fk
  const pairs: string[] = []
  if (typeof references === "string") {
    pairs.push(`${owner}\u0000${references}`)
  } else {
    const items = Array.isArray(references) ? references : [references]
    for (const item of items) {
      if (!isPlainObject(item)) {
        return
      }
      for (const source of Object.keys(item)) {
        pairs.push(`${source}\u0000${String(item[source])}`)
      }
    }
  }
  return pairs.length ? pairs.sort().join("\u0001") : undefined
}

// the expanded declaration at `path` of a document (through the session cache), or `undefined`
const expandedAt = (session: CompareSession, root: unknown, path: JsonPath): Record<string, unknown> | undefined => {
  let node: unknown = root
  for (const key of path) {
    node = isPlainObject(node) ? node[key as string] : undefined
  }
  if (node === undefined) {
    return
  }
  try {
    const expanded = expandCached(session, root, path, node)
    return isPlainObject(expanded) ? expanded : undefined
  } catch {
    return
  }
}

// the properties of a declaration holding a foreign key with these pairs, each with that key's pairs
const holders = (table: Record<string, unknown> | undefined, pairs: string): Set<string> => {
  const result = new Set<string>()
  const properties = table?.properties
  if (!isPlainObject(properties)) {
    return result
  }
  for (const property of Object.keys(properties)) {
    const fks = isPlainObject(properties[property])
      ? (properties[property] as Record<string, unknown>).foreignKeys
      : undefined
    if (!isPlainObject(fks)) {
      continue
    }
    for (const name of Object.keys(fks)) {
      if (pairsOf(property, fks[name]) === pairs) {
        result.add(property)
      }
    }
  }
  return result
}

const physicalName = (table: Record<string, unknown> | undefined, property: string): string => {
  const properties = table?.properties
  const value = isPlainObject(properties) ? properties[property] : undefined
  return isPlainObject(value) && typeof value.name === "string" ? value.name : property
}

/**
 * A foreign key moved between the properties of one declaration (D-29): an FK is declared on its first source property,
 * so reordering its sources moves it. For an added FK (`side` `"after"`) or a removed one (`"before"`) at
 * `<declaration>/properties/<p>/foreignKeys/<name>`: the property of the other document that declares an FK with the
 * same set of (source, target) pairs, which it did not declare in this document; `undefined` when it is no move.
 */
export const foreignKeyMove = (ctx: CompareContext, side: Side): string | undefined => {
  const node = ctx[side]
  const path = node.path
  if (path.length !== 6 || path[2] !== "properties" || path[4] !== "foreignKeys") {
    return
  }
  const owner = String(path[3])
  const pairs = pairsOf(owner, node.value)
  if (!pairs) {
    return
  }
  const other: Side = side === "after" ? "before" : "after"
  const { session } = ctx
  const otherTable = expandedAt(session, ctx[other].root, ctx[other].path.slice(0, 2))
  const ownTable = expandedAt(session, node.root, path.slice(0, 2))
  const own = holders(ownTable, pairs)
  for (const property of holders(otherTable, pairs)) {
    if (property !== owner && !own.has(property)) {
      return physicalName(otherTable, property)
    }
  }
  return
}
