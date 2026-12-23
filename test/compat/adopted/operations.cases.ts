// Adopted cases, operations: 53 asd-authored cases covering 95 original tests of other diff tools
// (anicca 4, compat-suites 19, criteo-comparator 6, fork 8, libopenapi 28, oasdiff 24, openapitools 5, optic 1); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-OPERATIONS-001",
    title: "annotation (operationId) `amber/birch` to operation `GET /a` (+2 more)",
    covers: [
      "cmx:anicca:src/diff/operations.rs::operation_id_changed_from_none_to_some",
      "cmx:anicca:src/diff/path_items.rs::operations_added",
      "cmx:anicca:src/diff/path_items.rs::operations_removed",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/a": { get: { responses: {} } },
          "/cedar": {},
          "/delta": { get: { operationId: "delta/get", responses: { "200": { description: "Text 2" } } } },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/a": { get: { operationId: "amber/birch", responses: {} } },
          "/cedar": { get: { operationId: "cedar/get", responses: { "200": { description: "Text 2" } } } },
          "/delta": {},
        },
      },
    ],
    expect: [
      ["paths/~1a/get/operationId", "add", "A", 1],
      ["paths/~1cedar/get", "add", "N", 1],
      ["paths/~1delta/get", "remove", "B", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-002",
    title: "annotation (operationId) of operation `GET /a` from `amber-birch` to `amber/birch`",
    covers: ["cmx:anicca:src/diff/operations.rs::operation_id_changed_from_some_to_some"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1" },
        paths: { "/a": { get: { operationId: "amber-birch", responses: {} } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1" },
        paths: { "/a": { get: { operationId: "amber/birch", responses: {} } } },
      },
    ],
    expect: [["paths/~1a/get/operationId", "replace", "A", 1]],
  },
  {
    id: "AD-OPERATIONS-003",
    title: 'API version from `"1.0"` to `"2.0"` (+2 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(added_operation)"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/Paths": { get: { responses: {} } },
          "/amber/Operations": { post: { responses: {} } },
          "/amber/Parameters/{a}": { get: { responses: {} } },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/Paths": { get: { responses: {} }, post: { operationId: "Birch", responses: {} } },
          "/amber/Operations": { post: { responses: {} }, head: { operationId: "Cedar", responses: {} } },
          "/amber/Parameters/{a}": { get: { responses: {} } },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1Paths/post", "add", "N", 1],
      ["paths/~1amber~1Operations/head", "add", "N", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-004",
    title: 'API version from `"1.0"` to `"2.0"` (+1 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(added_path)"],
    docs: [
      { openapi: "3.0.1", info: { title: "Text 1", version: "1.0" }, paths: {} },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: { "/amber/Paths": { get: { operationId: "Birch", responses: {} } } },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1Paths/get", "add", "N", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-005",
    title: 'API version from `"1.0"` to `"2.0"` (+2 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(long_running_operation)"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/Parameters": {
            get: { responses: {}, "x-birch-cedar-delta-operation": true },
            put: { responses: {}, "x-birch-cedar-delta-operation": false },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/Parameters": {
            get: { responses: {} },
            put: { responses: {}, "x-birch-cedar-delta-operation": true },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1Parameters/get/x-birch-cedar-delta-operation", "remove", "A", 1],
      ["paths/~1amber~1Parameters/put/x-birch-cedar-delta-operation", "replace", "A", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-006",
    title: 'API version from `"1.0"` to `"2.0"` (+3 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(modified_operation_id)"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/Paths": { get: { operationId: "Birch", responses: {} } },
          "/amber/Operations": { get: { responses: {} }, post: { operationId: "Cedar", responses: {} } },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/Paths": { get: { operationId: "Delta", responses: {} } },
          "/amber/Operations": { get: { operationId: "Ember", responses: {} }, post: { responses: {} } },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1Paths/get/operationId", "replace", "A", 1],
      ["paths/~1amber~1Operations/get/operationId", "add", "A", 1],
      ["paths/~1amber~1Operations/post/operationId", "remove", "A", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-007",
    title: 'API version from `"1.0"` to `"2.0"` (+1 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(removed_operation)"],
    notes: ["CONV-criteo-warning-scale"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: { "/amber/Operations": { get: { responses: {} }, post: { operationId: "Birch", responses: {} } } },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: { "/amber/Operations": { get: { responses: {} } } },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1Operations/post", "remove", "B", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-008",
    title: 'API version from `"1.0"` to `"2.0"` (+2 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(removed_path)"],
    notes: ["CONV-criteo-warning-scale"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/Parameters/{a}": { get: { operationId: "Birch", responses: {} } },
          "/amber/Responses": { get: { operationId: "Cedar", responses: {} } },
        },
      },
      { openapi: "3.0.1", info: { title: "Text 1", version: "2.0" }, paths: {} },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1Parameters~1{a}/get", "remove", "B", 1],
      ["paths/~1amber~1Responses/get", "remove", "B", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-009",
    title: "annotation (description) `Text 2` to operation `GET /amber/birch/user-cedar/user-delta/{id}/ember/{id}`",
    covers: ["cmx:fork:test/bugs.test.ts::Real Data should not report diffs for duplicated parameters"],
    docs: [
      {
        openapi: "3.1.1",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber/birch/user-cedar/user-delta/{id}/ember/{id}": { get: {} } },
      },
      {
        openapi: "3.1.1",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber/birch/user-cedar/user-delta/{id}/ember/{id}": { get: { description: "Text 2" } } },
      },
    ],
    expect: [["paths/~1amber~1birch~1user-cedar~1user-delta~1{id}~1ember~1{id}/get/description", "add", "A", 1]],
  },
  {
    id: "AD-OPERATIONS-010",
    title: "no change",
    covers: [
      "cmx:fork:test/openapi.classification.test.ts::Openapi3 classification test Replace paths with compare operations mode",
    ],
    docs: [
      { openapi: "3.0.0", info: { version: "0.0.1", title: "Text 1" }, paths: {} },
      { openapi: "3.0.0", info: { version: "0.0.1", title: "Text 1" }, paths: {} },
    ],
    expect: [],
  },
  {
    id: "AD-OPERATIONS-011",
    title: "operation `GET /amber/birch` (+19 more)",
    covers: [
      "cmx:fork:test/openapi.diff.test.ts::Openapi3 operation changes Add parameter",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Add description of operation external doc",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Add new method",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Add new path",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Add operation description",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Add operation external doc",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Add operationId value",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Add tag",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Remove description of operation external doc",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Remove method",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Remove operation description",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Remove operation external doc",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Remove operationId value",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Remove path",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Update description of operation external doc",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Update operation description",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Update operation summary",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Update operationId value",
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Update url of operation external doc",
    ],
    notes: ["RC-harness-location-heuristic-fork-paths"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber/birch": { get: { parameters: [], responses: { "200": { description: "Text 2", content: {} } } } },
          "/delta": { get: { externalDocs: { url: "https://example.ember" }, responses: {} } },
          "/fable": { get: { responses: {} } },
          "/harbor": { get: { responses: {} } },
          "/indigo": { get: { responses: {} } },
          "/kestrel": { get: { responses: {} } },
          "/maple": { get: { responses: {} } },
          "/onyx": { get: { externalDocs: { description: "Text 2", url: "https://example.pepper" }, responses: {} } },
          "/quartz": { get: { responses: {} }, post: { responses: { "200": { description: "Text 2", content: {} } } } },
          "/raven": { get: { description: "Text 2", responses: {} } },
          "/saffron": {
            get: { externalDocs: { description: "Text 2", url: "https://example.timber" }, responses: {} },
          },
          "/umber": { get: { operationId: "velvet", responses: {} } },
          "/willow": { get: { responses: { "200": { description: "Text 2", content: {} } } } },
          "/yarrow": { get: { externalDocs: { description: "Text 2", url: "https://example.zephyr" }, responses: {} } },
          "/acorn": { get: { description: "Text 2", responses: {} } },
          "/basil": { get: { summary: "Text 2", responses: {} } },
          "/cobalt": { get: { operationId: "dahlia", responses: {} } },
          "/fennel": { get: { externalDocs: { url: "https://example.ginger" }, responses: {} } },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber/{cedar}": {
            get: {
              parameters: [{ name: "cedar", in: "path", schema: { type: "string" } }],
              responses: { "200": { description: "Text 2", content: {} } },
            },
          },
          "/delta": { get: { externalDocs: { description: "Text 2", url: "https://example.ember" }, responses: {} } },
          "/fable": { get: { responses: {} }, post: { responses: { "200": { description: "Text 2", content: {} } } } },
          "/garnet": { get: { responses: { "200": { description: "Text 2", content: {} } } } },
          "/harbor": { get: { description: "Text 2", responses: {} } },
          "/indigo": { get: { externalDocs: { description: "Text 2", url: "https://example.jasper" }, responses: {} } },
          "/kestrel": { get: { operationId: "lagoon", responses: {} } },
          "/maple": { get: { tags: ["nectar"], responses: {} } },
          "/onyx": { get: { externalDocs: { url: "https://example.pepper" }, responses: {} } },
          "/quartz": { get: { responses: {} } },
          "/raven": { get: { responses: {} } },
          "/saffron": { get: { responses: {} } },
          "/umber": { get: { responses: {} } },
          "/yarrow": { get: { externalDocs: { description: "Text 3", url: "https://example.zephyr" }, responses: {} } },
          "/acorn": { get: { description: "Text 3", responses: {} } },
          "/basil": { get: { summary: "Text 3", responses: {} } },
          "/cobalt": { get: { operationId: "egret", responses: {} } },
          "/fennel": { get: { externalDocs: { url: "https://hazel.ginger" }, responses: {} } },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get", "remove", "B", 1],
      ["paths/~1delta/get/externalDocs/description", "add", "A", 1],
      ["paths/~1fable/post", "add", "N", 1],
      ["paths/~1harbor/get/description", "add", "A", 1],
      ["paths/~1indigo/get/externalDocs", "add", "A", 1],
      ["paths/~1kestrel/get/operationId", "add", "A", 1],
      ["paths/~1maple/get/tags/0", "add", "A", 1],
      ["paths/~1onyx/get/externalDocs/description", "remove", "A", 1],
      ["paths/~1quartz/post", "remove", "B", 1],
      ["paths/~1raven/get/description", "remove", "A", 1],
      ["paths/~1saffron/get/externalDocs", "remove", "A", 1],
      ["paths/~1umber/get/operationId", "remove", "A", 1],
      ["paths/~1willow/get", "remove", "B", 1],
      ["paths/~1yarrow/get/externalDocs/description", "replace", "A", 1],
      ["paths/~1acorn/get/description", "replace", "A", 1],
      ["paths/~1basil/get/summary", "replace", "A", 1],
      ["paths/~1cobalt/get/operationId", "replace", "A", 1],
      ["paths/~1fennel/get/externalDocs/url", "replace", "A", 1],
      ["paths/~1amber~1{cedar}/get", "add", "N", 1],
      ["paths/~1garnet/get", "add", "N", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-012",
    title: "`/amber` to `/delta/ember/amber` of paths (+2 more)",
    covers: [
      "cmx:fork:test/openapi.pathAndMethodMapping.test.ts::Path and method mapping Move prefix from server to path",
    ],
    notes: ["RC-conv-server-prefix-path-matching"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "0.0.1", title: "Text 1" },
        paths: { "/amber": { get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } } } },
        servers: [{ url: "https://birch.cedar/delta/ember" }],
      },
      {
        openapi: "3.0.0",
        info: { version: "0.0.1", title: "Text 1" },
        paths: {
          "/delta/ember/amber": { get: { summary: "Text 2", responses: { "200": { description: "Text 4" } } } },
        },
        servers: [{ url: "https://birch.cedar" }],
      },
    ],
    expect: [
      ["paths", "rename", "A", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["paths/~1delta~1ember~1amber/get/responses/200/description", "replace", "A", 1],
      ["servers/0/url", "replace", "A", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-013",
    title: "`//amber` to `/amber` of paths",
    covers: ["cmx:fork:test/openapi.pathAndMethodMapping.test.ts::Path and method mapping Remove mistyped slashes"],
    notes: ["RC-conv-server-prefix-path-matching"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "0.0.1", title: "Text 1" },
        paths: { "//amber": { get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } } } },
      },
      {
        openapi: "3.0.0",
        info: { version: "0.0.1", title: "Text 1" },
        paths: { "/amber": { get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } } } },
      },
    ],
    expect: [["paths", "rename", "A", 1]],
  },
  {
    id: "AD-OPERATIONS-014",
    title: "operation `GET /amber/birch/{id}/`",
    covers: [
      "cmx:fork:test/openapi.pathAndMethodMapping.test.ts::Path and method mapping Should distinguish between path with and without trailing slash",
    ],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: { "/amber/birch/{id}": { get: { responses: {} } } },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/birch/{id}": { get: { responses: {} } },
          "/amber/birch/{id}/": {
            get: {
              summary: "Text 2",
              operationId: "cedar",
              responses: {
                "200": { description: "Text 3", content: { "application/json": { schema: { type: "string" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1amber~1birch~1{id}~1/get", "add", "N", 1]],
  },
  {
    id: "AD-OPERATIONS-015",
    title: "`/amber` to `/cedar/delta/amber` of paths (+1 more)",
    covers: [
      "cmx:fork:test/openapi.pathAndMethodMapping.test.ts::Path and method mapping Should match operation when prefix moved from path item object servers to path",
    ],
    notes: ["RC-conv-renamed-path-inner-diff-at-before-key"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            servers: [{ url: "https://example.birch/cedar/delta" }],
            get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/cedar/delta/amber": {
            servers: [{ url: "https://example.birch" }],
            get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } },
          },
        },
      },
    ],
    expect: [
      ["paths", "rename", "A", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["paths/~1cedar~1delta~1amber/servers/0/url", "replace", "A", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-016",
    title: "server URL from `https://example.amber/birch/cedar` to `https://example.amber` (+1 more)",
    covers: [
      "cmx:fork:test/openapi.pathAndMethodMapping.test.ts::Path and method mapping Should match operation when prefix moved from root servers to path",
    ],
    notes: ["RC-conv-server-prefix-path-matching"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        servers: [{ url: "https://example.amber/birch/cedar" }],
        paths: { "/delta": { get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } } } },
      },
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        servers: [{ url: "https://example.amber" }],
        paths: {
          "/birch/cedar/delta": { get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } } },
        },
      },
    ],
    expect: [
      ["servers/0/url", "replace", "A", 1],
      ["paths", "rename", "A", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-017",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { security: [{ amber: [] }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { security: [{ amber: [] }] } } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-OPERATIONS-018",
    title: "callback `amber` of operation `GET /x`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_AddCallback"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: { callbacks: {} } } } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { callbacks: { amber: { birch: { post: { description: "Text 2" } } } } } } },
      },
    ],
    expect: [["paths/~1x/get/callbacks/amber", "add", "N", 1]],
  },
  {
    id: "AD-OPERATIONS-019",
    title: "callbacks `amber`, `cedar` to operation `GET /x`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_AddCallbacks"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: {} } } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              callbacks: {
                amber: { "{$request.query.birch}": { post: { description: "Text 2" } } },
                cedar: { delta: { post: { description: "Text 3" } } },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/callbacks", "add", "N", 1]],
  },
  {
    id: "AD-OPERATIONS-020",
    title: "delta parameter `cedar`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_AddParam"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{}, { name: "amber", in: "birch" }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{}, { name: "amber", in: "birch" }, { name: "cedar", in: "delta" }] } } },
      },
    ],
    expect: [["paths/~1x/get/parameters/2", "add", "N", 1]],
  },
  {
    id: "AD-OPERATIONS-021",
    title: "parameter `amber` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_AddParams"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: {} } } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ name: "amber" }, { name: "birch", in: "cedar" }] } } },
      },
    ],
    expect: [
      ["paths/~1x/get/parameters/0", "add", "N", 1],
      ["paths/~1x/get/parameters/1", "add", "N", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-022",
    title: "Request Body",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_AddRequestBody"],
    notes: ["RC-conv-loosening-non-breaking"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: {} } } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { requestBody: { description: "Text 2" } } } },
      },
    ],
    expect: [["paths/~1x/get/requestBody", "add", "N", 1]],
  },
  {
    id: "AD-OPERATIONS-023",
    title: "delta parameter `cedar`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_AddRequiredParam"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{}, { name: "amber", in: "birch" }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: { parameters: [{}, { name: "amber", in: "birch" }, { name: "cedar", in: "delta", required: true }] },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/parameters/2", "add", "B", 1]],
  },
  {
    id: "AD-OPERATIONS-024",
    title: "security requirement `amber` to operation `GET /x`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_AddSecurity"],
    notes: ["RC-tool-libopenapi-security-requirement-direction"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: { security: [] } } } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { security: [{ amber: ["birch"] }] } } },
      },
    ],
    expect: [["paths/~1x/get/security/0", "add", "B", 1]],
  },
  {
    id: "AD-OPERATIONS-025",
    title: "server `https://cedar.delta`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_AddServer"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { servers: [{ url: "https://amber.birch" }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { servers: [{ url: "https://amber.birch" }, { url: "https://cedar.delta" }] } } },
      },
    ],
    expect: [["paths/~1x/get/servers/1", "add", "A", 1]],
  },
  {
    id: "AD-OPERATIONS-026",
    title: "servers `https://amber.birch`, `https://cedar.delta` to operation `GET /x`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_AddServerToOp"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: {} } } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { servers: [{ url: "https://amber.birch" }, { url: "https://cedar.delta" }] } } },
      },
    ],
    expect: [["paths/~1x/get/servers", "add", "A", 1]],
  },
  {
    id: "AD-OPERATIONS-027",
    title: "tag `cedar` to operation `GET /x`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_AddTag"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { tags: ["amber", "birch"] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { tags: ["amber", "birch", "cedar"] } } },
      },
    ],
    expect: [["paths/~1x/get/tags/2", "add", "A", 1]],
  },
  {
    id: "AD-OPERATIONS-028",
    title:
      "annotation (description) of operation `POST {$request.query.birch}` of callback `amber` from `Text 2` to `Text 3`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_ModifyCallback"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": { get: { callbacks: { amber: { "{$request.query.birch}": { post: { description: "Text 2" } } } } } },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": { get: { callbacks: { amber: { "{$request.query.birch}": { post: { description: "Text 3" } } } } } },
        },
      },
    ],
    expect: [["paths/~1x/get/callbacks/amber/{$request.query.birch}/post/description", "replace", "A", 1]],
  },
  {
    id: "AD-OPERATIONS-029",
    title: "extension `x-amber` of operation `GET /x`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_ModifyExtension"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { "x-amber": "birch" } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { "x-amber": "cedar!" } } },
      },
    ],
    expect: [["paths/~1x/get/x-amber", "replace", "A", 1]],
  },
  {
    id: "AD-OPERATIONS-030",
    title: "birch parameter `amber` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_ModifyParam"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{}, { name: "amber", in: "birch" }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{}, { name: "amber", in: "cedar" }] } } },
      },
    ],
    expect: [
      ["paths/~1x/get/parameters/1", "remove", "B", 1],
      ["paths/~1x/get/parameters/1", "add", "N", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-031",
    title: "annotation (description) of Request Body from `Text 2` to `Text 3`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_ModifyRequestBody"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { requestBody: { description: "Text 2" } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { requestBody: { description: "Text 3" } } } },
      },
    ],
    expect: [["paths/~1x/get/requestBody/description", "replace", "A", 1]],
  },
  {
    id: "AD-OPERATIONS-032",
    title: "scope `cedar.` to security scheme `amber` in operation `GET /x`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_ModifySecurity"],
    notes: ["RC-tool-libopenapi-security-requirement-direction"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { security: [{ amber: ["birch"] }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { security: [{ amber: ["birch", "cedar."] }] } } },
      },
    ],
    expect: [["paths/~1x/get/security/0/amber/1", "add", "B", 1]],
  },
  {
    id: "AD-OPERATIONS-033",
    title: "`description` `cedar!` to server `https://amber.birch`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_ModifyServers"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { servers: [{ url: "https://amber.birch" }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { servers: [{ url: "https://amber.birch", description: "cedar!" }] } } },
      },
    ],
    expect: [["paths/~1x/get/servers/0/description", "add", "A", 1]],
  },
  {
    id: "AD-OPERATIONS-034",
    title: "tag of operation `GET /x` from `birch` to `cedar`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_ModifyTag"],
    notes: ["RC-conv-metadata-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { tags: ["amber", "birch"] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { tags: ["amber", "cedar"] } } },
      },
    ],
    expect: [["paths/~1x/get/tags/1", "replace", "A", 1]],
  },
  {
    id: "AD-OPERATIONS-035",
    title: "callback `amber` of operation `GET /x`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_RemoveCallback"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { callbacks: { amber: { birch: { post: { description: "Text 2" } } } } } } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: { callbacks: {} } } } },
    ],
    expect: [["paths/~1x/get/callbacks/amber", "remove", "B", 1]],
  },
  {
    id: "AD-OPERATIONS-036",
    title: "callbacks `amber`, `cedar` from operation `GET /x`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_RemoveCallbacks"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              callbacks: {
                amber: { "{$request.query.birch}": { post: { description: "Text 2" } } },
                cedar: { delta: { post: { description: "Text 3" } } },
              },
            },
          },
        },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: {} } } },
    ],
    expect: [["paths/~1x/get/callbacks", "remove", "B", 1]],
  },
  {
    id: "AD-OPERATIONS-037",
    title: "delta parameter `cedar`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_RemoveParam"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{}, { name: "amber", in: "birch" }, { name: "cedar", in: "delta" }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{}, { name: "amber", in: "birch" }] } } },
      },
    ],
    expect: [["paths/~1x/get/parameters/2", "remove", "B", 1]],
  },
  {
    id: "AD-OPERATIONS-038",
    title: "parameter `amber` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_RemoveParams"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ name: "amber" }, { name: "birch", in: "cedar" }] } } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: {} } } },
    ],
    expect: [
      ["paths/~1x/get/parameters/0", "remove", "B", 1],
      ["paths/~1x/get/parameters/1", "remove", "B", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-039",
    title: "Request Body",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_RemoveRequestBody"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { requestBody: { description: "Text 2" } } } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: {} } } },
    ],
    expect: [["paths/~1x/get/requestBody", "remove", "B", 1]],
  },
  {
    id: "AD-OPERATIONS-040",
    title: "security requirement `amber` from operation `GET /x`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_RemoveSecurity"],
    notes: ["RC-conv-loosening-non-breaking"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { security: [{ amber: ["birch"] }] } } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: { security: [] } } } },
    ],
    expect: [["paths/~1x/get/security/0", "remove", "N", 1]],
  },
  {
    id: "AD-OPERATIONS-041",
    title: "server `https://cedar.delta`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_RemoveServer"],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { servers: [{ url: "https://amber.birch" }, { url: "https://cedar.delta" }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { servers: [{ url: "https://amber.birch" }] } } },
      },
    ],
    expect: [["paths/~1x/get/servers/1", "remove", "A", 1]],
  },
  {
    id: "AD-OPERATIONS-042",
    title: "servers `https://amber.birch`, `https://cedar.delta` from operation `GET /x`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestCompareOperations_V3_RemoveServerFromOp"],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { servers: [{ url: "https://amber.birch" }, { url: "https://cedar.delta" }] } } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: {} } } },
    ],
    expect: [["paths/~1x/get/servers", "remove", "A", 1]],
  },
  {
    id: "AD-OPERATIONS-043",
    title: "head parameter `amber`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestComparePathItem_V3_AddOptionalParam"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: {} } } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ in: "head", name: "amber", required: false }] } } },
      },
    ],
    expect: [["paths/~1x/get/parameters/0", "add", "N", 1]],
  },
  {
    id: "AD-OPERATIONS-044",
    title: "head parameter `amber`",
    covers: ["cmx:libopenapi:what-changed/model/operation_test.go::TestComparePathItem_V3_AddRequiredParam"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: {} } } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ in: "head", name: "amber", required: true }] } } },
      },
    ],
    expect: [["paths/~1x/get/parameters/0", "add", "B", 1]],
  },
  {
    id: "AD-OPERATIONS-045",
    title: "deprecated status to operation `GET /amber` (+5 more)",
    covers: [
      "cmx:openapitools:backcompat/OperationBCTest.java::changedButCompatible",
      "cmx:openapitools:backcompat/OperationBCTest.java::operationIdChangedButCompatible",
      "cmx:openapitools:backcompat/OperationBCTest.java::operationIdChangedInCompatibleWithFlagSet",
      "cmx:openapitools:backcompat/PathBCTest.java::changedButCompatible",
      "cmx:openapitools:backcompat/PathBCTest.java::opsDecreased",
      "cmx:oasdiff:data/cases::api-operation-id/operation-id-and-tags-changed",
      "oasdiff:api-operation-id-removed",
      "oasdiff:api-tag-added",
      "oasdiff:api-tag-removed",
    ],
    notes: ["CONV-openapitools-optin-prop-rules"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": { get: { responses: {} } },
          "/birch": { get: { operationId: "cedar", responses: {} } },
          "/ember": { post: { responses: {} } },
          "/garnet": {
            get: { responses: {} },
            post: {
              operationId: "harbor",
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { type: "string" } } } },
              },
            },
          },
          "/indigo": { get: { operationId: "jasper", tags: ["indigo"], responses: {} } },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": { get: { deprecated: true, responses: {} } },
          "/birch": { get: { operationId: "delta", responses: {} } },
          "/ember": {
            post: { responses: {} },
            put: {
              operationId: "fable",
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { type: "string" } } } },
              },
            },
          },
          "/garnet": { get: { responses: {} } },
          "/indigo": { get: { operationId: "kestrel", tags: ["lagoon"], responses: {} } },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/deprecated", "add", "D", 1],
      ["paths/~1birch/get/operationId", "replace", "A", 1],
      ["paths/~1ember/put", "add", "N", 1],
      ["paths/~1garnet/post", "remove", "B", 1],
      ["paths/~1indigo/get/operationId", "replace", "A", 1],
      ["paths/~1indigo/get/tags/0", "replace", "A", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-046",
    title: "`/amber/birch/{id}` to `/amber/birch/{cedar}` of paths (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::api-added/api-added-detects-modified-paths-with-path-param",
      "oasdiff:endpoint-added",
      "oasdiff:new-request-path-parameter",
      "oasdiff:request-parameter-removed",
    ],
    notes: ["RC-tool-oasdiff-unsatisfiable-or-equivalent"],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/birch/{id}": {
            parameters: [{ name: "cedar", in: "path", required: true }],
            get: { responses: { "200": { description: "Text 2" } } },
          },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/birch/{cedar}": {
            parameters: [{ name: "cedar", in: "path", required: true }],
            get: { responses: { "200": { description: "Text 2" } } },
            post: { responses: { "201": { description: "Text 2" } } },
          },
        },
      },
    ],
    expect: [
      ["paths", "rename", "N", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["paths/~1amber~1birch~1{cedar}/post", "add", "N", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-047",
    title: "operation `POST /amber/birch` (+19 more)",
    covers: [
      "cmx:oasdiff:data/cases::api-added/api-added-detects-new-paths-and-new-operations",
      "cmx:oasdiff:data/cases::api-removed/deprecation-no-sunset",
      "cmx:oasdiff:data/cases::api-removed/deprecation-past",
      "cmx:oasdiff:data/cases::api-removed/deprecation-path-mixed",
      "cmx:oasdiff:data/cases::api-removed/deprecation-path-mixed-rfc3339-sunset",
      "cmx:oasdiff:data/cases::api-removed/deprecation-path-past",
      "cmx:oasdiff:data/cases::api-removed/operation-removed",
      "cmx:oasdiff:data/cases::api-removed/path-deprecation-no-sunset",
      "cmx:oasdiff:data/cases::api-removed/remove-before-sunset",
      "cmx:oasdiff:data/cases::api-removed/remove-endpoint-with-invalid-sunset",
      "cmx:oasdiff:data/cases::api-removed/removed-path-for-alpha-breaking",
      "cmx:oasdiff:data/cases::api-removed/removed-path-for-draft-breaking",
      "cmx:oasdiff:diff/diff_test.go::TestDiff_ModifiedOperation",
      "oasdiff:endpoint-added",
      "oasdiff:api-removed-with-deprecation",
      "oasdiff:api-path-removed-before-sunset",
      "oasdiff:api-removed-without-deprecation",
      "oasdiff:api-path-removed-with-deprecation",
      "oasdiff:api-removed-before-sunset",
      "oasdiff:api-path-sunset-parse",
      "oasdiff:api-path-removed-without-deprecation",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/birch": { get: { responses: {} } },
          "/delta/ember": {
            post: { responses: {} },
            get: { deprecated: true, responses: { "200": { description: "Text 2" } } },
          },
          "/fable/garnet": {
            post: { responses: {} },
            get: { deprecated: true, "x-harbor": "2022-08-10", responses: { "200": { description: "Text 2" } } },
          },
          "/indigo/jasper": {
            get: { deprecated: true, "x-kestrel": "2022-08-10", responses: { "200": { description: "Text 2" } } },
            post: { deprecated: true, "x-kestrel": "9999-08-10", responses: { "201": { description: "Text 2" } } },
          },
          "/lagoon/maple": {
            get: {
              deprecated: true,
              "x-nectar": "2022-08-10T00:00:00.000Z",
              responses: { "200": { description: "Text 2" } },
            },
            post: { deprecated: true, "x-nectar": "9999-08-10", responses: { "201": { description: "Text 2" } } },
          },
          "/onyx/pepper": {
            get: { deprecated: true, "x-quartz": "2022-08-10", responses: { "200": { description: "Text 2" } } },
            post: { deprecated: true, "x-quartz": "2022-07-10", responses: { "201": { description: "Text 2" } } },
          },
          "/raven/{saffron}/{timber}/umber-velvet": { put: {} },
          "/willow/yarrow": {
            get: { deprecated: true, responses: { "200": { description: "Text 2" } } },
            post: { deprecated: true, responses: { "201": { description: "Text 2" } } },
          },
          "/zephyr/acorn": {
            post: { responses: {} },
            get: { deprecated: true, "x-basil": "9999-08-10", responses: { "200": { description: "Text 2" } } },
          },
          "/cobalt/dahlia": {
            post: { responses: {} },
            get: { deprecated: true, "x-egret": "fennel-date", responses: { "200": { description: "Text 2" } } },
          },
          "/ginger/hazel": {
            post: { responses: { "201": { description: "Text 2" } } },
            get: { "x-iris-juniper": "kelp", responses: { "200": { description: "Text 2" } } },
          },
          "/mango/nutmeg": { post: { responses: { "200": { description: "Text 2" } } } },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/birch": { get: { responses: {} }, post: { responses: { "201": { description: "Text 2" } } } },
          "/amber/cedar": { get: { responses: { "200": { description: "Text 2" } } } },
          "/delta/ember": { post: { responses: {} } },
          "/fable/garnet": { post: { responses: {} } },
          "/raven/{saffron}/{timber}/umber-velvet": {},
          "/zephyr/acorn": { post: { responses: {} } },
          "/cobalt/dahlia": { post: { responses: {} } },
          "/ginger/lilac": { get: { responses: { "200": { description: "Text 2" } } } },
          "/mango/nutmeg": { get: { responses: { "200": { description: "Text 2" } } } },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/post", "add", "N", 1],
      ["paths/~1delta~1ember/get", "remove", "B", 1],
      ["paths/~1fable~1garnet/get", "remove", "B", 1],
      ["paths/~1indigo~1jasper/get", "remove", "B", 1],
      ["paths/~1indigo~1jasper/post", "remove", "B", 1],
      ["paths/~1lagoon~1maple/get", "remove", "B", 1],
      ["paths/~1lagoon~1maple/post", "remove", "B", 1],
      ["paths/~1onyx~1pepper/get", "remove", "B", 1],
      ["paths/~1onyx~1pepper/post", "remove", "B", 1],
      ["paths/~1raven~1{saffron}~1{timber}~1umber-velvet/put", "remove", "B", 1],
      ["paths/~1willow~1yarrow/get", "remove", "B", 1],
      ["paths/~1willow~1yarrow/post", "remove", "B", 1],
      ["paths/~1zephyr~1acorn/get", "remove", "B", 1],
      ["paths/~1cobalt~1dahlia/get", "remove", "B", 1],
      ["paths/~1ginger~1hazel/post", "remove", "B", 1],
      ["paths/~1ginger~1hazel/get", "remove", "B", 1],
      ["paths/~1mango~1nutmeg/post", "remove", "B", 1],
      ["paths/~1mango~1nutmeg/get", "add", "N", 1],
      ["paths/~1amber~1cedar/get", "add", "N", 1],
      ["paths/~1ginger~1lilac/get", "add", "N", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-048",
    title: "annotation (operationId) `Fable` to operation `POST /amber/birch.0/cedar` (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::api-operation-id/operation-id-added",
      "cmx:oasdiff:data/cases::api-operation-id/operation-id-updated",
      "oasdiff:api-operation-id-added",
      "oasdiff:api-operation-id-removed",
    ],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/birch.0/cedar": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/garnet/harbor.0/indigo": {
            post: {
              operationId: "jasper",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Delta: { properties: { ember: { properties: { id: { readOnly: true } } } } },
            Kestrel: { properties: { maple: { properties: { id: { readOnly: true } } } } },
          },
        },
      },
      {
        components: {
          schemas: {
            Delta: { properties: { ember: { properties: { id: { readOnly: true } } } } },
            Kestrel: { properties: { maple: { properties: { id: { readOnly: true } } } } },
          },
        },
        info: { title: "Text 1", version: "2.0" },
        openapi: "3.0.1",
        paths: {
          "/amber/birch.0/cedar": {
            post: {
              operationId: "Fable",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/garnet/harbor.0/indigo": {
            post: {
              operationId: "lagoon",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch.0~1cedar/post/operationId", "add", "A", 1],
      ["paths/~1garnet~1harbor.0~1indigo/post/operationId", "replace", "A", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-049",
    title: "annotation (operationId) `delta` from operation `POST /amber/birch.0/cedar`",
    covers: ["cmx:oasdiff:data/cases::api-operation-id/operation-id-removed", "oasdiff:api-operation-id-removed"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/birch.0/cedar": {
            post: {
              operationId: "delta",
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
        components: { schemas: { Ember: { properties: { fable: { properties: { id: { readOnly: true } } } } } } },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/birch.0/cedar": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Ember" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
        components: { schemas: { Ember: { properties: { fable: { properties: { id: { readOnly: true } } } } } } },
      },
    ],
    expect: [["paths/~1amber~1birch.0~1cedar/post/operationId", "remove", "A", 1]],
  },
  {
    id: "AD-OPERATIONS-050",
    title: "type definition of `birch` from `string` to `integer` in Request Body content (application/json) (+7 more)",
    covers: [
      "cmx:oasdiff:data/cases::oas32-custom-methods/change-under-query-method",
      "cmx:oasdiff:diff/oas32_custom_methods_test.go::TestDiff_CustomMethodAddedDeletedAndModified",
      "cmx:oasdiff:diff/oas32_custom_methods_test.go::TestDiff_CustomMethodEndpointsOnAddedAndDeletedPaths",
      "cmx:oasdiff:diff/oas32_custom_methods_test.go::TestDiff_QueryOperationModified",
      "oasdiff:api-path-removed-without-deprecation",
      "oasdiff:api-removed-without-deprecation",
      "oasdiff:endpoint-added",
      "oasdiff:endpoint-deprecated",
      "oasdiff:request-property-type-changed",
      "oasdiff:response-non-success-status-removed",
    ],
    docs: [
      {
        openapi: "3.2.0",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber": {
            query: {
              requestBody: {
                content: { "application/json": { schema: { properties: { birch: { type: "string" } } } } },
              },
              responses: { "418": { description: "Text 2" } },
            },
            additionalOperations: {
              CEDAR: {},
              DELTA: { operationId: "ember", responses: { "200": { description: "Text 3" } } },
            },
          },
          "/fable": {
            query: { operationId: "garnet", responses: { "200": { description: "Text 4" } } },
            additionalOperations: {
              HARBOR: { operationId: "indigo", responses: { "200": { description: "Text 4" } } },
            },
          },
        },
      },
      {
        openapi: "3.2.0",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber": {
            query: {
              requestBody: {
                content: { "application/json": { schema: { properties: { birch: { type: "integer" } } } } },
              },
              responses: {},
            },
            additionalOperations: {
              CEDAR: { deprecated: true },
              JASPER: { operationId: "kestrel", responses: { "200": { description: "Text 5" } } },
            },
          },
          "/lagoon": { query: { operationId: "maple", responses: { "200": { description: "Text 4" } } } },
        },
      },
    ],
    expect: [
      ["paths/~1amber/query/requestBody/content/application~1json/schema/properties/birch/type", "replace", "B", 1],
      ["paths/~1amber/query/responses/418", "remove", "N", 1],
      ["paths/~1amber/additionalOperations/DELTA", "remove", "B", 1],
      ["paths/~1amber/additionalOperations/CEDAR/deprecated", "add", "D", 1],
      ["paths/~1amber/additionalOperations/JASPER", "add", "N", 1],
      ["paths/~1fable/query", "remove", "B", 1],
      ["paths/~1fable/additionalOperations/HARBOR", "remove", "B", 1],
      ["paths/~1lagoon/query", "add", "N", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-051",
    title: "`/amber/{birch}` to `/amber/{kestrel}` of paths (+2 more)",
    covers: [
      "cmx:oasdiff:internal/breaking_changes_test.go::Test_DuplicatePathsFail#breaking:base.yaml->revision.yaml",
      "cmx:oasdiff:internal/breaking_changes_test.go::Test_DuplicatePathsOK#breaking:base.yaml->revision.yaml --include-path-params",
    ],
    notes: ["RC-harness-cli-options"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.11" },
        paths: {
          "/amber/{birch}": {
            get: {
              tags: ["amber"],
              summary: "Text 2",
              description: "Text 3",
              operationId: "cedar",
              parameters: [
                {
                  name: "birch",
                  in: "path",
                  description: "Text 4",
                  required: true,
                  schema: { type: "integer", format: "int64" },
                },
              ],
              responses: {
                "200": {
                  description: "Text 5",
                  content: {
                    "application/json": { schema: { $ref: "#/components/schemas/Amber" } },
                    "application/xml": { schema: { $ref: "#/components/schemas/Amber" } },
                  },
                },
                "400": { description: "Text 6" },
                "404": { description: "Text 7" },
              },
              security: [{ delta: [] }, { ember: ["fable:garnet", "harbor:garnet"] }],
            },
          },
        },
        components: { schemas: { Amber: { properties: { tags: { items: {} }, indigo: { enum: ["jasper"] } } } } },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.11" },
        paths: {
          "/amber/{kestrel}": {
            get: {
              tags: ["amber"],
              summary: "Text 2",
              description: "Text 3",
              operationId: "cedar",
              parameters: [
                {
                  name: "birch",
                  in: "path",
                  description: "Text 4",
                  required: true,
                  schema: { type: "integer", format: "int64" },
                },
              ],
              responses: {
                "201": {
                  description: "Text 5",
                  content: {
                    "application/json": { schema: { $ref: "#/components/schemas/Amber" } },
                    "application/xml": { schema: { $ref: "#/components/schemas/Amber" } },
                  },
                },
                "400": { description: "Text 6" },
                "404": { description: "Text 7" },
              },
              security: [{ delta: [] }, { ember: ["fable:garnet", "harbor:garnet"] }],
            },
          },
        },
        components: { schemas: { Amber: { properties: { tags: { items: {} }, indigo: { enum: ["jasper"] } } } } },
      },
    ],
    expect: [
      ["paths", "rename", "N", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["paths/~1amber~1{kestrel}/get/responses/200", "remove", "B", 1],
      ["paths/~1amber~1{kestrel}/get/responses/201", "add", "N", 1],
    ],
  },
  {
    id: "AD-OPERATIONS-052",
    title: "operation `GET /amber/birch`",
    covers: [
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/breaking-changes.test.ts::breaking changes ruleset operation removal",
    ],
    docs: [
      {
        openapi: "3.1.0",
        paths: { "/amber/birch": { get: { responses: {} } } },
        info: { version: "0.0.0", title: "Text 1" },
      },
      { openapi: "3.1.0", paths: {}, info: { version: "0.0.0", title: "Text 1" } },
    ],
    expect: [["paths/~1amber~1birch/get", "remove", "B", 1]],
  },
  {
    id: "AD-OPERATIONS-053",
    title: "tags `amber` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Remove tag",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        tags: [{ name: "amber" }],
        paths: { "/birch": { get: { tags: ["amber"], responses: {} } } },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: { "/birch": { get: { responses: {} } } },
      },
    ],
    expect: [
      ["tags", "remove", "A", 1],
      ["paths/~1birch/get/tags/0", "remove", "A", 1],
    ],
  },
]
