/**
 * Curated before / after pairs. The examples page renders each one with a live, editable comparison, the online demo
 * offers the presets, and `test/docs/examples.test.ts` runs every example through the engine and checks the listed
 * diffs, so the documentation cannot drift from the library. The Protocol Buffers examples are `.proto` sources, built
 * with protoapi in the browser, and document their diffs at each compatibility level.
 */
import { allBreaking, breaking, enumMappingResolver, nonBreaking } from "../../../src"
import type { ActionType, CompareOptions, DiffType, ProtoApiCompatibility } from "../../../src"

export type ExampleSpec = "openapi" | "asyncapi" | "jsonschema" | "graphapi" | "protoapi" | "dbapi"

export interface ExpectedDiff {
  type: DiffType
  action: ActionType
  /** JSON pointer of `diff.path` */
  path: string
  scope: string
}

export interface DiffExample {
  id: string
  title: string
  spec: ExampleSpec
  /** section of the examples page */
  group: string
  /** what the example shows (Markdown is not rendered, keep it plain text with `code`) */
  summary: string
  before: string
  after: string
  /** compare options that cannot be written in the editors (custom rules, external sources, ...) */
  options?: CompareOptions
  /** the TypeScript that produces `options`, shown next to the example */
  optionsCode?: string
  /** every diff the comparison returns, in any order (for `.proto` examples: at the default level `FILE`) */
  expected: ExpectedDiff[]
  /** `.proto` examples: every diff at each compatibility level (`options.compatibility`), selectable on the page */
  levels?: Record<ProtoApiCompatibility, ExpectedDiff[]>
}

export const SPEC_LABELS: Record<ExampleSpec, string> = {
  openapi: "OpenAPI",
  asyncapi: "AsyncAPI",
  jsonschema: "JSON Schema",
  graphapi: "GraphApi",
  protoapi: "ProtoApi",
  dbapi: "DBAPI",
}

/** A Protocol Buffers example: `.proto` sources, documented at every level; `expected` is the `FILE` result */
const protoExample = (
  example: Pick<DiffExample, "id" | "title" | "summary" | "before" | "after"> & {
    levels: Record<ProtoApiCompatibility, ExpectedDiff[]>
  },
): DiffExample => ({ ...example, spec: "protoapi", group: "Protocol Buffers", expected: example.levels.FILE })

const petsApi = (operation: string, components = ""): string => `openapi: 3.1.0
info:
  title: Pet store
  version: 1.0.0
paths:
  /pets:
${operation}${components}`

export const EXAMPLES: DiffExample[] = [
  // ---------------------------------------------------------------------------------------------------------------
  // OpenAPI
  {
    id: "openapi-required-parameter",
    title: "Required query parameter added",
    spec: "openapi",
    group: "Breaking and non-breaking changes",
    summary:
      "A client that does not send the new required `owner` parameter now gets an error, so the change is breaking. The optional `limit` parameter added next to it is non-breaking: existing requests stay valid.",
    before: petsApi(`    get:
      operationId: listPets
      responses:
        "200":
          description: A list of pets
`),
    after: petsApi(`    get:
      operationId: listPets
      parameters:
        - name: owner
          in: query
          required: true
          schema:
            type: string
        - name: limit
          in: query
          schema:
            type: integer
      responses:
        "200":
          description: A list of pets
`),
    expected: [
      { type: "breaking", action: "add", path: "/paths/~1pets/get/parameters/0", scope: "request" },
      { type: "non-breaking", action: "add", path: "/paths/~1pets/get/parameters/1", scope: "request" },
    ],
  },
  {
    id: "openapi-operation-removed",
    title: "Operation removed, operation added",
    spec: "openapi",
    group: "Breaking and non-breaking changes",
    summary:
      "Removing `DELETE /pets/{id}` breaks every client that calls it; adding `PUT` breaks nobody. Path templates are matched by position, so `/pets/{id}` and `/pets/{petId}` are the same path: the renamed template parameter is one non-breaking `rename` diff, and the operation diffs use the before path.",
    before: `openapi: 3.1.0
info:
  title: Pet store
  version: 1.0.0
paths:
  /pets/{id}:
    get:
      responses:
        "200":
          description: A pet
    delete:
      responses:
        "204":
          description: Deleted
`,
    after: `openapi: 3.1.0
info:
  title: Pet store
  version: 1.0.0
paths:
  /pets/{petId}:
    get:
      responses:
        "200":
          description: A pet
    put:
      responses:
        "200":
          description: Updated
`,
    expected: [
      { type: "non-breaking", action: "rename", path: "/paths", scope: "root" },
      { type: "breaking", action: "remove", path: "/paths/~1pets~1{petId}/delete", scope: "root" },
      { type: "non-breaking", action: "add", path: "/paths/~1pets~1{petId}/put", scope: "root" },
    ],
  },
  {
    id: "openapi-type-change",
    title: "Property type changed",
    spec: "openapi",
    group: "Breaking and non-breaking changes",
    summary:
      "Changing the type of a response property from `integer` to `string` breaks clients that parse a number. Changing a description is only an annotation.",
    before: petsApi(`    get:
      responses:
        "200":
          description: A list of pets
          content:
            application/json:
              schema:
                type: object
                properties:
                  total:
                    type: integer
                    description: Number of pets
`),
    after: petsApi(`    get:
      responses:
        "200":
          description: A list of pets
          content:
            application/json:
              schema:
                type: object
                properties:
                  total:
                    type: string
                    description: Number of pets in the store
`),
    expected: [
      {
        type: "breaking",
        action: "replace",
        path: "/paths/~1pets/get/responses/200/content/application~1json/schema/properties/total/type",
        scope: "response",
      },
      {
        type: "annotation",
        action: "replace",
        path: "/paths/~1pets/get/responses/200/content/application~1json/schema/properties/total/description",
        scope: "response",
      },
    ],
  },
  {
    id: "openapi-direction",
    title: "The same change in a request and in a response",
    spec: "openapi",
    group: "Request and response direction",
    summary:
      "A required property `name` is added to the request body and to the response. In the request the property and its required status are breaking (existing clients do not send it); in the response both are non-breaking (clients receive one more field). Each diff carries the `scope` it was classified in.",
    before: petsApi(`    post:
      requestBody:
        content:
          application/json:
            schema:
              type: object
              properties:
                tag:
                  type: string
      responses:
        "201":
          description: Created
          content:
            application/json:
              schema:
                type: object
                properties:
                  id:
                    type: string
`),
    after: petsApi(`    post:
      requestBody:
        content:
          application/json:
            schema:
              type: object
              required: [name]
              properties:
                tag:
                  type: string
                name:
                  type: string
      responses:
        "201":
          description: Created
          content:
            application/json:
              schema:
                type: object
                required: [name]
                properties:
                  id:
                    type: string
                  name:
                    type: string
`),
    expected: [
      {
        type: "breaking",
        action: "add",
        path: "/paths/~1pets/post/requestBody/content/application~1json/schema/properties/name",
        scope: "request",
      },
      {
        type: "breaking",
        action: "add",
        path: "/paths/~1pets/post/requestBody/content/application~1json/schema/required/0",
        scope: "request",
      },
      {
        type: "non-breaking",
        action: "add",
        path: "/paths/~1pets/post/responses/201/content/application~1json/schema/properties/name",
        scope: "response",
      },
      {
        type: "non-breaking",
        action: "add",
        path: "/paths/~1pets/post/responses/201/content/application~1json/schema/required/0",
        scope: "response",
      },
    ],
  },
  {
    id: "openapi-property-removed",
    title: "Property removed from a request and from a response",
    spec: "openapi",
    group: "Request and response direction",
    summary:
      "Removing a required property from a response breaks clients that read it (the property and its required status are two breaking diffs). Removing an optional property from a request is risky: clients that still send it may be rejected, others keep working. An optional response property removed would be non-breaking, since clients must already cope with its absence.",
    before: petsApi(`    post:
      requestBody:
        content:
          application/json:
            schema:
              type: object
              properties:
                name:
                  type: string
                nickname:
                  type: string
      responses:
        "201":
          description: Created
          content:
            application/json:
              schema:
                type: object
                required: [id, createdAt]
                properties:
                  id:
                    type: string
                  createdAt:
                    type: string
`),
    after: petsApi(`    post:
      requestBody:
        content:
          application/json:
            schema:
              type: object
              properties:
                name:
                  type: string
      responses:
        "201":
          description: Created
          content:
            application/json:
              schema:
                type: object
                required: [id]
                properties:
                  id:
                    type: string
`),
    expected: [
      {
        type: "risky",
        action: "remove",
        path: "/paths/~1pets/post/requestBody/content/application~1json/schema/properties/nickname",
        scope: "request",
      },
      {
        type: "breaking",
        action: "remove",
        path: "/paths/~1pets/post/responses/201/content/application~1json/schema/required/1",
        scope: "response",
      },
      {
        type: "breaking",
        action: "remove",
        path: "/paths/~1pets/post/responses/201/content/application~1json/schema/properties/createdAt",
        scope: "response",
      },
    ],
  },
  {
    id: "openapi-risky-enum",
    title: "Enum value added (risky in a response)",
    spec: "openapi",
    group: "Risky changes",
    summary:
      "A new enum value in a request is non-breaking: the server accepts more. The same value in a response is risky: it is valid, but a client with an exhaustive `switch` over the values receives one it does not know.",
    before: petsApi(`    get:
      parameters:
        - name: status
          in: query
          schema:
            type: string
            enum: [available, sold]
      responses:
        "200":
          description: A pet
          content:
            application/json:
              schema:
                type: object
                properties:
                  status:
                    type: string
                    enum: [available, sold]
`),
    after: petsApi(`    get:
      parameters:
        - name: status
          in: query
          schema:
            type: string
            enum: [available, pending, sold]
      responses:
        "200":
          description: A pet
          content:
            application/json:
              schema:
                type: object
                properties:
                  status:
                    type: string
                    enum: [available, pending, sold]
`),
    expected: [
      { type: "non-breaking", action: "add", path: "/paths/~1pets/get/parameters/0/schema/enum/1", scope: "request" },
      {
        type: "risky",
        action: "add",
        path: "/paths/~1pets/get/responses/200/content/application~1json/schema/properties/status/enum/1",
        scope: "response",
      },
    ],
  },
  {
    id: "openapi-risky-bounds",
    title: "Validation bounds tightened and loosened",
    spec: "openapi",
    group: "Risky changes",
    summary:
      "A tighter `maximum` on a request parameter is breaking: values that were accepted are now rejected. A looser `maximum` on a response property is risky: the response is still valid JSON of the same type, but a client that relied on the old bound (a fixed-size field, a progress bar) can receive a larger value.",
    before: petsApi(`    get:
      parameters:
        - name: limit
          in: query
          schema:
            type: integer
            maximum: 100
      responses:
        "200":
          description: A pet
          content:
            application/json:
              schema:
                type: object
                properties:
                  count:
                    type: integer
                    maximum: 100
`),
    after: petsApi(`    get:
      parameters:
        - name: limit
          in: query
          schema:
            type: integer
            maximum: 50
      responses:
        "200":
          description: A pet
          content:
            application/json:
              schema:
                type: object
                properties:
                  count:
                    type: integer
                    maximum: 1000
`),
    expected: [
      { type: "breaking", action: "replace", path: "/paths/~1pets/get/parameters/0/schema/maximum", scope: "request" },
      {
        type: "risky",
        action: "replace",
        path: "/paths/~1pets/get/responses/200/content/application~1json/schema/properties/count/maximum",
        scope: "response",
      },
    ],
  },
  {
    id: "openapi-deprecated",
    title: "Operation and parameter deprecated",
    spec: "openapi",
    group: "Deprecations and annotations",
    summary:
      "Setting `deprecated: true` is its own class, `deprecated`: nothing breaks yet, but clients should move away. The changed `summary` and the new `x-rate-limit` extension are annotations (documentation and metadata only).",
    before: petsApi(`    get:
      summary: List pets
      parameters:
        - name: sort
          in: query
          schema:
            type: string
      responses:
        "200":
          description: A list of pets
`),
    after: petsApi(`    get:
      summary: List all pets
      deprecated: true
      x-rate-limit: 10
      parameters:
        - name: sort
          in: query
          deprecated: true
          schema:
            type: string
      responses:
        "200":
          description: A list of pets
`),
    expected: [
      { type: "annotation", action: "replace", path: "/paths/~1pets/get/summary", scope: "root" },
      { type: "deprecated", action: "add", path: "/paths/~1pets/get/parameters/0/deprecated", scope: "request" },
      { type: "annotation", action: "add", path: "/paths/~1pets/get/x-rate-limit", scope: "root" },
      { type: "deprecated", action: "add", path: "/paths/~1pets/get/deprecated", scope: "root" },
    ],
  },
  {
    id: "openapi-component-usage",
    title: "Component classified by its usages",
    spec: "openapi",
    group: "Components and $ref",
    summary:
      "`Pet` is used only in a response, so changing the type of its `tag` property is classified with response semantics: breaking. The change is reported at the declaration in `components` and again at the usage location in the response, where `origin` points at the declaration. `Draft` is not referenced anywhere, so its change is `unclassified`.",
    before: petsApi(
      `    get:
      responses:
        "200":
          description: A pet
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/Pet"
`,
      `components:
  schemas:
    Pet:
      type: object
      properties:
        id:
          type: string
        tag:
          type: string
    Draft:
      type: object
      properties:
        note:
          type: string
`,
    ),
    after: petsApi(
      `    get:
      responses:
        "200":
          description: A pet
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/Pet"
`,
      `components:
  schemas:
    Pet:
      type: object
      properties:
        id:
          type: string
        tag:
          type: integer
    Draft:
      type: object
      properties:
        note:
          type: integer
`,
    ),
    expected: [
      {
        type: "breaking",
        action: "replace",
        path: "/paths/~1pets/get/responses/200/content/application~1json/schema/properties/tag/type",
        scope: "response",
      },
      { type: "breaking", action: "replace", path: "/components/schemas/Pet/properties/tag/type", scope: "components" },
      {
        type: "unclassified",
        action: "replace",
        path: "/components/schemas/Draft/properties/note/type",
        scope: "components",
      },
    ],
  },
  {
    id: "openapi-component-both-directions",
    title: "Component used in both directions",
    spec: "openapi",
    group: "Components and $ref",
    summary:
      "`Pet` is both the request body and the response. Making `name` required is breaking for the request and non-breaking for the response, and each usage reports its own class. At the declaration the component takes the most severe class of its usages: breaking.",
    before: petsApi(
      `    post:
      requestBody:
        content:
          application/json:
            schema:
              $ref: "#/components/schemas/Pet"
      responses:
        "201":
          description: Created
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/Pet"
`,
      `components:
  schemas:
    Pet:
      type: object
      properties:
        name:
          type: string
`,
    ),
    after: petsApi(
      `    post:
      requestBody:
        content:
          application/json:
            schema:
              $ref: "#/components/schemas/Pet"
      responses:
        "201":
          description: Created
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/Pet"
`,
      `components:
  schemas:
    Pet:
      type: object
      required: [name]
      properties:
        name:
          type: string
`,
    ),
    expected: [
      {
        type: "breaking",
        action: "add",
        path: "/paths/~1pets/post/requestBody/content/application~1json/schema/required/0",
        scope: "request",
      },
      {
        type: "non-breaking",
        action: "add",
        path: "/paths/~1pets/post/responses/201/content/application~1json/schema/required/0",
        scope: "response",
      },
      { type: "breaking", action: "add", path: "/components/schemas/Pet/required/0", scope: "components" },
    ],
  },
  {
    id: "openapi-component-rename",
    title: "Component renamed",
    spec: "openapi",
    group: "Renames",
    summary:
      "`Pet` is renamed to `Animal` and every `$ref` moved with it. This is one `rename` diff (an annotation) at the `schemas` map instead of a removal and an addition, and the repointed references are no change. A change made together with the rename (`name` became required) is still reported and classified on its own, and its description names both keys.",
    before: petsApi(
      `    post:
      requestBody:
        content:
          application/json:
            schema:
              $ref: "#/components/schemas/Pet"
      responses:
        "201":
          description: Created
`,
      `components:
  schemas:
    Pet:
      type: object
      properties:
        name:
          type: string
        tag:
          type: string
`,
    ),
    after: petsApi(
      `    post:
      requestBody:
        content:
          application/json:
            schema:
              $ref: "#/components/schemas/Animal"
      responses:
        "201":
          description: Created
`,
      `components:
  schemas:
    Animal:
      type: object
      required: [name]
      properties:
        name:
          type: string
        tag:
          type: string
`,
    ),
    expected: [
      {
        type: "breaking",
        action: "add",
        path: "/paths/~1pets/post/requestBody/content/application~1json/schema/required/0",
        scope: "request",
      },
      { type: "annotation", action: "rename", path: "/components/schemas", scope: "components" },
      { type: "breaking", action: "add", path: "/components/schemas/Animal/required/0", scope: "components" },
    ],
  },
  {
    id: "openapi-cross-version",
    title: "OpenAPI 3.0 to 3.1 migration",
    spec: "openapi",
    group: "Versions",
    summary:
      'Documents of different 3.x versions are compared with the profile of the higher version, and representation-only changes are not reported: `nullable: true` and `type: [string, "null"]` mean the same, and so do `example` and `examples`. Only the `openapi` field itself changed.',
    before: `openapi: 3.0.3
info:
  title: Pet store
  version: 1.0.0
paths:
  /pets:
    get:
      responses:
        "200":
          description: A pet
          content:
            application/json:
              schema:
                type: object
                properties:
                  tag:
                    type: string
                    nullable: true
                    example: dog
`,
    after: `openapi: 3.1.0
info:
  title: Pet store
  version: 1.0.0
paths:
  /pets:
    get:
      responses:
        "200":
          description: A pet
          content:
            application/json:
              schema:
                type: object
                properties:
                  tag:
                    type: [string, "null"]
                    examples: [dog]
`,
    expected: [{ type: "annotation", action: "replace", path: "/openapi", scope: "root" }],
  },
  {
    id: "openapi-external-sources",
    title: "External $ref resolved from externalSources",
    spec: "openapi",
    group: "Components and $ref",
    summary:
      "The response refers to a schema in another file, `pet.json`, which is the schema itself (a `$ref` without a fragment names the whole document; `pet.json#/Pet` would name a part of it). Nothing is fetched: the referenced documents are passed per side in `externalSources`, keyed by their URI. The type of `name` in the external schema changed, which breaks the response; the editors hold only the referencing documents, the external ones are in the options.",
    before: petsApi(`    get:
      responses:
        "200":
          description: A pet
          content:
            application/json:
              schema:
                $ref: "https://example.com/schemas/pet.json"
`),
    after: petsApi(`    get:
      responses:
        "200":
          description: A pet
          content:
            application/json:
              schema:
                $ref: "https://example.com/schemas/pet.json"
`),
    options: {
      externalSources: {
        before: {
          "https://example.com/schemas/pet.json": {
            type: "object",
            properties: { id: { type: "string" }, name: { type: "string" } },
          },
        },
        after: {
          "https://example.com/schemas/pet.json": {
            type: "object",
            properties: { id: { type: "string" }, name: { type: "integer" } },
          },
        },
      },
    },
    optionsCode: `apiCompare(before, after, {
  externalSources: {
    before: {
      "https://example.com/schemas/pet.json": {
        type: "object",
        properties: { id: { type: "string" }, name: { type: "string" } },
      },
    },
    after: {
      "https://example.com/schemas/pet.json": {
        type: "object",
        properties: { id: { type: "string" }, name: { type: "integer" } },
      },
    },
  },
})`,
    expected: [
      {
        type: "breaking",
        action: "replace",
        path: "/paths/~1pets/get/responses/200/content/application~1json/schema/properties/name/type",
        scope: "response",
      },
    ],
  },

  // ---------------------------------------------------------------------------------------------------------------
  // AsyncAPI
  {
    id: "asyncapi2-direction",
    title: "AsyncAPI 2.x publish and subscribe",
    spec: "asyncapi",
    group: "AsyncAPI",
    summary:
      "Direction is read from the client's point of view. `publish` messages are sent by clients to the application, so a new required payload property breaks them (like a request). `subscribe` messages are produced by the application, so a removed required property breaks the clients that read it (like a response).",
    before: `asyncapi: 2.6.0
info:
  title: Orders service
  version: 1.0.0
channels:
  order/cancel:
    publish:
      message:
        payload:
          type: object
          properties:
            orderId:
              type: string
  order/created:
    subscribe:
      message:
        payload:
          type: object
          required: [id, total]
          properties:
            id:
              type: string
            total:
              type: number
`,
    after: `asyncapi: 2.6.0
info:
  title: Orders service
  version: 1.0.0
channels:
  order/cancel:
    publish:
      message:
        payload:
          type: object
          required: [requestedBy]
          properties:
            orderId:
              type: string
            requestedBy:
              type: string
  order/created:
    subscribe:
      message:
        payload:
          type: object
          required: [id]
          properties:
            id:
              type: string
`,
    expected: [
      {
        type: "breaking",
        action: "add",
        path: "/channels/order~1cancel/publish/message/payload/properties/requestedBy",
        scope: "publish",
      },
      {
        type: "breaking",
        action: "add",
        path: "/channels/order~1cancel/publish/message/payload/required/0",
        scope: "publish",
      },
      {
        type: "breaking",
        action: "remove",
        path: "/channels/order~1created/subscribe/message/payload/required/1",
        scope: "subscribe",
      },
      {
        type: "breaking",
        action: "remove",
        path: "/channels/order~1created/subscribe/message/payload/properties/total",
        scope: "subscribe",
      },
    ],
  },
  {
    id: "asyncapi3-operations",
    title: "AsyncAPI 3.0 send and receive",
    spec: "asyncapi",
    group: "AsyncAPI",
    summary:
      "The same API as the 2.x example in AsyncAPI 3.0 spelling: a `receive` operation consumes messages (request semantics), a `send` operation produces them (response semantics), and the 2.x and 3.0 spellings get the same verdicts. The messages are components, so every change is reported at the message declaration and at the channel message that references it, classified by the operations that use the channel.",
    before: `asyncapi: 3.0.0
info:
  title: Orders service
  version: 1.0.0
channels:
  orderCancel:
    address: order/cancel
    messages:
      CancelOrder:
        $ref: "#/components/messages/CancelOrder"
  orderCreated:
    address: order/created
    messages:
      OrderCreated:
        $ref: "#/components/messages/OrderCreated"
operations:
  cancelOrder:
    action: receive
    channel:
      $ref: "#/channels/orderCancel"
  onOrderCreated:
    action: send
    channel:
      $ref: "#/channels/orderCreated"
components:
  messages:
    CancelOrder:
      payload:
        type: object
        properties:
          orderId:
            type: string
    OrderCreated:
      payload:
        type: object
        required: [id, total]
        properties:
          id:
            type: string
          total:
            type: number
`,
    after: `asyncapi: 3.0.0
info:
  title: Orders service
  version: 1.0.0
channels:
  orderCancel:
    address: order/cancel
    messages:
      CancelOrder:
        $ref: "#/components/messages/CancelOrder"
  orderCreated:
    address: order/created
    messages:
      OrderCreated:
        $ref: "#/components/messages/OrderCreated"
operations:
  cancelOrder:
    action: receive
    channel:
      $ref: "#/channels/orderCancel"
  onOrderCreated:
    action: send
    channel:
      $ref: "#/channels/orderCreated"
components:
  messages:
    CancelOrder:
      payload:
        type: object
        required: [requestedBy]
        properties:
          orderId:
            type: string
          requestedBy:
            type: string
    OrderCreated:
      payload:
        type: object
        required: [id]
        properties:
          id:
            type: string
`,
    expected: [
      {
        type: "breaking",
        action: "add",
        path: "/channels/orderCancel/messages/CancelOrder/payload/properties/requestedBy",
        scope: "components",
      },
      {
        type: "breaking",
        action: "add",
        path: "/channels/orderCancel/messages/CancelOrder/payload/required/0",
        scope: "components",
      },
      {
        type: "breaking",
        action: "remove",
        path: "/channels/orderCreated/messages/OrderCreated/payload/required/1",
        scope: "components",
      },
      {
        type: "breaking",
        action: "remove",
        path: "/channels/orderCreated/messages/OrderCreated/payload/properties/total",
        scope: "components",
      },
      {
        type: "breaking",
        action: "add",
        path: "/components/messages/CancelOrder/payload/properties/requestedBy",
        scope: "components",
      },
      {
        type: "breaking",
        action: "add",
        path: "/components/messages/CancelOrder/payload/required/0",
        scope: "components",
      },
      {
        type: "breaking",
        action: "remove",
        path: "/components/messages/OrderCreated/payload/required/1",
        scope: "components",
      },
      {
        type: "breaking",
        action: "remove",
        path: "/components/messages/OrderCreated/payload/properties/total",
        scope: "components",
      },
    ],
  },
  {
    id: "asyncapi3-channel-rename",
    title: "AsyncAPI 3.0 channel renamed",
    spec: "asyncapi",
    group: "Renames",
    summary:
      "The channel `userSignup` is renamed to `userRegistration` and the operation's `$ref` moved with it: one `rename` annotation. The changed `address` is reported on its own, and it is breaking: clients subscribe by address.",
    before: `asyncapi: 3.0.0
info:
  title: Users
  version: 1.0.0
channels:
  userSignup:
    address: user/signup
    messages:
      signup:
        payload:
          type: object
          properties:
            email:
              type: string
operations:
  onSignup:
    action: send
    channel:
      $ref: "#/channels/userSignup"
`,
    after: `asyncapi: 3.0.0
info:
  title: Users
  version: 1.0.0
channels:
  userRegistration:
    address: user/registration
    messages:
      signup:
        payload:
          type: object
          properties:
            email:
              type: string
operations:
  onSignup:
    action: send
    channel:
      $ref: "#/channels/userRegistration"
`,
    expected: [
      { type: "annotation", action: "rename", path: "/channels", scope: "root" },
      { type: "breaking", action: "replace", path: "/channels/userRegistration/address", scope: "root" },
    ],
  },

  // ---------------------------------------------------------------------------------------------------------------
  // JSON Schema
  {
    id: "jsonschema-validators",
    title: "JSON Schema validators",
    spec: "jsonschema",
    group: "JSON Schema",
    summary:
      "A standalone schema is read as the contract of the values a client sends (request semantics). A tighter `maxLength` and a raised `minimum` reject values that were valid: breaking. A new optional property and a property that is no longer required are non-breaking, and a changed `description` is an annotation.",
    before: `$schema: https://json-schema.org/draft/2020-12/schema
title: User
type: object
required: [name, age]
properties:
  name:
    type: string
    maxLength: 100
    description: The user's full name
  age:
    type: integer
    minimum: 18
`,
    after: `$schema: https://json-schema.org/draft/2020-12/schema
title: User
type: object
required: [name]
properties:
  name:
    type: string
    maxLength: 50
    description: Full name of the user
  age:
    type: integer
    minimum: 21
  email:
    type: string
    format: email
`,
    expected: [
      { type: "non-breaking", action: "remove", path: "/required/1", scope: "root" },
      { type: "breaking", action: "replace", path: "/properties/name/maxLength", scope: "root" },
      { type: "annotation", action: "replace", path: "/properties/name/description", scope: "root" },
      { type: "breaking", action: "replace", path: "/properties/age/minimum", scope: "root" },
      { type: "non-breaking", action: "add", path: "/properties/email", scope: "root" },
    ],
  },
  {
    id: "jsonschema-enum-type",
    title: "Enum values and type changes",
    spec: "jsonschema",
    group: "JSON Schema",
    summary:
      "Replacing the enum value `guest` with `owner` breaks clients that send `guest`. Widening `integer` to `number` accepts more values (non-breaking); changing `string` to `integer` is breaking.",
    before: `type: object
properties:
  role:
    type: string
    enum: [admin, user, guest]
  score:
    type: integer
  code:
    type: string
`,
    after: `type: object
properties:
  role:
    type: string
    enum: [admin, user, owner]
  score:
    type: number
  code:
    type: integer
`,
    expected: [
      { type: "breaking", action: "replace", path: "/properties/role/enum/2", scope: "root" },
      { type: "non-breaking", action: "replace", path: "/properties/score/type", scope: "root" },
      { type: "breaking", action: "replace", path: "/properties/code/type", scope: "root" },
    ],
  },
  {
    id: "jsonschema-equivalent",
    title: "Equivalent rewrites",
    spec: "jsonschema",
    group: "JSON Schema",
    summary:
      "`maxItems: 0` and `items: false` accept the same arrays: the rewrite is recognized and reported as one annotation, never as breaking. A list of types and an `anyOf` of single types are normalized to the same schema before the comparison, so that rewrite produces no diff at all.",
    before: `type: object
properties:
  tags:
    type: array
    maxItems: 0
  id:
    type: [string, integer]
`,
    after: `type: object
properties:
  tags:
    type: array
    items: false
  id:
    anyOf:
      - type: string
      - type: integer
`,
    expected: [{ type: "annotation", action: "replace", path: "/properties/tags", scope: "root" }],
  },
  {
    id: "jsonschema-allof",
    title: "allOf merged before comparing",
    spec: "jsonschema",
    group: "JSON Schema",
    summary:
      "`allOf` branches are merged (with allof-merge) before the comparison, so splitting a schema into `allOf` parts is no change at all; only the tightened `maxLength` is reported.",
    before: `type: object
required: [id]
properties:
  id:
    type: string
  name:
    type: string
    maxLength: 100
`,
    after: `allOf:
  - type: object
    required: [id]
    properties:
      id:
        type: string
  - type: object
    properties:
      name:
        type: string
        maxLength: 80
`,
    expected: [{ type: "breaking", action: "replace", path: "/properties/name/maxLength", scope: "root" }],
  },

  // ---------------------------------------------------------------------------------------------------------------
  // GraphApi
  {
    id: "graphapi-fields",
    title: "GraphQL fields and arguments",
    spec: "graphapi",
    group: "GraphQL (GraphApi)",
    summary:
      "GraphQL is compared in its GraphApi 1.0 encoding (convert the SDL with gqlapi). A new non-null argument without a default breaks every query that does not pass it; an argument with a default is risky. Object types are named components, so field changes are reported at the type: a removed field is breaking, an added one non-breaking.",
    before: `graphapi: "1.0"
queryTypeName: Query
queries:
  books:
    args:
      first:
        type: Int
    type: list
    items:
      $ref: "#/components/objects/Book"
      nonNull: true
    nonNull: true
components:
  objects:
    Book:
      title: Book
      type: object
      methods:
        id:
          type: ID
          nonNull: true
        title:
          type: String
        isbn:
          type: String
`,
    after: `graphapi: "1.0"
queryTypeName: Query
queries:
  books:
    args:
      first:
        type: Int
      genre:
        type: String
        nonNull: true
      sort:
        type: String
        default: title
    type: list
    items:
      $ref: "#/components/objects/Book"
      nonNull: true
    nonNull: true
components:
  objects:
    Book:
      title: Book
      type: object
      methods:
        id:
          type: ID
          nonNull: true
        title:
          type: String
        year:
          type: Int
`,
    expected: [
      { type: "breaking", action: "add", path: "/queries/books/args/genre", scope: "args" },
      { type: "risky", action: "add", path: "/queries/books/args/sort", scope: "args" },
      { type: "breaking", action: "remove", path: "/components/objects/Book/methods/isbn", scope: "components" },
      { type: "non-breaking", action: "add", path: "/components/objects/Book/methods/year", scope: "components" },
    ],
  },
  {
    id: "graphapi-enums-unions",
    title: "GraphQL enums, unions and deprecation",
    spec: "graphapi",
    group: "GraphQL (GraphApi)",
    summary:
      "`Genre` and `SearchResult` are only returned, never sent. An enum value or union member added to an output type is risky (a client with an exhaustive match can receive a value it does not handle), while a removed enum value is non-breaking (the server simply never sends it). A field that gets a deprecation is `deprecated`.",
    before: `graphapi: "1.0"
queryTypeName: Query
queries:
  search:
    $ref: "#/components/unions/SearchResult"
  genre:
    $ref: "#/components/enums/Genre"
components:
  unions:
    SearchResult:
      title: SearchResult
      type: union
      oneOf:
        - $ref: "#/components/objects/Book"
  enums:
    Genre:
      title: Genre
      type: enum
      values:
        FICTION: {}
        SCIENCE: {}
        HISTORY: {}
  objects:
    Book:
      title: Book
      type: object
      methods:
        title:
          type: String
    Magazine:
      title: Magazine
      type: object
      methods:
        title:
          type: String
`,
    after: `graphapi: "1.0"
queryTypeName: Query
queries:
  search:
    $ref: "#/components/unions/SearchResult"
  genre:
    deprecation:
      reason: use genres
    $ref: "#/components/enums/Genre"
components:
  unions:
    SearchResult:
      title: SearchResult
      type: union
      oneOf:
        - $ref: "#/components/objects/Book"
        - $ref: "#/components/objects/Magazine"
  enums:
    Genre:
      title: Genre
      type: enum
      values:
        FICTION: {}
        SCIENCE: {}
        POETRY: {}
  objects:
    Book:
      title: Book
      type: object
      methods:
        title:
          type: String
    Magazine:
      title: Magazine
      type: object
      methods:
        title:
          type: String
`,
    expected: [
      { type: "deprecated", action: "add", path: "/queries/genre/deprecation", scope: "output" },
      { type: "risky", action: "add", path: "/components/unions/SearchResult/oneOf/1", scope: "components" },
      { type: "non-breaking", action: "remove", path: "/components/enums/Genre/values/HISTORY", scope: "components" },
      { type: "risky", action: "add", path: "/components/enums/Genre/values/POETRY", scope: "components" },
    ],
  },

  // ---------------------------------------------------------------------------------------------------------------
  // Protocol Buffers (ProtoApi): `.proto` sources built with protoapi in the browser, compared at four levels
  protoExample({
    id: "proto-field-number",
    title: "Field number changed",
    summary:
      "Fields are paired by number, because the number is what goes on the wire: renumbering `note` from 5 to 6 is field 5 removed without reserving its number (breaking at every level: a later field could reuse 5 with another meaning, and old clients would misread it) plus a new field 6 (non-breaking).",
    before: `syntax = "proto3";

package shop.v1;

service OrderService {
  rpc GetOrder(GetOrderRequest) returns (Order);
}

message Order {
  string id = 1;
  string note = 5;
}

message GetOrderRequest {
  string id = 1;
}
`,
    after: `syntax = "proto3";

package shop.v1;

service OrderService {
  rpc GetOrder(GetOrderRequest) returns (Order);
}

message Order {
  string id = 1;
  string note = 6;
}

message GetOrderRequest {
  string id = 1;
}
`,
    levels: {
      FILE: [
        {
          type: "breaking",
          action: "remove",
          path: "/components/messages/shop.v1.Order/properties/note",
          scope: "components",
        },
        {
          type: "non-breaking",
          action: "add",
          path: "/components/messages/shop.v1.Order/properties/note",
          scope: "components",
        },
      ],
      PACKAGE: [
        {
          type: "breaking",
          action: "remove",
          path: "/components/messages/shop.v1.Order/properties/note",
          scope: "components",
        },
        {
          type: "non-breaking",
          action: "add",
          path: "/components/messages/shop.v1.Order/properties/note",
          scope: "components",
        },
      ],
      WIRE_JSON: [
        {
          type: "breaking",
          action: "remove",
          path: "/components/messages/shop.v1.Order/properties/note",
          scope: "components",
        },
        {
          type: "non-breaking",
          action: "add",
          path: "/components/messages/shop.v1.Order/properties/note",
          scope: "components",
        },
      ],
      WIRE: [
        {
          type: "breaking",
          action: "remove",
          path: "/components/messages/shop.v1.Order/properties/note",
          scope: "components",
        },
        {
          type: "non-breaking",
          action: "add",
          path: "/components/messages/shop.v1.Order/properties/note",
          scope: "components",
        },
      ],
    },
  }),
  protoExample({
    id: "proto-field-removed",
    title: "Field removed, with and without reserving its number",
    summary:
      "`coupon` is removed and its number and name are reserved: existing clients keep working and only code generated from the old file loses the field, so the removal is risky at `FILE` and `PACKAGE` and an annotation at `WIRE_JSON` and `WIRE`. `note` is removed without a reservation: breaking at every level, since a later field could reuse number 5. The new reservations are non-breaking (the reserved name is an annotation at `WIRE`, where names do not matter).",
    before: `syntax = "proto3";

package shop.v1;

service OrderService {
  rpc GetOrder(GetOrderRequest) returns (Order);
}

message Order {
  string id = 1;
  string coupon = 4;
  string note = 5;
}

message GetOrderRequest {
  string id = 1;
}
`,
    after: `syntax = "proto3";

package shop.v1;

service OrderService {
  rpc GetOrder(GetOrderRequest) returns (Order);
}

message Order {
  reserved 4;
  reserved "coupon";

  string id = 1;
}

message GetOrderRequest {
  string id = 1;
}
`,
    levels: {
      FILE: [
        {
          type: "risky",
          action: "remove",
          path: "/components/messages/shop.v1.Order/properties/coupon",
          scope: "components",
        },
        {
          type: "breaking",
          action: "remove",
          path: "/components/messages/shop.v1.Order/properties/note",
          scope: "components",
        },
        {
          type: "non-breaking",
          action: "add",
          path: "/components/messages/shop.v1.Order/reserved/numbers/0",
          scope: "components",
        },
        {
          type: "non-breaking",
          action: "add",
          path: "/components/messages/shop.v1.Order/reserved/names/0",
          scope: "components",
        },
      ],
      PACKAGE: [
        {
          type: "risky",
          action: "remove",
          path: "/components/messages/shop.v1.Order/properties/coupon",
          scope: "components",
        },
        {
          type: "breaking",
          action: "remove",
          path: "/components/messages/shop.v1.Order/properties/note",
          scope: "components",
        },
        {
          type: "non-breaking",
          action: "add",
          path: "/components/messages/shop.v1.Order/reserved/numbers/0",
          scope: "components",
        },
        {
          type: "non-breaking",
          action: "add",
          path: "/components/messages/shop.v1.Order/reserved/names/0",
          scope: "components",
        },
      ],
      WIRE_JSON: [
        {
          type: "annotation",
          action: "remove",
          path: "/components/messages/shop.v1.Order/properties/coupon",
          scope: "components",
        },
        {
          type: "breaking",
          action: "remove",
          path: "/components/messages/shop.v1.Order/properties/note",
          scope: "components",
        },
        {
          type: "non-breaking",
          action: "add",
          path: "/components/messages/shop.v1.Order/reserved/numbers/0",
          scope: "components",
        },
        {
          type: "non-breaking",
          action: "add",
          path: "/components/messages/shop.v1.Order/reserved/names/0",
          scope: "components",
        },
      ],
      WIRE: [
        {
          type: "annotation",
          action: "remove",
          path: "/components/messages/shop.v1.Order/properties/coupon",
          scope: "components",
        },
        {
          type: "breaking",
          action: "remove",
          path: "/components/messages/shop.v1.Order/properties/note",
          scope: "components",
        },
        {
          type: "non-breaking",
          action: "add",
          path: "/components/messages/shop.v1.Order/reserved/numbers/0",
          scope: "components",
        },
        {
          type: "annotation",
          action: "add",
          path: "/components/messages/shop.v1.Order/reserved/names/0",
          scope: "components",
        },
      ],
    },
  }),
  protoExample({
    id: "proto-type-change",
    title: "Field type changed: compatible on the wire or not",
    summary:
      "`int32` to `int64` keeps the varint encoding: binary clients still read the field (values above 2³¹ are truncated), so the change is risky at `WIRE` but breaking where ProtoJSON or generated code count (in ProtoJSON a 64-bit integer is a string). `int32` to `string` changes the wire type: breaking at every level.",
    before: `syntax = "proto3";

package shop.v1;

service OrderService {
  rpc GetOrder(GetOrderRequest) returns (Order);
}

message Order {
  string id = 1;
  int32 priority = 4;
  int32 quantity = 6;
}

message GetOrderRequest {
  string id = 1;
}
`,
    after: `syntax = "proto3";

package shop.v1;

service OrderService {
  rpc GetOrder(GetOrderRequest) returns (Order);
}

message Order {
  string id = 1;
  int64 priority = 4;
  string quantity = 6;
}

message GetOrderRequest {
  string id = 1;
}
`,
    levels: {
      FILE: [
        {
          type: "breaking",
          action: "replace",
          path: "/components/messages/shop.v1.Order/properties/priority/type",
          scope: "components",
        },
        {
          type: "breaking",
          action: "replace",
          path: "/components/messages/shop.v1.Order/properties/quantity/type",
          scope: "components",
        },
      ],
      PACKAGE: [
        {
          type: "breaking",
          action: "replace",
          path: "/components/messages/shop.v1.Order/properties/priority/type",
          scope: "components",
        },
        {
          type: "breaking",
          action: "replace",
          path: "/components/messages/shop.v1.Order/properties/quantity/type",
          scope: "components",
        },
      ],
      WIRE_JSON: [
        {
          type: "breaking",
          action: "replace",
          path: "/components/messages/shop.v1.Order/properties/priority/type",
          scope: "components",
        },
        {
          type: "breaking",
          action: "replace",
          path: "/components/messages/shop.v1.Order/properties/quantity/type",
          scope: "components",
        },
      ],
      WIRE: [
        {
          type: "risky",
          action: "replace",
          path: "/components/messages/shop.v1.Order/properties/priority/type",
          scope: "components",
        },
        {
          type: "breaking",
          action: "replace",
          path: "/components/messages/shop.v1.Order/properties/quantity/type",
          scope: "components",
        },
      ],
    },
  }),
  protoExample({
    id: "proto-enum-value",
    title: "Enum value added (risky in a response)",
    summary:
      "`Status` is returned in a response: a client that receives the new `STATUS_REFUNDED` may not handle it, so the addition is risky. `Channel` is sent in a request: the server accepts the old values and the new one, so the addition is non-breaking. The direction of a message comes from the rpcs that use it.",
    before: `syntax = "proto3";

package shop.v1;

service OrderService {
  rpc GetOrder(GetOrderRequest) returns (Order);
}

enum Status {
  STATUS_UNSPECIFIED = 0;
  STATUS_PENDING = 1;
  STATUS_PAID = 2;
}

enum Channel {
  CHANNEL_UNSPECIFIED = 0;
  CHANNEL_WEB = 1;
}

message Order {
  string id = 1;
  Status status = 2;
}

message GetOrderRequest {
  string id = 1;
  Channel channel = 2;
}
`,
    after: `syntax = "proto3";

package shop.v1;

service OrderService {
  rpc GetOrder(GetOrderRequest) returns (Order);
}

enum Status {
  STATUS_UNSPECIFIED = 0;
  STATUS_PENDING = 1;
  STATUS_PAID = 2;
  STATUS_REFUNDED = 3;
}

enum Channel {
  CHANNEL_UNSPECIFIED = 0;
  CHANNEL_WEB = 1;
  CHANNEL_MOBILE = 2;
}

message Order {
  string id = 1;
  Status status = 2;
}

message GetOrderRequest {
  string id = 1;
  Channel channel = 2;
}
`,
    levels: {
      FILE: [
        {
          type: "risky",
          action: "add",
          path: "/components/enums/shop.v1.Status/values/STATUS_REFUNDED",
          scope: "components",
        },
        {
          type: "non-breaking",
          action: "add",
          path: "/components/enums/shop.v1.Channel/values/CHANNEL_MOBILE",
          scope: "components",
        },
      ],
      PACKAGE: [
        {
          type: "risky",
          action: "add",
          path: "/components/enums/shop.v1.Status/values/STATUS_REFUNDED",
          scope: "components",
        },
        {
          type: "non-breaking",
          action: "add",
          path: "/components/enums/shop.v1.Channel/values/CHANNEL_MOBILE",
          scope: "components",
        },
      ],
      WIRE_JSON: [
        {
          type: "risky",
          action: "add",
          path: "/components/enums/shop.v1.Status/values/STATUS_REFUNDED",
          scope: "components",
        },
        {
          type: "non-breaking",
          action: "add",
          path: "/components/enums/shop.v1.Channel/values/CHANNEL_MOBILE",
          scope: "components",
        },
      ],
      WIRE: [
        {
          type: "risky",
          action: "add",
          path: "/components/enums/shop.v1.Status/values/STATUS_REFUNDED",
          scope: "components",
        },
        {
          type: "non-breaking",
          action: "add",
          path: "/components/enums/shop.v1.Channel/values/CHANNEL_MOBILE",
          scope: "components",
        },
      ],
    },
  }),
  protoExample({
    id: "proto-streaming",
    title: "Streaming turned on for an rpc",
    summary:
      "Turning the response of `ListOrders` or the request of `CreateOrders` into a stream changes the call type: the generated stubs and the framing that existing clients expect no longer match, so both changes are breaking at every level.",
    before: `syntax = "proto3";

package shop.v1;

service OrderService {
  rpc ListOrders(ListOrdersRequest) returns (Order);
  rpc CreateOrders(Order) returns (CreateOrdersResponse);
}

message Order {
  string id = 1;
}

message ListOrdersRequest {
  string customer_id = 1;
}

message CreateOrdersResponse {
  int32 created = 1;
}
`,
    after: `syntax = "proto3";

package shop.v1;

service OrderService {
  rpc ListOrders(ListOrdersRequest) returns (stream Order);
  rpc CreateOrders(stream Order) returns (CreateOrdersResponse);
}

message Order {
  string id = 1;
}

message ListOrdersRequest {
  string customer_id = 1;
}

message CreateOrdersResponse {
  int32 created = 1;
}
`,
    levels: {
      FILE: [
        {
          type: "breaking",
          action: "replace",
          path: "/services/shop.v1.OrderService/methods/ListOrders/response",
          scope: "response",
        },
        {
          type: "breaking",
          action: "replace",
          path: "/services/shop.v1.OrderService/methods/CreateOrders/request",
          scope: "request",
        },
      ],
      PACKAGE: [
        {
          type: "breaking",
          action: "replace",
          path: "/services/shop.v1.OrderService/methods/ListOrders/response",
          scope: "response",
        },
        {
          type: "breaking",
          action: "replace",
          path: "/services/shop.v1.OrderService/methods/CreateOrders/request",
          scope: "request",
        },
      ],
      WIRE_JSON: [
        {
          type: "breaking",
          action: "replace",
          path: "/services/shop.v1.OrderService/methods/ListOrders/response",
          scope: "response",
        },
        {
          type: "breaking",
          action: "replace",
          path: "/services/shop.v1.OrderService/methods/CreateOrders/request",
          scope: "request",
        },
      ],
      WIRE: [
        {
          type: "breaking",
          action: "replace",
          path: "/services/shop.v1.OrderService/methods/ListOrders/response",
          scope: "response",
        },
        {
          type: "breaking",
          action: "replace",
          path: "/services/shop.v1.OrderService/methods/CreateOrders/request",
          scope: "request",
        },
      ],
    },
  }),
  protoExample({
    id: "proto-package-rename",
    title: "Package renamed",
    summary:
      "A package rename changes the full name of every declaration (`shop.v1.Order` becomes `shop.v2.Order`) and the gRPC method paths, so it is breaking at every level. It is one diff at the `package` statement of the file, not one per declaration.",
    before: `syntax = "proto3";

package shop.v1;

service OrderService {
  rpc GetOrder(GetOrderRequest) returns (Order);
}

message Order {
  string id = 1;
}

message GetOrderRequest {
  string id = 1;
}
`,
    after: `syntax = "proto3";

package shop.v2;

service OrderService {
  rpc GetOrder(GetOrderRequest) returns (Order);
}

message Order {
  string id = 1;
}

message GetOrderRequest {
  string id = 1;
}
`,
    levels: {
      FILE: [{ type: "breaking", action: "replace", path: "/files/api.proto/package", scope: "root" }],
      PACKAGE: [{ type: "breaking", action: "replace", path: "/files/api.proto/package", scope: "root" }],
      WIRE_JSON: [{ type: "breaking", action: "replace", path: "/files/api.proto/package", scope: "root" }],
      WIRE: [{ type: "breaking", action: "replace", path: "/files/api.proto/package", scope: "root" }],
    },
  }),
  protoExample({
    id: "proto-field-rename",
    title: "Field renamed, same number",
    summary:
      "The binary encoding carries only the number, so renaming `customer_id` to `buyer_id` is non-breaking at `WIRE`. ProtoJSON writes the field name (`customerId` becomes `buyerId`) and generated code uses it, so the rename is breaking at `WIRE_JSON`, `PACKAGE` and `FILE`. Switch the level to compare.",
    before: `syntax = "proto3";

package shop.v1;

service OrderService {
  rpc GetOrder(GetOrderRequest) returns (Order);
}

message Order {
  string id = 1;
  string customer_id = 2;
}

message GetOrderRequest {
  string id = 1;
}
`,
    after: `syntax = "proto3";

package shop.v1;

service OrderService {
  rpc GetOrder(GetOrderRequest) returns (Order);
}

message Order {
  string id = 1;
  string buyer_id = 2;
}

message GetOrderRequest {
  string id = 1;
}
`,
    levels: {
      FILE: [
        {
          type: "breaking",
          action: "rename",
          path: "/components/messages/shop.v1.Order/properties",
          scope: "components",
        },
      ],
      PACKAGE: [
        {
          type: "breaking",
          action: "rename",
          path: "/components/messages/shop.v1.Order/properties",
          scope: "components",
        },
      ],
      WIRE_JSON: [
        {
          type: "breaking",
          action: "rename",
          path: "/components/messages/shop.v1.Order/properties",
          scope: "components",
        },
      ],
      WIRE: [
        {
          type: "non-breaking",
          action: "rename",
          path: "/components/messages/shop.v1.Order/properties",
          scope: "components",
        },
      ],
    },
  }),
  protoExample({
    id: "proto-validation",
    title: "Validation rules changed (buf.validate)",
    summary:
      "protovalidate rules are compared by meaning, like JSON Schema keywords, and classified by the direction of the message. Lowering the `page_size` maximum of a request from 100 to 50 rejects requests that were valid: breaking. Raising the length limit of `customer_id` in a request accepts more: non-breaking. Raising the item limit of a response field lets the server send more items than clients expect: breaking. Validation rules count at every level.",
    before: `syntax = "proto3";

package shop.v1;

import "buf/validate/validate.proto";

service OrderService {
  rpc ListOrders(ListOrdersRequest) returns (ListOrdersResponse);
}

message ListOrdersRequest {
  int32 page_size = 1 [(buf.validate.field).int32 = {gte: 1, lte: 100}];
  string customer_id = 2 [(buf.validate.field).string.max_len = 64];
}

message ListOrdersResponse {
  repeated string order_ids = 1 [(buf.validate.field).repeated.max_items = 100];
}
`,
    after: `syntax = "proto3";

package shop.v1;

import "buf/validate/validate.proto";

service OrderService {
  rpc ListOrders(ListOrdersRequest) returns (ListOrdersResponse);
}

message ListOrdersRequest {
  int32 page_size = 1 [(buf.validate.field).int32 = {gte: 1, lte: 50}];
  string customer_id = 2 [(buf.validate.field).string.max_len = 128];
}

message ListOrdersResponse {
  repeated string order_ids = 1 [(buf.validate.field).repeated.max_items = 200];
}
`,
    levels: {
      FILE: [
        {
          type: "breaking",
          action: "replace",
          path: "/components/messages/shop.v1.ListOrdersRequest/properties/page_size/maximum",
          scope: "components",
        },
        {
          type: "non-breaking",
          action: "replace",
          path: "/components/messages/shop.v1.ListOrdersRequest/properties/customer_id/maxLength",
          scope: "components",
        },
        {
          type: "breaking",
          action: "replace",
          path: "/components/messages/shop.v1.ListOrdersResponse/properties/order_ids/maxItems",
          scope: "components",
        },
      ],
      PACKAGE: [
        {
          type: "breaking",
          action: "replace",
          path: "/components/messages/shop.v1.ListOrdersRequest/properties/page_size/maximum",
          scope: "components",
        },
        {
          type: "non-breaking",
          action: "replace",
          path: "/components/messages/shop.v1.ListOrdersRequest/properties/customer_id/maxLength",
          scope: "components",
        },
        {
          type: "breaking",
          action: "replace",
          path: "/components/messages/shop.v1.ListOrdersResponse/properties/order_ids/maxItems",
          scope: "components",
        },
      ],
      WIRE_JSON: [
        {
          type: "breaking",
          action: "replace",
          path: "/components/messages/shop.v1.ListOrdersRequest/properties/page_size/maximum",
          scope: "components",
        },
        {
          type: "non-breaking",
          action: "replace",
          path: "/components/messages/shop.v1.ListOrdersRequest/properties/customer_id/maxLength",
          scope: "components",
        },
        {
          type: "breaking",
          action: "replace",
          path: "/components/messages/shop.v1.ListOrdersResponse/properties/order_ids/maxItems",
          scope: "components",
        },
      ],
      WIRE: [
        {
          type: "breaking",
          action: "replace",
          path: "/components/messages/shop.v1.ListOrdersRequest/properties/page_size/maximum",
          scope: "components",
        },
        {
          type: "non-breaking",
          action: "replace",
          path: "/components/messages/shop.v1.ListOrdersRequest/properties/customer_id/maxLength",
          scope: "components",
        },
        {
          type: "breaking",
          action: "replace",
          path: "/components/messages/shop.v1.ListOrdersResponse/properties/order_ids/maxItems",
          scope: "components",
        },
      ],
    },
  }),
  protoExample({
    id: "proto-compatibility-levels",
    title: "The same changes at four compatibility levels",
    summary:
      "Each editor holds two files: a `// file: <path>` line starts a new file. A `json_name` added to `customer_id` changes its ProtoJSON name: breaking unless only binary clients count (`WIRE`). A new `go_package` only affects generated Go code: risky at `FILE` and `PACKAGE`, an annotation at `WIRE_JSON` and `WIRE`. Moving `Money` to another file of the same package changes the import path of generated code: risky at `FILE`, an annotation from `PACKAGE` on. Switch the level to see each verdict.",
    before: `// file: shop/v1/orders.proto
syntax = "proto3";

package shop.v1;

import "shop/v1/money.proto";

option go_package = "example.com/shop/v1;shopv1";

service OrderService {
  rpc GetOrder(GetOrderRequest) returns (Order);
}

message Order {
  string id = 1;
  string customer_id = 2;
  Money total = 3;
}

message GetOrderRequest {
  string id = 1;
}

message Money {
  string currency = 1;
  int64 units = 2;
}

// file: shop/v1/money.proto
syntax = "proto3";

package shop.v1;
`,
    after: `// file: shop/v1/orders.proto
syntax = "proto3";

package shop.v1;

import "shop/v1/money.proto";

option go_package = "example.com/shop/api/v1;shopv1";

service OrderService {
  rpc GetOrder(GetOrderRequest) returns (Order);
}

message Order {
  string id = 1;
  string customer_id = 2 [json_name = "customer"];
  Money total = 3;
}

message GetOrderRequest {
  string id = 1;
}

// file: shop/v1/money.proto
syntax = "proto3";

package shop.v1;

message Money {
  string currency = 1;
  int64 units = 2;
}
`,
    levels: {
      FILE: [
        { type: "risky", action: "replace", path: "/files/shop~1v1~1orders.proto/options/go_package", scope: "root" },
        {
          type: "breaking",
          action: "add",
          path: "/components/messages/shop.v1.Order/properties/customer_id/jsonName",
          scope: "components",
        },
        { type: "risky", action: "replace", path: "/components/messages/shop.v1.Money/file", scope: "components" },
      ],
      PACKAGE: [
        { type: "risky", action: "replace", path: "/files/shop~1v1~1orders.proto/options/go_package", scope: "root" },
        {
          type: "breaking",
          action: "add",
          path: "/components/messages/shop.v1.Order/properties/customer_id/jsonName",
          scope: "components",
        },
        { type: "annotation", action: "replace", path: "/components/messages/shop.v1.Money/file", scope: "components" },
      ],
      WIRE_JSON: [
        {
          type: "annotation",
          action: "replace",
          path: "/files/shop~1v1~1orders.proto/options/go_package",
          scope: "root",
        },
        {
          type: "breaking",
          action: "add",
          path: "/components/messages/shop.v1.Order/properties/customer_id/jsonName",
          scope: "components",
        },
        { type: "annotation", action: "replace", path: "/components/messages/shop.v1.Money/file", scope: "components" },
      ],
      WIRE: [
        {
          type: "annotation",
          action: "replace",
          path: "/files/shop~1v1~1orders.proto/options/go_package",
          scope: "root",
        },
        {
          type: "annotation",
          action: "add",
          path: "/components/messages/shop.v1.Order/properties/customer_id/jsonName",
          scope: "components",
        },
        { type: "annotation", action: "replace", path: "/components/messages/shop.v1.Money/file", scope: "components" },
      ],
    },
  }),
  // ---------------------------------------------------------------------------------------------------------------
  // DBAPI
  {
    id: "dbapi-postgresql-types",
    title: "Column types widened, narrowed and respelled",
    spec: "dbapi",
    group: "Database schemas (DBAPI)",
    summary:
      "Types are compared with a model of the provider, so `int4` and `integer` are one type and give no diff. `integer` to `bigint` is widened: every stored value still fits, non-breaking. `varchar(100)` to `varchar(50)` is narrowed: longer values are truncated or rejected, risky. `timestamp` to `timestamp with time zone` is another type family, breaking for readers. Setting NOT NULL on `note` is risky (existing NULLs must be filled), and the table description is an annotation.",
    before: `dbapi: 0.1.0
database: {type: postgresql}
tables:
  orders:
    description: Customer orders
    properties:
      id: integer
      reference: varchar(100)
      quantity: int4
      created_at: timestamp
      note: {type: text, nullable: true}
    propertyOrder: [id, reference, quantity, created_at, note]
`,
    after: `dbapi: 0.1.0
database: {type: postgresql}
tables:
  orders:
    description: Orders placed by customers
    properties:
      id: bigint
      reference: varchar(50)
      quantity: integer
      created_at: timestamp with time zone
      note: text
    propertyOrder: [id, reference, quantity, created_at, note]
`,
    expected: [
      { type: "annotation", action: "replace", path: "/tables/orders/description", scope: "root" },
      { type: "non-breaking", action: "replace", path: "/tables/orders/properties/id/type", scope: "root" },
      { type: "risky", action: "replace", path: "/tables/orders/properties/reference/type", scope: "root" },
      { type: "breaking", action: "replace", path: "/tables/orders/properties/created_at/type", scope: "root" },
      { type: "risky", action: "replace", path: "/tables/orders/properties/note/nullable", scope: "root" },
    ],
  },
  {
    id: "dbapi-renames",
    title: "Table renamed by id, column renamed by its definition",
    spec: "dbapi",
    group: "Database schemas (DBAPI)",
    summary:
      "`orders` and `purchases` have the same `id`, so the table change is one breaking `rename` (reads by the old name fail), and its definition is still compared. The foreign key of `order_lines` follows the rename, so it is unchanged. The column `email` has no `id`, but `email_address` is the only identical definition among the added columns, so it is a rename too.",
    before: `dbapi: 0.1.0
database: {type: postgresql}
tables:
  customers:
    properties:
      id: bigint
      email: text
  orders:
    id: orders-table
    properties:
      id: bigint
      customer_id:
        type: bigint
        foreignKeys:
          customer_fk:
            references: "#/tables/customers/properties/id"
      total: numeric(12,2)
  order_lines:
    properties:
      order_id:
        type: bigint
        foreignKeys:
          order_fk:
            references: "#/tables/orders/properties/id"
      sku: text
`,
    after: `dbapi: 0.1.0
database: {type: postgresql}
tables:
  customers:
    properties:
      id: bigint
      email_address: text
  purchases:
    id: orders-table
    properties:
      id: bigint
      customer_id:
        type: bigint
        foreignKeys:
          customer_fk:
            references: "#/tables/customers/properties/id"
      total: numeric(12,2)
  order_lines:
    properties:
      order_id:
        type: bigint
        foreignKeys:
          order_fk:
            references: "#/tables/purchases/properties/id"
      sku: text
`,
    expected: [
      { type: "breaking", action: "rename", path: "/tables", scope: "root" },
      { type: "breaking", action: "rename", path: "/tables/customers/properties", scope: "root" },
    ],
  },
  {
    id: "dbapi-enum-usages",
    title: "Enum label removed, reported at every column that uses it",
    spec: "dbapi",
    group: "Database schemas (DBAPI)",
    summary:
      "Removing the label `cancelled` is risky: rows that hold it must be changed before the change can be applied. The change is reported at the enum and again at each column that uses it, written in the compact form (`state`, `new_state`) or as a descriptor (`old_state`).",
    before: `dbapi: 0.1.0
database: {type: postgresql}
enums:
  order_state: [new, paid, cancelled]
tables:
  orders:
    properties:
      id: bigint
      state: "#/enums/order_state"
  order_audit:
    properties:
      order_id: bigint
      old_state: {type: "#/enums/order_state", nullable: true}
      new_state: "#/enums/order_state"
`,
    after: `dbapi: 0.1.0
database: {type: postgresql}
enums:
  order_state: [new, paid]
tables:
  orders:
    properties:
      id: bigint
      state: "#/enums/order_state"
  order_audit:
    properties:
      order_id: bigint
      old_state: {type: "#/enums/order_state", nullable: true}
      new_state: "#/enums/order_state"
`,
    expected: [
      { type: "risky", action: "remove", path: "/enums/order_state/enum/2", scope: "root" },
      { type: "risky", action: "remove", path: "/tables/orders/properties/state/type/enum/2", scope: "root" },
      { type: "risky", action: "remove", path: "/tables/order_audit/properties/old_state/type/enum/2", scope: "root" },
      { type: "risky", action: "remove", path: "/tables/order_audit/properties/new_state/type/enum/2", scope: "root" },
    ],
  },
  {
    id: "dbapi-clickhouse",
    title: "ClickHouse: wrappers and a TTL delete rule",
    spec: "dbapi",
    group: "Database schemas (DBAPI)",
    summary:
      "`UInt32` to `UInt64` is widened, non-breaking. `LowCardinality(String)` only changes the storage encoding, and `Nullable(String)` with `nullable: true` is one nullability change: both non-breaking. The new lifecycle rule deletes rows after a year, so adding it is risky (data loss).",
    before: `dbapi: 0.1.0
database: {type: clickhouse}
tables:
  events:
    properties:
      customer_id: UInt32
      created: DateTime
      country: String
      comment: String
    layout:
      orderBy: [customer_id, created]
    lifecycle:
      Archive:
        $at: created + INTERVAL 30 DAY
        action: move
        destination: {kind: volume, name: cold}
    storage:
      $ext: ENGINE = MergeTree
`,
    after: `dbapi: 0.1.0
database: {type: clickhouse}
tables:
  events:
    properties:
      customer_id: UInt64
      created: DateTime
      country: LowCardinality(String)
      comment: {type: Nullable(String), nullable: true}
    layout:
      orderBy: [customer_id, created]
    lifecycle:
      Archive:
        $at: created + INTERVAL 30 DAY
        action: move
        destination: {kind: volume, name: cold}
      Expire:
        $at: created + INTERVAL 365 DAY
        action: delete
    storage:
      $ext: ENGINE = MergeTree
`,
    expected: [
      { type: "non-breaking", action: "replace", path: "/tables/events/properties/customer_id/type", scope: "root" },
      { type: "non-breaking", action: "replace", path: "/tables/events/properties/country/type", scope: "root" },
      { type: "non-breaking", action: "replace", path: "/tables/events/properties/comment/nullable", scope: "root" },
      { type: "risky", action: "add", path: "/tables/events/lifecycle/Expire", scope: "root" },
    ],
  },
  {
    id: "dbapi-mongodb",
    title: "MongoDB: field removed, validator tightened, TTL shortened",
    spec: "dbapi",
    group: "Database schemas (DBAPI)",
    summary:
      "A removed field is breaking: readers get nothing for it. `int` to `long` is widened in the integer family. A `required` item added to the validator is non-breaking: the validator applies to later writes, existing documents stay readable. The TTL index now deletes documents after an hour instead of a day, risky.",
    before: `dbapi: 0.1.0
database: {type: mongodb}
collections:
  products:
    properties:
      sku: {type: string, required: true}
      title: {type: string, required: true}
      price: {type: int}
      legacy_code: {type: string}
    indexes:
      sku_unique: {keys: [sku], unique: true}
      expiry: {keys: [created], $ext: {expireAfterSeconds: 86400}}
    $ext:
      validator:
        $jsonSchema:
          bsonType: object
          required: [sku]
          properties:
            sku: {bsonType: string}
            price: {bsonType: int}
`,
    after: `dbapi: 0.1.0
database: {type: mongodb}
collections:
  products:
    properties:
      sku: {type: string, required: true}
      title: {type: string, required: true}
      price: {type: long}
    indexes:
      sku_unique: {keys: [sku], unique: true}
      expiry: {keys: [created], $ext: {expireAfterSeconds: 3600}}
    $ext:
      validator:
        $jsonSchema:
          bsonType: object
          required: [sku, title]
          properties:
            sku: {bsonType: string}
            price: {bsonType: long}
`,
    expected: [
      { type: "breaking", action: "remove", path: "/collections/products/properties/legacy_code", scope: "root" },
      { type: "non-breaking", action: "replace", path: "/collections/products/properties/price/type", scope: "root" },
      {
        type: "risky",
        action: "replace",
        path: "/collections/products/indexes/expiry/$ext/expression/expireAfterSeconds",
        scope: "root",
      },
      {
        type: "non-breaking",
        action: "add",
        path: "/collections/products/$ext/expression/validator/$jsonSchema/required/1",
        scope: "root",
      },
      {
        type: "non-breaking",
        action: "replace",
        path: "/collections/products/$ext/expression/validator/$jsonSchema/properties/price/bsonType",
        scope: "root",
      },
    ],
  },
  {
    id: "dbapi-redis",
    title: "Redis: hash field removed, expiry shortened",
    spec: "dbapi",
    group: "Database schemas (DBAPI)",
    summary:
      "Durations are compared in one unit: `1 hours` to `60 minutes` on `Session` is the same expiry and gives no diff, while `1800 seconds` to `10 minutes` on `Cart` expires keys sooner, risky. The removed hash field `coupon` is breaking: reads of it get nil.",
    before: `dbapi: 0.1.0
database: {type: redis}
keyPatterns:
  Cart:
    address: "cart:{buyer}"
    parameters:
      buyer: {type: bytes, required: true, serialization: {encoding: utf8}}
    storageType: hash
    properties:
      currency: {type: bytes, serialization: {encoding: utf8}}
      item_count: {type: bytes, serialization: {format: integer-string}}
      coupon: {type: bytes, serialization: {encoding: utf8}}
    lifecycle:
      IdleTimeout:
        action: expire
        duration: {value: 1800, unit: seconds}
  Session:
    address: "session:{id}"
    parameters:
      id: {type: bytes, required: true, serialization: {encoding: utf8}}
    storageType: string
    lifecycle:
      Idle:
        action: expire
        duration: {value: 1, unit: hours}
`,
    after: `dbapi: 0.1.0
database: {type: redis}
keyPatterns:
  Cart:
    address: "cart:{buyer}"
    parameters:
      buyer: {type: bytes, required: true, serialization: {encoding: utf8}}
    storageType: hash
    properties:
      currency: {type: bytes, serialization: {encoding: utf8}}
      item_count: {type: bytes, serialization: {format: integer-string}}
    lifecycle:
      IdleTimeout:
        action: expire
        duration: {value: 10, unit: minutes}
  Session:
    address: "session:{id}"
    parameters:
      id: {type: bytes, required: true, serialization: {encoding: utf8}}
    storageType: string
    lifecycle:
      Idle:
        action: expire
        duration: {value: 60, unit: minutes}
`,
    expected: [
      { type: "breaking", action: "remove", path: "/keyPatterns/Cart/properties/coupon", scope: "root" },
      { type: "risky", action: "replace", path: "/keyPatterns/Cart/lifecycle/IdleTimeout/duration", scope: "root" },
    ],
  },
  // ---------------------------------------------------------------------------------------------------------------
  // custom rules
  {
    id: "custom-extension-enum",
    title: "Custom rule for an extension",
    spec: "openapi",
    group: "Custom rules",
    summary:
      "By default every `x-*` change is an annotation. `options.extensions` gives `x-extensible-enum` enum semantics: its values are compared as a set (`enumMappingResolver`), an added value is non-breaking and a removed one is breaking. The built-in descriptions name each value and the extension, no description hook is needed. Without these options both diffs would be annotations.",
    before: petsApi(`    get:
      parameters:
        - name: kind
          in: query
          schema:
            type: string
            x-extensible-enum: [dog, cat, bird]
        - name: color
          in: query
          schema:
            type: string
            x-extensible-enum: [red]
      responses:
        "200":
          description: Pets
`),
    after: petsApi(`    get:
      parameters:
        - name: kind
          in: query
          schema:
            type: string
            x-extensible-enum: [dog, cat]
        - name: color
          in: query
          schema:
            type: string
            x-extensible-enum: [red, blue]
      responses:
        "200":
          description: Pets
`),
    options: {
      extensions: {
        "/x-extensible-enum": {
          compare: undefined,
          mapping: enumMappingResolver,
          "/*": { $: [nonBreaking, breaking, breaking] },
        },
      },
    },
    optionsCode: `import { apiCompare, breaking, enumMappingResolver, nonBreaking } from "api-smart-diff"

apiCompare(before, after, {
  extensions: {
    "/x-extensible-enum": {
      compare: undefined,           // walk the value with the child rules below
      mapping: enumMappingResolver, // values are compared as a set
      "/*": { $: [nonBreaking, breaking, breaking] },
    },
  },
})`,
    expected: [
      {
        type: "breaking",
        action: "remove",
        path: "/paths/~1pets/get/parameters/0/schema/x-extensible-enum/2",
        scope: "request",
      },
      {
        type: "non-breaking",
        action: "add",
        path: "/paths/~1pets/get/parameters/1/schema/x-extensible-enum/1",
        scope: "request",
      },
    ],
  },
  {
    id: "custom-extension-breaking",
    title: "A breaking extension",
    spec: "openapi",
    group: "Custom rules",
    summary:
      "An organization that treats its `x-internal` flag as part of the contract classifies every change of it as breaking with a custom rule. Other extensions stay annotations.",
    before: petsApi(`    get:
      x-owner: team-a
      responses:
        "200":
          description: Pets
`),
    after: petsApi(`    get:
      x-internal: true
      x-owner: team-b
      responses:
        "200":
          description: Pets
`),
    options: { extensions: { "/x-internal": { $: allBreaking } } },
    optionsCode: `import { allBreaking, apiCompare } from "api-smart-diff"

apiCompare(before, after, {
  extensions: { "/x-internal": { $: allBreaking } },
})`,
    expected: [
      { type: "annotation", action: "replace", path: "/paths/~1pets/get/x-owner", scope: "root" },
      { type: "breaking", action: "add", path: "/paths/~1pets/get/x-internal", scope: "root" },
    ],
  },
]

export const exampleById = (id: string): DiffExample => {
  const found = EXAMPLES.find((item) => item.id === id)
  if (!found) {
    throw new Error(`Unknown example: ${id}`)
  }
  return found
}

/** The heading id VitePress gives the section of an example (its title) */
export const exampleSlug = (title: string): string =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
