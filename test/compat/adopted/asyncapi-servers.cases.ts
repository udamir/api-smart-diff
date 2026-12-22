// Adopted cases, asyncapi-servers: 11 asd-authored cases covering 11 original tests of other diff tools
// (asyncapi-diff 2, fork 1, libasyncapi 8); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-ASYNCAPI-SERVERS-001",
    title: "`name` of servers.amber from `amber` to `amber-birch` (+1 more)",
    covers: ["cmx:asyncapi-diff:test/generateDiff.spec.ts::Diff Check diff output with local inputs"],
    notes: ["ISSUE-458"],
    docs: [
      { servers: { amber: { name: "amber", enum: [1, 2, 3] } } },
      { servers: { amber: { name: "amber-birch", enum: [1, 2] } } },
    ],
    expect: [
      ["servers/amber/name", "replace", "U", 1],
      ["servers/amber/enum/2", "remove", "U", 1],
    ],
  },
  {
    id: "AD-ASYNCAPI-SERVERS-002",
    title: "item [1] `2` from variables.birch.enum in server `amber`",
    covers: ["cmx:asyncapi-diff:test/main.spec.ts::main function checks output with array changes"],
    notes: ["CONV-server-variable-annotation"],
    docs: [
      { asyncapi: "2.1.0", servers: { amber: { variables: { birch: { enum: [1, 2] } } } } },
      { asyncapi: "2.1.0", servers: { amber: { variables: { birch: { enum: [1] } } } } },
    ],
    expect: [["servers/amber/variables/birch/enum/1", "remove", "A", 1]],
  },
  {
    id: "AD-ASYNCAPI-SERVERS-003",
    title: "`host` of server `amber` from `birch.host` to `birch.ember`",
    covers: [
      "cmx:fork:test/asyncapi.firstReferenceKeyMapping.test.ts::servers mapped by key modified server content with order swapped generates only replace diffs",
    ],
    notes: ["RC-harness-fork-only-options-or-partial-assertion"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: { amber: { host: "birch.host", protocol: "amqp" } },
        channels: { cedar: {} },
        operations: { delta: { action: "send", channel: { $ref: "#/channels/cedar" } } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: { amber: { host: "birch.ember", protocol: "amqp" } },
        channels: { cedar: {} },
        operations: { delta: { action: "send", channel: { $ref: "#/channels/cedar" } } },
      },
    ],
    expect: [["servers/amber/host", "replace", "A", 1]],
  },
  {
    id: "AD-ASYNCAPI-SERVERS-004",
    title: '`default` of variables.v in server `s` from `"8080"` to `"9090"`',
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareServerVariables_DefaultModifiedBreaking"],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: { s: { host: "{v}.example.amber", protocol: "kafka", variables: { v: { default: "8080" } } } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: { s: { host: "{v}.example.amber", protocol: "kafka", variables: { v: { default: "9090" } } } },
      },
    ],
    expect: [["servers/s/variables/v/default", "replace", "A", 1]],
  },
  {
    id: "AD-ASYNCAPI-SERVERS-005",
    title: 'item [1] `"9090"` from variables.v.enum in server `s`',
    covers: [
      "cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareServerVariables_EnumEntryRemovedBreaking",
    ],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: {
          s: {
            host: "{v}.example.amber",
            protocol: "kafka",
            variables: { v: { default: "8080", enum: ["8080", "9090"] } },
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: {
          s: { host: "{v}.example.amber", protocol: "kafka", variables: { v: { default: "8080", enum: ["8080"] } } },
        },
      },
    ],
    expect: [["servers/s/variables/v/enum/1", "remove", "A", 1]],
  },
  {
    id: "AD-ASYNCAPI-SERVERS-006",
    title: 'item [0] `"9090"` of variables.v.examples in server `s` from `"8080"` to `"9090"`',
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareServerVariables_ExamplesNotBreaking"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: {
          s: {
            host: "{v}.example.amber",
            protocol: "kafka",
            variables: { v: { default: "8080", examples: ["8080"] } },
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: {
          s: {
            host: "{v}.example.amber",
            protocol: "kafka",
            variables: { v: { default: "8080", examples: ["9090"] } },
          },
        },
      },
    ],
    expect: [["servers/s/variables/v/examples/0", "replace", "A", 1]],
  },
  {
    id: "AD-ASYNCAPI-SERVERS-007",
    title: "no change",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareServerVariables_IdenticalAndNil#1"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: { s: { host: "{v}.example.amber", protocol: "kafka", variables: {} } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: { s: { host: "{v}.example.amber", protocol: "kafka", variables: {} } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-ASYNCAPI-SERVERS-008",
    title: "`protocol` of server `s` from `kafka` to `mqtt`",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareServers_ProtocolModifiedBreaking"],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: { s: { host: "example.amber", protocol: "kafka" } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: { s: { host: "example.amber", protocol: "mqtt" } },
      },
    ],
    expect: [["servers/s/protocol", "replace", "A", 1]],
  },
  {
    id: "AD-ASYNCAPI-SERVERS-009",
    title: "tag `cedar` to server `s`",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareServers_TagAddedAndRemoved#1"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: { s: { host: "example.amber", protocol: "kafka", tags: [{ name: "birch" }] } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: {
          s: {
            host: "example.amber",
            protocol: "kafka",
            tags: [{ name: "birch" }, { name: "cedar", description: "Text 2" }],
          },
        },
      },
    ],
    expect: [["servers/s/tags/1", "add", "A", 1]],
  },
  {
    id: "AD-ASYNCAPI-SERVERS-010",
    title: "tag `cedar` from server `s`",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareServers_TagAddedAndRemoved#2"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: {
          s: {
            host: "example.amber",
            protocol: "kafka",
            tags: [{ name: "birch" }, { name: "cedar", description: "Text 2" }],
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: { s: { host: "example.amber", protocol: "kafka", tags: [{ name: "birch" }] } },
      },
    ],
    expect: [["servers/s/tags/1", "remove", "A", 1]],
  },
  {
    id: "AD-ASYNCAPI-SERVERS-011",
    title: "`description` of tag `birch` of server `s` from `cedar` to `delta`",
    covers: [
      "cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareServers_TagDescriptionModifiedIsGranular",
    ],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: { s: { host: "example.amber", protocol: "kafka", tags: [{ name: "birch", description: "cedar" }] } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: { s: { host: "example.amber", protocol: "kafka", tags: [{ name: "birch", description: "delta" }] } },
      },
    ],
    expect: [["servers/s/tags/0/description", "replace", "A", 1]],
  },
]
