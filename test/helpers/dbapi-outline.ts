// A copy of `outline()` and `pointerPath()` from the api-diff-viewer (`src/dbapi.ts`, aspec-next/api-diff-viewer
// 5c3b43d), the consumer of the DBAPI `merged` document. The viewer projects the merged tree into a list of items
// (declarations and named members) with a change count per item and the document-local references each item makes.
// `test/dbapi/viewer-contract.test.ts` checks the contract against this copy; keep it in step with the viewer.

export interface DbApiItem {
  pointer: string
  label: string
  kind: string
  changes: number
  references: string[]
}

const map = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v)

const named = new Set(
  "properties indexes constraints keys paths parameters operations values policies triggers lifecycle partitions actions".split(
    " ",
  ),
)

// JSON Pointer escaping of one segment (`~` → `~0`, `/` → `~1`) and back
const encodeSegment = (segment: string): string => segment.replace(/~/g, "~0").replace(/\//g, "~1")
const decodeSegment = (segment: string): string => segment.replace(/~1/g, "/").replace(/~0/g, "~")

export function pointerPath(pointer: string): string[] {
  if (!pointer.startsWith("#/")) throw new Error("Expected a document-local URI fragment")
  const path = decodeURIComponent(pointer.slice(2))
  if (/~(?![01])/.test(path)) throw new Error("Invalid JSON Pointer escape")
  return path.split("/").map(decodeSegment)
}

// Project the merged tree lazily. Include removed declarations and count each metadata entry once per ancestor.
export function outline(root: unknown): DbApiItem[] {
  if (!map(root) || !root.dbapi) return []
  const items: DbApiItem[] = []
  function walk(value: unknown, path: string[], parent: DbApiItem | undefined, ownChange: boolean): number {
    if (typeof value === "string" && /^[^#\s]*#\//.test(value) && parent && !parent.references.includes(value))
      parent.references.push(value)
    if (!value || typeof value !== "object") return 0
    const kind = path[path.length - 2],
      key = path[path.length - 1]
    let item: DbApiItem | undefined
    if (
      map(value) &&
      ((path.length === 2 && !["database", "info", "coverage", "extensions", "components"].includes(path[0])) ||
        (path.length === 3 && ["extensions", "components"].includes(path[0])) ||
        (named.has(kind) && !path.includes("schema") && !path.includes("literal") && path[0] !== "components"))
    ) {
      item = {
        pointer: "#/" + path.map((s) => encodeURIComponent(encodeSegment(s))).join("/"),
        kind,
        label: typeof value.name === "string" ? value.name : key,
        changes: 0,
        references: [],
      }
      items.push(item)
    }
    const meta = map(value) && map(value.$diff) ? value.$diff : {}
    let count = Object.keys(meta).length
    for (const [k, v] of Object.entries(value))
      if (k !== "$diff") count += walk(v, [...path, k], item ?? parent, Object.prototype.hasOwnProperty.call(meta, k))
    if (item) item.changes = count + Number(ownChange)
    return count
  }
  walk(root, [], undefined, false)
  return items
}
