// Adopted cases, asyncapi-channels: 21 asd-authored cases covering 33 original tests of other diff tools
// (asyncapi-diff 3, fork 2, libasyncapi 27, openapi-changes 1); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-ASYNCAPI-CHANNELS-001",
    title: "`version` of document info from `1.0.0` to `1.1.0` (+2 more)",
    covers: [
      "cmx:asyncapi-diff:test/main.spec.ts::main function runs the diff function for spec v2",
      "cmx:asyncapi-diff:test/main.spec.ts::main function runs the diff function with overrided changes",
    ],
    docs: [
      {
        asyncapi: "2.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { amber: { publish: { message: { $ref: "#/components/messages/birch" } } } },
        components: {
          messages: {
            birch: { traits: [{ $ref: "#/components/messageTraits/cedar" }] },
            delta: { traits: [{ $ref: "#/components/messageTraits/cedar" }] },
          },
          messageTraits: { cedar: { "x-ember-cedar": "Text 2" } },
        },
      },
      {
        asyncapi: "2.0.0",
        info: { title: "Text 1", version: "1.1.0" },
        channels: { fable: { publish: { message: { $ref: "#/components/messages/birch" } } } },
        components: {
          messages: {
            birch: { traits: [{ $ref: "#/components/messageTraits/cedar" }] },
            delta: { traits: [{ $ref: "#/components/messageTraits/cedar" }] },
          },
          messageTraits: { cedar: { "x-ember-cedar": "Text 2" } },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["channels/amber", "remove", "B", 1],
      ["channels/fable", "add", "N", 1],
    ],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-002",
    title: "`name` of contact in document info from `Amber` to `Raven` (+4 more)",
    covers: ["cmx:asyncapi-diff:test/main.spec.ts::main function runs the diff function for spec v3"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0", contact: { name: "Amber" } },
        servers: { birch: { host: "cedar.in.delta.ember:5672", protocol: "amqp", protocolVersion: "1.0" } },
        channels: { user: { address: "fable.{userId}" } },
        operations: { garnet: { action: "send", description: "Text 2", channel: { $ref: "#/channels/user" } } },
        components: {
          schemas: { Harbor: { schemaFormat: "application/indigo.jasper.kestrel+json;version=1.9.0" } },
          servers: {
            lagoon: {
              host: "{maple}.in.delta.ember",
              protocol: "amqp",
              variables: {},
              security: [{ $ref: "#/components/securitySchemes/nectar" }],
            },
          },
          operations: {
            garnet: {
              action: "send",
              channel: { $ref: "#/channels/user" },
              bindings: { $ref: "#/components/operationBindings/onyx" },
              traits: [{ $ref: "#/components/operationTraits/pepper" }],
              reply: { $ref: "#/components/replies/quartz" },
            },
          },
          replies: { quartz: {} },
          securitySchemes: { nectar: { type: "oauth2", flows: {} } },
          operationTraits: { pepper: { bindings: {} } },
          operationBindings: { onyx: {} },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0", contact: { name: "Raven" } },
        servers: { birch: { host: "cedar.in.delta.ember:5673", protocol: "amqp", protocolVersion: "1.1" } },
        channels: { user: { address: "fable.{userid}" } },
        operations: { garnet: { action: "send", description: "Text 3", channel: { $ref: "#/channels/user" } } },
        components: {
          schemas: { Harbor: { schemaFormat: "application/indigo.jasper.kestrel+json;version=1.9.0" } },
          servers: {
            lagoon: {
              host: "{maple}.in.delta.ember",
              protocol: "amqp",
              variables: {},
              security: [{ $ref: "#/components/securitySchemes/nectar" }],
            },
          },
          operations: {
            garnet: {
              action: "send",
              channel: { $ref: "#/channels/user" },
              bindings: { $ref: "#/components/operationBindings/onyx" },
              traits: [{ $ref: "#/components/operationTraits/pepper" }],
              reply: { $ref: "#/components/replies/quartz" },
            },
          },
          replies: { quartz: {} },
          securitySchemes: { nectar: { type: "oauth2", flows: {} } },
          operationTraits: { pepper: { bindings: {} } },
          operationBindings: { onyx: {} },
        },
      },
    ],
    expect: [
      ["info/contact/name", "replace", "A", 1],
      ["servers/birch/host", "replace", "A", 1],
      ["servers/birch/protocolVersion", "replace", "A", 1],
      ["channels/user/address", "replace", "B", 1],
      ["operations/garnet/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-003",
    title: "`host` of server `amber` from `birch` to `birch.ember` (+1 more)",
    covers: [
      "cmx:fork:test/asyncapi.firstReferenceKeyMapping.test.ts::servers mapped by key add server, modify existing server",
    ],
    notes: ["RC-harness-fork-only-options-or-partial-assertion"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: { amber: { host: "birch", protocol: "amqp" } },
        channels: { cedar: { servers: [] } },
        operations: { delta: { action: "send", channel: { $ref: "#/channels/cedar" } } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: { amber: { host: "birch.ember", protocol: "amqp" } },
        channels: { cedar: { servers: [{ $ref: "#/servers/fable" }] } },
        operations: { delta: { action: "send", channel: { $ref: "#/channels/cedar" } } },
      },
    ],
    expect: [
      ["servers/amber/host", "replace", "A", 1],
      ["channels/cedar/servers/0", "add", "A", 1],
    ],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-004",
    title: "`host` of server `amber` from `birch` to `birch.fable` (+1 more)",
    covers: [
      "cmx:fork:test/asyncapi.firstReferenceKeyMapping.test.ts::servers mapped by key remove server, modify remaining server",
    ],
    notes: ["RC-harness-fork-only-options-or-partial-assertion"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: { amber: { host: "birch", protocol: "amqp" } },
        channels: { cedar: { servers: [{ $ref: "#/servers/delta" }] } },
        operations: { ember: { action: "send", channel: { $ref: "#/channels/cedar" } } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: { amber: { host: "birch.fable", protocol: "amqp" } },
        channels: { cedar: { servers: [] } },
        operations: { ember: { action: "send", channel: { $ref: "#/channels/cedar" } } },
      },
    ],
    expect: [
      ["servers/amber/host", "replace", "A", 1],
      ["channels/cedar/servers/0", "remove", "A", 1],
    ],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-005",
    title: "`address` of channel `c` from `/amber` to `/birch` (+2 more)",
    covers: [
      "cmx:libasyncapi:what-changed/model/channel_test.go::TestCompareChannels_AddressStateTransitions#1",
      "cmx:openapi-changes:cmd/asyncapi_test.go::TestAsyncAPIRulesAreScoped",
    ],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { address: "/amber" }, cedar: { address: "cedar.delta" }, fable: { address: "fable.delta" } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { address: "/birch" }, cedar: { address: "cedar.ember" }, fable: { address: "fable.ember" } },
      },
    ],
    expect: [
      ["channels/c/address", "replace", "B", 1],
      ["channels/cedar/address", "replace", "B", 1],
      ["channels/fable/address", "replace", "B", 1],
    ],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-006",
    title: "`address` `/amber` to channel `c`",
    covers: ["cmx:libasyncapi:what-changed/model/channel_test.go::TestCompareChannels_AddressStateTransitions#2"],
    notes: ["RC-conv-async-channel-address"],
    docs: [
      { asyncapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" }, channels: { c: {} } },
      { asyncapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" }, channels: { c: { address: "/amber" } } },
    ],
    expect: [["channels/c/address", "add", "N", 1]],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-007",
    title: "`address` `/amber` from channel `c`",
    covers: ["cmx:libasyncapi:what-changed/model/channel_test.go::TestCompareChannels_AddressStateTransitions#3"],
    docs: [
      { asyncapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" }, channels: { c: { address: "/amber" } } },
      { asyncapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" }, channels: { c: {} } },
    ],
    expect: [["channels/c/address", "remove", "B", 1]],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-008",
    title: "`address` of channel `c` from `null` to `/amber`",
    covers: ["cmx:libasyncapi:what-changed/model/channel_test.go::TestCompareChannels_AddressStateTransitions#4"],
    notes: ["RC-conv-async-channel-address"],
    docs: [
      { asyncapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" }, channels: { c: { address: null } } },
      { asyncapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" }, channels: { c: { address: "/amber" } } },
    ],
    expect: [["channels/c/address", "replace", "N", 1]],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-009",
    title: "`address` of channel `c` from `/amber` to `null`",
    covers: ["cmx:libasyncapi:what-changed/model/channel_test.go::TestCompareChannels_AddressStateTransitions#5"],
    docs: [
      { asyncapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" }, channels: { c: { address: "/amber" } } },
      { asyncapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" }, channels: { c: { address: null } } },
    ],
    expect: [["channels/c/address", "replace", "B", 1]],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-010",
    title: "`address` `null` to channel `c`",
    covers: ["cmx:libasyncapi:what-changed/model/channel_test.go::TestCompareChannels_AddressStateTransitions#6"],
    notes: ["RC-conv-async-channel-address"],
    docs: [
      { asyncapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" }, channels: { c: {} } },
      { asyncapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" }, channels: { c: { address: null } } },
    ],
    expect: [["channels/c/address", "add", "A", 1]],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-011",
    title: "`address` `null` from channel `c`",
    covers: ["cmx:libasyncapi:what-changed/model/channel_test.go::TestCompareChannels_AddressStateTransitions#7"],
    notes: ["RC-conv-async-channel-address"],
    docs: [
      { asyncapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" }, channels: { c: { address: null } } },
      { asyncapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" }, channels: { c: {} } },
    ],
    expect: [["channels/c/address", "remove", "A", 1]],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-012",
    title: "no change",
    covers: [
      "cmx:libasyncapi:what-changed/model/channel_test.go::TestCompareChannels_AddressStateTransitions#8",
      "cmx:libasyncapi:what-changed/model/channel_test.go::TestCompareChannels_AddressStateTransitions#9",
      "cmx:libasyncapi:what-changed/model/contact_license_test.go::TestCompareContact#2",
      "cmx:libasyncapi:what-changed/model/contact_license_test.go::TestCompareLicense#2",
      "cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareCorrelationID_IdenticalAndNil#1",
      "cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareExternalDocs_IdenticalAndNil#1",
      "cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareOAuthFlow_IdenticalAndNil#1",
      "cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareOAuthFlows_IdenticalAndNil#1",
      "cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareParameters_IdenticalAndNil#1",
      "cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareSecuritySchemes_IdenticalAndNil#1",
      "cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareServers_IdenticalAndNil#1",
    ],
    docs: [
      { asyncapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" } },
      { asyncapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" } },
    ],
    expect: [],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-013",
    title: "item [1] `birch` to servers in channel `c`",
    covers: ["cmx:libasyncapi:what-changed/model/channel_test.go::TestCompareChannels_ServerRefAddedAndRemoved#1"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { servers: [{ $ref: "#/servers/amber" }] } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { servers: [{ $ref: "#/servers/amber" }, { $ref: "#/servers/birch" }] } },
      },
    ],
    expect: [["channels/c/servers/1", "add", "A", 1]],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-014",
    title: "item [1] `birch` from servers in channel `c`",
    covers: ["cmx:libasyncapi:what-changed/model/channel_test.go::TestCompareChannels_ServerRefAddedAndRemoved#2"],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { servers: [{ $ref: "#/servers/amber" }, { $ref: "#/servers/birch" }] } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { servers: [{ $ref: "#/servers/amber" }] } },
      },
    ],
    expect: [["channels/c/servers/1", "remove", "A", 1]],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-015",
    title: "item [0] `amber` from servers in channel `c` (+1 more)",
    covers: ["cmx:libasyncapi:what-changed/model/channel_test.go::TestCompareChannels_ServerRefSwapDetected"],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { servers: [{ $ref: "#/servers/amber" }] } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { servers: [{ $ref: "#/servers/birch" }] } },
      },
    ],
    expect: [
      ["channels/c/servers/0", "remove", "A", 1],
      ["channels/c/servers/0", "add", "A", 1],
    ],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-016",
    title: "`description` of parameters.p in channel `c` from `Text 2` to `Text 3`",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareParameters_DescriptionNotBreaking"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { parameters: { p: { description: "Text 2" } } } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { parameters: { p: { description: "Text 3" } } } },
      },
    ],
    expect: [["channels/c/parameters/p/description", "replace", "A", 1]],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-017",
    title: "item [1] `delta-ember` of parameters.p.enum in channel `c` from `amber-cedar` to `delta-ember`",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareParameters_EnumAddedAndRemoved"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { parameters: { p: { enum: ["amber-birch", "amber-cedar"] } } } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { parameters: { p: { enum: ["amber-birch", "delta-ember"] } } } },
      },
    ],
    expect: [["channels/c/parameters/p/enum/1", "replace", "B", 1]],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-018",
    title: "`location` of parameters.p in channel `c` from `$message.payload#/amber` to `$message.payload#/birch`",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareParameters_LocationModified"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { parameters: { p: { location: "$message.payload#/amber" } } } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { parameters: { p: { location: "$message.payload#/birch" } } } },
      },
    ],
    expect: [["channels/c/parameters/p/location", "replace", "B", 1]],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-019",
    title: "tag `amber` to channel `c`",
    covers: [
      "cmx:libasyncapi:what-changed/model/tags_duplicates_test.go::TestCompareTagSlices_DuplicateAdditionIsReported",
    ],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { tags: [{ name: "amber" }] } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { tags: [{ name: "amber" }, { name: "amber" }] } },
      },
    ],
    expect: [["channels/c/tags/1", "add", "A", 1]],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-020",
    title: "tag `amber` from channel `c` (+1 more)",
    covers: [
      "cmx:libasyncapi:what-changed/model/tags_duplicates_test.go::TestCompareTagSlices_DuplicateAndUnnamedRemovalIsReported",
    ],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { tags: [{ name: "amber" }, { name: "amber" }, {}, { description: "Text 2" }] } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { tags: [{ name: "amber" }, {}] } },
      },
    ],
    expect: [
      ["channels/c/tags/1", "remove", "A", 1],
      ["channels/c/tags/3", "remove", "A", 1],
    ],
  },
  {
    id: "AD-ASYNCAPI-CHANNELS-021",
    title: "`description` of tag `amber` of channel `c` from `birch` to `Text 2`",
    covers: [
      "cmx:libasyncapi:what-changed/model/tags_duplicates_test.go::TestCompareTagSlices_DuplicateModificationIsNotCollapsed",
    ],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { tags: [{ name: "amber", description: "birch" }] } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { tags: [{ name: "amber", description: "Text 2" }] } },
      },
    ],
    expect: [["channels/c/tags/0/description", "replace", "A", 1]],
  },
]
