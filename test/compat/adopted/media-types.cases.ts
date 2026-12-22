// Adopted cases, media-types: 61 asd-authored cases covering 88 original tests of other diff tools
// (libopenapi 51, oasdiff 24, openapitools 13); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-MEDIA-TYPES-001",
    title: "headers `birch` to encoding `f` in Request Body content (multipart/form-amber) (+25 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/encoding_test.go::TestCompareEncoding_Added",
      "cmx:oasdiff:data/cases::content/body-content-schema-added",
      "cmx:oasdiff:data/cases::content/body-content-schema-removed",
      "cmx:oasdiff:data/cases::content/property-content-updated",
      "cmx:oasdiff:data/cases::content/property-content-updated-prop",
      "oasdiff:request-body-content-encoding-changed",
      "oasdiff:request-body-content-media-type-changed",
      "oasdiff:request-body-content-schema-added",
      "oasdiff:response-body-content-encoding-changed",
      "oasdiff:response-body-content-media-type-changed",
      "oasdiff:response-body-content-schema-added",
      "oasdiff:request-body-content-schema-removed",
      "oasdiff:response-body-content-schema-removed",
      "oasdiff:request-property-content-encoding-changed",
      "oasdiff:request-property-content-media-type-changed",
      "oasdiff:request-property-content-schema-added",
      "oasdiff:response-property-content-encoding-changed",
      "oasdiff:response-property-content-media-type-changed",
      "oasdiff:response-property-content-schema-added",
    ],
    notes: ["RC-conv-loosening-non-breaking"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": { post: { requestBody: { content: { "multipart/form-amber": { encoding: { f: {} } } } } } },
          "/cedar": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { contentMediaType: "application/json", contentEncoding: "base64" } },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { contentMediaType: "application/json", contentEncoding: "base64" } },
                  },
                },
              },
            },
          },
          "/fable": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      contentMediaType: "text/plain",
                      contentEncoding: "garnet-harbor",
                      contentSchema: { type: "string" },
                    },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        contentMediaType: "text/plain",
                        contentEncoding: "garnet-harbor",
                        contentSchema: { type: "string" },
                      },
                    },
                  },
                },
              },
            },
          },
          "/indigo": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: { jasper: { contentMediaType: "application/json", contentEncoding: "base64" } },
                    },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: { jasper: { contentMediaType: "application/json", contentEncoding: "base64" } },
                      },
                    },
                  },
                },
              },
            },
          },
          "/maple": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: {
                        nectar: {
                          properties: { onyx: { contentMediaType: "application/json", contentEncoding: "base64" } },
                        },
                      },
                    },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          nectar: {
                            properties: { onyx: { contentMediaType: "application/json", contentEncoding: "base64" } },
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
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "multipart/form-amber": {
                    encoding: { f: { headers: { birch: { description: "Text 2" } }, style: "date" } },
                  },
                },
              },
            },
          },
          "/cedar": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      contentMediaType: "text/plain",
                      contentEncoding: "delta-ember",
                      contentSchema: { type: "string" },
                    },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        contentMediaType: "text/plain",
                        contentEncoding: "delta-ember",
                        contentSchema: { type: "string" },
                      },
                    },
                  },
                },
              },
            },
          },
          "/fable": {
            post: {
              requestBody: {
                content: {
                  "application/json": { schema: { contentMediaType: "application/json", contentEncoding: "base64" } },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { schema: { contentMediaType: "application/json", contentEncoding: "base64" } },
                  },
                },
              },
            },
          },
          "/indigo": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: {
                        jasper: {
                          contentMediaType: "text/plain",
                          contentEncoding: "kestrel-lagoon",
                          contentSchema: { type: "string" },
                        },
                      },
                    },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          jasper: {
                            contentMediaType: "text/plain",
                            contentEncoding: "kestrel-lagoon",
                            contentSchema: { type: "string" },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
          "/maple": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: {
                      properties: {
                        nectar: {
                          properties: {
                            onyx: {
                              contentMediaType: "text/plain",
                              contentEncoding: "pepper-quartz",
                              contentSchema: { type: "string" },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: {
                        properties: {
                          nectar: {
                            properties: {
                              onyx: {
                                contentMediaType: "text/plain",
                                contentEncoding: "pepper-quartz",
                                contentSchema: { type: "string" },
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
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/multipart~1form-amber/encoding/f/headers", "add", "N", 1],
      ["paths/~1x/post/requestBody/content/multipart~1form-amber/encoding/f/style", "add", "N", 1],
      ["paths/~1cedar/post/requestBody/content/application~1json/schema/contentMediaType", "replace", "B", 1],
      ["paths/~1cedar/post/requestBody/content/application~1json/schema/contentEncoding", "replace", "B", 1],
      ["paths/~1cedar/post/requestBody/content/application~1json/schema/contentSchema", "add", "B", 1],
      ["paths/~1cedar/post/responses/200/content/application~1json/schema/contentMediaType", "replace", "B", 1],
      ["paths/~1cedar/post/responses/200/content/application~1json/schema/contentEncoding", "replace", "B", 1],
      ["paths/~1cedar/post/responses/200/content/application~1json/schema/contentSchema", "add", "N", 1],
      ["paths/~1fable/post/requestBody/content/application~1json/schema/contentSchema", "remove", "N", 1],
      ["paths/~1fable/post/requestBody/content/application~1json/schema/contentMediaType", "replace", "B", 1],
      ["paths/~1fable/post/requestBody/content/application~1json/schema/contentEncoding", "replace", "B", 1],
      ["paths/~1fable/post/responses/200/content/application~1json/schema/contentSchema", "remove", "B", 1],
      ["paths/~1fable/post/responses/200/content/application~1json/schema/contentMediaType", "replace", "B", 1],
      ["paths/~1fable/post/responses/200/content/application~1json/schema/contentEncoding", "replace", "B", 1],
      [
        "paths/~1indigo/post/requestBody/content/application~1json/schema/properties/jasper/contentMediaType",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1indigo/post/requestBody/content/application~1json/schema/properties/jasper/contentEncoding",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1indigo/post/requestBody/content/application~1json/schema/properties/jasper/contentSchema",
        "add",
        "B",
        1,
      ],
      [
        "paths/~1indigo/post/responses/200/content/application~1json/schema/properties/jasper/contentMediaType",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1indigo/post/responses/200/content/application~1json/schema/properties/jasper/contentEncoding",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1indigo/post/responses/200/content/application~1json/schema/properties/jasper/contentSchema",
        "add",
        "N",
        1,
      ],
      [
        "paths/~1maple/post/requestBody/content/application~1json/schema/properties/nectar/properties/onyx/contentMediaType",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1maple/post/requestBody/content/application~1json/schema/properties/nectar/properties/onyx/contentEncoding",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1maple/post/requestBody/content/application~1json/schema/properties/nectar/properties/onyx/contentSchema",
        "add",
        "B",
        1,
      ],
      [
        "paths/~1maple/post/responses/200/content/application~1json/schema/properties/nectar/properties/onyx/contentMediaType",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1maple/post/responses/200/content/application~1json/schema/properties/nectar/properties/onyx/contentEncoding",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1maple/post/responses/200/content/application~1json/schema/properties/nectar/properties/onyx/contentSchema",
        "add",
        "N",
        1,
      ],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-002",
    title:
      "`contentType` of encoding `f` in Request Body content (multipart/form-amber) from `application/xml` to `application/json` (+3 more)",
    covers: ["cmx:libopenapi:what-changed/model/encoding_test.go::TestCompareEncoding_Modified"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "multipart/form-amber": {
                    encoding: {
                      f: {
                        contentType: "application/xml",
                        headers: { birch: { description: "Text 2" } },
                        explode: false,
                        allowReserved: false,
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
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "multipart/form-amber": {
                    encoding: {
                      f: {
                        contentType: "application/json",
                        headers: { birch: { description: "Text 3" } },
                        explode: true,
                        allowReserved: true,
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
      ["paths/~1x/post/requestBody/content/multipart~1form-amber/encoding/f/contentType", "replace", "B", 1],
      [
        "paths/~1x/post/requestBody/content/multipart~1form-amber/encoding/f/headers/birch/description",
        "replace",
        "A",
        1,
      ],
      ["paths/~1x/post/requestBody/content/multipart~1form-amber/encoding/f/explode", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/multipart~1form-amber/encoding/f/allowReserved", "replace", "N", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-003",
    title: "headers `birch` from encoding `f` in Request Body content (multipart/form-amber) (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/encoding_test.go::TestCompareEncoding_Removed"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "multipart/form-amber": {
                    encoding: { f: { headers: { birch: { description: "Text 2" } }, style: "date" } },
                  },
                },
              },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/x": { post: { requestBody: { content: { "multipart/form-amber": { encoding: { f: {} } } } } } } },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/multipart~1form-amber/encoding/f/headers", "remove", "N", 1],
      ["paths/~1x/post/requestBody/content/multipart~1form-amber/encoding/f/style", "remove", "B", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-004",
    title: "`schema` in Request Body content (application/json) (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_AddSchema"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": {} } } },
            get: { responses: { "200": { description: "Text 2", content: { "application/json": {} } } } },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { type: "string" } } } } },
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { type: "string" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/schema", "add", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema", "add", "N", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-005",
    title:
      "`contentType` of encoding `amber` in Request Body content (application/json) from `text/plain` to `text/html` (+3 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_BothEncodingTypes"],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    encoding: { amber: { contentType: "text/plain" } },
                    itemEncoding: { contentType: "application/json" },
                  },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      encoding: { amber: { contentType: "text/plain" } },
                      itemEncoding: { contentType: "application/json" },
                    },
                  },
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
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    encoding: { amber: { contentType: "text/html" } },
                    itemEncoding: { contentType: "application/xml" },
                  },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      encoding: { amber: { contentType: "text/html" } },
                      itemEncoding: { contentType: "application/xml" },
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
      ["paths/~1x/post/requestBody/content/application~1json/encoding/amber/contentType", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/itemEncoding/contentType", "replace", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/encoding/amber/contentType", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemEncoding/contentType", "replace", "U", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-006",
    title: "annotation (prefixEncoding) from Request Body content (application/json) (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_EmptyPrefixEncodingPresence#1",
    ],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { prefixEncoding: [] } } } },
            get: {
              responses: { "200": { description: "Text 2", content: { "application/json": { prefixEncoding: [] } } } },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": {} } } },
            get: { responses: { "200": { description: "Text 2", content: { "application/json": {} } } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/prefixEncoding", "remove", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/prefixEncoding", "remove", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-007",
    title: "annotation (prefixEncoding) to Request Body content (application/json) (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_EmptyPrefixEncodingPresence#2",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": {} } } },
            get: { responses: { "200": { description: "Text 2", content: { "application/json": {} } } } },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { prefixEncoding: [] } } } },
            get: {
              responses: { "200": { description: "Text 2", content: { "application/json": { prefixEncoding: [] } } } },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/prefixEncoding", "add", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/prefixEncoding", "add", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-008",
    title: "`prefixEncoding` from encoding `amber` in Request Body content (application/json) (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_EmptyPrefixEncodingPresence#3",
    ],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { encoding: { amber: { prefixEncoding: [] } } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { encoding: { amber: { prefixEncoding: [] } } } },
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
            post: { requestBody: { content: { "application/json": { encoding: { amber: {} } } } } },
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { encoding: { amber: {} } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/encoding/amber/prefixEncoding", "remove", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/encoding/amber/prefixEncoding", "remove", "N", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-009",
    title: "`prefixEncoding` to itemEncoding in Request Body content (application/json) (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_EmptyPrefixEncodingPresence#4",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { itemEncoding: {} } } } },
            get: {
              responses: { "200": { description: "Text 2", content: { "application/json": { itemEncoding: {} } } } },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { itemEncoding: { prefixEncoding: [] } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { itemEncoding: { prefixEncoding: [] } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/itemEncoding/prefixEncoding", "add", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemEncoding/prefixEncoding", "add", "U", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-010",
    title: "extension `x-birch` of Request Body content (application/json) (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_EncodingExtensions#1"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { encoding: { amber: { "x-birch": "cedar" } } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { encoding: { amber: { "x-birch": "cedar" }, "x-file": {} } } },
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
            post: { requestBody: { content: { "application/json": { encoding: { amber: { "x-birch": "delta" } } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { encoding: { amber: { "x-birch": "delta" }, "x-file": {} } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/encoding/amber/x-birch", "replace", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/encoding/amber/x-birch", "replace", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-011",
    title:
      "`x-amber` of prefixEncoding[0] in Request Body content (application/json) from `birch` to `ember` (+3 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_EncodingExtensions#2"],
    notes: ["RC-conv-extensions-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    prefixEncoding: [{ "x-amber": "birch" }],
                    itemEncoding: { "x-cedar": "delta" },
                  },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      prefixEncoding: [{ "x-amber": "birch" }],
                      itemEncoding: { "x-cedar": "delta" },
                    },
                  },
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
            post: {
              requestBody: {
                content: { "application/json": { prefixEncoding: [{ "x-amber": "ember" }], itemEncoding: {} } },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { prefixEncoding: [{ "x-amber": "ember" }], itemEncoding: {} } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/prefixEncoding/0/x-amber", "replace", "U", 1],
      ["paths/~1x/post/requestBody/content/application~1json/itemEncoding/x-cedar", "remove", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/prefixEncoding/0/x-amber", "replace", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemEncoding/x-cedar", "remove", "U", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-012",
    title: "annotation (prefixEncoding) from Request Body content (application/json) (+3 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_EncodingRulesConfigurable"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    prefixEncoding: [{ contentType: "application/json" }],
                    itemEncoding: { itemEncoding: { contentType: "amber/birch" } },
                  },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      prefixEncoding: [{ contentType: "application/json" }],
                      itemEncoding: { itemEncoding: { contentType: "amber/birch" } },
                    },
                  },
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
            post: { requestBody: { content: { "application/json": { itemEncoding: {} } } } },
            get: {
              responses: { "200": { description: "Text 2", content: { "application/json": { itemEncoding: {} } } } },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/prefixEncoding", "remove", "A", 1],
      ["paths/~1x/post/requestBody/content/application~1json/itemEncoding/itemEncoding", "remove", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/prefixEncoding", "remove", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemEncoding/itemEncoding", "remove", "U", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-013",
    title: "examples `amber` to Request Body content (application/json) (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_ExampleAdded_AppearsInMap"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": {} } } },
            get: { responses: { "200": { description: "Text 2", content: { "application/json": {} } } } },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { examples: { amber: { summary: "Text 3", value: "Text 4" } } } },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { examples: { amber: { summary: "Text 3", value: "Text 4" } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/examples", "add", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/examples", "add", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-014",
    title: "annotation (example) to Request Body content (application/json) (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_ExampleChangedToMap"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": {} } } },
            get: { responses: { "200": { description: "Text 2", content: { "application/json": {} } } } },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { example: { amber: "Text 3", birch: "Text 4" } } } },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { example: { amber: "Text 3", birch: "Text 4" } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/example", "add", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/example", "add", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-015",
    title: "annotation (example) from Request Body content (application/json) (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_ExampleMapRemoved"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { example: { amber: "Text 2", birch: "Text 3" } } } },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 4",
                  content: { "application/json": { example: { amber: "Text 2", birch: "Text 3" } } },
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
            post: { requestBody: { content: { "application/json": {} } } },
            get: { responses: { "200": { description: "Text 4", content: { "application/json": {} } } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/example", "remove", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/example", "remove", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-016",
    title: "examples `amber` from Request Body content (application/json) (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_ExampleRemoved_AppearsInMap"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { examples: { amber: { summary: "Text 2", value: "Text 3" } } } },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 4",
                  content: { "application/json": { examples: { amber: { summary: "Text 2", value: "Text 3" } } } },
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
            post: { requestBody: { content: { "application/json": {} } } },
            get: { responses: { "200": { description: "Text 4", content: { "application/json": {} } } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/examples", "remove", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/examples", "remove", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-017",
    title: "`value` of example `amber` in Request Body content (application/json) from `Text 2` to `Text 4` (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_ExamplesModified_WithCustomBreakingRule",
    ],
    notes: ["RC-harness-custom-rule-config"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { examples: { amber: { value: "Text 2" } } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 3",
                  content: { "application/json": { examples: { amber: { value: "Text 2" } } } },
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
            post: { requestBody: { content: { "application/json": { examples: { amber: { value: "Text 4" } } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 3",
                  content: { "application/json": { examples: { amber: { value: "Text 4" } } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/examples/amber/value", "replace", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/examples/amber/value", "replace", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-018",
    title: "example `amber` in Request Body content (application/json) (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_ExamplesRemoved"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { examples: { amber: { value: "Text 2" } } } } } },
            get: {
              responses: {
                "200": {
                  description: "Text 3",
                  content: { "application/json": { examples: { amber: { value: "Text 2" } } } },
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
            post: { requestBody: { content: { "application/json": { examples: {} } } } },
            get: { responses: { "200": { description: "Text 3", content: { "application/json": { examples: {} } } } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/examples/amber", "remove", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/examples/amber", "remove", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-019",
    title: "extension `x-amber` from Request Body content (application/json) (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_ExtensionRemovedIsBreaking#1",
    ],
    notes: ["RC-conv-extensions-annotation"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { "x-amber": "birch" } } } },
            get: {
              responses: { "200": { description: "Text 2", content: { "application/json": { "x-amber": "birch" } } } },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": {} } } },
            get: { responses: { "200": { description: "Text 2", content: { "application/json": {} } } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/x-amber", "remove", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/x-amber", "remove", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-020",
    title: "extension `x-amber` to Request Body content (application/json) (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_ExtensionRemovedIsBreaking#2",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": {} } } },
            get: { responses: { "200": { description: "Text 2", content: { "application/json": {} } } } },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { "x-amber": "birch" } } } },
            get: {
              responses: { "200": { description: "Text 2", content: { "application/json": { "x-amber": "birch" } } } },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/x-amber", "add", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/x-amber", "add", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-021",
    title: "annotation (itemEncoding) to Request Body content (application/json) (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_ItemEncodingAdded"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": {} } } },
            get: { responses: { "200": { description: "Text 2", content: { "application/json": {} } } } },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { itemEncoding: { contentType: "amber/birch", allowReserved: true } } },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { itemEncoding: { contentType: "amber/birch", allowReserved: true } },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/itemEncoding", "add", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemEncoding", "add", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-022",
    title:
      "`contentType` of itemEncoding in Request Body content (application/json) from `amber/birch` to `amber/cedar` (+3 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_ItemEncodingModified"],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { itemEncoding: { contentType: "amber/birch", allowReserved: true } } },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { itemEncoding: { contentType: "amber/birch", allowReserved: true } },
                  },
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
            post: {
              requestBody: {
                content: { "application/json": { itemEncoding: { contentType: "amber/cedar", allowReserved: false } } },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { itemEncoding: { contentType: "amber/cedar", allowReserved: false } },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/itemEncoding/contentType", "replace", "U", 1],
      ["paths/~1x/post/requestBody/content/application~1json/itemEncoding/allowReserved", "replace", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemEncoding/contentType", "replace", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemEncoding/allowReserved", "replace", "U", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-023",
    title: "annotation (itemEncoding) from Request Body content (application/json) (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_ItemEncodingRemovedIsBreaking",
    ],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { itemEncoding: { contentType: "amber/birch" } } } },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { itemEncoding: { contentType: "amber/birch" } } },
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
            post: { requestBody: { content: { "application/json": {} } } },
            get: { responses: { "200": { description: "Text 2", content: { "application/json": {} } } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/itemEncoding", "remove", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemEncoding", "remove", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-024",
    title: "annotation (itemSchema) to Request Body content (application/json) (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_ItemSchemaAdded"],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": {} } } },
            get: { responses: { "200": { description: "Text 2", content: { "application/json": {} } } } },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": { itemSchema: { type: "object", properties: { id: { type: "string" } } } },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { itemSchema: { type: "object", properties: { id: { type: "string" } } } },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/itemSchema", "add", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemSchema", "add", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-025",
    title:
      "`type` of itemSchema.properties.id in Request Body content (application/json) from `string` to `integer` (+3 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_ItemSchemaModified"],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { itemSchema: { properties: { id: { type: "string" } } } } },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { itemSchema: { properties: { id: { type: "string" } } } } },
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
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    itemSchema: { properties: { id: { type: "integer" }, amber: { type: "integer" } } },
                  },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      itemSchema: { properties: { id: { type: "integer" }, amber: { type: "integer" } } },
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
      ["paths/~1x/post/requestBody/content/application~1json/itemSchema/properties/id/type", "replace", "U", 1],
      ["paths/~1x/post/requestBody/content/application~1json/itemSchema/properties/amber", "add", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemSchema/properties/id/type", "replace", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemSchema/properties/amber", "add", "U", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-026",
    title: "annotation (itemSchema) from Request Body content (application/json) (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_ItemSchemaRemoved"],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": { itemSchema: { type: "object", properties: { id: { type: "string" } } } },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { itemSchema: { type: "object", properties: { id: { type: "string" } } } },
                  },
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
            post: { requestBody: { content: { "application/json": {} } } },
            get: { responses: { "200": { description: "Text 2", content: { "application/json": {} } } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/itemSchema", "remove", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemSchema", "remove", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-027",
    title: "annotation (example) of Request Body content (application/json) from `Text 2` to `Text 4` (+5 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_Modify"],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    example: "Text 2",
                    itemSchema: { type: "string" },
                    itemEncoding: { contentType: "application/json" },
                  },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 3",
                  content: {
                    "application/json": {
                      example: "Text 2",
                      itemSchema: { type: "string" },
                      itemEncoding: { contentType: "application/json" },
                    },
                  },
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
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    example: "Text 4",
                    itemSchema: { type: "int" },
                    itemEncoding: { contentType: "amber/birch" },
                  },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 3",
                  content: {
                    "application/json": {
                      example: "Text 4",
                      itemSchema: { type: "int" },
                      itemEncoding: { contentType: "amber/birch" },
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
      ["paths/~1x/post/requestBody/content/application~1json/example", "replace", "A", 1],
      ["paths/~1x/post/requestBody/content/application~1json/itemSchema/type", "replace", "U", 1],
      ["paths/~1x/post/requestBody/content/application~1json/itemEncoding/contentType", "replace", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/example", "replace", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemSchema/type", "replace", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemEncoding/contentType", "replace", "U", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-028",
    title: "type definition from `string` to `int` in Request Body content (application/json) (+11 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_ModifyObjects"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { type: "string" },
                    example: "Text 2",
                    examples: { amber: { value: "Text 3" } },
                    itemEncoding: { contentType: "birch/cedar" },
                    encoding: { delta: { contentType: "application/json" } },
                    "x-ember": "fable",
                  },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 4",
                  content: {
                    "application/json": {
                      schema: { type: "string" },
                      example: "Text 2",
                      examples: { amber: { value: "Text 3" } },
                      itemEncoding: { contentType: "birch/cedar" },
                      encoding: { delta: { contentType: "application/json" } },
                      "x-ember": "fable",
                    },
                  },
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
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { type: "int" },
                    example: "Text 5",
                    examples: { amber: { value: "Text 6" } },
                    itemEncoding: { contentType: "birch/cedar/garnet" },
                    encoding: { delta: { contentType: "application/xml" } },
                    "x-ember": "harbor",
                  },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 4",
                  content: {
                    "application/json": {
                      schema: { type: "int" },
                      example: "Text 5",
                      examples: { amber: { value: "Text 6" } },
                      itemEncoding: { contentType: "birch/cedar/garnet" },
                      encoding: { delta: { contentType: "application/xml" } },
                      "x-ember": "harbor",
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
      ["paths/~1x/post/requestBody/content/application~1json/schema/type", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/example", "replace", "A", 1],
      ["paths/~1x/post/requestBody/content/application~1json/examples/amber/value", "replace", "A", 1],
      ["paths/~1x/post/requestBody/content/application~1json/itemEncoding/contentType", "replace", "U", 1],
      ["paths/~1x/post/requestBody/content/application~1json/encoding/delta/contentType", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/x-ember", "replace", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/type", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/example", "replace", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/examples/amber/value", "replace", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemEncoding/contentType", "replace", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/encoding/delta/contentType", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/x-ember", "replace", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-029",
    title: "annotation (example) of Request Body content (application/json) (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_Modify_Examples"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { example: { amber: "Text 2" } } } } },
            get: {
              responses: {
                "200": { description: "Text 3", content: { "application/json": { example: { amber: "Text 2" } } } },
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
            post: {
              requestBody: { content: { "application/json": { example: { amber: "Text 2", birch: "Text 4" } } } },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 3",
                  content: { "application/json": { example: { amber: "Text 2", birch: "Text 4" } } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/example", "replace", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/example", "replace", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-030",
    title:
      "`prefixEncoding.0.contentType` of encoding `amber` in Request Body content (application/json) from `application/json` to `application/xml` (+5 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_NestedEncoding"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    encoding: {
                      amber: {
                        prefixEncoding: [{ contentType: "application/json" }],
                        itemEncoding: { contentType: "birch/cedar" },
                      },
                      form: { encoding: { delta: { contentType: "text/plain" } } },
                    },
                  },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      encoding: {
                        amber: {
                          prefixEncoding: [{ contentType: "application/json" }],
                          itemEncoding: { contentType: "birch/cedar" },
                        },
                        form: { encoding: { delta: { contentType: "text/plain" } } },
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
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    encoding: {
                      amber: {
                        prefixEncoding: [{ contentType: "application/xml" }],
                        itemEncoding: { contentType: "birch/ember" },
                      },
                      form: {},
                    },
                  },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      encoding: {
                        amber: {
                          prefixEncoding: [{ contentType: "application/xml" }],
                          itemEncoding: { contentType: "birch/ember" },
                        },
                        form: {},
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
      [
        "paths/~1x/post/requestBody/content/application~1json/encoding/amber/prefixEncoding/0/contentType",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1x/post/requestBody/content/application~1json/encoding/amber/itemEncoding/contentType",
        "replace",
        "B",
        1,
      ],
      ["paths/~1x/post/requestBody/content/application~1json/encoding/form/encoding", "remove", "N", 1],
      [
        "paths/~1x/get/responses/200/content/application~1json/encoding/amber/prefixEncoding/0/contentType",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1x/get/responses/200/content/application~1json/encoding/amber/itemEncoding/contentType",
        "replace",
        "B",
        1,
      ],
      ["paths/~1x/get/responses/200/content/application~1json/encoding/form/encoding", "remove", "N", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-031",
    title:
      "`contentType` of encoding `amber` in Request Body content (application/json) from `text/plain` to `text/ember` (+3 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_NestedEncoding_Modified"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    encoding: {
                      form: { encoding: { amber: { contentType: "text/plain" } } },
                      birch: { prefixEncoding: [{ itemEncoding: { contentType: "cedar/delta" } }] },
                    },
                  },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      encoding: {
                        form: { encoding: { amber: { contentType: "text/plain" } } },
                        birch: { prefixEncoding: [{ itemEncoding: { contentType: "cedar/delta" } }] },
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
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    encoding: {
                      form: { encoding: { amber: { contentType: "text/ember" } } },
                      birch: { prefixEncoding: [{ itemEncoding: { contentType: "cedar/fable" } }] },
                    },
                  },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      encoding: {
                        form: { encoding: { amber: { contentType: "text/ember" } } },
                        birch: { prefixEncoding: [{ itemEncoding: { contentType: "cedar/fable" } }] },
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
      [
        "paths/~1x/post/requestBody/content/application~1json/encoding/form/encoding/amber/contentType",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1x/post/requestBody/content/application~1json/encoding/birch/prefixEncoding/0/itemEncoding/contentType",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1x/get/responses/200/content/application~1json/encoding/form/encoding/amber/contentType",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1x/get/responses/200/content/application~1json/encoding/birch/prefixEncoding/0/itemEncoding/contentType",
        "replace",
        "B",
        1,
      ],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-032",
    title: "no change",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_NoChangesWithItemFields"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { itemSchema: {}, itemEncoding: {} } } },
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
                "200": { description: "Text 2", content: { "application/json": { itemSchema: {}, itemEncoding: {} } } },
              },
            },
          },
        },
      },
    ],
    expect: [],
  },
  {
    id: "AD-MEDIA-TYPES-033",
    title:
      "`contentType` of prefixEncoding[1] in Request Body content (application/json) from `amber/birch` to `amber/cedar` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_PrefixEncoding#1"],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { prefixEncoding: [{}, { contentType: "amber/birch" }] } },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { prefixEncoding: [{}, { contentType: "amber/birch" }] } },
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
            post: {
              requestBody: {
                content: { "application/json": { prefixEncoding: [{}, { contentType: "amber/cedar" }] } },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { prefixEncoding: [{}, { contentType: "amber/cedar" }] } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/prefixEncoding/1/contentType", "replace", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/prefixEncoding/1/contentType", "replace", "U", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-034",
    title: "item [1] from prefixEncoding in Request Body content (application/json) (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_PrefixEncoding#2"],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { prefixEncoding: [{}, { contentType: "amber/birch" }] } },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { prefixEncoding: [{}, { contentType: "amber/birch" }] } },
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
            post: { requestBody: { content: { "application/json": { prefixEncoding: [{}] } } } },
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { prefixEncoding: [{}] } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/prefixEncoding/1", "remove", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/prefixEncoding/1", "remove", "U", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-035",
    title: "item [2] to prefixEncoding in Request Body content (application/json) (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_PrefixEncoding#3"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { prefixEncoding: [{}, {}] } } } },
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { prefixEncoding: [{}, {}] } } },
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
            post: {
              requestBody: {
                content: { "application/json": { prefixEncoding: [{}, {}, { contentType: "text/plain" }] } },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { prefixEncoding: [{}, {}, { contentType: "text/plain" }] } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/prefixEncoding/2", "add", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/prefixEncoding/2", "add", "U", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-036",
    title:
      "`contentType` of prefixEncoding[0] in Request Body content (application/json) from `application/json` to `amber/birch` (+3 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_PrefixEncoding#4"],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    prefixEncoding: [{ contentType: "application/json" }, { contentType: "amber/birch" }],
                  },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      prefixEncoding: [{ contentType: "application/json" }, { contentType: "amber/birch" }],
                    },
                  },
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
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    prefixEncoding: [{ contentType: "amber/birch" }, { contentType: "application/json" }],
                  },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      prefixEncoding: [{ contentType: "amber/birch" }, { contentType: "application/json" }],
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
      ["paths/~1x/post/requestBody/content/application~1json/prefixEncoding/0/contentType", "replace", "U", 1],
      ["paths/~1x/post/requestBody/content/application~1json/prefixEncoding/1/contentType", "replace", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/prefixEncoding/0/contentType", "replace", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/prefixEncoding/1/contentType", "replace", "U", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-037",
    title:
      "`contentType` of prefixEncoding[1] in Request Body content (application/json) from `b/b` to `x/x` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_PrefixEncodingIndex#1"],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { prefixEncoding: [{}, { contentType: "b/b" }] } } },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { prefixEncoding: [{}, { contentType: "b/b" }] } },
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
            post: {
              requestBody: { content: { "application/json": { prefixEncoding: [{}, { contentType: "x/x" }] } } },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { prefixEncoding: [{}, { contentType: "x/x" }] } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/prefixEncoding/1/contentType", "replace", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/prefixEncoding/1/contentType", "replace", "U", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-038",
    title:
      "`contentType` of prefixEncoding[0] in Request Body content (application/json) from `a/a` to `x/x` (+3 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_PrefixEncodingIndex#2"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": { prefixEncoding: [{ contentType: "a/a" }, {}, { contentType: "c/c" }] },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { prefixEncoding: [{ contentType: "a/a" }, {}, { contentType: "c/c" }] },
                  },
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
            post: {
              requestBody: {
                content: {
                  "application/json": { prefixEncoding: [{ contentType: "x/x" }, {}, { contentType: "y/y" }] },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { prefixEncoding: [{ contentType: "x/x" }, {}, { contentType: "y/y" }] },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/prefixEncoding/0/contentType", "replace", "U", 1],
      ["paths/~1x/post/requestBody/content/application~1json/prefixEncoding/2/contentType", "replace", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/prefixEncoding/0/contentType", "replace", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/prefixEncoding/2/contentType", "replace", "U", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-039",
    title: "item [2] from prefixEncoding in Request Body content (application/json) (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_PrefixEncodingIndex#3"],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { prefixEncoding: [{}, {}, { contentType: "c/c" }] } } },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { prefixEncoding: [{}, {}, { contentType: "c/c" }] } },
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
            post: { requestBody: { content: { "application/json": { prefixEncoding: [{}, {}] } } } },
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { prefixEncoding: [{}, {}] } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/prefixEncoding/2", "remove", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/prefixEncoding/2", "remove", "U", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-040",
    title: "item [3] to prefixEncoding in Request Body content (application/json) (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_PrefixEncodingIndex#4"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { prefixEncoding: [{}, {}, {}] } } } },
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { prefixEncoding: [{}, {}, {}] } } },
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
            post: {
              requestBody: {
                content: { "application/json": { prefixEncoding: [{}, {}, {}, { contentType: "d/d" }] } },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { prefixEncoding: [{}, {}, {}, { contentType: "d/d" }] } },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/prefixEncoding/3", "add", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/prefixEncoding/3", "add", "U", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-041",
    title:
      "`prefixEncoding.1.contentType` of encoding `amber` in Request Body content (application/json) from `b/b` to `x/x` (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_PrefixEncodingIndex#5"],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": { encoding: { amber: { prefixEncoding: [{}, { contentType: "b/b" }] } } },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { encoding: { amber: { prefixEncoding: [{}, { contentType: "b/b" }] } } },
                  },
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
            post: {
              requestBody: {
                content: {
                  "application/json": { encoding: { amber: { prefixEncoding: [{}, { contentType: "x/x" }] } } },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": { encoding: { amber: { prefixEncoding: [{}, { contentType: "x/x" }] } } },
                  },
                },
              },
            },
          },
        },
      },
    ],
    expect: [
      [
        "paths/~1x/post/requestBody/content/application~1json/encoding/amber/prefixEncoding/1/contentType",
        "replace",
        "B",
        1,
      ],
      [
        "paths/~1x/get/responses/200/content/application~1json/encoding/amber/prefixEncoding/1/contentType",
        "replace",
        "B",
        1,
      ],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-042",
    title: "`schema` in Request Body content (application/json) (+1 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_RemoveSchema"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { schema: { type: "string" } } } } },
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { type: "string" } } } },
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
            post: { requestBody: { content: { "application/json": {} } } },
            get: { responses: { "200": { description: "Text 2", content: { "application/json": {} } } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/schema", "remove", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema", "remove", "B", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-043",
    title: "maxLength validator of `amber` from `20` to `10` in Request Body content (application/json) (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_SchemaAndEncodingIndependent#1",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { amber: { maxLength: 20 } } } } },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { birch: { enum: ["cedar"] }, amber: { maxLength: 20 } } },
                    },
                  },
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
            post: {
              requestBody: {
                content: { "application/json": { schema: { properties: { amber: { maxLength: 10 } } } } },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { birch: { enum: ["cedar"] }, amber: { maxLength: 10 } } },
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
      ["paths/~1x/post/requestBody/content/application~1json/schema/properties/amber/maxLength", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/properties/amber/maxLength", "replace", "N", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-044",
    title:
      "`contentType` of encoding `amber` in Request Body content (application/json) from `text/plain` to `application/json` (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_SchemaAndEncodingIndependent#2",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { encoding: { amber: { contentType: "text/plain" } } } } },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { birch: { enum: ["cedar"] } } },
                      encoding: { amber: { contentType: "text/plain" } },
                    },
                  },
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
            post: {
              requestBody: {
                content: { "application/json": { encoding: { amber: { contentType: "application/json" } } } },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { birch: { enum: ["cedar"] } } },
                      encoding: { amber: { contentType: "application/json" } },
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
      ["paths/~1x/post/requestBody/content/application~1json/encoding/amber/contentType", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/encoding/amber/contentType", "replace", "B", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-045",
    title: "maxLength validator of `amber` from `20` to `10` in Request Body content (application/json) (+3 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/media_type_test.go::TestCompareMediaTypes_SchemaAndEncodingIndependent#3",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { properties: { amber: { maxLength: 20 } } },
                    encoding: { amber: { contentType: "text/plain" } },
                  },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { birch: { enum: ["cedar"] }, amber: { maxLength: 20 } } },
                      encoding: { amber: { contentType: "text/plain" } },
                    },
                  },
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
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    schema: { properties: { amber: { maxLength: 10 } } },
                    encoding: { amber: { contentType: "application/json" } },
                  },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      schema: { properties: { birch: { enum: ["cedar"] }, amber: { maxLength: 10 } } },
                      encoding: { amber: { contentType: "application/json" } },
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
      ["paths/~1x/post/requestBody/content/application~1json/schema/properties/amber/maxLength", "replace", "B", 1],
      ["paths/~1x/post/requestBody/content/application~1json/encoding/amber/contentType", "replace", "B", 1],
      ["paths/~1x/get/responses/200/content/application~1json/schema/properties/amber/maxLength", "replace", "N", 1],
      ["paths/~1x/get/responses/200/content/application~1json/encoding/amber/contentType", "replace", "B", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-046",
    title: "annotation (itemSchema) to Request Body content (application/json) (+3 more)",
    covers: ["cmx:libopenapi:what-changed/model/media_type_test.go::TestMediaTypeChanges_GetAllChanges_WithItemFields"],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": {} } } },
            get: { responses: { "200": { description: "Text 2", content: { "application/json": {} } } } },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    itemSchema: { type: "object" },
                    itemEncoding: { contentType: "application/json" },
                  },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      itemSchema: { type: "object" },
                      itemEncoding: { contentType: "application/json" },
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
      ["paths/~1x/post/requestBody/content/application~1json/itemSchema", "add", "A", 1],
      ["paths/~1x/post/requestBody/content/application~1json/itemEncoding", "add", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemSchema", "add", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemEncoding", "add", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-047",
    title: "item [1] `name` to itemSchema.required in Request Body content (application/json) (+3 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/media_type_test.go::TestMediaTypeChanges_TotalBreakingChanges_WithItemSchema",
    ],
    notes: ["RC-harness-32-fields-in-31-wrapper"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: {
              requestBody: { content: { "application/json": { itemSchema: { required: ["id"], properties: {} } } } },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { itemSchema: { required: ["id"], properties: {} } } },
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
            post: {
              requestBody: {
                content: {
                  "application/json": {
                    itemSchema: { required: ["id", "name"], properties: { name: { type: "string" } } },
                  },
                },
              },
            },
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "application/json": {
                      itemSchema: { required: ["id", "name"], properties: { name: { type: "string" } } },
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
      ["paths/~1x/post/requestBody/content/application~1json/itemSchema/required/1", "add", "U", 1],
      ["paths/~1x/post/requestBody/content/application~1json/itemSchema/properties/name", "add", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemSchema/required/1", "add", "U", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemSchema/properties/name", "add", "U", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-048",
    title: "annotation (itemSchema) to Request Body content (application/json) (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/openapi32_breaking_rules_test.go::TestItemSchemaAddedConfigurable#1",
      "cmx:libopenapi:what-changed/model/openapi32_breaking_rules_test.go::TestItemSchemaAddedConfigurable#2",
    ],
    notes: ["RC-harness-custom-rule-config"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": {} } } },
            get: { responses: { "200": { description: "Text 2", content: { "application/json": {} } } } },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { itemSchema: { type: "string" } } } } },
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { itemSchema: { type: "string" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/itemSchema", "add", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemSchema", "add", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-049",
    title: "annotation (itemSchema) from Request Body content (application/json) (+1 more)",
    covers: [
      "cmx:libopenapi:what-changed/model/openapi32_breaking_rules_test.go::TestItemSchemaConfigurableBreakingRules#1",
      "cmx:libopenapi:what-changed/model/openapi32_breaking_rules_test.go::TestItemSchemaConfigurableBreakingRules#2",
    ],
    notes: ["RC-harness-custom-rule-config"],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/x": {
            post: { requestBody: { content: { "application/json": { itemSchema: { type: "string" } } } } },
            get: {
              responses: {
                "200": { description: "Text 2", content: { "application/json": { itemSchema: { type: "string" } } } },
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
            post: { requestBody: { content: { "application/json": {} } } },
            get: { responses: { "200": { description: "Text 2", content: { "application/json": {} } } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1x/post/requestBody/content/application~1json/itemSchema", "remove", "A", 1],
      ["paths/~1x/get/responses/200/content/application~1json/itemSchema", "remove", "A", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-050",
    title: "media type `application/xml` to Request Body (+3 more)",
    covers: [
      "cmx:openapitools:ContentDiffTest.java::testAddedRequestContentTypeDiff",
      "cmx:openapitools:ContentDiffTest.java::testAddedResponseContentTypeDiff",
      "cmx:openapitools:ContentDiffTest.java::testContentDiffWithEmptyMediaTypes",
      "cmx:openapitools:ContentDiffTest.java::testRemovedRequestContentTypeDiff",
      "cmx:openapitools:ContentDiffTest.java::testRemovedResponseContentTypeDiff",
    ],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "Text 2" },
        paths: {
          "/amber/{id}": { get: { requestBody: { content: {} }, responses: {} } },
          "/birch/{id}": { get: { responses: { "200": { description: "Text 3", content: {} } } } },
          "/cedar/{id}": { get: { responses: {} } },
          "/delta/{id}": {
            get: { requestBody: { content: { "application/xml": { schema: { type: "string" } } } }, responses: {} },
          },
          "/ember/{id}": {
            get: {
              responses: {
                "200": { description: "Text 3", content: { "application/xml": { schema: { type: "string" } } } },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "Text 2" },
        paths: {
          "/amber/{id}": {
            get: { requestBody: { content: { "application/xml": { schema: { type: "string" } } } }, responses: {} },
          },
          "/birch/{id}": {
            get: {
              responses: {
                "200": { description: "Text 3", content: { "application/xml": { schema: { type: "string" } } } },
              },
            },
          },
          "/cedar/{id}": { get: { responses: {} } },
          "/delta/{id}": { get: { requestBody: { content: {} }, responses: {} } },
          "/ember/{id}": { get: { responses: { "200": { description: "Text 3", content: {} } } } },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1{id}/get/requestBody/content/application~1xml", "add", "N", 1],
      ["paths/~1birch~1{id}/get/responses/200/content/application~1xml", "add", "N", 1],
      ["paths/~1delta~1{id}/get/requestBody/content/application~1xml", "remove", "B", 1],
      ["paths/~1ember~1{id}/get/responses/200/content/application~1xml", "remove", "B", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-051",
    title: "`schema` in Response 200 content (application/json) (+1 more)",
    covers: ["cmx:openapitools:ContentDiffTest.java::testContentDiffWithOneEmptyMediaType"],
    notes: ["TE-openapitools-response-schema-added-incompatible"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "Text 2" },
        paths: {
          "/amber/{id}": {
            get: { responses: { "200": { description: "Text 3", content: { "application/json": {} } } } },
          },
        },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "Text 2" },
        paths: {
          "/amber/{id}": {
            get: {
              responses: {
                "200": {
                  description: "Text 3",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            User: {
              type: "object",
              properties: {
                id: { type: "integer", format: "int32" },
                birch: { type: "integer", format: "int32" },
                name: { type: "string" },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1{id}/get/responses/200/content/application~1json/schema", "add", "N", 1],
      ["components/schemas/User", "add", "N", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-052",
    title: "no change",
    covers: ["cmx:openapitools:ContentDiffTest.java::testSameContentDiff"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "Text 2" },
        paths: {
          "/amber/{id}": {
            get: {
              responses: {
                "200": {
                  description: "Text 3",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } },
                },
              },
            },
          },
        },
        components: { schemas: { User: {} } },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "Text 2" },
        paths: {
          "/amber/{id}": {
            get: {
              responses: {
                "200": {
                  description: "Text 3",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } },
                },
              },
            },
          },
        },
        components: { schemas: { User: {} } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-MEDIA-TYPES-053",
    title: "`schema` in Response 200 content (application/json) (+3 more)",
    covers: [
      "cmx:openapitools:ResponseAddedContentSchemaTest.java::testDiffCanBeRendered",
      "cmx:openapitools:ResponseAddedContentSchemaTest.java::testDiffDifferent",
      "cmx:oasdiff:diff/diff_error_test.go::TestDiff_MediaTypeNil",
      "cmx:oasdiff:diff/diff_error_test.go::TestDiff_PathItemNil",
      "cmx:oasdiff:diff/diff_error_test.go::TestDiff_SchemaRefNil",
      "cmx:oasdiff:diff/diff_test.go::TestSchemaDiff_ObjectEnumNoDiff",
    ],
    notes: ["RC-harness-diff-report-structure"],
    docs: [
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "x-birch": { schema: {} } },
                  content: { "application/json": {} },
                },
                default: {
                  description: "Text 3",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Cedar" } } },
                },
              },
            },
          },
          "/amber/{delta}": {
            get: {
              responses: {
                "200": {
                  description: "Text 4",
                  content: { "application/json": { $ref: "#/components/schemas/Amber" } },
                },
                default: {
                  description: "Text 3",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Cedar" } } },
                },
              },
            },
          },
          "/fable/{garnet}": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Harbor" } } },
                },
              },
              "x-indigo-jasper-kestrel": "Lagoon",
            },
          },
        },
        components: {
          schemas: {
            Ember: {},
            Amber: { type: "array", items: { $ref: "#/components/schemas/Ember" } },
            Cedar: {},
            Maple: { properties: { nectar: { items: { $ref: "#/components/schemas/Harbor" } } } },
            Harbor: { properties: { onyx: { enum: ["pepper"] } } },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { version: "1.0.0", title: "Text 1" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  headers: { "x-birch": { schema: {} } },
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } },
                },
                default: {
                  description: "Text 3",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Cedar" } } },
                },
              },
            },
          },
          "/amber/{delta}": {
            get: {
              responses: {
                "200": {
                  description: "Text 4",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Amber" } } },
                },
                default: {
                  description: "Text 3",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Cedar" } } },
                },
              },
            },
          },
          "/fable/{garnet}": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Harbor" } } },
                },
              },
              "x-indigo-jasper-kestrel": "Lagoon",
            },
          },
        },
        components: {
          schemas: {
            Ember: {},
            Amber: { type: "array", items: { $ref: "#/components/schemas/Ember" } },
            Cedar: {},
            Maple: { properties: { nectar: { items: { $ref: "#/components/schemas/Harbor" } } } },
            Harbor: { properties: { onyx: { enum: ["pepper"] } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber/get/responses/200/content/application~1json/schema", "add", "N", 1],
      ["paths/~1amber~1{delta}/get/responses/200/content/application~1json/type", "remove", "A", 1],
      ["paths/~1amber~1{delta}/get/responses/200/content/application~1json/items", "remove", "A", 1],
      ["paths/~1amber~1{delta}/get/responses/200/content/application~1json/schema", "add", "N", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-054",
    title: "no change",
    covers: [
      "cmx:openapitools:SchemaDiffTest.java::renderShowsNoDifferencesWhenCSVMediaTypeResponseExampleIsByteArray",
    ],
    notes: ["HA-openapitools-noop-or-render-only"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber/birch/cedar": { get: { responses: {}, security: [{ Bearer: [] }] } } },
      },
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "1.0.0" },
        paths: { "/amber/birch/cedar": { get: { responses: {}, security: [{ Bearer: [] }] } } },
      },
    ],
    expect: [],
  },
  {
    id: "AD-MEDIA-TYPES-055",
    title: "media type `application/xml` to Request Body (+3 more)",
    covers: [
      "cmx:openapitools:backcompat/ContentBCTest.java::changedButCompatible",
      "cmx:openapitools:backcompat/ContentBCTest.java::requestDecreased",
      "cmx:openapitools:backcompat/ContentBCTest.java::responseDecreased",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: { requestBody: { content: {} }, responses: { "200": { description: "Text 2", content: {} } } },
          },
          "/birch": {
            post: { requestBody: { content: { "application/text": { schema: { type: "string" } } } }, responses: {} },
          },
          "/cedar": {
            post: {
              responses: {
                "200": { description: "Text 2", content: { "application/text": { schema: { type: "string" } } } },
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
            post: {
              requestBody: { content: { "application/xml": { schema: { type: "string" } } } },
              responses: {
                "200": { description: "Text 2", content: { "application/xml": { schema: { type: "string" } } } },
              },
            },
          },
          "/birch": { post: { requestBody: { content: {} }, responses: {} } },
          "/cedar": { post: { responses: { "200": { description: "Text 2", content: {} } } } },
        },
      },
    ],
    expect: [
      ["paths/~1amber/post/requestBody/content/application~1xml", "add", "N", 1],
      ["paths/~1amber/post/responses/200/content/application~1xml", "add", "N", 1],
      ["paths/~1birch/post/requestBody/content/application~1text", "remove", "B", 1],
      ["paths/~1cedar/post/responses/200/content/application~1text", "remove", "B", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-056",
    title: "document metadata (info.title) from `Text 1` to `Text 3` (+2 more)",
    covers: [
      "cmx:oasdiff:checker/check_media_type_schema_existence_test.go::TestMediaTypeSchemaExistence#1",
      "cmx:oasdiff:checker/one_sided_media_type_schema_test.go::TestWalkModifiedSchemasSkipsOneSidedMediaTypeSchema#1",
      "oasdiff:request-body-media-type-schema-added",
      "oasdiff:request-body-media-type-schema-removed",
      "oasdiff:response-body-media-type-schema-added",
      "oasdiff:response-body-media-type-schema-removed",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: { content: { "application/json": {} } },
              responses: { "200": { description: "Text 2", content: { "application/json": {} } } },
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 3", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { type: "object", properties: { id: { type: "string" } } } } },
              },
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { type: "string" } } } },
              },
            },
          },
        },
      },
    ],
    expect: [
      ["info/title", "replace", "A", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema", "add", "B", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema", "add", "N", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-057",
    title: "document metadata (info.title) from `Text 1` to `Text 3` (+2 more)",
    covers: [
      "cmx:oasdiff:checker/check_media_type_schema_existence_test.go::TestMediaTypeSchemaExistence#2",
      "cmx:oasdiff:checker/one_sided_media_type_schema_test.go::TestWalkModifiedSchemasSkipsOneSidedMediaTypeSchema#2",
      "cmx:oasdiff:data/cases::media-type/response-schema-removed-is-an-error",
      "oasdiff:request-body-media-type-schema-added",
      "oasdiff:request-body-media-type-schema-removed",
      "oasdiff:response-body-media-type-schema-added",
      "oasdiff:response-body-media-type-schema-removed",
    ],
    docs: [
      {
        openapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { type: "object", properties: { id: { type: "string" } } } } },
              },
              responses: {
                "200": { description: "Text 2", content: { "application/json": { schema: { type: "string" } } } },
              },
            },
          },
        },
      },
      {
        openapi: "3.0.0",
        info: { title: "Text 3", version: "1.0.0" },
        paths: {
          "/amber": {
            post: {
              requestBody: { content: { "application/json": {} } },
              responses: { "200": { description: "Text 2", content: { "application/json": {} } } },
            },
          },
        },
      },
    ],
    expect: [
      ["info/title", "replace", "A", 1],
      ["paths/~1amber/post/requestBody/content/application~1json/schema", "remove", "N", 1],
      ["paths/~1amber/post/responses/200/content/application~1json/schema", "remove", "B", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-058",
    title: "possible value `fable` from `cedar` in Response 200 content (text/birch-stream) (+4 more)",
    covers: [
      "cmx:oasdiff:data/cases::item-schema/item-schema-does-not-report-the-body-schema",
      "cmx:oasdiff:diff/item_schema_test.go::TestDiff_ItemSchema",
      "oasdiff:request-body-media-type-item-schema-added",
      "oasdiff:request-property-became-required",
      "oasdiff:response-body-media-type-item-schema-removed",
      "oasdiff:response-body-media-type-item-schema-removed-untyped",
      "oasdiff:response-property-enum-value-removed",
    ],
    docs: [
      {
        openapi: "3.2.0",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "text/birch-stream": {
                      itemSchema: { properties: { cedar: { enum: ["delta", "ember", "fable"] } } },
                    },
                  },
                },
              },
            },
          },
          "/garnet": {
            post: { requestBody: { content: { "application/harbor": { itemSchema: { required: ["name"] } } } } },
          },
          "/indigo": {
            post: {
              requestBody: { content: { "application/harbor": {} } },
              responses: {
                "200": { description: "Text 3", content: { "application/harbor": { itemSchema: { type: "object" } } } },
              },
            },
          },
          "/jasper": {
            get: {
              responses: {
                "200": { description: "Text 3", content: { "application/harbor": { itemSchema: { type: "object" } } } },
              },
            },
          },
        },
      },
      {
        openapi: "3.2.0",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/amber": {
            get: {
              responses: {
                "200": {
                  description: "Text 2",
                  content: {
                    "text/birch-stream": { itemSchema: { properties: { cedar: { enum: ["delta", "ember"] } } } },
                  },
                },
              },
            },
          },
          "/garnet": {
            post: {
              requestBody: { content: { "application/harbor": { itemSchema: { required: ["name", "kestrel"] } } } },
            },
          },
          "/indigo": {
            post: {
              requestBody: { content: { "application/harbor": { itemSchema: { type: "object" } } } },
              responses: { "200": { description: "Text 3", content: { "application/harbor": {} } } },
            },
          },
          "/jasper": {
            get: { responses: { "200": { description: "Text 3", content: { "application/harbor": {} } } } },
          },
        },
      },
    ],
    expect: [
      [
        "paths/~1amber/get/responses/200/content/text~1birch-stream/itemSchema/properties/cedar/enum/2",
        "remove",
        "N",
        1,
      ],
      ["paths/~1garnet/post/requestBody/content/application~1harbor/itemSchema/required/1", "add", "B", 1],
      ["paths/~1indigo/post/requestBody/content/application~1harbor/itemSchema", "add", "B", 1],
      ["paths/~1indigo/post/responses/200/content/application~1harbor/itemSchema", "remove", "B", 1],
      ["paths/~1jasper/get/responses/200/content/application~1harbor/itemSchema", "remove", "B", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-059",
    title: "media type `application/xml` to Response 200 (+11 more)",
    covers: [
      "cmx:oasdiff:data/cases::media-type/add-new-media-type",
      "cmx:oasdiff:data/cases::media-type/body-media-type-removed",
      "cmx:oasdiff:data/cases::media-type/change-media-type-parameters",
      "cmx:oasdiff:data/cases::media-type/delete-new-media-type",
      "cmx:oasdiff:data/cases::media-type/generalize-media-type-name",
      "cmx:oasdiff:data/cases::media-type/request-body-media-type-added",
      "cmx:oasdiff:data/cases::media-type/specialize-media-type-name",
      "oasdiff:response-media-type-added",
      "oasdiff:request-body-media-type-removed",
      "oasdiff:response-media-type-name-changed",
      "oasdiff:response-media-type-removed",
      "oasdiff:response-media-type-name-generalized",
      "oasdiff:request-body-media-type-added",
      "oasdiff:response-media-type-name-specialized",
    ],
    notes: ["RC-conv-mediatype-identity"],
    docs: [
      {
        openapi: "3.0.1",
        info: { title: "Text 1", version: "2.0" },
        paths: {
          "/amber/birch.0/cedar": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } } },
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Delta" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/garnet/harbor.0/indigo": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { $ref: "#/components/schemas/Jasper" } } },
                description: "Text 2",
              },
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Jasper" } } },
                  description: "Text 3",
                },
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Jasper" } } },
                  description: "Text 4",
                },
              },
            },
          },
          "/lagoon/maple.0/nectar": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Onyx" } } } },
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Onyx" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/raven/saffron.0/timber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Umber" } } } },
              responses: {
                "200": {
                  content: {
                    "application/json": { schema: { $ref: "#/components/schemas/Umber" } },
                    "application/xml": {
                      schema: {
                        type: "object",
                        properties: { id: { type: "integer" }, name: { type: "string" }, velvet: { type: "boolean" } },
                      },
                    },
                  },
                  description: "Text 2",
                },
              },
            },
          },
          "/yarrow/zephyr.0/acorn": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Basil" } } } },
              responses: {
                "200": {
                  content: { "application/cobalt+json": { schema: { $ref: "#/components/schemas/Basil" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/egret/fennel.0/ginger": {
            post: {
              requestBody: { content: {} },
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Hazel" } } },
                  description: "Text 2",
                },
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Hazel" } } },
                  description: "Text 3",
                },
              },
            },
          },
          "/juniper/kelp.0/lilac": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Mango" } } } },
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Mango" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Delta: { properties: { ember: { properties: { id: { readOnly: true } } } } },
            Jasper: { properties: { kestrel: { properties: { id: { readOnly: true } } } } },
            Onyx: { properties: { quartz: { properties: { id: { readOnly: true } } } } },
            Umber: { properties: { willow: { properties: { id: { readOnly: true } } } } },
            Basil: { properties: { dahlia: { properties: { id: { readOnly: true } } } } },
            Hazel: { properties: { iris: { properties: { id: { readOnly: true } } } } },
            Mango: { properties: { olive: { properties: { id: { readOnly: true } } } } },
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
              responses: {
                "200": {
                  content: {
                    "application/json": { schema: { $ref: "#/components/schemas/Delta" } },
                    "application/xml": {
                      schema: {
                        type: "object",
                        properties: { id: { type: "integer" }, name: { type: "string" }, fable: { type: "boolean" } },
                      },
                    },
                  },
                  description: "Text 2",
                },
              },
            },
          },
          "/garnet/harbor.0/indigo": {
            post: {
              requestBody: { content: {} },
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Jasper" } } },
                  description: "Text 3",
                },
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Jasper" } } },
                  description: "Text 4",
                },
              },
            },
          },
          "/lagoon/maple.0/nectar": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Onyx" } } } },
              responses: {
                "200": {
                  content: { "application/pepper+json;q=1": { schema: { $ref: "#/components/schemas/Onyx" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/raven/saffron.0/timber": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Umber" } } } },
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Umber" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/yarrow/zephyr.0/acorn": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Basil" } } } },
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Basil" } } },
                  description: "Text 2",
                },
              },
            },
          },
          "/egret/fennel.0/ginger": {
            post: {
              requestBody: {
                content: { "application/json": { schema: { $ref: "#/components/schemas/Hazel" } } },
                description: "Text 4",
              },
              responses: {
                "200": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Hazel" } } },
                  description: "Text 2",
                },
                "409": {
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Hazel" } } },
                  description: "Text 3",
                },
              },
            },
          },
          "/juniper/kelp.0/lilac": {
            post: {
              requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Mango" } } } },
              responses: {
                "200": {
                  content: { "application/nutmeg+json": { schema: { $ref: "#/components/schemas/Mango" } } },
                  description: "Text 2",
                },
              },
            },
          },
        },
        components: {
          schemas: {
            Delta: { properties: { ember: { properties: { id: { readOnly: true } } } } },
            Jasper: { properties: { kestrel: { properties: { id: { readOnly: true } } } } },
            Onyx: { properties: { quartz: { properties: { id: { readOnly: true } } } } },
            Umber: { properties: { willow: { properties: { id: { readOnly: true } } } } },
            Basil: { properties: { dahlia: { properties: { id: { readOnly: true } } } } },
            Hazel: { properties: { iris: { properties: { id: { readOnly: true } } } } },
            Mango: { properties: { olive: { properties: { id: { readOnly: true } } } } },
          },
        },
      },
    ],
    expect: [
      ["paths/~1amber~1birch.0~1cedar/post/responses/200/content/application~1xml", "add", "N", 1],
      ["paths/~1garnet~1harbor.0~1indigo/post/requestBody/description", "remove", "A", 1],
      ["paths/~1garnet~1harbor.0~1indigo/post/requestBody/content/application~1json", "remove", "B", 1],
      ["paths/~1lagoon~1maple.0~1nectar/post/responses/200/content/application~1json", "remove", "B", 1],
      ["paths/~1lagoon~1maple.0~1nectar/post/responses/200/content/application~1pepper+json;q=1", "add", "N", 1],
      ["paths/~1raven~1saffron.0~1timber/post/responses/200/content/application~1xml", "remove", "B", 1],
      ["paths/~1yarrow~1zephyr.0~1acorn/post/responses/200/content/application~1cobalt+json", "remove", "B", 1],
      ["paths/~1yarrow~1zephyr.0~1acorn/post/responses/200/content/application~1json", "add", "N", 1],
      ["paths/~1egret~1fennel.0~1ginger/post/requestBody/content/application~1json", "add", "N", 1],
      ["paths/~1egret~1fennel.0~1ginger/post/requestBody/description", "add", "A", 1],
      ["paths/~1juniper~1kelp.0~1lilac/post/responses/200/content/application~1json", "remove", "B", 1],
      ["paths/~1juniper~1kelp.0~1lilac/post/responses/200/content/application~1nutmeg+json", "add", "N", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-060",
    title: "`schema` `false` in Request Body content (application/json) (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::media-type/media-type-schema-added-as-false",
      "oasdiff:request-body-schema-became-false",
      "oasdiff:response-body-schema-became-false",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/items": {
            post: {
              requestBody: { content: { "application/json": {} } },
              responses: { "200": { description: "Text 2", content: { "application/json": {} } } },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/items": {
            post: {
              requestBody: { content: { "application/json": { schema: false } } },
              responses: { "200": { description: "Text 2", content: { "application/json": { schema: false } } } },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1items/post/requestBody/content/application~1json/schema", "add", "B", 1],
      ["paths/~1items/post/responses/200/content/application~1json/schema", "add", "N", 1],
    ],
  },
  {
    id: "AD-MEDIA-TYPES-061",
    title: "`schema` `false` in Request Body content (application/json) (+1 more)",
    covers: [
      "cmx:oasdiff:data/cases::media-type/media-type-schema-false-removed",
      "oasdiff:request-body-media-type-schema-removed",
      "oasdiff:response-body-media-type-schema-removed",
    ],
    docs: [
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/items": {
            post: {
              requestBody: { content: { "application/json": { schema: false } } },
              responses: { "200": { description: "Text 2", content: { "application/json": { schema: false } } } },
            },
          },
        },
      },
      {
        openapi: "3.1.0",
        info: { title: "Text 1", version: "1.0" },
        paths: {
          "/items": {
            post: {
              requestBody: { content: { "application/json": {} } },
              responses: { "200": { description: "Text 2", content: { "application/json": {} } } },
            },
          },
        },
      },
    ],
    expect: [
      ["paths/~1items/post/requestBody/content/application~1json/schema", "remove", "N", 1],
      ["paths/~1items/post/responses/200/content/application~1json/schema", "remove", "B", 1],
    ],
  },
]
