import { parseRef, resolvePointer } from "allof-merge"

import type { CompareSession, CompareSide } from "../types"
import { isRefNode } from "../own"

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
