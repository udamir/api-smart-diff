// Adopted cases, headers: 17 asd-authored cases covering 57 original tests of other diff tools
// (compat-suites 12, criteo-comparator 2, libopenapi 2, oasdiff 31, openapitools 10); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-HEADERS-001",
    title: 'API version from `"1.0"` to `"2.0"` (+2 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(added_header)"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/Parameters": { get: { responses: { "200": { description: "Text 2" } } } },
          "/amber/Responses": { get: { responses: { "200": { description: null, headers: { "x-b": {} } } } } },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/Parameters": { get: { responses: { "200": { description: "Text 2", headers: { "x-d": {} } } } } },
          "/amber/Responses": {
            get: { responses: { "200": { description: null, headers: { "x-b": {}, "x-c": {} } } } },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1Parameters/get/responses/200/headers", "add", "N", 1],
      ["paths/~1amber~1Responses/get/responses/200/headers/x-c", "add", "N", 1],
    ],
  },
  {
    id: "AD-HEADERS-002",
    title: 'API version from `"1.0"` to `"2.0"` (+2 more)',
    covers: ["cmx:criteo-comparator:OpenApiSpecificationsCompareTests.cs::CompareOAS(removed_header)"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber/Parameters": { get: { responses: { "200": { description: null, headers: { "x-d": {} } } } } },
          "/amber/Responses": {
            get: { responses: { "200": { description: null, headers: { "x-a": { schema: {} }, "x-c": {} } } } },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/Parameters": { get: { responses: { "200": { description: null, headers: {} } } } },
          "/amber/Responses": {
            get: { responses: { "200": { description: null, headers: { "x-a": { schema: {} } } } } },
          },
        },
      },
    ],
    expect: [
      ["info/version", "replace", "A", 1],
      ["paths/~1amber~1Parameters/get/responses/200/headers/x-d", "remove", "N", 1],
      ["paths/~1amber~1Responses/get/responses/200/headers/x-c", "remove", "N", 1],
    ],
  },
  {
    id: "AD-HEADERS-003",
    title: "`value` of example `amber` of Response 200 header `h` from `Text 3` to `Text 4` (+7 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/header_test.go::TestCompareHeaders_v3_ExamplesModified_WithCustomBreakingRule",
      "cmx:openapitools:ResponseHeaderDiffTest.java::testResponseHeadersDeprecatedChanges",
      "cmx:openapitools:ResponseHeaderDiffTest.java::testResponseHeadersDescriptionChanges",
      "cmx:openapitools:ResponseHeaderDiffTest.java::testResponseHeadersExplodeChanges",
      "cmx:openapitools:ResponseHeaderDiffTest.java::testResponseHeadersRequiredChanges",
    ],
    notes: ["RC-harness-custom-rule-config"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": { description: "Text 2", headers: { h: { examples: { amber: { value: "Text 3" } } } } },
              },
            },
          },
          "/response/headers/deprecated": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "x-header-birch-deprecated": { schema: {} },
                    "x-header-birch-not-deprecated": { deprecated: true, schema: {} },
                  },
                },
              },
            },
          },
          "/response/headers/description": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "x-header-description-cedar": { description: "Text 3", schema: {} },
                    "x-header-description-delta": { schema: {} },
                    "x-header-description-ember": { description: "Text 3", schema: {} },
                  },
                },
              },
            },
          },
          "/response/headers/required": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "x-header-required-cedar": { required: true, schema: {} } },
                },
              },
            },
          },
          "/response/headers/explode": {
            get: {
              responses: {
                "200": { description: "Text 2", headers: { "x-header-explode-cedar": { explode: false, schema: {} } } },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": { description: "Text 2", headers: { h: { examples: { amber: { value: "Text 4" } } } } },
              },
            },
          },
          "/response/headers/deprecated": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "x-header-birch-deprecated": { deprecated: true, schema: {} },
                    "x-header-birch-not-deprecated": { schema: {} },
                  },
                },
              },
            },
          },
          "/response/headers/description": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "x-header-description-cedar": { description: "Text 4", schema: {} },
                    "x-header-description-delta": { description: "Text 5", schema: {} },
                    "x-header-description-ember": { schema: {} },
                  },
                },
              },
            },
          },
          "/response/headers/required": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "x-header-required-cedar": { required: false, schema: {} } },
                },
              },
            },
          },
          "/response/headers/explode": {
            get: {
              responses: {
                "200": { description: "Text 2", headers: { "x-header-explode-cedar": { explode: true, schema: {} } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/get/responses/200/headers/h/examples/amber/value", "replace", "A", 1],
      [
        "paths/~1response~1headers~1deprecated/get/responses/200/headers/x-header-birch-deprecated/deprecated",
        "add",
        "D",
        1,
      ],
      [
        "paths/~1response~1headers~1deprecated/get/responses/200/headers/x-header-birch-not-deprecated/deprecated",
        "remove",
        "D",
        1,
      ],
      [
        "paths/~1response~1headers~1description/get/responses/200/headers/x-header-description-cedar/description",
        "replace",
        "A",
        1,
      ],
      [
        "paths/~1response~1headers~1description/get/responses/200/headers/x-header-description-delta/description",
        "add",
        "A",
        1,
      ],
      [
        "paths/~1response~1headers~1description/get/responses/200/headers/x-header-description-ember/description",
        "remove",
        "A",
        1,
      ],
      [
        "paths/~1response~1headers~1required/get/responses/200/headers/x-header-required-cedar/required",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1response~1headers~1explode/get/responses/200/headers/x-header-explode-cedar/explode",
        "replace",
        "B",
        1,
      ],
    ],
  },
  {
    id: "AD-HEADERS-004",
    title: "example `amber` of Response 200 header `h`",
    covers: ["cmx:libopenapi:what-changed/model/header_test.go::TestCompareHeaders_v3_ExamplesRemoved"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": { description: "Text 2", headers: { h: { examples: { amber: { value: "Text 3" } } } } },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "200": { description: "Text 2", headers: { h: { examples: {} } } } } } } },
      },
    ],
    expect: [["paths/~1x/get/responses/200/headers/h/examples/amber", "remove", "A", 1]],
  },
  {
    id: "AD-HEADERS-005",
    title: "deprecated status to Response 200 header `X-Header-2` (+6 more)",
    covers: [
      "cmx:openapitools:backcompat/HeaderBCTest.java::changedButCompatible",
      "cmx:openapitools:backcompat/HeaderBCTest.java::responseExplodeChanged",
      "cmx:openapitools:backcompat/HeaderBCTest.java::responseRequiredDecreased",
      "cmx:openapitools:backcompat/HeaderBCTest.java::responseRequiredIncreased",
      "cmx:openapitools:backcompat/HeadersBCTest.java::changedButCompatible",
      "cmx:openapitools:backcompat/HeadersBCTest.java::responseDecreased",
    ],
    notes: ["CONV-openapitools-optin-prop-rules"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            get: { responses: { "200": { description: "Text 2", headers: { "X-Header-2": { schema: {} } } } } },
          },
          "/birch": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Header-2": { schema: {} }, "X-Header-4": { schema: {}, explode: true } },
                },
              },
            },
          },
          "/cedar": {
            get: {
              responses: {
                "200": { description: "Text 2", headers: { "X-Header-1": { required: true, schema: {} } } },
              },
            },
          },
          "/delta": {
            get: { responses: { "200": { description: "Text 2", headers: { "X-Header-2": { schema: {} } } } } },
          },
          "/ember": { get: { responses: { "200": { description: "Text 2", headers: {} } } } },
          "/fable": {
            get: {
              responses: {
                "200": { description: "Text 2", headers: { "X-Header-2": { schema: { type: "integer" } } } },
              },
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
              responses: {
                "200": { description: "Text 2", headers: { "X-Header-2": { schema: {}, deprecated: true } } },
              },
            },
          },
          "/birch": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Header-2": { schema: {}, explode: true },
                    "X-Header-4": { schema: {}, explode: false },
                  },
                },
              },
            },
          },
          "/cedar": {
            get: { responses: { "200": { description: "Text 2", headers: { "X-Header-1": { schema: {} } } } } },
          },
          "/delta": {
            get: {
              responses: {
                "200": { description: "Text 2", headers: { "X-Header-2": { schema: {}, required: true } } },
              },
            },
          },
          "/ember": {
            get: {
              responses: {
                "200": { description: "Text 2", headers: { "X-Header-3": { schema: { type: "integer" } } } },
              },
            },
          },
          "/fable": { get: { responses: { "200": { description: "Text 2", headers: {} } } } },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/responses/200/headers/X-Header-2/deprecated", "add", "D", 1],
      ["paths/~1birch/get/responses/200/headers/X-Header-2/explode", "add", "N", 1],
      ["paths/~1birch/get/responses/200/headers/X-Header-4/explode", "replace", "B", 1],
      ["paths/~1cedar/get/responses/200/headers/X-Header-1/required", "remove", "B", 1],
      ["paths/~1delta/get/responses/200/headers/X-Header-2/required", "add", "N", 1],
      ["paths/~1ember/get/responses/200/headers/X-Header-3", "add", "N", 1],
      ["paths/~1fable/get/responses/200/headers/X-Header-2", "remove", "N", 1],
    ],
  },
  {
    id: "AD-HEADERS-006",
    title: "name of header parameter from `X-Cedar` to `x-cedar` (+1 more)",
    covers: [
      "cmx:oasdiff:checker/header_case_test.go::TestHeaderCase_DiffReportsRename",
      "cmx:oasdiff:checker/header_case_test.go::TestHeaderCase_RenameIsNotAChange",
      "cmx:oasdiff:data/cases::headers/header-case-lowercased-specs",
      "cmx:oasdiff:internal/diff_test.go::Test_DiffCaseInsensitiveHeaders#diff:base.yaml->revision.yaml --case-insensitive-headers --fail-on-diff",
      "cmx:oasdiff:internal/diff_test.go::Test_DiffCaseInsensitiveHeaders#summary:base.yaml->revision.yaml --case-insensitive-headers",
      "cmx:oasdiff:internal/diff_test.go::Test_DiffReportsHeaderCase#diff:base.yaml->revision.yaml --fail-on-diff",
      "cmx:oasdiff:internal/diff_test.go::Test_DiffReportsHeaderCase#summary:base.yaml->revision.yaml",
    ],
    notes: ["RC-conv-annotation-only", "RC-harness-cli-options"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "amber" },
        paths: {
          "/birch": {
            parameters: [{ in: "header", name: "X-Cedar", schema: {} }],
            get: {
              parameters: [{ in: "header", name: "X-Cedar" }],
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Delta-Ember": { schema: { type: "integer" }, description: "Text 3" } },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "amber" },
        paths: {
          "/birch": {
            parameters: [{ in: "header", name: "x-cedar", schema: {} }],
            get: {
              parameters: [{ in: "header", name: "x-cedar" }],
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "x-delta-ember": { schema: { type: "integer" }, description: "Text 3" } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1birch/get/parameters/0/name", "replace", "A", 1],
      ["paths/~1birch/get/responses/200/headers", "rename", "A", 1],
    ],
  },
  {
    id: "AD-HEADERS-007",
    title: "headers `X-Fable-Garnet` from Response default (+3 more)",
    covers: [
      "cmx:oasdiff:data/cases::headers/optional-response-header-removed",
      "cmx:oasdiff:data/cases::headers/required-response-header-removed",
      "cmx:oasdiff:data/cases::headers/response-header-became-optional",
      "cmx:oasdiff:data/cases::headers/response-header-maximum-decreased",
      "oasdiff:optional-response-header-removed",
      "oasdiff:required-response-header-removed",
      "oasdiff:response-header-became-optional",
    ],
    docs: [
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/{birch}/{cedar}/delta-ember": {
            get: { responses: { default: { description: "Text 2", headers: { "X-Fable-Garnet": {} } } } },
          },
          "/harbor/{indigo}/{jasper}/kestrel-lagoon": {
            get: {
              responses: { default: { description: "Text 2", headers: { "X-Maple-Nectar": { required: true } } } },
            },
          },
          "/onyx/{pepper}/{quartz}/raven-saffron": {
            get: {
              responses: { default: { description: "Text 2", headers: { "X-Timber-Umber": { required: true } } } },
            },
          },
          "/velvet/{willow}/{yarrow}/zephyr-acorn": {
            get: {
              responses: {
                default: { description: "Text 2", headers: { "X-Basil-Cobalt": { schema: { maximum: 13 } } } },
              },
            },
          },
        },
      },
      {
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/amber/{birch}/{cedar}/delta-ember": { get: { responses: { default: { description: "Text 2" } } } },
          "/harbor/{indigo}/{jasper}/kestrel-lagoon": { get: { responses: { default: { description: "Text 2" } } } },
          "/onyx/{pepper}/{quartz}/raven-saffron": {
            get: { responses: { default: { description: "Text 2", headers: { "X-Timber-Umber": {} } } } },
          },
          "/velvet/{willow}/{yarrow}/zephyr-acorn": {
            get: {
              responses: {
                default: { description: "Text 2", headers: { "X-Basil-Cobalt": { schema: { maximum: 11 } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1{birch}~1{cedar}~1delta-ember/get/responses/default/headers", "remove", "N", 1],
      ["paths/~1harbor~1{indigo}~1{jasper}~1kestrel-lagoon/get/responses/default/headers", "remove", "B", 1],
      [
        "paths/~1onyx~1{pepper}~1{quartz}~1raven-saffron/get/responses/default/headers/X-Timber-Umber/required",
        "remove",
        "B",
        1,
      ],
      [
        "paths/~1velvet~1{willow}~1{yarrow}~1zephyr-acorn/get/responses/default/headers/X-Basil-Cobalt/schema/maximum",
        "replace",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-HEADERS-008",
    title: "headers `X-Jasper-Kestrel` to Response default (+7 more)",
    covers: [
      "cmx:oasdiff:data/cases::headers/response-header-added",
      "cmx:oasdiff:data/cases::headers/response-header-became-not-nullable",
      "cmx:oasdiff:data/cases::headers/response-header-became-nullable",
      "cmx:oasdiff:data/cases::headers/response-header-type-changed-integer-to-number-is-generalized",
      "cmx:oasdiff:data/cases::headers/response-header-type-changed-number-to-integer-is-specialized",
      "cmx:oasdiff:data/cases::headers/response-header-type-changed-string-date-time-to-integer",
      "cmx:oasdiff:data/cases::headers/response-header-type-changed-string-to-integer-is-compatible",
      "oasdiff:response-header-added",
      "oasdiff:response-header-became-not-nullable",
      "oasdiff:response-header-became-nullable",
      "oasdiff:response-header-type-generalized",
      "oasdiff:response-header-type-specialized",
      "oasdiff:response-header-type-changed",
      "oasdiff:response-header-type-compatible",
    ],
    notes: ["RC-conv-serialized-type-strict"],
    docs: [
      {
        components: {
          schemas: {
            "amber-birch": { additionalProperties: true },
            "saffron-timber": { additionalProperties: true },
            "egret-fennel": { additionalProperties: true },
            "peach-quince": { additionalProperties: true },
            "clover-dune": { additionalProperties: true },
            "nettle-oak": { additionalProperties: true },
            "dingo-falcon": { additionalProperties: true },
          },
        },
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/cedar/{delta}/{ember}/fable-garnet": {
            get: {
              parameters: [
                { in: "path", name: "delta", required: true, schema: { enum: ["harbor-indigo"] } },
                { in: "path", name: "ember", required: true, schema: {} },
                { in: "header", name: "amber-birch", schema: { $ref: "#/components/schemas/amber-birch" } },
              ],
              responses: { default: { description: "Text 2" } },
            },
          },
          "/lagoon/{maple}/{nectar}/onyx-pepper": {
            get: {
              parameters: [
                { in: "path", name: "maple", required: true, schema: { enum: ["quartz-raven"] } },
                { in: "path", name: "nectar", required: true, schema: {} },
                { in: "header", name: "saffron-timber", schema: { $ref: "#/components/schemas/saffron-timber" } },
              ],
              responses: {
                default: { description: "Text 2", headers: { "X-Umber-Velvet": { schema: { nullable: true } } } },
              },
            },
          },
          "/willow/{yarrow}/{zephyr}/acorn-basil": {
            get: {
              parameters: [
                { in: "path", name: "yarrow", required: true, schema: { enum: ["cobalt-dahlia"] } },
                { in: "path", name: "zephyr", required: true, schema: {} },
                { in: "header", name: "egret-fennel", schema: { $ref: "#/components/schemas/egret-fennel" } },
              ],
              responses: { default: { description: "Text 2", headers: { "X-Ginger-Hazel": { schema: {} } } } },
            },
          },
          "/iris/{juniper}/{kelp}/lilac-mango": {
            get: {
              parameters: [
                { in: "path", name: "juniper", required: true, schema: { enum: ["nutmeg-olive"] } },
                { in: "path", name: "kelp", required: true, schema: {} },
                { in: "header", name: "peach-quince", schema: { $ref: "#/components/schemas/peach-quince" } },
              ],
              responses: {
                default: { description: "Text 2", headers: { "X-Radish-Sage": { schema: { type: "integer" } } } },
              },
            },
          },
          "/tulip/{vanilla}/{walnut}/yucca-zinnia": {
            get: {
              parameters: [
                { in: "path", name: "vanilla", required: true, schema: { enum: ["alder-bramble"] } },
                { in: "path", name: "walnut", required: true, schema: {} },
                { in: "header", name: "clover-dune", schema: { $ref: "#/components/schemas/clover-dune" } },
              ],
              responses: {
                default: { description: "Text 2", headers: { "X-Elm-Fern": { schema: { type: "number" } } } },
              },
            },
          },
          "/grove/{heath}/{islet}/jade-knoll": {
            get: {
              parameters: [
                { in: "path", name: "heath", required: true, schema: { enum: ["larch-moss"] } },
                { in: "path", name: "islet", required: true, schema: {} },
                { in: "header", name: "nettle-oak", schema: { $ref: "#/components/schemas/nettle-oak" } },
              ],
              responses: {
                default: {
                  description: "Text 2",
                  headers: { "X-Pine-Reed": { schema: { format: "date-time", type: "string" } } },
                },
              },
            },
          },
          "/sorrel/{thistle}/{vine}/wren-aspen": {
            get: {
              parameters: [
                { in: "path", name: "thistle", required: true, schema: { enum: ["badger-comet"] } },
                { in: "path", name: "vine", required: true, schema: {} },
                { in: "header", name: "dingo-falcon", schema: { $ref: "#/components/schemas/dingo-falcon" } },
              ],
              responses: {
                default: { description: "Text 2", headers: { "X-Gecko-Heron": { schema: { type: "string" } } } },
              },
            },
          },
        },
      },
      {
        components: {
          schemas: {
            "amber-birch": { additionalProperties: true },
            "saffron-timber": { additionalProperties: true },
            "egret-fennel": { additionalProperties: true },
            "peach-quince": { additionalProperties: true },
            "clover-dune": { additionalProperties: true },
            "nettle-oak": { additionalProperties: true },
            "dingo-falcon": { additionalProperties: true },
          },
        },
        info: { title: "Text 1", version: "1.0.0" },
        openapi: "3.0.3",
        paths: {
          "/cedar/{delta}/{ember}/fable-garnet": {
            get: {
              parameters: [
                { in: "path", name: "delta", required: true, schema: { enum: ["harbor-indigo"] } },
                { in: "path", name: "ember", required: true, schema: {} },
                { in: "header", name: "amber-birch", schema: { $ref: "#/components/schemas/amber-birch" } },
              ],
              responses: {
                default: {
                  description: "Text 2",
                  headers: { "X-Jasper-Kestrel": { description: "Text 3", schema: { type: "integer" } } },
                },
              },
            },
          },
          "/lagoon/{maple}/{nectar}/onyx-pepper": {
            get: {
              parameters: [
                { in: "path", name: "maple", required: true, schema: { enum: ["quartz-raven"] } },
                { in: "path", name: "nectar", required: true, schema: {} },
                { in: "header", name: "saffron-timber", schema: { $ref: "#/components/schemas/saffron-timber" } },
              ],
              responses: { default: { description: "Text 2", headers: { "X-Umber-Velvet": { schema: {} } } } },
            },
          },
          "/willow/{yarrow}/{zephyr}/acorn-basil": {
            get: {
              parameters: [
                { in: "path", name: "yarrow", required: true, schema: { enum: ["cobalt-dahlia"] } },
                { in: "path", name: "zephyr", required: true, schema: {} },
                { in: "header", name: "egret-fennel", schema: { $ref: "#/components/schemas/egret-fennel" } },
              ],
              responses: {
                default: { description: "Text 2", headers: { "X-Ginger-Hazel": { schema: { nullable: true } } } },
              },
            },
          },
          "/iris/{juniper}/{kelp}/lilac-mango": {
            get: {
              parameters: [
                { in: "path", name: "juniper", required: true, schema: { enum: ["nutmeg-olive"] } },
                { in: "path", name: "kelp", required: true, schema: {} },
                { in: "header", name: "peach-quince", schema: { $ref: "#/components/schemas/peach-quince" } },
              ],
              responses: {
                default: { description: "Text 2", headers: { "X-Radish-Sage": { schema: { type: "number" } } } },
              },
            },
          },
          "/tulip/{vanilla}/{walnut}/yucca-zinnia": {
            get: {
              parameters: [
                { in: "path", name: "vanilla", required: true, schema: { enum: ["alder-bramble"] } },
                { in: "path", name: "walnut", required: true, schema: {} },
                { in: "header", name: "clover-dune", schema: { $ref: "#/components/schemas/clover-dune" } },
              ],
              responses: {
                default: { description: "Text 2", headers: { "X-Elm-Fern": { schema: { type: "integer" } } } },
              },
            },
          },
          "/grove/{heath}/{islet}/jade-knoll": {
            get: {
              parameters: [
                { in: "path", name: "heath", required: true, schema: { enum: ["larch-moss"] } },
                { in: "path", name: "islet", required: true, schema: {} },
                { in: "header", name: "nettle-oak", schema: { $ref: "#/components/schemas/nettle-oak" } },
              ],
              responses: {
                default: { description: "Text 2", headers: { "X-Pine-Reed": { schema: { type: "integer" } } } },
              },
            },
          },
          "/sorrel/{thistle}/{vine}/wren-aspen": {
            get: {
              parameters: [
                { in: "path", name: "thistle", required: true, schema: { enum: ["badger-comet"] } },
                { in: "path", name: "vine", required: true, schema: {} },
                { in: "header", name: "dingo-falcon", schema: { $ref: "#/components/schemas/dingo-falcon" } },
              ],
              responses: {
                default: { description: "Text 2", headers: { "X-Gecko-Heron": { schema: { type: "integer" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1cedar~1{delta}~1{ember}~1fable-garnet/get/responses/default/headers", "add", "N", 1],
      [
        "paths/~1lagoon~1{maple}~1{nectar}~1onyx-pepper/get/responses/default/headers/X-Umber-Velvet/schema/nullable",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1willow~1{yarrow}~1{zephyr}~1acorn-basil/get/responses/default/headers/X-Ginger-Hazel/schema/nullable",
        "add",
        "B",
        1,
      ],
      [
        "paths/~1iris~1{juniper}~1{kelp}~1lilac-mango/get/responses/default/headers/X-Radish-Sage/schema/type",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1tulip~1{vanilla}~1{walnut}~1yucca-zinnia/get/responses/default/headers/X-Elm-Fern/schema/type",
        "replace",
        "N",
        1,
      ],
      [
        "paths/~1grove~1{heath}~1{islet}~1jade-knoll/get/responses/default/headers/X-Pine-Reed/schema/format",
        "remove",
        "B",
        1,
      ],
      [
        "paths/~1grove~1{heath}~1{islet}~1jade-knoll/get/responses/default/headers/X-Pine-Reed/schema/type",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1sorrel~1{thistle}~1{vine}~1wren-aspen/get/responses/default/headers/X-Gecko-Heron/schema/type",
        "replace",
        "B",
        1,
      ],
    ],
  },
  {
    id: "AD-HEADERS-009",
    title: "Response 200 header `X-Birch` (+5 more)",
    covers: [
      "cmx:oasdiff:data/cases::headers/response-header-removed-deprecation",
      "oasdiff:optional-response-header-removed",
      "oasdiff:required-response-header-removed",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Birch": { required: true, schema: { type: "string" } },
                    "X-Cedar-Delta": { required: true, schema: { type: "string" }, deprecated: true },
                    "X-Ember-Delta": {
                      required: true,
                      schema: { type: "string" },
                      deprecated: true,
                      "x-delta": "9999-08-10",
                    },
                    "X-Fable-Delta": {
                      required: true,
                      schema: { type: "string" },
                      deprecated: true,
                      "x-delta": "2020-01-01",
                    },
                    "X-Garnet-Delta": {
                      required: true,
                      schema: { type: "string" },
                      deprecated: true,
                      "x-delta": "harbor",
                    },
                    "X-Indigo": { schema: { type: "string" }, deprecated: true, "x-delta": "9999-08-10" },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber": { get: { responses: { "200": { description: "Text 2", headers: {} } } } } },
      },
    ],
    expect: [
      ["paths/~1amber/get/responses/200/headers/X-Birch", "remove", "B", 1],
      ["paths/~1amber/get/responses/200/headers/X-Cedar-Delta", "remove", "B", 1],
      ["paths/~1amber/get/responses/200/headers/X-Ember-Delta", "remove", "B", 1],
      ["paths/~1amber/get/responses/200/headers/X-Fable-Delta", "remove", "B", 1],
      ["paths/~1amber/get/responses/200/headers/X-Garnet-Delta", "remove", "B", 1],
      ["paths/~1amber/get/responses/200/headers/X-Indigo", "remove", "N", 1],
    ],
  },
  {
    id: "AD-HEADERS-010",
    title: "possible values `CEDAR`, `DELTA`, `EMBER` to `name` in header parameter `birch`",
    covers: [
      "cmx:oasdiff:data/cases::properties/req-parameter-header-property-became-enum",
      "oasdiff:request-header-property-became-enum",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1" },
        paths: {
          "/amber/{birch}": {
            get: { parameters: [{ in: "header", name: "birch", schema: { properties: { name: {} } } }], responses: {} },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "0.1" },
        paths: {
          "/amber/{birch}": {
            get: {
              parameters: [
                {
                  in: "header",
                  name: "birch",
                  schema: { properties: { name: { enum: ["CEDAR", "DELTA", "EMBER"] } } },
                },
              ],
              responses: {},
            },
          },
        },
      },
    ],
    expect: [["paths/~1amber~1{birch}/get/parameters/0/schema/properties/name/enum", "add", "B", 1]],
  },
  {
    id: "AD-HEADERS-011",
    title: "required status to `amber.id` in header parameter `X-Options` (+2 more)",
    covers: [
      "cmx:oasdiff:data/cases::shared-schema/request-header-property-became-required-in-a-shared-schema-lists-the-other-property",
      "oasdiff:request-header-property-became-required",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/example": {
            post: {
              parameters: [
                {
                  name: "X-Options",
                  in: "header",
                  schema: {
                    properties: {
                      amber: { $ref: "#/components/schemas/Birch" },
                      cedar: { $ref: "#/components/schemas/Birch" },
                    },
                  },
                },
              ],
              responses: {},
            },
          },
        },
        components: { schemas: { Birch: {} } },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/example": {
            post: {
              parameters: [
                {
                  name: "X-Options",
                  in: "header",
                  schema: {
                    properties: {
                      amber: { $ref: "#/components/schemas/Birch" },
                      cedar: { $ref: "#/components/schemas/Birch" },
                    },
                  },
                },
              ],
              responses: {},
            },
          },
        },
        components: { schemas: { Birch: { required: ["id"] } } },
      },
    ],
    expect: [
      ["paths/~1example/post/parameters/0/schema/properties/amber/required/0", "add", "B", 1],
      ["paths/~1example/post/parameters/0/schema/properties/cedar/required/0", "add", "B", 1],
      ["components/schemas/Birch/required/0", "add", "B", 1],
    ],
  },
  {
    id: "AD-HEADERS-012",
    title: "no change",
    covers: ["cmx:oasdiff:diff/diff_test.go::TestDiff_DifferentComponentSameHeader"],
    docs: [
      { openapi: "3.0.3", components: { headers: { amber: { schema: { enum: ["birch"] } } } } },
      { openapi: "3.0.3", components: { headers: { amber: { schema: { enum: ["birch"] } } } } },
    ],
    expect: [],
  },
  {
    id: "AD-HEADERS-013",
    title: "document metadata (info.contact) (+46 more)",
    covers: [
      "cmx:oasdiff:diff/diff_test.go::TestHeaderAdded",
      "cmx:oasdiff:diff/diff_test.go::TestHeaderModifiedContent",
      "cmx:oasdiff:diff/diff_test.go::TestHeaderModifiedSchema",
      "cmx:oasdiff:diff/diff_test.go::TestResponseContentModified",
      "cmx:oasdiff:diff/diff_test.go::TestSchemaDiff_DeletedSchemas",
      "cmx:oasdiff:diff/diff_test.go::TestSchemaDiff_MediaTypeAdded",
      "cmx:oasdiff:diff/diff_test.go::TestSchemaDiff_MediaType_MultiEntries",
      "cmx:oasdiff:diff/diff_test.go::TestSchemaDiff_ModifiedSchemasNewNil",
      "cmx:oasdiff:diff/diff_test.go::TestSchemaDiff_RequiredDeleted",
    ],
    notes: ["RC-harness-diff-report-structure"],
    docs: [
      {
        info: {
          title: "Text 1",
          version: "1.0.1",
          contact: { email: "amber@birch.cedar", url: "www.birch.cedar" },
          license: { name: "delta" },
        },
        openapi: "3.0.3",
        paths: {
          "/ember/{fable}/{garnet}/harbor/security-indigo": {
            get: {
              parameters: [
                { in: "query", name: "jasper", content: { "application/json": { schema: { required: ["type"] } } } },
                { in: "header", name: "user", schema: { type: "string" } },
                { in: "cookie", name: "Text 17", content: { "application/json": { schema: { type: "string" } } } },
                { in: "query", name: "lagoon", schema: {} },
                { in: "query", name: "maple", schema: {} },
                { in: "path", name: "fable", required: true, schema: {} },
                { in: "path", name: "garnet", required: true, schema: {} },
              ],
              responses: {
                "201": { description: "Text 2", content: { "application/xml": { schema: { type: "object" } } } },
                default: { description: "Text 3" },
              },
            },
          },
          "/ember/{fable}/{garnet}/nectar-onyx": {
            get: {
              parameters: [
                { in: "header", name: "X-Pepper-Name", schema: {} },
                { in: "path", name: "fable", required: true, schema: { enum: ["quartz-raven"] } },
                { in: "path", name: "garnet", required: true, schema: {} },
              ],
              responses: { default: { description: "Text 3" } },
              servers: [
                {
                  url: "https://www.saffron.cedar",
                  description: "2",
                  variables: { name: { default: "timber", enum: ["timber", "umber"] }, title: { default: "velvet" } },
                  "x-kestrel": null,
                },
              ],
            },
          },
        },
        components: {
          schemas: {
            willow: {
              additionalProperties: false,
              properties: {
                email: {
                  description: "Text 4",
                  example: "yarrow.zephyr@acorn.cedar",
                  format: "email",
                  pattern:
                    "^(?:[a-basil-COBALT-9.!#$%&'*+\\/=?^_`{|}~-]+@[a-basil-COBALT-9](?:[a-basil-COBALT-9-]{0,61}[a-basil-COBALT-9])?(?:\\.[a-basil-COBALT-9](?:[a-basil-COBALT-9-]{0,61}[a-basil-COBALT-9])?)*)$",
                  type: "string",
                },
              },
              type: "object",
            },
            "dahlia-egret": { additionalProperties: false },
            fennel: { additionalProperties: false },
          },
          responses: { default: { description: "Text 3" } },
          headers: {
            "Text 17": { schema: { $ref: "#/components/schemas/dahlia-egret" } },
            ginger: { content: { "application/json": { schema: { type: "string" } } } },
          },
          securitySchemes: {
            Hazel: {
              type: "oauth2",
              flows: {
                implicit: {
                  authorizationUrl: "https://example.cedar/ember/iris/juniper",
                  scopes: { "kelp:lilac": "Text 5", 'mango:lilac"': "Text 6" },
                },
              },
            },
          },
        },
      },
      {
        info: { title: "Text 3", version: "1.0.0" },
        openapi: "3.0.3",
        "x-nutmeg-kestrel": null,
        "x-nutmeg-olive": "peach",
        externalDocs: { url: "https://birch.cedar" },
        tags: [
          { name: "security", description: "Text 7", "x-nutmeg-kestrel": null },
          { name: "quince", description: "Radish" },
        ],
        servers: [{ url: "birch.cedar", "x-nutmeg-kestrel": null }],
        security: [{ sage: [] }],
        paths: {
          "/ember/{fable}/{garnet}/harbor/security-indigo": {
            "x-nutmeg-kestrel": null,
            parameters: [{ in: "path", name: "fable", required: true, schema: {} }],
            get: {
              operationId: "Tulip",
              "x-nutmeg-kestrel": null,
              "x-vanilla": true,
              tags: ["security"],
              parameters: [
                {
                  in: "query",
                  name: "jasper",
                  "x-nutmeg-kestrel": null,
                  content: { "application/json": { "x-nutmeg-kestrel": null, schema: {} } },
                },
                {
                  in: "header",
                  name: "user",
                  content: {
                    "application/json": { schema: { type: "object", properties: { name: { type: "string" } } } },
                  },
                },
                { in: "cookie", name: "Text 17", content: { "application/json": { schema: { type: "object" } } } },
                {
                  in: "query",
                  name: "lagoon",
                  examples: { "0": { value: "quince" } },
                  schema: { "x-nutmeg-kestrel": null },
                },
                { in: "query", name: "maple", schema: { maxLength: 29 } },
                { in: "path", name: "fable", required: true, schema: {} },
                { in: "path", name: "garnet", required: true, schema: {} },
              ],
              responses: {
                "200": { description: "Text 8" },
                "201": { description: "Text 2", content: { "application/xml": { schema: { type: "string" } } } },
                "400": { description: "Text 9", content: { "application/json": { schema: { type: "string" } } } },
              },
            },
          },
          "/ember/{fable}/{garnet}/nectar-onyx": {
            get: {
              parameters: [
                { in: "header", name: "X-Pepper-Name", schema: {} },
                { in: "path", name: "fable", required: true, schema: { enum: ["quartz-raven"] } },
                { in: "path", name: "garnet", required: true, schema: {} },
                { in: "header", name: "dahlia-egret", schema: { $ref: "#/components/schemas/dahlia-egret" } },
              ],
              responses: {
                default: {
                  description: "Text 1",
                  headers: { "X-Walnut-Yucca": { schema: { type: "Text 15" }, description: "Text 10" } },
                },
              },
              servers: [],
            },
          },
          "/subscribe": {
            post: {
              summary: "Text 11",
              callbacks: {
                zinnia: {
                  alder: {
                    post: {
                      requestBody: {
                        required: true,
                        content: {
                          "application/json": {
                            schema: {
                              type: "object",
                              properties: { message: { type: "number", example: "Text 12" } },
                              required: ["message"],
                            },
                            encoding: {
                              bramble: { contentType: "Text 13", style: "spaceDelimited" },
                              clover: {
                                contentType: "Text 14",
                                headers: { i: { schema: { type: "Text 15" }, description: "Text 15" } },
                              },
                            },
                          },
                        },
                      },
                      responses: {
                        "200": {
                          description: "Text 16",
                          links: {
                            "Text 17": { operationId: "quince", description: "Text 17" },
                            dune: { operationId: "quince", description: "Text 17" },
                            olive: { operationId: "Tulip" },
                          },
                        },
                      },
                    },
                  },
                  elm: {
                    post: {
                      requestBody: { required: true, content: { "application/json": { schema: { type: "object" } } } },
                      responses: { "200": { description: "Text 16" } },
                    },
                  },
                },
              },
              responses: { default: { description: "Text 3" } },
            },
          },
          "/fern": {
            post: {
              security: [{ sage: [] }, { Iris: [] }],
              summary: "Text 11",
              responses: { default: { description: "Text 3" } },
            },
          },
        },
        components: {
          schemas: { "dahlia-egret": { additionalProperties: true }, fennel: {} },
          parameters: {
            "dahlia-egret": {
              name: "dahlia-egret",
              in: "header",
              schema: { $ref: "#/components/schemas/dahlia-egret" },
            },
          },
          headers: {
            "Text 17": { schema: { $ref: "#/components/schemas/dahlia-egret" } },
            grove: { schema: { $ref: "#/components/schemas/dahlia-egret" } },
            ginger: { content: { "application/json": { schema: { type: "object" } } } },
          },
          requestBodies: {
            quince: {
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    discriminator: { propertyName: "heath" },
                    properties: {
                      heath: { type: "string" },
                      islet: { type: "string" },
                      jade: { type: "number" },
                      time: { type: "Text 15" },
                      knoll: { type: "object" },
                    },
                  },
                },
              },
            },
          },
          securitySchemes: {
            Hazel: { type: "http", scheme: "bearer" },
            Iris: {
              "x-nutmeg-kestrel": null,
              type: "oauth2",
              flows: {
                authorizationCode: {
                  authorizationUrl: "https://birch.larch/pepper",
                  tokenUrl: "https://birch.larch/maple",
                  scopes: { moss: "Text 18", nettle: "Text 19" },
                },
              },
            },
          },
          responses: { "Text 8": { description: "Text 20" } },
        },
      },
    ],
    expect: [
      ["info/contact", "remove", "A", 1],
      ["info/license", "remove", "A", 1],
      ["info/title", "replace", "A", 1],
      ["info/version", "replace", "A", 1],
      [
        "paths/~1ember~1{fable}~1{garnet}~1harbor~1security-indigo/get/parameters/0/content/application~1json/schema/required/0",
        "remove",
        "N",
        1,
      ],
      [
        "paths/~1ember~1{fable}~1{garnet}~1harbor~1security-indigo/get/parameters/0/content/application~1json/x-nutmeg-kestrel",
        "add",
        "A",
        1,
      ],
      ["paths/~1ember~1{fable}~1{garnet}~1harbor~1security-indigo/get/parameters/0/x-nutmeg-kestrel", "add", "A", 1],
      ["paths/~1ember~1{fable}~1{garnet}~1harbor~1security-indigo/get/parameters/1/schema", "remove", "B", 1],
      ["paths/~1ember~1{fable}~1{garnet}~1harbor~1security-indigo/get/parameters/1/content", "add", "N", 1],
      [
        "paths/~1ember~1{fable}~1{garnet}~1harbor~1security-indigo/get/parameters/2/content/application~1json/schema/type",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1ember~1{fable}~1{garnet}~1harbor~1security-indigo/get/parameters/3/schema/x-nutmeg-kestrel",
        "add",
        "A",
        1,
      ],
      ["paths/~1ember~1{fable}~1{garnet}~1harbor~1security-indigo/get/parameters/3/examples", "add", "A", 1],
      ["paths/~1ember~1{fable}~1{garnet}~1harbor~1security-indigo/get/parameters/4/schema/maxLength", "add", "B", 1],
      ["paths/~1ember~1{fable}~1{garnet}~1harbor~1security-indigo/get/responses/default", "remove", "N", 1],
      [
        "paths/~1ember~1{fable}~1{garnet}~1harbor~1security-indigo/get/responses/201/content/application~1xml/schema/type",
        "replace",
        "B",
        1,
      ],
      ["paths/~1ember~1{fable}~1{garnet}~1harbor~1security-indigo/get/responses/200", "add", "N", 1],
      ["paths/~1ember~1{fable}~1{garnet}~1harbor~1security-indigo/get/responses/400", "add", "N", 1],
      ["paths/~1ember~1{fable}~1{garnet}~1harbor~1security-indigo/get/tags/0", "add", "A", 1],
      ["paths/~1ember~1{fable}~1{garnet}~1harbor~1security-indigo/get/operationId", "add", "A", 1],
      ["paths/~1ember~1{fable}~1{garnet}~1harbor~1security-indigo/get/x-nutmeg-kestrel", "add", "A", 1],
      ["paths/~1ember~1{fable}~1{garnet}~1harbor~1security-indigo/get/x-vanilla", "add", "A", 1],
      ["paths/~1ember~1{fable}~1{garnet}~1harbor~1security-indigo/x-nutmeg-kestrel", "add", "A", 1],
      ["paths/~1ember~1{fable}~1{garnet}~1nectar-onyx/get/parameters/3", "add", "N", 1],
      ["paths/~1ember~1{fable}~1{garnet}~1nectar-onyx/get/responses/default/description", "replace", "A", 1],
      ["paths/~1ember~1{fable}~1{garnet}~1nectar-onyx/get/responses/default/headers", "add", "N", 1],
      ["paths/~1ember~1{fable}~1{garnet}~1nectar-onyx/get/servers/0", "remove", "A", 1],
      ["paths/~1subscribe/post", "add", "N", 1],
      ["paths/~1fern/post", "add", "N", 1],
      ["components/schemas/willow", "remove", "U", 1],
      ["components/schemas/dahlia-egret/additionalProperties", "replace", "N", 1],
      ["components/schemas/fennel/additionalProperties", "remove", "U", 1],
      ["components/responses/default", "remove", "U", 1],
      ["components/responses/Text 8", "add", "U", 1],
      ["components/headers/ginger/content/application~1json/schema/type", "replace", "U", 1],
      ["components/headers/grove", "add", "U", 1],
      ["components/securitySchemes/Hazel/flows", "remove", "U", 1],
      ["components/securitySchemes/Hazel/type", "replace", "U", 1],
      ["components/securitySchemes/Hazel/scheme", "add", "U", 1],
      ["components/securitySchemes/Iris", "add", "N", 1],
      ["components/parameters/dahlia-egret", "add", "U", 1],
      ["components/requestBodies/quince", "add", "U", 1],
      ["x-nutmeg-kestrel", "add", "A", 1],
      ["x-nutmeg-olive", "add", "A", 1],
      ["externalDocs", "add", "A", 1],
      ["tags", "add", "A", 1],
      ["servers", "add", "A", 1],
      ["security", "add", "B", 1],
    ],
  },
  {
    id: "AD-HEADERS-014",
    title: "OpenAPI version from `3.0.0` to `3.1.0` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/headers.test.ts::Reference object. Headers. Description fields in ref object add-overriden-description (3.0-3.1)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Birch-Cedar": { $ref: "#/components/headers/X-Birch-Cedar" } },
                },
              },
            },
          },
        },
        components: { headers: { "X-Birch-Cedar": { description: "Text 3", schema: {} } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Birch-Cedar": { $ref: "#/components/headers/X-Birch-Cedar", description: "Text 4" } },
                },
              },
            },
          },
        },
        components: { headers: { "X-Birch-Cedar": { description: "Text 3", schema: {} } } },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["paths/~1amber/get/responses/200/headers/X-Birch-Cedar/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-HEADERS-015",
    title: "annotation (description) of Response 200 header `X-Birch-Cedar` from `Text 3` to `Text 4` (+3 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/headers.test.ts::Reference object. Headers. Description fields in ref object add-overriden-description (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/headers.test.ts::Reference object. Headers. Description fields in ref object change-overriden-description (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/headers.test.ts::Reference object. Headers. Description fields in ref object change-referenced-description-when-overridden-exists (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/headers.test.ts::Reference object. Headers. Description fields in ref object remove-overriden-description (3.1-3.1)",
    ],
    notes: ["RC-conv-granularity"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Birch-Cedar": { $ref: "#/components/headers/X-Birch-Cedar" } },
                },
              },
            },
          },
          "/delta": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Ember-Fable": { $ref: "#/components/headers/X-Ember-Fable", description: "Text 3" } },
                },
              },
            },
          },
          "/garnet": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Harbor-Indigo": { $ref: "#/components/headers/X-Harbor-Indigo", description: "Text 3" },
                  },
                },
              },
            },
          },
          "/jasper": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Kestrel-Lagoon": { $ref: "#/components/headers/X-Kestrel-Lagoon", description: "Text 3" },
                  },
                },
              },
            },
          },
        },
        components: {
          headers: {
            "X-Birch-Cedar": { description: "Text 3", schema: {} },
            "X-Ember-Fable": { schema: {} },
            "X-Harbor-Indigo": { description: "Text 4", schema: {} },
            "X-Kestrel-Lagoon": { description: "Text 4", schema: {} },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Birch-Cedar": { $ref: "#/components/headers/X-Birch-Cedar", description: "Text 4" } },
                },
              },
            },
          },
          "/delta": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Ember-Fable": { $ref: "#/components/headers/X-Ember-Fable", description: "Text 4" } },
                },
              },
            },
          },
          "/garnet": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: {
                    "X-Harbor-Indigo": { $ref: "#/components/headers/X-Harbor-Indigo", description: "Text 3" },
                  },
                },
              },
            },
          },
          "/jasper": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Kestrel-Lagoon": { $ref: "#/components/headers/X-Kestrel-Lagoon" } },
                },
              },
            },
          },
        },
        components: {
          headers: {
            "X-Birch-Cedar": { description: "Text 3", schema: {} },
            "X-Ember-Fable": { schema: {} },
            "X-Harbor-Indigo": { description: "Text 5", schema: {} },
            "X-Kestrel-Lagoon": { description: "Text 4", schema: {} },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/responses/200/headers/X-Birch-Cedar/description", "replace", "A", 1],
      ["paths/~1delta/get/responses/200/headers/X-Ember-Fable/description", "replace", "A", 1],
      ["paths/~1jasper/get/responses/200/headers/X-Kestrel-Lagoon/description", "replace", "A", 1],
      ["components/headers/X-Harbor-Indigo/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-HEADERS-016",
    title: "OpenAPI version from `3.1.0` to `3.0.0` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/headers.test.ts::Reference object. Headers. Description fields in ref object remove-overriden-description (3.1-3.0)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Birch-Cedar": { $ref: "#/components/headers/X-Birch-Cedar", description: "Text 3" } },
                },
              },
            },
          },
        },
        components: { headers: { "X-Birch-Cedar": { description: "Text 4", schema: {} } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Birch-Cedar": { $ref: "#/components/headers/X-Birch-Cedar" } },
                },
              },
            },
          },
        },
        components: { headers: { "X-Birch-Cedar": { description: "Text 4", schema: {} } } },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["paths/~1amber/get/responses/200/headers/X-Birch-Cedar/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-HEADERS-017",
    title: "annotation (description) `Text 3` to Response 200 header `X-Birch-Cedar-Cedar` (+6 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Add header description",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Add response header",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Remove header description",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Remove response header",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Update header description",
      "cmx:compat-suites:test/compatibility-suites/openapi/response.test.ts::Openapi3 Response Update header name",
    ],
    notes: ["RC-conv-schema-convention"],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            get: {
              responses: { "200": { description: "Text 2", headers: { "X-Birch-Cedar-Cedar": { schema: {} } } } },
            },
          },
          "/delta": { get: { responses: { "200": { description: "Text 2" } } } },
          "/garnet": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Harbor-Indigo-Indigo": { description: "Text 3", schema: {} } },
                },
              },
            },
          },
          "/jasper": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Kestrel-Lagoon-Lagoon": { schema: { type: "integer" } } },
                },
              },
            },
          },
          "/maple": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Nectar-Onyx-Onyx": { description: "Text 3", schema: {} } },
                },
              },
            },
          },
          "/pepper": {
            get: {
              responses: {
                "200": { description: "Text 2", headers: { "X-Quartz-Raven-Raven": { schema: { type: "integer" } } } },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Birch-Cedar-Cedar": { description: "Text 3", schema: {} } },
                },
              },
            },
          },
          "/delta": {
            get: {
              responses: {
                "200": { description: "Text 2", headers: { "X-Ember-Fable-Fable": { schema: { type: "integer" } } } },
              },
            },
          },
          "/garnet": {
            get: {
              responses: { "200": { description: "Text 2", headers: { "X-Harbor-Indigo-Indigo": { schema: {} } } } },
            },
          },
          "/jasper": { get: { responses: { "200": { description: "Text 2" } } } },
          "/maple": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Nectar-Onyx-Onyx": { description: "Text 4", schema: {} } },
                },
              },
            },
          },
          "/pepper": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "X-Quartz-Raven-Saffron": { schema: { type: "integer" } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/responses/200/headers/X-Birch-Cedar-Cedar/description", "add", "A", 1],
      ["paths/~1delta/get/responses/200/headers", "add", "N", 1],
      ["paths/~1garnet/get/responses/200/headers/X-Harbor-Indigo-Indigo/description", "remove", "A", 1],
      ["paths/~1jasper/get/responses/200/headers", "remove", "N", 1],
      ["paths/~1maple/get/responses/200/headers/X-Nectar-Onyx-Onyx/description", "replace", "A", 1],
      ["paths/~1pepper/get/responses/200/headers/X-Quartz-Raven-Raven", "remove", "N", 1],
      ["paths/~1pepper/get/responses/200/headers/X-Quartz-Raven-Saffron", "add", "N", 1],
    ],
  },
]
