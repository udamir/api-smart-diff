// Adopted cases, parameters: 105 asd-authored cases covering 329 original tests of other diff tools
// (anicca 2, compat-suites 68, criteo-comparator 7, fork 5, libopenapi 36, oasdiff 145, openapi-changes 2, openapitools 36, optic 28); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-PARAMETERS-001",
    title: "query parameter `amber`",
    covers: ["cmx:anicca:src/diff/parameters.rs::added_parameter"],
    docs: [
      { openapi: "3.0.0", info: { title: "Text 1", version: "1" }, paths: { "/a": { get: { responses: {} } } } },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/a": {
            get: {
              parameters: [
                {
                  name: "amber",
                  in: "query",
                  description: "amber",
                  required: false,
                  allowReserved: false,
                  style: "form",
                  schema: {},
                },
              ],
              responses: {},
            },
          },
        },
      },
    ],
    expect: [["paths/~1a/get/parameters/0", "add", "N", 1]],
  },
  {
    id: "AD-PARAMETERS-002",
    title: "query parameter `amber`",
    covers: ["cmx:anicca:src/diff/parameters.rs::removed_parameter"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/a": {
            get: {
              parameters: [
                {
                  name: "amber",
                  in: "query",
                  description: "amber",
                  required: true,
                  allowReserved: false,
                  style: "form",
                  schema: {},
                },
              ],
              responses: {},
            },
          },
        },
      },
      { openapi: "3.0.0", info: { title: "Text 1", version: "1" }, paths: { "/a": { get: { responses: {} } } } },
    ],
    expect: [["paths/~1a/get/parameters/0", "remove", "B", 1]],
  },
  {
    id: "AD-PARAMETERS-003",
    title: 'API version from `"1.0"` to `"2.0"` (+1 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(added_optional_parameter)"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: { "/amber/Parameters": { put: { parameters: [{ $ref: "#/components/parameters/birch" }] } } },
        components: { parameters: { birch: { name: "birch", in: "query", schema: {} } } },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/Parameters": {
            put: { parameters: [{ $ref: "#/components/parameters/birch" }, { $ref: "#/components/parameters/cedar" }] },
          },
        },
        components: { parameters: { birch: { name: "birch", in: "query", schema: {} } } },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1Parameters/put/parameters/1", "add", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-004",
    title: 'API version from `"1.0"` to `"2.0"` (+1 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(added_required_parameter)"],
    notes: ["CONV-criteo-warning-scale"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: { "/amber/Parameters": { put: { parameters: [{ $ref: "#/components/parameters/birch" }] } } },
        components: {
          parameters: {
            birch: { name: "birch", in: "query", schema: {} },
            cedar: { name: "cedar", in: "query", required: true, schema: {} },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/Parameters": {
            put: { parameters: [{ $ref: "#/components/parameters/birch" }, { $ref: "#/components/parameters/cedar" }] },
          },
        },
        components: {
          parameters: {
            birch: { name: "birch", in: "query", schema: {} },
            cedar: { name: "cedar", in: "query", required: true, schema: {} },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1Parameters/put/parameters/1", "add", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-005",
    title: 'API version from `"1.0"` to `"2.0"`',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(changed_parameter_order)"],
    notes: ["CONV-parameter-order-irrelevant"],
    docs: [
      { openapi: "3.0.1", info: { title: "Text 1", version: "1.0" }, paths: {} },
      { openapi: "3.0.1", info: { title: "Text 1", version: "2.0" }, paths: {} },
    ],
    expect: [["info/version", "replace", "A", 1]],
  },
  {
    id: "AD-PARAMETERS-006",
    title: 'API version from `"1.0"` to `"2.0"` (+6 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(parameter_in_has_changed)"],
    notes: ["CONV-criteo-warning-scale"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/Parameters": {
            put: { parameters: [{ $ref: "#/components/parameters/birch" }, { $ref: "#/components/parameters/cedar" }] },
          },
        },
        components: {
          parameters: {
            birch: { name: "birch", in: "query", required: true, style: "simple", schema: {} },
            cedar: { name: "cedar", in: "query", required: true, style: "simple", schema: {} },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/Parameters": {
            put: { parameters: [{ $ref: "#/components/parameters/birch" }, { $ref: "#/components/parameters/cedar" }] },
          },
        },
        components: {
          parameters: {
            birch: { name: "birch", in: "header", required: true, style: "simple", schema: {} },
            cedar: { name: "cedar", in: "header", required: true, style: "simple", schema: {} },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1Parameters/put/parameters/0", "remove", "B", 1],
      ["paths/~1amber~1Parameters/put/parameters/1", "remove", "B", 1],
      ["paths/~1amber~1Parameters/put/parameters/0", "add", "B", 1],
      ["paths/~1amber~1Parameters/put/parameters/1", "add", "B", 1],
      ["components/parameters/birch/in", "replace", "B", 1],
      ["components/parameters/cedar/in", "replace", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-007",
    title: 'API version from `"1.0"` to `"2.0"` (+4 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(parameter_style_changed)"],
    notes: ["CONV-criteo-warning-scale"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber": { get: { parameters: [{ name: "birch", in: "query", style: "spaceDelimited" }], responses: {} } },
          "/amber/{id}": {
            parameters: [{ name: "Cedar", in: "path", required: true, style: "label" }],
            post: { parameters: [{ $ref: "#/components/parameters/Delta" }], responses: {} },
          },
        },
        components: {
          schemas: { Ember: {} },
          parameters: {
            Delta: { name: "Delta", in: "query", style: "form", schema: { $ref: "#/components/schemas/Ember" } },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber": { get: { parameters: [{ name: "birch", in: "query", style: "pipeDelimited" }], responses: {} } },
          "/amber/{id}": {
            parameters: [{ name: "Cedar", in: "path", required: true, style: "matrix" }],
            post: { parameters: [{ $ref: "#/components/parameters/Delta" }], responses: {} },
          },
        },
        components: {
          schemas: { Ember: {} },
          parameters: {
            Delta: { name: "Delta", in: "query", style: "deepObject", schema: { $ref: "#/components/schemas/Ember" } },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber/get/parameters/0/style", "replace", "B", 1],
      ["paths/~1amber~1{id}/post/parameters/0/style", "replace", "B", 1],
      ["paths/~1amber~1{id}/post/parameters/1/style", "replace", "B", 1],
      ["components/parameters/Delta/style", "replace", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-008",
    title: 'API version from `"1.0"` to `"2.0"` (+3 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(removed_client_parameter)"],
    notes: ["CONV-criteo-warning-scale"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/Parameters": {
            put: {
              parameters: [
                { $ref: "#/components/parameters/birch" },
                { $ref: "#/components/parameters/birch" },
                { $ref: "#/components/parameters/cedar" },
              ],
            },
          },
        },
        components: {
          parameters: {
            birch: { name: "skip", in: "query", schema: {} },
            cedar: { name: "cedar", in: "query", description: "Text 2", schema: { type: "integer", format: "int32" } },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: { "/amber/Parameters": { put: { parameters: [{ $ref: "#/components/parameters/birch" }] } } },
        components: { parameters: { birch: { name: "skip", in: "query", schema: {} } } },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1Parameters/put/parameters/1", "remove", "B", 1],
      ["paths/~1amber~1Parameters/put/parameters/2", "remove", "B", 1],
      ["components/parameters/cedar", "remove", "U", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-009",
    title: 'API version from `"1.0"` to `"2.0"` (+1 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(removed_required_parameter)"],
    notes: ["CONV-criteo-warning-scale"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/Parameters": {
            put: { parameters: [{ $ref: "#/components/parameters/birch" }, { $ref: "#/components/parameters/cedar" }] },
          },
        },
        components: { parameters: { birch: { name: "birch", in: "query", schema: {} } } },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: { "/amber/Parameters": { put: { parameters: [{ $ref: "#/components/parameters/birch" }] } } },
        components: { parameters: { birch: { name: "birch", in: "query", schema: {} } } },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1Parameters/put/parameters/1", "remove", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-010",
    title: "header parameter `Accept`",
    covers: [
      "cmx:fork:test/openapi.classification.test.ts::Openapi3 classification test [Headers] Removal of header 'Accept' should be a non-breaking change",
    ],
    notes: ["RC-conv-reserved-header-params-annotation"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "0.0.1", title: "Text 1" },
        paths: {
          "/headers": {
            get: {
              parameters: [
                { name: "Accept", in: "header", schema: { type: "string", enum: ["application/json"] } },
                { name: "id", in: "path", schema: { enum: ["application/json"] } },
              ],
              responses: {},
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "0.0.1", title: "Text 1" },
        paths: {
          "/headers": {
            get: { parameters: [{ name: "id", in: "path", schema: { enum: ["application/json"] } }], responses: {} },
          },
        },
      },
    ],
    expect: [["paths/~1headers/get/parameters/0", "remove", "A", 1]],
  },
  {
    id: "AD-PARAMETERS-011",
    title: "header parameter `Accept` (+2 more)",
    covers: [
      "cmx:fork:test/openapi.classification.test.ts::Openapi3 classification test [Headers] Removal of headers 'Accept', 'Content-Type' or 'Authorization' should be a unclassified change",
    ],
    notes: ["RC-conv-reserved-header-params-annotation"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "0.0.1", title: "Text 1" },
        paths: {
          "/headers": {
            get: {
              parameters: [
                { name: "Accept", in: "header", schema: { type: "string", enum: ["application/json"] } },
                { name: "Content-Type", in: "header", schema: { type: "string", enum: ["application/json"] } },
                { name: "Authorization", in: "header", schema: { type: "string" } },
              ],
              responses: {},
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "0.0.1", title: "Text 1" },
        paths: { "/headers": { get: { responses: {} } } },
      },
    ],
    expect: [
      ["paths/~1headers/get/parameters/0", "remove", "A", 1],
      ["paths/~1headers/get/parameters/1", "remove", "A", 1],
      ["paths/~1headers/get/parameters/2", "remove", "A", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-012",
    title: "`/amber/{birch}/{cedar}` to `/amber/{delta}/{ember}` of paths (+2 more)",
    covers: ["cmx:fork:test/openapi.diff.test.ts::Openapi3 operation changes Update operation parameter name"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber/{birch}/{cedar}": {
            get: {
              parameters: [
                { name: "birch", in: "path", schema: { type: "string" } },
                { name: "cedar", in: "path", schema: { type: "string" } },
              ],
              responses: { "200": { description: "Text 2", content: {} } },
            },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber/{delta}/{ember}": {
            get: {
              parameters: [
                { name: "ember", in: "path", schema: { type: "string" } },
                { name: "delta", in: "path", schema: { type: "string" } },
              ],
              responses: { "200": { description: "Text 2", content: {} } },
            },
          },
        },
      },
    ],
    expect: [
      ["paths", "rename", "N", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["paths/~1amber~1{delta}~1{ember}/get/parameters/0/name", "replace", "N", 1],
      ["paths/~1amber~1{delta}~1{ember}/get/parameters/1/name", "replace", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-013",
    title: "`/amber/{birch}` to `/amber/{cedar}` of paths (+3 more)",
    covers: ["cmx:fork:test/openapi.diff.test.ts::Openapi3 operation changes Update parameter"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber/{birch}": {
            get: {
              parameters: [{ name: "birch", in: "path", schema: { type: "string" } }],
              responses: { "200": { description: "Text 2", content: {} } },
            },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber/{cedar}": {
            get: {
              parameters: [
                { name: "cedar", in: "path", schema: { type: "string" } },
                { name: "birch", in: "query", schema: { type: "string" } },
                { name: "cedar", in: "query", schema: { type: "string" } },
              ],
              responses: { "200": { description: "Text 2", content: {} } },
            },
          },
        },
      },
    ],
    expect: [
      ["paths", "rename", "N", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["paths/~1amber~1{cedar}/get/parameters/0/name", "replace", "N", 1],
      ["paths/~1amber~1{cedar}/get/parameters/1", "add", "N", 1],
      ["paths/~1amber~1{cedar}/get/parameters/2", "add", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-014",
    title: "`/amber/{birch}/{cedar}` to `/amber/{delta}/{ember}` of paths (+2 more)",
    covers: ["cmx:fork:test/openapi.diff.test.ts::Openapi3 operation changes Update path item parameter name"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber/{birch}/{cedar}": {
            parameters: [
              { name: "birch", in: "path", schema: { type: "string" } },
              { name: "cedar", in: "path", schema: { type: "string" } },
            ],
            get: { responses: { "200": { description: "Text 2", content: {} } } },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber/{delta}/{ember}": {
            parameters: [
              { name: "ember", in: "path", schema: { type: "string" } },
              { name: "delta", in: "path", schema: { type: "string" } },
            ],
            get: { responses: { "200": { description: "Text 2", content: {} } } },
          },
        },
      },
    ],
    expect: [
      ["paths", "rename", "N", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["paths/~1amber~1{delta}~1{ember}/get/parameters/0/name", "replace", "N", 1],
      ["paths/~1amber~1{delta}~1{ember}/get/parameters/1/name", "replace", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-015",
    title: "maximum validator from `10` to `9` in query parameter `ember` (+3 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/contract_effect_test.go::TestPathParameterInheritance#1",
      "cmx:libopenapi:what-changed/model/contract_effect_test.go::TestPathParameterInheritance#10",
      "cmx:libopenapi:what-changed/model/contract_effect_test.go::TestPathParameterInheritance#2",
      "cmx:libopenapi:what-changed/model/contract_effect_test.go::TestPathParameterInheritance#3",
      "cmx:libopenapi:what-changed/model/contract_effect_test.go::TestPathParameterInheritance#4",
      "cmx:libopenapi:what-changed/model/contract_effect_test.go::TestPathParameterInheritance#5",
      "cmx:libopenapi:what-changed/model/contract_effect_test.go::TestPathParameterInheritance#6",
      "cmx:libopenapi:what-changed/model/contract_effect_test.go::TestPathParameterInheritance#7",
      "cmx:libopenapi:what-changed/model/contract_effect_test.go::TestPathParameterInheritance#8",
    ],
    notes: ["RC-conv-overridden-path-param-no-effect"],
    docs: [
      {
        openapi: "3.2.0",
        info: { title: "Text 1", version: "1" },
        "x-parameters": {},
        paths: {
          "/amber": {
            parameters: [{ in: "query", name: "birch", schema: {} }],
            post: { parameters: [{ in: "query", name: "birch", schema: {} }] },
          },
          "/cedar": { parameters: [], post: {}, additionalOperations: {} },
          "/delta": {
            parameters: [{ in: "query", name: "ember", schema: { maximum: 10 } }],
            post: { parameters: [{ in: "query", name: "fable", schema: {} }] },
          },
          "/garnet": {
            parameters: [{ in: "query", name: "harbor", schema: {} }],
            get: { parameters: [{ in: "query", name: "harbor", schema: {} }] },
          },
          "/indigo": {
            parameters: [{ in: "query", name: "jasper", schema: { maximum: 10 } }],
            post: { parameters: [{ in: "header", name: "jasper", schema: {} }] },
          },
          "/kestrel": { parameters: [{ in: "query", name: "lagoon", schema: { maximum: 10 } }], get: {} },
          "/maple": { parameters: [{ in: "query", name: "nectar", schema: { maximum: 10 } }], query: {} },
        },
      },
      {
        openapi: "3.2.0",
        info: { title: "Text 1", version: "1" },
        "x-parameters": {},
        paths: {
          "/amber": {
            parameters: [{ in: "query", name: "birch", schema: {} }],
            post: { parameters: [{ in: "query", name: "birch", schema: {} }] },
          },
          "/cedar": { parameters: [], post: {}, additionalOperations: {} },
          "/delta": {
            parameters: [{ in: "query", name: "ember", schema: { maximum: 9 } }],
            post: { parameters: [{ in: "query", name: "fable", schema: {} }] },
          },
          "/garnet": {
            parameters: [{ in: "query", name: "harbor", schema: {} }],
            get: { parameters: [{ in: "query", name: "harbor", schema: {} }] },
          },
          "/indigo": {
            parameters: [{ in: "query", name: "jasper", schema: { maximum: 9 } }],
            post: { parameters: [{ in: "header", name: "jasper", schema: {} }] },
          },
          "/kestrel": { parameters: [{ in: "query", name: "lagoon", schema: { maximum: 9 } }], get: {} },
          "/maple": { parameters: [{ in: "query", name: "nectar", schema: { maximum: 9 } }], query: {} },
        },
      },
    ],
    expect: [
      ["paths/~1delta/post/parameters/1/schema/maximum", "replace", "B", 1],
      ["paths/~1indigo/post/parameters/1/schema/maximum", "replace", "B", 1],
      ["paths/~1kestrel/get/parameters/0/schema/maximum", "replace", "B", 1],
      ["paths/~1maple/query/parameters/0/schema/maximum", "replace", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-016",
    title: "maximum validator from `10` to `9` in query parameter `birch`",
    covers: ["cmx:libopenapi:what-changed/model/contract_effect_test.go::TestPathParameterInheritance#9"],
    docs: [
      {
        openapi: "3.2.0",
        info: { title: "Text 1", version: "1" },
        "x-parameters": {},
        paths: {
          "/amber": {
            parameters: [{ in: "query", name: "birch", schema: { maximum: 10 } }],
            post: { parameters: [{ $ref: "#/components/parameters/Birch" }] },
            additionalOperations: { CEDAR: {} },
          },
        },
        components: { parameters: { Birch: { name: "birch", in: "query", schema: {} } } },
      },
      {
        openapi: "3.2.0",
        info: { title: "Text 1", version: "1" },
        "x-parameters": {},
        paths: {
          "/amber": {
            parameters: [{ in: "query", name: "birch", schema: { maximum: 9 } }],
            post: { parameters: [{ $ref: "#/components/parameters/Birch" }] },
            additionalOperations: { CEDAR: {} },
          },
        },
        components: { parameters: { Birch: { name: "birch", in: "query", schema: {} } } },
      },
    ],
    expect: [["paths/~1amber/additionalOperations/CEDAR/parameters/0/schema/maximum", "replace", "B", 1]],
  },
  {
    id: "AD-PARAMETERS-017",
    title: "maximum validator from `20` to `15` in query parameter `delta` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/contract_use_test.go::TestReferenceParameterUseInJSON"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { post: { parameters: [{ $ref: "#/components/parameters/Birch" }] } } },
        components: {
          schemas: { Cedar: { maximum: 20 } },
          parameters: { Birch: { name: "delta", in: "query", schema: { $ref: "#/components/schemas/Cedar" } } },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { post: { parameters: [{ $ref: "#/components/parameters/Birch" }] } } },
        components: {
          schemas: { Cedar: { maximum: 15 } },
          parameters: { Birch: { name: "delta", in: "query", schema: { $ref: "#/components/schemas/Cedar" } } },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/parameters/0/schema/maximum", "replace", "B", 1],
      ["components/schemas/Cedar/maximum", "replace", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-018",
    title: "query parameter `amber` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_QuerystringLocation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: { parameters: [{ name: "amber", in: "query", description: "Text 2", schema: { type: "string" } }] },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              parameters: [{ name: "amber", in: "querystring", description: "Text 2", schema: { type: "string" } }],
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/get/parameters/0", "remove", "B", 1],
      ["paths/~1x/get/parameters/0", "add", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-019",
    title: "parameter `Text 2` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_V3"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ name: "Text 2" }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ name: "Text 3" }] } } },
      },
    ],
    expect: [
      ["paths/~1x/get/parameters/0", "remove", "B", 1],
      ["paths/~1x/get/parameters/0", "add", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-020",
    title: "media type `application/xml`",
    covers: ["cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_V3_ContentAdded"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ content: {} }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": { get: { parameters: [{ content: { "application/xml": { schema: { description: "Text 2" } } } }] } },
        },
      },
    ],
    expect: [["paths/~1x/get/parameters/0/content/application~1xml", "add", "N", 1]],
  },
  {
    id: "AD-PARAMETERS-021",
    title: "annotation (example) `Text 2`",
    covers: [
      "cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_V3_ContentChange",
      "cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_V3_ExampleRemove",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ example: "Text 2" }] } } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: { parameters: [{}] } } } },
    ],
    expect: [["paths/~1x/get/parameters/0/example", "remove", "A", 1]],
  },
  {
    id: "AD-PARAMETERS-022",
    title:
      "`description` of parameters[0].content.application/json.schema in operation `GET /x` from `Text 2` to `Text 3`",
    covers: ["cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_V3_ContentChanged"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": { get: { parameters: [{ content: { "application/json": { schema: { description: "Text 2" } } } }] } },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": { get: { parameters: [{ content: { "application/json": { schema: { description: "Text 3" } } } }] } },
        },
      },
    ],
    expect: [["paths/~1x/get/parameters/0/content/application~1json/schema/description", "replace", "A", 1]],
  },
  {
    id: "AD-PARAMETERS-023",
    title: "annotation (example) `Text 2`",
    covers: ["cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_V3_ExampleAdd"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: { parameters: [{}] } } } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ example: "Text 2" }] } } },
      },
    ],
    expect: [["paths/~1x/get/parameters/0/example", "add", "A", 1]],
  },
  {
    id: "AD-PARAMETERS-024",
    title: "annotation (example)",
    covers: ["cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_V3_ExampleChange"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ example: "Text 2" }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ example: { amber: "Text 3" } }] } } },
      },
    ],
    expect: [["paths/~1x/get/parameters/0/example", "replace", "A", 1]],
  },
  {
    id: "AD-PARAMETERS-025",
    title: "`amber` to parameters[0].examples in operation `GET /x`",
    covers: ["cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_V3_ExamplesAdded"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ examples: {} }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ examples: { amber: { value: "Text 2" } } }] } } },
      },
    ],
    expect: [["paths/~1x/get/parameters/0/examples/amber", "add", "A", 1]],
  },
  {
    id: "AD-PARAMETERS-026",
    title: "`value` of parameters[0].examples.amber in operation `GET /x` from `Text 2` to `Text 3`",
    covers: [
      "cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_V3_ExamplesChanged",
      "cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_V3_ExamplesModified_WithCustomBreakingRule",
    ],
    notes: ["RC-harness-custom-rule-config"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ examples: { amber: { value: "Text 2" } } }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ examples: { amber: { value: "Text 3" } } }] } } },
      },
    ],
    expect: [["paths/~1x/get/parameters/0/examples/amber/value", "replace", "A", 1]],
  },
  {
    id: "AD-PARAMETERS-027",
    title: "`amber` from parameters[0].examples in operation `GET /x`",
    covers: [
      "cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_V3_ExamplesRemoved",
      "cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_V3_ExamplesRemoved_WithCustomBreakingRule",
    ],
    notes: ["RC-harness-custom-rule-config"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ examples: { amber: { value: "Text 2" } } }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ examples: {} }] } } },
      },
    ],
    expect: [["paths/~1x/get/parameters/0/examples/amber", "remove", "A", 1]],
  },
  {
    id: "AD-PARAMETERS-028",
    title: "extension `x-amber` (+11 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_V3_Extensions",
      "cmx:oasdiff:checker/nullable_wrapping_test.go::TestParameterTypeArrayNullability#1",
      "cmx:oasdiff:data/cases::type/request-query-param-multi-type-to-constrained-array-breaking",
      "cmx:oasdiff:data/cases::type/request-query-param-multi-type-to-form-explode-array-safe",
      "cmx:oasdiff:data/cases::type/request-query-param-widening-to-narrower-item-type-still-breaking",
      "oasdiff:request-parameter-became-not-nullable",
      "oasdiff:request-parameter-became-nullable",
      "oasdiff:request-parameter-property-became-not-nullable",
      "oasdiff:request-parameter-property-became-nullable",
      "oasdiff:request-parameter-type-changed",
      "oasdiff:request-parameter-type-generalized",
    ],
    notes: ["RC-schema-type-array-element-diff-ignores-widening", "POLICY-162"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": { get: { parameters: [{ "x-amber": "birch" }] } },
          "/t": {
            get: {
              parameters: [
                { name: "q", in: "query", schema: { type: ["string", "null"] } },
                { name: "delta", in: "query", schema: { properties: { ember: { type: ["string", "null"] } } } },
              ],
            },
          },
          "/fable/garnet.0/harbor": {
            post: { parameters: [{ in: "query", name: "indigo", schema: { type: ["string", "integer"] } }] },
          },
          "/jasper/kestrel.0/lagoon": {
            post: { parameters: [{ in: "query", name: "maple", schema: { type: ["string", "integer"] } }] },
          },
          "/nectar/onyx.0/pepper": {
            post: { parameters: [{ in: "query", name: "quartz", schema: { type: ["string", "integer"] } }] },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": { get: { parameters: [{ "x-amber": "cedar" }] } },
          "/t": {
            get: {
              parameters: [
                { name: "q", in: "query", schema: { type: "string" } },
                { name: "delta", in: "query", schema: { properties: { ember: { type: "string" } } } },
              ],
            },
          },
          "/fable/garnet.0/harbor": {
            post: {
              parameters: [
                {
                  in: "query",
                  name: "indigo",
                  schema: { type: "array", items: { type: "string", pattern: "^[a-z]+$" } },
                },
              ],
            },
          },
          "/jasper/kestrel.0/lagoon": {
            post: {
              parameters: [{ in: "query", name: "maple", schema: { type: "array", items: { type: "string" } } }],
            },
          },
          "/nectar/onyx.0/pepper": {
            post: {
              parameters: [{ in: "query", name: "quartz", schema: { type: "array", items: { type: "integer" } } }],
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/get/parameters/0/x-amber", "replace", "A", 1],
      ["paths/~1t/get/parameters/0/schema/type/1", "remove", "B", 1],
      ["paths/~1t/get/parameters/1/schema/properties/ember/type/1", "remove", "B", 1],
      ["paths/~1fable~1garnet.0~1harbor/post/parameters/0/schema/type/1", "remove", "B", 1],
      ["paths/~1fable~1garnet.0~1harbor/post/parameters/0/schema/type/0", "replace", "B", 1],
      ["paths/~1fable~1garnet.0~1harbor/post/parameters/0/schema/items", "add", "N", 1],
      ["paths/~1jasper~1kestrel.0~1lagoon/post/parameters/0/schema/type/1", "remove", "N", 1],
      ["paths/~1jasper~1kestrel.0~1lagoon/post/parameters/0/schema/type/0", "replace", "N", 1],
      ["paths/~1jasper~1kestrel.0~1lagoon/post/parameters/0/schema/items", "add", "N", 1],
      ["paths/~1nectar~1onyx.0~1pepper/post/parameters/0/schema/type/1", "remove", "B", 1],
      ["paths/~1nectar~1onyx.0~1pepper/post/parameters/0/schema/type/0", "replace", "B", 1],
      ["paths/~1nectar~1onyx.0~1pepper/post/parameters/0/schema/items", "add", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-029",
    title: "required status to query parameter `amber`",
    covers: ["cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_V3_OptionalToRequired"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ in: "query", name: "amber", required: false }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ in: "query", name: "amber", required: true }] } } },
      },
    ],
    expect: [["paths/~1x/get/parameters/0/required", "add", "B", 1]],
  },
  {
    id: "AD-PARAMETERS-030",
    title: "annotation (description) of query parameter `amber` from `Text 2` to `Text 3`",
    covers: ["cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_V3_Reference"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ name: "amber", in: "query", description: "Text 2", schema: {} }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ name: "amber", in: "query", description: "Text 3", schema: {} }] } } },
      },
    ],
    expect: [["paths/~1x/get/parameters/0/description", "replace", "A", 1]],
  },
  {
    id: "AD-PARAMETERS-031",
    title: "required status from query parameter `amber`",
    covers: ["cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_V3_RequiredToOptional"],
    notes: ["RC-conv-loosening-non-breaking"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ in: "query", name: "amber", required: true }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ in: "query", name: "amber", required: false }] } } },
      },
    ],
    expect: [["paths/~1x/get/parameters/0/required", "remove", "N", 1]],
  },
  {
    id: "AD-PARAMETERS-032",
    title: "`description` of parameters[0].schema in operation `GET /x` from `Text 2` to `Text 3`",
    covers: ["cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_V3_Schema"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ schema: { description: "Text 2" } }] } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ schema: { description: "Text 3" } }] } } },
      },
    ],
    expect: [["paths/~1x/get/parameters/0/schema/description", "replace", "A", 1]],
  },
  {
    id: "AD-PARAMETERS-033",
    title: "`schema` to parameters[0] in operation `GET /x`",
    covers: ["cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_V3_SchemaAdd"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: { parameters: [{}] } } } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ schema: { description: "Text 2" } }] } } },
      },
    ],
    expect: [["paths/~1x/get/parameters/0/schema", "add", "B", 1]],
  },
  {
    id: "AD-PARAMETERS-034",
    title: "`schema` from parameters[0] in operation `GET /x`",
    covers: ["cmx:libopenapi:what-changed/model/parameter_test.go::TestCompareParameters_V3_SchemaRemove"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { parameters: [{ schema: { description: "Text 2" } }] } } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": { get: { parameters: [{}] } } } },
    ],
    expect: [["paths/~1x/get/parameters/0/schema", "remove", "B", 1]],
  },
  {
    id: "AD-PARAMETERS-035",
    title: "query parameter `birch`",
    covers: [
      "cmx:libopenapi:what-changed/model/path_item_test.go::TestComparePathItem_V3_AddEndpointLevelOptionalQueryParam",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: {}, parameters: [{ in: "query", name: "amber", schema: {} }] } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {},
            parameters: [
              { in: "query", name: "amber", schema: {} },
              { in: "query", name: "birch", required: false, schema: { type: "string" } },
            ],
          },
        },
      },
    ],
    expect: [["paths/~1x/get/parameters/1", "add", "N", 1]],
  },
  {
    id: "AD-PARAMETERS-036",
    title: "head parameter `amber`",
    covers: ["cmx:libopenapi:what-changed/model/path_item_test.go::TestComparePathItem_V3_AddParam"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": {} } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { parameters: [{ in: "head", name: "amber" }] } },
      },
    ],
    expect: [["paths/~1x/parameters/0", "add", "N", 1]],
  },
  {
    id: "AD-PARAMETERS-037",
    title: "head parameter `0`",
    covers: ["cmx:libopenapi:what-changed/model/path_item_test.go::TestComparePathItem_V3_AddParams"],
    docs: [
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": {} } },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { parameters: [{ in: "head" }] } },
      },
    ],
    expect: [["paths/~1x/parameters/0", "add", "N", 1]],
  },
  {
    id: "AD-PARAMETERS-038",
    title: "head parameter `0`",
    covers: ["cmx:libopenapi:what-changed/model/path_item_test.go::TestComparePathItem_V3_RemoveParams"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { parameters: [{ in: "head" }] } },
      },
      { openapi: "3.1.0", info: { title: "Text 1", version: "1.0.0" }, paths: { "/x": {} } },
    ],
    expect: [["paths/~1x/parameters/0", "remove", "B", 1]],
  },
  {
    id: "AD-PARAMETERS-039",
    title: "`value` of example component `Birch` from `delta` to `ember`",
    covers: [
      "cmx:libopenapi:what-changed/model/shared_example_test.go::TestDelegatedHeaderAndParameterExamplesLeaveNoPathEdits",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                {
                  name: "birch",
                  in: "query",
                  schema: {},
                  examples: { cedar: { $ref: "#/components/examples/Birch" } },
                },
              ],
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Birch": { schema: {}, examples: { cedar: { $ref: "#/components/examples/Birch" } } } },
                },
              },
            },
          },
        },
        components: { examples: { Birch: { value: "delta" } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                {
                  name: "birch",
                  in: "query",
                  schema: {},
                  examples: { cedar: { $ref: "#/components/examples/Birch" } },
                },
              ],
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Birch": { schema: {}, examples: { cedar: { $ref: "#/components/examples/Birch" } } } },
                },
              },
            },
          },
        },
        components: { examples: { Birch: { value: "ember" } } },
      },
    ],
    expect: [["components/examples/Birch/value", "replace", "A", 1]],
  },
  {
    id: "AD-PARAMETERS-040",
    title: "maximum validator with value `100` in query parameter `int` (+12 more)",
    covers: [
      "cmx:openapitools:ParameterDiffTest.java::issue458ExclusiveMaximumChanged",
      "cmx:openapitools:ParameterDiffTest.java::issue458ExclusiveMaximumTrueRemoved",
      "cmx:openapitools:ParameterDiffTest.java::issue458ExclusiveMaximumTrueToFalse",
      "cmx:openapitools:ParameterDiffTest.java::issue458ExclusiveMinimumChanged",
      "cmx:openapitools:ParameterDiffTest.java::issue458ExclusiveMinimumTrueRemoved",
      "cmx:openapitools:ParameterDiffTest.java::issue458ExclusiveMinimumTrueToFalse",
      "cmx:openapitools:ParameterDiffTest.java::issue458IntegerFormatChanged",
      "cmx:openapitools:ParameterDiffTest.java::issue458MaximumDecreased",
      "cmx:openapitools:ParameterDiffTest.java::issue458MaximumIncreased",
      "cmx:openapitools:ParameterDiffTest.java::issue458MinimumDecreased",
      "cmx:openapitools:ParameterDiffTest.java::issue458MinimumIncreased",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/int-amber": {
            get: {
              parameters: [{ name: "int", in: "query", schema: { maximum: 100, exclusiveMaximum: false } }],
              responses: {},
            },
          },
          "/int-birch": {
            get: {
              parameters: [{ name: "int", in: "query", schema: { maximum: 100, exclusiveMaximum: true } }],
              responses: {},
            },
          },
          "/int-cedar": {
            get: {
              parameters: [{ name: "int", in: "query", schema: { minimum: 10, exclusiveMinimum: false } }],
              responses: {},
            },
          },
          "/int-delta": {
            get: {
              parameters: [{ name: "int", in: "query", schema: { minimum: 10, exclusiveMinimum: true } }],
              responses: {},
            },
          },
          "/int-ember": {
            get: { parameters: [{ name: "int", in: "query", schema: { format: "int32" } }], responses: {} },
          },
          "/int-fable": {
            get: { parameters: [{ name: "int", in: "query", schema: { maximum: 100 } }], responses: {} },
          },
          "/int-garnet": {
            get: { parameters: [{ name: "int", in: "query", schema: { maximum: 100 } }], responses: {} },
          },
          "/int-harbor": {
            get: { parameters: [{ name: "int", in: "query", schema: { minimum: 10 } }], responses: {} },
          },
          "/int-indigo": {
            get: { parameters: [{ name: "int", in: "query", schema: { minimum: 10 } }], responses: {} },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/int-amber": {
            get: {
              parameters: [{ name: "int", in: "query", schema: { maximum: 100, exclusiveMaximum: true } }],
              responses: {},
            },
          },
          "/int-birch": {
            get: {
              parameters: [{ name: "int", in: "query", schema: { maximum: 100, exclusiveMaximum: false } }],
              responses: {},
            },
          },
          "/int-cedar": {
            get: {
              parameters: [{ name: "int", in: "query", schema: { minimum: 10, exclusiveMinimum: true } }],
              responses: {},
            },
          },
          "/int-delta": {
            get: {
              parameters: [{ name: "int", in: "query", schema: { minimum: 10, exclusiveMinimum: false } }],
              responses: {},
            },
          },
          "/int-ember": {
            get: { parameters: [{ name: "int", in: "query", schema: { format: "int64" } }], responses: {} },
          },
          "/int-fable": { get: { parameters: [{ name: "int", in: "query", schema: { maximum: 99 } }], responses: {} } },
          "/int-garnet": {
            get: { parameters: [{ name: "int", in: "query", schema: { maximum: 101 } }], responses: {} },
          },
          "/int-harbor": { get: { parameters: [{ name: "int", in: "query", schema: { minimum: 9 } }], responses: {} } },
          "/int-indigo": {
            get: { parameters: [{ name: "int", in: "query", schema: { minimum: 11 } }], responses: {} },
          },
        },
      },
    ],
    expect: [
      ["paths/~1int-amber/get/parameters/0/schema/maximum", "remove", "N", 1],
      ["paths/~1int-amber/get/parameters/0/schema/exclusiveMaximum", "add", "B", 1],
      ["paths/~1int-birch/get/parameters/0/schema/exclusiveMaximum", "remove", "N", 1],
      ["paths/~1int-birch/get/parameters/0/schema/maximum", "add", "N", 1],
      ["paths/~1int-cedar/get/parameters/0/schema/minimum", "remove", "N", 1],
      ["paths/~1int-cedar/get/parameters/0/schema/exclusiveMinimum", "add", "B", 1],
      ["paths/~1int-delta/get/parameters/0/schema/exclusiveMinimum", "remove", "N", 1],
      ["paths/~1int-delta/get/parameters/0/schema/minimum", "add", "N", 1],
      ["paths/~1int-ember/get/parameters/0/schema/format", "replace", "N", 1],
      ["paths/~1int-fable/get/parameters/0/schema/maximum", "replace", "B", 1],
      ["paths/~1int-garnet/get/parameters/0/schema/maximum", "replace", "N", 1],
      ["paths/~1int-harbor/get/parameters/0/schema/minimum", "replace", "N", 1],
      ["paths/~1int-indigo/get/parameters/0/schema/minimum", "replace", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-041",
    title: "no change",
    covers: [
      "cmx:openapitools:ParameterDiffTest.java::issue458ExclusiveMaximumRemoved",
      "cmx:openapitools:ParameterDiffTest.java::issue458ExclusiveMinimumRemoved",
    ],
    notes: ["HA-openapitools-noop-or-render-only"],
    docs: [
      { openapi: "3.0.0", info: { version: "1.0.0", title: "Text 1" }, paths: {} },
      { openapi: "3.0.0", info: { version: "1.0.0", title: "Text 1" }, paths: {} },
    ],
    expect: [],
  },
  {
    id: "AD-PARAMETERS-042",
    title: "query parameter `delta` (+1 more)",
    covers: ["cmx:openapitools:ParameterDiffTest.java::issue488RenameParameterAddAndRemoveParameterReturnFalse"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "amber" },
        paths: {
          "/birch/amber/cedar": {
            get: {
              parameters: [{ name: "delta", in: "query", description: "Text 2", schema: { type: "string" } }],
              responses: {
                "200": {
                  description: "Text 3",
                  content: { "application/json": { schema: { items: { $ref: "#/components/schemas/Ember" } } } },
                },
              },
            },
          },
        },
        components: { schemas: { Ember: { properties: { Cedar: { nullable: true } }, additionalProperties: false } } },
        security: [{ Fable: [] }],
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "amber" },
        paths: {
          "/birch/amber/cedar": {
            get: {
              parameters: [{ name: "garnet", in: "query", description: "Text 4", schema: { type: "string" } }],
              responses: {
                "200": {
                  description: "Text 3",
                  content: { "application/json": { schema: { items: { $ref: "#/components/schemas/Ember" } } } },
                },
              },
            },
          },
        },
        components: { schemas: { Ember: { properties: { Cedar: { nullable: true } }, additionalProperties: false } } },
        security: [{ Fable: [] }],
      },
    ],
    expect: [
      ["paths/~1birch~1amber~1cedar/get/parameters/0", "remove", "B", 1],
      ["paths/~1birch~1amber~1cedar/get/parameters/0", "add", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-043",
    title: "`/amber/{id}` to `/amber/{birch}` of paths (+1 more)",
    covers: [
      "cmx:openapitools:ParameterDiffTest.java::pathSamePathParamsDiffParamNameDiffSchemaSame",
      "cmx:openapitools:ParameterDiffTest.java::pathSamePathParamsDiffParamSameAsInPathButSchemaDiff",
      "cmx:openapitools:ParameterDiffTest.java::testAddParameter",
      "cmx:openapitools:ParameterDiffTest.java::testParameterBecomesDeprecated",
      "cmx:openapitools:ParameterDiffTest.java::testParameterBecomesNotDeprecated",
      "cmx:openapitools:ParameterDiffTest.java::testParameterDescriptionChanged",
      "cmx:openapitools:ParameterDiffTest.java::testParameterExplodeChanged",
      "cmx:openapitools:ParameterDiffTest.java::testParameterRequiredChanged",
      "cmx:openapitools:ParameterDiffTest.java::testParameterStyleChanged",
      "cmx:openapitools:ParameterDiffTest.java::testRemoveParameter",
    ],
    notes: ["CONV-path-template-param-rename"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1.9" },
        paths: {
          "/amber/{id}": {
            get: {
              parameters: [{ in: "path", name: "id", required: true, schema: { type: "string", minimum: 1 } }],
              summary: "Text 2",
              responses: {
                "200": {
                  description: "Text 3",
                  content: {
                    "application/json": { schema: { type: "object", items: { $ref: "#/components/schemas/Amber" } } },
                  },
                },
              },
            },
          },
        },
        components: { schemas: { Amber: {} } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1.9" },
        paths: {
          "/amber/{birch}": {
            get: {
              parameters: [{ in: "path", name: "birch", required: true, schema: { type: "string", minimum: 1 } }],
              summary: "Text 2",
              responses: {
                "200": {
                  description: "Text 3",
                  content: {
                    "application/json": { schema: { type: "object", items: { $ref: "#/components/schemas/Amber" } } },
                  },
                },
              },
            },
          },
        },
        components: { schemas: { Amber: {} } },
      },
    ],
    expect: [
      ["paths", "rename", "N", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["paths/~1amber~1{birch}/get/parameters/0/name", "replace", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-044",
    title: "no change",
    covers: [
      "cmx:openapitools:ParameterDiffTest.java::testDiffWithDuplicatedParameterTypes",
      "cmx:openapitools:ParameterDiffTest.java::testDiffWithOverloadedParameterTypes#1",
      "cmx:openapitools:ParameterDiffTest.java::testDiffWithOverloadedParameterTypes#2",
    ],
    notes: ["HA-openapitools-noop-or-render-only"],
    docs: [
      {
        openapi: "3.0.2",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber/{id}": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } },
                },
              },
            },
          },
          "/amber/{cedar}": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } },
                },
              },
            },
          },
          "/delta/{ember}": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                },
              },
            },
          },
          "/delta/{id}.{garnet}": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: {}, Fable: {} } },
      },
      {
        openapi: "3.0.2",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber/{id}": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } },
                },
              },
            },
          },
          "/amber/{cedar}": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Birch" } } },
                },
              },
            },
          },
          "/delta/{ember}": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                },
              },
            },
          },
          "/delta/{id}.{garnet}": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                },
              },
            },
          },
        },
        components: { schemas: { Birch: {}, Fable: {} } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-PARAMETERS-045",
    title: "possible value `value-b` to `cedar` in query parameter `birch` (+33 more)",
    covers: [
      "cmx:openapitools:backcompat/ParameterBCTest.java::allowEmptyValueDecreased",
      "cmx:openapitools:backcompat/ParameterBCTest.java::changedButCompatible",
      "cmx:openapitools:backcompat/ParameterBCTest.java::explodeChanged",
      "cmx:openapitools:backcompat/ParameterBCTest.java::requiredIncreased",
      "cmx:openapitools:backcompat/ParameterBCTest.java::styleChanged",
      "cmx:openapitools:backcompat/ParametersBCTest.java::changedButCompatible",
      "cmx:openapitools:backcompat/ParametersBCTest.java::decreased",
      "cmx:openapitools:backcompat/ParametersBCTest.java::requiredIncreased",
      "cmx:openapitools:output/ConsoleRenderTest.java::renderShowsWhatsChangedSectionWithCorrectFormattingWhenEndpointIsChanged",
      "cmx:oasdiff:data/cases::enum/request-parameter-enum-value-added",
      "cmx:oasdiff:data/cases::enum/request-parameter-enum-value-removed",
      "cmx:oasdiff:data/cases::enum/request-parameter-property-enum-value-added",
      "cmx:oasdiff:data/cases::enum/request-parameter-property-enum-value-removed",
      "cmx:oasdiff:data/cases::type/list-of-types-param-property",
      "cmx:oasdiff:data/cases::type/list-of-types-param-property-reversed",
      "cmx:oasdiff:data/cases::type/list-of-types-param-test",
      "cmx:oasdiff:data/cases::type/list-of-types-param-test-reversed",
      "cmx:oasdiff:diff/parameters_diff_by_location_test.go::TestExplodedParameterEquivalence",
      "cmx:oasdiff:diff/parameters_diff_by_location_test.go::TestExplodedParameterEquivalenceReverse",
      "cmx:oasdiff:diff/parameters_diff_by_location_test.go::TestExplodedParameterLocationMatching",
      "cmx:oasdiff:diff/parameters_diff_by_location_test.go::TestParameterStyleDefaults",
      "cmx:oasdiff:diff/parameters_diff_by_location_test.go::TestPartialExplodedParameterConversion",
      "oasdiff:request-parameter-enum-value-added",
      "oasdiff:request-parameter-enum-value-removed",
      "oasdiff:request-parameter-property-enum-value-added",
      "oasdiff:request-parameter-property-enum-value-removed",
      "oasdiff:request-parameter-property-list-of-types-narrowed",
      "oasdiff:request-parameter-property-list-of-types-widened",
      "oasdiff:request-parameter-list-of-types-narrowed",
      "oasdiff:request-parameter-list-of-types-widened",
    ],
    notes: ["CONV-explode-primitive-annotation"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            get: {
              parameters: [
                {
                  name: "birch",
                  in: "query",
                  schema: {
                    properties: {
                      cedar: { enum: ["value-a"] },
                      delta: { enum: ["value-a", "value-b"] },
                      ember: { oneOf: [{ type: "string" }, { type: "integer" }, { type: "boolean" }] },
                      fable: { type: "string" },
                    },
                  },
                },
              ],
              responses: {},
            },
          },
          "/garnet": {
            get: {
              parameters: [
                { name: "query-harbor-1", in: "query", schema: {} },
                { name: "query-harbor-2", in: "query", allowEmptyValue: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/indigo": {
            get: { parameters: [{ name: "query-jasper-1", in: "query", required: true, schema: {} }], responses: {} },
          },
          "/kestrel": {
            get: {
              parameters: [
                { name: "query-lagoon-1", in: "query", schema: {} },
                { name: "query-lagoon-2", in: "query", explode: true, schema: { type: "string" } },
              ],
              responses: {},
            },
          },
          "/maple": {
            get: {
              parameters: [
                { name: "query-nectar-1", in: "query", schema: {} },
                { name: "query-nectar-2", in: "query", schema: {} },
              ],
              responses: {},
            },
          },
          "/onyx": {
            get: {
              parameters: [
                { name: "query-pepper-1", in: "query", schema: {} },
                { name: "query-pepper-2", in: "query", style: "form", schema: {} },
              ],
              responses: {},
            },
          },
          "/quartz": {
            get: {
              parameters: [
                { name: "query-raven-1", in: "query", schema: {} },
                { name: "query-raven-2", in: "query", schema: {} },
              ],
              responses: {},
            },
          },
          "/saffron": {
            get: {
              parameters: [
                { name: "query-timber-1", in: "query", schema: {} },
                { name: "query-timber-2", in: "query", schema: { type: "string" } },
              ],
              responses: {},
            },
          },
          "/umber": {
            get: {
              parameters: [
                { name: "query-velvet-1", in: "query", schema: {} },
                { name: "query-velvet-2", in: "query", schema: {} },
              ],
              responses: {},
            },
          },
          "/willow": {
            get: { parameters: [{ name: "yarrow", in: "query", schema: { enum: ["zephyr"] } }], responses: {} },
          },
          "/basil": {
            get: {
              parameters: [{ name: "cobalt", in: "query", schema: { enum: ["dahlia", "egret"] } }],
              responses: {},
            },
          },
          "/fennel": {
            get: {
              parameters: [
                {
                  name: "ginger",
                  in: "query",
                  schema: { oneOf: [{ type: "string" }, { type: "integer" }, { type: "boolean" }] },
                },
              ],
              responses: {},
            },
          },
          "/hazel": { get: { parameters: [{ name: "iris", in: "query", schema: { type: "string" } }], responses: {} } },
          "/juniper": {
            get: {
              parameters: [
                { name: "Kelp", in: "query", schema: { type: "integer" } },
                { name: "Lilac", in: "query", schema: { type: "integer" } },
              ],
              responses: {},
            },
          },
          "/nutmeg": {
            get: {
              parameters: [
                {
                  name: "Olive",
                  in: "query",
                  style: "form",
                  explode: true,
                  schema: { type: "object", properties: { Peach: { type: "integer" }, Quince: { type: "integer" } } },
                },
              ],
              responses: {},
            },
          },
          "/radish": {
            get: { parameters: [{ name: "userId", in: "cookie", schema: { type: "string" } }], responses: {} },
          },
          "/tulip": {
            get: {
              parameters: [
                { name: "Vanilla", in: "query", schema: { type: "integer" } },
                { name: "Walnut", in: "query", schema: { type: "integer" } },
              ],
              responses: { "200": { description: "Text 2" } },
            },
          },
          "/zinnia": {
            get: {
              parameters: [
                { name: "Alder", in: "query", schema: { type: "integer" } },
                { name: "Bramble", in: "query", schema: { type: "integer" } },
                { name: "Clover", in: "query", schema: { enum: ["dune"] } },
              ],
              responses: {},
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            get: {
              parameters: [
                {
                  name: "birch",
                  in: "query",
                  schema: {
                    properties: {
                      cedar: { enum: ["value-a", "value-b"] },
                      delta: { enum: ["value-a"] },
                      ember: { type: "string" },
                      fable: { oneOf: [{ type: "string" }, { type: "integer" }, { type: "boolean" }] },
                    },
                  },
                },
              ],
              responses: {},
            },
          },
          "/garnet": {
            get: {
              parameters: [
                { name: "query-harbor-1", in: "query", schema: {} },
                { name: "query-harbor-2", in: "query", schema: {} },
              ],
              responses: {},
            },
          },
          "/indigo": {
            get: {
              parameters: [{ name: "query-jasper-1", in: "query", allowEmptyValue: true, required: false, schema: {} }],
              responses: {},
            },
          },
          "/kestrel": {
            get: {
              parameters: [
                { name: "query-lagoon-1", in: "query", schema: {} },
                { name: "query-lagoon-2", in: "query", explode: false, schema: { type: "string" } },
              ],
              responses: {},
            },
          },
          "/maple": {
            get: {
              parameters: [
                { name: "query-nectar-1", in: "query", schema: {} },
                { name: "query-nectar-2", in: "query", required: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/onyx": {
            get: {
              parameters: [
                { name: "query-pepper-1", in: "query", schema: {} },
                { name: "query-pepper-2", in: "query", style: "simple", schema: {} },
              ],
              responses: {},
            },
          },
          "/quartz": {
            get: {
              parameters: [
                { name: "query-raven-1", in: "query", schema: {} },
                { name: "query-raven-2", in: "query", schema: {} },
                { name: "query-raven-3", in: "query", schema: { type: "string" } },
              ],
              responses: {},
            },
          },
          "/saffron": { get: { parameters: [{ name: "query-timber-1", in: "query", schema: {} }], responses: {} } },
          "/umber": {
            get: {
              parameters: [
                { name: "query-velvet-1", in: "query", schema: {} },
                { name: "query-velvet-2", in: "query", schema: {} },
                { name: "query-velvet-3", in: "query", required: true, schema: { type: "string" } },
              ],
              responses: {},
            },
          },
          "/willow": {
            get: {
              parameters: [{ name: "yarrow", in: "query", schema: { enum: ["acorn", "zephyr"] } }],
              responses: {},
            },
          },
          "/basil": {
            get: { parameters: [{ name: "cobalt", in: "query", schema: { enum: ["egret"] } }], responses: {} },
          },
          "/fennel": {
            get: { parameters: [{ name: "ginger", in: "query", schema: { type: "string" } }], responses: {} },
          },
          "/hazel": {
            get: {
              parameters: [
                {
                  name: "iris",
                  in: "query",
                  schema: { oneOf: [{ type: "string" }, { type: "integer" }, { type: "boolean" }] },
                },
              ],
              responses: {},
            },
          },
          "/juniper": {
            get: {
              parameters: [
                {
                  name: "Mango",
                  in: "query",
                  style: "form",
                  explode: true,
                  schema: { type: "object", properties: { Kelp: { type: "integer" }, Lilac: { type: "integer" } } },
                },
              ],
              responses: {},
            },
          },
          "/nutmeg": {
            get: {
              parameters: [
                { name: "Peach", in: "query", schema: { type: "integer" } },
                { name: "Quince", in: "query", schema: { type: "integer" } },
              ],
              responses: {},
            },
          },
          "/radish": {
            get: {
              parameters: [
                {
                  name: "sage",
                  in: "query",
                  style: "form",
                  explode: true,
                  schema: { type: "object", properties: { userId: { type: "string" } } },
                },
              ],
              responses: {},
            },
          },
          "/tulip/{yucca}": {
            get: {
              parameters: [
                {
                  name: "yucca",
                  in: "path",
                  required: true,
                  explode: false,
                  schema: { type: "object", properties: { Vanilla: { type: "integer" }, Walnut: { type: "integer" } } },
                },
              ],
              responses: { "200": { description: "Text 2" } },
            },
          },
          "/zinnia": {
            get: {
              parameters: [
                {
                  name: "Elm",
                  in: "query",
                  style: "form",
                  explode: true,
                  schema: { type: "object", properties: { Alder: { type: "integer" }, Bramble: { type: "integer" } } },
                },
                { name: "Clover", in: "query", schema: { enum: ["dune"] } },
              ],
              responses: {},
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/parameters/0/schema/properties/cedar/enum/1", "add", "N", 1],
      ["paths/~1amber/get/parameters/0/schema/properties/delta/enum/1", "remove", "B", 1],
      ["paths/~1amber/get/parameters/0/schema/properties/ember/oneOf/1", "remove", "B", 1],
      ["paths/~1amber/get/parameters/0/schema/properties/ember/oneOf/2", "remove", "B", 1],
      ["paths/~1amber/get/parameters/0/schema/properties/fable/oneOf/1", "add", "N", 1],
      ["paths/~1amber/get/parameters/0/schema/properties/fable/oneOf/2", "add", "N", 1],
      ["paths/~1garnet/get/parameters/1/allowEmptyValue", "remove", "B", 1],
      ["paths/~1indigo/get/parameters/0/required", "remove", "N", 1],
      ["paths/~1indigo/get/parameters/0/allowEmptyValue", "add", "N", 1],
      ["paths/~1kestrel/get/parameters/1/explode", "replace", "A", 1],
      ["paths/~1maple/get/parameters/1/required", "add", "B", 1],
      ["paths/~1onyx/get/parameters/1/style", "replace", "B", 1],
      ["paths/~1quartz/get/parameters/2", "add", "N", 1],
      ["paths/~1saffron/get/parameters/1", "remove", "B", 1],
      ["paths/~1umber/get/parameters/2", "add", "B", 1],
      ["paths/~1willow/get/parameters/0/schema/enum/0", "add", "N", 1],
      ["paths/~1basil/get/parameters/0/schema/enum/0", "remove", "B", 1],
      ["paths/~1fennel/get/parameters/0/schema/oneOf/1", "remove", "B", 1],
      ["paths/~1fennel/get/parameters/0/schema/oneOf/2", "remove", "B", 1],
      ["paths/~1hazel/get/parameters/0/schema/oneOf/1", "add", "N", 1],
      ["paths/~1hazel/get/parameters/0/schema/oneOf/2", "add", "N", 1],
      ["paths/~1juniper/get/parameters/0", "remove", "A", 1],
      ["paths/~1juniper/get/parameters/1", "remove", "A", 1],
      ["paths/~1juniper/get/parameters/0", "add", "A", 1],
      ["paths/~1nutmeg/get/parameters/0", "remove", "A", 1],
      ["paths/~1nutmeg/get/parameters/0", "add", "A", 1],
      ["paths/~1nutmeg/get/parameters/1", "add", "A", 1],
      ["paths/~1radish/get/parameters/0", "remove", "B", 1],
      ["paths/~1radish/get/parameters/0", "add", "N", 1],
      ["paths/~1tulip/get", "remove", "B", 1],
      ["paths/~1zinnia/get/parameters/0", "remove", "A", 1],
      ["paths/~1zinnia/get/parameters/1", "remove", "A", 1],
      ["paths/~1zinnia/get/parameters/0", "add", "A", 1],
      ["paths/~1tulip~1{yucca}/get", "add", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-046",
    title: "annotation (description) of header parameter `birch` from `cedar` to `delta` (+3 more)",
    covers: [
      "cmx:openapi-changes:cmd/component_report_test.go::TestReportFormats_SameNameParameterImpacts#header first",
      "cmx:openapi-changes:cmd/component_report_test.go::TestReportFormats_SameNameParameterImpacts#query first",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/amber": {
            parameters: [
              { in: "header", name: "birch", description: "cedar", schema: {} },
              { in: "query", name: "birch", description: "cedar", schema: {} },
            ],
            get: {},
          },
          "/ember": {
            parameters: [
              { in: "query", name: "fable", description: "garnet", schema: {} },
              { in: "header", name: "fable", description: "garnet", schema: {} },
            ],
            get: {},
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/amber": {
            parameters: [
              { in: "header", name: "birch", description: "delta", schema: {} },
              { in: "query", name: "birch", description: "delta", schema: {} },
            ],
            get: {},
          },
          "/ember": {
            parameters: [
              { in: "query", name: "fable", description: "harbor", schema: {} },
              { in: "header", name: "fable", description: "harbor", schema: {} },
            ],
            get: {},
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/parameters/0/description", "replace", "A", 1],
      ["paths/~1amber/get/parameters/1/description", "replace", "A", 1],
      ["paths/~1ember/get/parameters/0/description", "replace", "A", 1],
      ["paths/~1ember/get/parameters/1/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-047",
    title: "possible value `b` from `id` in query parameter `birch` (+8 more)",
    covers: [
      "cmx:oasdiff:checker/level_adjustment_test.go::TestGuard_ReadOnlyParameterProperty",
      "cmx:oasdiff:checker/level_adjustment_test.go::TestGuard_ReadOnlyRequestHeaderProperty",
      "cmx:oasdiff:data/cases::max-items/request-parameter-array-max-items-decreased",
      "cmx:oasdiff:data/cases::properties/request-parameter-property-removed-deprecation",
      "oasdiff:request-parameter-property-enum-value-removed",
      "oasdiff:request-header-property-became-required",
      "oasdiff:request-parameter-max-items-decreased",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            get: {
              parameters: [
                {
                  name: "birch",
                  in: "query",
                  schema: { properties: { id: { readOnly: true, enum: ["a", "b"] }, cedar: { enum: ["a", "b"] } } },
                },
                { name: "X-Options", in: "header", schema: { properties: { delta: { readOnly: true } } } },
              ],
              responses: {},
            },
          },
          "/fable": {
            get: { parameters: [{ name: "garnet", in: "query", schema: { maxItems: 50, items: {} } }], responses: {} },
          },
          "/harbor": {
            get: {
              parameters: [
                {
                  name: "indigo",
                  in: "query",
                  schema: {
                    properties: {
                      "jasper-kestrel": { type: "string", deprecated: true },
                      "lagoon-kestrel": { type: "string", deprecated: true, "x-kestrel": "9999-08-10" },
                      "maple-kestrel": { type: "string", deprecated: true, "x-kestrel": "2020-08-10" },
                      "nectar-kestrel": { type: "string", deprecated: true, "x-kestrel": "onyx" },
                    },
                  },
                },
                {
                  name: "X-Options",
                  in: "header",
                  schema: { properties: { pepper: { type: "string", deprecated: true } } },
                },
              ],
              responses: {},
            },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            get: {
              parameters: [
                {
                  name: "birch",
                  in: "query",
                  schema: { properties: { id: { readOnly: true, enum: ["a"] }, cedar: { enum: ["a"] } } },
                },
                {
                  name: "X-Options",
                  in: "header",
                  schema: { properties: { delta: { readOnly: true, required: ["ember"] } } },
                },
              ],
              responses: {},
            },
          },
          "/fable": {
            get: { parameters: [{ name: "garnet", in: "query", schema: { maxItems: 10, items: {} } }], responses: {} },
          },
          "/harbor": {
            get: {
              parameters: [
                { name: "indigo", in: "query", schema: { properties: {} } },
                { name: "X-Options", in: "header", schema: { properties: {} } },
              ],
              responses: {},
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/parameters/0/schema/properties/id/enum/1", "remove", "N", 1],
      ["paths/~1amber/get/parameters/0/schema/properties/cedar/enum/1", "remove", "B", 1],
      ["paths/~1amber/get/parameters/1/schema/properties/delta/required/0", "add", "N", 1],
      ["paths/~1fable/get/parameters/0/schema/maxItems", "replace", "B", 1],
      ["paths/~1harbor/get/parameters/0/schema/properties/jasper-kestrel", "remove", "R", 1],
      ["paths/~1harbor/get/parameters/0/schema/properties/lagoon-kestrel", "remove", "R", 1],
      ["paths/~1harbor/get/parameters/0/schema/properties/maple-kestrel", "remove", "R", 1],
      ["paths/~1harbor/get/parameters/0/schema/properties/nectar-kestrel", "remove", "R", 1],
      ["paths/~1harbor/get/parameters/1/schema/properties/pepper", "remove", "R", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-048",
    title: "`null` type in query parameter `q` (+1 more)",
    covers: [
      "cmx:oasdiff:checker/nullable_wrapping_test.go::TestParameterTypeArrayNullability#2",
      "oasdiff:request-parameter-became-not-nullable",
      "oasdiff:request-parameter-became-nullable",
      "oasdiff:request-parameter-property-became-not-nullable",
      "oasdiff:request-parameter-property-became-nullable",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/t": {
            get: {
              parameters: [
                { name: "q", in: "query", schema: { type: "string" } },
                { name: "amber", in: "query", schema: { properties: { birch: { type: "string" } } } },
              ],
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/t": {
            get: {
              parameters: [
                { name: "q", in: "query", schema: { type: ["string", "null"] } },
                { name: "amber", in: "query", schema: { properties: { birch: { type: ["string", "null"] } } } },
              ],
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1t/get/parameters/0/schema/type/1", "add", "N", 1],
      ["paths/~1t/get/parameters/1/schema/properties/birch/type/1", "add", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-049",
    title: "maximum validator with value `10` in query parameter `birch` (+42 more)",
    covers: [
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterOverriddenByOperation",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPathLevelStability",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/enum 1, 2 to enum 1, 2, 3#base-on-ops,revision-on-ops",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/enum 1, 2 to enum 1, 2, 3#base-on-ops,revision-on-path",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/enum 1, 2 to enum 1, 2, 3#base-on-path,revision-on-ops",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/enum 1, 2 to enum 1, 2, 3#base-on-path,revision-on-path",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/enum 1, 2, 3 to enum 1, 2#base-on-ops,revision-on-ops",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/enum 1, 2, 3 to enum 1, 2#base-on-ops,revision-on-path",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/enum 1, 2, 3 to enum 1, 2#base-on-path,revision-on-ops",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/enum 1, 2, 3 to enum 1, 2#base-on-path,revision-on-path",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/none to optional#base-on-ops,revision-on-ops",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/none to optional#base-on-ops,revision-on-path",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/none to optional#base-on-path,revision-on-ops",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/none to optional#base-on-path,revision-on-path",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/none to required#base-on-ops,revision-on-ops",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/none to required#base-on-ops,revision-on-path",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/none to required#base-on-path,revision-on-ops",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/none to required#base-on-path,revision-on-path",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/optional to maximum 10#base-on-ops,revision-on-ops",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/optional to maximum 10#base-on-ops,revision-on-path",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/optional to maximum 10#base-on-path,revision-on-ops",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/optional to maximum 10#base-on-path,revision-on-path",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/optional to none#base-on-ops,revision-on-ops",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/optional to none#base-on-ops,revision-on-path",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/optional to none#base-on-path,revision-on-ops",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/optional to none#base-on-path,revision-on-path",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/optional to optional#base-on-ops,revision-on-path",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/optional to optional#base-on-path,revision-on-ops",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/optional to optional#base-on-path,revision-on-path",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/optional to required#base-on-ops,revision-on-ops",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/optional to required#base-on-ops,revision-on-path",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/required max 10 to required max 10#base-on-path,revision-on-path",
      "oasdiff:request-parameter-max-set",
      "oasdiff:request-parameter-became-required",
      "oasdiff:request-parameter-enum-value-added",
      "oasdiff:request-parameter-enum-value-removed",
      "oasdiff:new-optional-request-parameter",
      "oasdiff:new-optional-request-default-parameter-to-existing-path",
      "oasdiff:new-required-request-parameter",
      "oasdiff:new-required-request-default-parameter-to-existing-path",
      "oasdiff:request-parameter-removed",
    ],
    notes: ["RC-conv-request-param-removed-breaking"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/amber": {
            get: { responses: {}, parameters: [{ name: "birch", in: "query", schema: {} }] },
            post: { responses: {} },
            parameters: [{ name: "birch", in: "query", schema: {} }],
          },
          "/cedar": {
            get: { responses: {}, "x-delta-ember": "fable" },
            post: { responses: {} },
            parameters: [{ name: "garnet", in: "query", required: false, schema: {} }],
          },
          "/harbor": {
            get: { responses: {}, parameters: [{ name: "indigo", in: "query", schema: { enum: [1, 2] } }] },
            post: { responses: {}, parameters: [{ name: "indigo", in: "query", schema: { enum: [1, 2] } }] },
          },
          "/jasper": {
            get: {
              responses: {},
              parameters: [{ name: "kestrel", in: "query", schema: { type: "integer", enum: [1, 2] } }],
            },
            post: {
              responses: {},
              parameters: [{ name: "kestrel", in: "query", schema: { type: "integer", enum: [1, 2] } }],
            },
          },
          "/lagoon": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "maple", in: "query", schema: { type: "integer", enum: [1, 2] } }],
          },
          "/nectar": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "onyx", in: "query", schema: { enum: [1, 2] } }],
          },
          "/pepper": {
            get: { responses: {}, parameters: [{ name: "quartz", in: "query", schema: { enum: [1, 2, 3] } }] },
            post: { responses: {}, parameters: [{ name: "quartz", in: "query", schema: { enum: [1, 2, 3] } }] },
          },
          "/raven": {
            get: {
              responses: {},
              parameters: [{ name: "saffron", in: "query", schema: { type: "integer", enum: [1, 2, 3] } }],
            },
            post: {
              responses: {},
              parameters: [{ name: "saffron", in: "query", schema: { type: "integer", enum: [1, 2, 3] } }],
            },
          },
          "/timber": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "umber", in: "query", schema: { type: "integer", enum: [1, 2, 3] } }],
          },
          "/velvet": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "willow", in: "query", schema: { enum: [1, 2, 3] } }],
          },
          "/yarrow": { get: { responses: {} }, post: { responses: {} } },
          "/acorn": { get: { responses: {} }, post: { responses: {} } },
          "/cobalt": { get: { responses: {} }, post: { responses: {} } },
          "/egret": { get: { responses: {} }, post: { responses: {} } },
          "/ginger": {
            get: { responses: {}, parameters: [{ name: "hazel", in: "query", schema: {} }] },
            post: { responses: {}, parameters: [{ name: "hazel", in: "query", schema: {} }] },
          },
          "/iris": {
            get: { responses: {}, parameters: [{ name: "juniper", in: "query", schema: { type: "integer" } }] },
            post: { responses: {}, parameters: [{ name: "juniper", in: "query", schema: { type: "integer" } }] },
          },
          "/kelp": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "lilac", in: "query", schema: { type: "integer" } }],
          },
          "/mango": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "nutmeg", in: "query", schema: {} }],
          },
          "/olive": {
            get: {
              responses: {},
              parameters: [{ name: "peach", in: "query", required: false, schema: { type: "integer" } }],
            },
            post: {
              responses: {},
              parameters: [{ name: "peach", in: "query", required: false, schema: { type: "integer" } }],
            },
          },
          "/quince": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "radish", in: "query", required: false, schema: { type: "integer" } }],
          },
          "/sage": {
            post: { responses: {}, parameters: [{ name: "tulip", in: "query", schema: { type: "integer" } }] },
          },
          "/vanilla": {
            post: { responses: {} },
            parameters: [{ name: "walnut", in: "query", schema: { type: "integer" } }],
          },
          "/yucca": { post: { responses: {} }, parameters: [] },
          "/zinnia": {
            get: { responses: {}, parameters: [{ name: "alder", in: "query", required: false, schema: {} }] },
            post: { responses: {}, parameters: [{ name: "alder", in: "query", required: false, schema: {} }] },
          },
          "/bramble": {
            get: { responses: {}, parameters: [{ name: "clover", in: "query", schema: { type: "integer" } }] },
            post: { responses: {}, parameters: [{ name: "clover", in: "query", schema: { type: "integer" } }] },
          },
        },
        webhooks: {},
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/amber": {
            get: { responses: {}, parameters: [{ name: "birch", in: "query", schema: {} }] },
            post: { responses: {} },
            parameters: [{ name: "birch", in: "query", schema: { maximum: 10 } }],
          },
          "/cedar": {
            get: { responses: {}, "x-delta-ember": "fable" },
            post: { responses: {} },
            parameters: [{ name: "garnet", in: "query", required: true, schema: {} }],
          },
          "/harbor": {
            get: { responses: {}, parameters: [{ name: "indigo", in: "query", schema: { enum: [1, 2, 3] } }] },
            post: { responses: {}, parameters: [{ name: "indigo", in: "query", schema: { enum: [1, 2, 3] } }] },
          },
          "/jasper": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "kestrel", in: "query", schema: { type: "integer", enum: [1, 2, 3] } }],
          },
          "/lagoon": {
            get: {
              responses: {},
              parameters: [{ name: "maple", in: "query", schema: { type: "integer", enum: [1, 2, 3] } }],
            },
            post: {
              responses: {},
              parameters: [{ name: "maple", in: "query", schema: { type: "integer", enum: [1, 2, 3] } }],
            },
          },
          "/nectar": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "onyx", in: "query", schema: { enum: [1, 2, 3] } }],
          },
          "/pepper": {
            get: { responses: {}, parameters: [{ name: "quartz", in: "query", schema: { enum: [1, 2] } }] },
            post: { responses: {}, parameters: [{ name: "quartz", in: "query", schema: { enum: [1, 2] } }] },
          },
          "/raven": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "saffron", in: "query", schema: { type: "integer", enum: [1, 2] } }],
          },
          "/timber": {
            get: {
              responses: {},
              parameters: [{ name: "umber", in: "query", schema: { type: "integer", enum: [1, 2] } }],
            },
            post: {
              responses: {},
              parameters: [{ name: "umber", in: "query", schema: { type: "integer", enum: [1, 2] } }],
            },
          },
          "/velvet": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "willow", in: "query", schema: { enum: [1, 2] } }],
          },
          "/yarrow": {
            get: {
              responses: {},
              parameters: [{ name: "zephyr", in: "query", required: false, schema: { type: "integer" } }],
            },
            post: {
              responses: {},
              parameters: [{ name: "zephyr", in: "query", required: false, schema: { type: "integer" } }],
            },
          },
          "/acorn": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "basil", in: "query", required: false, schema: { type: "integer" } }],
          },
          "/cobalt": {
            get: {
              responses: {},
              parameters: [{ name: "dahlia", in: "query", required: true, schema: { type: "integer" } }],
            },
            post: {
              responses: {},
              parameters: [{ name: "dahlia", in: "query", required: true, schema: { type: "integer" } }],
            },
          },
          "/egret": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "fennel", in: "query", required: true, schema: { type: "integer" } }],
          },
          "/ginger": {
            get: { responses: {}, parameters: [{ name: "hazel", in: "query", schema: { maximum: 10 } }] },
            post: { responses: {}, parameters: [{ name: "hazel", in: "query", schema: { maximum: 10 } }] },
          },
          "/iris": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "juniper", in: "query", schema: { type: "integer", maximum: 10 } }],
          },
          "/kelp": {
            get: {
              responses: {},
              parameters: [{ name: "lilac", in: "query", schema: { type: "integer", maximum: 10 } }],
            },
            post: {
              responses: {},
              parameters: [{ name: "lilac", in: "query", schema: { type: "integer", maximum: 10 } }],
            },
          },
          "/mango": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "nutmeg", in: "query", schema: { maximum: 10 } }],
          },
          "/olive": { get: { responses: {} }, post: { responses: {} } },
          "/quince": { get: { responses: {} }, post: { responses: {} } },
          "/sage": {
            post: { responses: {} },
            parameters: [{ name: "tulip", in: "query", schema: { type: "integer" } }],
          },
          "/vanilla": {
            post: { responses: {}, parameters: [{ name: "walnut", in: "query", schema: { type: "integer" } }] },
          },
          "/yucca": { post: { responses: {} }, parameters: [] },
          "/zinnia": {
            get: { responses: {}, parameters: [{ name: "alder", in: "query", required: true, schema: {} }] },
            post: { responses: {}, parameters: [{ name: "alder", in: "query", required: true, schema: {} }] },
          },
          "/bramble": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "clover", in: "query", required: true, schema: { type: "integer" } }],
          },
        },
        webhooks: {},
      },
    ],
    expect: [
      ["paths/~1amber/post/parameters/0/schema/maximum", "add", "B", 1],
      ["paths/~1cedar/get/parameters/0/required", "add", "B", 1],
      ["paths/~1cedar/post/parameters/0/required", "add", "B", 1],
      ["paths/~1harbor/get/parameters/0/schema/enum/2", "add", "N", 1],
      ["paths/~1harbor/post/parameters/0/schema/enum/2", "add", "N", 1],
      ["paths/~1jasper/get/parameters/0/schema/enum/2", "add", "N", 1],
      ["paths/~1jasper/post/parameters/0/schema/enum/2", "add", "N", 1],
      ["paths/~1lagoon/get/parameters/0/schema/enum/2", "add", "N", 1],
      ["paths/~1lagoon/post/parameters/0/schema/enum/2", "add", "N", 1],
      ["paths/~1nectar/get/parameters/0/schema/enum/2", "add", "N", 1],
      ["paths/~1nectar/post/parameters/0/schema/enum/2", "add", "N", 1],
      ["paths/~1pepper/get/parameters/0/schema/enum/2", "remove", "B", 1],
      ["paths/~1pepper/post/parameters/0/schema/enum/2", "remove", "B", 1],
      ["paths/~1raven/get/parameters/0/schema/enum/2", "remove", "B", 1],
      ["paths/~1raven/post/parameters/0/schema/enum/2", "remove", "B", 1],
      ["paths/~1timber/get/parameters/0/schema/enum/2", "remove", "B", 1],
      ["paths/~1timber/post/parameters/0/schema/enum/2", "remove", "B", 1],
      ["paths/~1velvet/get/parameters/0/schema/enum/2", "remove", "B", 1],
      ["paths/~1velvet/post/parameters/0/schema/enum/2", "remove", "B", 1],
      ["paths/~1yarrow/get/parameters/0", "add", "N", 1],
      ["paths/~1yarrow/post/parameters/0", "add", "N", 1],
      ["paths/~1acorn/get/parameters/0", "add", "N", 1],
      ["paths/~1acorn/post/parameters/0", "add", "N", 1],
      ["paths/~1cobalt/get/parameters/0", "add", "B", 1],
      ["paths/~1cobalt/post/parameters/0", "add", "B", 1],
      ["paths/~1egret/get/parameters/0", "add", "B", 1],
      ["paths/~1egret/post/parameters/0", "add", "B", 1],
      ["paths/~1ginger/get/parameters/0/schema/maximum", "add", "B", 1],
      ["paths/~1ginger/post/parameters/0/schema/maximum", "add", "B", 1],
      ["paths/~1iris/get/parameters/0/schema/maximum", "add", "B", 1],
      ["paths/~1iris/post/parameters/0/schema/maximum", "add", "B", 1],
      ["paths/~1kelp/get/parameters/0/schema/maximum", "add", "B", 1],
      ["paths/~1kelp/post/parameters/0/schema/maximum", "add", "B", 1],
      ["paths/~1mango/get/parameters/0/schema/maximum", "add", "B", 1],
      ["paths/~1mango/post/parameters/0/schema/maximum", "add", "B", 1],
      ["paths/~1olive/get/parameters/0", "remove", "B", 1],
      ["paths/~1olive/post/parameters/0", "remove", "B", 1],
      ["paths/~1quince/get/parameters/0", "remove", "B", 1],
      ["paths/~1quince/post/parameters/0", "remove", "B", 1],
      ["paths/~1zinnia/get/parameters/0/required", "add", "B", 1],
      ["paths/~1zinnia/post/parameters/0/required", "add", "B", 1],
      ["paths/~1bramble/get/parameters/0/required", "add", "B", 1],
      ["paths/~1bramble/post/parameters/0/required", "add", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-050",
    title: 'value `"2"` of extension `x-fable-enum` in path parameter `groupId` (+20 more)',
    covers: [
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPathLevelSource",
      "cmx:oasdiff:data/cases::default/request-parameter-default-value-changed",
      "cmx:oasdiff:data/cases::enum/request-parameter-became-enum",
      "cmx:oasdiff:data/cases::extensible-enum/request-parameter-x-extensible-enum-value-removed",
      "cmx:oasdiff:data/cases::extensible-enum/request-parameter-x-extensible-enum-value-removed-number",
      "cmx:oasdiff:data/cases::max-items/path-level-parameter-max-items-decreased",
      "cmx:oasdiff:data/cases::max-items/request-parameter-max-items-decreased",
      "cmx:oasdiff:data/cases::max-items/request-parameter-max-items-increased",
      "cmx:oasdiff:data/cases::max-items/request-parameter-max-items-with-flatten",
      "cmx:oasdiff:data/cases::maximum/request-parameter-max-decreased",
      "cmx:oasdiff:data/cases::maximum/request-parameter-max-increased",
      "cmx:oasdiff:data/cases::media-type/response-media-type-parameter-added",
      "cmx:oasdiff:data/cases::media-type/response-media-type-parameter-changed",
      "cmx:oasdiff:data/cases::media-type/response-media-type-parameter-removed",
      "cmx:oasdiff:data/cases::min-items/request-parameter-min-items-decreased",
      "cmx:oasdiff:data/cases::min-items/request-parameter-min-items-increased",
      "cmx:oasdiff:data/cases::minimum/request-parameter-min-decreased",
      "cmx:oasdiff:data/cases::minimum/request-parameter-min-increased",
      "oasdiff:request-parameter-removed",
      "oasdiff:request-parameter-default-value-changed",
      "oasdiff:request-parameter-became-enum",
      "oasdiff:request-parameter-type-changed",
      "oasdiff:request-parameter-x-extensible-enum-value-removed",
      "oasdiff:request-parameter-max-items-decreased",
      "oasdiff:request-parameter-max-items-increased",
      "oasdiff:request-parameter-max-decreased",
      "oasdiff:request-parameter-max-increased",
      "oasdiff:response-media-type-parameter-added",
      "oasdiff:response-media-type-parameter-changed",
      "oasdiff:response-media-type-parameter-removed",
      "oasdiff:request-parameter-min-items-decreased",
      "oasdiff:request-parameter-min-items-increased",
      "oasdiff:request-parameter-min-decreased",
      "oasdiff:request-parameter-min-increased",
    ],
    notes: [
      "RC-conv-request-default-breaking",
      "RC-conv-extensible-enum",
      "RC-tool-oasdiff-inapplicable-keyword",
      "RC-harness-option-dependent-case",
      "RC-conv-mediatype-parameter-rename",
      "POLICY-161",
    ],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/birch.0/cedar": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } } },
              parameters: [
                {
                  in: "path",
                  name: "groupId",
                  required: true,
                  schema: { "x-fable-enum": ["1", "2"], "x-garnet-enum": [1, 2] },
                },
              ],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/harbor/indigo.0/jasper": {
            parameters: [
              { in: "query", name: "kestrel", schema: { type: "array", items: { type: "string", maxItems: 10 } } },
            ],
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Lagoon" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Lagoon" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/nectar/onyx.0/pepper": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Quartz" } } } },
              parameters: [
                { in: "path", name: "groupId", required: true, schema: {} },
                { in: "query", name: "raven", schema: { default: "saffron" } },
              ],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Quartz" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/velvet/willow.0/yarrow": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Zephyr" } } } },
              parameters: [{ in: "path", name: "groupId", required: true, schema: { type: "string" } }],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Zephyr" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/basil/cobalt.0/dahlia": {
            parameters: [{ in: "query", name: "egret", schema: { items: { type: "string", maxItems: 20 } } }],
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Fennel" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fennel" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/hazel/iris.0/juniper": {
            post: {
              parameters: [{ in: "query", name: "kelp", schema: { items: { type: "string", maxItems: 20 } } }],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Lilac" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Lilac" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/nutmeg/olive.0/peach": {
            post: {
              parameters: [{ in: "query", name: "quince", schema: { items: { type: "string", maxItems: 10 } } }],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Radish" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Radish" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/tulip/vanilla.0/walnut": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Yucca" } } } },
              parameters: [{ in: "query", name: "zinnia", schema: { type: "array", items: {}, maximum: 10 } }],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Yucca" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/bramble/clover.0/dune": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Elm" } } } },
              parameters: [{ in: "query", name: "fern", schema: { type: "array", items: {}, maximum: 5 } }],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Elm" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/heath/islet.0/jade": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Knoll" } } } },
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Knoll" } } },
                  description: "Text 2",
                },
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Knoll" } } },
                  description: "Text 3",
                },
              },
            },
          },
          "/moss/nettle.0/oak": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Pine" } } } },
              responses: {
                "200": {
                  content: { "application/json; charset=utf-8": { schema: { $ref: "#/components/schemas/Pine" } } },
                  description: "Text 3",
                },
                "409": {
                  content: { "application/json; charset=utf-8": { schema: { $ref: "#/components/schemas/Pine" } } },
                  description: "Text 4",
                },
              },
            },
          },
          "/sorrel/thistle.0/vine": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Wren" } } } },
              responses: {
                "200": {
                  content: { "application/json; charset=utf-8": { schema: { $ref: "#/components/schemas/Wren" } } },
                  description: "Text 3",
                },
                "409": {
                  content: { "application/json; charset=utf-8": { schema: { $ref: "#/components/schemas/Wren" } } },
                  description: "Text 4",
                },
              },
            },
          },
          "/badger/comet.0/dingo": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Falcon" } } } },
              parameters: [{ in: "query", name: "gecko", schema: { items: {}, minItems: 3 } }],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Falcon" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/ibis/jackal.0/koala": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Lemur" } } } },
              parameters: [{ in: "query", name: "marten", schema: { items: {}, minItems: 2 } }],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Lemur" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/otter/panda.0/quail": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Robin" } } } },
              parameters: [{ in: "path", name: "groupId", required: true, schema: { minimum: 10 } }],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Robin" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/tapir/urchin.0/viper": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Walrus" } } } },
              parameters: [{ in: "path", name: "groupId", required: true, schema: { minimum: 1 } }],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Walrus" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Delta: { properties: { ember: { properties: { id: { readOnly: true } } } } },
            Lagoon: { properties: { maple: { properties: { id: { readOnly: true } } } } },
            Quartz: { properties: { umber: { properties: { id: { readOnly: true } } } } },
            Zephyr: { properties: { acorn: { properties: { id: { readOnly: true } } } } },
            Fennel: { properties: { ginger: { properties: { id: { readOnly: true } } } } },
            Lilac: { properties: { mango: { properties: { id: { readOnly: true } } } } },
            Radish: { properties: { sage: { properties: { id: { readOnly: true } } } } },
            Yucca: { properties: { alder: { properties: { id: { readOnly: true } } } } },
            Elm: { properties: { grove: { properties: { id: { readOnly: true } } } } },
            Knoll: { properties: { larch: { properties: { id: { readOnly: true } } } } },
            Pine: { properties: { reed: { properties: { id: { readOnly: true } } } } },
            Wren: { properties: { aspen: { properties: { id: { readOnly: true } } } } },
            Falcon: { properties: { heron: { properties: { id: { readOnly: true } } } } },
            Lemur: { properties: { newt: { properties: { id: { readOnly: true } } } } },
            Robin: { properties: { stork: { properties: { id: { readOnly: true } } } } },
            Walrus: { properties: { yak: { properties: { id: { readOnly: true } } } } },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/birch.0/cedar": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } } },
              parameters: [
                {
                  in: "path",
                  name: "groupId",
                  required: true,
                  schema: { "x-fable-enum": ["1"], "x-garnet-enum": [1] },
                },
              ],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/harbor/indigo.0/jasper": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Lagoon" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Lagoon" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/nectar/onyx.0/pepper": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Quartz" } } } },
              parameters: [
                { in: "path", name: "groupId", required: true, schema: {} },
                { in: "query", name: "raven", schema: { default: "timber" } },
              ],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Quartz" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/velvet/willow.0/yarrow": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Zephyr" } } } },
              parameters: [{ in: "path", name: "groupId", required: true, schema: { type: "integer", enum: [1, 2] } }],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Zephyr" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/basil/cobalt.0/dahlia": {
            parameters: [{ in: "query", name: "egret", schema: { items: { type: "string", maxItems: 10 } } }],
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Fennel" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fennel" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/hazel/iris.0/juniper": {
            post: {
              parameters: [{ in: "query", name: "kelp", schema: { items: { type: "string", maxItems: 10 } } }],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Lilac" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Lilac" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/nutmeg/olive.0/peach": {
            post: {
              parameters: [{ in: "query", name: "quince", schema: { items: { type: "string", maxItems: 20 } } }],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Radish" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Radish" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/tulip/vanilla.0/walnut": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Yucca" } } } },
              parameters: [{ in: "query", name: "zinnia", schema: { type: "array", items: {}, maximum: 5 } }],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Yucca" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/bramble/clover.0/dune": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Elm" } } } },
              parameters: [{ in: "query", name: "fern", schema: { type: "array", items: {}, maximum: 10 } }],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Elm" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/heath/islet.0/jade": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Knoll" } } } },
              responses: {
                "200": {
                  content: { "application/json; charset=utf-8": { schema: { $ref: "#/components/schemas/Knoll" } } },
                  description: "Text 2",
                },
                "409": {
                  content: { "application/json; charset=utf-8": { schema: { $ref: "#/components/schemas/Knoll" } } },
                  description: "Text 3",
                },
              },
            },
          },
          "/moss/nettle.0/oak": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Pine" } } } },
              responses: {
                "200": {
                  content: { "application/json; charset=utf-16": { schema: { $ref: "#/components/schemas/Pine" } } },
                  description: "Text 3",
                },
                "409": {
                  content: { "application/json; charset=utf-16": { schema: { $ref: "#/components/schemas/Pine" } } },
                  description: "Text 4",
                },
              },
            },
          },
          "/sorrel/thistle.0/vine": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Wren" } } } },
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Wren" } } },
                  description: "Text 3",
                },
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Wren" } } },
                  description: "Text 4",
                },
              },
            },
          },
          "/badger/comet.0/dingo": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Falcon" } } } },
              parameters: [{ in: "query", name: "gecko", schema: { items: {}, minItems: 2 } }],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Falcon" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/ibis/jackal.0/koala": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Lemur" } } } },
              parameters: [{ in: "query", name: "marten", schema: { items: {}, minItems: 3 } }],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Lemur" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/otter/panda.0/quail": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Robin" } } } },
              parameters: [{ in: "path", name: "groupId", required: true, schema: { minimum: 1 } }],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Robin" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/tapir/urchin.0/viper": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Walrus" } } } },
              parameters: [{ in: "path", name: "groupId", required: true, schema: { minimum: 10 } }],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Walrus" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Delta: { properties: { ember: { properties: { id: { readOnly: true } } } } },
            Lagoon: { properties: { maple: { properties: { id: { readOnly: true } } } } },
            Quartz: { properties: { umber: { properties: { id: { readOnly: true } } } } },
            Zephyr: { properties: { acorn: { properties: { id: { readOnly: true } } } } },
            Fennel: { properties: { ginger: { properties: { id: { readOnly: true } } } } },
            Lilac: { properties: { mango: { properties: { id: { readOnly: true } } } } },
            Radish: { properties: { sage: { properties: { id: { readOnly: true } } } } },
            Yucca: { properties: { alder: { properties: { id: { readOnly: true } } } } },
            Elm: { properties: { grove: { properties: { id: { readOnly: true } } } } },
            Knoll: { properties: { larch: { properties: { id: { readOnly: true } } } } },
            Pine: { properties: { reed: { properties: { id: { readOnly: true } } } } },
            Wren: { properties: { aspen: { properties: { id: { readOnly: true } } } } },
            Falcon: { properties: { heron: { properties: { id: { readOnly: true } } } } },
            Lemur: { properties: { newt: { properties: { id: { readOnly: true } } } } },
            Robin: { properties: { stork: { properties: { id: { readOnly: true } } } } },
            Walrus: { properties: { yak: { properties: { id: { readOnly: true } } } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch.0~1cedar/post/parameters/0/schema/x-fable-enum/1", "remove", "A", 1],
      ["paths/~1amber~1birch.0~1cedar/post/parameters/0/schema/x-garnet-enum/1", "remove", "A", 1],
      ["paths/~1harbor~1indigo.0~1jasper/post/parameters/0", "remove", "B", 1],
      ["paths/~1nectar~1onyx.0~1pepper/post/parameters/1/schema/default", "replace", "R", 1],
      ["paths/~1velvet~1willow.0~1yarrow/post/parameters/0/schema/type", "replace", "B", 1],
      ["paths/~1velvet~1willow.0~1yarrow/post/parameters/0/schema/enum", "add", "B", 1],
      ["paths/~1basil~1cobalt.0~1dahlia/post/parameters/0/schema/items/maxItems", "replace", "A", 1],
      ["paths/~1hazel~1iris.0~1juniper/post/parameters/0/schema/items/maxItems", "replace", "A", 1],
      ["paths/~1nutmeg~1olive.0~1peach/post/parameters/0/schema/items/maxItems", "replace", "A", 1],
      ["paths/~1tulip~1vanilla.0~1walnut/post/parameters/0/schema/maximum", "replace", "A", 1],
      ["paths/~1bramble~1clover.0~1dune/post/parameters/0/schema/maximum", "replace", "A", 1],
      ["paths/~1heath~1islet.0~1jade/post/responses/200/content", "rename", "N", 1],
      ["paths/~1heath~1islet.0~1jade/post/responses/409/content", "rename", "N", 1],
      ["paths/~1moss~1nettle.0~1oak/post/responses/200/content", "rename", "N", 1],
      ["paths/~1moss~1nettle.0~1oak/post/responses/409/content", "rename", "N", 1],
      ["paths/~1sorrel~1thistle.0~1vine/post/responses/200/content", "rename", "N", 1],
      ["paths/~1sorrel~1thistle.0~1vine/post/responses/409/content", "rename", "N", 1],
      ["paths/~1badger~1comet.0~1dingo/post/parameters/0/schema/minItems", "replace", "N", 1],
      ["paths/~1ibis~1jackal.0~1koala/post/parameters/0/schema/minItems", "replace", "B", 1],
      ["paths/~1otter~1panda.0~1quail/post/parameters/0/schema/minimum", "replace", "N", 1],
      ["paths/~1tapir~1urchin.0~1viper/post/parameters/0/schema/minimum", "replace", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-051",
    title: "no change",
    covers: [
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/optional to optional#base-on-ops,revision-on-ops",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/required max 10 to required max 10#base-on-ops,revision-on-ops",
    ],
    docs: [
      { openapi: "3.0.3", info: { title: "Text 1", version: "1" }, paths: {}, webhooks: {} },
      { openapi: "3.0.3", info: { title: "Text 1", version: "1" }, paths: {}, webhooks: {} },
    ],
    expect: [],
  },
  {
    id: "AD-PARAMETERS-052",
    title: "required status to query parameter `birch` (+11 more)",
    covers: [
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/optional to required#base-on-path,revision-on-ops",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/optional to required#base-on-path,revision-on-path",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/required max 10 to required max 10#base-on-ops,revision-on-path",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/required max 10 to required max 10#base-on-path,revision-on-ops",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/required to optional#base-on-ops,revision-on-ops",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/required to optional#base-on-ops,revision-on-path",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/required to optional#base-on-path,revision-on-ops",
      "cmx:oasdiff:checker/request_parameter_positions_test.go::TestRequestParameterPositions/required to optional#base-on-path,revision-on-path",
      "oasdiff:request-parameter-became-required",
      "oasdiff:request-parameter-became-optional",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/amber": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "birch", in: "query", schema: { type: "integer" } }],
          },
          "/cedar": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "delta", in: "query", required: false, schema: {} }],
          },
          "/ember": {
            post: {
              responses: {},
              parameters: [{ name: "fable", in: "query", required: true, schema: { type: "integer", maximum: 10 } }],
            },
          },
          "/garnet": {
            post: { responses: {} },
            parameters: [{ name: "harbor", in: "query", required: true, schema: { type: "integer", maximum: 10 } }],
          },
          "/indigo": {
            get: { responses: {}, parameters: [{ name: "jasper", in: "query", required: true, schema: {} }] },
            post: { responses: {}, parameters: [{ name: "jasper", in: "query", required: true, schema: {} }] },
          },
          "/kestrel": {
            get: {
              responses: {},
              parameters: [{ name: "lagoon", in: "query", required: true, schema: { type: "integer" } }],
            },
            post: {
              responses: {},
              parameters: [{ name: "lagoon", in: "query", required: true, schema: { type: "integer" } }],
            },
          },
          "/maple": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "nectar", in: "query", required: true, schema: { type: "integer" } }],
          },
          "/onyx": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "pepper", in: "query", required: true, schema: {} }],
          },
        },
        webhooks: {},
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/amber": {
            get: {
              responses: {},
              parameters: [{ name: "birch", in: "query", required: true, schema: { type: "integer" } }],
            },
            post: {
              responses: {},
              parameters: [{ name: "birch", in: "query", required: true, schema: { type: "integer" } }],
            },
          },
          "/cedar": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "delta", in: "query", required: true, schema: {} }],
          },
          "/ember": {
            post: { responses: {} },
            parameters: [{ name: "fable", in: "query", required: true, schema: { type: "integer", maximum: 10 } }],
          },
          "/garnet": {
            post: {
              responses: {},
              parameters: [{ name: "harbor", in: "query", required: true, schema: { type: "integer", maximum: 10 } }],
            },
          },
          "/indigo": {
            get: { responses: {}, parameters: [{ name: "jasper", in: "query", required: false, schema: {} }] },
            post: { responses: {}, parameters: [{ name: "jasper", in: "query", required: false, schema: {} }] },
          },
          "/kestrel": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "lagoon", in: "query", schema: { type: "integer" } }],
          },
          "/maple": {
            get: { responses: {}, parameters: [{ name: "nectar", in: "query", schema: { type: "integer" } }] },
            post: { responses: {}, parameters: [{ name: "nectar", in: "query", schema: { type: "integer" } }] },
          },
          "/onyx": {
            get: { responses: {} },
            post: { responses: {} },
            parameters: [{ name: "pepper", in: "query", required: false, schema: {} }],
          },
        },
        webhooks: {},
      },
    ],
    expect: [
      ["paths/~1amber/get/parameters/0/required", "add", "B", 1],
      ["paths/~1amber/post/parameters/0/required", "add", "B", 1],
      ["paths/~1cedar/get/parameters/0/required", "add", "B", 1],
      ["paths/~1cedar/post/parameters/0/required", "add", "B", 1],
      ["paths/~1indigo/get/parameters/0/required", "remove", "N", 1],
      ["paths/~1indigo/post/parameters/0/required", "remove", "N", 1],
      ["paths/~1kestrel/get/parameters/0/required", "remove", "N", 1],
      ["paths/~1kestrel/post/parameters/0/required", "remove", "N", 1],
      ["paths/~1maple/get/parameters/0/required", "remove", "N", 1],
      ["paths/~1maple/post/parameters/0/required", "remove", "N", 1],
      ["paths/~1onyx/get/parameters/0/required", "remove", "N", 1],
      ["paths/~1onyx/post/parameters/0/required", "remove", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-053",
    title: "default value `garnet` in query parameter `fable` (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::default/request-parameter-default-value-added",
      "cmx:oasdiff:data/cases::type/request-path-param-format-removed",
      "oasdiff:request-parameter-default-value-added",
      "oasdiff:request-parameter-type-generalized",
    ],
    docs: [
      {
        components: {
          schemas: {
            Amber: { properties: { birch: { properties: { id: { readOnly: true } } } } },
            Kestrel: { properties: { lagoon: { properties: { id: { readOnly: true } } } } },
          },
        },
        info: { title: "Text 1", version: "2.0" },
        openapi: "3.0.1",
        paths: {
          "/cedar/delta.0/ember": {
            post: {
              parameters: [
                { in: "path", name: "groupId", required: true, schema: {} },
                { in: "query", name: "fable", schema: {} },
              ],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/harbor/indigo.0/jasper": {
            post: {
              parameters: [{ in: "path", name: "groupId", required: true, schema: { format: "uuid" } }],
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
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/cedar/delta.0/ember": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              parameters: [
                { in: "path", name: "groupId", required: true, schema: {} },
                { in: "query", name: "fable", schema: { default: "garnet" } },
              ],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/harbor/indigo.0/jasper": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } } },
              parameters: [{ in: "path", name: "groupId", required: true, schema: {} }],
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
            Amber: { properties: { birch: { properties: { id: { readOnly: true } } } } },
            Kestrel: { properties: { lagoon: { properties: { id: { readOnly: true } } } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1cedar~1delta.0~1ember/post/parameters/1/schema/default", "add", "N", 1],
      ["paths/~1harbor~1indigo.0~1jasper/post/parameters/0/schema/format", "remove", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-054",
    title: "`/amber/birch.0/cedar/{delta}` to `/amber/birch.0/cedar/{groupId}` of paths (+2 more)",
    covers: [
      "cmx:oasdiff:data/cases::default/request-parameter-default-value-changed-and-renamed-parameter",
      "oasdiff:request-parameter-default-value-changed",
    ],
    notes: ["RC-conv-request-default-breaking", "POLICY-161"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/birch.0/cedar/{delta}": {
            post: {
              operationId: "ember",
              requestBody: {
                content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                description: "Text 2",
                required: true,
              },
              parameters: [
                { in: "path", name: "delta", schema: { type: "string", default: "2" } },
                { in: "query", name: "garnet", schema: { type: "string" } },
              ],
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                  description: "Text 3",
                },
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                  description: "Text 4",
                },
              },
              summary: "Text 5",
            },
          },
        },
        components: { schemas: { Fable: { properties: { harbor: { properties: { id: { readOnly: true } } } } } } },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/birch.0/cedar/{groupId}": {
            post: {
              operationId: "ember",
              requestBody: {
                content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                description: "Text 2",
                required: true,
              },
              parameters: [
                { in: "path", name: "groupId", schema: { type: "string", default: "1" } },
                { in: "query", name: "garnet", schema: { type: "string" } },
              ],
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                  description: "Text 3",
                },
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Fable" } } },
                  description: "Text 4",
                },
              },
              summary: "Text 5",
            },
          },
        },
        components: { schemas: { Fable: { properties: { harbor: { properties: { id: { readOnly: true } } } } } } },
      },
    ],
    expect: [
      ["paths", "rename", "N", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["paths/~1amber~1birch.0~1cedar~1{groupId}/post/parameters/0/name", "replace", "N", 1],
      ["paths/~1amber~1birch.0~1cedar~1{groupId}/post/parameters/0/schema/default", "replace", "R", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-055",
    title: "default value `fable` in query parameter `ember` (+17 more)",
    covers: [
      "cmx:oasdiff:data/cases::default/request-parameter-default-value-removed",
      "cmx:oasdiff:data/cases::type/request-path-param-format-changed",
      "cmx:oasdiff:data/cases::type/request-path-param-scalar-to-array-still-breaking",
      "cmx:oasdiff:data/cases::type/request-path-param-type-changed",
      "cmx:oasdiff:data/cases::type/request-query-header-format-changed",
      "cmx:oasdiff:data/cases::type/request-query-header-type-changed",
      "cmx:oasdiff:data/cases::type/request-query-param-format-changed",
      "cmx:oasdiff:data/cases::type/request-query-param-scalar-to-form-explode-array",
      "cmx:oasdiff:data/cases::type/request-query-param-single-to-list-of-types-not-duplicated",
      "cmx:oasdiff:data/cases::type/request-query-param-type-changed",
      "oasdiff:request-parameter-default-value-removed",
      "oasdiff:request-parameter-type-changed",
      "oasdiff:request-parameter-pattern-removed",
      "oasdiff:request-parameter-type-generalized",
      "oasdiff:request-parameter-list-of-types-widened",
    ],
    notes: ["RC-conv-request-default-breaking", "POLICY-161"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/birch.0/cedar": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } } },
              parameters: [
                { in: "path", name: "groupId", required: true, schema: {} },
                { in: "query", name: "ember", schema: { default: "fable" } },
              ],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/harbor/indigo.0/jasper": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } } },
              parameters: [{ in: "path", name: "groupId", required: true, schema: {} }],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/maple/nectar.0/onyx": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Pepper" } } } },
              parameters: [{ in: "path", name: "groupId", required: true, schema: { type: "string" } }],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Pepper" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/raven/saffron.0/timber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Umber" } } } },
              parameters: [{ in: "path", name: "groupId", required: true, schema: { type: "string" } }],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Umber" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/willow/yarrow.0/zephyr": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Acorn" } } } },
              parameters: [
                { in: "path", name: "groupId", required: true, schema: {} },
                { in: "query", name: "basil", schema: {} },
                { in: "header", name: "X-Request-ID", schema: { format: "uuid" } },
              ],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Acorn" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/dahlia/egret.0/fennel": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ginger" } } } },
              parameters: [
                { in: "path", name: "groupId", required: true, schema: {} },
                { in: "query", name: "hazel", schema: {} },
                { in: "header", name: "X-Request-ID", schema: { type: "string" } },
              ],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Ginger" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/juniper/kelp.0/lilac": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Mango" } } } },
              parameters: [
                { in: "path", name: "groupId", required: true, schema: {} },
                { in: "query", name: "nutmeg", schema: { format: "uuid" } },
              ],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Mango" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/peach/quince.0/radish": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Sage" } } } },
              parameters: [
                { in: "path", name: "groupId", required: true, schema: {} },
                {
                  in: "query",
                  name: "tulip",
                  schema: {
                    description: "Text 2",
                    example: "26734565-vanilla-449a-walnut-0beaaf04b0e8",
                    format: "uuid",
                    pattern: "^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12})$",
                    type: "string",
                    maxLength: 29,
                  },
                },
              ],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Sage" } } },
                  description: "Text 3",
                },
              },
            },
          },
          "/zinnia/alder.0/bramble": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Clover" } } } },
              parameters: [
                { in: "path", name: "groupId", required: true, schema: {} },
                {
                  in: "query",
                  name: "dune",
                  schema: {
                    description: "Text 2",
                    format: "uuid",
                    pattern: "^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12})$",
                    type: "string",
                    maxLength: 29,
                  },
                },
              ],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Clover" } } },
                  description: "Text 3",
                },
              },
            },
          },
          "/fern/grove.0/heath": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Islet" } } } },
              parameters: [
                { in: "path", name: "groupId", required: true, schema: {} },
                { in: "query", name: "jade", schema: { type: "string" } },
              ],
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Islet" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Delta: { properties: { garnet: { properties: { id: { readOnly: true } } } } },
            Kestrel: { properties: { lagoon: { properties: { id: { readOnly: true } } } } },
            Pepper: { properties: { quartz: { properties: { id: { readOnly: true } } } } },
            Umber: { properties: { velvet: { properties: { id: { readOnly: true } } } } },
            Acorn: { properties: { cobalt: { properties: { id: { readOnly: true } } } } },
            Ginger: { properties: { iris: { properties: { id: { readOnly: true } } } } },
            Mango: { properties: { olive: { properties: { id: { readOnly: true } } } } },
            Sage: { properties: { yucca: { properties: { id: { readOnly: true } } } } },
            Clover: { properties: { elm: { properties: { id: { readOnly: true } } } } },
            Islet: { properties: { knoll: { properties: { id: { readOnly: true } } } } },
          },
        },
      },
      {
        components: {
          schemas: {
            Delta: { properties: { garnet: { properties: { id: { readOnly: true } } } } },
            Kestrel: { properties: { lagoon: { properties: { id: { readOnly: true } } } } },
            Pepper: { properties: { quartz: { properties: { id: { readOnly: true } } } } },
            Umber: { properties: { velvet: { properties: { id: { readOnly: true } } } } },
            Acorn: { properties: { cobalt: { properties: { id: { readOnly: true } } } } },
            Ginger: { properties: { iris: { properties: { id: { readOnly: true } } } } },
            Mango: { properties: { olive: { properties: { id: { readOnly: true } } } } },
            Sage: { properties: { yucca: { properties: { id: { readOnly: true } } } } },
            Clover: { properties: { elm: { properties: { id: { readOnly: true } } } } },
            Islet: { properties: { knoll: { properties: { id: { readOnly: true } } } } },
          },
        },
        info: { title: "Text 1", version: "2.0" },
        openapi: "3.0.1",
        paths: {
          "/amber/birch.0/cedar": {
            post: {
              parameters: [
                { in: "path", name: "groupId", required: true, schema: {} },
                { in: "query", name: "ember", schema: {} },
              ],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/harbor/indigo.0/jasper": {
            post: {
              parameters: [{ in: "path", name: "groupId", required: true, schema: { format: "uuid" } }],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Kestrel" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/maple/nectar.0/onyx": {
            post: {
              parameters: [
                { in: "path", name: "groupId", required: true, schema: { items: { type: "string" }, type: "array" } },
              ],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Pepper" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Pepper" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/raven/saffron.0/timber": {
            post: {
              parameters: [{ in: "path", name: "groupId", required: true, schema: { type: "integer" } }],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Umber" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Umber" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/willow/yarrow.0/zephyr": {
            post: {
              parameters: [
                { in: "path", name: "groupId", required: true, schema: {} },
                { in: "query", name: "basil", schema: {} },
                { in: "header", name: "X-Request-ID", schema: { format: "uri" } },
              ],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Acorn" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Acorn" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/dahlia/egret.0/fennel": {
            post: {
              parameters: [
                { in: "path", name: "groupId", required: true, schema: {} },
                { in: "query", name: "hazel", schema: {} },
                { in: "header", name: "X-Request-ID", schema: { type: "integer" } },
              ],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Ginger" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Ginger" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/juniper/kelp.0/lilac": {
            post: {
              parameters: [
                { in: "path", name: "groupId", required: true, schema: {} },
                { in: "query", name: "nutmeg", schema: { format: "uri" } },
              ],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Mango" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Mango" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/peach/quince.0/radish": {
            post: {
              parameters: [
                { in: "path", name: "groupId", required: true, schema: {} },
                {
                  in: "query",
                  name: "tulip",
                  schema: {
                    items: {
                      description: "Text 2",
                      example: "26734565-vanilla-449a-walnut-0beaaf04b0e8",
                      format: "uuid",
                      maxLength: 29,
                      pattern: "^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12})$",
                      type: "string",
                    },
                    type: "array",
                  },
                },
              ],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Sage" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Sage" } } },
                  description: "Text 3",
                },
              },
            },
          },
          "/zinnia/alder.0/bramble": {
            post: {
              parameters: [
                { in: "path", name: "groupId", required: true, schema: {} },
                {
                  in: "query",
                  name: "dune",
                  schema: {
                    description: "Text 2",
                    maxLength: 29,
                    oneOf: [{ type: "string" }, { type: "integer" }],
                    pattern: "^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12})$",
                  },
                },
              ],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Clover" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Clover" } } },
                  description: "Text 3",
                },
              },
            },
          },
          "/fern/grove.0/heath": {
            post: {
              parameters: [
                { in: "path", name: "groupId", required: true, schema: {} },
                { in: "query", name: "jade", schema: { type: "integer" } },
              ],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Islet" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Islet" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch.0~1cedar/post/parameters/1/schema/default", "remove", "R", 1],
      ["paths/~1harbor~1indigo.0~1jasper/post/parameters/0/schema/format", "add", "B", 1],
      ["paths/~1maple~1nectar.0~1onyx/post/parameters/0/schema/type", "replace", "B", 1],
      ["paths/~1maple~1nectar.0~1onyx/post/parameters/0/schema/items", "add", "N", 1],
      ["paths/~1raven~1saffron.0~1timber/post/parameters/0/schema/type", "replace", "B", 1],
      ["paths/~1willow~1yarrow.0~1zephyr/post/parameters/2/schema/format", "replace", "B", 1],
      ["paths/~1dahlia~1egret.0~1fennel/post/parameters/2/schema/type", "replace", "B", 1],
      ["paths/~1juniper~1kelp.0~1lilac/post/parameters/1/schema/format", "replace", "B", 1],
      ["paths/~1peach~1quince.0~1radish/post/parameters/1/schema/description", "remove", "A", 1],
      ["paths/~1peach~1quince.0~1radish/post/parameters/1/schema/example", "remove", "A", 1],
      ["paths/~1peach~1quince.0~1radish/post/parameters/1/schema/format", "remove", "N", 1],
      ["paths/~1peach~1quince.0~1radish/post/parameters/1/schema/pattern", "remove", "N", 1],
      ["paths/~1peach~1quince.0~1radish/post/parameters/1/schema/maxLength", "remove", "N", 1],
      ["paths/~1peach~1quince.0~1radish/post/parameters/1/schema/type", "replace", "N", 1],
      ["paths/~1peach~1quince.0~1radish/post/parameters/1/schema/items", "add", "N", 1],
      ["paths/~1zinnia~1alder.0~1bramble/post/parameters/1/schema/oneOf/0/format", "remove", "N", 1],
      ["paths/~1zinnia~1alder.0~1bramble/post/parameters/1/schema/oneOf/1", "add", "N", 1],
      ["paths/~1fern~1grove.0~1heath/post/parameters/1/schema/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-056",
    title: "schema with an equivalent schema (the same values are valid) in query parameter `birch` (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::enum/request-parameter-property-enum-value-added-open-union",
      "cmx:oasdiff:data/cases::enum/request-parameter-property-enum-value-removed-open-union",
      "oasdiff:request-parameter-property-enum-value-added",
      "oasdiff:request-parameter-property-enum-value-removed",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/amber": {
            get: {
              parameters: [
                {
                  name: "birch",
                  in: "query",
                  schema: { anyOf: [{ type: "string", enum: ["cedar", "delta"] }, { type: "string" }] },
                },
              ],
              responses: {},
            },
          },
          "/fable": {
            get: {
              parameters: [
                {
                  name: "garnet",
                  in: "query",
                  schema: { anyOf: [{ type: "string", enum: ["harbor", "indigo", "jasper"] }, { type: "string" }] },
                },
              ],
              responses: {},
            },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1" },
        paths: {
          "/amber": {
            get: {
              parameters: [
                {
                  name: "birch",
                  in: "query",
                  schema: { anyOf: [{ type: "string", enum: ["cedar", "delta", "ember"] }, { type: "string" }] },
                },
              ],
              responses: {},
            },
          },
          "/fable": {
            get: {
              parameters: [
                {
                  name: "garnet",
                  in: "query",
                  schema: { anyOf: [{ type: "string", enum: ["harbor", "indigo"] }, { type: "string" }] },
                },
              ],
              responses: {},
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/parameters/0/schema", "replace", "A", 1],
      ["paths/~1fable/get/parameters/0/schema", "replace", "A", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-057",
    title: "name of header parameter from `x-trace` to `X-Trace` (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::headers/header-case-operation-overrides-path-header",
      "cmx:oasdiff:internal/changelog_test.go::Test_ChecksIgnoreFlattenParams#changelog:override-base.yaml->override-revision.yaml --flatten-params",
      "oasdiff:request-parameter-became-required",
    ],
    notes: ["RC-harness-cli-options"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "amber" },
        paths: {
          "/birch": {
            parameters: [{ in: "header", name: "X-Trace", required: true, schema: { type: "string" } }],
            get: { parameters: [{ in: "header", name: "x-trace", schema: { type: "string" } }], responses: {} },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "amber" },
        paths: {
          "/birch": {
            parameters: [{ in: "header", name: "X-Trace", required: true, schema: { type: "string" } }],
            get: { responses: {} },
          },
        },
      },
    ],
    expect: [
      ["paths/~1birch/get/parameters/0/name", "replace", "A", 1],
      ["paths/~1birch/get/parameters/0/required", "add", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-058",
    title: "document metadata (info.title) from `Text 1` to `Text 2` (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::min-length/request-parameter-min-length-decreased",
      "oasdiff:request-parameter-min-length-decreased",
    ],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": { post: { parameters: [{ in: "query", name: "name", schema: { minLength: 5 } }], responses: {} } },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 2", version: "1.0.0" },
        paths: {
          "/amber": { post: { parameters: [{ in: "query", name: "name", schema: { minLength: 3 } }], responses: {} } },
        },
      },
    ],
    expect: [
      ["info/title", "replace", "A", 1],
      ["paths/~1amber/post/parameters/0/schema/minLength", "replace", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-059",
    title: "document metadata (info.title) from `Text 1` to `Text 2` (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::min-length/request-parameter-min-length-increased",
      "oasdiff:request-parameter-min-length-increased",
    ],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": { post: { parameters: [{ in: "query", name: "name", schema: { minLength: 3 } }], responses: {} } },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 2", version: "1.0.0" },
        paths: {
          "/amber": { post: { parameters: [{ in: "query", name: "name", schema: { minLength: 5 } }], responses: {} } },
        },
      },
    ],
    expect: [
      ["info/title", "replace", "A", 1],
      ["paths/~1amber/post/parameters/0/schema/minLength", "replace", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-060",
    title: "query parameter `id` (+1 more)",
    covers: ["cmx:oasdiff:data/cases::parameters/deleted-parameter", "oasdiff:request-parameter-removed"],
    notes: ["RC-conv-request-param-removed-breaking"],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { parameters: [{ $ref: "#/components/parameters/id" }], responses: {} } } },
        components: {
          parameters: {
            id: { name: "id", in: "query", required: true, schema: { type: "string" }, description: "Text 2" },
          },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { responses: {} } } },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get/parameters/0", "remove", "B", 1],
      ["components/parameters/id", "remove", "U", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-061",
    title: "header parameter `amber-birch`",
    covers: [
      "cmx:oasdiff:data/cases::parameters/optional-header-parameter-added",
      "oasdiff:new-optional-request-parameter",
    ],
    docs: [
      {
        components: { schemas: { "amber-birch": {} } },
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/cedar/{delta}/{ember}/fable-garnet": {
            get: {
              parameters: [
                { in: "header", name: "X-Harbor-Name", schema: {} },
                { in: "path", name: "delta", required: true, schema: { enum: ["indigo-jasper"] } },
                { in: "path", name: "ember", required: true, schema: {} },
              ],
            },
          },
        },
      },
      {
        components: { schemas: { "amber-birch": {} } },
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/cedar/{delta}/{ember}/fable-garnet": {
            get: {
              parameters: [
                { in: "header", name: "X-Harbor-Name", schema: {} },
                { in: "path", name: "delta", required: true, schema: { enum: ["indigo-jasper"] } },
                { in: "path", name: "ember", required: true, schema: {} },
                { in: "header", name: "amber-birch", schema: { $ref: "#/components/schemas/amber-birch" } },
              ],
            },
          },
        },
      },
    ],
    expect: [["paths/~1cedar~1{delta}~1{ember}~1fable-garnet/get/parameters/3", "add", "N", 1]],
  },
  {
    id: "AD-PARAMETERS-062",
    title: "query parameter `id` (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::parameters/parameter-deprecation-future",
      "oasdiff:request-parameter-removed-before-sunset",
    ],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { parameters: [{ $ref: "#/components/parameters/id" }], responses: {} } } },
        components: {
          parameters: {
            id: {
              name: "id",
              in: "query",
              required: true,
              schema: { type: "string" },
              description: "Text 2",
              deprecated: true,
              "x-cedar": "9999-08-10",
            },
          },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { responses: {} } } },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get/parameters/0", "remove", "B", 1],
      ["components/parameters/id", "remove", "U", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-063",
    title: "query parameter `id` (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::parameters/parameter-deprecation-no-sunset",
      "oasdiff:request-parameter-removed-with-deprecation",
    ],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { parameters: [{ $ref: "#/components/parameters/id" }], responses: {} } } },
        components: {
          parameters: {
            id: {
              name: "id",
              in: "query",
              required: true,
              schema: { type: "string" },
              description: "Text 2",
              deprecated: true,
            },
          },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { responses: {} } } },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get/parameters/0", "remove", "B", 1],
      ["components/parameters/id", "remove", "U", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-064",
    title: "query parameter `id` (+1 more)",
    covers: ["cmx:oasdiff:data/cases::parameters/parameter-deprecation-past"],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { parameters: [{ $ref: "#/components/parameters/id" }], responses: {} } } },
        components: {
          parameters: {
            id: {
              name: "id",
              in: "query",
              required: true,
              schema: { type: "string" },
              description: "Text 2",
              deprecated: true,
              "x-cedar": "2022-08-10",
            },
          },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { responses: {} } } },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get/parameters/0", "remove", "B", 1],
      ["components/parameters/id", "remove", "U", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-065",
    title: "`/amber/{birch}` to `/amber/{id}` of paths (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::parameters/path-param-rename",
      "cmx:oasdiff:diff/diff_test.go::TestDiff_PathParamInMethodRenamed",
    ],
    notes: ["RC-conv-path-param-rename"],
    docs: [
      {
        info: { title: "Text 1", version: "0.1" },
        openapi: "3.0.0",
        paths: {
          "/amber/{birch}": {
            get: {
              description: "Text 2",
              responses: {
                "200": {
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          cedar: { title: "Text 3", type: "string" },
                          title: { title: "Text 4", type: "string" },
                        },
                        required: ["cedar", "title"],
                        title: "Text 5",
                        type: "object",
                      },
                    },
                  },
                  description: "Text 6",
                },
              },
              summary: "Text 7",
            },
            parameters: [
              {
                description: "Text 8",
                in: "path",
                name: "birch",
                required: true,
                schema: { title: "Text 9", type: "string" },
              },
            ],
          },
        },
      },
      {
        info: { title: "Text 1", version: "0.1" },
        openapi: "3.0.0",
        paths: {
          "/amber/{id}": {
            get: {
              description: "Text 2",
              responses: {
                "200": {
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          cedar: { title: "Text 3", type: "string" },
                          title: { title: "Text 4", type: "string" },
                        },
                        required: ["cedar", "title"],
                        title: "Text 5",
                        type: "object",
                      },
                    },
                  },
                  description: "Text 6",
                },
              },
              summary: "Text 7",
            },
            parameters: [
              {
                description: "Text 8",
                in: "path",
                name: "id",
                required: true,
                schema: { title: "Text 9", type: "string" },
              },
            ],
          },
        },
      },
    ],
    expect: [
      ["paths", "rename", "N", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["paths/~1amber~1{id}/get/parameters/0/name", "replace", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-066",
    title: "query parameter `id` (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::parameters/remove-parameter-with-invalid-sunset",
      "oasdiff:request-parameter-sunset-parse",
    ],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { parameters: [{ $ref: "#/components/parameters/id" }], responses: {} } } },
        components: {
          parameters: {
            id: {
              name: "id",
              in: "query",
              required: true,
              schema: { type: "string" },
              description: "Text 2",
              deprecated: true,
              "x-cedar": "delta-date",
            },
          },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { responses: {} } } },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get/parameters/0", "remove", "B", 1],
      ["components/parameters/id", "remove", "U", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-067",
    title: "query parameter `id` (+1 more)",
    covers: ["cmx:oasdiff:data/cases::parameters/removed-parameter-for-alpha"],
    notes: ["RC-conv-lifecycle-annotation"],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/birch": {
            get: { "x-cedar-delta": "ember", parameters: [{ $ref: "#/components/parameters/id" }], responses: {} },
          },
        },
        components: {
          parameters: {
            id: { name: "id", in: "query", required: true, schema: { type: "string" }, description: "Text 2" },
          },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: { "/amber/birch": { get: { "x-cedar-delta": "ember", responses: {} } } },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get/parameters/0", "remove", "B", 1],
      ["components/parameters/id", "remove", "U", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-068",
    title: "header parameter `X-Jasper` (+11 more)",
    covers: [
      "cmx:oasdiff:data/cases::parameters/required-request-parameters-added",
      "oasdiff:new-optional-request-default-parameter-to-existing-path",
      "oasdiff:new-optional-request-parameter",
      "oasdiff:new-required-request-default-parameter-to-existing-path",
    ],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/birch": {
            parameters: [{ in: "query", name: "cedar", schema: {} }],
            get: { responses: {} },
            post: { responses: {} },
          },
          "/amber/delta": { parameters: [{ in: "query", name: "ember", schema: {} }], get: { responses: {} } },
          "/amber/fable": { get: { responses: {} } },
          "/amber/garnet": {
            parameters: [{ in: "query", name: "harbor", required: false, schema: { type: "string" } }],
          },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/birch": {
            parameters: [
              { in: "query", name: "cedar", schema: {} },
              { in: "query", name: "version", required: true, schema: { type: "string" } },
              { in: "query", name: "indigo", required: false, schema: { type: "string" } },
            ],
            get: {
              parameters: [{ in: "header", name: "X-Jasper", required: false, schema: { type: "string" } }],
              responses: {},
            },
            post: { responses: {} },
          },
          "/amber/delta": {
            parameters: [
              { in: "query", name: "ember", schema: {} },
              { in: "query", name: "id", required: true, schema: { type: "string" } },
              { in: "header", name: "kestrel", required: false, schema: { type: "string" } },
            ],
            get: {
              parameters: [{ in: "query", name: "lagoon", required: false, schema: { type: "string" } }],
              responses: {},
            },
          },
          "/amber/fable": {
            parameters: [{ in: "header", name: "If-Maple-Nectar", required: true }],
            get: {
              parameters: [{ in: "cookie", name: "onyx-pepper", required: false, schema: { type: "string" } }],
              responses: {},
            },
          },
          "/amber/garnet": {
            parameters: [{ in: "query", name: "quartz", required: true, schema: { type: "string" } }],
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get/parameters/0", "add", "N", 1],
      ["paths/~1amber~1birch/get/parameters/2", "add", "B", 1],
      ["paths/~1amber~1birch/get/parameters/3", "add", "N", 1],
      ["paths/~1amber~1birch/post/parameters/1", "add", "B", 1],
      ["paths/~1amber~1birch/post/parameters/2", "add", "N", 1],
      ["paths/~1amber~1delta/get/parameters/0", "add", "N", 1],
      ["paths/~1amber~1delta/get/parameters/2", "add", "B", 1],
      ["paths/~1amber~1delta/get/parameters/3", "add", "N", 1],
      ["paths/~1amber~1fable/get/parameters/0", "add", "N", 1],
      ["paths/~1amber~1fable/get/parameters/1", "add", "B", 1],
      ["paths/~1amber~1garnet/parameters/0", "remove", "B", 1],
      ["paths/~1amber~1garnet/parameters/0", "add", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-069",
    title: "pattern validator from `[0-9a-f]+` to `[0-9]+` in path parameter `groupId` (+1 more)",
    covers: ["cmx:oasdiff:data/cases::pattern/parameter-pattern-modified", "oasdiff:request-parameter-pattern-changed"],
    notes: ["RC-conv-pattern-change-breaking"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/birch.0/cedar/{groupId}": {
            get: {
              parameters: [{ $ref: "#/components/parameters/groupId" }],
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
        components: {
          parameters: { groupId: { in: "path", name: "groupId", required: true, schema: { pattern: "[0-9a-f]+" } } },
          schemas: { Delta: { properties: { id: { readOnly: true } } } },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/birch.0/cedar/{groupId}": {
            get: {
              parameters: [{ $ref: "#/components/parameters/groupId" }],
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
        components: {
          parameters: { groupId: { in: "path", name: "groupId", required: true, schema: { pattern: "[0-9]+" } } },
          schemas: { Delta: { properties: { id: { readOnly: true } } } },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch.0~1cedar~1{groupId}/get/parameters/0/schema/pattern", "replace", "B", 1],
      ["components/parameters/groupId/schema/pattern", "replace", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-070",
    title: "pattern validator with value `^\\w+$` in query parameter `birch` (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::pattern/request-parameter-pattern-added",
      "cmx:oasdiff:data/cases::pattern/request-parameter-pattern-removed",
      "oasdiff:request-parameter-pattern-added",
      "oasdiff:request-parameter-pattern-removed",
    ],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber": { post: { parameters: [{ in: "query", name: "birch", schema: {} }], responses: {} } },
          "/cedar": {
            post: { parameters: [{ in: "query", name: "delta", schema: { pattern: "^\\w+$" } }], responses: {} },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber": {
            post: { parameters: [{ in: "query", name: "birch", schema: { pattern: "^\\w+$" } }], responses: {} },
          },
          "/cedar": { post: { parameters: [{ in: "query", name: "delta", schema: {} }], responses: {} } },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/parameters/0/schema/pattern", "add", "B", 1],
      ["paths/~1cedar/post/parameters/0/schema/pattern", "remove", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-071",
    title: "pattern validator from `^\\w+$` to `^[\\w\\s]+$` in query parameter `birch` (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::pattern/request-parameter-pattern-changed",
      "cmx:oasdiff:data/cases::pattern/request-parameter-pattern-generalized",
      "oasdiff:request-parameter-pattern-changed",
      "oasdiff:request-parameter-pattern-generalized",
    ],
    notes: ["RC-conv-pattern-change-breaking"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber": {
            post: { parameters: [{ in: "query", name: "birch", schema: { pattern: "^\\w+$" } }], responses: {} },
          },
          "/cedar": {
            post: { parameters: [{ in: "query", name: "delta", schema: { pattern: "^\\w+$" } }], responses: {} },
          },
        },
      },
      {
        info: { title: "Text 1", version: "1.0" },
        openapi: "3.0.1",
        paths: {
          "/amber": {
            post: { parameters: [{ in: "query", name: "birch", schema: { pattern: "^[\\w\\s]+$" } }], responses: {} },
          },
          "/cedar": {
            post: { parameters: [{ in: "query", name: "delta", schema: { pattern: ".*" } }], responses: {} },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/parameters/0/schema/pattern", "replace", "B", 1],
      ["paths/~1cedar/post/parameters/0/schema/pattern", "replace", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-072",
    title: "possible values `CEDAR`, `DELTA`, `EMBER` in path parameter `birch`",
    covers: ["cmx:oasdiff:data/cases::properties/req-parameter-became-enum", "oasdiff:request-parameter-became-enum"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1" },
        paths: {
          "/amber/{birch}": { get: { parameters: [{ in: "path", name: "birch", schema: {} }], responses: {} } },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1" },
        paths: {
          "/amber/{birch}": {
            get: {
              parameters: [{ in: "path", name: "birch", schema: { enum: ["CEDAR", "DELTA", "EMBER"] } }],
              responses: {},
            },
          },
        },
      },
    ],
    expect: [["paths/~1amber~1{birch}/get/parameters/0/schema/enum", "add", "B", 1]],
  },
  {
    id: "AD-PARAMETERS-073",
    title: "required status from header parameter `amber-birch`",
    covers: [
      "cmx:oasdiff:data/cases::required/header-param-became-optional",
      "oasdiff:request-parameter-became-optional",
    ],
    docs: [
      {
        components: { schemas: { "amber-birch": { additionalProperties: true } } },
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/cedar/{delta}/{ember}/fable-garnet": {
            get: {
              parameters: [
                { in: "header", name: "X-Harbor-Name", schema: {} },
                { in: "path", name: "delta", required: true, schema: { enum: ["indigo-jasper"] } },
                { in: "path", name: "ember", required: true, schema: {} },
                {
                  in: "header",
                  name: "amber-birch",
                  required: true,
                  schema: { $ref: "#/components/schemas/amber-birch" },
                },
              ],
              responses: {},
            },
          },
          "/kestrel": { post: { responses: {}, security: [{ lagoon: [] }] } },
          "/subscribe": {
            post: {
              callbacks: {
                maple: { nectar: { post: { responses: { "200": { description: "Text 2", links: {} } } } } },
              },
              responses: { default: { description: "Text 1" } },
            },
          },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/cedar/{delta}/{ember}/fable-garnet": {
            get: {
              parameters: [
                { in: "header", name: "X-Harbor-Name", schema: {} },
                { in: "path", name: "delta", required: true, schema: { enum: ["indigo-jasper"] } },
                { in: "path", name: "ember", required: true, schema: {} },
                { in: "header", name: "amber-birch", schema: { $ref: "#/components/schemas/amber-birch" } },
              ],
              responses: {},
            },
          },
          "/subscribe": {
            post: {
              callbacks: {
                maple: { nectar: { post: { responses: { "200": { description: "Text 2", links: {} } } } } },
              },
              responses: { default: { description: "Text 1" } },
            },
          },
          "/kestrel": { post: { security: [{ lagoon: [] }], responses: {} } },
        },
        components: { schemas: { "amber-birch": { additionalProperties: true } } },
      },
    ],
    expect: [["paths/~1cedar~1{delta}~1{ember}~1fable-garnet/get/parameters/3/required", "remove", "N", 1]],
  },
  {
    id: "AD-PARAMETERS-074",
    title: "required status to header parameter `indigo-jasper`",
    covers: [
      "cmx:oasdiff:data/cases::required/header-param-became-required",
      "oasdiff:request-parameter-became-required",
    ],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/{birch}/{cedar}/delta-ember": {
            get: {
              parameters: [
                { in: "header", name: "X-Fable-Name", schema: {} },
                { in: "path", name: "birch", required: true, schema: { enum: ["garnet-harbor"] } },
                { in: "path", name: "cedar", required: true, schema: {} },
                { in: "header", name: "indigo-jasper", schema: { $ref: "#/components/schemas/indigo-jasper" } },
              ],
              responses: {},
            },
          },
          "/subscribe": {
            post: {
              callbacks: {
                kestrel: { lagoon: { post: { responses: { "200": { description: "Text 2", links: {} } } } } },
              },
              responses: {},
            },
          },
          "/maple": { post: { security: [{ nectar: [] }], responses: { default: { description: "Text 1" } } } },
        },
        components: { schemas: { "indigo-jasper": { additionalProperties: true } } },
      },
      {
        components: { schemas: { "indigo-jasper": { additionalProperties: true } } },
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/{birch}/{cedar}/delta-ember": {
            get: {
              parameters: [
                { in: "header", name: "X-Fable-Name", schema: {} },
                { in: "path", name: "birch", required: true, schema: { enum: ["garnet-harbor"] } },
                { in: "path", name: "cedar", required: true, schema: {} },
                {
                  in: "header",
                  name: "indigo-jasper",
                  required: true,
                  schema: { $ref: "#/components/schemas/indigo-jasper" },
                },
              ],
              responses: {},
            },
          },
          "/maple": { post: { responses: { default: { description: "Text 1" } }, security: [{ nectar: [] }] } },
          "/subscribe": {
            post: {
              callbacks: {
                kestrel: { lagoon: { post: { responses: { "200": { description: "Text 2", links: {} } } } } },
              },
              responses: {},
            },
          },
        },
      },
    ],
    expect: [["paths/~1amber~1{birch}~1{cedar}~1delta-ember/get/parameters/3/required", "add", "B", 1]],
  },
  {
    id: "AD-PARAMETERS-075",
    title: "type definition of `groupId` from `integer` to `number` in query parameter `cedar` (+5 more)",
    covers: [
      "cmx:oasdiff:data/cases::type/req-query-param-type-integer-to-number",
      "cmx:oasdiff:data/cases::type/req-query-param-type-number-to-string",
      "cmx:oasdiff:data/cases::type/req-query-param-type-string-to-number",
      "oasdiff:request-parameter-property-type-generalized",
      "oasdiff:request-parameter-property-type-changed",
      "oasdiff:request-parameter-property-type-specialized",
    ],
    notes: ["RC-conv-serialized-type-strict"],
    docs: [
      {
        openapi: "3.0.1",
        paths: {
          "/amber": {
            get: {
              parameters: [
                { name: "skip", in: "query", schema: {} },
                { name: "birch", in: "query", schema: {} },
                { name: "cedar", in: "query", schema: { $ref: "#/components/schemas/Delta" } },
              ],
              responses: {},
            },
          },
          "/fable": {
            get: {
              parameters: [
                { name: "skip", in: "query", schema: {} },
                { name: "garnet", in: "query", schema: {} },
                { name: "harbor", in: "query", schema: { $ref: "#/components/schemas/Indigo" } },
              ],
              responses: {},
            },
          },
          "/jasper": {
            get: {
              parameters: [
                { name: "skip", in: "query", schema: {} },
                { name: "kestrel", in: "query", schema: {} },
                { name: "lagoon", in: "query", schema: { $ref: "#/components/schemas/Maple" } },
              ],
              responses: {},
            },
          },
        },
        info: { title: "Text 1", version: "ember" },
        components: {
          schemas: {
            Delta: { properties: { groupId: { type: "integer", nullable: true }, name: { items: {} } } },
            Indigo: { properties: { groupId: { type: "number", nullable: true }, name: { items: {} } } },
            Maple: { properties: { groupId: { type: "string", nullable: true }, name: { items: {} } } },
          },
        },
      },
      {
        openapi: "3.0.1",
        paths: {
          "/amber": {
            get: {
              parameters: [
                { name: "skip", in: "query", schema: {} },
                { name: "birch", in: "query", schema: {} },
                { name: "cedar", in: "query", schema: { $ref: "#/components/schemas/Delta" } },
              ],
              responses: {},
            },
          },
          "/fable": {
            get: {
              parameters: [
                { name: "skip", in: "query", schema: {} },
                { name: "garnet", in: "query", schema: {} },
                { name: "harbor", in: "query", schema: { $ref: "#/components/schemas/Indigo" } },
              ],
              responses: {},
            },
          },
          "/jasper": {
            get: {
              parameters: [
                { name: "skip", in: "query", schema: {} },
                { name: "kestrel", in: "query", schema: {} },
                { name: "lagoon", in: "query", schema: { $ref: "#/components/schemas/Maple" } },
              ],
              responses: {},
            },
          },
        },
        info: { title: "Text 1", version: "ember" },
        components: {
          schemas: {
            Delta: { properties: { groupId: { type: "number", nullable: true }, name: { items: {} } } },
            Indigo: { properties: { groupId: { type: "string", nullable: true }, name: { items: {} } } },
            Maple: { properties: { groupId: { type: "number", nullable: true }, name: { items: {} } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/parameters/2/schema/properties/groupId/type", "replace", "N", 1],
      ["paths/~1fable/get/parameters/2/schema/properties/groupId/type", "replace", "B", 1],
      ["paths/~1jasper/get/parameters/2/schema/properties/groupId/type", "replace", "B", 1],
      ["components/schemas/Delta/properties/groupId/type", "replace", "N", 1],
      ["components/schemas/Indigo/properties/groupId/type", "replace", "B", 1],
      ["components/schemas/Maple/properties/groupId/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-076",
    title: "`string` type in path parameter `groupId`",
    covers: [
      "cmx:oasdiff:data/cases::type/request-path-param-type-add-string",
      "oasdiff:request-parameter-type-generalized",
    ],
    docs: [
      {
        components: { schemas: { Amber: { properties: { birch: { properties: { id: { readOnly: true } } } } } } },
        info: { title: "Text 1", version: "2.0" },
        openapi: "3.0.1",
        paths: {
          "/cedar/delta.0/ember": {
            post: {
              parameters: [{ in: "path", name: "groupId", required: true, schema: { type: "integer" } }],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
      },
      {
        components: { schemas: { Amber: { properties: { birch: { properties: { id: { readOnly: true } } } } } } },
        info: { title: "Text 1", version: "2.0" },
        openapi: "3.0.1",
        paths: {
          "/cedar/delta.0/ember": {
            post: {
              parameters: [{ in: "path", name: "groupId", required: true, schema: { type: ["integer", "string"] } }],
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } } },
              responses: {
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1cedar~1delta.0~1ember/post/parameters/0/schema/type/1", "add", "N", 1]],
  },
  {
    id: "AD-PARAMETERS-077",
    title: "header parameter `fable-id` (+1 more)",
    covers: ["cmx:oasdiff:diff/diff_common_params_test.go::TestDiff_CommonParamsAdded"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber/birch/cedar/{id}": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/cedar" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: { cedar: { "x-delta": {} } },
          parameters: {
            ember: { schema: {}, in: "header", required: true, name: "fable-id" },
            id: { name: "id", in: "path", required: true, schema: {} },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber/birch/cedar/{id}": {
            parameters: [{ $ref: "#/components/parameters/ember" }, { $ref: "#/components/parameters/id" }],
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/cedar" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: { cedar: { "x-delta": {} } },
          parameters: {
            ember: { schema: {}, in: "header", required: true, name: "fable-id" },
            id: { name: "id", in: "path", required: true, schema: {} },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch~1cedar~1{id}/get/parameters/0", "add", "B", 1],
      ["paths/~1amber~1birch~1cedar~1{id}/get/parameters/1", "add", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-078",
    title: "item [0] `delta` from parameters in operation `GET /amber/birch/cedar/{id}` (+1 more)",
    covers: [
      "cmx:oasdiff:diff/diff_common_params_test.go::TestDiff_CommonParamsDeleted",
      "cmx:oasdiff:diff/parameters_context_test.go::TestParametersContext_Composed",
      "cmx:oasdiff:diff/parameters_context_test.go::TestParametersContext_Deleted",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber/birch/cedar/{id}": {
            parameters: [{ $ref: "#/components/parameters/delta" }, { $ref: "#/components/parameters/id" }],
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/cedar" } } },
                },
              },
            },
          },
        },
        components: { schemas: { cedar: { "x-ember": {} } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber/birch/cedar/{id}": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/cedar" } } },
                },
              },
            },
          },
        },
        components: { schemas: { cedar: { "x-ember": {} } } },
      },
    ],
    expect: [
      ["paths/~1amber~1birch~1cedar~1{id}/get/parameters/0", "remove", "B", 1],
      ["paths/~1amber~1birch~1cedar~1{id}/get/parameters/1", "remove", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-079",
    title: "no change",
    covers: [
      "cmx:oasdiff:diff/diff_common_params_test.go::TestDiff_CommonParamsMoved",
      "cmx:oasdiff:diff/parameters_context_test.go::TestParametersContext_Moved",
      "cmx:oasdiff:internal/breaking_changes_test.go::Test_BreakingChangesFlattenCommonParams#breaking:params_in_path.yaml->params_in_op.yaml --flatten-params --fail-on",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber/birch/cedar/{id}": {
            parameters: [{ $ref: "#/components/parameters/delta" }, { $ref: "#/components/parameters/id" }],
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/cedar" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: { cedar: { "x-ember": {} } },
          parameters: {
            delta: { schema: {}, in: "header", name: "fable-id" },
            id: { name: "id", in: "path", required: true, schema: {} },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber/birch/cedar/{id}": {
            get: {
              parameters: [{ $ref: "#/components/parameters/delta" }, { $ref: "#/components/parameters/id" }],
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/cedar" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: { cedar: { "x-ember": {} } },
          parameters: {
            delta: { schema: {}, in: "header", name: "fable-id" },
            id: { name: "id", in: "path", required: true, schema: {} },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-PARAMETERS-080",
    title: "document metadata (info.contact) (+50 more)",
    covers: [
      "cmx:oasdiff:diff/diff_test.go::TestDiff_AddedParam",
      "cmx:oasdiff:diff/diff_test.go::TestDiff_DeletedOperation",
      "cmx:oasdiff:diff/diff_test.go::TestDiff_ModifiedParam",
      "cmx:oasdiff:diff/diff_test.go::TestSchemaDiff_ContentDiff",
    ],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.1", contact: { email: "amber@birch.cedar" } },
        openapi: "3.0.3",
        paths: {
          "/delta/{ember}/{fable}/garnet/security-harbor": {
            get: {
              parameters: [
                {
                  in: "query",
                  name: "indigo",
                  content: { "application/json": { schema: { properties: { jasper: { type: "number" } } } } },
                },
                { in: "query", name: "kestrel", schema: { description: "Text 2" } },
                {
                  in: "query",
                  name: "lagoon",
                  schema: {
                    anyOf: [
                      {
                        description: "Text 3",
                        example: "26734565-maple-449a-nectar-0beaaf04b0e8",
                        format: "uuid",
                        pattern: "^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12})$",
                        type: "string",
                      },
                      {
                        description: "Text 4",
                        example: "26734565-maple-449a-nectar-0beaaf04b0e8",
                        format: "uuid",
                        pattern: "^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12})$",
                        type: "string",
                      },
                    ],
                  },
                },
                {
                  in: "path",
                  name: "ember",
                  required: true,
                  schema: {
                    description: "Text 5",
                    example: "100",
                    format: "Text 6",
                    pattern: "^(?:\\d+)$",
                    type: "integer",
                    minimum: 7,
                  },
                },
                { in: "path", name: "fable", required: true, schema: {} },
              ],
              responses: { default: { description: "Text 1" } },
            },
            post: { responses: { default: { description: "Text 1" } }, servers: [] },
          },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        "x-onyx-pepper": null,
        "x-onyx-quartz": "raven",
        externalDocs: { url: "https://birch.cedar" },
        tags: [
          { name: "security", description: "Text 7", "x-onyx-pepper": null },
          { name: "saffron", description: "Timber" },
        ],
        servers: [{ url: "birch.cedar", "x-onyx-pepper": null }],
        security: [{ umber: [] }],
        paths: {
          "/delta/{ember}/{fable}/garnet/security-harbor": {
            "x-onyx-pepper": null,
            parameters: [{ in: "path", name: "ember", required: true, schema: {} }],
            get: {
              operationId: "Velvet",
              "x-onyx-pepper": null,
              "x-willow": true,
              tags: ["security"],
              parameters: [
                {
                  in: "query",
                  name: "indigo",
                  "x-onyx-pepper": null,
                  content: {
                    "application/json": {
                      "x-onyx-pepper": null,
                      schema: { properties: { jasper: { type: "string" } } },
                    },
                  },
                },
                {
                  in: "header",
                  name: "user",
                  content: {
                    "application/json": { schema: { type: "object", properties: { name: { type: "string" } } } },
                  },
                },
                { in: "cookie", name: "Text 24", content: { "application/json": { schema: { type: "object" } } } },
                {
                  in: "query",
                  name: "kestrel",
                  examples: { "0": { value: "saffron" } },
                  schema: { "x-onyx-pepper": null, description: "Text 8" },
                },
                {
                  in: "query",
                  name: "lagoon",
                  schema: {
                    description: "Text 3",
                    example: "26734565-maple-449a-nectar-0beaaf04b0e8",
                    format: "uuid",
                    pattern: "^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12})$",
                    type: "string",
                    maxLength: 29,
                  },
                },
                {
                  in: "header",
                  name: "X-Yarrow-Name",
                  required: true,
                  schema: { description: "Text 9", format: "Text 9", pattern: "^(?:)$", type: "string" },
                },
                {
                  in: "path",
                  name: "ember",
                  required: true,
                  schema: {
                    description: "Text 10",
                    example: "zephyr-acorn",
                    format: "Text 11",
                    pattern: "^(?:([a-z]+-)*([a-z]+)?)$",
                    type: "string",
                  },
                },
                { in: "path", name: "fable", required: true, schema: {} },
              ],
              responses: {
                "200": { description: "Text 12" },
                "201": { description: "Text 13", content: { "application/xml": { schema: { type: "string" } } } },
                "400": { description: "Text 14", content: { "application/json": { schema: { type: "string" } } } },
              },
            },
          },
          "/delta/{ember}/{fable}/basil-cobalt": {
            get: {
              parameters: [
                {
                  in: "header",
                  name: "X-Yarrow-Name",
                  required: true,
                  schema: {
                    description: "Text 15",
                    example: "Dahlia",
                    format: "Text 15",
                    pattern: "^(?:.*)$",
                    type: "string",
                  },
                },
                {
                  in: "path",
                  name: "ember",
                  required: true,
                  schema: { enum: ["zephyr-acorn", "birch"], type: "string" },
                },
                {
                  in: "path",
                  name: "fable",
                  required: true,
                  schema: { enum: ["egret", "fennel-fable", "Text 24", "ginger"], type: "string" },
                },
                { in: "header", name: "hazel-iris", schema: { $ref: "#/components/schemas/hazel-iris" } },
              ],
              responses: {
                default: {
                  description: "Text 16",
                  headers: { "X-Juniper-Kelp": { schema: { type: "integer" }, description: "Text 17" } },
                },
              },
              servers: [],
            },
          },
          "/subscribe": {
            post: {
              summary: "Text 18",
              callbacks: {
                lilac: {
                  mango: {
                    post: {
                      requestBody: {
                        required: true,
                        content: {
                          "application/json": {
                            schema: {
                              type: "object",
                              properties: { message: { type: "number", example: "Text 19" } },
                              required: ["message"],
                            },
                            encoding: {
                              nutmeg: { contentType: "Text 20", style: "spaceDelimited" },
                              olive: {
                                contentType: "Text 21",
                                headers: { i: { schema: { type: "integer" }, description: "integer" } },
                              },
                            },
                          },
                        },
                      },
                      responses: {
                        "200": {
                          description: "Text 23",
                          links: {
                            "Text 24": { operationId: "saffron", description: "Text 24" },
                            peach: { operationId: "saffron", description: "Text 24" },
                            quartz: { operationId: "Velvet" },
                          },
                        },
                      },
                    },
                  },
                  quince: {
                    post: {
                      requestBody: { required: true, content: { "application/json": { schema: { type: "object" } } } },
                      responses: { "200": { description: "Text 23" } },
                    },
                  },
                },
              },
              responses: { default: { description: "Text 1" } },
            },
          },
          "/radish": {
            post: {
              security: [{ umber: [] }, { Sage: [] }],
              summary: "Text 18",
              responses: { default: { description: "Text 1" } },
            },
          },
        },
        components: {
          schemas: {
            "hazel-iris": { additionalProperties: true, properties: { tulip: { type: "string" } }, type: "object" },
            vanilla: { properties: { tulip: { type: "string" } }, type: "object" },
          },
          parameters: {
            "hazel-iris": { name: "hazel-iris", in: "header", schema: { $ref: "#/components/schemas/hazel-iris" } },
          },
          headers: {
            "Text 24": { schema: { $ref: "#/components/schemas/hazel-iris" } },
            walnut: { schema: { $ref: "#/components/schemas/hazel-iris" } },
            yucca: { content: { "application/json": { schema: { type: "object" } } } },
          },
          requestBodies: {
            saffron: {
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    discriminator: { propertyName: "zinnia" },
                    properties: {
                      zinnia: { type: "string" },
                      alder: { type: "string" },
                      bramble: { type: "number" },
                      time: { type: "integer" },
                      clover: { type: "object" },
                    },
                  },
                },
              },
            },
          },
          securitySchemes: {
            umber: { type: "http", scheme: "bearer", bearerFormat: "DUNE" },
            Elm: { type: "http", scheme: "bearer" },
            Sage: {
              "x-onyx-pepper": null,
              type: "oauth2",
              flows: {
                authorizationCode: {
                  authorizationUrl: "https://birch.fern/yarrow",
                  tokenUrl: "https://birch.fern/lagoon",
                  scopes: { grove: "Text 25", heath: "Text 26" },
                },
              },
            },
          },
          responses: { "Text 12": { description: "Text 27" } },
        },
      },
    ],
    expect: [
      ["info/contact", "remove", "A", 1],
      ["info/version", "replace", "A", 1],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/post", "remove", "B", 1],
      [
        "paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/parameters/0/content/application~1json/schema/properties/jasper/type",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/parameters/0/content/application~1json/x-onyx-pepper",
        "add",
        "A",
        1,
      ],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/parameters/0/x-onyx-pepper", "add", "A", 1],
      [
        "paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/parameters/1/schema/description",
        "replace",
        "A",
        1,
      ],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/parameters/1/schema/x-onyx-pepper", "add", "A", 1],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/parameters/1/examples", "add", "A", 1],
      [
        "paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/parameters/2/schema/anyOf/0/example",
        "remove",
        "A",
        1,
      ],
      [
        "paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/parameters/2/schema/anyOf/0/maxLength",
        "add",
        "B",
        1,
      ],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/parameters/2/schema/anyOf/1", "remove", "B", 1],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/parameters/2/schema/example", "add", "A", 1],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/parameters/3/schema/minimum", "remove", "N", 1],
      [
        "paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/parameters/3/schema/description",
        "replace",
        "A",
        1,
      ],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/parameters/3/schema/example", "replace", "A", 1],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/parameters/3/schema/format", "replace", "B", 1],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/parameters/3/schema/pattern", "replace", "B", 1],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/parameters/3/schema/type", "replace", "B", 1],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/parameters/1", "add", "N", 1],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/parameters/2", "add", "N", 1],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/parameters/5", "add", "B", 1],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/responses/default", "remove", "N", 1],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/responses/200", "add", "N", 1],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/responses/201", "add", "N", 1],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/responses/400", "add", "N", 1],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/tags/0", "add", "A", 1],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/operationId", "add", "A", 1],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/x-onyx-pepper", "add", "A", 1],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/get/x-willow", "add", "A", 1],
      ["paths/~1delta~1{ember}~1{fable}~1garnet~1security-harbor/x-onyx-pepper", "add", "A", 1],
      ["paths/~1delta~1{ember}~1{fable}~1basil-cobalt/get", "add", "N", 1],
      ["paths/~1subscribe/post", "add", "N", 1],
      ["paths/~1radish/post", "add", "N", 1],
      ["components/schemas/hazel-iris", "add", "N", 1],
      ["components/schemas/vanilla", "add", "U", 1],
      ["components/parameters/hazel-iris", "add", "U", 1],
      ["components/headers/Text 24", "add", "U", 1],
      ["components/headers/walnut", "add", "U", 1],
      ["components/headers/yucca", "add", "U", 1],
      ["components/requestBodies/saffron", "add", "U", 1],
      ["components/securitySchemes/umber", "add", "N", 1],
      ["components/securitySchemes/Elm", "add", "U", 1],
      ["components/securitySchemes/Sage", "add", "N", 1],
      ["components/responses/Text 12", "add", "U", 1],
      ["x-onyx-pepper", "add", "A", 1],
      ["x-onyx-quartz", "add", "A", 1],
      ["externalDocs", "add", "A", 1],
      ["tags", "add", "A", 1],
      ["servers", "add", "A", 1],
      ["security", "add", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-081",
    title: "`in` of query parameter `birch` from `header` to `query` (+1 more)",
    covers: [
      "cmx:oasdiff:diff/diff_test.go::TestDiff_DifferentComponentModifiedParam",
      "cmx:oasdiff:diff/diff_test.go::TestDiff_DifferentComponentSameParam",
    ],
    docs: [
      {
        openapi: "3.0.3",
        components: {
          parameters: {
            amber: { name: "birch", in: "header", schema: { enum: ["cedar"] } },
            delta: { name: "ember", in: "query", schema: { enum: ["fable"] } },
          },
        },
      },
      {
        openapi: "3.0.3",
        components: {
          parameters: {
            amber: { name: "birch", in: "query", schema: { enum: ["cedar"] } },
            delta: { name: "ember", in: "query", schema: { enum: ["fable"] } },
          },
        },
      },
    ],
    expect: [
      ["components/parameters/amber/in", "replace", "U", 1],
      ["components/parameters/amber/style", "replace", "U", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-082",
    title: "`/amber/{birch}` to `/amber/{id}` of paths (+1 more)",
    covers: ["cmx:oasdiff:diff/diff_test.go::TestDiff_PathParamInOperationRenamed"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1" },
        paths: {
          "/amber/{birch}": {
            get: {
              summary: "Text 2",
              description: "Text 3",
              parameters: [
                {
                  in: "path",
                  name: "birch",
                  description: "Text 4",
                  required: true,
                  schema: { title: "Text 5", type: "string" },
                },
              ],
              responses: {
                "200": {
                  description: "Text 6",
                  content: {
                    "application/json": {
                      schema: {
                        title: "Text 7",
                        type: "object",
                        required: ["cedar", "title"],
                        properties: {
                          cedar: { title: "Text 8", type: "string" },
                          title: { title: "Text 9", type: "string" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1" },
        paths: {
          "/amber/{id}": {
            get: {
              summary: "Text 2",
              description: "Text 3",
              parameters: [
                {
                  in: "path",
                  name: "id",
                  description: "Text 4",
                  required: true,
                  schema: { title: "Text 5", type: "string" },
                },
              ],
              responses: {
                "200": {
                  description: "Text 6",
                  content: {
                    "application/json": {
                      schema: {
                        title: "Text 7",
                        type: "object",
                        required: ["cedar", "title"],
                        properties: {
                          cedar: { title: "Text 8", type: "string" },
                          title: { title: "Text 9", type: "string" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths", "rename", "N", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["paths/~1amber~1{id}/get/parameters/0/name", "replace", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-083",
    title: "`/amber/{birch}` to `/amber/{id}` of paths (+2 more)",
    covers: ["cmx:oasdiff:diff/diff_test.go::TestDiff_PathParamRefInOperationRenamed"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1" },
        paths: {
          "/amber/{birch}": {
            get: {
              summary: "Text 2",
              description: "Text 3",
              parameters: [
                {
                  in: "path",
                  name: "birch",
                  description: "Text 4",
                  required: true,
                  schema: { title: "Text 5", type: "string" },
                },
              ],
              responses: {
                "200": {
                  description: "Text 6",
                  content: {
                    "application/json": {
                      schema: {
                        title: "Text 7",
                        type: "object",
                        required: ["cedar", "title"],
                        properties: {
                          cedar: { title: "Text 8", type: "string" },
                          title: { title: "Text 9", type: "string" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1" },
        paths: {
          "/amber/{id}": {
            get: {
              summary: "Text 2",
              description: "Text 3",
              parameters: [{ $ref: "#/components/parameters/id" }],
              responses: {
                "200": {
                  description: "Text 6",
                  content: {
                    "application/json": {
                      schema: {
                        title: "Text 7",
                        type: "object",
                        required: ["cedar", "title"],
                        properties: {
                          cedar: { title: "Text 8", type: "string" },
                          title: { title: "Text 9", type: "string" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        components: {
          parameters: {
            id: {
              in: "path",
              name: "id",
              description: "Text 4",
              required: true,
              schema: { title: "Text 5", type: "string" },
            },
          },
        },
      },
    ],
    expect: [
      ["paths", "rename", "N", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["paths/~1amber~1{id}/get/parameters/0/name", "replace", "N", 1],
      ["components/parameters/id", "add", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-084",
    title: "`/amber/{birch}/{cedar}` to `/amber/{birch}/{ember}` of paths (+1 more)",
    covers: ["cmx:oasdiff:diff/diff_test.go::TestDiff_TwoPathParamsOneRenamed"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1" },
        paths: {
          "/amber/{birch}/{cedar}": {
            get: {
              summary: "Text 2",
              description: "Text 3",
              parameters: [
                {
                  in: "path",
                  name: "birch",
                  description: "Text 4",
                  required: true,
                  schema: { title: "Text 5", type: "string" },
                },
                { in: "path", name: "cedar" },
              ],
              responses: {
                "200": {
                  description: "Text 6",
                  content: {
                    "application/json": {
                      schema: {
                        title: "Text 7",
                        type: "object",
                        required: ["delta", "title"],
                        properties: {
                          delta: { title: "Text 8", type: "string" },
                          title: { title: "Text 9", type: "string" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1" },
        paths: {
          "/amber/{birch}/{ember}": {
            get: {
              summary: "Text 2",
              description: "Text 3",
              parameters: [
                {
                  in: "path",
                  name: "birch",
                  description: "Text 4",
                  required: true,
                  schema: { title: "Text 5", type: "string" },
                },
                { in: "path", name: "ember" },
              ],
              responses: {
                "200": {
                  description: "Text 6",
                  content: {
                    "application/json": {
                      schema: {
                        title: "Text 7",
                        type: "object",
                        required: ["delta", "title"],
                        properties: {
                          delta: { title: "Text 8", type: "string" },
                          title: { title: "Text 9", type: "string" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths", "rename", "N", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["paths/~1amber~1{birch}~1{ember}/get/parameters/1/name", "replace", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-085",
    title: "`/amber/{birch}/{cedar}` to `/amber/{id}/{ember}` of paths (+2 more)",
    covers: ["cmx:oasdiff:diff/diff_test.go::TestDiff_TwoPathParamsRenamed"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1" },
        paths: {
          "/amber/{birch}/{cedar}": {
            get: {
              summary: "Text 2",
              description: "Text 3",
              parameters: [
                {
                  in: "path",
                  name: "birch",
                  description: "Text 4",
                  required: true,
                  schema: { title: "Text 5", type: "string" },
                },
                { in: "path", name: "cedar" },
              ],
              responses: {
                "200": {
                  description: "Text 6",
                  content: {
                    "application/json": {
                      schema: {
                        title: "Text 7",
                        type: "object",
                        required: ["delta", "title"],
                        properties: {
                          delta: { title: "Text 8", type: "string" },
                          title: { title: "Text 9", type: "string" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1" },
        paths: {
          "/amber/{id}/{ember}": {
            get: {
              summary: "Text 2",
              description: "Text 3",
              parameters: [
                {
                  in: "path",
                  name: "id",
                  description: "Text 4",
                  required: true,
                  schema: { title: "Text 5", type: "string" },
                },
                { in: "path", name: "ember" },
              ],
              responses: {
                "200": {
                  description: "Text 6",
                  content: {
                    "application/json": {
                      schema: {
                        title: "Text 7",
                        type: "object",
                        required: ["delta", "title"],
                        properties: {
                          delta: { title: "Text 8", type: "string" },
                          title: { title: "Text 9", type: "string" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths", "rename", "N", 1],
      // ISSUE-481 (owner decision 5): a diff inside a renamed entry is reported at the after key
      ["paths/~1amber~1{id}~1{ember}/get/parameters/0/name", "replace", "N", 1],
      ["paths/~1amber~1{id}~1{ember}/get/parameters/1/name", "replace", "N", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-086",
    title: "query parameter `fable` (+45 more)",
    covers: [
      "cmx:oasdiff:diff/diff_test.go::TestParamAddedToPathItem",
      "cmx:oasdiff:diff/diff_test.go::TestServerAdded",
      "cmx:oasdiff:diff/diff_test.go::TestServerAddedToPathItem",
      "cmx:oasdiff:diff/diff_test.go::TestServerModified",
    ],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.1" },
        openapi: "3.0.3",
        paths: {
          "/amber/{birch}/{cedar}/delta/security-ember": {
            get: {
              parameters: [
                {
                  in: "query",
                  name: "fable",
                  content: {
                    "application/json": {
                      schema: {
                        type: "object",
                        properties: { type: { type: "string" }, garnet: { type: "string" } },
                        required: ["type"],
                      },
                    },
                  },
                },
                { in: "header", name: "user", schema: { type: "string" } },
                { in: "cookie", name: "harbor", content: { "application/json": { schema: { type: "string" } } } },
                {
                  in: "query",
                  name: "indigo",
                  schema: {
                    description: "Text 2",
                    example: "jasper/kestrel-lagoon:maple-nectar",
                    format: "Text 3",
                    pattern: "^(?:[\\w-./:]+)$",
                    type: "string",
                  },
                },
                { in: "query", name: "onyx", schema: { example: "26734565-pepper-449a-quartz-0beaaf04b0e8" } },
                { in: "path", name: "birch", required: true, schema: {} },
                { in: "path", name: "cedar", required: true, schema: {} },
              ],
              responses: {
                "201": { description: "Text 4", content: { "application/xml": { schema: { type: "object" } } } },
              },
            },
          },
          "/amber/{birch}/{cedar}/raven-saffron": {
            get: {
              parameters: [
                { in: "header", name: "X-Timber-Name", schema: {} },
                { in: "path", name: "birch", required: true, schema: {} },
                {
                  in: "path",
                  name: "cedar",
                  required: true,
                  schema: { enum: ["umber", "velvet-cedar", "harbor", "willow"] },
                },
              ],
              responses: { default: { description: "Text 5" } },
              servers: [
                {
                  url: "https://www.yarrow.zephyr",
                  description: "2",
                  variables: { name: { default: "acorn", enum: ["acorn", "basil"] }, title: { default: "cobalt" } },
                  "x-harbor": null,
                },
              ],
            },
          },
        },
        components: {
          schemas: {
            dahlia: {
              additionalProperties: false,
              properties: {
                email: {
                  description: "Text 6",
                  example: "egret.fennel@ginger.zephyr",
                  format: "email",
                  pattern:
                    "^(?:[a-hazel-IRIS-9.!#$%&'*+\\/=?^_`{|}~-]+@[a-hazel-IRIS-9](?:[a-hazel-IRIS-9-]{0,61}[a-hazel-IRIS-9])?(?:\\.[a-hazel-IRIS-9](?:[a-hazel-IRIS-9-]{0,61}[a-hazel-IRIS-9])?)*)$",
                  type: "string",
                },
              },
              type: "object",
            },
            "juniper-kelp": { additionalProperties: false, properties: { lilac: { type: "string" } }, type: "object" },
            mango: { additionalProperties: false, properties: { lilac: { type: "string" } }, type: "object" },
          },
          responses: { default: { description: "Text 5" } },
          headers: {
            harbor: { schema: { $ref: "#/components/schemas/juniper-kelp" } },
            nutmeg: { content: { "application/json": { schema: { type: "string" } } } },
          },
          securitySchemes: {
            olive: { type: "http", scheme: "bearer", bearerFormat: "PEACH" },
            Quince: {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "https://example.zephyr/amber/radish/sage",
                  scopes: { "tulip:vanilla": "Text 7", 'walnut:vanilla"': "Text 8" },
                },
              },
            },
          },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.1" },
        openapi: "3.0.3",
        "x-yucca-zinnia": "alder",
        externalDocs: { url: "https://bramble.clover" },
        tags: [{ name: "Text 17", description: "elm" }],
        paths: {
          "/amber/{birch}/{cedar}/delta/security-ember": {
            get: {
              operationId: "Fern",
              "x-grove": true,
              parameters: [
                {
                  in: "query",
                  name: "indigo",
                  examples: { "0": { value: "heath" }, "1": { value: "harbor" } },
                  "x-yucca-harbor": null,
                  schema: {
                    not: {
                      description: "Text 9",
                      example: "jasper/kestrel-lagoon:maple-nectar",
                      format: "Text 3",
                      pattern: "^(?:[\\w-./:]+)$",
                      type: "string",
                    },
                  },
                },
                {
                  in: "query",
                  name: "onyx",
                  schema: { example: "26734565-pepper-449a-quartz-0beaaf04b0e7", maxLength: 30 },
                },
                { in: "path", name: "birch", required: true, schema: {} },
                { in: "path", name: "cedar", required: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/amber/{birch}/{cedar}/raven-saffron": {
            get: {
              parameters: [
                { in: "header", name: "X-Timber-Name", schema: {} },
                { in: "path", name: "birch", required: true, schema: {} },
                {
                  in: "path",
                  name: "cedar",
                  required: true,
                  schema: { enum: ["umber", "velvet-cedar", "harbor", "willow", "islet"] },
                },
              ],
              responses: {
                default: {
                  "x-harbor": null,
                  description: "Text 5",
                  "x-yucca-harbor": null,
                  headers: {
                    "X-Jade-Knoll": { schema: { type: "integer" }, description: "Text 10", "x-harbor": null },
                  },
                },
              },
              servers: [
                { url: "https://amber.yarrow.zephyr" },
                {
                  url: "https://www.yarrow.zephyr",
                  description: "1",
                  variables: { title: { default: "LARCH" } },
                  "x-yucca-harbor": null,
                },
              ],
            },
            servers: [{ url: "https://amber.yarrow.zephyr" }],
            parameters: [{ in: "header", name: "name", schema: { enum: ["bramble"] } }],
          },
          "/moss": {
            post: {
              security: [{ Radish: ["tulip:vanilla"] }],
              summary: "Text 11",
              callbacks: {
                nettle: {
                  oak: {
                    post: {
                      requestBody: { required: true, content: { "application/json": { schema: { type: "object" } } } },
                      responses: { "200": { description: "Text 12" } },
                    },
                  },
                },
              },
              responses: { default: { description: "Text 5" } },
            },
          },
          "/subscribe": {
            post: {
              summary: "Text 11",
              callbacks: {
                nettle: {
                  oak: {
                    post: {
                      requestBody: {
                        required: true,
                        content: {
                          "application/json": {
                            "x-yucca-harbor": null,
                            schema: {
                              type: "object",
                              properties: { message: { type: "string", example: "Text 13" } },
                              required: ["message"],
                            },
                            encoding: {
                              pine: {
                                contentType: "indigo/reed",
                                headers: {
                                  i: { "x-yucca-harbor": null, schema: { type: "integer" }, description: "Text 14" },
                                },
                              },
                            },
                          },
                        },
                      },
                      responses: {
                        "200": {
                          description: "Text 12",
                          links: { harbor: { operationId: "Text 17" }, zinnia: { operationId: "Fern" } },
                        },
                      },
                    },
                  },
                  "{$request.sorrel#/thistle}": {
                    post: {
                      requestBody: {
                        required: true,
                        content: {
                          "application/json": {
                            schema: {
                              type: "object",
                              properties: { message: { type: "string", example: "Text 13" } },
                              required: ["message"],
                            },
                          },
                        },
                      },
                      responses: { "200": { description: "Text 12" } },
                    },
                  },
                  vine: { post: { responses: { "200": { description: "Text 12" } } } },
                },
              },
              responses: { default: { description: "Text 5" } },
            },
          },
        },
        components: {
          callbacks: {
            harbor: {
              "Text 17": {
                post: {
                  requestBody: { required: true, content: { "application/json": { schema: { type: "object" } } } },
                  responses: { "200": { description: "Text 12" } },
                },
              },
            },
          },
          requestBodies: {
            "Text 17": {
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      wren: { type: "string" },
                      aspen: { type: "string" },
                      badger: { type: "integer" },
                      time: { type: "integer" },
                      comet: { type: "object" },
                    },
                  },
                },
              },
            },
          },
          securitySchemes: {
            Radish: {
              type: "oauth2",
              flows: {
                authorizationCode: {
                  authorizationUrl: "https://bramble.clover/timber",
                  tokenUrl: "https://bramble.clover/onyx",
                  scopes: { dingo: "Text 15", falcon: "Text 16", gecko: "walnut" },
                },
                clientCredentials: { tokenUrl: "bramble.clover/onyx" },
              },
            },
          },
          examples: { a: { description: "Text 17" } },
          links: { b: { description: "Text 17" } },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1{birch}~1{cedar}~1delta~1security-ember/get/parameters/0", "remove", "B", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1delta~1security-ember/get/parameters/1", "remove", "B", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1delta~1security-ember/get/parameters/2", "remove", "B", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1delta~1security-ember/get/parameters/3/schema/description", "remove", "A", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1delta~1security-ember/get/parameters/3/schema/example", "remove", "A", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1delta~1security-ember/get/parameters/3/schema/format", "remove", "N", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1delta~1security-ember/get/parameters/3/schema/pattern", "remove", "N", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1delta~1security-ember/get/parameters/3/schema/type", "remove", "N", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1delta~1security-ember/get/parameters/3/schema/not", "add", "B", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1delta~1security-ember/get/parameters/3/examples", "add", "A", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1delta~1security-ember/get/parameters/3/x-yucca-harbor", "add", "A", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1delta~1security-ember/get/parameters/4/schema/example", "replace", "A", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1delta~1security-ember/get/parameters/4/schema/maxLength", "add", "B", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1delta~1security-ember/get/responses/201", "remove", "B", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1delta~1security-ember/get/operationId", "add", "A", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1delta~1security-ember/get/x-grove", "add", "A", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1raven-saffron/get/parameters/2/schema/enum/4", "add", "N", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1raven-saffron/get/parameters/3", "add", "N", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1raven-saffron/get/responses/default/x-harbor", "add", "A", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1raven-saffron/get/responses/default/x-yucca-harbor", "add", "A", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1raven-saffron/get/responses/default/headers", "add", "N", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1raven-saffron/get/servers/0/x-harbor", "remove", "A", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1raven-saffron/get/servers/0/description", "replace", "A", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1raven-saffron/get/servers/0/variables/name", "remove", "A", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1raven-saffron/get/servers/0/variables/title/default", "replace", "A", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1raven-saffron/get/servers/0/x-yucca-harbor", "add", "A", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1raven-saffron/get/servers/0", "add", "A", 1],
      ["paths/~1amber~1{birch}~1{cedar}~1raven-saffron/servers", "add", "A", 1],
      ["paths/~1moss/post", "add", "N", 1],
      ["paths/~1subscribe/post", "add", "N", 1],
      ["components/schemas/dahlia", "remove", "U", 1],
      ["components/schemas/juniper-kelp", "remove", "U", 1],
      ["components/schemas/mango", "remove", "U", 1],
      ["components/responses/default", "remove", "U", 1],
      ["components/headers/harbor", "remove", "U", 1],
      ["components/headers/nutmeg", "remove", "U", 1],
      ["components/securitySchemes/olive", "remove", "U", 1],
      ["components/securitySchemes/Quince", "remove", "U", 1],
      ["components/securitySchemes/Radish", "add", "N", 1],
      ["components/callbacks/harbor", "add", "U", 1],
      ["components/requestBodies/Text 17", "add", "U", 1],
      ["components/examples/a", "add", "A", 1],
      ["components/links/b", "add", "U", 1],
      ["x-yucca-zinnia", "add", "A", 1],
      ["externalDocs", "add", "A", 1],
      ["tags", "add", "A", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-087",
    title: "no change",
    covers: ["cmx:oasdiff:diff/parameters_diff_by_location_test.go::TestIssue767_ExplodedParamWithSameNameProperty"],
    docs: [
      {
        openapi: "3.0.3",
        paths: { "/amber": { parameters: [] } },
        components: {
          parameters: { Birch: { name: "query", in: "query", schema: { $ref: "#/components/schemas/Cedar" } } },
          schemas: { Cedar: {} },
        },
      },
      {
        openapi: "3.0.3",
        paths: { "/amber": { parameters: [] } },
        components: {
          parameters: { Birch: { name: "query", in: "query", schema: { $ref: "#/components/schemas/Cedar" } } },
          schemas: { Cedar: {} },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-PARAMETERS-088",
    title: "possible value `B` from `enum` in Request Body content (application/json) (+20 more)",
    covers: [
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/enum-breaking-changes.test.ts::breaking changes ruleset - parameter enum change "cookie" parameter enum narrowing',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/enum-breaking-changes.test.ts::breaking changes ruleset - parameter enum change "header" parameter enum narrowing',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/enum-breaking-changes.test.ts::breaking changes ruleset - parameter enum change "path" parameter enum narrowing',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/enum-breaking-changes.test.ts::breaking changes ruleset - parameter enum change "query" parameter enum narrowing',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/enum-breaking-changes.test.ts::breaking changes ruleset - parameter enum change const changes picked up as breaking "cookie" parameter',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/enum-breaking-changes.test.ts::breaking changes ruleset - parameter enum change const changes picked up as breaking "header" parameter',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/enum-breaking-changes.test.ts::breaking changes ruleset - parameter enum change const changes picked up as breaking "path" parameter',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/enum-breaking-changes.test.ts::breaking changes ruleset - parameter enum change const changes picked up as breaking "query" parameter',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/enum-breaking-changes.test.ts::breaking changes ruleset - parameter enum change enum added to "cookie" parameter',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/enum-breaking-changes.test.ts::breaking changes ruleset - parameter enum change enum added to "header" parameter',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/enum-breaking-changes.test.ts::breaking changes ruleset - parameter enum change enum added to "path" parameter',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/enum-breaking-changes.test.ts::breaking changes ruleset - parameter enum change enum added to "query" parameter',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/enum-breaking-changes.test.ts::breaking changes ruleset - parameter enum change enum converted to const "cookie" parameter',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/enum-breaking-changes.test.ts::breaking changes ruleset - parameter enum change enum converted to const "header" parameter',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/enum-breaking-changes.test.ts::breaking changes ruleset - parameter enum change enum converted to const "path" parameter',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/enum-breaking-changes.test.ts::breaking changes ruleset - parameter enum change enum converted to const "query" parameter',
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/enum-breaking-changes.test.ts::breaking changes ruleset - parameter enum change enums in request bodies",
      "cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/enum-breaking-changes.test.ts::breaking changes ruleset - parameter enum change enums in response bodies",
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/parameter-requirement-breaking-changes.test.ts::breaking changes ruleset - parameter requirement change "cookie" parameter optional to required',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/parameter-requirement-breaking-changes.test.ts::breaking changes ruleset - parameter requirement change "header" parameter optional to required',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/parameter-requirement-breaking-changes.test.ts::breaking changes ruleset - parameter requirement change "query" parameter optional to required',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/parameter-requirement-breaking-changes.test.ts::breaking changes ruleset - parameter requirement change required "cookie" parameter added',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/parameter-requirement-breaking-changes.test.ts::breaking changes ruleset - parameter requirement change required "header" parameter added',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/parameter-requirement-breaking-changes.test.ts::breaking changes ruleset - parameter requirement change required "query" parameter added',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/parameter-type-breaking-changes.test.ts::breaking changes ruleset - parameter type change "cookie" parameter type change',
    ],
    notes: ["CONV-response-enum-added-risky"],
    docs: [
      {
        openapi: "3.1.0",
        paths: {
          "/amber/birch": {
            get: {
              requestBody: {
                content: { "application/json": { schema: { properties: { enum: { enum: ["A", "B"] } } } } },
              },
            },
          },
          "/cedar/delta": {
            get: {
              responses: {
                "200": {
                  description: "",
                  content: { "application/json": { schema: { properties: { enum: { enum: ["A", "B"] } } } } },
                },
              },
            },
          },
          "/ember/fable": { get: { parameters: [{ name: "garnet", in: "cookie", schema: { enum: ["a", "b"] } }] } },
          "/harbor/indigo": { get: { parameters: [{ name: "jasper", in: "header", schema: { enum: ["a", "b"] } }] } },
          "/kestrel/lagoon": { get: { parameters: [{ name: "maple", in: "path", schema: { enum: ["a", "b"] } }] } },
          "/nectar/onyx": { get: { parameters: [{ name: "pepper", in: "query", schema: { enum: ["a", "b"] } }] } },
          "/quartz/raven": { get: { parameters: [{ name: "saffron", in: "cookie", schema: { const: "a" } }] } },
          "/timber/umber": { get: { parameters: [{ name: "velvet", in: "header", schema: { const: "a" } }] } },
          "/willow/yarrow": { get: { parameters: [{ name: "zephyr", in: "path", schema: { const: "a" } }] } },
          "/acorn/basil": { get: { parameters: [{ name: "cobalt", in: "query", schema: { const: "a" } }] } },
          "/dahlia/egret": { get: { parameters: [{ name: "fennel", in: "cookie", schema: {} }] } },
          "/ginger/hazel": { get: { parameters: [{ name: "iris", in: "header", schema: {} }] } },
          "/juniper/kelp": { get: { parameters: [{ name: "lilac", in: "path", schema: {} }] } },
          "/mango/nutmeg": { get: { parameters: [{ name: "olive", in: "query", schema: {} }] } },
          "/peach/quince": { get: { parameters: [{ name: "radish", in: "cookie", schema: { const: "a" } }] } },
          "/sage/tulip": { get: { parameters: [{ name: "vanilla", in: "header", schema: { const: "a" } }] } },
          "/walnut/yucca": { get: { parameters: [{ name: "zinnia", in: "path", schema: { const: "a" } }] } },
          "/alder/bramble": { get: { parameters: [{ name: "clover", in: "query", schema: { const: "a" } }] } },
          "/dune/elm": { get: { parameters: [{ name: "version", in: "cookie", schema: {} }] } },
          "/fern/grove": { get: { parameters: [{ name: "version", in: "header", schema: {} }] } },
          "/heath/islet": { get: { parameters: [{ name: "version", in: "query", schema: {} }] } },
          "/jade/knoll": { get: {} },
          "/larch/moss": { get: {} },
          "/nettle/oak": { get: {} },
          "/pine/reed": { get: { parameters: [{ name: "version", in: "cookie", schema: { type: "string" } }] } },
        },
        info: { version: "0.0.0", title: "Text 1" },
      },
      {
        openapi: "3.1.0",
        paths: {
          "/amber/birch": {
            get: {
              requestBody: { content: { "application/json": { schema: { properties: { enum: { enum: ["A"] } } } } } },
            },
          },
          "/cedar/delta": {
            get: {
              responses: {
                "200": {
                  description: "",
                  content: { "application/json": { schema: { properties: { enum: { enum: ["A", "B", "C"] } } } } },
                },
              },
            },
          },
          "/ember/fable": { get: { parameters: [{ name: "garnet", in: "cookie", schema: { enum: ["b"] } }] } },
          "/harbor/indigo": { get: { parameters: [{ name: "jasper", in: "header", schema: { enum: ["b"] } }] } },
          "/kestrel/lagoon": { get: { parameters: [{ name: "maple", in: "path", schema: { enum: ["b"] } }] } },
          "/nectar/onyx": { get: { parameters: [{ name: "pepper", in: "query", schema: { enum: ["b"] } }] } },
          "/quartz/raven": { get: { parameters: [{ name: "saffron", in: "cookie", schema: { const: "b" } }] } },
          "/timber/umber": { get: { parameters: [{ name: "velvet", in: "header", schema: { const: "b" } }] } },
          "/willow/yarrow": { get: { parameters: [{ name: "zephyr", in: "path", schema: { const: "b" } }] } },
          "/acorn/basil": { get: { parameters: [{ name: "cobalt", in: "query", schema: { const: "b" } }] } },
          "/dahlia/egret": { get: { parameters: [{ name: "fennel", in: "cookie", schema: { enum: ["a", "b"] } }] } },
          "/ginger/hazel": { get: { parameters: [{ name: "iris", in: "header", schema: { enum: ["a", "b"] } }] } },
          "/juniper/kelp": { get: { parameters: [{ name: "lilac", in: "path", schema: { enum: ["a", "b"] } }] } },
          "/mango/nutmeg": { get: { parameters: [{ name: "olive", in: "query", schema: { enum: ["a", "b"] } }] } },
          "/peach/quince": { get: { parameters: [{ name: "radish", in: "cookie", schema: { enum: ["a"] } }] } },
          "/sage/tulip": { get: { parameters: [{ name: "vanilla", in: "header", schema: { enum: ["a"] } }] } },
          "/walnut/yucca": { get: { parameters: [{ name: "zinnia", in: "path", schema: { enum: ["a"] } }] } },
          "/alder/bramble": { get: { parameters: [{ name: "clover", in: "query", schema: { enum: ["a"] } }] } },
          "/dune/elm": { get: { parameters: [{ name: "version", in: "cookie", required: true, schema: {} }] } },
          "/fern/grove": { get: { parameters: [{ name: "version", in: "header", required: true, schema: {} }] } },
          "/heath/islet": { get: { parameters: [{ name: "version", in: "query", required: true, schema: {} }] } },
          "/jade/knoll": {
            get: { parameters: [{ name: "required", in: "cookie", required: true, schema: { type: "string" } }] },
          },
          "/larch/moss": {
            get: { parameters: [{ name: "required", in: "header", required: true, schema: { type: "string" } }] },
          },
          "/nettle/oak": {
            get: { parameters: [{ name: "required", in: "query", required: true, schema: { type: "string" } }] },
          },
          "/pine/reed": { get: { parameters: [{ name: "version", in: "cookie", schema: { type: "number" } }] } },
        },
        info: { version: "0.0.0", title: "Text 1" },
      },
    ],
    expect: [
      [
        "paths/~1amber~1birch/get/requestBody/content/application~1json/schema/properties/enum/enum/1",
        "remove",
        "B",
        1,
      ],
      ["paths/~1cedar~1delta/get/responses/200/content/application~1json/schema/properties/enum/enum/2", "add", "R", 1],
      ["paths/~1ember~1fable/get/parameters/0/schema/enum/0", "remove", "B", 1],
      ["paths/~1harbor~1indigo/get/parameters/0/schema/enum/0", "remove", "B", 1],
      ["paths/~1kestrel~1lagoon/get/parameters/0/schema/enum/0", "remove", "B", 1],
      ["paths/~1nectar~1onyx/get/parameters/0/schema/enum/0", "remove", "B", 1],
      ["paths/~1quartz~1raven/get/parameters/0/schema/const", "replace", "B", 1],
      ["paths/~1timber~1umber/get/parameters/0/schema/const", "replace", "B", 1],
      ["paths/~1willow~1yarrow/get/parameters/0/schema/const", "replace", "B", 1],
      ["paths/~1acorn~1basil/get/parameters/0/schema/const", "replace", "B", 1],
      ["paths/~1dahlia~1egret/get/parameters/0/schema/enum", "add", "B", 1],
      ["paths/~1ginger~1hazel/get/parameters/0/schema/enum", "add", "B", 1],
      ["paths/~1juniper~1kelp/get/parameters/0/schema/enum", "add", "B", 1],
      ["paths/~1mango~1nutmeg/get/parameters/0/schema/enum", "add", "B", 1],
      ["paths/~1dune~1elm/get/parameters/0/required", "add", "B", 1],
      ["paths/~1fern~1grove/get/parameters/0/required", "add", "B", 1],
      ["paths/~1heath~1islet/get/parameters/0/required", "add", "B", 1],
      ["paths/~1jade~1knoll/get/parameters/0", "add", "B", 1],
      ["paths/~1larch~1moss/get/parameters/0", "add", "B", 1],
      ["paths/~1nettle~1oak/get/parameters/0", "add", "B", 1],
      ["paths/~1pine~1reed/get/parameters/0/schema/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-089",
    title: "type definition from `string` to `number` in header parameter `version` (+2 more)",
    covers: [
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/parameter-type-breaking-changes.test.ts::breaking changes ruleset - parameter type change "header" parameter type change',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/parameter-type-breaking-changes.test.ts::breaking changes ruleset - parameter type change "path" parameter type change',
      'cmx:optic:opticdev_optic/projects/standard-rulesets/src/breaking-changes/__tests__/__tests__/parameter-type-breaking-changes.test.ts::breaking changes ruleset - parameter type change "query" parameter type change',
    ],
    docs: [
      {
        openapi: "3.1.0",
        paths: {
          "/amber/birch": { get: { parameters: [{ name: "version", in: "header", schema: { type: "string" } }] } },
          "/cedar/delta": { get: { parameters: [{ name: "version", in: "path", schema: { type: "string" } }] } },
          "/ember/fable": { get: { parameters: [{ name: "version", in: "query", schema: { type: "string" } }] } },
        },
        info: { version: "0.0.0", title: "Text 1" },
      },
      {
        openapi: "3.1.0",
        paths: {
          "/amber/birch": { get: { parameters: [{ name: "version", in: "header", schema: { type: "number" } }] } },
          "/cedar/delta": { get: { parameters: [{ name: "version", in: "path", schema: { type: "number" } }] } },
          "/ember/fable": { get: { parameters: [{ name: "version", in: "query", schema: { type: "number" } }] } },
        },
        info: { version: "0.0.0", title: "Text 1" },
      },
    ],
    expect: [
      ["paths/~1amber~1birch/get/parameters/0/schema/type", "replace", "B", 1],
      ["paths/~1cedar~1delta/get/parameters/0/schema/type", "replace", "B", 1],
      ["paths/~1ember~1fable/get/parameters/0/schema/type", "replace", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-090",
    title: "deprecated status from operation `GET /amber` (+34 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3 General Operation Parameters Remove deprecated value",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add header parameter with name Content-Type",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add operation parameter",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add parameter description",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Allow empty value for not query parameters",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Allow empty value for query",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Allow reserved characters for not query",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Allow reserved characters for query",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Mark array parameter with not form style as exploded",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Mark array parameter with not form style as not exploded",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Mark parameter as optional",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Mark parameter as required",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Prohibit empty value for not query parameters",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Prohibit empty value for query",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Prohibit reserved characters for query",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Prohibit reserved characters value for not query",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Remove header parameter with name Content-Type",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Remove operation parameter",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Remove parameter description",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Update parameter description",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Update parameter type",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Update style for path parameter",
    ],
    notes: ["RC-conv-reserved-header-params-annotation"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": { get: { deprecated: true, responses: {} } },
          "/birch": { get: { responses: {} } },
          "/cedar": { get: { responses: {} } },
          "/ember": { get: { parameters: [{ name: "fable", in: "query", schema: {} }], responses: {} } },
          "/garnet": {
            get: {
              parameters: [
                { name: "harbor", in: "path", schema: {} },
                { name: "indigo", in: "path", allowEmptyValue: false, schema: {} },
              ],
              responses: {},
            },
          },
          "/jasper": {
            get: {
              parameters: [
                { name: "kestrel", in: "query", schema: {} },
                { name: "lagoon", in: "query", allowEmptyValue: false, schema: {} },
              ],
              responses: {},
            },
          },
          "/maple": {
            get: {
              parameters: [
                { name: "nectar", in: "path", schema: {} },
                { name: "onyx", in: "path", allowReserved: false, schema: {} },
              ],
              responses: {},
            },
          },
          "/pepper": {
            get: {
              parameters: [
                { name: "quartz", in: "query", schema: {} },
                { name: "raven", in: "query", allowReserved: false, schema: {} },
              ],
              responses: {},
            },
          },
          "/saffron": {
            get: {
              parameters: [
                { name: "timber", in: "query", style: "spaceDelimited", schema: { items: {} } },
                { name: "umber", in: "query", explode: false, schema: {} },
              ],
              responses: {},
            },
          },
          "/velvet": {
            get: {
              parameters: [
                { name: "willow", in: "query", style: "spaceDelimited", explode: true, schema: { items: {} } },
                { name: "yarrow", in: "query", explode: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/zephyr": {
            get: {
              parameters: [
                { name: "acorn", in: "query", required: true, schema: {} },
                { name: "basil", in: "query", required: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/cobalt": {
            get: {
              parameters: [
                { name: "dahlia", in: "query", schema: {} },
                { name: "egret", in: "query", required: false, schema: {} },
              ],
              responses: {},
            },
          },
          "/fennel": {
            get: {
              parameters: [
                { name: "ginger", in: "path", allowEmptyValue: true, schema: {} },
                { name: "hazel", in: "path", allowEmptyValue: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/iris": {
            get: {
              parameters: [
                { name: "juniper", in: "query", allowEmptyValue: true, schema: {} },
                { name: "kelp", in: "query", allowEmptyValue: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/lilac": {
            get: {
              parameters: [
                { name: "mango", in: "query", allowReserved: true, schema: {} },
                { name: "nutmeg", in: "query", allowReserved: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/olive": {
            get: {
              parameters: [
                { name: "peach", in: "path", allowReserved: true, schema: {} },
                { name: "quince", in: "path", allowReserved: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/radish": {
            get: { parameters: [{ name: "Content-Type", in: "header", schema: { type: "string" } }], responses: {} },
          },
          "/sage": { get: { parameters: [{ name: "tulip", in: "query", schema: { type: "string" } }], responses: {} } },
          "/vanilla": {
            get: { parameters: [{ name: "walnut", in: "query", description: "Text 2", schema: {} }], responses: {} },
          },
          "/yucca": {
            get: { parameters: [{ name: "zinnia", in: "query", description: "Text 2", schema: {} }], responses: {} },
          },
          "/alder": {
            get: { parameters: [{ name: "bramble", in: "query", schema: { type: "string" } }], responses: {} },
          },
          "/clover/{dune}": {
            get: { parameters: [{ name: "dune", in: "path", style: "simple", schema: {} }], responses: {} },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": { get: { responses: {} } },
          "/birch": {
            get: { parameters: [{ name: "Content-Type", in: "header", schema: { type: "string" } }], responses: {} },
          },
          "/cedar": {
            get: { parameters: [{ name: "delta", in: "query", schema: { type: "string" } }], responses: {} },
          },
          "/ember": {
            get: { parameters: [{ name: "fable", in: "query", description: "Text 2", schema: {} }], responses: {} },
          },
          "/garnet": {
            get: {
              parameters: [
                { name: "harbor", in: "path", allowEmptyValue: true, schema: {} },
                { name: "indigo", in: "path", allowEmptyValue: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/jasper": {
            get: {
              parameters: [
                { name: "kestrel", in: "query", allowEmptyValue: true, schema: {} },
                { name: "lagoon", in: "query", allowEmptyValue: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/maple": {
            get: {
              parameters: [
                { name: "nectar", in: "path", allowReserved: true, schema: {} },
                { name: "onyx", in: "path", allowReserved: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/pepper": {
            get: {
              parameters: [
                { name: "quartz", in: "query", allowReserved: true, schema: {} },
                { name: "raven", in: "query", allowReserved: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/saffron": {
            get: {
              parameters: [
                { name: "timber", in: "query", style: "spaceDelimited", explode: true, schema: { items: {} } },
                { name: "umber", in: "query", explode: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/velvet": {
            get: {
              parameters: [
                { name: "willow", in: "query", style: "spaceDelimited", schema: { items: {} } },
                { name: "yarrow", in: "query", explode: false, schema: {} },
              ],
              responses: {},
            },
          },
          "/zephyr": {
            get: {
              parameters: [
                { name: "acorn", in: "query", schema: {} },
                { name: "basil", in: "query", required: false, schema: {} },
              ],
              responses: {},
            },
          },
          "/cobalt": {
            get: {
              parameters: [
                { name: "dahlia", in: "query", required: true, schema: {} },
                { name: "egret", in: "query", required: true, schema: {} },
              ],
              responses: {},
            },
          },
          "/fennel": {
            get: {
              parameters: [
                { name: "ginger", in: "path", schema: {} },
                { name: "hazel", in: "path", allowEmptyValue: false, schema: {} },
              ],
              responses: {},
            },
          },
          "/iris": {
            get: {
              parameters: [
                { name: "juniper", in: "query", schema: {} },
                { name: "kelp", in: "query", allowEmptyValue: false, schema: {} },
              ],
              responses: {},
            },
          },
          "/lilac": {
            get: {
              parameters: [
                { name: "mango", in: "query", schema: {} },
                { name: "nutmeg", in: "query", allowReserved: false, schema: {} },
              ],
              responses: {},
            },
          },
          "/olive": {
            get: {
              parameters: [
                { name: "peach", in: "path", schema: {} },
                { name: "quince", in: "path", allowReserved: false, schema: {} },
              ],
              responses: {},
            },
          },
          "/radish": { get: { responses: {} } },
          "/sage": { get: { responses: {} } },
          "/vanilla": { get: { parameters: [{ name: "walnut", in: "query", schema: {} }], responses: {} } },
          "/yucca": {
            get: { parameters: [{ name: "zinnia", in: "query", description: "Text 3", schema: {} }], responses: {} },
          },
          "/alder": {
            get: { parameters: [{ name: "bramble", in: "cookie", schema: { type: "string" } }], responses: {} },
          },
          "/clover/{dune}": {
            get: { parameters: [{ name: "dune", in: "path", style: "matrix", schema: {} }], responses: {} },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/deprecated", "remove", "D", 1],
      ["paths/~1birch/get/parameters/0", "add", "A", 1],
      ["paths/~1cedar/get/parameters/0", "add", "N", 1],
      ["paths/~1ember/get/parameters/0/description", "add", "A", 1],
      ["paths/~1garnet/get/parameters/0/allowEmptyValue", "add", "A", 1],
      ["paths/~1garnet/get/parameters/1/allowEmptyValue", "replace", "A", 1],
      ["paths/~1jasper/get/parameters/0/allowEmptyValue", "add", "N", 1],
      ["paths/~1jasper/get/parameters/1/allowEmptyValue", "replace", "N", 1],
      ["paths/~1maple/get/parameters/0/allowReserved", "add", "A", 1],
      ["paths/~1maple/get/parameters/1/allowReserved", "replace", "A", 1],
      ["paths/~1pepper/get/parameters/0/allowReserved", "add", "N", 1],
      ["paths/~1pepper/get/parameters/1/allowReserved", "replace", "N", 1],
      ["paths/~1saffron/get/parameters/0/explode", "replace", "B", 1],
      ["paths/~1saffron/get/parameters/1/explode", "replace", "B", 1],
      ["paths/~1velvet/get/parameters/0/explode", "replace", "B", 1],
      ["paths/~1velvet/get/parameters/1/explode", "replace", "B", 1],
      ["paths/~1zephyr/get/parameters/0/required", "remove", "N", 1],
      ["paths/~1zephyr/get/parameters/1/required", "remove", "N", 1],
      ["paths/~1cobalt/get/parameters/0/required", "add", "B", 1],
      ["paths/~1cobalt/get/parameters/1/required", "add", "B", 1],
      ["paths/~1fennel/get/parameters/0/allowEmptyValue", "remove", "A", 1],
      ["paths/~1fennel/get/parameters/1/allowEmptyValue", "replace", "A", 1],
      ["paths/~1iris/get/parameters/0/allowEmptyValue", "remove", "B", 1],
      ["paths/~1iris/get/parameters/1/allowEmptyValue", "replace", "B", 1],
      ["paths/~1lilac/get/parameters/0/allowReserved", "remove", "B", 1],
      ["paths/~1lilac/get/parameters/1/allowReserved", "replace", "B", 1],
      ["paths/~1olive/get/parameters/0/allowReserved", "remove", "A", 1],
      ["paths/~1olive/get/parameters/1/allowReserved", "replace", "A", 1],
      ["paths/~1radish/get/parameters/0", "remove", "A", 1],
      ["paths/~1sage/get/parameters/0", "remove", "B", 1],
      ["paths/~1vanilla/get/parameters/0/description", "remove", "A", 1],
      ["paths/~1yucca/get/parameters/0/description", "replace", "A", 1],
      ["paths/~1alder/get/parameters/0", "remove", "B", 1],
      ["paths/~1alder/get/parameters/0", "add", "N", 1],
      ["paths/~1clover~1{dune}/get/parameters/0/style", "replace", "B", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-091",
    title: "path item component `Cedar`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3.1 PathItems add-unused-method-in-path-item (3.1-3.1)",
    ],
    notes: ["RC-harness-fragment-wrapping"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { $ref: "#/components/pathItems/Birch" } },
        components: { pathItems: { Birch: { get: {} } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { $ref: "#/components/pathItems/Birch" } },
        components: {
          pathItems: {
            Birch: { get: {} },
            Cedar: {
              post: {
                summary: "Text 2",
                requestBody: {
                  required: true,
                  content: {
                    "application/json": { schema: { type: "object", properties: { name: { type: "string" } } } },
                  },
                },
                responses: { "201": { description: "Text 3" } },
              },
            },
          },
        },
      },
    ],
    expect: [["components/pathItems/Cedar", "add", "U", 1]],
  },
  {
    id: "AD-PARAMETERS-092",
    title: "path item component `Cedar`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3.1 PathItems remove-unused-method-in-path-item (3.1-3.1)",
    ],
    notes: ["RC-harness-fragment-wrapping"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { $ref: "#/components/pathItems/Birch" } },
        components: {
          pathItems: {
            Birch: { get: {} },
            Cedar: {
              post: {
                summary: "Text 2",
                requestBody: {
                  required: true,
                  content: {
                    "application/json": { schema: { type: "object", properties: { name: { type: "string" } } } },
                  },
                },
                responses: { "201": { description: "Text 3" } },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { $ref: "#/components/pathItems/Birch" } },
        components: { pathItems: { Birch: { get: {} } } },
      },
    ],
    expect: [["components/pathItems/Cedar", "remove", "U", 1]],
  },
  {
    id: "AD-PARAMETERS-093",
    title: "OpenAPI version from `3.0.0` to `3.1.0` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3.1 PathItems replace-inline-path-item-to-ref (3.0-3.1)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { $ref: "#/components/pathItems/Birch" } },
        components: {
          pathItems: { Birch: { get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } } } },
        },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["components/pathItems/Birch", "add", "U", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-094",
    title: "path item component `Birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3.1 PathItems replace-inline-path-item-to-ref (3.1-3.1)",
    ],
    notes: ["RC-harness-fragment-wrapping"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { $ref: "#/components/pathItems/Birch" } },
        components: {
          pathItems: { Birch: { get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } } } },
        },
      },
    ],
    expect: [["components/pathItems/Birch", "add", "U", 1]],
  },
  {
    id: "AD-PARAMETERS-095",
    title: "OpenAPI version from `3.1.0` to `3.0.0` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3.1 PathItems replace-ref-path-item-to-inline (3.1-3.0)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { $ref: "#/components/pathItems/Birch" } },
        components: {
          pathItems: { Birch: { get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } } } },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } } } },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["components/pathItems/Birch", "remove", "U", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-096",
    title: "path item component `Birch`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/general-operation-parameters.test.ts::Openapi3.1 PathItems replace-ref-path-item-to-inline (3.1-3.1)",
    ],
    notes: ["RC-harness-fragment-wrapping"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { $ref: "#/components/pathItems/Birch" } },
        components: {
          pathItems: { Birch: { get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } } } },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { get: { summary: "Text 2", responses: { "200": { description: "Text 3" } } } } },
      },
    ],
    expect: [["components/pathItems/Birch", "remove", "U", 1]],
  },
  {
    id: "AD-PARAMETERS-097",
    title: "header parameter `Accept`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add header parameter with name Accept",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: { "/amber": { get: { responses: {} } } },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            get: { parameters: [{ name: "Accept", in: "header", schema: { type: "string" } }], responses: {} },
          },
        },
      },
    ],
    expect: [["paths/~1amber/get/parameters/0", "add", "A", 1]],
  },
  {
    id: "AD-PARAMETERS-098",
    title: "header parameter `Authorization`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add header parameter with name Authorization",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: { "/amber": { get: { responses: {} } } },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            get: { parameters: [{ name: "Authorization", in: "header", schema: { type: "string" } }], responses: {} },
          },
        },
      },
    ],
    expect: [["paths/~1amber/get/parameters/0", "add", "A", 1]],
  },
  {
    id: "AD-PARAMETERS-099",
    title: "no change",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add/remove default values Add allowEmptyValue attribute with default value for parameter",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add/remove default values Add allowReserved attribute with default value for query parameter",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add/remove default values Add default style for cookie parameter",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add/remove default values Add default style for header parameter",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add/remove default values Add default style for query parameter",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add/remove default values Add deprecated attribute with default value for parameter",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add/remove default values Add required attribute with default value for parameter",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add/remove default values Remove allowEmptyValue attribute with default value from parameter",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add/remove default values Remove allowReserved attribute with default value from query parameter",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add/remove default values Remove default style from cookie parameter",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add/remove default values Remove default style from header parameter",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add/remove default values Remove default style from query parameter",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add/remove default values Remove deprecated attribute with default value from parameter",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add/remove default values Remove required attribute with default value from parameter",
      "cmx:compat-suites:test/compatibility-suites/openapi/request.test.ts::Openapi3 Request Add/remove default values Add allowReserved attribute with default value for request body parameter encoding",
      "cmx:compat-suites:test/compatibility-suites/openapi/request.test.ts::Openapi3 Request Add/remove default values Add required attribute with default value for request body",
      "cmx:compat-suites:test/compatibility-suites/openapi/request.test.ts::Openapi3 Request Add/remove default values Remove allowReserved attribute with default value from request body parameter encoding",
      "cmx:compat-suites:test/compatibility-suites/openapi/request.test.ts::Openapi3 Request Add/remove default values Remove required attribute with default value from request body",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Add/remove default values Add allowEmptyValue attribute with default value for header",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Add/remove default values Add allowReserved attribute with default value for header",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Add/remove default values Add allowReserved attribute with default value for response parameter encoding",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Add/remove default values Add deprecated attribute with default value for header",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Add/remove default values Add required attribute with default value for header",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Add/remove default values Remove allowEmptyValue attribute with default value from header",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Add/remove default values Remove allowReserved attribute with default value from header",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Add/remove default values Remove allowReserved attribute with default value from response parameter encoding",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Add/remove default values Remove deprecated attribute with default value from header",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Add/remove default values Remove required attribute with default value from header",
    ],
    docs: [
      { openapi: "3.0.0", info: { title: "Text 1", version: "0.1.0" }, paths: {} },
      { openapi: "3.0.0", info: { title: "Text 1", version: "0.1.0" }, paths: {} },
    ],
    expect: [],
  },
  {
    id: "AD-PARAMETERS-100",
    title: "no change",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add/remove default values Add default style for path parameter",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add/remove default values Remove default style from path parameter",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1.0" },
        paths: { "/amber/{birch}": { post: { responses: {} } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1.0" },
        paths: { "/amber/{birch}": { post: { responses: {} } } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-PARAMETERS-101",
    title: "header parameter `Accept`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Remove header parameter with name Accept",
    ],
    notes: ["RC-conv-reserved-header-params-annotation"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            get: { parameters: [{ name: "Accept", in: "header", schema: { type: "string" } }], responses: {} },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: { "/amber": { get: { responses: {} } } },
      },
    ],
    expect: [["paths/~1amber/get/parameters/0", "remove", "A", 1]],
  },
  {
    id: "AD-PARAMETERS-102",
    title: "header parameter `Authorization`",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Remove header parameter with name Authorization",
    ],
    notes: ["RC-conv-reserved-header-params-annotation"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            get: { parameters: [{ name: "Authorization", in: "header", schema: { type: "string" } }], responses: {} },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: { "/amber": { get: { responses: {} } } },
      },
    ],
    expect: [["paths/~1amber/get/parameters/0", "remove", "A", 1]],
  },
  {
    id: "AD-PARAMETERS-103",
    title: "OpenAPI version from `3.0.0` to `3.1.0` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Reference object. Operation parameters. Description fields in ref object add-overriden-description (3.0-3.1)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: { "/amber": { get: { parameters: [{ $ref: "#/components/parameters/birch" }], responses: {} } } },
        components: { parameters: { birch: { name: "birch", in: "query", description: "Text 2", schema: {} } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            get: { parameters: [{ $ref: "#/components/parameters/birch", description: "Text 3" }], responses: {} },
          },
        },
        components: { parameters: { birch: { name: "birch", in: "query", description: "Text 2", schema: {} } } },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["paths/~1amber/get/parameters/0/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-104",
    title: "annotation (description) of query parameter `birch` from `Text 2` to `Text 3` (+3 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Reference object. Operation parameters. Description fields in ref object add-overriden-description (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Reference object. Operation parameters. Description fields in ref object change-overriden-description (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Reference object. Operation parameters. Description fields in ref object change-referenced-description-when-overridden-exists (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Reference object. Operation parameters. Description fields in ref object remove-overriden-description (3.1-3.1)",
    ],
    notes: ["RC-conv-granularity"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": { get: { parameters: [{ $ref: "#/components/parameters/birch" }] } },
          "/cedar": { get: { parameters: [{ $ref: "#/components/parameters/delta", description: "Text 2" }] } },
          "/ember": { get: { parameters: [{ $ref: "#/components/parameters/fable" }] } },
          "/garnet": { get: { parameters: [{ $ref: "#/components/parameters/harbor", description: "Text 2" }] } },
        },
        components: {
          parameters: {
            birch: { name: "birch", in: "query", description: "Text 2", schema: {} },
            delta: { name: "delta", in: "query", schema: {} },
            fable: { name: "fable", in: "query", description: "Text 2", schema: {} },
            harbor: { name: "harbor", in: "query", description: "Text 3", schema: {} },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": { get: { parameters: [{ $ref: "#/components/parameters/birch", description: "Text 3" }] } },
          "/cedar": { get: { parameters: [{ $ref: "#/components/parameters/delta", description: "Text 3" }] } },
          "/ember": { get: { parameters: [{ $ref: "#/components/parameters/fable" }] } },
          "/garnet": { get: { parameters: [{ $ref: "#/components/parameters/harbor" }] } },
        },
        components: {
          parameters: {
            birch: { name: "birch", in: "query", description: "Text 2", schema: {} },
            delta: { name: "delta", in: "query", schema: {} },
            fable: { name: "fable", in: "query", description: "Text 3", schema: {} },
            harbor: { name: "harbor", in: "query", description: "Text 3", schema: {} },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/parameters/0/description", "replace", "A", 1],
      ["paths/~1cedar/get/parameters/0/description", "replace", "A", 1],
      ["paths/~1garnet/get/parameters/0/description", "replace", "A", 1],
      ["components/parameters/fable/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-PARAMETERS-105",
    title: "OpenAPI version from `3.1.0` to `3.0.0` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Reference object. Operation parameters. Description fields in ref object remove-overriden-description (3.1-3.0)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            get: { parameters: [{ $ref: "#/components/parameters/birch", description: "Text 2" }], responses: {} },
          },
        },
        components: { parameters: { birch: { name: "birch", in: "query", description: "Text 3", schema: {} } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: { "/amber": { get: { parameters: [{ $ref: "#/components/parameters/birch" }], responses: {} } } },
        components: { parameters: { birch: { name: "birch", in: "query", description: "Text 3", schema: {} } } },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["paths/~1amber/get/parameters/0/description", "replace", "A", 1],
    ],
  },
]
