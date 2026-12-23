// Adopted cases, links-examples: 52 asd-authored cases covering 113 original tests of other diff tools
// (compat-suites 66, libopenapi 42, openapitools 5); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-LINKS-EXAMPLES-001",
    title: "`value` of example `amber` in Request Body content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/document_test.go::TestCompareDocuments_OpenAPIExampleMapChanges"],
    docs: [
      {
        openapi: "3.0.0",
        paths: {
          "/": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    examples: { amber: { value: { birch: { cedar: { date: "2020-01-01T00:00:00.000Z" } } } } },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        paths: {
          "/": {
            post: {
              requestBody: {
                content: {
                  "application/json": { examples: { amber: { value: { birch: { cedar: { date: "2020-01-04" } } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1/post/requestBody/content/application~1json/examples/amber/value", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-002",
    title: "no change",
    covers: [
      "cmx:libopenapi:what-changed/model/document_test.go::TestCompareDocuments_OpenAPIExampleNoExampleMapChanges",
    ],
    docs: [
      { openapi: "3.0.0", paths: {} },
      { openapi: "3.0.0", paths: {} },
    ],
    expect: [],
  },
  {
    id: "AD-LINKS-EXAMPLES-003",
    title: "example component `amber`",
    covers: ["cmx:libopenapi:what-changed/model/document_test.go::TestCompareDocuments_OpenAPI_ModifyExamples"],
    docs: [
      { openapi: 3.1, components: { examples: {} } },
      { openapi: 3.1, components: { examples: { amber: { value: "birch" } } } },
    ],
    expect: [["components/examples/amber", "add", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-004",
    title: "`dataValue` to example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_DataValueAdded"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: { "200": { description: "Text 2", content: { "application/json": { examples: { e: {} } } } } },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: { name: "Text 3", amber: 30 } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/dataValue", "add", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-005",
    title: "`value` of example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_Date"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { value: { date: "2022-12-29T00:00:00.000Z" } } } } },
                },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { value: { date: "2022-12-29" } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/value", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-006",
    title: "extension `x-amber` to Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_ExtensionAdded"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: { "200": { description: "Text 2", content: { "application/json": { examples: { e: {} } } } } },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { "x-amber": "Text 3" } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/x-amber", "add", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-007",
    title: "`serializedValue` `Text 3` to example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_SerializedValueAdded"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: { "200": { description: "Text 2", content: { "application/json": { examples: { e: {} } } } } },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { serializedValue: "Text 3" } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/serializedValue", "add", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-008",
    title: "`value` of example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#1"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { value: { amber: 11, birch: 21 } } } } },
                },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { value: { amber: 10, birch: 20 } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/value", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-009",
    title: "`value` to example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#11"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: { "200": { description: "Text 2", content: { "application/json": { examples: { e: {} } } } } },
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
                "200": { description: "Text 2", content: { "application/json": { examples: { e: { value: {} } } } } },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/value", "add", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-010",
    title: "`value` from example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#12"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { examples: { e: { value: {} } } } } },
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
              responses: { "200": { description: "Text 2", content: { "application/json": { examples: { e: {} } } } } },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/value", "remove", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-011",
    title: "`dataValue` of example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#13"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: { amber: 11, birch: 21 } } } } },
                },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: { amber: 10, birch: 20 } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/dataValue", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-012",
    title: "`dataValue` of example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#14"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: {} } } } },
                },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: { id: 1 } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/dataValue", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-013",
    title: "`dataValue` of example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#15"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: { id: 1 } } } } },
                },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: {} } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/dataValue", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-014",
    title: "`dataValue` of example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#16"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: { items: [1, 2] } } } } },
                },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: { items: [2, 1] } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/dataValue", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-015",
    title: "`dataValue` of example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#17"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: [1, 2] } } } },
                },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: [1, 3] } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/dataValue", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-016",
    title: "`dataValue` of example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#18"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: [1, 2] } } } },
                },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: [2, 1] } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/dataValue", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-017",
    title: "`dataValue` of example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#19"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: [1, 2] } } } },
                },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: [1, 2, 3] } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/dataValue", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-018",
    title: "`value` of example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#2"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { examples: { e: { value: {} } } } } },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { value: { id: 1 } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/value", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-019",
    title: "`dataValue` of example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#20"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: { a: 1 } } } } },
                },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: [1] } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/dataValue", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-020",
    title: "`dataValue` of example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#21"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: [1] } } } },
                },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: { a: 1 } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/dataValue", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-021",
    title: "`dataValue` to example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#23"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: { "200": { description: "Text 2", content: { "application/json": { examples: { e: {} } } } } },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: {} } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/dataValue", "add", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-022",
    title: "`dataValue` from example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#24"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { dataValue: {} } } } },
                },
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
              responses: { "200": { description: "Text 2", content: { "application/json": { examples: { e: {} } } } } },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/dataValue", "remove", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-023",
    title: "`value` of example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#3"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { value: { id: 1 } } } } },
                },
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
                "200": { description: "Text 2", content: { "application/json": { examples: { e: { value: {} } } } } },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/value", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-024",
    title: "`value` of example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#4"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { value: { items: [1, 2] } } } } },
                },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { value: { items: [2, 1] } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/value", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-025",
    title: "`value` of example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#5"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { value: [1, 2] } } } },
                },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { value: [1, 3] } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/value", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-026",
    title: "`value` of example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#6"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { value: [1, 2] } } } },
                },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { value: [2, 1] } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/value", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-027",
    title: "`value` of example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#7"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { value: [1, 2] } } } },
                },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { value: [1, 2, 3] } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/value", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-028",
    title: "`value` of example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#8"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { value: { a: 1 } } } } },
                },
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
                "200": { description: "Text 2", content: { "application/json": { examples: { e: { value: [1] } } } } },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/value", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-029",
    title: "`value` of example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_StructuredValue#9"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { examples: { e: { value: [1] } } } } },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { value: { a: 1 } } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/value", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-030",
    title: "`description` `Text 3` to example `e` in Response 200 content (application/json)",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_SummaryAdded"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: { "200": { description: "Text 2", content: { "application/json": { examples: { e: {} } } } } },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { description: "Text 3" } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/description", "add", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-031",
    title: "`summary` of example `e` in Response 200 content (application/json) from `Text 3` to `Text 4`",
    covers: ["cmx:libopenapi:what-changed/model/example_test.go::TestCompareExamples_SummaryModified"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { summary: "Text 3" } } } },
                },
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
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { e: { summary: "Text 4" } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/content/application~1json/examples/e/summary", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-032",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/link_test.go::TestCompareLinks"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "200": { description: "Text 2", links: {} } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "200": { description: "Text 2", links: {} } } } } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-LINKS-EXAMPLES-033",
    title: "`amber` `birch` to parameters in link `l` in Response 200",
    covers: ["cmx:libopenapi:what-changed/model/link_test.go::TestCompareLinks_AddParam"],
    notes: ["RC-conv-loosening-non-breaking"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "200": { description: "Text 2", links: { l: { parameters: {} } } } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: { responses: { "200": { description: "Text 2", links: { l: { parameters: { amber: "birch" } } } } } },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/links/l/parameters/amber", "add", "N", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-034",
    title: "server `https://amber.birch/cedar` of link `l`",
    covers: ["cmx:libopenapi:what-changed/model/link_test.go::TestCompareLinks_AddServer"],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "200": { description: "Text 2", links: { l: {} } } } } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": { description: "Text 2", links: { l: { server: { url: "https://amber.birch/cedar" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/links/l/server", "add", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-035",
    title: "extension `x-amber` of link `l`",
    covers: ["cmx:libopenapi:what-changed/model/link_test.go::TestCompareLinks_ModifyExtension"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": { get: { responses: { "200": { description: "Text 2", links: { l: { "x-amber": "birch" } } } } } },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": { get: { responses: { "200": { description: "Text 2", links: { l: { "x-amber": "Text 3" } } } } } },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/links/l/x-amber", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-036",
    title: "`amber` of parameters in link `l` in Response 200 from `birch` to `cedar`",
    covers: ["cmx:libopenapi:what-changed/model/link_test.go::TestCompareLinks_ModifyParam"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: { responses: { "200": { description: "Text 2", links: { l: { parameters: { amber: "birch" } } } } } },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: { responses: { "200": { description: "Text 2", links: { l: { parameters: { amber: "cedar" } } } } } },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/links/l/parameters/amber", "replace", "B", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-037",
    title: "server URL of link `l` in Response 200 from `https://amber.birch` to `https://amber.birch/cedar`",
    covers: ["cmx:libopenapi:what-changed/model/link_test.go::TestCompareLinks_ModifyServer"],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: { "200": { description: "Text 2", links: { l: { server: { url: "https://amber.birch" } } } } },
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
                "200": { description: "Text 2", links: { l: { server: { url: "https://amber.birch/cedar" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [["paths/~1x/get/responses/200/links/l/server/url", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-038",
    title: "`amber` `birch` from parameters in link `l` in Response 200",
    covers: ["cmx:libopenapi:what-changed/model/link_test.go::TestCompareLinks_RemoveParam"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: { responses: { "200": { description: "Text 2", links: { l: { parameters: { amber: "birch" } } } } } },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "200": { description: "Text 2", links: { l: { parameters: {} } } } } } } },
      },
    ],
    expect: [["paths/~1x/get/responses/200/links/l/parameters/amber", "remove", "B", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-039",
    title: "server `https://amber.birch/cedar` of link `l`",
    covers: ["cmx:libopenapi:what-changed/model/link_test.go::TestCompareLinks_RemoveServer"],
    notes: ["RC-conv-servers-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": { description: "Text 2", links: { l: { server: { url: "https://amber.birch/cedar" } } } },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { get: { responses: { "200": { description: "Text 2", links: { l: {} } } } } } },
      },
    ],
    expect: [["paths/~1x/get/responses/200/links/l/server", "remove", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-040",
    title: "annotation (description) of Response 200 from `Text 2` to `Text 4` (+7 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/shared_example_test.go::TestSharedExampleCounts#1",
      "cmx:libopenapi:what-changed/model/shared_example_test.go::TestSharedExampleCounts#2",
      "cmx:libopenapi:what-changed/model/shared_example_test.go::TestSharedExampleCounts#3",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      examples: {
                        birch: { $ref: "#/components/examples/Cedar" },
                        delta: { $ref: "#/components/examples/Cedar" },
                      },
                    },
                  },
                },
              },
            },
          },
          "/garnet": { get: { responses: { "200": { description: "Text 2" } } } },
          "/harbor": {
            get: {
              responses: {
                "200": {
                  description: "Text 3",
                  content: {
                    "application/json": {
                      examples: {
                        indigo: { $ref: "#/components/examples/Jasper" },
                        kestrel: { $ref: "#/components/examples/Jasper" },
                      },
                    },
                  },
                },
              },
            },
          },
          "/nectar": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      examples: {
                        onyx: { $ref: "#/components/examples/Pepper" },
                        quartz: { $ref: "#/components/examples/Pepper" },
                        raven: { value: "saffron" },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        components: {
          examples: {
            Cedar: { value: { ember: 1 } },
            Fable: { value: { ember: 1 } },
            Jasper: { value: { lagoon: 1 } },
            Maple: { value: { lagoon: 1 } },
            Pepper: { value: { velvet: 1 } },
            Timber: { value: { velvet: 2 } },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      examples: {
                        birch: { $ref: "#/components/examples/Cedar" },
                        delta: { $ref: "#/components/examples/Cedar" },
                      },
                    },
                  },
                },
              },
            },
          },
          "/garnet": { get: { responses: { "200": { description: "Text 4" } } } },
          "/harbor": {
            get: {
              responses: {
                "200": {
                  description: "Text 3",
                  content: {
                    "application/json": {
                      examples: {
                        indigo: { $ref: "#/components/examples/Jasper" },
                        kestrel: { $ref: "#/components/examples/Jasper" },
                      },
                    },
                  },
                },
              },
            },
          },
          "/nectar": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      examples: {
                        onyx: { $ref: "#/components/examples/Timber" },
                        quartz: { $ref: "#/components/examples/Timber" },
                        raven: { value: "umber" },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        components: {
          examples: {
            Cedar: { value: { ember: 3 } },
            Fable: { value: { ember: 3 } },
            Jasper: { value: { lagoon: 3 } },
            Maple: { value: { lagoon: 3 } },
            Pepper: { value: { velvet: 1 } },
            Timber: { value: { velvet: 2 } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1garnet/get/responses/200/description", "replace", "A", 1],
      ["paths/~1nectar/get/responses/200/content/application~1json/examples/onyx/value", "replace", "A", 1],
      ["paths/~1nectar/get/responses/200/content/application~1json/examples/quartz/value", "replace", "A", 1],
      ["paths/~1nectar/get/responses/200/content/application~1json/examples/raven/value", "replace", "A", 1],
      ["components/examples/Cedar/value", "replace", "A", 1],
      ["components/examples/Fable/value", "replace", "A", 1],
      ["components/examples/Jasper/value", "replace", "A", 1],
      ["components/examples/Maple/value", "replace", "A", 1],
    ],
  },
  {
    id: "AD-LINKS-EXAMPLES-041",
    title: "annotation (example) of Request Body content (application/json) from `Text 2` to `Text 3`",
    covers: [
      "cmx:openapitools:output/AsciidocRenderTest.java::issue870_renderDoesNotFailWhenSchemaIsNullButExampleChanged",
      "cmx:openapitools:output/ConsoleRenderTest.java::issue870_renderDoesNotFailWhenSchemaIsNullButExampleChanged",
      "cmx:openapitools:output/HtmlRenderTest.java::issue865_renderDoesNotFailWhenSchemaIsNullButExampleChanged",
      "cmx:openapitools:output/HtmlRenderTest.java::issue865_renderWithShowAllChangesDoesNotFailWhenSchemaIsNullButExampleChanged",
      "cmx:openapitools:output/MarkdownRenderTest.java::issue870_renderDoesNotFailWhenSchemaIsNullButExampleChanged",
    ],
    docs: [
      {
        openapi: "3.0.2",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: { requestBody: { content: { "application/json": { example: "Text 2" } } }, responses: {} },
          },
        },
      },
      {
        openapi: "3.0.2",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: { requestBody: { content: { "application/json": { example: "Text 3" } } }, responses: {} },
          },
        },
      },
    ],
    expect: [["paths/~1amber/post/requestBody/content/application~1json/example", "replace", "A", 1]],
  },
  {
    id: "AD-LINKS-EXAMPLES-042",
    title: "annotation (example) `cedar` to query parameter `birch` (+25 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Add parameter`s example",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Remove parameter`s example",
      "cmx:compat-suites:test/compatibility-suites/openapi/operation-parameters.test.ts::Openapi3 Operation Parameters Update parameter`s example",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Openapi3 Parameters Examples Add additional examples object",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Openapi3 Parameters Examples Add example description",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Openapi3 Parameters Examples Add example summary",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Openapi3 Parameters Examples Add examples object for parameter",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Openapi3 Parameters Examples Remove example description",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Openapi3 Parameters Examples Remove example summary",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Openapi3 Parameters Examples Remove externalValue of example",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Openapi3 Parameters Examples Update example description",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Openapi3 Parameters Examples Update example summary",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Openapi3 Parameters Examples Update example value",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Openapi3 Parameters Examples Update externalValue of example",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Openapi3 Parameters Examples Update name of example",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-examples.test.ts::Openapi3 Request Body Examples Add additional examples object",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-examples.test.ts::Openapi3 Request Body Examples Add description of example",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-examples.test.ts::Openapi3 Request Body Examples Add examples object for request body",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-examples.test.ts::Openapi3 Request Body Examples Add summary of example",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-examples.test.ts::Openapi3 Request Body Examples Remove description of example",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-examples.test.ts::Openapi3 Request Body Examples Remove externalValue of example",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-examples.test.ts::Openapi3 Request Body Examples Remove summary of example",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-examples.test.ts::Openapi3 Request Body Examples Update description of example",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-examples.test.ts::Openapi3 Request Body Examples Update example value",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-examples.test.ts::Openapi3 Request Body Examples Update externalValue of example",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": { get: { parameters: [{ name: "birch", in: "query", schema: {} }], responses: {} } },
          "/delta": {
            get: { parameters: [{ name: "ember", in: "query", schema: {}, example: "fable" }], responses: {} },
          },
          "/garnet": {
            get: { parameters: [{ name: "harbor", in: "query", schema: {}, example: "indigo" }], responses: {} },
          },
          "/kestrel": {
            post: { parameters: [{ name: "lagoon", in: "query", schema: {}, examples: {} }], responses: {} },
          },
          "/onyx": {
            post: {
              parameters: [{ name: "pepper", in: "query", schema: {}, examples: { quartz: {} } }],
              responses: {},
            },
          },
          "/raven": {
            post: {
              parameters: [{ name: "saffron", in: "query", schema: {}, examples: { timber: {} } }],
              responses: {},
            },
          },
          "/umber": { post: { parameters: [{ name: "velvet", in: "query", schema: {} }], responses: {} } },
          "/yarrow": {
            post: {
              parameters: [{ name: "zephyr", in: "query", schema: {}, examples: { acorn: { description: "Text 2" } } }],
              responses: {},
            },
          },
          "/basil": {
            post: {
              parameters: [{ name: "cobalt", in: "query", schema: {}, examples: { dahlia: { summary: "Text 2" } } }],
              responses: {},
            },
          },
          "/egret": {
            post: {
              parameters: [
                {
                  name: "fennel",
                  in: "query",
                  schema: {},
                  examples: { ginger: { externalValue: "https://example.hazel/examples/address-example.xml" } },
                },
              ],
              responses: {},
            },
          },
          "/iris": {
            post: {
              parameters: [{ name: "juniper", in: "query", schema: {}, examples: { kelp: { description: "Text 2" } } }],
              responses: {},
            },
          },
          "/lilac": {
            post: {
              parameters: [{ name: "mango", in: "query", schema: {}, examples: { nutmeg: { summary: "Text 2" } } }],
              responses: {},
            },
          },
          "/olive": {
            post: {
              parameters: [{ name: "peach", in: "query", schema: {}, examples: { quince: { value: "name" } } }],
              responses: {},
            },
          },
          "/sage": {
            post: {
              parameters: [
                {
                  name: "tulip",
                  in: "query",
                  schema: {},
                  examples: { vanilla: { externalValue: "https://example.walnut/examples/address-example.xml" } },
                },
              ],
              responses: {},
            },
          },
          "/bramble": {
            post: {
              parameters: [{ name: "clover", in: "query", schema: {}, examples: { dune: { value: "name" } } }],
              responses: {},
            },
          },
          "/fern": { post: { requestBody: { content: { "application/json": { examples: {} } } }, responses: {} } },
          "/islet": {
            post: { requestBody: { content: { "application/json": { examples: { jade: {} } } } }, responses: {} },
          },
          "/knoll": { post: { requestBody: { content: { "application/json": {} } }, responses: {} } },
          "/moss": {
            post: { requestBody: { content: { "application/json": { examples: { nettle: {} } } } }, responses: {} },
          },
          "/oak": {
            post: {
              requestBody: { content: { "application/json": { examples: { pine: { description: "Text 2" } } } } },
              responses: {},
            },
          },
          "/reed": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    examples: { sorrel: { externalValue: "https://example.thistle/examples/address-example.xml" } },
                  },
                },
              },
              responses: {},
            },
          },
          "/vine": {
            post: {
              requestBody: { content: { "application/json": { examples: { wren: { summary: "Text 2" } } } } },
              responses: {},
            },
          },
          "/aspen": {
            post: {
              requestBody: { content: { "application/json": { examples: { badger: { description: "Text 2" } } } } },
              responses: {},
            },
          },
          "/comet": {
            post: {
              requestBody: { content: { "application/json": { examples: { dingo: { value: "name" } } } } },
              responses: {},
            },
          },
          "/gecko": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    examples: { heron: { externalValue: "https://example.ibis/examples/address-example.xml" } },
                  },
                },
              },
              responses: {},
            },
          },
        },
      },
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            get: { parameters: [{ name: "birch", in: "query", schema: {}, example: "cedar" }], responses: {} },
          },
          "/delta": { get: { parameters: [{ name: "ember", in: "query", schema: {} }], responses: {} } },
          "/garnet": {
            get: { parameters: [{ name: "harbor", in: "query", schema: {}, example: "jasper" }], responses: {} },
          },
          "/kestrel": {
            post: {
              parameters: [{ name: "lagoon", in: "query", schema: {}, examples: { maple: { value: "nectar" } } }],
              responses: {},
            },
          },
          "/onyx": {
            post: {
              parameters: [
                { name: "pepper", in: "query", schema: {}, examples: { quartz: { description: "Text 2" } } },
              ],
              responses: {},
            },
          },
          "/raven": {
            post: {
              parameters: [{ name: "saffron", in: "query", schema: {}, examples: { timber: { summary: "Text 2" } } }],
              responses: {},
            },
          },
          "/umber": {
            post: {
              parameters: [{ name: "velvet", in: "query", schema: {}, examples: { willow: { value: "name" } } }],
              responses: {},
            },
          },
          "/yarrow": {
            post: { parameters: [{ name: "zephyr", in: "query", schema: {}, examples: { acorn: {} } }], responses: {} },
          },
          "/basil": {
            post: {
              parameters: [{ name: "cobalt", in: "query", schema: {}, examples: { dahlia: {} } }],
              responses: {},
            },
          },
          "/egret": {
            post: {
              parameters: [{ name: "fennel", in: "query", schema: {}, examples: { ginger: {} } }],
              responses: {},
            },
          },
          "/iris": {
            post: {
              parameters: [{ name: "juniper", in: "query", schema: {}, examples: { kelp: { description: "Text 3" } } }],
              responses: {},
            },
          },
          "/lilac": {
            post: {
              parameters: [{ name: "mango", in: "query", schema: {}, examples: { nutmeg: { summary: "Text 3" } } }],
              responses: {},
            },
          },
          "/olive": {
            post: {
              parameters: [{ name: "peach", in: "query", schema: {}, examples: { quince: { value: "radish" } } }],
              responses: {},
            },
          },
          "/sage": {
            post: {
              parameters: [
                {
                  name: "tulip",
                  in: "query",
                  schema: {},
                  examples: { vanilla: { externalValue: "https://yucca.zinnia/examples/address-example.alder" } },
                },
              ],
              responses: {},
            },
          },
          "/bramble": {
            post: {
              parameters: [{ name: "clover", in: "query", schema: {}, examples: { elm: { value: "name" } } }],
              responses: {},
            },
          },
          "/fern": {
            post: {
              requestBody: { content: { "application/json": { examples: { grove: { value: "heath" } } } } },
              responses: {},
            },
          },
          "/islet": {
            post: {
              requestBody: { content: { "application/json": { examples: { jade: { description: "Text 2" } } } } },
              responses: {},
            },
          },
          "/knoll": {
            post: {
              requestBody: { content: { "application/json": { examples: { larch: { value: "name" } } } } },
              responses: {},
            },
          },
          "/moss": {
            post: {
              requestBody: { content: { "application/json": { examples: { nettle: { summary: "Text 2" } } } } },
              responses: {},
            },
          },
          "/oak": {
            post: { requestBody: { content: { "application/json": { examples: { pine: {} } } } }, responses: {} },
          },
          "/reed": {
            post: { requestBody: { content: { "application/json": { examples: { sorrel: {} } } } }, responses: {} },
          },
          "/vine": {
            post: { requestBody: { content: { "application/json": { examples: { wren: {} } } } }, responses: {} },
          },
          "/aspen": {
            post: {
              requestBody: { content: { "application/json": { examples: { badger: { description: "Text 3" } } } } },
              responses: {},
            },
          },
          "/comet": {
            post: {
              requestBody: { content: { "application/json": { examples: { dingo: { value: "falcon" } } } } },
              responses: {},
            },
          },
          "/gecko": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    examples: { heron: { externalValue: "https://jackal.koala/examples/address-example.lemur" } },
                  },
                },
              },
              responses: {},
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/parameters/0/example", "add", "A", 1],
      ["paths/~1delta/get/parameters/0/example", "remove", "A", 1],
      ["paths/~1garnet/get/parameters/0/example", "replace", "A", 1],
      ["paths/~1kestrel/post/parameters/0/examples/maple", "add", "A", 1],
      ["paths/~1onyx/post/parameters/0/examples/quartz/description", "add", "A", 1],
      ["paths/~1raven/post/parameters/0/examples/timber/summary", "add", "A", 1],
      ["paths/~1umber/post/parameters/0/examples", "add", "A", 1],
      ["paths/~1yarrow/post/parameters/0/examples/acorn/description", "remove", "A", 1],
      ["paths/~1basil/post/parameters/0/examples/dahlia/summary", "remove", "A", 1],
      ["paths/~1egret/post/parameters/0/examples/ginger/externalValue", "remove", "A", 1],
      ["paths/~1iris/post/parameters/0/examples/kelp/description", "replace", "A", 1],
      ["paths/~1lilac/post/parameters/0/examples/nutmeg/summary", "replace", "A", 1],
      ["paths/~1olive/post/parameters/0/examples/quince/value", "replace", "A", 1],
      ["paths/~1sage/post/parameters/0/examples/vanilla/externalValue", "replace", "A", 1],
      ["paths/~1bramble/post/parameters/0/examples/dune", "remove", "A", 1],
      ["paths/~1bramble/post/parameters/0/examples/elm", "add", "A", 1],
      ["paths/~1fern/post/requestBody/content/application~1json/examples/grove", "add", "A", 1],
      ["paths/~1islet/post/requestBody/content/application~1json/examples/jade/description", "add", "A", 1],
      ["paths/~1knoll/post/requestBody/content/application~1json/examples", "add", "A", 1],
      ["paths/~1moss/post/requestBody/content/application~1json/examples/nettle/summary", "add", "A", 1],
      ["paths/~1oak/post/requestBody/content/application~1json/examples/pine/description", "remove", "A", 1],
      ["paths/~1reed/post/requestBody/content/application~1json/examples/sorrel/externalValue", "remove", "A", 1],
      ["paths/~1vine/post/requestBody/content/application~1json/examples/wren/summary", "remove", "A", 1],
      ["paths/~1aspen/post/requestBody/content/application~1json/examples/badger/description", "replace", "A", 1],
      ["paths/~1comet/post/requestBody/content/application~1json/examples/dingo/value", "replace", "A", 1],
      ["paths/~1gecko/post/requestBody/content/application~1json/examples/heron/externalValue", "replace", "A", 1],
    ],
  },
  {
    id: "AD-LINKS-EXAMPLES-043",
    title: "OpenAPI version from `3.0.0` to `3.1.0` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Reference object. Parameters examples. Description and Summary fields in ref object add-overriden-description (3.0-3.1)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                { name: "tags", in: "query", schema: {}, examples: { birch: { $ref: "#/components/examples/birch" } } },
              ],
              responses: {},
            },
          },
        },
        components: { examples: { birch: { description: "Text 2" } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  schema: {},
                  examples: { birch: { $ref: "#/components/examples/birch", description: "Text 3" } },
                },
              ],
              responses: {},
            },
          },
        },
        components: { examples: { birch: { description: "Text 2" } } },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["paths/~1amber/post/parameters/0/examples/birch/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-LINKS-EXAMPLES-044",
    title: "`description` of example `birch` in query parameter `tags` from `Text 2` to `Text 3` (+15 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Reference object. Parameters examples. Description and Summary fields in ref object add-overriden-description (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Reference object. Parameters examples. Description and Summary fields in ref object add-overriden-summary (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Reference object. Parameters examples. Description and Summary fields in ref object change-overriden-description (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Reference object. Parameters examples. Description and Summary fields in ref object change-overriden-summary (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Reference object. Parameters examples. Description and Summary fields in ref object change-referenced-description-when-overridden-exists (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Reference object. Parameters examples. Description and Summary fields in ref object change-referenced-summary-when-overridden-exists (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Reference object. Parameters examples. Description and Summary fields in ref object remove-overriden-description (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Reference object. Parameters examples. Description and Summary fields in ref object remove-overriden-summary (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-examples.test.ts::Reference object. Request body examples. Description fields in ref object add-overriden-description (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-examples.test.ts::Reference object. Request body examples. Description fields in ref object change-overriden-description (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-examples.test.ts::Reference object. Request body examples. Description fields in ref object change-referenced-description-when-overridden-exists (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-examples.test.ts::Reference object. Request body examples. Description fields in ref object remove-overriden-description (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-examples.test.ts::Reference object. Response body examples. Description fields in ref object add-overriden-description (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-examples.test.ts::Reference object. Response body examples. Description fields in ref object change-overriden-description (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-examples.test.ts::Reference object. Response body examples. Description fields in ref object change-referenced-description-when-overridden-exists (3.1-3.1)",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-examples.test.ts::Reference object. Response body examples. Description fields in ref object remove-overriden-description (3.1-3.1)",
    ],
    notes: ["RC-conv-granularity"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                { name: "tags", in: "query", schema: {}, examples: { birch: { $ref: "#/components/examples/birch" } } },
              ],
            },
          },
          "/cedar": {
            post: {
              parameters: [
                { name: "tags", in: "query", schema: {}, examples: { delta: { $ref: "#/components/examples/delta" } } },
              ],
            },
          },
          "/ember": {
            post: {
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  schema: {},
                  examples: { fable: { $ref: "#/components/examples/fable", description: "Text 2" } },
                },
              ],
            },
          },
          "/garnet": {
            post: {
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  schema: {},
                  examples: { harbor: { $ref: "#/components/examples/harbor", summary: "Text 2" } },
                },
              ],
            },
          },
          "/indigo": {
            post: {
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  schema: {},
                  examples: { jasper: { $ref: "#/components/examples/jasper", description: "Text 2" } },
                },
              ],
            },
          },
          "/kestrel": {
            post: {
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  schema: {},
                  examples: { lagoon: { $ref: "#/components/examples/lagoon", summary: "Text 2" } },
                },
              ],
            },
          },
          "/maple": {
            post: {
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  schema: {},
                  examples: { nectar: { $ref: "#/components/examples/nectar", description: "Text 2" } },
                },
              ],
            },
          },
          "/onyx": {
            post: {
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  schema: {},
                  examples: { pepper: { $ref: "#/components/examples/pepper", summary: "Text 2" } },
                },
              ],
            },
          },
          "/quartz": {
            post: {
              requestBody: {
                content: { "application/json": { examples: { raven: { $ref: "#/components/examples/raven" } } } },
              },
            },
          },
          "/saffron": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    examples: { timber: { $ref: "#/components/examples/timber", description: "Text 2" } },
                  },
                },
              },
            },
          },
          "/umber": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    examples: { velvet: { $ref: "#/components/examples/velvet", description: "Text 2" } },
                  },
                },
              },
            },
          },
          "/willow": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    examples: { yarrow: { $ref: "#/components/examples/yarrow", description: "Text 2" } },
                  },
                },
              },
            },
          },
          "/zephyr": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { acorn: { $ref: "#/components/examples/acorn" } } } },
                },
              },
            },
          },
          "/basil": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      examples: { cobalt: { $ref: "#/components/examples/cobalt", description: "Text 3" } },
                    },
                  },
                },
              },
            },
          },
          "/dahlia": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      examples: { egret: { $ref: "#/components/examples/egret", description: "Text 3" } },
                    },
                  },
                },
              },
            },
          },
          "/fennel": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      examples: { ginger: { $ref: "#/components/examples/ginger", description: "Text 3" } },
                    },
                  },
                },
              },
            },
          },
        },
        components: {
          examples: {
            birch: { description: "Text 2" },
            delta: { summary: "Text 2" },
            fable: {},
            harbor: {},
            jasper: { description: "Text 3" },
            lagoon: { summary: "Text 3" },
            nectar: { description: "Text 3" },
            pepper: { summary: "Text 3" },
            raven: { description: "Text 2" },
            timber: {},
            velvet: { description: "Text 3" },
            yarrow: { description: "Text 3" },
            acorn: { description: "Text 3" },
            cobalt: {},
            egret: { description: "Text 4" },
            ginger: { description: "Text 4" },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  schema: {},
                  examples: { birch: { $ref: "#/components/examples/birch", description: "Text 3" } },
                },
              ],
            },
          },
          "/cedar": {
            post: {
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  schema: {},
                  examples: { delta: { $ref: "#/components/examples/delta", summary: "Text 3" } },
                },
              ],
            },
          },
          "/ember": {
            post: {
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  schema: {},
                  examples: { fable: { $ref: "#/components/examples/fable", description: "Text 3" } },
                },
              ],
            },
          },
          "/garnet": {
            post: {
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  schema: {},
                  examples: { harbor: { $ref: "#/components/examples/harbor", summary: "Text 3" } },
                },
              ],
            },
          },
          "/indigo": {
            post: {
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  schema: {},
                  examples: { jasper: { $ref: "#/components/examples/jasper", description: "Text 2" } },
                },
              ],
            },
          },
          "/kestrel": {
            post: {
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  schema: {},
                  examples: { lagoon: { $ref: "#/components/examples/lagoon", summary: "Text 2" } },
                },
              ],
            },
          },
          "/maple": {
            post: {
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  schema: {},
                  examples: { nectar: { $ref: "#/components/examples/nectar" } },
                },
              ],
            },
          },
          "/onyx": {
            post: {
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  schema: {},
                  examples: { pepper: { $ref: "#/components/examples/pepper" } },
                },
              ],
            },
          },
          "/quartz": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    examples: { raven: { $ref: "#/components/examples/raven", description: "Text 3" } },
                  },
                },
              },
            },
          },
          "/saffron": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    examples: { timber: { $ref: "#/components/examples/timber", description: "Text 3" } },
                  },
                },
              },
            },
          },
          "/umber": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    examples: { velvet: { $ref: "#/components/examples/velvet", description: "Text 2" } },
                  },
                },
              },
            },
          },
          "/willow": {
            post: {
              requestBody: {
                content: { "application/json": { examples: { yarrow: { $ref: "#/components/examples/yarrow" } } } },
              },
            },
          },
          "/zephyr": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      examples: { acorn: { $ref: "#/components/examples/acorn", description: "Text 4" } },
                    },
                  },
                },
              },
            },
          },
          "/basil": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      examples: { cobalt: { $ref: "#/components/examples/cobalt", description: "Text 4" } },
                    },
                  },
                },
              },
            },
          },
          "/dahlia": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      examples: { egret: { $ref: "#/components/examples/egret", description: "Text 3" } },
                    },
                  },
                },
              },
            },
          },
          "/fennel": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { ginger: { $ref: "#/components/examples/ginger" } } } },
                },
              },
            },
          },
        },
        components: {
          examples: {
            birch: { description: "Text 2" },
            delta: { summary: "Text 2" },
            fable: {},
            harbor: {},
            jasper: { description: "Text 4" },
            lagoon: { summary: "Text 4" },
            nectar: { description: "Text 3" },
            pepper: { summary: "Text 3" },
            raven: { description: "Text 2" },
            timber: {},
            velvet: { description: "Text 4" },
            yarrow: { description: "Text 3" },
            acorn: { description: "Text 3" },
            cobalt: {},
            egret: { description: "Text 5" },
            ginger: { description: "Text 4" },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/parameters/0/examples/birch/description", "replace", "A", 1],
      ["paths/~1cedar/post/parameters/0/examples/delta/summary", "replace", "A", 1],
      ["paths/~1ember/post/parameters/0/examples/fable/description", "replace", "A", 1],
      ["paths/~1garnet/post/parameters/0/examples/harbor/summary", "replace", "A", 1],
      ["paths/~1maple/post/parameters/0/examples/nectar/description", "replace", "A", 1],
      ["paths/~1onyx/post/parameters/0/examples/pepper/summary", "replace", "A", 1],
      ["paths/~1quartz/post/requestBody/content/application~1json/examples/raven/description", "replace", "A", 1],
      ["paths/~1saffron/post/requestBody/content/application~1json/examples/timber/description", "replace", "A", 1],
      ["paths/~1willow/post/requestBody/content/application~1json/examples/yarrow/description", "replace", "A", 1],
      ["paths/~1zephyr/post/responses/200/content/application~1json/examples/acorn/description", "replace", "A", 1],
      ["paths/~1basil/post/responses/200/content/application~1json/examples/cobalt/description", "replace", "A", 1],
      ["paths/~1fennel/post/responses/200/content/application~1json/examples/ginger/description", "replace", "A", 1],
      ["components/examples/jasper/description", "replace", "A", 1],
      ["components/examples/lagoon/summary", "replace", "A", 1],
      ["components/examples/velvet/description", "replace", "A", 1],
      ["components/examples/egret/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-LINKS-EXAMPLES-045",
    title: "OpenAPI version from `3.0.0` to `3.1.0` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Reference object. Parameters examples. Description and Summary fields in ref object add-overriden-summary (3.0-3.1)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                { name: "tags", in: "query", schema: {}, examples: { birch: { $ref: "#/components/examples/birch" } } },
              ],
              responses: {},
            },
          },
        },
        components: { examples: { birch: { summary: "Text 2" } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  schema: {},
                  examples: { birch: { $ref: "#/components/examples/birch", summary: "Text 3" } },
                },
              ],
              responses: {},
            },
          },
        },
        components: { examples: { birch: { summary: "Text 2" } } },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["paths/~1amber/post/parameters/0/examples/birch/summary", "replace", "A", 1],
    ],
  },
  {
    id: "AD-LINKS-EXAMPLES-046",
    title: "OpenAPI version from `3.1.0` to `3.0.0` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Reference object. Parameters examples. Description and Summary fields in ref object remove-overriden-description (3.1-3.0)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  schema: {},
                  examples: { birch: { $ref: "#/components/examples/birch", description: "Text 2" } },
                },
              ],
              responses: {},
            },
          },
        },
        components: { examples: { birch: { description: "Text 3" } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                { name: "tags", in: "query", schema: {}, examples: { birch: { $ref: "#/components/examples/birch" } } },
              ],
              responses: {},
            },
          },
        },
        components: { examples: { birch: { description: "Text 3" } } },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["paths/~1amber/post/parameters/0/examples/birch/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-LINKS-EXAMPLES-047",
    title: "OpenAPI version from `3.1.0` to `3.0.0` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/parameters-examples.test.ts::Reference object. Parameters examples. Description and Summary fields in ref object remove-overriden-summary (3.1-3.0)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                {
                  name: "tags",
                  in: "query",
                  schema: {},
                  examples: { birch: { $ref: "#/components/examples/birch", summary: "Text 2" } },
                },
              ],
              responses: {},
            },
          },
        },
        components: { examples: { birch: { summary: "Text 3" } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: {
              parameters: [
                { name: "tags", in: "query", schema: {}, examples: { birch: { $ref: "#/components/examples/birch" } } },
              ],
              responses: {},
            },
          },
        },
        components: { examples: { birch: { summary: "Text 3" } } },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["paths/~1amber/post/parameters/0/examples/birch/summary", "replace", "A", 1],
    ],
  },
  {
    id: "AD-LINKS-EXAMPLES-048",
    title: "example `birch` in Request Body content (application/json) (+18 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-examples.test.ts::Openapi3 Request Body Examples Update name of example",
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-examples.test.ts::Openapi3 Request Body Examples Update summary of example",
      "cmx:compat-suites:test/compatibility-suites/openapi/request.test.ts::Openapi3 Request Add example of request body",
      "cmx:compat-suites:test/compatibility-suites/openapi/request.test.ts::Openapi3 Request Remove example of request body",
      "cmx:compat-suites:test/compatibility-suites/openapi/request.test.ts::Openapi3 Request Update example of request body",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-examples.test.ts::Openapi3 Response Body Examples Add additional examples object",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-examples.test.ts::Openapi3 Response Body Examples Add description of example",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-examples.test.ts::Openapi3 Response Body Examples Add examples object for response body",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-examples.test.ts::Openapi3 Response Body Examples Add summary of example",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-examples.test.ts::Openapi3 Response Body Examples Remove description of example",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-examples.test.ts::Openapi3 Response Body Examples Remove externalValue of example",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-examples.test.ts::Openapi3 Response Body Examples Remove summary of example",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-examples.test.ts::Openapi3 Response Body Examples Update description of example",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-examples.test.ts::Openapi3 Response Body Examples Update example value",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-examples.test.ts::Openapi3 Response Body Examples Update externalValue of example",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-examples.test.ts::Openapi3 Response Body Examples Update name of example",
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-examples.test.ts::Openapi3 Response Body Examples Update summary of example",
    ],
    docs: [
      {
        openapi: "3.0.3",
        info: { title: "Text 1", version: "0.1.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: { content: { "application/json": { examples: { birch: { value: "name" } } } } },
              responses: {},
            },
          },
          "/delta": {
            post: {
              requestBody: { content: { "application/json": { examples: { ember: { summary: "Text 2" } } } } },
              responses: {},
            },
          },
          "/fable": { post: { requestBody: { content: { "application/json": {} } }, responses: {} } },
          "/harbor": {
            post: { requestBody: { content: { "application/json": { example: "indigo" } } }, responses: {} },
          },
          "/jasper": {
            post: { requestBody: { content: { "application/json": { example: "kestrel" } } }, responses: {} },
          },
          "/maple": {
            post: {
              responses: { "200": { description: "Text 2", content: { "application/json": { examples: {} } } } },
            },
          },
          "/pepper": {
            post: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { examples: { quartz: {} } } } },
              },
            },
          },
          "/raven": { post: { responses: { "200": { description: "Text 2", content: { "application/json": {} } } } } },
          "/timber": {
            post: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { examples: { umber: {} } } } },
              },
            },
          },
          "/velvet": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { willow: { description: "Text 3" } } } },
                },
              },
            },
          },
          "/yarrow": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      examples: { zephyr: { externalValue: "https://example.acorn/examples/address-example.xml" } },
                    },
                  },
                },
              },
            },
          },
          "/basil": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { cobalt: { summary: "Text 3" } } } },
                },
              },
            },
          },
          "/dahlia": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { egret: { description: "Text 3" } } } },
                },
              },
            },
          },
          "/fennel": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { ginger: { value: "name" } } } },
                },
              },
            },
          },
          "/iris": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      examples: { juniper: { externalValue: "https://example.kelp/examples/address-example.xml" } },
                    },
                  },
                },
              },
            },
          },
          "/olive": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { peach: { value: "name" } } } },
                },
              },
            },
          },
          "/radish": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { sage: { summary: "Text 3" } } } },
                },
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
            post: {
              requestBody: { content: { "application/json": { examples: { cedar: { value: "name" } } } } },
              responses: {},
            },
          },
          "/delta": {
            post: {
              requestBody: { content: { "application/json": { examples: { ember: { summary: "Text 3" } } } } },
              responses: {},
            },
          },
          "/fable": {
            post: { requestBody: { content: { "application/json": { example: "garnet" } } }, responses: {} },
          },
          "/harbor": { post: { requestBody: { content: { "application/json": {} } }, responses: {} } },
          "/jasper": {
            post: { requestBody: { content: { "application/json": { example: "lagoon" } } }, responses: {} },
          },
          "/maple": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { nectar: { value: "onyx" } } } },
                },
              },
            },
          },
          "/pepper": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { quartz: { description: "Text 3" } } } },
                },
              },
            },
          },
          "/raven": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { saffron: { value: "name" } } } },
                },
              },
            },
          },
          "/timber": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { umber: { summary: "Text 3" } } } },
                },
              },
            },
          },
          "/velvet": {
            post: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { examples: { willow: {} } } } },
              },
            },
          },
          "/yarrow": {
            post: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { examples: { zephyr: {} } } } },
              },
            },
          },
          "/basil": {
            post: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { examples: { cobalt: {} } } } },
              },
            },
          },
          "/dahlia": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { egret: { description: "Text 4" } } } },
                },
              },
            },
          },
          "/fennel": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { ginger: { value: "hazel" } } } },
                },
              },
            },
          },
          "/iris": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      examples: { juniper: { externalValue: "https://lilac.mango/examples/address-example.nutmeg" } },
                    },
                  },
                },
              },
            },
          },
          "/olive": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { quince: { value: "name" } } } },
                },
              },
            },
          },
          "/radish": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { sage: { summary: "Text 4" } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/requestBody/content/application~1json/examples/birch", "remove", "A", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/examples/cedar", "add", "A", 1],
      ["paths/~1delta/post/requestBody/content/application~1json/examples/ember/summary", "replace", "A", 1],
      ["paths/~1fable/post/requestBody/content/application~1json/example", "add", "A", 1],
      ["paths/~1harbor/post/requestBody/content/application~1json/example", "remove", "A", 1],
      ["paths/~1jasper/post/requestBody/content/application~1json/example", "replace", "A", 1],
      ["paths/~1maple/post/responses/200/content/application~1json/examples/nectar", "add", "A", 1],
      ["paths/~1pepper/post/responses/200/content/application~1json/examples/quartz/description", "add", "A", 1],
      ["paths/~1raven/post/responses/200/content/application~1json/examples", "add", "A", 1],
      ["paths/~1timber/post/responses/200/content/application~1json/examples/umber/summary", "add", "A", 1],
      ["paths/~1velvet/post/responses/200/content/application~1json/examples/willow/description", "remove", "A", 1],
      ["paths/~1yarrow/post/responses/200/content/application~1json/examples/zephyr/externalValue", "remove", "A", 1],
      ["paths/~1basil/post/responses/200/content/application~1json/examples/cobalt/summary", "remove", "A", 1],
      ["paths/~1dahlia/post/responses/200/content/application~1json/examples/egret/description", "replace", "A", 1],
      ["paths/~1fennel/post/responses/200/content/application~1json/examples/ginger/value", "replace", "A", 1],
      ["paths/~1iris/post/responses/200/content/application~1json/examples/juniper/externalValue", "replace", "A", 1],
      ["paths/~1olive/post/responses/200/content/application~1json/examples/peach", "remove", "A", 1],
      ["paths/~1olive/post/responses/200/content/application~1json/examples/quince", "add", "A", 1],
      ["paths/~1radish/post/responses/200/content/application~1json/examples/sage/summary", "replace", "A", 1],
    ],
  },
  {
    id: "AD-LINKS-EXAMPLES-049",
    title: "OpenAPI version from `3.0.0` to `3.1.0` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-examples.test.ts::Reference object. Request body examples. Description fields in ref object add-overriden-description (3.0-3.1)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: { "application/json": { examples: { birch: { $ref: "#/components/examples/birch" } } } },
              },
              responses: {},
            },
          },
        },
        components: { examples: { birch: { description: "Text 2" } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    examples: { birch: { $ref: "#/components/examples/birch", description: "Text 3" } },
                  },
                },
              },
              responses: {},
            },
          },
        },
        components: { examples: { birch: { description: "Text 2" } } },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/examples/birch/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-LINKS-EXAMPLES-050",
    title: "OpenAPI version from `3.1.0` to `3.0.0` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/request-body-examples.test.ts::Reference object. Request body examples. Description fields in ref object remove-overriden-description (3.1-3.0)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    examples: { birch: { $ref: "#/components/examples/birch", description: "Text 2" } },
                  },
                },
              },
              responses: {},
            },
          },
        },
        components: { examples: { birch: { description: "Text 3" } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: { "application/json": { examples: { birch: { $ref: "#/components/examples/birch" } } } },
              },
              responses: {},
            },
          },
        },
        components: { examples: { birch: { description: "Text 3" } } },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/examples/birch/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-LINKS-EXAMPLES-051",
    title: "OpenAPI version from `3.0.0` to `3.1.0` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-examples.test.ts::Reference object. Response body examples. Description fields in ref object add-overriden-description (3.0-3.1)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { birch: { $ref: "#/components/examples/birch" } } } },
                },
              },
            },
          },
        },
        components: { examples: { birch: { description: "Text 3" } } },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      examples: { birch: { $ref: "#/components/examples/birch", description: "Text 4" } },
                    },
                  },
                },
              },
            },
          },
        },
        components: { examples: { birch: { description: "Text 3" } } },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/examples/birch/description", "replace", "A", 1],
    ],
  },
  {
    id: "AD-LINKS-EXAMPLES-052",
    title: "OpenAPI version from `3.1.0` to `3.0.0` (+1 more)",
    covers: [
      "cmx:compat-suites:test/compatibility-suites/openapi/response-body-examples.test.ts::Reference object. Response body examples. Description fields in ref object remove-overriden-description (3.1-3.0)",
    ],
    notes: ["RC-peers-no-semantic-equivalence"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      examples: { birch: { $ref: "#/components/examples/birch", description: "Text 3" } },
                    },
                  },
                },
              },
            },
          },
        },
        components: { examples: { birch: { description: "Text 4" } } },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.12" },
        paths: {
          "/amber": {
            post: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { birch: { $ref: "#/components/examples/birch" } } } },
                },
              },
            },
          },
        },
        components: { examples: { birch: { description: "Text 4" } } },
      },
    ],
    expect: [
      ["openapi", "replace", "A", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/examples/birch/description", "replace", "A", 1],
    ],
  },
]
