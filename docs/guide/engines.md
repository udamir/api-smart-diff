# Specifications and engines

## Supported specifications

| Specification | Versions | Engine |
| --- | --- | --- |
| [OpenAPI](https://spec.openapis.org/oas/latest.html) | 3.0, 3.1, 3.2 | `compareOpenApi` |
| [AsyncAPI](https://www.asyncapi.com/docs/reference) | 2.x (2.0 – 2.6), 3.0 | `compareAsyncApi` |
| [JSON Schema](https://json-schema.org/) | draft-04, draft-06, draft-07, 2020-12 | `compareJsonSchema` |
| GraphQL via [GraphApi](https://github.com/udamir/graphapi) | `graphapi: "1.0"`, converted from SDL with gqlapi 0.6 or later | `compareGraphApi` |
| gRPC / Protocol Buffers via [ProtoApi](https://github.com/udamir/protoapi) | `protoapi: "0.1"`, built from `.proto` sources with protoapi | `compareProtoApi` |
| Database schemas via DBAPI | `dbapi: "0.1.x"` | `compareDbApi` |
| Swagger 2.0 | not supported | `UnsupportedSpecError` — convert to OpenAPI 3 first |

## Detection

`apiCompare(before, after, options?)` reads the marker field of both documents with `detectSpec`:

| Marker | Engine |
| --- | --- |
| `openapi: 3.x` (a string or a YAML number such as `3.1`) | `compareOpenApi` |
| `asyncapi: 2.x` or `3.x` | `compareAsyncApi` |
| `graphapi: 1.x` (`0.x` throws `UnsupportedSpecError`) | `compareGraphApi` |
| `protoapi: 0.x` | `compareProtoApi` |
| `dbapi: 0.1.x` (another version throws `UnsupportedSpecError`) | `compareDbApi` |
| none of them | `compareJsonSchema` |

```ts
import { detectSpec } from "api-smart-diff"

detectSpec({ openapi: "3.1.0" }) // { engine: "openapi", version: "3.1.0" }
detectSpec({ type: "object" }) // { engine: "jsonschema" }
```

`options.engine` (`"openapi"`, `"asyncapi"`, `"graphapi"`, `"protoapi"`, `"dbapi"` or `"jsonschema"`) skips the detection, for example to compare a recognized document as a plain JSON value tree with the JSON Schema engine.

### Unsupported documents

A recognized but unsupported document throws `UnsupportedSpecError` instead of being compared as plain JSON: Swagger 2, OpenAPI 4 or later, AsyncAPI 1.x or 4+, GraphApi 0.1.2 (or any GraphApi version other than 1.x), an unknown ProtoApi version, a DBAPI version other than 0.1.x, two databases of different providers (a PostgreSQL document against a MongoDB one), two documents of different specifications, and AsyncAPI 2.x against 3.0. The error carries the versions it found and a `code`:

```ts
import { apiCompare, UnsupportedSpecError } from "api-smart-diff"

try {
  apiCompare({ swagger: "2.0" }, { swagger: "2.0" })
} catch (error) {
  if (error instanceof UnsupportedSpecError) {
    console.log(error.code) // "ERR_ASD_UNSUPPORTED_SPEC"
    console.log(error.message) // "Swagger 2.0 is not supported"
    console.log(error.before, error.after) // the versions of the two documents, when known
  }
}
```

An `apiCompare` built with [`createApiCompare`](./usage#load-only-the-engines-you-use) also throws `MissingEngineError` (`code: "ERR_ASD_MISSING_ENGINE"`, `name: "MissingEngineError"`) for a document whose engine it was not given; it extends `UnsupportedSpecError`, so the same check catches it. `instanceof` also matches errors thrown by another installed copy of the package from 2.3.0 on. Code that must also handle errors of older copies, which set no `code`, can check `error.name === "UnsupportedSpecError"`; plain JavaScript can check `error.code` directly.

Every other problem is reported through `errors` / `onError`, never thrown (see [Result](./result#errors)).

## OpenAPI 3.0, 3.1 and 3.2

```ts
compareOpenApi(before, after, options?: OpenApiCompareOptions)
```

One rule tree is generated for each version (`openapi3Rules({ version: "3.0" | "3.1" | "3.2" })`): schema dialect, operation methods (`query` in 3.2), `additionalOperations`, `querystring` parameters, `webhooks`, `components.pathItems` and `components.mediaTypes`, streaming media types (`itemSchema`, `itemEncoding`, `prefixEncoding`), tag hierarchy, the device-authorization flow, `$self`, and so on.

Documents of **different 3.x versions** can be compared with each other: the rules of the higher version are used, and representation-only differences produce no diff — `nullable: true` vs `type: [T, "null"]`, boolean vs numeric `exclusiveMinimum` / `exclusiveMaximum`, `example` vs `examples` (see the [migration example](/examples/#openapi-3-0-to-3-1-migration)).

For the comparison the engine normalizes both documents (on copies; the inputs are never changed, and `merged` shows these values where something changed): path-level parameters are moved into the operations (a path without operations on one side keeps them at path level, where they are compared as request parameters), default values such as parameter `style` / `explode` and `required: false` are made explicit, `example` is read as `examples`, `const` as a one-value `enum`, boolean exclusive bounds as numeric ones, and `allOf` is merged with [allof-merge](https://github.com/udamir/allof-merge). Keys are matched as the specification defines them: paths by template (`/pets/{id}` ≡ `/pets/{petId}`, repeated slashes collapsed, a base path moved between `servers` and the paths), parameters by `in` and `name` (header names case-insensitive), status codes case-insensitively and an explicit code with the range of its class (`200` ↔ `2XX`), media types by exact key, then ignoring parameters such as `charset`, then one wildcard pair, servers by name or URL, tags by name.

Extra options: `notMergeAllOf: true` compares `allOf` branches as written; `extensions` gives `x-*` keys their own rules. The version rules are chosen from the documents; to compare with the rules of a specific version, pass them: `compareOpenApi(before, after, { rules: openapi3Rules({ version: "3.2" }) })`.

## AsyncAPI 2.x and 3.0

```ts
compareAsyncApi(before, after, options?: AsyncApiCompareOptions)
```

Separate profiles for 2.x and 3.0 (`asyncApi2Rules`, `asyncApi3Rules`); a 2.x document cannot be compared with a 3.0 document. Messages are classified from the client's point of view: messages the application consumes (2.x `publish`, 3.0 `receive`) like requests, messages it produces (2.x `subscribe`, 3.0 `send`) like responses; a 3.0 reply takes the opposite direction of its operation, and the 2.x and 3.0 spellings of one API get the same verdicts (see [Direction and scopes](./scopes)).

Payload schemas are read in the dialect their `schemaFormat` names — AsyncAPI schema, JSON Schema drafts, OpenAPI 3.0 / 3.1 schema objects; other formats (Avro, RAML, Protobuf, …) are compared as opaque values. A trait is classified by what it changes in the effective (merged) message or operation, while its diffs stay at the trait: in 2.x a trait's value overrides the object's, in 3.0 the object's own value wins. A change in a trait component is classified by its effect on the objects that apply it, so a trait field the object overrides, or a field moved between an object and its trait, is an annotation. Channels, channel messages and components can be [renamed](./renames). Extra option: `notMergeAllOf`.

## JSON Schema

```ts
compareJsonSchema(before, after, options?: JsonSchemaCompareOptions)
```

The draft is read from `$schema` (absent or another URI: 2020-12); of two documents with different drafts the later draft is used for both, and an equivalent cross-draft rewrite (a draft-07 tuple `items` vs 2020-12 `prefixItems`) is an annotation. The 2020-12 keywords are supported (`prefixItems`, `$defs`, `dependentRequired`, `dependentSchemas`, `contentSchema`, `unevaluated*`, `minContains` / `maxContains`, `if` / `then` / `else`, `$dynamicRef`), as are boolean schemas.

Classification works on what a schema accepts: effective numeric bounds, `multipleOf` divisibility, `type` assignability (`integer` is a subset of `number`), enum values as sets, `oneOf` / `anyOf` branches matched by structure, and a conservative set-level check that recognizes equivalent rewrites (`maxItems: 0` ≡ `items: false`, a partition of a type into `anyOf` branches, De Morgan, double negation) as one annotation. A standalone schema is read with request semantics (the contract of values a client sends).

Extra options: `notMergeAllOf: true`; `version` (`"draft-04"`, `"draft-06"`, `"draft-07"`, `"2020-12"`) overrides the detected draft.

## GraphQL (GraphApi 1.0)

```ts
compareGraphApi(before, after, options?: CompareOptions)
```

GraphQL schemas are compared in their [GraphApi 1.0](https://udamir.github.io/graphapi/spec/v1.0) encoding (rule set `graphApiRules`): convert SDL with [gqlapi](https://github.com/udamir/graphapi) 0.6 or later — `buildFromSchema(buildSchema(sdl))`. GraphApi 0.1.2 documents, written by gqlapi 0.5 and earlier, are not supported: `detectSpec`, `apiCompare` and `compareGraphApi` throw `UnsupportedSpecError` ("GraphApi 0.1.2 is not supported: convert the GraphQL SDL with gqlapi 0.6 or later, which writes GraphApi 1.0"); `compareGraphApi` also treats a document without a `graphapi` field as 0.1.2. A document without a `graphapi` field is still a JSON Schema for `detectSpec` and `apiCompare`.

Arguments and input types are classified like requests (`args` scope), output fields and object, interface and union types like responses (`output` scope). Named types are nominal components: a change inside a type is reported at `components/...`, not inside every operation that reaches it. Types that no root operation type reaches are classified as if they were reachable. Executable documents (queries sent by clients) are not compared.

## gRPC / Protocol Buffers (ProtoApi 0.1)

```ts
compareProtoApi(before, after, options?: ProtoApiCompareOptions)
```

Protocol Buffers APIs are compared in their [ProtoApi](https://github.com/udamir/protoapi) encoding: build both sides from `.proto` sources with the separate package protoapi — `buildFromProto(files, { imports: "user" })`, the same protoapi version and options for both — and compare the documents. Four compatibility levels named after buf's breaking categories (`options.compatibility`: `FILE`, `PACKAGE`, `WIRE_JSON`, `WIRE`) decide which clients a change is judged for. rpc requests are classified like requests (`request` scope), responses like responses (`response`), messages and enums by the rpcs that use them (`components`). Fields and enum values are paired by number, files by the declarations they hold; validation rules (protovalidate, `google.api.field_behavior`) are compared as JSON Schema keywords; descriptions read in protobuf terms with `.proto` literals. Extra options: `compatibility`, `files`, `optionRules`. See [Protocol Buffers](./protoapi).

## Database schemas (DBAPI 0.1)

```ts
compareDbApi(before, after, options?: DbApiCompareOptions)
```

Database schemas are compared in their DBAPI 0.1 encoding: tables, columns, indexes, constraints, enums, domains, views and the other declarations of one database, with the provider named in `database.type`. Compact and expanded writings of a declaration compare as equal, and `merged` keeps each declaration as it is written (`merged: "normalized"` gives the expanded form). Types are compared with a model of the provider (PostgreSQL, ClickHouse, MongoDB, Redis; a generic model for the others), declarations are paired by `id`, key or physical name, and every change is rated for the applications that read the data, with any change that can lose data at least risky. Extra option: `merged`. See [Database schemas (DBAPI)](./dbapi).

## Calling an engine directly

The engines take the same `CompareOptions` as `apiCompare` plus their own extras, and an optional fourth argument, a `SourceContext`, used by custom resolvers that compare a sub-node of a larger document:

```ts
import { compareOpenApi } from "api-smart-diff"

const { diffs } = compareOpenApi(before, after, { notMergeAllOf: true })
```

`compare(before, after, options)` is the generic engine all of them delegate to: with `options.rules` you can run it with a rule tree of your own (see [Custom rules](./custom-rules)).
