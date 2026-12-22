// Adopted cases, asyncapi-components: 1 asd-authored cases covering 2 original tests of other diff tools
// (fork 2); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-ASYNCAPI-COMPONENTS-001",
    title: "type definition from `string` to `integer` in message payload of channel `amber` (+7 more)",
    covers: [
      "cmx:fork:test/asyncapi.diff.test.ts::AsyncAPI diff — combiner matching by ref origin detects type swap in oneOf message payload branches referenced by name",
      "cmx:fork:test/asyncapi.diff.test.ts::AsyncAPI diff — combiner matching by ref origin keeps ref-origin matching when after oneOf message payload branches are reordered",
    ],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: {
          amber: {
            messages: {
              birch: {
                payload: { oneOf: [{ $ref: "#/components/schemas/Cedar" }, { $ref: "#/components/schemas/Delta" }] },
              },
            },
          },
          fable: {
            messages: {
              garnet: {
                payload: { oneOf: [{ $ref: "#/components/schemas/Harbor" }, { $ref: "#/components/schemas/Indigo" }] },
              },
            },
          },
        },
        operations: {
          ember: { action: "send", channel: { $ref: "#/channels/amber" } },
          jasper: { action: "send", channel: { $ref: "#/channels/fable" } },
        },
        components: {
          schemas: {
            Cedar: { type: "string" },
            Delta: { type: "integer" },
            Harbor: { type: "string" },
            Indigo: { type: "integer" },
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: {
          amber: {
            messages: {
              birch: {
                payload: { oneOf: [{ $ref: "#/components/schemas/Cedar" }, { $ref: "#/components/schemas/Delta" }] },
              },
            },
          },
          fable: {
            messages: {
              garnet: {
                payload: { oneOf: [{ $ref: "#/components/schemas/Indigo" }, { $ref: "#/components/schemas/Harbor" }] },
              },
            },
          },
        },
        operations: {
          ember: { action: "send", channel: { $ref: "#/channels/amber" } },
          jasper: { action: "send", channel: { $ref: "#/channels/fable" } },
        },
        components: {
          schemas: {
            Cedar: { type: "integer" },
            Delta: { type: "string" },
            Harbor: { type: "integer" },
            Indigo: { type: "string" },
          },
        },
      },
    ],
    expect: [
      ["channels/amber/messages/birch/payload/oneOf/0/type", "replace", "B", 1],
      ["channels/amber/messages/birch/payload/oneOf/1/type", "replace", "B", 1],
      ["channels/fable/messages/garnet/payload/oneOf/1/type", "replace", "B", 1],
      ["channels/fable/messages/garnet/payload/oneOf/0/type", "replace", "B", 1],
      ["components/schemas/Cedar/type", "replace", "B", 1],
      ["components/schemas/Delta/type", "replace", "B", 1],
      ["components/schemas/Harbor/type", "replace", "B", 1],
      ["components/schemas/Indigo/type", "replace", "B", 1],
    ],
  },
]
