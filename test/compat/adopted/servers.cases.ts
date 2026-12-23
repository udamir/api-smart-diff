// Adopted cases, servers: 22 asd-authored cases covering 42 original tests of other diff tools
// (compat-suites 15, criteo-comparator 1, fork 2, libopenapi 21, oasdiff 3); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-SERVERS-001",
    title: 'API version from `"1.0"` to `"2.0"` (+3 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(server_no_longer_supported)"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0" },
        servers: [
          { url: "https://amber.birch-server.cedar/delta", description: "Text 2" },
          { url: "https://ember.birch-server.cedar/delta", description: "Text 3" },
          { url: "https://fable.birch-server.cedar/delta", description: "Text 4" },
        ],
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "2.0" },
        servers: [{ url: "https://amber.birch-server.cedar/delta" }],
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["servers/1", "remove", "A", 1],
      ["servers/2", "remove", "A", 1],
      ["servers/0/description", "remove", "A", 1],
    ],
  },
  {
    id: "AD-SERVERS-002",
    title:
      "server URL from `http://amber-server:1111` to `http://amber-server.cedar-delta-ember-fable.garnet.harbor:1111`",
    covers: [
      "cmx:fork:test/bugs.test.ts::Real Data wildcard content schema media type in combination with specific media type",
    ],
    docs: [
      {
        openapi: "3.0.1",
        servers: [{ url: "http://amber-server:1111" }],
        paths: { "/birch": { get: { responses: { "200": { description: "Text 1", content: { "*/*": {} } } } } } },
      },
      {
        openapi: "3.0.1",
        servers: [{ url: "http://amber-server.cedar-delta-ember-fable.garnet.harbor:1111" }],
        paths: { "/birch": { get: { responses: { "200": { description: "Text 1", content: { "*/*": {} } } } } } },
      },
    ],
    expect: [["servers/0/url", "replace", "A", 1]],
  },
  {
    id: "AD-SERVERS-003",
    title: "servers `https://example.amber/birch/cedar` (+2 more)",
    covers: [
      "cmx:fork:test/openapi.pathAndMethodMapping.test.ts::Path and method mapping Should prioritize prefix specified in path item object servers to root servers",
    ],
    notes: ["RC-conv-server-prefix-path-matching"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        servers: [{ url: "https://example.amber/birch/cedar" }],
        paths: {
          "/delta": {
            servers: [{ url: "https://example.amber/birch/ember" }],
            get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/birch/ember/delta": { get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } } },
        },
      },
    ],
    expect: [
      ["servers", "remove", "A", 1],
      ["paths", "rename", "A", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["paths/~1birch~1ember~1delta/servers", "remove", "A", 1],
    ],
  },
  {
    id: "AD-SERVERS-004",
    title: "`description` `ember!` to server `https://amber.birch` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/document_test.go::TestCompareDocuments_OpenAPI_ModifyServers"],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      { openapi: 3.1, servers: [{ url: "https://amber.birch" }, { url: "https://cedar.delta" }] },
      {
        openapi: 3.1,
        servers: [{ url: "https://amber.birch", description: "ember!" }, { url: "https://fable.amber.birch" }],
      },
    ],
    expect: [
      ["servers/0/description", "add", "A", 1],
      ["servers/1/url", "replace", "A", 1],
    ],
  },
  {
    id: "AD-SERVERS-005",
    title: "server `https://cedar.example.birch`",
    covers: [
      "cmx:libopenapi:what-changed/model/document_test.go::TestCompareDocuments_OpenAPI_ServersAddedConfigurable#1",
      "cmx:libopenapi:what-changed/model/document_test.go::TestCompareDocuments_OpenAPI_ServersAddedConfigurable#2",
    ],
    notes: ["RC-harness-custom-rule-config"],
    docs: [
      { openapi: 3.1, servers: [{ url: "https://amber.example.birch" }] },
      { openapi: 3.1, servers: [{ url: "https://amber.example.birch" }, { url: "https://cedar.example.birch" }] },
    ],
    expect: [["servers/1", "add", "A", 1]],
  },
  {
    id: "AD-SERVERS-006",
    title: "server `https://cedar.example.birch`",
    covers: [
      "cmx:libopenapi:what-changed/model/document_test.go::TestCompareDocuments_OpenAPI_ServersConfigurable#1",
      "cmx:libopenapi:what-changed/model/document_test.go::TestCompareDocuments_OpenAPI_ServersConfigurable#2",
    ],
    notes: ["RC-harness-custom-rule-config"],
    docs: [
      { openapi: 3.1, servers: [{ url: "https://amber.example.birch" }, { url: "https://cedar.example.birch" }] },
      { openapi: 3.1, servers: [{ url: "https://amber.example.birch" }] },
    ],
    expect: [["servers/1", "remove", "A", 1]],
  },
  {
    id: "AD-SERVERS-007",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/server_test.go::TestCompareServers"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ url: "https://amber.birch", variables: { cedar: { enum: ["delta"], default: "delta" } } }],
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ url: "https://amber.birch", variables: { cedar: { enum: ["delta"], default: "delta" } } }],
      },
    ],
    expect: [],
  },
  {
    id: "AD-SERVERS-008",
    title: "item [2] `fable` to variables.cedar.enum in server `https://amber.birch` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/server_test.go::TestCompareServers_Added"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ url: "https://amber.birch", variables: { cedar: { enum: ["delta", "ember"], default: "delta" } } }],
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [
          {
            url: "https://amber.birch",
            description: "Text 2",
            variables: { cedar: { enum: ["delta", "ember", "fable"], default: "delta" } },
          },
        ],
      },
    ],
    expect: [
      ["servers/0/variables/cedar/enum/2", "add", "A", 1],
      ["servers/0/description", "add", "A", 1],
    ],
  },
  {
    id: "AD-SERVERS-009",
    title: "extension `x-delta` of server `https://amber.birch` (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/server_test.go::TestCompareServers_ExtensionAddedRemoved",
      "cmx:libopenapi:what-changed/model/server_test.go::TestCompareServers_Extensions",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ url: "https://amber.birch", "x-delta": "ember" }],
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ url: "https://amber.birch", "x-cedar": "value", "x-delta": "fable" }],
      },
    ],
    expect: [
      ["servers/0/x-delta", "replace", "A", 1],
      ["servers/0/x-cedar", "add", "A", 1],
    ],
  },
  {
    id: "AD-SERVERS-010",
    title: "server URL from `https://amber.birch` to `https://amber.birch/ember` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/server_test.go::TestCompareServers_Modified"],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [
          {
            url: "https://amber.birch",
            description: "Text 2",
            variables: { cedar: { enum: ["delta"], default: "delta" } },
          },
        ],
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [
          {
            url: "https://amber.birch/ember",
            description: "Text 3",
            variables: { cedar: { enum: ["delta"], default: "fable" } },
          },
        ],
      },
    ],
    expect: [
      ["servers/0/url", "replace", "A", 1],
      ["servers/0/description", "replace", "A", 1],
      ["servers/0/variables/cedar/default", "replace", "A", 1],
    ],
  },
  {
    id: "AD-SERVERS-011",
    title: "`name` `Text 2` to server `https://amber.example.birch`",
    covers: ["cmx:libopenapi:what-changed/model/server_test.go::TestCompareServers_NameAdded"],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ url: "https://amber.example.birch" }],
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ name: "Text 2", url: "https://amber.example.birch" }],
      },
    ],
    expect: [["servers/0/name", "add", "A", 1]],
  },
  {
    id: "AD-SERVERS-012",
    title: "server URL from `https://amber.example.birch` to `https://amber.example.birch/cedar` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/server_test.go::TestCompareServers_NameAndOtherChanges"],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ url: "https://amber.example.birch", description: "Text 2" }],
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ name: "Text 3", url: "https://amber.example.birch/cedar", description: "Text 4" }],
      },
    ],
    expect: [
      ["servers/0/url", "replace", "A", 1],
      ["servers/0/description", "replace", "A", 1],
      ["servers/0/name", "add", "A", 1],
    ],
  },
  {
    id: "AD-SERVERS-013",
    title: "`name` of server `https://amber.example.birch` from `Text 2` to `Text 3`",
    covers: ["cmx:libopenapi:what-changed/model/server_test.go::TestCompareServers_NameModified"],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ name: "Text 2", url: "https://amber.example.birch" }],
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ name: "Text 3", url: "https://amber.example.birch" }],
      },
    ],
    expect: [["servers/0/name", "replace", "A", 1]],
  },
  {
    id: "AD-SERVERS-014",
    title: "`name` `Text 2` from server `https://amber.example.birch`",
    covers: ["cmx:libopenapi:what-changed/model/server_test.go::TestCompareServers_NameRemoved"],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ name: "Text 2", url: "https://amber.example.birch" }],
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ url: "https://amber.example.birch" }],
      },
    ],
    expect: [["servers/0/name", "remove", "A", 1]],
  },
  {
    id: "AD-SERVERS-015",
    title: "`description` `Text 2` from server `https://amber.birch` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/server_test.go::TestCompareServers_Removed"],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [
          {
            url: "https://amber.birch",
            description: "Text 2",
            variables: { cedar: { enum: ["delta", "ember", "fable"], default: "delta" } },
          },
        ],
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ url: "https://amber.birch", variables: { cedar: { enum: ["delta", "ember"], default: "delta" } } }],
      },
    ],
    expect: [
      ["servers/0/description", "remove", "A", 1],
      ["servers/0/variables/cedar/enum/2", "remove", "A", 1],
    ],
  },
  {
    id: "AD-SERVERS-016",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/server_variable_test.go::TestCompareServerVariables"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ url: "https://{v}.example.amber", variables: { v: { default: "birch", enum: ["cedar"] } } }],
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ url: "https://{v}.example.amber", variables: { v: { default: "birch", enum: ["cedar"] } } }],
      },
    ],
    expect: [],
  },
  {
    id: "AD-SERVERS-017",
    title: "`default` `cedar` to variables.v in server `https://{v}.example.amber`",
    covers: [
      "cmx:libopenapi:what-changed/model/server_variable_test.go::TestCompareServerVariables_Added",
      "cmx:libopenapi:what-changed/model/server_variable_test.go::TestCompareServerVariables_Removed",
    ],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ url: "https://{v}.example.amber", variables: { v: { enum: ["birch"] } } }],
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ url: "https://{v}.example.amber", variables: { v: { default: "cedar", enum: ["birch"] } } }],
      },
    ],
    expect: [["servers/0/variables/v/default", "add", "A", 1]],
  },
  {
    id: "AD-SERVERS-018",
    title: "item [1] `delta` to variables.v.enum in server `https://{v}.example.amber` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/server_variable_test.go::TestCompareServerVariables_EnumAddedEdgeCase"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ url: "https://{v}.example.amber", variables: { v: { default: "birch", enum: ["cedar"] } } }],
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [
          {
            url: "https://{v}.example.amber",
            variables: { v: { default: "birch", enum: ["cedar", "delta", "ember"] } },
          },
        ],
      },
    ],
    expect: [
      ["servers/0/variables/v/enum/1", "add", "A", 1],
      ["servers/0/variables/v/enum/2", "add", "A", 1],
    ],
  },
  {
    id: "AD-SERVERS-019",
    title: "item [1] `delta` from variables.v.enum in server `https://{v}.example.amber`",
    covers: ["cmx:libopenapi:what-changed/model/server_variable_test.go::TestCompareServerVariables_EnumRemoved"],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [
          { url: "https://{v}.example.amber", variables: { v: { default: "birch", enum: ["cedar", "delta"] } } },
        ],
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [{ url: "https://{v}.example.amber", variables: { v: { default: "birch", enum: ["cedar"] } } }],
      },
    ],
    expect: [["servers/0/variables/v/enum/1", "remove", "A", 1]],
  },
  {
    id: "AD-SERVERS-020",
    title: "item [2] `ember` to variables.v.enum in server `https://{v}.example.amber`",
    covers: ["cmx:libopenapi:what-changed/model/server_variable_test.go::TestCompareServerVariables_Modified"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [
          { url: "https://{v}.example.amber", variables: { v: { default: "birch", enum: ["cedar", "delta"] } } },
        ],
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        servers: [
          {
            url: "https://{v}.example.amber",
            variables: { v: { default: "birch", enum: ["cedar", "delta", "ember"] } },
          },
        ],
      },
    ],
    expect: [["servers/0/variables/v/enum/2", "add", "A", 1]],
  },
  {
    id: "AD-SERVERS-021",
    title: "extension `x-amber-birch` (+45 more)",
    covers: [
      "cmx:oasdiff:diff/diff_test.go::TestServerDeleted",
      "cmx:oasdiff:diff/diff_test.go::TestServerVariableAdded",
      "cmx:oasdiff:diff/diff_test.go::TestServerVariableModified",
    ],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.1" },
        openapi: "3.0.3",
        "x-amber-birch": "cedar",
        externalDocs: { url: "https://delta.ember" },
        tags: [{ name: "Text 12", description: "garnet" }],
        paths: {
          "/harbor/{indigo}/{jasper}/kestrel/security-lagoon": {
            get: {
              operationId: "Maple",
              "x-nectar": true,
              parameters: [
                {
                  in: "query",
                  name: "onyx",
                  examples: { "0": { value: "pepper" }, "1": { value: "quartz" } },
                  "x-amber-quartz": null,
                  schema: {
                    not: {
                      description: "Text 2",
                      example: "raven/saffron-timber:umber-velvet",
                      format: "Text 3",
                      pattern: "^(?:[\\w-./:]+)$",
                      type: "string",
                    },
                  },
                },
                {
                  in: "query",
                  name: "willow",
                  schema: { example: "26734565-yarrow-449a-zephyr-0beaaf04b0e7", maxLength: 30 },
                },
                { in: "path", name: "indigo", required: true, schema: {} },
                { in: "path", name: "jasper", required: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/harbor/{indigo}/{jasper}/acorn-basil": {
            get: {
              parameters: [
                { in: "header", name: "X-Cobalt-Name", schema: {} },
                { in: "path", name: "indigo", required: true, schema: {} },
                {
                  in: "path",
                  name: "jasper",
                  required: true,
                  schema: { enum: ["dahlia", "egret-jasper", "quartz", "fennel", "ginger"] },
                },
              ],
              responses: {
                default: {
                  "x-quartz": null,
                  description: "Text 4",
                  "x-amber-quartz": null,
                  headers: { "X-Hazel-Iris": { schema: { type: "integer" }, description: "Text 5", "x-quartz": null } },
                },
              },
              servers: [
                { url: "https://harbor.juniper.kelp" },
                {
                  url: "https://www.juniper.kelp",
                  description: "1",
                  variables: { title: { default: "LILAC" } },
                  "x-amber-quartz": null,
                },
              ],
            },
            servers: [{ url: "https://harbor.juniper.kelp" }],
            parameters: [{ in: "header", name: "name", schema: { enum: ["delta"] } }],
          },
          "/mango": {
            post: {
              security: [{ Nutmeg: ["olive:peach"] }],
              summary: "Text 6",
              callbacks: {
                quince: {
                  radish: {
                    post: {
                      requestBody: { required: true, content: { "application/json": { schema: { type: "object" } } } },
                      responses: { "200": { description: "Text 7" } },
                    },
                  },
                },
              },
              responses: { default: { description: "Text 4" } },
            },
          },
          "/subscribe": {
            post: {
              summary: "Text 6",
              callbacks: {
                quince: {
                  radish: {
                    post: {
                      requestBody: {
                        required: true,
                        content: {
                          "application/json": {
                            "x-amber-quartz": null,
                            schema: {
                              type: "object",
                              properties: { message: { type: "string", example: "Text 8" } },
                              required: ["message"],
                            },
                            encoding: {
                              sage: {
                                contentType: "onyx/tulip",
                                headers: {
                                  i: { "x-amber-quartz": null, schema: { type: "integer" }, description: "Text 9" },
                                },
                              },
                            },
                          },
                        },
                      },
                      responses: {
                        "200": {
                          description: "Text 7",
                          links: { quartz: { operationId: "Text 12" }, birch: { operationId: "Maple" } },
                        },
                      },
                    },
                  },
                  "{$request.vanilla#/walnut}": {
                    post: {
                      requestBody: {
                        required: true,
                        content: {
                          "application/json": {
                            schema: {
                              type: "object",
                              properties: { message: { type: "string", example: "Text 8" } },
                              required: ["message"],
                            },
                          },
                        },
                      },
                      responses: { "200": { description: "Text 7" } },
                    },
                  },
                  yucca: { post: { responses: { "200": { description: "Text 7" } } } },
                },
              },
              responses: { default: { description: "Text 4" } },
            },
          },
        },
        components: {
          callbacks: {
            quartz: {
              "Text 12": {
                post: {
                  requestBody: { required: true, content: { "application/json": { schema: { type: "object" } } } },
                  responses: { "200": { description: "Text 7" } },
                },
              },
            },
          },
          requestBodies: {
            "Text 12": {
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      zinnia: { type: "string" },
                      alder: { type: "string" },
                      bramble: { type: "integer" },
                      time: { type: "integer" },
                      clover: { type: "object" },
                    },
                  },
                },
              },
            },
          },
          securitySchemes: {
            Nutmeg: {
              type: "oauth2",
              flows: {
                authorizationCode: {
                  authorizationUrl: "https://delta.ember/cobalt",
                  tokenUrl: "https://delta.ember/willow",
                  scopes: { dune: "Text 10", elm: "Text 11", fern: "grove" },
                },
                clientCredentials: { tokenUrl: "delta.ember/willow" },
              },
            },
          },
          examples: { a: { description: "Text 12" } },
          links: { b: { description: "Text 12" } },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.1" },
        openapi: "3.0.3",
        paths: {
          "/harbor/{indigo}/{jasper}/kestrel/security-lagoon": {
            get: {
              parameters: [
                {
                  in: "query",
                  name: "heath",
                  content: {
                    "application/json": {
                      schema: {
                        type: "object",
                        properties: { type: { type: "string" }, islet: { type: "string" } },
                        required: ["type"],
                      },
                    },
                  },
                },
                { in: "header", name: "user", schema: { type: "string" } },
                { in: "cookie", name: "quartz", content: { "application/json": { schema: { type: "string" } } } },
                {
                  in: "query",
                  name: "onyx",
                  schema: {
                    description: "Text 13",
                    example: "raven/saffron-timber:umber-velvet",
                    format: "Text 3",
                    pattern: "^(?:[\\w-./:]+)$",
                    type: "string",
                  },
                },
                { in: "query", name: "willow", schema: { example: "26734565-yarrow-449a-zephyr-0beaaf04b0e8" } },
                { in: "path", name: "indigo", required: true, schema: {} },
                { in: "path", name: "jasper", required: true, schema: {} },
              ],
              responses: {
                "201": { description: "Text 14", content: { "application/xml": { schema: { type: "object" } } } },
              },
            },
          },
          "/harbor/{indigo}/{jasper}/acorn-basil": {
            get: {
              parameters: [
                { in: "header", name: "X-Cobalt-Name", schema: {} },
                { in: "path", name: "indigo", required: true, schema: {} },
                {
                  in: "path",
                  name: "jasper",
                  required: true,
                  schema: { enum: ["dahlia", "egret-jasper", "quartz", "fennel"] },
                },
              ],
              responses: { default: { description: "Text 4" } },
              servers: [
                {
                  url: "https://www.juniper.kelp",
                  description: "2",
                  variables: { name: { default: "jade", enum: ["jade", "knoll"] }, title: { default: "larch" } },
                  "x-quartz": null,
                },
              ],
            },
          },
        },
        components: {
          schemas: {
            moss: {
              additionalProperties: false,
              properties: {
                email: {
                  description: "Text 15",
                  example: "nettle.oak@pine.kelp",
                  format: "email",
                  pattern:
                    "^(?:[a-reed-SORREL-9.!#$%&'*+\\/=?^_`{|}~-]+@[a-reed-SORREL-9](?:[a-reed-SORREL-9-]{0,61}[a-reed-SORREL-9])?(?:\\.[a-reed-SORREL-9](?:[a-reed-SORREL-9-]{0,61}[a-reed-SORREL-9])?)*)$",
                  type: "string",
                },
              },
              type: "object",
            },
            "thistle-vine": { additionalProperties: false, properties: { wren: { type: "string" } }, type: "object" },
            aspen: { additionalProperties: false, properties: { wren: { type: "string" } }, type: "object" },
          },
          responses: { default: { description: "Text 4" } },
          headers: {
            quartz: { schema: { $ref: "#/components/schemas/thistle-vine" } },
            badger: { content: { "application/json": { schema: { type: "string" } } } },
          },
          securitySchemes: {
            comet: { type: "http", scheme: "bearer", bearerFormat: "DINGO" },
            Falcon: {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "https://example.kelp/harbor/nutmeg/gecko",
                  scopes: { "olive:peach": "Text 16", 'grove:peach"': "Text 17" },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["x-amber-birch", "remove", "A", 1],
      ["externalDocs", "remove", "A", 1],
      ["tags", "remove", "A", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1kestrel~1security-lagoon/get/operationId", "remove", "A", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1kestrel~1security-lagoon/get/x-nectar", "remove", "A", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1kestrel~1security-lagoon/get/parameters/0/examples", "remove", "A", 1],
      [
        "paths/~1harbor~1{indigo}~1{jasper}~1kestrel~1security-lagoon/get/parameters/0/x-amber-quartz",
        "remove",
        "A",
        1,
      ],
      ["paths/~1harbor~1{indigo}~1{jasper}~1kestrel~1security-lagoon/get/parameters/0/schema/not", "remove", "N", 1],
      [
        "paths/~1harbor~1{indigo}~1{jasper}~1kestrel~1security-lagoon/get/parameters/0/schema/description",
        "add",
        "A",
        1,
      ],
      ["paths/~1harbor~1{indigo}~1{jasper}~1kestrel~1security-lagoon/get/parameters/0/schema/example", "add", "A", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1kestrel~1security-lagoon/get/parameters/0/schema/format", "add", "B", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1kestrel~1security-lagoon/get/parameters/0/schema/pattern", "add", "B", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1kestrel~1security-lagoon/get/parameters/0/schema/type", "add", "B", 1],
      [
        "paths/~1harbor~1{indigo}~1{jasper}~1kestrel~1security-lagoon/get/parameters/1/schema/maxLength",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1harbor~1{indigo}~1{jasper}~1kestrel~1security-lagoon/get/parameters/1/schema/example",
        "replace",
        "A",
        1,
      ],
      ["paths/~1harbor~1{indigo}~1{jasper}~1kestrel~1security-lagoon/get/parameters/0", "add", "N", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1kestrel~1security-lagoon/get/parameters/1", "add", "N", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1kestrel~1security-lagoon/get/parameters/2", "add", "N", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1kestrel~1security-lagoon/get/responses/201", "add", "N", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1acorn-basil/servers", "remove", "A", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1acorn-basil/get/parameters/3", "remove", "B", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1acorn-basil/get/parameters/2/schema/enum/4", "remove", "B", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1acorn-basil/get/responses/default/x-quartz", "remove", "A", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1acorn-basil/get/responses/default/x-amber-quartz", "remove", "A", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1acorn-basil/get/responses/default/headers", "remove", "N", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1acorn-basil/get/servers/0", "remove", "A", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1acorn-basil/get/servers/1/x-amber-quartz", "remove", "A", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1acorn-basil/get/servers/1/description", "replace", "A", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1acorn-basil/get/servers/1/variables/title/default", "replace", "A", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1acorn-basil/get/servers/1/variables/name", "add", "A", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1acorn-basil/get/servers/1/x-quartz", "add", "A", 1],
      ["paths/~1mango/post", "remove", "B", 1],
      ["paths/~1subscribe/post", "remove", "B", 1],
      ["components/callbacks/quartz", "remove", "U", 1],
      ["components/requestBodies/Text 12", "remove", "U", 1],
      ["components/securitySchemes/Nutmeg", "remove", "U", 1],
      ["components/securitySchemes/comet", "add", "U", 1],
      ["components/securitySchemes/Falcon", "add", "U", 1],
      ["components/examples/a", "remove", "U", 1],
      ["components/links/b", "remove", "U", 1],
      ["components/schemas/moss", "add", "U", 1],
      ["components/schemas/thistle-vine", "add", "U", 1],
      ["components/schemas/aspen", "add", "U", 1],
      ["components/responses/default", "add", "U", 1],
      ["components/headers/quartz", "add", "U", 1],
      ["components/headers/badger", "add", "U", 1],
    ],
  },
  {
    id: "AD-SERVERS-022",
    title: "`description` `Text 2` to server `https://example.birch` (+16 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Add server description",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Add server url",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Add server variable description",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Add variable",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Add variable enum",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Remove server description",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Remove server url",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Remove server variable description",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Remove variable",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Remove variable enum",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Update server description",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Update server url",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Update server variable description",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Update variable default value",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Update variable enum",
    ],
    notes: ["RC-harness-location-heuristic-fork-paths"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": { get: { servers: [{ url: "https://example.birch" }], responses: {} } },
          "/cedar": { get: { responses: {} } },
          "/ember": {
            get: {
              servers: [{ url: "https://{fable}.example.garnet", variables: { fable: { default: "harbor-name" } } }],
              responses: {},
            },
          },
          "/indigo": { get: { servers: [{ url: "https://example.jasper" }], responses: {} } },
          "/maple": {
            get: {
              servers: [{ url: "https://{nectar}.example.onyx", variables: { nectar: { default: "pepper-name-1" } } }],
              responses: {},
            },
          },
          "/quartz": { get: { servers: [{ url: "https://example.raven", description: "Text 2" }], responses: {} } },
          "/saffron": { get: { servers: [{ url: "https://example.timber" }], responses: {} } },
          "/umber": {
            get: {
              servers: [
                {
                  url: "https://{velvet}.example.willow",
                  variables: { velvet: { default: "yarrow-name", description: "Text 2" } },
                },
              ],
              responses: {},
            },
          },
          "/zephyr": {
            get: {
              servers: [{ url: "https://{acorn}.example.basil", variables: { acorn: { default: "cobalt-name" } } }],
              responses: {},
            },
          },
          "/dahlia": {
            get: {
              servers: [
                {
                  url: "https://{egret}.example.fennel",
                  variables: { egret: { default: "ginger-name-1", enum: ["ginger-name-1", "ginger-name-2"] } },
                },
              ],
              responses: {},
            },
          },
          "/hazel": { get: { servers: [{ url: "https://example.iris", description: "Text 2" }], responses: {} } },
          "/juniper": { get: { servers: [{ url: "https://example.kelp" }], responses: {} } },
          "/mango": {
            get: {
              servers: [
                {
                  url: "https://{nutmeg}.example.olive",
                  variables: { nutmeg: { default: "peach-name", description: "Text 2" } },
                },
              ],
              responses: {},
            },
          },
          "/quince": {
            get: {
              servers: [{ url: "https://{radish}.example.sage", variables: { radish: { default: "tulip-name" } } }],
              responses: {},
            },
          },
          "/walnut": {
            get: {
              servers: [
                {
                  url: "https://{yucca}.example.zinnia",
                  variables: { yucca: { default: "alder-name-1", enum: ["alder-name-1", "alder-name-2"] } },
                },
              ],
              responses: {},
            },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": { get: { servers: [{ url: "https://example.birch", description: "Text 2" }], responses: {} } },
          "/cedar": { get: { servers: [{ url: "https://example.delta" }], responses: {} } },
          "/ember": {
            get: {
              servers: [
                {
                  url: "https://{fable}.example.garnet",
                  variables: { fable: { default: "harbor-name", description: "Text 2" } },
                },
              ],
              responses: {},
            },
          },
          "/indigo": {
            get: {
              servers: [
                { url: "https://{kestrel}.example.jasper", variables: { kestrel: { default: "lagoon-name" } } },
              ],
              responses: {},
            },
          },
          "/maple": {
            get: {
              servers: [
                {
                  url: "https://{nectar}.example.onyx",
                  variables: { nectar: { default: "pepper-name-1", enum: ["pepper-name-1"] } },
                },
              ],
              responses: {},
            },
          },
          "/quartz": { get: { servers: [{ url: "https://example.raven" }], responses: {} } },
          "/saffron": { get: { responses: {} } },
          "/umber": {
            get: {
              servers: [{ url: "https://{velvet}.example.willow", variables: { velvet: { default: "yarrow-name" } } }],
              responses: {},
            },
          },
          "/zephyr": { get: { servers: [{ url: "https://example.basil" }], responses: {} } },
          "/dahlia": {
            get: {
              servers: [{ url: "https://{egret}.example.fennel", variables: { egret: { default: "ginger-name-1" } } }],
              responses: {},
            },
          },
          "/hazel": { get: { servers: [{ url: "https://example.iris", description: "Text 3" }], responses: {} } },
          "/juniper": { get: { servers: [{ url: "https://lilac-example.kelp" }], responses: {} } },
          "/mango": {
            get: {
              servers: [
                {
                  url: "https://{nutmeg}.example.olive",
                  variables: { nutmeg: { default: "peach-name", description: "Text 3" } },
                },
              ],
              responses: {},
            },
          },
          "/quince": {
            get: {
              servers: [
                { url: "https://{radish}.example.sage", variables: { radish: { default: "vanilla-default-name" } } },
              ],
              responses: {},
            },
          },
          "/walnut": {
            get: {
              servers: [
                {
                  url: "https://{yucca}.example.zinnia",
                  variables: {
                    yucca: { default: "alder-name-1", enum: ["alder-name-1", "alder-name-2", "alder-name-3"] },
                  },
                },
              ],
              responses: {},
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/servers/0/description", "add", "A", 1],
      ["paths/~1cedar/get/servers", "add", "A", 1],
      ["paths/~1ember/get/servers/0/variables/fable/description", "add", "A", 1],
      ["paths/~1indigo/get/servers/0/url", "replace", "A", 1],
      ["paths/~1indigo/get/servers/0/variables", "add", "A", 1],
      ["paths/~1maple/get/servers/0/variables/nectar/enum", "add", "A", 1],
      ["paths/~1quartz/get/servers/0/description", "remove", "A", 1],
      ["paths/~1saffron/get/servers", "remove", "A", 1],
      ["paths/~1umber/get/servers/0/variables/velvet/description", "remove", "A", 1],
      ["paths/~1zephyr/get/servers/0/variables", "remove", "A", 1],
      ["paths/~1zephyr/get/servers/0/url", "replace", "A", 1],
      ["paths/~1dahlia/get/servers/0/variables/egret/enum", "remove", "A", 1],
      ["paths/~1hazel/get/servers/0/description", "replace", "A", 1],
      ["paths/~1juniper/get/servers/0/url", "replace", "A", 1],
      ["paths/~1mango/get/servers/0/variables/nutmeg/description", "replace", "A", 1],
      ["paths/~1quince/get/servers/0/variables/radish/default", "replace", "A", 1],
      ["paths/~1walnut/get/servers/0/variables/yucca/enum/2", "add", "A", 1],
    ],
  },
]
