// Adopted cases, security: 89 asd-authored cases covering 163 original tests of other diff tools
// (compat-suites 9, libasyncapi 11, libopenapi 41, oasdiff 77, openapitools 25); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-SECURITY-001",
    title: "`cedar` `Text 2` to flows.implicit.availableScopes in security scheme component `s`",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareOAuthFlow_AvailableScopesChanges#1"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: { implicit: { authorizationUrl: "https://amber.example.birch", availableScopes: {} } },
            },
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: {
                implicit: { authorizationUrl: "https://amber.example.birch", availableScopes: { cedar: "Text 2" } },
              },
            },
          },
        },
      },
    ],
    expect: [["components/securitySchemes/s/flows/implicit/availableScopes/cedar", "add", "U", 1]],
  },
  {
    id: "AD-SECURITY-002",
    title: "`cedar` `Text 2` from flows.implicit.availableScopes in security scheme component `s`",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareOAuthFlow_AvailableScopesChanges#2"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: {
                implicit: { authorizationUrl: "https://amber.example.birch", availableScopes: { cedar: "Text 2" } },
              },
            },
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: { implicit: { authorizationUrl: "https://amber.example.birch", availableScopes: {} } },
            },
          },
        },
      },
    ],
    expect: [["components/securitySchemes/s/flows/implicit/availableScopes/cedar", "remove", "U", 1]],
  },
  {
    id: "AD-SECURITY-003",
    title: "`cedar` of flows.implicit.availableScopes in security scheme component `s` from `Text 2` to `Text 3`",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareOAuthFlow_AvailableScopesChanges#3"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: {
                implicit: { authorizationUrl: "https://amber.example.birch", availableScopes: { cedar: "Text 2" } },
              },
            },
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: {
                implicit: { authorizationUrl: "https://amber.example.birch", availableScopes: { cedar: "Text 3" } },
              },
            },
          },
        },
      },
    ],
    expect: [["components/securitySchemes/s/flows/implicit/availableScopes/cedar", "replace", "U", 1]],
  },
  {
    id: "AD-SECURITY-004",
    title:
      "`tokenUrl` of flows.implicit in security scheme component `s` from `https://amber.example.birch/cedar` to `https://delta.example.birch/cedar`",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareOAuthFlow_TokenURLModifiedBreaking"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: { type: "oauth2", flows: { implicit: { tokenUrl: "https://amber.example.birch/cedar" } } },
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: { type: "oauth2", flows: { implicit: { tokenUrl: "https://delta.example.birch/cedar" } } },
          },
        },
      },
    ],
    expect: [["components/securitySchemes/s/flows/implicit/tokenUrl", "replace", "U", 1]],
  },
  {
    id: "AD-SECURITY-005",
    title: "`implicit` from flows in security scheme component `s` (+1 more)",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareOAuthFlows_FlowRemovedAndAdded"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: {
                implicit: { authorizationUrl: "https://amber.example.birch", availableScopes: { cedar: "Text 2" } },
              },
            },
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: { password: { tokenUrl: "https://delta.example.birch", availableScopes: { cedar: "Text 2" } } },
            },
          },
        },
      },
    ],
    expect: [
      ["components/securitySchemes/s/flows/implicit", "remove", "U", 1],
      ["components/securitySchemes/s/flows/password", "add", "U", 1],
    ],
  },
  {
    id: "AD-SECURITY-006",
    title:
      "`authorizationUrl` of flows.implicit in security scheme component `s` from `https://amber.example.birch` to `https://cedar.example.birch`",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareOAuthFlows_NestedFlowChangeIsGranular"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: { implicit: { authorizationUrl: "https://amber.example.birch", availableScopes: {} } },
            },
          },
        },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: { implicit: { authorizationUrl: "https://cedar.example.birch", availableScopes: {} } },
            },
          },
        },
      },
    ],
    expect: [["components/securitySchemes/s/flows/implicit/authorizationUrl", "replace", "U", 1]],
  },
  {
    id: "AD-SECURITY-007",
    title: "`type` of security scheme component `s` from `apiKey` to `http`",
    covers: [
      "cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareSecuritySchemes_CustomTypeRuleHonored#1",
      "cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareSecuritySchemes_CustomTypeRuleHonored#2",
    ],
    notes: ["RC-harness-custom-rule-config"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { s: { type: "apiKey" } } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { s: { type: "http" } } },
      },
    ],
    expect: [["components/securitySchemes/s/type", "replace", "U", 1]],
  },
  {
    id: "AD-SECURITY-008",
    title: "`description` of security scheme component `s` from `Text 2` to `Text 3`",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareSecuritySchemes_DescriptionNotBreaking"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { s: { type: "apiKey", description: "Text 2" } } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { s: { type: "apiKey", description: "Text 3" } } },
      },
    ],
    expect: [["components/securitySchemes/s/description", "replace", "A", 1]],
  },
  {
    id: "AD-SECURITY-009",
    title: "scope `birch` from security scheme `s` (+1 more)",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareSecuritySchemes_ScopesAddedAndRemoved"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { s: { type: "oauth2", scopes: ["amber", "birch"] } } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { s: { type: "oauth2", scopes: ["amber", "cedar"] } } },
      },
    ],
    expect: [
      ["components/securitySchemes/s/scopes/1", "remove", "U", 1],
      ["components/securitySchemes/s/scopes/1", "add", "U", 1],
    ],
  },
  {
    id: "AD-SECURITY-010",
    title: "`type` of security scheme component `s` from `apiKey` to `http`",
    covers: ["cmx:libasyncapi:what-changed/model/coverage_test.go::TestCompareSecuritySchemes_TypeModifiedBreaking"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { s: { type: "apiKey", in: "user" } } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { s: { type: "http", in: "user" } } },
      },
    ],
    expect: [["components/securitySchemes/s/type", "replace", "U", 1]],
  },
  {
    id: "AD-SECURITY-011",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/document_test.go::TestCompareDocuments_OpenAPI_Identical_Security"],
    docs: [
      { openapi: 3.1, security: [{ amber: ["birch", "cedar"] }, { delta: ["ember", "fable"] }] },
      { openapi: 3.1, security: [{ delta: ["fable", "ember"] }, { amber: ["cedar", "birch"] }] },
    ],
    expect: [],
  },
  {
    id: "AD-SECURITY-012",
    title: "`ember` `fable` to flows.implicit.scopes in security scheme component `s`",
    covers: ["cmx:libopenapi:what-changed/model/oauth_flows_test.go::TestCompareOAuthFlow_AddScope"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: { implicit: { authorizationUrl: "amber", tokenUrl: "birch", scopes: {}, "x-cedar": "delta" } },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "amber",
                  tokenUrl: "birch",
                  scopes: { ember: "fable" },
                  "x-cedar": "delta",
                },
              },
            },
          },
        },
      },
    ],
    expect: [["components/securitySchemes/s/flows/implicit/scopes/ember", "add", "U", 1]],
  },
  {
    id: "AD-SECURITY-013",
    title: "`authorizationUrl` of flows.implicit in security scheme component `s` from `amber` to `fable` (+2 more)",
    covers: ["cmx:libopenapi:what-changed/model/oauth_flows_test.go::TestCompareOAuthFlow_Modified"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "amber",
                  tokenUrl: "birch",
                  refreshUrl: "cedar",
                  scopes: {},
                  "x-delta": "ember",
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "fable",
                  tokenUrl: "birch",
                  refreshUrl: "garnet",
                  scopes: {},
                  "x-delta": "harbor",
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/securitySchemes/s/flows/implicit/authorizationUrl", "replace", "U", 1],
      ["components/securitySchemes/s/flows/implicit/refreshUrl", "replace", "U", 1],
      ["components/securitySchemes/s/flows/implicit/x-delta", "replace", "A", 1],
    ],
  },
  {
    id: "AD-SECURITY-014",
    title: "`cedar` of flows.implicit.scopes in security scheme component `s` from `delta` to `garnet`",
    covers: ["cmx:libopenapi:what-changed/model/oauth_flows_test.go::TestCompareOAuthFlow_ModifyScope"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "amber",
                  tokenUrl: "birch",
                  scopes: { cedar: "delta" },
                  "x-ember": "fable",
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "amber",
                  tokenUrl: "birch",
                  scopes: { cedar: "garnet" },
                  "x-ember": "fable",
                },
              },
            },
          },
        },
      },
    ],
    expect: [["components/securitySchemes/s/flows/implicit/scopes/cedar", "replace", "U", 1]],
  },
  {
    id: "AD-SECURITY-015",
    title: "`cedar` `delta` from flows.implicit.scopes in security scheme component `s`",
    covers: ["cmx:libopenapi:what-changed/model/oauth_flows_test.go::TestCompareOAuthFlow_RemoveScope"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "amber",
                  tokenUrl: "birch",
                  scopes: { cedar: "delta" },
                  "x-ember": "fable",
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: { implicit: { authorizationUrl: "amber", tokenUrl: "birch", scopes: {}, "x-ember": "fable" } },
            },
          },
        },
      },
    ],
    expect: [["components/securitySchemes/s/flows/implicit/scopes/cedar", "remove", "U", 1]],
  },
  {
    id: "AD-SECURITY-016",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/oauth_flows_test.go::TestCompareOAuthFlows"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { s: { type: "oauth2", flows: { "x-amber": "birch" } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { s: { type: "oauth2", flows: { "x-amber": "birch" } } } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-SECURITY-017",
    title: "`implicit` to flows in security scheme component `s` (+3 more)",
    covers: ["cmx:libopenapi:what-changed/model/oauth_flows_test.go::TestCompareOAuthFlows_AddEverything"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { s: { type: "oauth2", flows: { "x-amber": "birch" } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: {
                implicit: { authorizationUrl: "cedar" },
                password: { authorizationUrl: "delta" },
                clientCredentials: { authorizationUrl: "ember" },
                authorizationCode: { authorizationUrl: "fable" },
                "x-amber": "birch",
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/securitySchemes/s/flows/implicit", "add", "U", 1],
      ["components/securitySchemes/s/flows/password", "add", "U", 1],
      ["components/securitySchemes/s/flows/clientCredentials", "add", "U", 1],
      ["components/securitySchemes/s/flows/authorizationCode", "add", "U", 1],
    ],
  },
  {
    id: "AD-SECURITY-018",
    title: "`amber` to flows in security scheme component `s`",
    covers: ["cmx:libopenapi:what-changed/model/oauth_flows_test.go::TestCompareOAuthFlows_DeviceFlowAdded"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { s: { type: "oauth2", flows: {} } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: { amber: { tokenUrl: "https://oauth2.example.birch/amber/cedar", scopes: { delta: "Text 2" } } },
            },
          },
        },
      },
    ],
    expect: [["components/securitySchemes/s/flows/amber", "add", "U", 1]],
  },
  {
    id: "AD-SECURITY-019",
    title:
      "`tokenUrl` of flows.amber in security scheme component `s` from `https://oauth2.example.birch/amber/cedar` to `https://oauth2.example.birch/amber/cedar-delta` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/oauth_flows_test.go::TestCompareOAuthFlows_DeviceFlowModified"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: { amber: { tokenUrl: "https://oauth2.example.birch/amber/cedar", scopes: {} } },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: {
                amber: { tokenUrl: "https://oauth2.example.birch/amber/cedar-delta", scopes: { ember: "Text 2" } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/securitySchemes/s/flows/amber/tokenUrl", "replace", "U", 1],
      ["components/securitySchemes/s/flows/amber/scopes/ember", "add", "U", 1],
    ],
  },
  {
    id: "AD-SECURITY-020",
    title: "`amber` from flows in security scheme component `s`",
    covers: ["cmx:libopenapi:what-changed/model/oauth_flows_test.go::TestCompareOAuthFlows_DeviceFlowRemoved"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: { amber: { tokenUrl: "https://oauth2.example.birch/amber/cedar", scopes: { delta: "Text 2" } } },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { s: { type: "oauth2", flows: {} } } },
      },
    ],
    expect: [["components/securitySchemes/s/flows/amber", "remove", "U", 1]],
  },
  {
    id: "AD-SECURITY-021",
    title: "`authorizationUrl` of flows.implicit in security scheme component `s` from `amber` to `garnet` (+4 more)",
    covers: ["cmx:libopenapi:what-changed/model/oauth_flows_test.go::TestCompareOAuthFlows_ModifyEverything"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: {
                implicit: { authorizationUrl: "amber" },
                password: { authorizationUrl: "birch" },
                clientCredentials: { authorizationUrl: "cedar" },
                authorizationCode: { authorizationUrl: "delta" },
                "x-ember": "fable",
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: {
                implicit: { authorizationUrl: "garnet" },
                password: { authorizationUrl: "harbor" },
                clientCredentials: { authorizationUrl: "indigo" },
                authorizationCode: { authorizationUrl: "jasper" },
                "x-ember": "kestrel",
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/securitySchemes/s/flows/implicit/authorizationUrl", "replace", "U", 1],
      ["components/securitySchemes/s/flows/password/authorizationUrl", "replace", "U", 1],
      ["components/securitySchemes/s/flows/clientCredentials/authorizationUrl", "replace", "U", 1],
      ["components/securitySchemes/s/flows/authorizationCode/authorizationUrl", "replace", "U", 1],
      ["components/securitySchemes/s/flows/x-ember", "replace", "A", 1],
    ],
  },
  {
    id: "AD-SECURITY-022",
    title: "`implicit` from flows in security scheme component `s` (+3 more)",
    covers: ["cmx:libopenapi:what-changed/model/oauth_flows_test.go::TestCompareOAuthFlows_RemoveEverything"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: {
                implicit: { authorizationUrl: "amber" },
                password: { authorizationUrl: "birch" },
                clientCredentials: { authorizationUrl: "cedar" },
                authorizationCode: { authorizationUrl: "delta" },
                "x-ember": "fable",
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { s: { type: "oauth2", flows: { "x-ember": "fable" } } } },
      },
    ],
    expect: [
      ["components/securitySchemes/s/flows/implicit", "remove", "U", 1],
      ["components/securitySchemes/s/flows/password", "remove", "U", 1],
      ["components/securitySchemes/s/flows/clientCredentials", "remove", "U", 1],
      ["components/securitySchemes/s/flows/authorizationCode", "remove", "U", 1],
    ],
  },
  {
    id: "AD-SECURITY-023",
    title: "`authorizationUrl` of flows.implicit in security scheme component `s` from `amber` to `jasper` (+5 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/oauth_flows_test.go::TestCompareOAuthFlows_WithAllFlowsIncludingDevice",
    ],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: {
                implicit: { authorizationUrl: "amber" },
                password: { tokenUrl: "birch" },
                clientCredentials: { tokenUrl: "cedar" },
                authorizationCode: { authorizationUrl: "delta" },
                ember: { tokenUrl: "https://oauth2.example.fable/ember/garnet" },
                "x-harbor": "indigo",
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: {
              type: "oauth2",
              flows: {
                implicit: { authorizationUrl: "jasper" },
                password: { tokenUrl: "kestrel" },
                clientCredentials: { tokenUrl: "lagoon" },
                authorizationCode: { authorizationUrl: "maple" },
                ember: { tokenUrl: "https://oauth2.example.fable/ember/garnet-nectar" },
                "x-harbor": "onyx",
              },
            },
          },
        },
      },
    ],
    expect: [
      ["components/securitySchemes/s/flows/implicit/authorizationUrl", "replace", "U", 1],
      ["components/securitySchemes/s/flows/password/tokenUrl", "replace", "U", 1],
      ["components/securitySchemes/s/flows/clientCredentials/tokenUrl", "replace", "U", 1],
      ["components/securitySchemes/s/flows/authorizationCode/authorizationUrl", "replace", "U", 1],
      ["components/securitySchemes/s/flows/ember/tokenUrl", "replace", "U", 1],
      ["components/securitySchemes/s/flows/x-harbor", "replace", "A", 1],
    ],
  },
  {
    id: "AD-SECURITY-024",
    title:
      "`oauth2MetadataUrl` of security scheme component `s` from `https://example.amber/.birch-cedar/delta-ember-server` to `https://example.amber/fable/.birch-cedar/delta-ember-server`",
    covers: [
      "cmx:libopenapi:what-changed/model/openapi32_breaking_rules_test.go::TestOAuth2MetadataUrlConfigurableBreakingRules#1",
      "cmx:libopenapi:what-changed/model/openapi32_breaking_rules_test.go::TestOAuth2MetadataUrlConfigurableBreakingRules#2",
    ],
    notes: ["RC-harness-custom-rule-config"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: { type: "oauth2", oauth2MetadataUrl: "https://example.amber/.birch-cedar/delta-ember-server" },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: { type: "oauth2", oauth2MetadataUrl: "https://example.amber/fable/.birch-cedar/delta-ember-server" },
          },
        },
      },
    ],
    expect: [["components/securitySchemes/s/oauth2MetadataUrl", "replace", "A", 1]],
  },
  {
    id: "AD-SECURITY-025",
    title: "security requirement `amber` from global security",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_usage_test.go::TestDuplicateSecurityAlternativesAreIdempotent#1",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1" },
        security: [{ amber: [] }, { amber: ["birch|cedar"] }],
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1" }, security: [{ amber: [] }] },
    ],
    expect: [["security/1", "remove", "B", 1]],
  },
  {
    id: "AD-SECURITY-026",
    title: "security requirement `birch` from operation `GET /amber`",
    covers: [
      "cmx:libopenapi:what-changed/model/schema_usage_test.go::TestDuplicateSecurityAlternativesAreIdempotent#2",
      "cmx:openapitools:SecurityDiffTest.java::testMutualTlsRequirementUnchanged",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/amber": { get: { security: [{ birch: [] }, { birch: ["cedar|delta"] }] } },
          "/a": { get: { security: [{ ember: [] }] } },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1" },
        paths: { "/amber": { get: { security: [{ birch: [] }] } }, "/a": { get: { security: [{ ember: [] }] } } },
      },
    ],
    expect: [["paths/~1amber/get/security/1", "remove", "B", 1]],
  },
  {
    id: "AD-SECURITY-027",
    title: "security scheme `ApiKey` to a security requirement of global security",
    covers: [
      "cmx:libopenapi:what-changed/model/security_requirement_test.go::TestCompareSecurityRequirement_AddEntireScheme_ShowsSchemeName",
    ],
    notes: ["RC-tool-libopenapi-security-requirement-direction"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ OAuth2: [] }] },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ OAuth2: [], ApiKey: [] }] },
    ],
    expect: [["security/0/ApiKey", "add", "B", 1]],
  },
  {
    id: "AD-SECURITY-028",
    title: "scope `birch` to security scheme `OAuth2` in global security (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/security_requirement_test.go::TestCompareSecurityRequirement_AddMultipleScopes_ShowsSchemeName",
    ],
    notes: ["RC-tool-libopenapi-security-requirement-direction"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ OAuth2: ["amber"] }] },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        security: [{ OAuth2: ["amber", "birch", "cedar"] }],
      },
    ],
    expect: [
      ["security/0/OAuth2/1", "add", "B", 1],
      ["security/0/OAuth2/2", "add", "B", 1],
    ],
  },
  {
    id: "AD-SECURITY-029",
    title: "scope `birch` to security scheme `OAuth2` in global security",
    covers: [
      "cmx:libopenapi:what-changed/model/security_requirement_test.go::TestCompareSecurityRequirement_AddScope_ShowsSchemeName",
      "cmx:libopenapi:what-changed/model/security_requirement_test.go::TestCompareSecurityRequirement_OAuth2_RealWorld",
    ],
    notes: ["RC-tool-libopenapi-security-requirement-direction"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ OAuth2: ["amber"] }] },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ OAuth2: ["amber", "birch"] }] },
    ],
    expect: [["security/0/OAuth2/1", "add", "B", 1]],
  },
  {
    id: "AD-SECURITY-030",
    title: "security scheme `birch` to a security requirement of global security (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/security_requirement_test.go::TestCompareSecurityRequirement_Add_V2"],
    notes: ["RC-tool-libopenapi-security-requirement-direction"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ amber: [] }] },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        security: [{ birch: ["cedar"], delta: ["ember", "fable"], amber: [] }],
      },
    ],
    expect: [
      ["security/0/birch", "add", "B", 1],
      ["security/0/delta", "add", "B", 1],
    ],
  },
  {
    id: "AD-SECURITY-031",
    title: "scope `Text 2` to security scheme `amber` in global security (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/security_requirement_test.go::TestCompareSecurityRequirement_AddedMultiple_V2",
    ],
    notes: ["RC-tool-libopenapi-security-requirement-direction"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ amber: ["birch"] }] },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        security: [{ cedar: ["delta", "ember"], amber: ["birch", "Text 2"] }],
      },
    ],
    expect: [
      ["security/0/amber/1", "add", "B", 1],
      ["security/0/cedar", "add", "B", 1],
    ],
  },
  {
    id: "AD-SECURITY-032",
    title: "scope `Text 2` to security scheme `amber` in global security",
    covers: [
      "cmx:libopenapi:what-changed/model/security_requirement_test.go::TestCompareSecurityRequirement_AddedRole_V2",
    ],
    notes: ["RC-tool-libopenapi-security-requirement-direction"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ amber: ["birch"] }] },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ amber: ["birch", "Text 2"] }] },
    ],
    expect: [["security/0/amber/1", "add", "B", 1]],
  },
  {
    id: "AD-SECURITY-033",
    title: "scope `cedar` to security scheme `amber` in global security",
    covers: [
      "cmx:libopenapi:what-changed/model/security_requirement_test.go::TestCompareSecurityRequirement_EmptyScopeValuesFiltered",
    ],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ amber: ["birch", "", "key"] }] },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        security: [{ amber: ["birch", "", "key", "cedar"] }],
      },
    ],
    expect: [["security/0/amber/3", "add", "B", 1]],
  },
  {
    id: "AD-SECURITY-034",
    title: "no change",
    covers: [
      "cmx:libopenapi:what-changed/model/security_requirement_test.go::TestCompareSecurityRequirement_Identical_V2",
      "cmx:libopenapi:what-changed/model/security_requirement_test.go::TestCompareSecurityRequirement_V2",
    ],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ amber: [] }] },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ amber: [] }] },
    ],
    expect: [],
  },
  {
    id: "AD-SECURITY-035",
    title: "security scheme `amber` of a security requirement of global security",
    covers: [
      "cmx:libopenapi:what-changed/model/security_requirement_test.go::TestCompareSecurityRequirement_IgnoresEmptyScopeValues",
    ],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ amber: null }] },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ amber: ["birch"] }] },
    ],
    expect: [["security/0/amber", "replace", "B", 1]],
  },
  {
    id: "AD-SECURITY-036",
    title: "security scheme `birch` to a security requirement of global security",
    covers: [
      "cmx:libopenapi:what-changed/model/security_requirement_test.go::TestCompareSecurityRequirement_NewReq_V2",
    ],
    notes: ["RC-tool-libopenapi-security-requirement-direction"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ amber: [] }] },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ amber: [], birch: ["cedar"] }] },
    ],
    expect: [["security/0/birch", "add", "B", 1]],
  },
  {
    id: "AD-SECURITY-037",
    title: "security scheme `ApiKey` from a security requirement of global security",
    covers: [
      "cmx:libopenapi:what-changed/model/security_requirement_test.go::TestCompareSecurityRequirement_RemoveEntireScheme_ShowsSchemeName",
    ],
    notes: ["RC-tool-libopenapi-security-requirement-direction"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ OAuth2: [], ApiKey: [] }] },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ OAuth2: [] }] },
    ],
    expect: [["security/0/ApiKey", "remove", "N", 1]],
  },
  {
    id: "AD-SECURITY-038",
    title: "security scheme `birch` from a security requirement of global security",
    covers: [
      "cmx:libopenapi:what-changed/model/security_requirement_test.go::TestCompareSecurityRequirement_RemoveReq_V2",
    ],
    notes: ["RC-tool-libopenapi-security-requirement-direction"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ amber: [], birch: ["cedar"] }] },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ amber: [] }] },
    ],
    expect: [["security/0/birch", "remove", "N", 1]],
  },
  {
    id: "AD-SECURITY-039",
    title: "scope `birch` from security scheme `OAuth2` in global security",
    covers: [
      "cmx:libopenapi:what-changed/model/security_requirement_test.go::TestCompareSecurityRequirement_RemoveScope_ShowsSchemeName",
    ],
    notes: ["RC-tool-libopenapi-security-requirement-direction"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ OAuth2: ["amber", "birch"] }] },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ OAuth2: ["amber"] }] },
    ],
    expect: [["security/0/OAuth2/1", "remove", "N", 1]],
  },
  {
    id: "AD-SECURITY-040",
    title: "scope `Text 2` from security scheme `amber` in global security",
    covers: [
      "cmx:libopenapi:what-changed/model/security_requirement_test.go::TestCompareSecurityRequirement_RemovedRole_V2",
    ],
    notes: ["RC-tool-libopenapi-security-requirement-direction"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ amber: ["birch", "Text 2"] }] },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ amber: ["birch"] }] },
    ],
    expect: [["security/0/amber/1", "remove", "N", 1]],
  },
  {
    id: "AD-SECURITY-041",
    title: "scope `birch` from security scheme `amber` in global security (+2 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/security_requirement_test.go::TestCompareSecurityRequirement_ReplaceRole_V2",
    ],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ amber: ["birch"] }] },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ amber: ["cedar", "Text 2"] }] },
    ],
    expect: [
      ["security/0/amber/0", "remove", "N", 1],
      ["security/0/amber/0", "add", "B", 1],
      ["security/0/amber/1", "add", "B", 1],
    ],
  },
  {
    id: "AD-SECURITY-042",
    title: "security scheme `amber` from a security requirement of global security (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/security_requirement_test.go::TestCompareSecurityRequirement_SwapLeft_V2",
    ],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ amber: ["birch"] }] },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ cedar: ["birch"] }] },
    ],
    expect: [
      ["security/0/amber", "remove", "N", 1],
      ["security/0/cedar", "add", "B", 1],
    ],
  },
  {
    id: "AD-SECURITY-043",
    title: "security scheme `amber` from a security requirement of global security (+3 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/security_requirement_test.go::TestCompareSecurityRequirement_SwapOut_V2",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        security: [{ amber: ["birch", "cedar"], delta: ["ember"] }],
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        security: [{ fable: ["cedar", "birch"], garnet: ["ember"] }],
      },
    ],
    expect: [
      ["security/0/amber", "remove", "N", 1],
      ["security/0/delta", "remove", "N", 1],
      ["security/0/fable", "add", "B", 1],
      ["security/0/garnet", "add", "B", 1],
    ],
  },
  {
    id: "AD-SECURITY-044",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/security_scheme_test.go::TestCompareSecuritySchemes_v3"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { s: { type: "string", scheme: "amber", "x-birch": "cedar" } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { s: { type: "string", scheme: "amber", "x-birch": "cedar" } } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-SECURITY-045",
    title: "`flows` to security scheme component `s`",
    covers: ["cmx:libopenapi:what-changed/model/security_scheme_test.go::TestCompareSecuritySchemes_v3_AddFlows"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { s: { type: "amber" } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: { s: { type: "amber", flows: { implicit: { tokenUrl: "https://birch.cedar" } } } },
        },
      },
    ],
    expect: [["components/securitySchemes/s/flows", "add", "U", 1]],
  },
  {
    id: "AD-SECURITY-046",
    title:
      "`tokenUrl` of flows.implicit in security scheme component `s` from `https://birch.cedar` to `https://delta.cedar`",
    covers: ["cmx:libopenapi:what-changed/model/security_scheme_test.go::TestCompareSecuritySchemes_v3_ModifyFlows"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: { s: { type: "amber", flows: { implicit: { tokenUrl: "https://birch.cedar" } } } },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: { s: { type: "amber", flows: { implicit: { tokenUrl: "https://delta.cedar" } } } },
        },
      },
    ],
    expect: [["components/securitySchemes/s/flows/implicit/tokenUrl", "replace", "U", 1]],
  },
  {
    id: "AD-SECURITY-047",
    title: "`type` of security scheme component `s` from `string` to `int` (+4 more)",
    covers: ["cmx:libopenapi:what-changed/model/security_scheme_test.go::TestCompareSecuritySchemes_v3_ModifyProps"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: { type: "string", description: "Text 2", scheme: "birch", bearerFormat: "cedar", "x-delta": "ember" },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: {
            s: { type: "int", description: "Text 3", scheme: "fable", bearerFormat: "garnet", "x-delta": "harbor" },
          },
        },
      },
    ],
    expect: [
      ["components/securitySchemes/s/type", "replace", "U", 1],
      ["components/securitySchemes/s/description", "replace", "A", 1],
      ["components/securitySchemes/s/scheme", "replace", "U", 1],
      ["components/securitySchemes/s/bearerFormat", "replace", "A", 1],
      ["components/securitySchemes/s/x-delta", "replace", "A", 1],
    ],
  },
  {
    id: "AD-SECURITY-048",
    title: "`flows` from security scheme component `s`",
    covers: ["cmx:libopenapi:what-changed/model/security_scheme_test.go::TestCompareSecuritySchemes_v3_RemoveFlows"],
    notes: ["RC-harness-unused-component-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: {
          securitySchemes: { s: { type: "amber", flows: { implicit: { tokenUrl: "https://birch.cedar" } } } },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        components: { securitySchemes: { s: { type: "amber" } } },
      },
    ],
    expect: [["components/securitySchemes/s/flows", "remove", "U", 1]],
  },
  {
    id: "AD-SECURITY-049",
    title: "scope `indigo:fable` to security scheme `amber` in operation `DELETE /birch/{cedar}` (+7 more)",
    covers: ["cmx:openapitools:SecurityDiffTest.java::testDiffDifferent"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        security: [{ amber: [] }],
        paths: {
          "/birch/{cedar}": {
            parameters: [{ name: "delta", in: "header", schema: {} }],
            delete: {
              parameters: [
                { name: "delta", in: "header", schema: {} },
                { name: "cedar", in: "path", required: true, schema: {} },
              ],
              responses: {},
              security: [{ amber: ["ember:fable"] }],
            },
          },
          "/garnet": { post: { responses: {} } },
          "/harbor": {
            post: {
              responses: {},
              requestBody: { $ref: "#/components/requestBodies/Birch" },
              security: [{ amber: ["ember:fable", "indigo:fable"] }],
            },
          },
          "/birch/jasper": {
            get: {
              security: [{ user: [] }],
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { items: { $ref: "#/components/schemas/Birch" } } } },
                },
              },
            },
          },
        },
        components: {
          requestBodies: {
            Birch: { content: { "application/xml": { schema: { $ref: "#/components/schemas/Birch" } } } },
          },
          securitySchemes: {},
          schemas: { Birch: { properties: { kestrel: { enum: ["lagoon"] } } } },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        security: [{ amber: [] }],
        paths: {
          "/birch/{cedar}": {
            parameters: [{ name: "delta", in: "header", schema: {} }],
            delete: {
              parameters: [
                { name: "delta", in: "header", schema: {} },
                { name: "cedar", in: "path", required: true, schema: {} },
              ],
              responses: {},
              security: [{ maple: [], user: [] }, { amber: ["ember:fable", "indigo:fable"] }],
            },
          },
          "/garnet": { post: { responses: {}, security: [{ nectar: ["ember:fable", "indigo:fable"] }] } },
          "/harbor": {
            post: {
              responses: {},
              requestBody: { $ref: "#/components/requestBodies/Birch" },
              security: [{ onyx: ["ember:fable", "indigo:fable"] }],
            },
          },
          "/birch/jasper": {
            get: {
              security: [{ user: [] }, { amber: ["ember:fable", "indigo:fable"] }],
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { items: { $ref: "#/components/schemas/Birch" } } } },
                },
              },
            },
          },
        },
        components: {
          requestBodies: {
            Birch: { content: { "application/xml": { schema: { $ref: "#/components/schemas/Birch" } } } },
          },
          securitySchemes: {
            onyx: {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "http://pepper.quartz.raven/saffron/timber",
                  scopes: { "ember:fable": "Text 3", "indigo:fable": "Text 4" },
                },
              },
            },
            nectar: {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "http://pepper.quartz.raven/saffron/umber",
                  scopes: { "ember:fable": "Text 3", "indigo:fable": "Text 4" },
                },
              },
            },
          },
          schemas: { Birch: { properties: { kestrel: { enum: ["lagoon"] } } } },
        },
      },
    ],
    expect: [
      ["paths/~1birch~1{cedar}/delete/security/0/amber/1", "add", "B", 1],
      ["paths/~1birch~1{cedar}/delete/security/0", "add", "N", 1],
      ["paths/~1garnet/post/security", "add", "B", 1],
      ["paths/~1harbor/post/security/0/amber", "remove", "N", 1],
      ["paths/~1harbor/post/security/0/onyx", "add", "B", 1],
      ["paths/~1birch~1jasper/get/security/1", "add", "N", 1],
      ["components/securitySchemes/onyx", "add", "N", 1],
      ["components/securitySchemes/nectar", "add", "N", 1],
    ],
  },
  {
    id: "AD-SECURITY-050",
    title: "no change",
    covers: ["cmx:openapitools:SecurityDiffTest.java::testMissingSecurityDefinition"],
    notes: ["HA-openapitools-noop-or-render-only"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: { "/amber": { get: { security: [{ birch: [] }], responses: {} } } },
      },
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: { "/amber": { get: { security: [{ birch: [] }], responses: {} } } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-SECURITY-051",
    title: "scope `egret:zephyr` to security scheme `basil` in operation `GET /zephyr/{acorn}` (+14 more)",
    covers: [
      "cmx:openapitools:SecurityDiffTest.java::testSecuritySchemeExtensionChangeIsKept",
      "cmx:openapitools:backcompat/OAuthFlowBCTest.java::authorizationUrlChanged",
      "cmx:openapitools:backcompat/SecurityRequirementsBCTest.java::schemeTypeChanged",
      "cmx:openapitools:backcompat/SecuritySchemeBCTest.java::bearerFormatChanged",
      "cmx:openapitools:backcompat/SecuritySchemeBCTest.java::inChanged",
      "cmx:openapitools:backcompat/SecuritySchemeBCTest.java::openIdConnectUrlChanged",
      "cmx:oasdiff:diff/diff_test.go::TestDiff_SharedSchemeORAlternatives_AmbiguousScopeChangeIsAddDelete",
      "cmx:oasdiff:diff/diff_test.go::TestDiff_SharedSchemeORAlternatives_ScopeAddedStillReported",
    ],
    notes: ["CONV-openapitools-optin-prop-rules", "RC-harness-diff-report-structure"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": { get: { security: [{ birch: [] }], responses: {} } },
          "/garnet": { get: { responses: {}, security: [{ "oauth2-scheme-1": [] }] } },
          "/nectar": { get: { responses: {}, security: [{ "onyx-scheme-1": [] }] } },
          "/quartz": { get: { responses: {}, security: [{ "basic-scheme-1": [] }] } },
          "/saffron": { get: { responses: {}, security: [{ "apikey-scheme-1": [] }] } },
          "/umber": { get: { responses: {}, security: [{ "openidconnect-scheme-1": [] }] } },
          "/zephyr/{acorn}": {
            get: { security: [{ basil: ["cobalt:zephyr"] }, { basil: ["dahlia:zephyr"] }], responses: {} },
          },
          "/kelp/{lilac}": { get: { security: [{ mango: ["nutmeg:kelp"] }], responses: {} } },
        },
        components: {
          securitySchemes: {
            birch: { type: "apiKey", name: "X-CEDAR-Key", in: "header", "x-delta-security-scheme": "ember" },
            "oauth2-scheme-1": {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "https://example.harbor/indigo/jasper/kestrel",
                  tokenUrl: "https://example.harbor/indigo/jasper/lagoon",
                  scopes: {},
                },
              },
            },
            "onyx-scheme-1": { type: "http", scheme: "basic" },
            "basic-scheme-1": { type: "http" },
            "apikey-scheme-1": { type: "apiKey", name: "timber", in: "header" },
            "openidconnect-scheme-1": {
              type: "openIdConnect",
              openIdConnectUrl: "https://example.velvet/willow/openidconnect",
            },
            basil: {
              type: "oauth2",
              flows: { implicit: { authorizationUrl: "http://example.ginger/hazel/iris/juniper", scopes: {} } },
            },
            mango: {
              type: "oauth2",
              flows: { implicit: { authorizationUrl: "http://example.peach/quince/radish/sage", scopes: {} } },
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": { get: { security: [{ birch: [] }], responses: {} } },
          "/garnet": { get: { responses: {}, security: [{ "oauth2-scheme-1": [] }] } },
          "/nectar": { get: { responses: {}, security: [{ "onyx-scheme-1": [] }] } },
          "/quartz": { get: { responses: {}, security: [{ "basic-scheme-1": [] }] } },
          "/saffron": { get: { responses: {}, security: [{ "apikey-scheme-1": [] }] } },
          "/umber": { get: { responses: {}, security: [{ "openidconnect-scheme-1": [] }] } },
          "/zephyr/{acorn}": {
            get: {
              security: [{ basil: ["cobalt:zephyr", "egret:zephyr"] }, { basil: ["dahlia:zephyr", "fennel:zephyr"] }],
              responses: {},
            },
          },
          "/kelp/{lilac}": { get: { security: [{ mango: ["nutmeg:kelp", "olive:kelp"] }], responses: {} } },
        },
        components: {
          securitySchemes: {
            birch: { type: "apiKey", name: "X-CEDAR-Key", in: "header", "x-delta-security-scheme": "fable" },
            "oauth2-scheme-1": {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "https://example.harbor/indigo/jasper/maple",
                  tokenUrl: "https://example.harbor/indigo/jasper/lagoon",
                  scopes: {},
                },
              },
            },
            "onyx-scheme-1": { type: "apiKey", name: "pepper", in: "header" },
            "basic-scheme-1": { type: "http", bearerFormat: "raven" },
            "apikey-scheme-1": { type: "apiKey", name: "timber", in: "query" },
            "openidconnect-scheme-1": {
              type: "openIdConnect",
              openIdConnectUrl: "https://example.velvet/willow/yarrow",
            },
            basil: {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "http://example.ginger/hazel/iris/juniper",
                  scopes: { "egret:zephyr": "Text 2", "fennel:zephyr": "Text 3" },
                },
              },
            },
            mango: {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "http://example.peach/quince/radish/sage",
                  scopes: { "olive:kelp": "Text 2" },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1zephyr~1{acorn}/get/security/0/basil/1", "add", "B", 1],
      ["paths/~1zephyr~1{acorn}/get/security/1/basil/1", "add", "B", 1],
      ["paths/~1kelp~1{lilac}/get/security/0/mango/1", "add", "B", 1],
      ["components/securitySchemes/birch/x-delta-security-scheme", "replace", "A", 1],
      ["components/securitySchemes/oauth2-scheme-1/flows/implicit/authorizationUrl", "replace", "R", 1],
      ["components/securitySchemes/onyx-scheme-1/scheme", "remove", "N", 1],
      ["components/securitySchemes/onyx-scheme-1/type", "replace", "B", 1],
      ["components/securitySchemes/onyx-scheme-1/name", "add", "B", 1],
      ["components/securitySchemes/onyx-scheme-1/in", "add", "B", 1],
      ["components/securitySchemes/basic-scheme-1/bearerFormat", "add", "A", 1],
      ["components/securitySchemes/apikey-scheme-1/in", "replace", "B", 1],
      ["components/securitySchemes/openidconnect-scheme-1/openIdConnectUrl", "replace", "R", 1],
      ["components/securitySchemes/basil/flows/implicit/scopes/egret:zephyr", "add", "N", 1],
      ["components/securitySchemes/basil/flows/implicit/scopes/fennel:zephyr", "add", "N", 1],
      ["components/securitySchemes/mango/flows/implicit/scopes/olive:kelp", "add", "N", 1],
    ],
  },
  {
    id: "AD-SECURITY-052",
    title: "no change",
    covers: [
      "cmx:openapitools:SecurityDiffTest.java::testWithUnknownSecurityScheme#1",
      "cmx:openapitools:SecurityDiffTest.java::testWithUnknownSecurityScheme#2",
    ],
    notes: ["HA-openapitools-noop-or-render-only"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        security: [{ amber: [] }],
        paths: {
          "/birch/{cedar}": {
            parameters: [{ name: "delta", in: "header", schema: {} }],
            delete: {
              parameters: [
                { name: "delta", in: "header", schema: {} },
                { name: "cedar", in: "path", required: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/ember": { post: { responses: {}, requestBody: { $ref: "#/components/requestBodies/Birch" } } },
          "/birch/fable": {
            get: {
              security: [{ user: [] }],
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { items: { $ref: "#/components/schemas/Birch" } } } },
                },
              },
            },
          },
        },
        components: {
          requestBodies: {
            Birch: { content: { "application/xml": { schema: { $ref: "#/components/schemas/Birch" } } } },
          },
          schemas: { Birch: { properties: { garnet: { enum: ["harbor"] } } } },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        security: [{ amber: [] }],
        paths: {
          "/birch/{cedar}": {
            parameters: [{ name: "delta", in: "header", schema: {} }],
            delete: {
              parameters: [
                { name: "delta", in: "header", schema: {} },
                { name: "cedar", in: "path", required: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/ember": { post: { responses: {}, requestBody: { $ref: "#/components/requestBodies/Birch" } } },
          "/birch/fable": {
            get: {
              security: [{ user: [] }],
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { items: { $ref: "#/components/schemas/Birch" } } } },
                },
              },
            },
          },
        },
        components: {
          requestBodies: {
            Birch: { content: { "application/xml": { schema: { $ref: "#/components/schemas/Birch" } } } },
          },
          schemas: { Birch: { properties: { garnet: { enum: ["harbor"] } } } },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-SECURITY-053",
    title:
      "`refreshUrl` of flows.implicit in security scheme component `oauth2-scheme-1` from `https://example.birch/cedar/delta/fable` to `https://example.birch/cedar/delta/harbor`",
    covers: ["cmx:openapitools:backcompat/OAuthFlowBCTest.java::refreshUrlChanged"],
    notes: ["CONV-openapitools-optin-prop-rules"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { get: { responses: {}, security: [{ "oauth2-scheme-1": [] }] } } },
        components: {
          securitySchemes: {
            "oauth2-scheme-1": {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "https://example.birch/cedar/delta/ember",
                  refreshUrl: "https://example.birch/cedar/delta/fable",
                  tokenUrl: "https://example.birch/cedar/delta/garnet",
                  scopes: {},
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { get: { responses: {}, security: [{ "oauth2-scheme-1": [] }] } } },
        components: {
          securitySchemes: {
            "oauth2-scheme-1": {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "https://example.birch/cedar/delta/ember",
                  refreshUrl: "https://example.birch/cedar/delta/harbor",
                  tokenUrl: "https://example.birch/cedar/delta/garnet",
                  scopes: {},
                },
              },
            },
          },
        },
      },
    ],
    expect: [["components/securitySchemes/oauth2-scheme-1/flows/implicit/refreshUrl", "replace", "R", 1]],
  },
  {
    id: "AD-SECURITY-054",
    title:
      "`tokenUrl` of flows.implicit in security scheme component `oauth2-scheme-1` from `https://example.birch/cedar/delta/fable` to `https://example.birch/cedar/delta/garnet`",
    covers: ["cmx:openapitools:backcompat/OAuthFlowBCTest.java::tokenUrlChanged"],
    notes: ["CONV-openapitools-optin-prop-rules"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { get: { responses: {}, security: [{ "oauth2-scheme-1": [] }] } } },
        components: {
          securitySchemes: {
            "oauth2-scheme-1": {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "https://example.birch/cedar/delta/ember",
                  tokenUrl: "https://example.birch/cedar/delta/fable",
                  scopes: {},
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { get: { responses: {}, security: [{ "oauth2-scheme-1": [] }] } } },
        components: {
          securitySchemes: {
            "oauth2-scheme-1": {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "https://example.birch/cedar/delta/ember",
                  tokenUrl: "https://example.birch/cedar/delta/garnet",
                  scopes: {},
                },
              },
            },
          },
        },
      },
    ],
    expect: [["components/securitySchemes/oauth2-scheme-1/flows/implicit/tokenUrl", "replace", "R", 1]],
  },
  {
    id: "AD-SECURITY-055",
    title: "security scheme `cedar-scheme-2` from a security requirement of operation `GET /birch` (+7 more)",
    covers: [
      "cmx:openapitools:backcompat/OAuthFlowBCTest.java::unchanged",
      "cmx:openapitools:backcompat/SecurityRequirementBCTest.java::changedButCompatible",
      "cmx:openapitools:backcompat/SecurityRequirementBCTest.java::schemesIncreased",
      "cmx:openapitools:backcompat/SecurityRequirementBCTest.java::unchanged",
      "cmx:openapitools:backcompat/SecurityRequirementsBCTest.java::changedButCompatible",
      "cmx:openapitools:backcompat/SecurityRequirementsBCTest.java::decreased",
      "cmx:openapitools:backcompat/SecurityRequirementsBCTest.java::unchanged",
      "cmx:openapitools:backcompat/SecuritySchemeBCTest.java::changedButCompatible",
      "cmx:openapitools:backcompat/SecuritySchemeBCTest.java::scopesIncreased",
      "cmx:openapitools:backcompat/SecuritySchemeBCTest.java::unchanged",
      "cmx:oasdiff:data/cases::security/api-security-added",
      "cmx:oasdiff:diff/diff_test.go::TestDiff_SharedSchemeORAlternatives_AlternativeRemoved",
      "cmx:oasdiff:diff/diff_test.go::TestDiff_SharedSchemeORAlternatives_NoPhantomOnSelf",
      "oasdiff:api-security-anonymous-access-removed",
    ],
    notes: ["RC-harness-diff-report-structure"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": { get: { responses: {}, security: [{ "oauth2-scheme-1": [] }] } },
          "/birch": { get: { responses: {}, security: [{ "cedar-scheme-1": [], "cedar-scheme-2": [] }] } },
          "/delta": { get: { responses: {}, security: [{ "ember-scheme-2": [] }] } },
          "/fable": { get: { responses: {}, security: [{ "garnet-scheme-2": [] }] } },
          "/harbor": { get: { responses: {}, security: [{ "indigo-scheme-1": [] }, { "indigo-scheme-2": [] }] } },
          "/jasper": { get: { responses: {}, security: [{ "kestrel-scheme-1": [] }, { "kestrel-scheme-2": [] }] } },
          "/lagoon": { get: { responses: {}, security: [{ "maple-scheme-1": [] }] } },
          "/nectar": {
            get: {
              responses: {},
              security: [
                { "basic-scheme-1": [] },
                { "apikey-scheme-1": [] },
                { "openidconnect-scheme-1": [] },
                { "oauth2-scheme-1": ["onyx", "pepper"] },
              ],
            },
          },
          "/quartz": {
            get: {
              responses: {},
              security: [
                { "basic-scheme-1": [] },
                { "apikey-scheme-1": [] },
                { "openidconnect-scheme-1": [] },
                { "oauth2-scheme-1": ["raven", "saffron"] },
              ],
            },
          },
          "/umber": { get: { responses: {}, security: [{ "basic-scheme-1": [] }] } },
          "/subscribe": { post: { responses: {} } },
          "/acorn/{basil}": {
            get: { security: [{ cobalt: [] }, { cobalt: [] }, { cobalt: ["dahlia:acorn"] }], responses: {} },
          },
          "/egret/{fennel}": { get: { security: [{ ginger: [] }], responses: {} } },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": { get: { responses: {}, security: [{ "oauth2-scheme-1": [] }] } },
          "/birch": { get: { responses: {}, security: [{ "cedar-scheme-1": [] }] } },
          "/delta": { get: { responses: {}, security: [{ "ember-scheme-2": [], "ember-scheme-3": [] }] } },
          "/fable": { get: { responses: {}, security: [{ "garnet-scheme-2": [] }] } },
          "/harbor": {
            get: {
              responses: {},
              security: [{ "indigo-scheme-1": [] }, { "indigo-scheme-2": [] }, { "indigo-scheme-3": [] }],
            },
          },
          "/jasper": { get: { responses: {}, security: [{ "kestrel-scheme-1": [] }] } },
          "/lagoon": { get: { responses: {}, security: [{ "maple-scheme-1": [] }] } },
          "/nectar": {
            get: {
              responses: {},
              security: [
                { "basic-scheme-1": [] },
                { "apikey-scheme-1": [] },
                { "openidconnect-scheme-1": [] },
                { "oauth2-scheme-1": ["onyx"] },
              ],
            },
          },
          "/quartz": {
            get: {
              responses: {},
              security: [
                { "basic-scheme-1": [] },
                { "apikey-scheme-1": [] },
                { "openidconnect-scheme-1": [] },
                { "oauth2-scheme-1": ["raven", "saffron", "timber"] },
              ],
            },
          },
          "/umber": { get: { responses: {}, security: [{ "basic-scheme-1": [] }] } },
          "/subscribe": { post: { responses: {}, security: [{ velvet: ["willow:yarrow", "zephyr:yarrow"] }] } },
          "/acorn/{basil}": { get: { security: [{ cobalt: [] }, { cobalt: [] }], responses: {} } },
          "/egret/{fennel}": { get: { security: [{ ginger: [] }], responses: {} } },
        },
      },
    ],
    expect: [
      ["paths/~1birch/get/security/0/cedar-scheme-2", "remove", "N", 1],
      ["paths/~1delta/get/security/0/ember-scheme-3", "add", "B", 1],
      ["paths/~1harbor/get/security/2", "add", "N", 1],
      ["paths/~1jasper/get/security/1", "remove", "B", 1],
      ["paths/~1nectar/get/security/3/oauth2-scheme-1/1", "remove", "N", 1],
      ["paths/~1quartz/get/security/3/oauth2-scheme-1/2", "add", "B", 1],
      ["paths/~1subscribe/post/security", "add", "B", 1],
      ["paths/~1acorn~1{basil}/get/security/2", "remove", "B", 1],
    ],
  },
  {
    id: "AD-SECURITY-056",
    title: "`scheme` `Digest` to security scheme component `basic-scheme-1`",
    covers: ["cmx:openapitools:backcompat/SecuritySchemeBCTest.java::schemeChanged"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { get: { responses: {}, security: [{ "basic-scheme-1": [] }] } } },
        components: { securitySchemes: { "basic-scheme-1": { type: "http" } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { get: { responses: {}, security: [{ "basic-scheme-1": [] }] } } },
        components: { securitySchemes: { "basic-scheme-1": { type: "http", scheme: "Digest" } } },
      },
    ],
    expect: [["components/securitySchemes/basic-scheme-1/scheme", "add", "B", 1]],
  },
  {
    id: "AD-SECURITY-057",
    title: "`type` of security scheme component `basic-scheme-1` from `http` to `apiKey`",
    covers: ["cmx:openapitools:backcompat/SecuritySchemeBCTest.java::typeChanged"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { get: { responses: {}, security: [{ "basic-scheme-1": [] }] } } },
        components: { securitySchemes: { "basic-scheme-1": { type: "http" } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { get: { responses: {}, security: [{ "basic-scheme-1": [] }] } } },
        components: { securitySchemes: { "basic-scheme-1": { type: "apiKey" } } },
      },
    ],
    expect: [["components/securitySchemes/basic-scheme-1/type", "replace", "B", 1]],
  },
  {
    id: "AD-SECURITY-058",
    title: "security scheme `apiKey` from a security requirement of global security",
    covers: [
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPIInheritedSecurityAnonymousAccessStability",
      "cmx:oasdiff:checker/clone_diff_test.go::TestBreaking_CheckDoesNotMutateCallerSecurityContext",
      "oasdiff:api-security-anonymous-access-added",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        security: [{ apiKey: [] }],
        paths: {
          "/amber": { get: { "x-birch-cedar": "delta", responses: {} } },
          "/ember": { get: { security: [], responses: {} } },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        security: [{}],
        paths: {
          "/amber": { get: { "x-birch-cedar": "delta", responses: {} } },
          "/ember": { get: { security: [], responses: {} } },
        },
      },
    ],
    expect: [["security/0/apiKey", "remove", "N", 1]],
  },
  {
    id: "AD-SECURITY-059",
    title: "security requirements `apiKey` to operation `GET /amber` (+6 more)",
    covers: [
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#1",
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#13",
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#14",
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#15",
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#16",
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#2",
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#25",
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#26",
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#3",
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#4",
      "cmx:oasdiff:data/cases::security/api-security-anonymous-access-removed-alternatives",
      "oasdiff:api-security-anonymous-access-removed",
      "oasdiff:api-security-anonymous-access-added",
    ],
    notes: ["RC-harness-anonymous-access-index"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/amber": { get: { responses: {} } },
          "/birch": { get: { security: [], responses: {} } },
          "/cedar": { get: { security: [{}, { apiKey: [] }], responses: {} } },
          "/delta": { get: { security: [], responses: {} } },
          "/ember": { get: { security: [{ apiKey: [] }], responses: {} } },
          "/fable": { get: { security: [], responses: {} } },
          "/garnet": { get: { security: [{ apiKey: [] }], responses: {} } },
          "/harbor": { get: { security: [], responses: {} } },
          "/indigo": { get: { responses: {} } },
          "/jasper": { get: { security: [], responses: {} } },
          "/kestrel": { get: { security: [], responses: {} } },
          "/lagoon": { get: { security: [], responses: {} } },
          "/maple": { get: { responses: {} } },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/amber": { get: { security: [{ apiKey: [] }], responses: {} } },
          "/birch": { get: { security: [], responses: {} } },
          "/cedar": { get: { security: [{ apiKey: [] }], responses: {} } },
          "/delta": { get: { security: [], responses: {} } },
          "/ember": { get: { security: [{}, { apiKey: [] }], responses: {} } },
          "/fable": { get: { security: [], responses: {} } },
          "/garnet": { get: { responses: {} } },
          "/harbor": { get: { security: [], responses: {} } },
          "/indigo": { get: { security: [], responses: {} } },
          "/jasper": { get: { security: [], responses: {} } },
          "/kestrel": { get: { responses: {} } },
          "/lagoon": { get: { security: [], responses: {} } },
          "/maple": { get: { security: [{ apiKey: [] }, { bearer: [] }], responses: {} } },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/security", "add", "B", 1],
      ["paths/~1cedar/get/security/0", "remove", "B", 1],
      ["paths/~1ember/get/security/0", "add", "N", 1],
      ["paths/~1garnet/get/security", "remove", "N", 1],
      ["paths/~1indigo/get/security", "add", "N", 1],
      ["paths/~1kestrel/get/security", "remove", "N", 1],
      ["paths/~1maple/get/security", "add", "B", 1],
    ],
  },
  {
    id: "AD-SECURITY-060",
    title:
      "empty security requirement list (public access) from operation `GET /amber`, the global security requirements `apiKey` apply (+2 more)",
    covers: [
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#10",
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#11",
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#18",
      "cmx:oasdiff:data/cases::security/api-security-added-to-secured-endpoint",
      "cmx:oasdiff:diff/security_requirements_diff_test.go::TestSecurityRequirementsListAddedAndDeleted#2",
      "oasdiff:api-security-anonymous-access-added",
      "oasdiff:api-security-anonymous-access-removed",
      "oasdiff:api-security-added",
      "oasdiff:api-security-removed",
    ],
    notes: ["RC-harness-anonymous-access-index"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        security: [{ apiKey: [] }],
        paths: {
          "/amber": { get: { security: [], responses: {} } },
          "/birch": { get: { security: [], responses: {} } },
          "/cedar": { get: { security: [{ bearer: [] }], responses: {} } },
          "/delta": { get: { security: [], responses: {} } },
          "/ember": { get: { responses: {} } },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        security: [{ apiKey: [] }],
        paths: {
          "/amber": { get: { responses: {} } },
          "/birch": { get: { security: [], responses: {} } },
          "/cedar": { get: { responses: {} } },
          "/delta": { get: { security: [], responses: {} } },
          "/ember": { get: { security: [{ bearer: [] }], responses: {} } },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/security", "remove", "B", 1],
      ["paths/~1cedar/get/security", "remove", "B", 1],
      ["paths/~1ember/get/security", "add", "B", 1],
    ],
  },
  {
    id: "AD-SECURITY-061",
    title: "empty security requirement list (public access) to operation `GET /amber` (+2 more)",
    covers: [
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#12",
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#17",
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#9",
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccessStability",
      "cmx:oasdiff:diff/security_requirements_diff_test.go::TestSecurityRequirementsListAddedAndDeleted#1",
      "oasdiff:api-security-anonymous-access-removed",
      "oasdiff:api-security-added",
      "oasdiff:api-security-removed",
      "oasdiff:api-security-anonymous-access-added",
    ],
    notes: ["RC-harness-anonymous-access-index"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        security: [],
        paths: {
          "/amber": { get: { responses: {} } },
          "/birch": { get: { security: [], responses: {} } },
          "/cedar": { get: { responses: {} } },
          "/delta": { get: { security: [], responses: {} } },
          "/ember": { get: { "x-fable-garnet": "harbor", responses: {} } },
          "/indigo": { get: { security: [], responses: {} } },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        security: [],
        paths: {
          "/amber": { get: { security: [], responses: {} } },
          "/birch": { get: { security: [], responses: {} } },
          "/cedar": { get: { security: [{ bearer: [] }], responses: {} } },
          "/delta": { get: { security: [], responses: {} } },
          "/ember": { get: { "x-fable-garnet": "harbor", security: [], responses: {} } },
          "/indigo": { get: { security: [], responses: {} } },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/security", "add", "N", 1],
      ["paths/~1cedar/get/security", "add", "B", 1],
      ["paths/~1ember/get/security", "add", "N", 1],
    ],
  },
  {
    id: "AD-SECURITY-062",
    title: "security requirements `apiKey` to global security",
    covers: [
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#19",
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#21",
      "oasdiff:api-global-security-added",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: { "/amber": { get: { security: [], responses: {} } } },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        security: [{ apiKey: [] }],
        paths: { "/amber": { get: { security: [], responses: {} } } },
      },
    ],
    expect: [["security", "add", "N", 1]],
  },
  {
    id: "AD-SECURITY-063",
    title: "security requirements `apiKey` from global security",
    covers: [
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#20",
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#22",
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#6",
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#7",
      "oasdiff:api-global-security-added",
      "oasdiff:api-security-anonymous-access-removed",
      "oasdiff:api-security-anonymous-access-added",
    ],
    notes: ["RC-harness-anonymous-access-index"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        security: [{ apiKey: [] }],
        paths: { "/amber": { get: { security: [], responses: {} } } },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: { "/amber": { get: { security: [], responses: {} } } },
      },
    ],
    expect: [["security", "remove", "N", 1]],
  },
  {
    id: "AD-SECURITY-064",
    title:
      "security requirements `bearer` to operation `GET /amber`, overriding the global security requirements `apiKey` (+1 more)",
    covers: [
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#23",
      "oasdiff:api-global-security-added",
      "oasdiff:api-security-anonymous-access-removed",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: { "/amber": { get: { responses: {} } }, "/birch": { get: { security: [], responses: {} } } },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        security: [{ apiKey: [] }],
        paths: {
          "/amber": { get: { security: [{ bearer: [] }], responses: {} } },
          "/birch": { get: { security: [], responses: {} } },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/security", "add", "B", 1],
      ["security", "add", "B", 1],
    ],
  },
  {
    id: "AD-SECURITY-065",
    title: "security requirements `apiKey` from global security (+1 more)",
    covers: [
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#24",
      "oasdiff:api-global-security-added",
      "oasdiff:api-security-anonymous-access-removed",
    ],
    notes: ["RC-harness-anonymous-access-index"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        security: [{ apiKey: [] }],
        paths: {
          "/amber": { get: { security: [{ bearer: [] }], responses: {} } },
          "/birch": { get: { security: [], responses: {} } },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: { "/amber": { get: { responses: {} } }, "/birch": { get: { security: [], responses: {} } } },
      },
    ],
    expect: [
      ["security", "remove", "N", 1],
      ["paths/~1amber/get/security", "remove", "N", 1],
    ],
  },
  {
    id: "AD-SECURITY-066",
    title: "security requirements `apiKey` to global security",
    covers: [
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#5",
      "cmx:oasdiff:checker/check_api_security_updated_test.go::TestAPISecurityAnonymousAccess#8",
      "cmx:oasdiff:diff/security_context_test.go::TestSecurityContext",
      "oasdiff:api-security-anonymous-access-removed",
      "oasdiff:api-security-anonymous-access-added",
    ],
    notes: ["RC-harness-anonymous-access-index", "RC-harness-diff-report-structure"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: { "/amber": { get: { responses: {} } }, "/birch": { get: { security: [], responses: {} } } },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        security: [{ apiKey: [] }],
        paths: { "/amber": { get: { responses: {} } }, "/birch": { get: { security: [], responses: {} } } },
      },
    ],
    expect: [["security", "add", "B", 1]],
  },
  {
    id: "AD-SECURITY-067",
    title: "security requirements `amber` from global security",
    covers: [
      "cmx:oasdiff:data/cases::security/api-global-security-deleted",
      "oasdiff:api-security-anonymous-access-added",
    ],
    notes: ["RC-conv-global-security-location"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        security: [{ amber: ["birch:cedar", "delta:cedar"] }],
        paths: {},
      },
      { openapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" }, paths: {} },
    ],
    expect: [["security", "remove", "N", 1]],
  },
  {
    id: "AD-SECURITY-068",
    title: "security requirements `apiKey` to global security",
    covers: ["cmx:oasdiff:data/cases::security/api-global-security-not-inherited", "oasdiff:api-global-security-added"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: { "/amber": { get: { security: [{ apiKey: [] }], responses: {} } } },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        security: [{ apiKey: [] }],
        paths: { "/amber": { get: { security: [{ apiKey: [] }], responses: {} } } },
      },
    ],
    expect: [["security", "add", "N", 1]],
  },
  {
    id: "AD-SECURITY-069",
    title: "security requirements `apiKey` from global security",
    covers: [
      "cmx:oasdiff:data/cases::security/api-global-security-removed-not-inherited",
      "oasdiff:api-global-security-removed",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        security: [{ apiKey: [] }],
        paths: { "/amber": { get: { security: [{ apiKey: [] }], responses: {} } } },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: { "/amber": { get: { security: [{ apiKey: [] }], responses: {} } } },
      },
    ],
    expect: [["security", "remove", "N", 1]],
  },
  {
    id: "AD-SECURITY-070",
    title: "security scheme `apiKey` from a security requirement of global security (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::security/api-global-security-replaced",
      "oasdiff:api-security-added",
      "oasdiff:api-security-removed",
    ],
    notes: ["RC-conv-global-security-location"],
    docs: [
      { openapi: "3.0.3", info: { title: "Text 1", version: "1" }, security: [{ apiKey: [] }], paths: {} },
      { openapi: "3.0.3", info: { title: "Text 1", version: "1" }, security: [{ bearer: [] }], paths: {} },
    ],
    expect: [
      ["security/0/apiKey", "remove", "N", 1],
      ["security/0/bearer", "add", "B", 1],
    ],
  },
  {
    id: "AD-SECURITY-071",
    title: "scope `delta:cedar` to security scheme `amber` in global security",
    covers: ["cmx:oasdiff:data/cases::security/api-global-security-scope-added", "oasdiff:api-security-scope-added"],
    notes: ["RC-conv-global-security-location"],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.0",
        paths: {},
        security: [{ amber: ["birch:cedar"] }],
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        security: [{ amber: ["birch:cedar", "delta:cedar"] }],
        paths: {},
      },
    ],
    expect: [["security/0/amber/1", "add", "B", 1]],
  },
  {
    id: "AD-SECURITY-072",
    title: "scope `delta:cedar` from security scheme `amber` in global security",
    covers: [
      "cmx:oasdiff:data/cases::security/api-global-security-scope-removed",
      "oasdiff:api-security-scope-removed",
    ],
    notes: ["RC-conv-global-security-location"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        security: [{ amber: ["birch:cedar", "delta:cedar"] }],
        paths: {},
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.0",
        paths: {},
        security: [{ amber: ["birch:cedar"] }],
      },
    ],
    expect: [["security/0/amber/1", "remove", "N", 1]],
  },
  {
    id: "AD-SECURITY-073",
    title: "security requirements `amber` to global security",
    covers: [
      "cmx:oasdiff:data/cases::security/api-global-securityy-added",
      "oasdiff:api-security-anonymous-access-removed",
    ],
    notes: ["RC-conv-global-security-location"],
    docs: [
      { openapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" }, paths: {} },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        security: [{ amber: ["birch:cedar", "delta:cedar"] }],
        paths: {},
      },
    ],
    expect: [["security", "add", "B", 1]],
  },
  {
    id: "AD-SECURITY-074",
    title: "security requirements `amber` from operation `POST /subscribe`",
    covers: ["cmx:oasdiff:data/cases::security/api-security-deleted", "oasdiff:api-security-anonymous-access-added"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/subscribe": { post: { responses: {}, security: [{ amber: ["birch:cedar", "delta:cedar"] }] } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/subscribe": { post: { responses: {} } } },
      },
    ],
    expect: [["paths/~1subscribe/post/security", "remove", "N", 1]],
  },
  {
    id: "AD-SECURITY-075",
    title: "scope `delta:cedar` to security scheme `amber` in operation `POST /subscribe`",
    covers: ["cmx:oasdiff:data/cases::security/api-security-scope-added", "oasdiff:api-security-scope-added"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/subscribe": { post: { responses: {}, security: [{ amber: ["birch:cedar"] }] } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/subscribe": { post: { responses: {}, security: [{ amber: ["birch:cedar", "delta:cedar"] }] } } },
      },
    ],
    expect: [["paths/~1subscribe/post/security/0/amber/1", "add", "B", 1]],
  },
  {
    id: "AD-SECURITY-076",
    title: "scope `delta:cedar` from security scheme `amber` in operation `POST /subscribe`",
    covers: ["cmx:oasdiff:data/cases::security/api-security-scope-removed", "oasdiff:api-security-scope-removed"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/subscribe": { post: { responses: {}, security: [{ amber: ["birch:cedar", "delta:cedar"] }] } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/subscribe": { post: { responses: {}, security: [{ amber: ["birch:cedar"] }] } } },
      },
    ],
    expect: [["paths/~1subscribe/post/security/0/amber/1", "remove", "N", 1]],
  },
  {
    id: "AD-SECURITY-077",
    title: "security scheme component `Amber`",
    covers: ["cmx:oasdiff:data/cases::security/component-security-added", "oasdiff:api-security-component-added"],
    docs: [
      { openapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" }, paths: {} },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {},
        components: { securitySchemes: { Amber: { type: "http", scheme: "basic" } } },
      },
    ],
    expect: [["components/securitySchemes/Amber", "add", "U", 1]],
  },
  {
    id: "AD-SECURITY-078",
    title: "`in` of security scheme component `amber` from `header` to `query` (+8 more)",
    covers: [
      "cmx:oasdiff:data/cases::security/component-security-api-key-in-updated",
      "cmx:oasdiff:data/cases::security/component-security-api-key-name-updated",
      "cmx:oasdiff:data/cases::security/component-security-bearer-format-updated",
      "cmx:oasdiff:data/cases::security/component-security-http-scheme-updated",
      "cmx:oasdiff:data/cases::security/component-security-open-id-connect-url-updated",
      "cmx:oasdiff:data/cases::security/component-security-type-updated-wire-fields-not-repeated",
      "oasdiff:api-security-component-api-key-in-changed",
      "oasdiff:api-security-component-api-key-name-changed",
      "oasdiff:api-security-component-bearer-format-changed",
      "oasdiff:api-security-component-http-scheme-changed",
      "oasdiff:api-security-component-openid-connect-url-changed",
      "oasdiff:api-security-component-type-changed",
    ],
    notes: ["RC-conv-unused-security-scheme"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {},
        components: {
          securitySchemes: {
            amber: { type: "apiKey", in: "header", name: "X-BIRCH-Key" },
            cedar: { type: "apiKey", in: "header", name: "X-DELTA-Key" },
            fable: { type: "http", scheme: "bearer", bearerFormat: "GARNET" },
            indigo: { type: "http", scheme: "basic" },
            jasper: { type: "openIdConnect", openIdConnectUrl: "https://example.kestrel/.lagoon-maple/nectar-onyx" },
            quartz: { type: "apiKey", in: "header", name: "X-RAVEN-Key" },
          },
        },
      },
      {
        components: {
          securitySchemes: {
            amber: { in: "query", name: "X-BIRCH-Key", type: "apiKey" },
            cedar: { in: "header", name: "X-Ember", type: "apiKey" },
            fable: { bearerFormat: "harbor", scheme: "bearer", type: "http" },
            indigo: { scheme: "bearer", type: "http" },
            jasper: {
              openIdConnectUrl: "https://pepper.example.kestrel/.lagoon-maple/nectar-onyx",
              type: "openIdConnect",
            },
            quartz: { scheme: "bearer", type: "http" },
          },
        },
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {},
      },
    ],
    expect: [
      ["components/securitySchemes/amber/in", "replace", "U", 1],
      ["components/securitySchemes/cedar/name", "replace", "U", 1],
      ["components/securitySchemes/fable/bearerFormat", "replace", "A", 1],
      ["components/securitySchemes/indigo/scheme", "replace", "U", 1],
      ["components/securitySchemes/jasper/openIdConnectUrl", "replace", "U", 1],
      ["components/securitySchemes/quartz/in", "remove", "U", 1],
      ["components/securitySchemes/quartz/name", "remove", "U", 1],
      ["components/securitySchemes/quartz/type", "replace", "U", 1],
      ["components/securitySchemes/quartz/scheme", "add", "U", 1],
    ],
  },
  {
    id: "AD-SECURITY-079",
    title: "`name` of security scheme component `amber` from `X-BIRCH-Key` to `x-birch-key`",
    covers: [
      "cmx:oasdiff:data/cases::security/component-security-api-key-query-name-case-changed",
      "oasdiff:api-security-component-api-key-name-changed",
    ],
    notes: ["RC-conv-unused-security-scheme"],
    docs: [
      {
        components: { securitySchemes: { amber: { in: "query", name: "X-BIRCH-Key", type: "apiKey" } } },
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {},
      },
      {
        components: { securitySchemes: { amber: { in: "query", name: "x-birch-key", type: "apiKey" } } },
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {},
      },
    ],
    expect: [["components/securitySchemes/amber/name", "replace", "U", 1]],
  },
  {
    id: "AD-SECURITY-080",
    title: "`scheme` of security scheme component `amber` from `basic` to `Basic`",
    covers: ["cmx:oasdiff:data/cases::security/component-security-http-scheme-case-changed"],
    notes: ["RC-conv-annotation-only"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        security: [{ amber: [] }],
        paths: {},
        components: { securitySchemes: { amber: { type: "http", scheme: "basic" } } },
      },
      {
        components: { securitySchemes: { amber: { scheme: "Basic", type: "http" } } },
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {},
        security: [{ amber: [] }],
      },
    ],
    expect: [["components/securitySchemes/amber/scheme", "replace", "A", 1]],
  },
  {
    id: "AD-SECURITY-081",
    title: "`fable:garnet` `Text 2` to flows.implicit.scopes in security scheme component `amber` (+4 more)",
    covers: [
      "cmx:oasdiff:data/cases::security/component-security-oauth-scope-added",
      "cmx:oasdiff:data/cases::security/component-security-oauth-scope-updated",
      "cmx:oasdiff:data/cases::security/component-security-oauth-token-updated",
      "cmx:oasdiff:data/cases::security/component-security-oauth-url-updated",
      "cmx:oasdiff:data/cases::security/component-security-type-updated",
      "oasdiff:api-security-component-oauth-scope-added",
      "oasdiff:api-security-component-oauth-scope-changed",
      "oasdiff:api-security-component-oauth-token-url-changed",
      "oasdiff:api-security-component-oauth-url-changed",
      "oasdiff:api-security-component-type-changed",
    ],
    notes: ["RC-conv-unused-security-scheme"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {},
        components: {
          securitySchemes: {
            amber: {
              type: "oauth2",
              flows: { implicit: { authorizationUrl: "http://example.birch/cedar/delta/ember", scopes: {} } },
            },
            harbor: {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "http://example.indigo/jasper/kestrel/lagoon",
                  scopes: { "maple:nectar": "Text 2" },
                },
              },
            },
            onyx: {
              type: "oauth2",
              flows: { implicit: { authorizationUrl: "http://example.pepper/quartz/raven/saffron", scopes: {} } },
            },
            umber: {
              type: "oauth2",
              flows: { implicit: { authorizationUrl: "http://example.velvet/willow/yarrow/zephyr", scopes: {} } },
            },
            basil: { type: "oauth2", flows: {} },
          },
        },
      },
      {
        components: {
          securitySchemes: {
            amber: {
              flows: {
                implicit: {
                  authorizationUrl: "http://example.birch/cedar/delta/ember",
                  scopes: { "fable:garnet": "Text 2" },
                },
              },
              type: "oauth2",
            },
            harbor: {
              flows: {
                implicit: {
                  authorizationUrl: "http://example.indigo/jasper/kestrel/lagoon",
                  scopes: { "maple:nectar": "Text 3" },
                },
              },
              type: "oauth2",
            },
            onyx: {
              flows: {
                implicit: {
                  authorizationUrl: "http://example.pepper/quartz/raven/saffron",
                  scopes: {},
                  tokenUrl: "http://example.timber.pepper/quartz/raven/saffron",
                },
              },
              type: "oauth2",
            },
            umber: {
              flows: { implicit: { authorizationUrl: "http://example.acorn.velvet/willow/yarrow/zephyr", scopes: {} } },
              type: "oauth2",
            },
            basil: { flows: {}, type: "http" },
          },
        },
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.0",
        paths: {},
      },
    ],
    expect: [
      ["components/securitySchemes/amber/flows/implicit/scopes/fable:garnet", "add", "U", 1],
      ["components/securitySchemes/harbor/flows/implicit/scopes/maple:nectar", "replace", "U", 1],
      ["components/securitySchemes/onyx/flows/implicit/tokenUrl", "add", "U", 1],
      ["components/securitySchemes/umber/flows/implicit/authorizationUrl", "replace", "U", 1],
      ["components/securitySchemes/basil/type", "replace", "U", 1],
    ],
  },
  {
    id: "AD-SECURITY-082",
    title: "`fable:garnet` `Text 1` from flows.implicit.scopes in security scheme component `amber`",
    covers: [
      "cmx:oasdiff:data/cases::security/component-security-oauth-scope-removed",
      "oasdiff:api-security-component-oauth-scope-removed",
    ],
    docs: [
      {
        components: {
          securitySchemes: {
            amber: {
              flows: {
                implicit: {
                  authorizationUrl: "http://example.birch/cedar/delta/ember",
                  scopes: { "fable:garnet": "Text 1" },
                },
              },
              type: "oauth2",
            },
          },
        },
        info: { title: "Text 2", version: "1.0.0" },
        openapi: "3.0.0",
        paths: {},
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 2", version: "1.0.0" },
        paths: {},
        components: {
          securitySchemes: {
            amber: {
              type: "oauth2",
              flows: { implicit: { authorizationUrl: "http://example.birch/cedar/delta/ember", scopes: {} } },
            },
          },
        },
      },
    ],
    expect: [["components/securitySchemes/amber/flows/implicit/scopes/fable:garnet", "remove", "U", 1]],
  },
  {
    id: "AD-SECURITY-083",
    title: "security scheme component `Amber`",
    covers: ["cmx:oasdiff:data/cases::security/component-security-removed", "oasdiff:api-security-component-removed"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {},
        components: { securitySchemes: { Amber: { type: "http", scheme: "basic" } } },
      },
      { openapi: "3.0.0", info: { title: "Text 1", version: "1.0.0" }, paths: {} },
    ],
    expect: [["components/securitySchemes/Amber", "remove", "U", 1]],
  },
  {
    id: "AD-SECURITY-084",
    title: "security scheme `basic` from a security requirement of global security (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::security/path-and-webhook-inherit-root-security",
      "oasdiff:api-security-added",
      "oasdiff:api-security-removed",
    ],
    notes: ["RC-conv-global-security-location"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        security: [{ basic: [] }],
        webhooks: { amber: { post: { security: [{ basic: [] }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        security: [{ bearer: [] }],
        webhooks: { amber: { post: { security: [{ basic: [] }] } } },
      },
    ],
    expect: [
      ["security/0/basic", "remove", "N", 1],
      ["security/0/bearer", "add", "B", 1],
    ],
  },
  {
    id: "AD-SECURITY-085",
    title: "security scheme `basic` from a security requirement of global security (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::security/webhook-inherits-root-security",
      "oasdiff:api-security-added",
      "oasdiff:api-security-removed",
    ],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ basic: [] }], webhooks: {} },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, security: [{ bearer: [] }], webhooks: {} },
    ],
    expect: [
      ["security/0/basic", "remove", "N", 1],
      ["security/0/bearer", "add", "B", 1],
    ],
  },
  {
    id: "AD-SECURITY-086",
    title: "extension `x-amber-birch` (+46 more)",
    covers: [
      "cmx:oasdiff:diff/diff_test.go::TestAddedSecurityOAuthFlows",
      "cmx:oasdiff:diff/diff_test.go::TestHeaderDeleted",
      "cmx:oasdiff:diff/diff_test.go::TestSchemaDiff_AddedSchemas",
      "cmx:oasdiff:diff/diff_test.go::TestSchemaDiff_MediaTypeDeleted",
      "cmx:oasdiff:diff/diff_test.go::TestSchemaDiff_MediaTypeModified",
      "cmx:oasdiff:diff/diff_test.go::TestSchemaDiff_ModifiedSchemas",
      "cmx:oasdiff:diff/diff_test.go::TestSchemaDiff_ModifiedSchemasOldNil",
      "cmx:oasdiff:diff/diff_test.go::TestSchemaDiff_RequiredAdded",
    ],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        "x-amber-birch": null,
        "x-amber-cedar": "delta",
        externalDocs: { url: "https://ember.fable" },
        tags: [
          { name: "security", description: "Text 2", "x-amber-birch": null },
          { name: "garnet", description: "Harbor" },
        ],
        servers: [{ url: "ember.fable", "x-amber-birch": null }],
        security: [{ indigo: [] }],
        paths: {
          "/jasper/{kestrel}/{lagoon}/maple/security-nectar": {
            "x-amber-birch": null,
            parameters: [{ in: "path", name: "kestrel", required: true, schema: {} }],
            get: {
              operationId: "Onyx",
              "x-amber-birch": null,
              "x-pepper": true,
              tags: ["security"],
              parameters: [
                {
                  in: "query",
                  name: "quartz",
                  "x-amber-birch": null,
                  content: { "application/json": { "x-amber-birch": null, schema: {} } },
                },
                {
                  in: "header",
                  name: "user",
                  content: {
                    "application/json": { schema: { type: "object", properties: { name: { type: "string" } } } },
                  },
                },
                { in: "cookie", name: "Text 14", content: { "application/json": { schema: { type: "object" } } } },
                {
                  in: "query",
                  name: "raven",
                  examples: { "0": { value: "garnet" } },
                  schema: { "x-amber-birch": null },
                },
                { in: "query", name: "saffron", schema: { maxLength: 29 } },
                { in: "path", name: "kestrel", required: true, schema: {} },
                { in: "path", name: "lagoon", required: true, schema: {} },
              ],
              responses: {
                "200": { description: "Text 3" },
                "201": { description: "Text 4", content: { "application/xml": { schema: { type: "string" } } } },
                "400": { description: "Text 5", content: { "application/json": { schema: { type: "string" } } } },
              },
            },
          },
          "/jasper/{kestrel}/{lagoon}/timber-umber": {
            get: {
              parameters: [
                { in: "header", name: "X-Velvet-Name", schema: {} },
                { in: "path", name: "kestrel", required: true, schema: { enum: ["willow-yarrow"] } },
                { in: "path", name: "lagoon", required: true, schema: {} },
                { in: "header", name: "zephyr-acorn", schema: { $ref: "#/components/schemas/zephyr-acorn" } },
              ],
              responses: {
                default: {
                  description: "Text 6",
                  headers: { "X-Basil-Cobalt": { schema: { type: "Text 12" }, description: "Text 7" } },
                },
              },
              servers: [],
            },
          },
          "/subscribe": {
            post: {
              summary: "Text 8",
              callbacks: {
                dahlia: {
                  egret: {
                    post: {
                      requestBody: {
                        required: true,
                        content: {
                          "application/json": {
                            schema: {
                              type: "object",
                              properties: { message: { type: "number", example: "Text 9" } },
                              required: ["message"],
                            },
                            encoding: {
                              fennel: { contentType: "Text 10", style: "spaceDelimited" },
                              ginger: {
                                contentType: "Text 11",
                                headers: { i: { schema: { type: "Text 12" }, description: "Text 12" } },
                              },
                            },
                          },
                        },
                      },
                      responses: {
                        "200": {
                          description: "Text 13",
                          links: {
                            "Text 14": { operationId: "garnet", description: "Text 14" },
                            hazel: { operationId: "garnet", description: "Text 14" },
                            cedar: { operationId: "Onyx" },
                          },
                        },
                      },
                    },
                  },
                  iris: {
                    post: {
                      requestBody: { required: true, content: { "application/json": { schema: { type: "object" } } } },
                      responses: { "200": { description: "Text 13" } },
                    },
                  },
                },
              },
              responses: { default: { description: "Text 1" } },
            },
          },
          "/juniper": {
            post: {
              security: [{ indigo: [] }, { Kelp: [] }],
              summary: "Text 8",
              responses: { default: { description: "Text 1" } },
            },
          },
        },
        components: {
          schemas: { "zephyr-acorn": { additionalProperties: true }, lilac: {} },
          parameters: {
            "zephyr-acorn": {
              name: "zephyr-acorn",
              in: "header",
              schema: { $ref: "#/components/schemas/zephyr-acorn" },
            },
          },
          headers: {
            "Text 14": { schema: { $ref: "#/components/schemas/zephyr-acorn" } },
            mango: { schema: { $ref: "#/components/schemas/zephyr-acorn" } },
            nutmeg: { content: { "application/json": { schema: { type: "object" } } } },
          },
          requestBodies: {
            garnet: {
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    discriminator: { propertyName: "olive" },
                    properties: {
                      olive: { type: "string" },
                      peach: { type: "string" },
                      quince: { type: "number" },
                      time: { type: "Text 12" },
                      radish: { type: "object" },
                    },
                  },
                },
              },
            },
          },
          securitySchemes: {
            Sage: { type: "http", scheme: "bearer" },
            Kelp: {
              "x-amber-birch": null,
              type: "oauth2",
              flows: {
                authorizationCode: {
                  authorizationUrl: "https://ember.tulip/velvet",
                  tokenUrl: "https://ember.tulip/saffron",
                  scopes: { vanilla: "Text 15", walnut: "Text 16" },
                },
              },
            },
          },
          responses: { "Text 3": { description: "Text 17" } },
        },
      },
      {
        info: {
          title: "Text 6",
          version: "1.0.1",
          contact: { email: "yucca@ember.fable", url: "www.ember.fable" },
          license: { name: "zinnia" },
        },
        openapi: "3.0.3",
        paths: {
          "/jasper/{kestrel}/{lagoon}/maple/security-nectar": {
            get: {
              parameters: [
                { in: "query", name: "quartz", content: { "application/json": { schema: { required: ["type"] } } } },
                { in: "header", name: "user", schema: { type: "string" } },
                { in: "cookie", name: "Text 14", content: { "application/json": { schema: { type: "string" } } } },
                { in: "query", name: "raven", schema: {} },
                { in: "query", name: "saffron", schema: {} },
                { in: "path", name: "kestrel", required: true, schema: {} },
                { in: "path", name: "lagoon", required: true, schema: {} },
              ],
              responses: {
                "201": { description: "Text 4", content: { "application/xml": { schema: { type: "object" } } } },
                default: { description: "Text 1" },
              },
            },
          },
          "/jasper/{kestrel}/{lagoon}/timber-umber": {
            get: {
              parameters: [
                { in: "header", name: "X-Velvet-Name", schema: {} },
                { in: "path", name: "kestrel", required: true, schema: { enum: ["willow-yarrow"] } },
                { in: "path", name: "lagoon", required: true, schema: {} },
              ],
              responses: { default: { description: "Text 1" } },
              servers: [
                {
                  url: "https://www.alder.fable",
                  description: "2",
                  variables: { name: { default: "bramble", enum: ["bramble", "clover"] }, title: { default: "dune" } },
                  "x-birch": null,
                },
              ],
            },
          },
        },
        components: {
          schemas: {
            elm: {
              additionalProperties: false,
              properties: {
                email: {
                  description: "Text 18",
                  example: "fern.grove@heath.fable",
                  format: "email",
                  pattern:
                    "^(?:[a-islet-JADE-9.!#$%&'*+\\/=?^_`{|}~-]+@[a-islet-JADE-9](?:[a-islet-JADE-9-]{0,61}[a-islet-JADE-9])?(?:\\.[a-islet-JADE-9](?:[a-islet-JADE-9-]{0,61}[a-islet-JADE-9])?)*)$",
                  type: "string",
                },
              },
              type: "object",
            },
            "zephyr-acorn": { additionalProperties: false },
            lilac: { additionalProperties: false },
          },
          responses: { default: { description: "Text 1" } },
          headers: {
            "Text 14": { schema: { $ref: "#/components/schemas/zephyr-acorn" } },
            nutmeg: { content: { "application/json": { schema: { type: "string" } } } },
          },
          securitySchemes: {
            Sage: {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "https://example.fable/jasper/kelp/knoll",
                  scopes: { "larch:moss": "Text 19", 'nettle:moss"': "Text 20" },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["x-amber-birch", "remove", "A", 1],
      ["x-amber-cedar", "remove", "A", 1],
      ["externalDocs", "remove", "A", 1],
      ["tags", "remove", "A", 1],
      ["servers", "remove", "A", 1],
      ["security", "remove", "N", 1],
      ["info/title", "replace", "A", 1],
      ["info/version", "replace", "A", 1],
      ["info/contact", "add", "A", 1],
      ["info/license", "add", "A", 1],
      ["paths/~1jasper~1{kestrel}~1{lagoon}~1maple~1security-nectar/x-amber-birch", "remove", "A", 1],
      ["paths/~1jasper~1{kestrel}~1{lagoon}~1maple~1security-nectar/get/operationId", "remove", "A", 1],
      ["paths/~1jasper~1{kestrel}~1{lagoon}~1maple~1security-nectar/get/x-amber-birch", "remove", "A", 1],
      ["paths/~1jasper~1{kestrel}~1{lagoon}~1maple~1security-nectar/get/x-pepper", "remove", "A", 1],
      ["paths/~1jasper~1{kestrel}~1{lagoon}~1maple~1security-nectar/get/tags/0", "remove", "A", 1],
      ["paths/~1jasper~1{kestrel}~1{lagoon}~1maple~1security-nectar/get/parameters/0/x-amber-birch", "remove", "A", 1],
      [
        "paths/~1jasper~1{kestrel}~1{lagoon}~1maple~1security-nectar/get/parameters/0/content/application~1json/x-amber-birch",
        "remove",
        "A",
        1,
      ],
      [
        "paths/~1jasper~1{kestrel}~1{lagoon}~1maple~1security-nectar/get/parameters/0/content/application~1json/schema/required/0",
        "add",
        "B",
        1,
      ],
      ["paths/~1jasper~1{kestrel}~1{lagoon}~1maple~1security-nectar/get/parameters/1/content", "remove", "B", 1],
      ["paths/~1jasper~1{kestrel}~1{lagoon}~1maple~1security-nectar/get/parameters/1/schema", "add", "B", 1],
      [
        "paths/~1jasper~1{kestrel}~1{lagoon}~1maple~1security-nectar/get/parameters/2/content/application~1json/schema/type",
        "replace",
        "B",
        1,
      ],
      ["paths/~1jasper~1{kestrel}~1{lagoon}~1maple~1security-nectar/get/parameters/3/examples", "remove", "A", 1],
      [
        "paths/~1jasper~1{kestrel}~1{lagoon}~1maple~1security-nectar/get/parameters/3/schema/x-amber-birch",
        "remove",
        "A",
        1,
      ],
      [
        "paths/~1jasper~1{kestrel}~1{lagoon}~1maple~1security-nectar/get/parameters/4/schema/maxLength",
        "remove",
        "N",
        1,
      ],
      ["paths/~1jasper~1{kestrel}~1{lagoon}~1maple~1security-nectar/get/responses/200", "remove", "B", 1],
      ["paths/~1jasper~1{kestrel}~1{lagoon}~1maple~1security-nectar/get/responses/400", "remove", "N", 1],
      [
        "paths/~1jasper~1{kestrel}~1{lagoon}~1maple~1security-nectar/get/responses/201/content/application~1xml/schema/type",
        "replace",
        "B",
        1,
      ],
      ["paths/~1jasper~1{kestrel}~1{lagoon}~1maple~1security-nectar/get/responses/default", "add", "N", 1],
      ["paths/~1jasper~1{kestrel}~1{lagoon}~1timber-umber/get/parameters/3", "remove", "B", 1],
      ["paths/~1jasper~1{kestrel}~1{lagoon}~1timber-umber/get/responses/default/headers", "remove", "N", 1],
      ["paths/~1jasper~1{kestrel}~1{lagoon}~1timber-umber/get/responses/default/description", "replace", "A", 1],
      ["paths/~1jasper~1{kestrel}~1{lagoon}~1timber-umber/get/servers/0", "add", "A", 1],
      ["paths/~1subscribe/post", "remove", "B", 1],
      ["paths/~1juniper/post", "remove", "B", 1],
      ["components/schemas/zephyr-acorn/additionalProperties", "replace", "B", 1],
      ["components/schemas/lilac/additionalProperties", "add", "U", 1],
      ["components/schemas/elm", "add", "U", 1],
      ["components/parameters/zephyr-acorn", "remove", "U", 1],
      ["components/headers/mango", "remove", "U", 1],
      ["components/headers/nutmeg/content/application~1json/schema/type", "replace", "U", 1],
      ["components/requestBodies/garnet", "remove", "U", 1],
      ["components/securitySchemes/Kelp", "remove", "U", 1],
      ["components/securitySchemes/Sage/scheme", "remove", "U", 1],
      ["components/securitySchemes/Sage/type", "replace", "U", 1],
      ["components/securitySchemes/Sage/flows", "add", "U", 1],
      ["components/responses/Text 3", "remove", "U", 1],
      ["components/responses/default", "add", "U", 1],
    ],
  },
  {
    id: "AD-SECURITY-087",
    title: "no change",
    covers: ["cmx:oasdiff:diff/diff_test.go::TestDiff_EmptySecurityRequirementNoPanic"],
    docs: [
      { openapi: "3.0.0", info: { title: "Text 1", version: "1.0" }, paths: {}, security: [{}] },
      { openapi: "3.0.0", info: { title: "Text 1", version: "1.0" }, paths: {}, security: [{}] },
    ],
    expect: [],
  },
  {
    id: "AD-SECURITY-088",
    title: "scope `delta:cedar` from security scheme `amber` in global security",
    covers: ["cmx:oasdiff:diff/diff_test.go::TestSecurityRequirementModified"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        security: [{ amber: ["birch:cedar", "delta:cedar"] }],
        paths: {},
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        security: [{ amber: ["birch:cedar"] }],
        paths: {},
      },
    ],
    expect: [["security/0/amber/1", "remove", "N", 1]],
  },
  {
    id: "AD-SECURITY-089",
    title: "security requirement `Cedar` to operation `POST /amber` (+9 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Add alternative authentication method",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Add mandatory authentication method",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Add scope for authentication method",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Add security with authentication method",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Remove alternative authentication method",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Remove mandatory authentication method",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Remove scope for authentication method",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Remove security with authentication method",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Update scope for authentication method",
    ],
    notes: ["RC-harness-location-heuristic-fork-paths", "RC-conv-schema-convention", "RC-fork-security-removal"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": { post: { security: [{ Birch: [] }], responses: {} } },
          "/delta": { post: { security: [{ Ember: [] }], responses: {} } },
          "/garnet": { post: { security: [{ harbor: [] }], responses: {} } },
          "/jasper": { post: { responses: {} } },
          "/lagoon": { post: { security: [{ Maple: [] }, { Nectar: [] }], responses: {} } },
          "/onyx": { post: { security: [{ Pepper: [], Quartz: [] }], responses: {} } },
          "/raven": { post: { security: [{ saffron: ["timber"] }], responses: {} } },
          "/umber": { post: { security: [{ Velvet: [] }], responses: {} } },
          "/willow": { post: { security: [{ yarrow: ["zephyr"] }], responses: {} } },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": { post: { security: [{ Birch: [] }, { Cedar: [] }], responses: {} } },
          "/delta": { post: { security: [{ Ember: [], Fable: [] }], responses: {} } },
          "/garnet": { post: { security: [{ harbor: ["indigo"] }], responses: {} } },
          "/jasper": { post: { security: [{ kestrel: [] }], responses: {} } },
          "/lagoon": { post: { security: [{ Maple: [] }], responses: {} } },
          "/onyx": { post: { security: [{ Pepper: [] }], responses: {} } },
          "/raven": { post: { security: [{ saffron: [] }], responses: {} } },
          "/umber": { post: { responses: {} } },
          "/willow": { post: { security: [{ yarrow: ["acorn"] }], responses: {} } },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/security/1", "add", "N", 1],
      ["paths/~1delta/post/security/0/Fable", "add", "B", 1],
      ["paths/~1garnet/post/security/0/harbor/0", "add", "B", 1],
      ["paths/~1jasper/post/security", "add", "B", 1],
      ["paths/~1lagoon/post/security/1", "remove", "B", 1],
      ["paths/~1onyx/post/security/0/Quartz", "remove", "N", 1],
      ["paths/~1raven/post/security/0/saffron/0", "remove", "N", 1],
      ["paths/~1umber/post/security", "remove", "N", 1],
      ["paths/~1willow/post/security/0/yarrow/0", "remove", "N", 1],
      ["paths/~1willow/post/security/0/yarrow/0", "add", "B", 1],
    ],
  },
]
