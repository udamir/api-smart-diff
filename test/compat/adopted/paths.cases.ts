// Adopted cases, paths: 26 asd-authored cases covering 40 original tests of other diff tools
// (anicca 2, fork 3, libopenapi 20, oasdiff 7, openapi-changes 1, openapitools 7); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-PATHS-001",
    title: "no change",
    covers: ["cmx:anicca:src/diff/paths.rs::path_added", "cmx:anicca:src/diff/paths.rs::path_removed"],
    notes: ["CONV-empty-path-item-ignored"],
    docs: [
      { openapi: "3.0.0", info: { title: "Text 1", version: "1" }, paths: { "/birch": {} } },
      { openapi: "3.0.0", info: { title: "Text 1", version: "1" }, paths: { "/amber": {} } },
    ],
    expect: [],
  },
  {
    id: "AD-PATHS-002",
    title: "operation `GET /amber/birch/cedar` (+3 more)",
    covers: [
      "cmx:fork:test/openapi.diff.test.ts::Openapi3 operation changes Should compare operations with different paths",
      "cmx:fork:test/openapi.diff.test.ts::Openapi3 operation changes Should find add operation change for compare operation mode",
      "cmx:fork:test/openapi.diff.test.ts::Openapi3 operation changes Should find remove operation change for compare operation mode",
    ],
    notes: ["RC-harness-fork-only-options-or-partial-assertion"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "0.0.1", title: "Text 1" },
        paths: {
          "/amber/birch/cedar": {
            get: {
              summary: "Text 2",
              responses: {
                "200": {
                  description: "Text 3",
                  content: {
                    "application/json": { schema: { type: "object", description: "Text 4", title: "Text 5" } },
                  },
                },
              },
            },
          },
          "/harbor/indigo/jasper": {
            get: {
              summary: "Text 2",
              responses: {
                "200": {
                  description: "Text 3",
                  content: {
                    "application/json": { schema: { type: "object", description: "Text 4", title: "Text 5" } },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "0.0.1", title: "Text 1" },
        paths: {
          "/amber/delta/cedar": {
            post: {
              summary: "Text 2",
              responses: {
                "200": {
                  description: "Text 3",
                  content: {
                    "application/json": { schema: { type: "object", description: "Text 4", title: "Text 5" } },
                  },
                },
              },
            },
          },
          "/ember/fable/garnet": {
            get: {
              summary: "Text 2",
              responses: {
                "200": {
                  description: "Text 3",
                  content: {
                    "application/json": { schema: { type: "object", description: "Text 4", title: "Text 5" } },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch~1cedar/get", "remove", "B", 1],
      ["paths/~1harbor~1indigo~1jasper/get", "remove", "B", 1],
      ["paths/~1amber~1delta~1cedar/post", "add", "N", 1],
      ["paths/~1ember~1fable~1garnet/get", "add", "N", 1],
    ],
  },
  {
    id: "AD-PATHS-003",
    title: "annotation (description) of operation `GET /amber/birch` from `Text 1` to `Text 3` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/document_test.go::TestCompareDocuments_OpenAPI_ModifyPaths"],
    docs: [
      {
        openapi: 3.1,
        paths: {
          "/amber/birch": { get: { description: "Text 1" } },
          "/amber/cedar": { get: { description: "Text 2" } },
        },
      },
      {
        openapi: 3.1,
        paths: {
          "/amber/birch": { get: { description: "Text 3" } },
          "/amber/cedar": { get: { description: "Text 4" } },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get/description", "replace", "A", 1],
      ["paths/~1amber~1cedar/get/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-PATHS-004",
    title: "`additionalOperations` from path `/x` (+5 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/openapi32_breaking_rules_test.go::TestAdditionalOperationsConfigurableBreakingRules#1",
      "cmx:libopenapi:what-changed/model/openapi32_breaking_rules_test.go::TestAdditionalOperationsConfigurableBreakingRules#2",
      "cmx:libopenapi:what-changed/model/paths_test.go::TestComparePaths_v3_ModifyOp",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": { additionalOperations: { AMBER: { summary: "Text 2" } } },
          "/birch/cedar": { get: { description: "Text 2" } },
          "x-delta": "ember",
          "/garnet/harbor": { post: { description: "Text 3" } },
          "/indigo/jasper": { head: { description: "Text 4" } },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": { get: { summary: "Text 3" } },
          "/birch/cedar": { get: { description: "Text 5" } },
          "x-delta": "fable",
          "/garnet/harbor": { post: { description: "Text 6" } },
          "/indigo/jasper": { head: { description: "Text 7" } },
        },
      },
    ],
    expect: [
      ["paths/~1x/additionalOperations", "remove", "U", 1],
      ["paths/~1x/get", "add", "N", 1],
      ["paths/~1birch~1cedar/get/description", "replace", "A", 1],
      ["paths/~1garnet~1harbor/post/description", "replace", "A", 1],
      ["paths/~1indigo~1jasper/head/description", "replace", "A", 1],
      ["paths/x-delta", "replace", "A", 1],
    ],
  },
  {
    id: "AD-PATHS-005",
    title: "operation `QUERY /x`",
    covers: [
      "cmx:libopenapi:what-changed/model/openapi32_breaking_rules_test.go::TestQueryMethodAddedConfigurable#1",
      "cmx:libopenapi:what-changed/model/openapi32_breaking_rules_test.go::TestQueryMethodAddedConfigurable#2",
    ],
    notes: ["RC-harness-custom-rule-config"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: {} } } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: {}, query: { summary: "Text 2", operationId: "amber" } } },
      },
    ],
    expect: [["paths/~1x/query", "add", "N", 1]],
  },
  {
    id: "AD-PATHS-006",
    title: "operation `QUERY /x` (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/openapi32_breaking_rules_test.go::TestQueryMethodConfigurableBreakingRules#1",
      "cmx:libopenapi:what-changed/model/openapi32_breaking_rules_test.go::TestQueryMethodConfigurableBreakingRules#2",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { query: { summary: "Text 2", operationId: "amber" } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { summary: "Text 3" } } },
      },
    ],
    expect: [
      ["paths/~1x/query", "remove", "B", 1],
      ["paths/~1x/get", "add", "N", 1],
    ],
  },
  {
    id: "AD-PATHS-007",
    title: "annotation (summary) of operation `GET /x` from `Text 2` to `Text 5` (+2 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/path_item_query_test.go::TestComparePathItems_AllOperationsIncludingQuery",
    ],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { summary: "Text 2" }, post: { summary: "Text 3" }, query: { summary: "Text 4" } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { summary: "Text 5" }, post: { summary: "Text 6" }, query: { summary: "Text 7" } } },
      },
    ],
    expect: [
      ["paths/~1x/get/summary", "replace", "A", 1],
      ["paths/~1x/post/summary", "replace", "A", 1],
      ["paths/~1x/query/summary", "replace", "A", 1],
    ],
  },
  {
    id: "AD-PATHS-008",
    title: "operation `QUERY /x`",
    covers: ["cmx:libopenapi:what-changed/model/path_item_query_test.go::TestComparePathItems_QueryAdded"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: {} } } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {},
            query: {
              summary: "Text 2",
              operationId: "amber",
              requestBody: { required: true, content: { "application/json": { schema: { type: "object" } } } },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/query", "add", "N", 1]],
  },
  {
    id: "AD-PATHS-009",
    title: "annotation (summary) of operation `QUERY /x` from `Text 2` to `Text 4` (+3 more)",
    covers: ["cmx:libopenapi:what-changed/model/path_item_query_test.go::TestComparePathItems_QueryModified"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": { query: { summary: "Text 2", operationId: "amber", responses: { "200": { description: "Text 3" } } } },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            query: {
              summary: "Text 4",
              operationId: "birch",
              requestBody: { required: true, content: { "application/json": { schema: { type: "object" } } } },
              responses: { "200": { description: "Text 5" } },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/query/summary", "replace", "A", 1],
      ["paths/~1x/query/operationId", "replace", "A", 1],
      ["paths/~1x/query/responses/200/description", "replace", "A", 1],
      ["paths/~1x/query/requestBody", "add", "B", 1],
    ],
  },
  {
    id: "AD-PATHS-010",
    title: "operation `QUERY /x`",
    covers: ["cmx:libopenapi:what-changed/model/path_item_query_test.go::TestComparePathItems_QueryRemoved"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {},
            query: {
              summary: "Text 2",
              operationId: "amber",
              requestBody: { required: true, content: { "application/json": { schema: { type: "object" } } } },
            },
          },
        },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: {} } } },
    ],
    expect: [["paths/~1x/query", "remove", "B", 1]],
  },
  {
    id: "AD-PATHS-011",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/path_item_test.go::TestComparePathItem_V3"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { trace: {}, parameters: [], "x-amber": "birch." } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { trace: {}, parameters: [], "x-amber": "birch." } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-PATHS-012",
    title: "operation `GET /x` (+7 more)",
    covers: ["cmx:libopenapi:what-changed/model/path_item_test.go::TestComparePathItem_V3_AddMethods"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": {} } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: { description: "Text 2" },
            put: { description: "Text 3" },
            post: { description: "Text 4" },
            delete: { description: "Text 5" },
            patch: { description: "Text 6" },
            options: { description: "Text 7" },
            head: { description: "Text 8" },
            trace: { description: "Text 9" },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/get", "add", "N", 1],
      ["paths/~1x/put", "add", "N", 1],
      ["paths/~1x/post", "add", "N", 1],
      ["paths/~1x/delete", "add", "N", 1],
      ["paths/~1x/patch", "add", "N", 1],
      ["paths/~1x/options", "add", "N", 1],
      ["paths/~1x/head", "add", "N", 1],
      ["paths/~1x/trace", "add", "N", 1],
    ],
  },
  {
    id: "AD-PATHS-013",
    title: "operation `AMBER /x`",
    covers: ["cmx:libopenapi:what-changed/model/path_item_test.go::TestComparePathItem_V3_AdditionalMethodsAdd"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { additionalOperations: {} } } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { additionalOperations: { amber: { description: "Text 2" } } } },
      },
    ],
    expect: [["paths/~1x/additionalOperations/amber", "add", "A", 1]],
  },
  {
    id: "AD-PATHS-014",
    title: "`additionalOperations` to path `/x`",
    covers: ["cmx:libopenapi:what-changed/model/path_item_test.go::TestComparePathItem_V3_AdditionalMethodsAddTop"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": {} } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { additionalOperations: { amber: { description: "Text 2" } } } },
      },
    ],
    expect: [["paths/~1x/additionalOperations", "add", "U", 1]],
  },
  {
    id: "AD-PATHS-015",
    title: "operation `AMBER /x`",
    covers: ["cmx:libopenapi:what-changed/model/path_item_test.go::TestComparePathItem_V3_AdditionalMethodsRemove"],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { additionalOperations: { amber: { description: "Text 2" } } } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { additionalOperations: {} } } },
    ],
    expect: [["paths/~1x/additionalOperations/amber", "remove", "A", 1]],
  },
  {
    id: "AD-PATHS-016",
    title: "`additionalOperations` from path `/x`",
    covers: ["cmx:libopenapi:what-changed/model/path_item_test.go::TestComparePathItem_V3_AdditionalMethodsRemoveTop"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { additionalOperations: { amber: { description: "Text 2" } } } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": {} } },
    ],
    expect: [["paths/~1x/additionalOperations", "remove", "U", 1]],
  },
  {
    id: "AD-PATHS-017",
    title: "annotation (summary) of path `/x` from `Text 2` to `Text 13` (+12 more)",
    covers: ["cmx:libopenapi:what-changed/model/path_item_test.go::TestComparePathItem_V3_Modify"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            summary: "Text 2",
            description: "Text 3",
            get: { description: "Text 4" },
            put: { description: "Text 5" },
            post: { description: "Text 6" },
            delete: { description: "Text 7" },
            patch: { description: "Text 8" },
            "Text 9": { description: "Text 9" },
            "Text 10": { description: "Text 10" },
            trace: { description: "Text 11" },
            servers: [{ url: "https://amber.birch" }],
            parameters: [],
            "x-cedar": "delta.",
            additionalOperations: { ember: { description: "Text 12" } },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            summary: "Text 13",
            description: "Text 14",
            get: { description: "Text 15" },
            put: { description: "Text 16" },
            post: { description: "Text 17" },
            delete: { description: "Text 18" },
            patch: { description: "Text 19" },
            "Text 9": { description: "Text 20" },
            "Text 10": { description: "Text 21" },
            trace: { description: "Text 22" },
            servers: [{ url: "https://amber.birch", description: "Text 23" }],
            parameters: [],
            "x-cedar": "fable.",
            additionalOperations: { ember: { description: "Text 24" } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/summary", "replace", "A", 1],
      ["paths/~1x/description", "replace", "A", 1],
      ["paths/~1x/get/description", "replace", "A", 1],
      ["paths/~1x/put/description", "replace", "A", 1],
      ["paths/~1x/post/description", "replace", "A", 1],
      ["paths/~1x/delete/description", "replace", "A", 1],
      ["paths/~1x/patch/description", "replace", "A", 1],
      ["paths/~1x/Text 9/description", "replace", "A", 1],
      ["paths/~1x/Text 10/description", "replace", "A", 1],
      ["paths/~1x/trace/description", "replace", "A", 1],
      ["paths/~1x/servers/0/description", "add", "A", 1],
      ["paths/~1x/x-cedar", "replace", "A", 1],
      ["paths/~1x/additionalOperations/ember/description", "replace", "U", 1],
    ],
  },
  {
    id: "AD-PATHS-018",
    title: "operation `GET /x` (+7 more)",
    covers: ["cmx:libopenapi:what-changed/model/path_item_test.go::TestComparePathItem_V3_RemoveMethods"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: { description: "Text 2" },
            put: { description: "Text 3" },
            post: { description: "Text 4" },
            delete: { description: "Text 5" },
            patch: { description: "Text 6" },
            options: { description: "Text 7" },
            head: { description: "Text 8" },
            trace: { description: "Text 9" },
          },
        },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": {} } },
    ],
    expect: [
      ["paths/~1x/get", "remove", "B", 1],
      ["paths/~1x/put", "remove", "B", 1],
      ["paths/~1x/post", "remove", "B", 1],
      ["paths/~1x/delete", "remove", "B", 1],
      ["paths/~1x/patch", "remove", "B", 1],
      ["paths/~1x/options", "remove", "B", 1],
      ["paths/~1x/head", "remove", "B", 1],
      ["paths/~1x/trace", "remove", "B", 1],
    ],
  },
  {
    id: "AD-PATHS-019",
    title: "operation `POST /garnet/{indigo}`",
    covers: [
      "cmx:openapitools:PathDiffTest.java::testDiffWithSimilarBeginningPaths",
      "cmx:openapitools:PathDiffTest.java::testMultiplePathWithSameSignature",
      "cmx:openapitools:PathDiffTest.java::testSameTemplateDifferentMethods",
    ],
    notes: ["HA-openapitools-noop-or-render-only"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber/birch-{cedar}_name-{delta}": { get: { responses: {} } },
          "/ember/{fable}": { get: { responses: {} } },
          "/garnet/{harbor}": { get: { responses: {} } },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber/birch-{cedar}_name-{delta}": { get: { responses: {} } },
          "/ember/{fable}": { get: { responses: {} } },
          "/garnet/{harbor}": { get: { responses: {} } },
          "/garnet/{indigo}": {
            post: {
              tags: ["garnet"],
              summary: "Text 2",
              description: "",
              operationId: "jasper",
              parameters: [
                { name: "indigo", in: "path", description: "Text 3", required: true, schema: { type: "integer" } },
              ],
              responses: { "405": { description: "Text 4" } },
            },
          },
        },
      },
    ],
    expect: [["paths/~1garnet~1{indigo}/post", "add", "N", 1]],
  },
  {
    id: "AD-PATHS-020",
    title: "`/amber/{birch}` to `/amber/{delta}` of paths (+1 more)",
    covers: ["cmx:openapitools:PathDiffTest.java::testEqual"],
    notes: ["CONV-path-template-param-rename"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber/{birch}": {
            get: {
              tags: ["amber"],
              summary: "Text 2",
              description: "",
              operationId: "cedar",
              parameters: [
                { name: "birch", in: "path", description: "Text 3", required: true, schema: { type: "integer" } },
              ],
              responses: { "405": { description: "Text 4" } },
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber/{delta}": {
            get: {
              tags: ["amber"],
              summary: "Text 2",
              description: "",
              operationId: "cedar",
              parameters: [
                { name: "delta", in: "path", description: "Text 3", required: true, schema: { type: "integer" } },
              ],
              responses: { "405": { description: "Text 4" } },
            },
          },
        },
      },
    ],
    expect: [
      ["paths", "rename", "N", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["paths/~1amber~1{delta}/get/parameters/0/name", "replace", "N", 1],
    ],
  },
  {
    id: "AD-PATHS-021",
    title: "operation `GET /delta/{id}` (+1 more)",
    covers: [
      "cmx:openapitools:backcompat/PathsBCTest.java::changedButCompatible",
      "cmx:openapitools:backcompat/PathsBCTest.java::decreased",
      "cmx:openapitools:backcompat/PathsBCTest.java::unchanged",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber/{id}": { get: { responses: {} } },
          "/delta/{id}": {
            get: {
              operationId: "ember",
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { type: "string" } } } },
              },
            },
          },
          "/fable/{id}": { get: { responses: {} } },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber/{id}": { get: { responses: {} } },
          "/amber/{id}/birch": {
            get: {
              operationId: "cedar",
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { type: "string" } } } },
              },
            },
          },
          "/fable/{id}": { get: { responses: {} } },
        },
      },
    ],
    expect: [
      ["paths/~1delta~1{id}/get", "remove", "B", 1],
      ["paths/~1amber~1{id}~1birch/get", "add", "N", 1],
    ],
  },
  {
    id: "AD-PATHS-022",
    title: "operation `GET /amber`",
    covers: ["cmx:openapi-changes:cmd/compact_report_test.go::TestCompactReportHighlightsRemovedPath"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { get: { responses: { "200": { description: "Text 2" } } } } },
      },
      { openapi: "3.0.3", info: { title: "Text 1", version: "1.0.0" }, paths: {} },
    ],
    expect: [["paths/~1amber/get", "remove", "B", 1]],
  },
  {
    id: "AD-PATHS-023",
    title: "API version from `1.0.0` to `2.0.0` (+2 more)",
    covers: ["cmx:oasdiff:checker/ignore_test.go::TestIgnoreOnlyIncludedSubpaths"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber/birch": { get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } } },
          "/amber/cedar": { get: { summary: "Text 4", responses: { "200": { description: "Text 3" } } } },
        },
      },
      { openapi: "3.0.0", info: { title: "Text 1", version: "2.0.0" }, paths: {} },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1birch/get", "remove", "B", 1],
      ["paths/~1amber~1cedar/get", "remove", "B", 1],
    ],
  },
  {
    id: "AD-PATHS-024",
    title: "API version from `1.0.0` to `2.0.0` (+3 more)",
    covers: ["cmx:oasdiff:checker/ignore_test.go::TestIgnoreSubpath"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": { get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } } },
          "/amber/birch": { get: { summary: "Text 4", responses: { "200": { description: "Text 3" } } } },
          "/amber/cedar": { get: { summary: "Text 5", responses: { "200": { description: "Text 3" } } } },
        },
      },
      { openapi: "3.0.0", info: { title: "Text 1", version: "2.0.0" }, paths: {} },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/get", "remove", "B", 1],
      ["paths/~1amber~1birch/get", "remove", "B", 1],
      ["paths/~1amber~1cedar/get", "remove", "B", 1],
    ],
  },
  {
    id: "AD-PATHS-025",
    title: "operation `GET /amber/birch` (+1 more)",
    covers: [
      "cmx:oasdiff:diff/diff_test.go::TestGetPathsDiff_BasicDiff",
      "cmx:oasdiff:diff/webhooks_diff_test.go::TestWebhooks_BothEmpty",
    ],
    notes: ["RC-harness-diff-report-structure"],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { responses: { "200": { description: "Text 2" } } } } },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { post: { responses: { "200": { description: "Text 2" } } } } },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get", "remove", "B", 1],
      ["paths/~1amber~1birch/post", "add", "N", 1],
    ],
  },
  {
    id: "AD-PATHS-026",
    title: "tag `Birch` to operation `GET /a` (+1 more)",
    covers: [
      "cmx:oasdiff:internal/changelog_test.go::Test_Changelog_WithMatchPath#changelog:base.yaml->revision.yaml --format -p",
      "cmx:oasdiff:internal/changelog_test.go::Test_Changelog_WithUnmatchPath#changelog:base.yaml->revision.yaml --format -q",
      "cmx:oasdiff:internal/changelog_test.go::Test_Changelog_WithoutMatchPath#changelog:base.yaml->revision.yaml --format",
    ],
    notes: ["RC-harness-cli-options"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "amber" },
        paths: { "/a": { get: { responses: {} } }, "/b": { get: { responses: {} } } },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "amber" },
        paths: { "/a": { get: { tags: ["Birch"], responses: {} } }, "/b": { get: { tags: ["Birch"], responses: {} } } },
      },
    ],
    expect: [
      ["paths/~1a/get/tags/0", "add", "A", 1],
      ["paths/~1b/get/tags/0", "add", "A", 1],
    ],
  },
]
