// Adopted cases, asyncapi-operations: 9 asd-authored cases covering 14 original tests of other diff tools
// (fork 5, libasyncapi 9); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-ASYNCAPI-OPERATIONS-001",
    title: "operation `raven` (+6 more)",
    covers: [
      "cmx:fork:test/asyncapi.diff.test.ts::AsyncAPI diff — whole operations classifies adding a receive operation as non-breaking",
      "cmx:fork:test/asyncapi.diff.test.ts::AsyncAPI diff — whole operations classifies adding a send operation as non-breaking",
      "cmx:fork:test/asyncapi.firstReferenceKeyMapping.test.ts::operations mapped by key add operation, modify existing operation",
      "cmx:fork:test/asyncapi.firstReferenceKeyMapping.test.ts::operations mapped by key modified operation combined with changing operations order generates only replace diffs",
      "cmx:fork:test/asyncapi.firstReferenceKeyMapping.test.ts::operations mapped by key remove operation, modify remaining operation",
      "cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareOperationReplyAddress_IdenticalAndNil#1",
    ],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { amber: {}, ember: {}, indigo: {}, maple: {}, pepper: {}, c: {} },
        operations: {
          birch: { action: "send", channel: { $ref: "#/channels/amber" } },
          fable: { action: "send", channel: { $ref: "#/channels/ember" } },
          jasper: { action: "send", channel: { $ref: "#/channels/indigo" } },
          nectar: { action: "send", channel: { $ref: "#/channels/maple" } },
          onyx: { action: "send", channel: { $ref: "#/channels/maple" } },
          quartz: { action: "send", channel: { $ref: "#/channels/pepper" } },
          raven: {
            action: "send",
            channel: { $ref: "#/channels/pepper" },
            messages: [{ $ref: "#/channels/pepper/messages/Saffron" }],
          },
          o: { action: "send", channel: { $ref: "#/channels/c" }, reply: {} },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { amber: {}, ember: {}, indigo: {}, maple: {}, pepper: {}, c: {} },
        operations: {
          birch: { action: "send", channel: { $ref: "#/channels/amber" } },
          cedar: {
            action: "receive",
            channel: { $ref: "#/channels/amber" },
            messages: [{ $ref: "#/channels/amber/messages/delta" }],
          },
          fable: { action: "send", channel: { $ref: "#/channels/ember" } },
          garnet: {
            action: "send",
            channel: { $ref: "#/channels/ember" },
            messages: [{ $ref: "#/channels/ember/messages/harbor" }],
          },
          jasper: { action: "send", channel: { $ref: "#/channels/indigo" }, description: "Text 2" },
          kestrel: {
            action: "send",
            channel: { $ref: "#/channels/indigo" },
            messages: [{ $ref: "#/channels/indigo/messages/Lagoon" }],
          },
          nectar: { action: "send", channel: { $ref: "#/channels/maple" } },
          onyx: { action: "send", channel: { $ref: "#/channels/maple" }, description: "Text 2" },
          quartz: { action: "send", channel: { $ref: "#/channels/pepper" }, description: "Text 2" },
          o: { action: "send", channel: { $ref: "#/channels/c" }, reply: {} },
        },
      },
    ],
    expect: [
      ["operations/raven", "remove", "B", 1],
      ["operations/jasper/description", "add", "A", 1],
      ["operations/onyx/description", "add", "A", 1],
      ["operations/quartz/description", "add", "A", 1],
      ["operations/cedar", "add", "N", 1],
      ["operations/garnet", "add", "N", 1],
      ["operations/kestrel", "add", "N", 1],
    ],
  },
  {
    id: "AD-ASYNCAPI-OPERATIONS-002",
    title: "`location` of address in reply of operation `o` from `$message.header#/amber` to `$message.header#/birch`",
    covers: [
      "cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareOperationReplyAddress_LocationModifiedBreaking",
    ],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: {} },
        operations: {
          o: {
            action: "send",
            channel: { $ref: "#/channels/c" },
            reply: { address: { location: "$message.header#/amber" } },
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: {} },
        operations: {
          o: {
            action: "send",
            channel: { $ref: "#/channels/c" },
            reply: { address: { location: "$message.header#/birch" } },
          },
        },
      },
    ],
    expect: [["operations/o/reply/address/location", "replace", "B", 1]],
  },
  {
    id: "AD-ASYNCAPI-OPERATIONS-003",
    title: "`location` of address in reply of operation `o` from `$message.header#/amber` to `$message.header#/birch`",
    covers: [
      "cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareOperationReply_AddressLocationChangeIsGranular",
    ],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: {} },
        operations: {
          o: {
            action: "send",
            channel: { $ref: "#/channels/c" },
            reply: { address: { location: "$message.header#/amber" }, channel: { $ref: "#/channels/x" } },
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: {} },
        operations: {
          o: {
            action: "send",
            channel: { $ref: "#/channels/c" },
            reply: { address: { location: "$message.header#/birch" }, channel: { $ref: "#/channels/x" } },
          },
        },
      },
    ],
    expect: [["operations/o/reply/address/location", "replace", "B", 1]],
  },
  {
    id: "AD-ASYNCAPI-OPERATIONS-004",
    title: "`$ref` of channel in reply of operation `o` from `#/channels/x` to `#/channels/y`",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareOperationReply_ChannelRefSwapped"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: {} },
        operations: {
          o: { action: "send", channel: { $ref: "#/channels/c" }, reply: { channel: { $ref: "#/channels/x" } } },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: {} },
        operations: {
          o: { action: "send", channel: { $ref: "#/channels/c" }, reply: { channel: { $ref: "#/channels/y" } } },
        },
      },
    ],
    expect: [["operations/o/reply/channel/$ref", "replace", "B", 1]],
  },
  {
    id: "AD-ASYNCAPI-OPERATIONS-005",
    title: "no change",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareOperationReply_IdenticalAndNil#1"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: {} },
        operations: {
          o: { action: "send", channel: { $ref: "#/channels/c" }, reply: { channel: { $ref: "#/channels/x" } } },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: {} },
        operations: {
          o: { action: "send", channel: { $ref: "#/channels/c" }, reply: { channel: { $ref: "#/channels/x" } } },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-ASYNCAPI-OPERATIONS-006",
    title: "item [1] `b` to messages in reply of operation `o`",
    covers: [
      "cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareOperationReply_MessagesRefAddedAndRemoved#1",
    ],
    notes: ["RC-tool-libasyncapi-coarse-breaking"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: {} },
        operations: {
          o: {
            action: "send",
            channel: { $ref: "#/channels/c" },
            reply: { channel: { $ref: "#/channels/x" }, messages: [{ $ref: "#/messages/a" }] },
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: {} },
        operations: {
          o: {
            action: "send",
            channel: { $ref: "#/channels/c" },
            reply: {
              channel: { $ref: "#/channels/x" },
              messages: [{ $ref: "#/messages/a" }, { $ref: "#/messages/b" }],
            },
          },
        },
      },
    ],
    expect: [["operations/o/reply/messages/1", "add", "N", 1]],
  },
  {
    id: "AD-ASYNCAPI-OPERATIONS-007",
    title: "item [1] `b` from messages in reply of operation `o`",
    covers: [
      "cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareOperationReply_MessagesRefAddedAndRemoved#2",
    ],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: {} },
        operations: {
          o: {
            action: "send",
            channel: { $ref: "#/channels/c" },
            reply: {
              channel: { $ref: "#/channels/x" },
              messages: [{ $ref: "#/messages/a" }, { $ref: "#/messages/b" }],
            },
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: {} },
        operations: {
          o: {
            action: "send",
            channel: { $ref: "#/channels/c" },
            reply: { channel: { $ref: "#/channels/x" }, messages: [{ $ref: "#/messages/a" }] },
          },
        },
      },
    ],
    expect: [["operations/o/reply/messages/1", "remove", "B", 1]],
  },
  {
    id: "AD-ASYNCAPI-OPERATIONS-008",
    title: "no change",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareOperationTraits_IdenticalAndNil#1"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: {} },
        operations: { o: { action: "send", channel: { $ref: "#/channels/c" }, traits: [{}] } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: {} },
        operations: { o: { action: "send", channel: { $ref: "#/channels/c" }, traits: [{}] } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-ASYNCAPI-OPERATIONS-009",
    title: "`title` of traits[0] in operation `o` from `Text 2` to `Text 4` (+1 more)",
    covers: [
      "cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareOperationTraits_InformationalChangesNotBreaking",
    ],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: {} },
        operations: {
          o: {
            action: "send",
            channel: { $ref: "#/channels/c" },
            traits: [{ title: "Text 2", description: "Text 3" }],
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: {} },
        operations: {
          o: {
            action: "send",
            channel: { $ref: "#/channels/c" },
            traits: [{ title: "Text 4", description: "Text 5" }],
          },
        },
      },
    ],
    expect: [
      ["operations/o/traits/0/title", "replace", "A", 1],
      ["operations/o/traits/0/description", "replace", "A", 1],
    ],
  },
]
