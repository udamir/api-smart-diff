# Result

```ts
type CompareResult = {
  diffs: Diff[]
  merged: any
  rootMergeMeta?: MergeMeta    // meta of the document itself, when the whole document was replaced
  errors?: CompareError[]      // present only when onError is not set and an error occurred
}
```

## Diffs

```ts
type Diff = {
  action: "add" | "remove" | "replace" | "rename"
  path: Array<string | number>  // path of the change in the before document, with the after key inside a renamed entry (the after path for added nodes)
  before?: any                  // the before value (removed and replaced nodes; the old key of a rename)
  after?: any                   // the after value (added and replaced nodes; the new key of a rename)
  type: DiffType                // "breaking" | "risky" | "non-breaking" | "deprecated" | "annotation" | "unclassified"
  scope: CompareScope           // the direction of the location: "request", "response", "components", ...
  origin?: { before: JsonPath; after: JsonPath } // declaration paths, only when they differ from `path`
  description?: string          // human-readable description (always set by the built-in engines)
  beforePath?: string           // where the before value is written (only with `sourcePaths: true`)
  afterPath?: string            // where the after value is written (only with `sourcePaths: true`)
}
```

- **`action`** — `add` and `remove` for keys or items that exist on one side only, `replace` for a changed value (including a changed type of node, an object replaced by a string for example), `rename` for a renamed path, component, security scheme, channel or message (one diff at the map; `before` and `after` are the old and the new key, see [Renames](./renames)).
- **`path`** — a path in the **before** document, except for added nodes, which only exist in the after document, and for changes inside a renamed entry (a renamed path, component, channel, message, or any other key the engine paired with a different key), which are reported at the **new** key, where `merged` holds the entry: a change inside a component renamed from `Pet` to `Animal` has `path` `components/schemas/Animal/...` and `origin.before` `components/schemas/Pet/...`. So every `path` can be found in `merged`. Keys are matched before they are compared, so a renamed path template or a reordered parameter list still produces diffs at the right place; the item of a reordered array is identified by its before index (and a change inside a reordered `oneOf` / `anyOf` branch by the branch's after index).
- **`type`** — the [classification](./classification).
- **`scope`** — the direction of the location (inside `not` too, where the classification reads the opposite direction); see [Direction and scopes](./scopes).
- **`origin`** — a change inside a `$ref` target is reported at the usage location (`path`) with `origin` pointing at the declaration it comes from, also when the target is an item of a merged `allOf`. A value that several `allOf` items contribute to (a `required` name listed in two of them) has no `origin`. A path-level parameter compared inside an operation has `origin` pointing at the path-level declaration (`paths/~1users~1{id}/parameters/1`), and a change inside a renamed entry has its location in the before document, under the old key, in `origin.before`. See [Components and $ref](./components).
- **`description`** — see [Descriptions](./descriptions).
- **`beforePath`** / **`afterPath`** — with [`sourcePaths`](./options#sourcepaths), see [Source paths](#source-paths).

`diffs` lists removals and renames of a node's children first, then the changes inside the children, then additions, in document order.

### Source paths

`beforePath` and `afterPath` are URI references: `#` and a JSON pointer for the compared document (`#/paths/~1pets/get/parameters/0/schema/type`), the `externalSources` key and a pointer for an external document (`schemas/pet.yaml#/Base/properties/id/type`). Pointer segments are escaped as in a URI fragment (`~1` for `/`, `%20` for a space).

- A value is located where it is written, not where it is compared: inside the `$ref` target, the `allOf` item that writes it, the path-level parameter, the renamed component (the old key on the before side, the new key on the after side), the `const` read as an `enum`, the `nullable: true` read as a `"null"` type.
- A value that is not written on a side — an added or removed value, or a default the engine fills in (parameter `style`, `required: false`) — has the location of its nearest written ancestor on that side: removing the property `legacy` from the second `allOf` item of `Pet` gives `beforePath` `#/components/schemas/Pet/allOf/1/properties/legacy` and `afterPath` `#/components/schemas/Pet/allOf/1/properties`.
- A value several places write (a `required` name listed in two `allOf` items) is located at the place whose value equals the diff value, else at the first in merge order.
- A change reported at a usage and at its declaration has the same paths in both diffs.
- A `rename` diff points at the old entry (`beforePath`) and the new entry (`afterPath`), not at the map in `path`.

## Merged document

`merged` is one document that holds both versions: the after document, plus the nodes that were removed, with change metadata next to every changed node.

- A node that changed, or holds a change, has the **values the engine compared**: the after-side value for mapped and added nodes, the before-side value for removed nodes, normalized as for the comparison (path-level parameters moved into the operations unless a side of the path has no operation, defaults such as parameter `style` / `explode` made explicit, `example` read as `examples`, `const` as a one-value `enum`, `allOf` merged), so the path of every diff points at a node of `merged`. An unchanged subtree (equal in both documents) is the after value as written, and an unchanged document comes back unchanged. Values are deep-copied, so `merged` never aliases an input. ProtoApi documents keep the original after values everywhere.
- Objects list their keys in the **after** order, removed keys last; a removed array item is appended after the last after item. Arrays follow the **after** order.
- An unchanged `$ref` stays a `$ref`. A `$ref` whose target changed is inlined at the usage, because the metadata needs the resolved subtree.

### Metadata

The metadata of a node's children is stored on the node, under `options.metaKey` (`"$diff"` by default), keyed by child key:

```ts
type DiffMeta = {
  action: "add" | "remove" | "replace" | "rename"
  type: DiffType
  replaced?: any // the before value of a replaced node
}
```

For array items the meta is keyed by the item's position in the merged array and wrapped in `{ array: … }`, so that it stays JSON-serializable. With `options.arrayMeta: true` it is stored on the array itself instead (`array[metaKey]`).

For example, a required response property `createdAt` removed (from the [direction example](/examples/#property-removed-from-a-request-and-from-a-response)) gives:

```json
{
  "type": "object",
  "required": ["id", "createdAt"],
  "properties": {
    "id": { "type": "string" },
    "createdAt": { "type": "string" },
    "$diff": {
      "createdAt": { "action": "remove", "type": "breaking" }
    }
  },
  "$diff": {
    "required": {
      "array": {
        "1": { "action": "remove", "type": "breaking" }
      }
    }
  }
}
```

A replaced value keeps its old value in `replaced`:

```json
{ "info": { "title": "Pet store", "version": "1.1.0", "$diff": { "version": { "action": "replace", "type": "annotation", "replaced": "1.0.0" } } } }
```

When the documents themselves differ in kind (a string compared with a number, for example), there is no parent to carry the meta; it is returned as `rootMergeMeta`.

### Symbol keys

A `Symbol` as `metaKey` keeps the metadata out of `JSON.stringify`, `Object.keys` and object spreads, so the merged document can be rendered or serialized as the plain after document:

```ts
const metaKey = Symbol("diff")
const { merged } = apiCompare(before, after, { metaKey })

const metaOf = (node: any, key: string | number) => node?.[metaKey]?.[key]
```

## Errors

```ts
type CompareError = {
  kind: "classify" | "annotate" | "ref" | "transform" | "mapping" | "compare"
  message: string
  path: JsonPath
  scope: CompareScope
  error?: unknown
}
```

Errors are problems inside the comparison: a `$ref` that cannot be resolved (`kind: "ref"`, the node is then compared as an opaque value), a classifier, description, transform or mapping function that threw. The comparison always completes, nothing is printed, and the errors are collected in `result.errors` — or passed to `options.onError` when it is set, in which case `result.errors` is absent. A diff whose classifier failed is `unclassified`.

Documents of an unsupported specification are the only case that throws, with `UnsupportedSpecError` (see [Specifications and engines](./engines#unsupported-documents)).
