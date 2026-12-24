import type { DiffMeta, DiffType, MergeMeta } from "../types"
import { DIFF_META_KEY, mostSevere } from "../core"
import { deepCopy, isPlainObject } from "../utils"
import { pairedIndex } from "./dbapi.mapping"

type MetaKey = string | symbol
type Container = Record<string | symbol, unknown>

// where a meta entry of a merged node is written: the meta record of an object, or the array meta of a list
interface MetaHolder {
  get(key: string | number): MergeMeta | undefined
  set(key: string | number, meta: MergeMeta): void
}

const NO_HOLDER: MetaHolder = { get: () => undefined, set: () => {} }

const metaRecord = (node: Container, metaKey: MetaKey): Record<string | number, MergeMeta> | undefined =>
  node[metaKey] as Record<string | number, MergeMeta> | undefined

const objectHolder = (node: Container, metaKey: MetaKey): MetaHolder => ({
  get: (key) => metaRecord(node, metaKey)?.[key],
  set: (key, meta) => {
    const record = metaRecord(node, metaKey) ?? {}
    record[key] = meta
    node[metaKey] = record
  },
})

// a list's items: their meta is `{array: {...}}` in the meta of the list's parent, or (`arrayMeta`) on the list itself
const arrayHolder = (parent: MetaHolder, key: string | number, list: unknown[], arrayMeta: boolean, metaKey: MetaKey) =>
  arrayMeta
    ? objectHolder(list as unknown as Container, metaKey)
    : {
        get: (index: string | number) => {
          const meta = parent.get(key)
          return meta && "array" in meta ? meta.array[index as number] : undefined
        },
        set: (index: string | number, meta: MergeMeta) => {
          const current = parent.get(key)
          if (current && "array" in current) {
            current.array[index as number] = meta
          } else {
            parent.set(key, { array: { [index]: meta } })
          }
        },
      }

const metaTypes = (meta: MergeMeta | undefined, types: DiffType[]) => {
  if (!meta) {
    return
  }
  if ("array" in meta) {
    for (const item of Object.values(meta.array)) {
      metaTypes(item, types)
    }
  } else {
    types.push(meta.type)
  }
}

/** The classes of every meta entry in a merged subtree. */
const collectTypes = (node: unknown, metaKey: MetaKey, types: DiffType[] = []): DiffType[] => {
  if (typeof node !== "object" || node === null) {
    return types
  }
  const record = metaRecord(node as Container, metaKey)
  if (record) {
    for (const key of Object.keys(record)) {
      metaTypes(record[key], types)
    }
  }
  if (Array.isArray(node)) {
    for (const item of node) {
      collectTypes(item, metaKey, types)
    }
    return types
  }
  for (const key of Object.keys(node)) {
    if (key !== metaKey) {
      collectTypes((node as Container)[key], metaKey, types)
    }
  }
  return types
}

// one entry for a changed value written in another form: an existing entry (a rename, a replace) keeps its action and
// gets the most severe class; otherwise a `replace` with the before value as written
const raise = (holder: MetaHolder, key: string | number, types: DiffType[], replaced: unknown) => {
  const current = holder.get(key)
  if (current && !("array" in current)) {
    holder.set(key, { ...current, type: mostSevere([current.type, ...types]) })
  } else {
    const meta: DiffMeta = { action: "replace", type: mostSevere(types), replaced: deepCopy(replaced) }
    holder.set(key, meta)
  }
}

// a merged container whose every member was removed (the meta of its members: on the container, or for a list on its
// parent's entry `list`)
const isRemovedContainer = (value: unknown, metaKey: MetaKey, list: MergeMeta | undefined): boolean => {
  if (typeof value !== "object" || value === null) {
    return false
  }
  const removed = (meta: MergeMeta | undefined) => !!meta && !("array" in meta) && meta.action === "remove"
  if (Array.isArray(value)) {
    const items = list && "array" in list ? list.array : (metaRecord(value as unknown as Container, metaKey) ?? {})
    return value.length > 0 && value.every((_, i) => removed(items[i]))
  }
  // every member removed, or (`constraints`) a group of members all removed
  const record = metaRecord(value as Container, metaKey) ?? {}
  const keys = Object.keys(value).filter((key) => key !== metaKey)
  return (
    keys.length > 0 &&
    keys.every((key) => removed(record[key]) || isRemovedContainer((value as Container)[key], metaKey, record[key]))
  )
}

/**
 * Keys `normalize` moves into another key (`refresh` and `storage` of a materialized view into `materialization`):
 * the meta of a moved key goes back to the written key it came from (`*`: any other nested key).
 */
const MOVED_KEYS: Record<string, Record<string, string>> = {
  materialization: { storage: "storage", "*": "refresh" },
}

/**
 * Merged keeps the written form (D-12). Walks `merged` and the after input by key: where the after input holds a
 * compact value (a scalar or a list) and `merged` an expanded object, the written after value is put back and the
 * nested meta becomes one entry on the parent (the most severe class, `replaced` = the before value as written);
 * keys that expansion added (`database.language`, the `propertyOrder` of a one-column table) are dropped, and the
 * meta of keys it moved goes to the written key they came from (else to the nearest written ancestor).
 */
export const recompactMerged = (
  merged: unknown,
  before: unknown,
  after: unknown,
  options: { metaKey?: string | symbol; arrayMeta?: boolean } = {},
): unknown => recompact(merged, before, after, options, NO_HOLDER)

/**
 * `recompactMerged` for the merged value of an owner compared by a resolver (D-19): the meta that belongs to the owner
 * itself (a key the expansion added at the owner's level, lifted to its nearest written ancestor) is returned as
 * `meta`, the entry for the owner's parent (raised from `rootMeta`, the meta the comparison gave the owner).
 */
export const recompactOwner = (
  merged: unknown,
  before: unknown,
  after: unknown,
  options: { metaKey?: string | symbol; arrayMeta?: boolean },
  rootMeta?: MergeMeta,
): { merged: unknown; meta?: MergeMeta } => {
  let meta = rootMeta
  const holder: MetaHolder = {
    get: () => meta,
    set: (_, value) => {
      meta = value
    },
  }
  return { merged: recompact(merged, before, after, options, holder), meta }
}

const recompact = (
  merged: unknown,
  before: unknown,
  after: unknown,
  options: { metaKey?: string | symbol; arrayMeta?: boolean },
  root: MetaHolder,
): unknown => {
  const metaKey = options.metaKey ?? DIFF_META_KEY
  const arrayMeta = !!options.arrayMeta

  const visit = (node: unknown, written: unknown, was: unknown, holder: MetaHolder, key: string | number): unknown => {
    if (isPlainObject(node) && (typeof written !== "object" || written === null || Array.isArray(written))) {
      if (written === undefined) {
        return node
      }
      const types = collectTypes(node, metaKey)
      if (types.length) {
        raise(holder, key, types, was)
      }
      return deepCopy(written)
    }
    if (Array.isArray(node) && Array.isArray(written)) {
      const items = arrayHolder(holder, key, node, arrayMeta, metaKey)
      const length = Math.min(node.length, written.length)
      for (let i = 0; i < length; i++) {
        // the before item paired with this after item (a reordered list pairs items by value, not by index)
        const index = Array.isArray(was) ? pairedIndex(written, was, i) : undefined
        node[i] = visit(node[i], written[i], index === undefined ? undefined : (was as unknown[])[index], items, i)
      }
      return node
    }
    if (isPlainObject(node) && isPlainObject(written)) {
      visitObject(node as Container, written, isPlainObject(was) ? was : undefined, holder, key)
    }
    return node
  }

  const visitObject = (
    node: Container,
    written: Record<string, unknown>,
    was: Record<string, unknown> | undefined,
    holder: MetaHolder,
    key: string | number,
  ) => {
    const own = objectHolder(node, metaKey)
    for (const child of Object.keys(node)) {
      if (child === metaKey) {
        continue
      }
      const meta = own.get(child)
      if (child in written) {
        // a renamed member is compared with the before member under its old key
        const from = meta && !("array" in meta) && meta.action === "rename" ? meta.replaced : child
        node[child] = visit(node[child], written[child], was?.[from], own, child)
        continue
      }
      if (meta && !("array" in meta) && meta.action === "remove") {
        continue
      }
      const value = node[child]
      // a map or list of members written in the before document only, compared member by member against an empty one:
      // kept in its written before form with one removal entry per member, as in `diffs`
      if (was && child in was && isRemovedContainer(value, metaKey, arrayMeta ? undefined : meta)) {
        node[child] = visit(value, was[child], was[child], own, child)
        continue
      }
      // a key the expansion added or moved: dropped, its meta goes to the written key it came from
      const moves = MOVED_KEYS[child]
      if (moves && isPlainObject(value)) {
        const moved = objectHolder(value, metaKey)
        for (const sub of Object.keys(value)) {
          const types = collectTypes(value[sub], metaKey)
          metaTypes(moved.get(sub), types)
          if (!types.length) {
            continue
          }
          const target = moves[sub] ?? moves["*"]
          if (target in written) {
            raise(own, target, types, was?.[target])
          } else {
            raise(holder, key, types, was)
          }
        }
      } else {
        const types = collectTypes(value, metaKey)
        metaTypes(meta, types)
        if (types.length) {
          raise(holder, key, types, was)
        }
      }
      delete node[child]
      const record = metaRecord(node, metaKey)
      if (record) {
        delete record[child]
        if (!Object.keys(record).length) {
          delete node[metaKey]
        }
      }
    }
  }

  return visit(merged, after, before, root, "")
}
