import type { NodeContext } from "../types"
import { isPlainObject } from "../utils"

/** The maps of a declaration whose members are columns, fields or hash fields. */
export const COLUMN_MAPS = ["properties", "systemFields"] as const

/** Whether a key names a map of columns, fields or hash fields (`properties`, `systemFields`). */
export const isColumnMap = (key: unknown): boolean => (COLUMN_MAPS as readonly unknown[]).includes(key)

/** The effective physical name of a member (D-14, D-31): its `name`, else its key. */
export const physicalName = (value: unknown, key: string | number): string =>
  isPlainObject(value) && typeof value.name === "string" ? value.name : String(key)

/**
 * The (source, target) pairs of a foreign key declared on the property `owner` (D-29): a string `references` names the
 * target of the owner itself, a list (or one map) of `{source: target}` maps names every participating source;
 * `undefined` when an item is not such a map.
 */
export const foreignKeyPairs = (owner: string, fk: unknown): Array<[string, string]> | undefined => {
  const references = isPlainObject(fk) ? fk.references : fk
  if (typeof references === "string") {
    return [[owner, references]]
  }
  const pairs: Array<[string, string]> = []
  for (const item of Array.isArray(references) ? references : [references]) {
    if (!isPlainObject(item)) {
      return
    }
    for (const source of Object.keys(item)) {
      pairs.push([source, String(item[source])])
    }
  }
  return pairs
}

/** The value of the node of a context chain at path length `depth` (an ancestor of `node`, or `node` itself). */
export const valueAtDepth = (node: NodeContext, depth: number): unknown => {
  let current: NodeContext | undefined = node
  while (current && current.path.length > depth) {
    current = current.up
  }
  return current && current.path.length === depth ? current.value : undefined
}

/** The payload of an expression (`{language, expression}` after expansion), or the value as written. */
export const expressionPayload = (value: unknown): unknown =>
  isPlainObject(value) && "expression" in value && "language" in value ? value.expression : value

/** The written value at a path of a document. */
export const valueAtPath = (root: unknown, path: readonly (string | number)[]): unknown => {
  let node = root
  for (const key of path) {
    if (typeof node !== "object" || node === null) {
      return
    }
    node = (node as Record<string | number, unknown>)[key]
  }
  return node
}
