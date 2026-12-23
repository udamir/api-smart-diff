import { parseRef, resolvePointer } from "allof-merge"

import type { JsonPath } from "json-crawl"

import type { CompareSession, CompareSide } from "../types"
import { isRefNode, ownValue } from "../own"
import { getKeyValue } from "../utils"

type ParsedRef = ReturnType<typeof parseRef>

const cache = new Map<string, ParsedRef>()
const CACHE_LIMIT = 10000

/** `parseRef` with a bounded memo: the same `$ref` strings repeat thousands of times in large documents. */
export const parseRefCached = ($ref: string): ParsedRef => {
  let parsed = cache.get($ref)
  if (!parsed) {
    parsed = parseRef($ref)
    if (cache.size >= CACHE_LIMIT) {
      cache.clear()
    }
    cache.set($ref, parsed)
  }
  return parsed
}

// references followed by one resolution of a chain (`A` -> `B` -> ... -> the object); a longer chain, or a cycle, does
// not resolve
const MAX_REF_HOPS = 32

/**
 * The object a value stands for: the value itself, or the end of the chain of references it starts (ISSUE-431: a
 * parameter, request body or header declared as `$ref: A` with `A: { $ref: B }` was read from the reference object).
 * With a session, each reference is resolved through `session.resolveRef` (cached, with `externalSources`), and a local
 * reference met inside an external document is resolved against that document; without one (a description built from
 * the document alone), local references only. `undefined` when a reference in the chain cannot be resolved.
 */
export const followRefs = (
  value: unknown,
  session: CompareSession | undefined,
  side: CompareSide,
  root: unknown,
  file?: string,
): unknown => {
  let current = value
  let base = file
  for (let hop = 0; hop <= MAX_REF_HOPS; hop++) {
    if (!isRefNode(current)) {
      return current
    }
    const $ref = current.$ref
    if (!session) {
      const { filePath, pointer } = parseRefCached($ref)
      if (filePath || base) {
        return
      }
      if (isAnchorFragment(pointer)) {
        const path = buildAnchorIndex(root).get(decodeURIComponent(pointer))
        current = path ? getKeyValue(root, ...path) : undefined
        continue
      }
      current = resolvePointer(root, pointer)
      continue
    }
    const target = session.resolveRef(side, root, base && $ref.charAt(0) === "#" ? `${base}${$ref}` : $ref)
    if (!target) {
      return
    }
    current = target.value
    base = parseRefCached(target.ref).filePath || undefined
  }
  return
}

// keywords whose values are data, not schemas: an `$anchor` key inside them names nothing
const DATA_KEYWORDS = new Set(["const", "enum", "default", "example", "examples"])

/**
 * The plain-name fragments of a document (`$anchor`, `$dynamicAnchor`, a draft-06/07 `$id: "#name"`) and the path of the
 * schema each names; `null` for a name declared more than once (an ambiguous reference does not resolve). ISSUE-434:
 * `#name` was read as a JSON pointer to the document root.
 */
export const buildAnchorIndex = (document: unknown): Map<string, JsonPath | null> => {
  const index = new Map<string, JsonPath | null>()
  const add = (name: unknown, path: JsonPath) => {
    if (typeof name === "string" && name) {
      index.set(name, index.has(name) ? null : path)
    }
  }
  const stack: [unknown, JsonPath][] = [[document, []]]
  const seen = new Set<object>()
  while (stack.length) {
    const [value, path] = stack.pop() as [unknown, JsonPath]
    if (typeof value !== "object" || value === null || seen.has(value)) {
      continue
    }
    seen.add(value)
    if (Array.isArray(value)) {
      for (let i = 0; i < value.length; i++) {
        stack.push([value[i], [...path, i]])
      }
      continue
    }
    const record = value as Record<string, unknown>
    add(ownValue(record, "$anchor"), path)
    const dynamic = ownValue(record, "$dynamicAnchor")
    if (dynamic !== ownValue(record, "$anchor")) {
      add(dynamic, path)
    }
    const id = ownValue(record, "$id")
    if (typeof id === "string" && id.charAt(0) === "#" && id.length > 1) {
      add(id.slice(1), path)
    }
    for (const key of Object.keys(record)) {
      if (!DATA_KEYWORDS.has(key)) {
        stack.push([record[key], [...path, key]])
      }
    }
  }
  return index
}

/** A fragment that is a plain name (`#item`), not a JSON pointer (`#/a/b`) and not empty. */
export const isAnchorFragment = (pointer: string): boolean => pointer !== "" && pointer.charAt(0) !== "/"
