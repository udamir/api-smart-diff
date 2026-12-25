# AsyncAPI benchmark: api-smart-diff vs the Netcracker fork vs @asyncapi/diff and openapi-changes

Part of the api-smart-diff benchmark; the [overview](README.md) holds the shared methodology, the feature matrix, bundle sizes and the fork build validation. This report covers an event API in AsyncAPI 2.6 and 3.0 with a hand-written change set, synthetic wide documents of both versions and identical documents. Run with `pnpm run bench:asyncapi` and render with `pnpm run report` ([README](../README.md)).

## 1. Environment

|  |  |
| --- | --- |
| Date | 2026-12-24 |
| Node | v26.13.1, run as `node --expose-gc --max-old-space-size=8192 --stack-size=4000` |
| CPU / RAM | Apple M5 Pro, 15 logical cores, 24 GB |
| OS | Darwin 25.3.0 arm64 |
| Builder | esbuild 0.28.2 (`scripts/build.js`) |
| asd 1.0.6 | npm api-smart-diff@1.0.6 (dist/index.cjs, dependencies bundled) |
| asd 2.0.0 | repository build (../dist); version 2.1.0; feature/003-dbapi-engine at bbb619e; allof-merge 1.2.0, json-crawl 1.2.0 |
| fork | 4.0.1 at ce76b66 (HEAD); api-unifier 2.9.3 (source 7d58769), json-crawl 1.2.3 (source 43d5730), graphapi 1.0.14 (source 1089f0c), ddlapi stubbed (stubs/ddlapi.js), fast-equals 6.0.2, object-hash 3.0.0, flatted 3.4.4 |
| Go CLI | openapi-changes 0.4.3 (GitHub release binary) |
| npm peers | asyncapi-diff 0.6.1, microdiff 1.6.0, jsondiffpatch 0.7.7, deep-diff 1.0.2, fast-json-patch 3.1.1 |

## 2. Variants and peers

| Id | What | How it is called |
| --- | --- | --- |
| asd 1.0.6 | api-smart-diff 1.0.6, the published npm package | `apiCompare(before, after)`; AsyncAPI 2.x only (a 3.0 document would be compared as a JSON Schema, so those cells are n/a) |
| asd 2.0.0 | api-smart-diff, the build of this repository | `apiCompare(before, after)` (default `merged: "original"`); auxiliary row `merged: "normalized"` |
| fork 4.0.1 | `@netcracker/qubership-apihub-api-diff`, built from source (see the [OpenAPI report](OPENAPI.md) §2) | `apiDiff(before, after, { validate: true, liftCombiners: true, unify: true, allowNotValidSyntheticChanges: true, beforeSource, afterSource })`; AsyncAPI 3.0 only (it throws on 2.x) |
| @asyncapi/diff | AsyncAPI initiative, npm | `diff(before, after, { outputType: "json" })` on the raw documents (the library expects dereferenced input; it is given the same documents as every other tool) |
| openapi-changes | Go CLI (pb33f), release binary | `openapi-changes report --no-logo --reproducible before.json after.json`; it accepts AsyncAPI 3.x (not 2.x), so it runs on the 3.0 fixtures; timed as a process |
| floor | structural JSON diffs | `diff(before, after)` on the JSON documents; no classification |

## 3. Expected semantics and fixtures

Consumer viewpoint: a change is breaking when an existing client that follows the before document can fail against the after document. Messages the application produces (2.x `subscribe`, 3.0 `action: send`) are read by consumers and take response semantics; messages the application consumes (2.x `publish`, 3.0 `receive`) take request semantics.

### 3.1 Fixtures

| Fixture | Family | Kind | Description | Size (before / after, JSON) | Expected changes |
| --- | --- | --- | --- | --- | --- |
| `aa2-events` | asyncapi | changeset | AsyncAPI 2.6 event API (5 channels, $ref messages/schemas), 12 scripted changes | 3 / 3 KB | 12 |
| `aa3-events` | asyncapi | changeset | the same API as AsyncAPI 3.0 (channels + operations), the same 12 changes | 3 / 3 KB | 12 |
| `aa2-identical` | asyncapi | identical | aa2-events before document compared with itself | 3 / 3 KB | 0 |
| `aa3-identical` | asyncapi | identical | aa3-events before document compared with itself | 3 / 3 KB | 0 |
| `aa2-wide-500` | asyncapi | synthetic | AsyncAPI 2.6, 500 channels with inline payloads, 25 payload type changes | 92 / 92 KB | — |
| `aa3-wide-500` | asyncapi | synthetic | AsyncAPI 3.0, 500 channels + 500 send operations, 25 payload type changes | 146 / 146 KB | — |
| `aa2-wide-2000` | asyncapi | synthetic | AsyncAPI 2.6, 2 000 channels with inline payloads, 100 payload type changes | 373 / 373 KB | — |
| `aa3-wide-2000` | asyncapi | synthetic | AsyncAPI 3.0, 2 000 channels + 2 000 send operations, 100 payload type changes | 594 / 594 KB | — |

## 4. Correctness and classification quality

Columns and verdict letters as in the [OpenAPI report](OPENAPI.md) §4.

### 4.1 Totals over the curated AsyncAPI change sets

Headline timings: min ms of the in-process call; openapi-changes: process median minus the no-op invocation; `†` = that cell's correctness check failed.

| Tool | Change-set fixtures run | Detected | Precision | Class agreement | Breaking agreement | Risky | Described | `aa2-events` (min ms) | `aa3-events` (min ms) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| asd 1.0.6 | 1 | 12/12 (100%) | 94% | 3/12 (25%) | 3/12 (25%) | — | 0% | 0.45 | n/a |
| asd 2.0.0 | 2 | 24/24 (100%) | 100% | 24/24 (100%) | 24/24 (100%) | — | 100% | 0.52 | 0.60 |
| fork 4.0.1 | 1 | 12/12 (100%) | 100% | 10/12 (83%) | 10/12 (83%) | 0/0 (1 risky) | 100% | n/a | 27.2 |
| @asyncapi/diff | 2 | 24/24 (100%) | 94% | 6/24 (25%) | 6/24 (25%) | — | 0% | 0.22 | 0.19 |
| openapi-changes (CLI) | 1 | 12/12 (100%) | 100% | 10/12 (83%) | 10/12 (83%) | — | 0% | n/a | 2.84 (CLI −no-op) |
| fast-json-patch (floor) | — | no classification | — | — | — | — | — | 0.02 | 0.03 |

### 4.2 Change sets

| Fixture | Tool | Diffs | Detected (recall) | Precision | Class agreement | Breaking agreement | Risky | End-to-end | Described | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `aa2-events` | asd 1.0.6 | 17 | 12/12 (100%) | 94% | 3/12 | 3/12 | — | 25% | 0% | missed breaking: A3, A5, A6, A8, A11 |
| `aa2-events` | asd 2.0.0 | 29 | 12/12 (100%) | 100% | 12/12 | 12/12 | — | 100% | 100% |  |
| `aa2-events` | fork 4.0.1 | n/a |  |  |  |  |  |  |  | AsyncAPI 2.x dropped by the fork (resolveSpec throws) |
| `aa2-events` | @asyncapi/diff | 17 | 12/12 (100%) | 94% | 3/12 | 3/12 | — | 25% | 0% | missed breaking: A3, A5, A6, A8, A11 |
| `aa2-events` | openapi-changes (CLI) | n/a |  |  |  |  |  |  |  | OpenAPI 3.x / AsyncAPI 3.x only |
| `aa3-events` | asd 1.0.6 | n/a |  |  |  |  |  |  |  | AsyncAPI 3 not supported (apiCompare would diff it as a JSON Schema) |
| `aa3-events` | asd 2.0.0 | 31 | 12/12 (100%) | 100% | 12/12 | 12/12 | — | 100% | 100% |  |
| `aa3-events` | fork 4.0.1 | 44 | 12/12 (100%) | 100% | 10/12 | 10/12 | 0/0 (1 risky) | 83% | 100% (23 weak) | false breaking: A9, A10 |
| `aa3-events` | @asyncapi/diff | 19 | 12/12 (100%) | 95% | 3/12 | 3/12 | — | 25% | 0% | missed breaking: A3, A5, A6, A8, A11 |
| `aa3-events` | openapi-changes (CLI) | 39 | 12/12 (100%) | 100% | 10/12 | 10/12 | — | 83% | 0% | false breaking: A9, A10 |

Per-change verdicts, `aa2-events` (AsyncAPI 2.6):

| Id | Change | Expected | asd 1.0.6 | asd 2.0.0 | fork 4.0.1 | @asyncapi/diff | openapi-changes (CLI) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A1 | channel audit/log removed | B | B ✓ | B ✓ | n/a | B ✓ | n/a |
| A2 | produced channel bench/added added | N | N ✓ | N ✓ | n/a | N ✓ | n/a |
| A3 | produced payload User.displayName string -> integer | B | **U ✗** | B ✓ | n/a | **U ✗** | n/a |
| A4 | produced payload gains optional property benchNickname | N | **U ✗** | N ✓ | n/a | **U ✗** | n/a |
| A5 | produced payload required property email removed | B | **U ✗** | B ✓ | n/a | **U ✗** | n/a |
| A6 | consumed payload gains required property benchCurrency | B | **U ✗** | B ✓ | n/a | **U ✗** | n/a |
| A7 | consumed payload gains optional property benchNote | N | **U ✗** | N ✓ | n/a | **U ✗** | n/a |
| A8 | consumed payload Order.giftWrap boolean -> string | B | **U ✗** | B ✓ | n/a | **U ✗** | n/a |
| A9 | produced payload (UserDeleted) gains required property benchReason | N | **U ✗** | N ✓ | n/a | **U ✗** | n/a |
| A10 | consumed payload (OrderCancelled) orderId no longer required | N | **U ✗** | N ✓ | n/a | **U ✗** | n/a |
| A11 | message header traceDepth integer -> string | B | **U ✗** | B ✓ | n/a | **U ✗** | n/a |
| A12 | channel order/created description changed | A | A ✓ | A ✓ | n/a | N ✓ | n/a |

Per-change verdicts, `aa3-events` (the same API and changes in AsyncAPI 3.0):

| Id | Change | Expected | asd 1.0.6 | asd 2.0.0 | fork 4.0.1 | @asyncapi/diff | openapi-changes (CLI) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A1 | channel audit/log removed | B | n/a | B ✓ | B ✓ | B ✓ | B ✓ |
| A2 | produced channel bench/added added | N | n/a | N ✓ | N ✓ | N ✓ | N ✓ |
| A3 | produced payload User.displayName string -> integer | B | n/a | B ✓ | B ✓ | **U ✗** | B ✓ |
| A4 | produced payload gains optional property benchNickname | N | n/a | N ✓ | N ✓ | **U ✗** | N ✓ |
| A5 | produced payload required property email removed | B | n/a | B ✓ | B ✓ | **U ✗** | B ✓ |
| A6 | consumed payload gains required property benchCurrency | B | n/a | B ✓ | B ✓ | **U ✗** | B ✓ |
| A7 | consumed payload gains optional property benchNote | N | n/a | N ✓ | N ✓ | **U ✗** | N ✓ |
| A8 | consumed payload Order.giftWrap boolean -> string | B | n/a | B ✓ | B ✓ | **U ✗** | B ✓ |
| A9 | produced payload (UserDeleted) gains required property benchReason | N | n/a | N ✓ | **B ✗** | **U ✗** | **B ✗** |
| A10 | consumed payload (OrderCancelled) orderId no longer required | N | n/a | N ✓ | **R ✗** | **U ✗** | **B ✗** |
| A11 | message header traceDepth integer -> string | B | n/a | B ✓ | B ✓ | **U ✗** | B ✓ |
| A12 | channel order/created description changed | A | n/a | A ✓ | A ✓ | N ✓ | N ✓ |

### 4.3 Identical documents (every tool must report 0 changes)

| Fixture | asd 1.0.6 | asd 2.0.0 | fork 4.0.1 | openapi-changes (CLI) | @asyncapi/diff | microdiff | jsondiffpatch | deep-diff | fast-json-patch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `aa2-identical` | 0 | 0 | n/a | n/a | 0 | 0 | 0 | 0 | 0 |
| `aa3-identical` | n/a | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

### 4.4 Input mutation and merged document

| Tool | Fixtures run | Mutated an input | Merged / annotated document |
| --- | --- | --- | --- |
| asd 1.0.6 | 2 | none | yes |
| asd 2.0.0 | 4 | none | yes |
| fork 4.0.1 | 2 | none | yes |
| @asyncapi/diff | 4 | none | no |
| microdiff | 4 | none | no |
| jsondiffpatch | 4 | none | no |
| deep-diff | 4 | none | no |
| fast-json-patch | 4 | none | no |

### 4.5 Harvested compatibility corpus

The AsyncAPI cases of the repository's compatibility corpus and the AsyncAPI payload re-run of its JSON Schema cases (the payload of an AsyncAPI 2.6 publish / subscribe and a 3.0 receive / send message), scored per variant as described in the [overview](README.md) §3. Not applicable cells: asd 1.0.6 has no AsyncAPI 3 support, the fork no AsyncAPI 2, openapi-changes reads AsyncAPI 3 only.

2732 variants of 940 cases, exported 2026-12-24; run 2026-12-24.

| Tool | Variants run | Errors / timeouts | Detected | Classified | Breaking agreement | Risky | Described | All three | Strict D / C / A / all (asd) | Variants where it beats asd 2.0.0 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| asd 1.0.6 | 1246 (1486 n/a) | 0 | 1233/1246 (99%) | 630/1234 (51%) | 698/1234 (57%) | 0/52 | 0/1210 (0%) | 36/1246 (3%) | 95% / 54% / 7% / **3%** | 0 |
| asd 2.0.0 | 2732 | 0 | 2732/2732 (100%) | 2652/2652 (100%) | 2652/2652 (100%) | 110/110 (110 risky) | 2561/2561 (100%) | 2732/2732 (100%) | 100% / 100% / 100% / **100%** | — |
| fork 4.0.1 | 1486 (1246 n/a) | 0 | 1351/1486 (91%) | 639/1430 (45%) | 672/1430 (47%) | 0/58 (40 risky) | 297/1379 (22%) | 251/1486 (17%) | — | 0 |
| @asyncapi/diff | 2732 | 0 | 2662/2732 (97%) | 365/2732 (13%) | 365/2732 (13%) | 0/110 | 0/2711 (0%) | 21/2732 (1%) | — | 0 |
| openapi-changes (CLI) | 1486 (1246 n/a) | 0 | 1409/1486 (95%) | 787/1476 (53%) | 825/1476 (56%) | 0/58 | 0/1439 (0%) | 47/1486 (3%) | — | 0 |
| microdiff | 2732 | 0 | 2662/2732 (97%) | — | — | — | — | — | — | 0 |
| jsondiffpatch | 2732 | 0 | 2662/2732 (97%) | — | — | — | — | — | — | 0 |
| deep-diff | 2732 | 0 | 2662/2732 (97%) | — | — | — | — | — | — | 0 |
| fast-json-patch | 2732 | 0 | 2662/2732 (97%) | — | — | — | — | — | — | 0 |

Per compat family:

| Family | Variants | asd 1.0.6 strict all | asd 2.0.0 strict D / C / A / all | asd 1.0.6 classified | asd 2.0.0 classified | fork 4.0.1 classified | @asyncapi/diff classified | openapi-changes (CLI) classified |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| adopted | 120 | 50% | 100% / 100% / 100% / **100%** | 100% | 100% | 64% | 47% | 51% |
| asyncapi | 782 | 1% | 100% / 100% / 100% / **100%** | 47% | 100% | 60% | 38% | 57% |
| asyncapi-payload | 1826 | 4% | 100% / 100% / 100% / **100%** | 52% | 100% | 34% | 1% | 52% |
| jsonschema | 4 | 0% | 100% / 100% / 100% / **100%** | 0% | n/a | 0% | 0% | 0% |

Variants where another tool does better than asd 2.0.0:

No variant where another tool beats asd 2.0.0.

## 5. Performance

Cells are `median / min` in ms (s where marked) of the timed calls; `n/a` = the tool does not accept that kind of document; `error` = the tool threw; `timeout` = the first call did not finish within 60 s; `†` = the correctness check of that cell failed.

### 5.1 AsyncAPI (median / min ms)

| Fixture | asd 1.0.6 | asd 2.0.0 | fork 4.0.1 | @asyncapi/diff | microdiff | jsondiffpatch | deep-diff | fast-json-patch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `aa2-events` | 0.63 / 0.45 | 0.62 / 0.52 | n/a | 0.24 / 0.22 | 0.04 / 0.03 | 0.14 / 0.13 | 0.06 / 0.04 | 0.03 / 0.02 |
| `aa3-events` | n/a | 0.64 / 0.60 | 29.7 / 27.2 | 0.23 / 0.19 | 0.05 / 0.04 | 0.16 / 0.14 | 0.06 / 0.05 | 0.04 / 0.03 |
| `aa2-identical` | 0.66 / 0.54 | 0.06 / 0.05 | n/a | 0.18 / 0.16 | 0.03 / 0.03 | 0.13 / 0.12 | 0.04 / 0.04 | 0.02 / 0.02 |
| `aa3-identical` | n/a | 0.09 / 0.08 | 29.1 / 26.7 | 0.13 / 0.12 | 0.04 / 0.03 | 0.15 / 0.14 | 0.04 / 0.04 | 0.02 / 0.02 |
| `aa2-wide-500` | 221 / 212 | 1.22 / 0.95 | n/a | 0.83 / 0.76 | 0.41 / 0.39 | 2.35 / 2.14 | 1.06 / 0.98 | 0.50 / 0.48 |
| `aa3-wide-500` | n/a | 5.80 / 5.27 | 1.08 s / 1.04 s | 0.84 / 0.73 | 1.37 / 1.29 | 3.97 / 3.17 | 1.25 / 1.22 | 0.60 / 0.56 |
| `aa2-wide-2000` | 751 / 739 | 3.62 / 3.31 | n/a | 1.77 / 1.65 | 1.40 / 1.33 | 6.49 / 5.97 | 3.84 / 3.73 | 1.30 / 1.23 |
| `aa3-wide-2000` | n/a | 18.4 / 17.5 | 5.31 s / 4.70 s | 4.77 / 4.02 | 4.48 / 4.15 | 11.9 / 10.3 | 10.3 / 8.44 | 5.30 / 4.26 |

### 5.2 AsyncAPI 3.0, Go CLI (process wall time median / min ms)

| Fixture | write both inputs (ms) | openapi-changes 0.4.3 report |
| --- | --- | --- |
| `aa3-events` | 0.20 | 23.2 / 21.7 (−no-op 2.84; 38.7 MB RSS) |
| `aa3-identical` | 0.13 | 21.9 / 21.5 (−no-op 1.53; 37.5 MB RSS) |
| `aa3-wide-500` | 0.91 | 82.3 / 80.4 (−no-op 61.9; 120.5 MB RSS) |
| `aa3-wide-2000` | 3.10 | 305 / 287 (−no-op 284; 362.0 MB RSS) |

No-op invocation (minimal document compared with itself): openapi-changes 20.4 / 19.0 ms, 35.8 MB RSS.

### 5.3 Scaling

There is no controlled size series for AsyncAPI; the table compares the curated event API with the synthetic wide documents of the same version (input ratio of the JSON before + after).

| Series (min ms) | asd 1.0.6 | asd 2.0.0 | fork 4.0.1 | @asyncapi/diff | microdiff | jsondiffpatch |
| --- | --- | --- | --- | --- | --- | --- |
| `aa2-events` → `aa2-wide-500` (34× JSON input) | 0.45 → 212 (473.81×) | 0.52 → 0.95 (1.83×) | n/a → n/a (—) | 0.22 → 0.76 (3.47×) | 0.03 → 0.39 (12.93×) | 0.13 → 2.14 (16.93×) |
| `aa3-events` → `aa3-wide-500` (42× JSON input) | n/a → n/a (—) | 0.60 → 5.27 (8.77×) | 27.2 → 1.04 s (38.30×) | 0.19 → 0.73 (3.79×) | 0.04 → 1.29 (33.58×) | 0.14 → 3.17 (21.98×) |
| `aa2-wide-500` → `aa2-wide-2000` (4× JSON input) | 212 → 739 (3.49×) | 0.95 → 3.31 (3.50×) | n/a → n/a (—) | 0.76 → 1.65 (2.15×) | 0.39 → 1.33 (3.38×) | 2.14 → 5.97 (2.78×) |
| `aa3-wide-500` → `aa3-wide-2000` (4× JSON input) | n/a → n/a (—) | 5.27 → 17.5 (3.32×) | 1.04 s → 4.70 s (4.52×) | 0.73 → 4.02 (5.53×) | 1.29 → 4.15 (3.22×) | 3.17 → 10.3 (3.27×) |

### 5.4 Merged-document and option cost (median / min ms)

| Fixture | asd 2.0.0 | asd 2.0.0 merged:normalized | fork 4.0.1 | fork 4.0.1 normalizedResult | fork 4.0.1 plain options |
| --- | --- | --- | --- | --- | --- |
| `aa3-events` | 0.64 / 0.60 | 0.82 / 0.70 | 29.7 / 27.2 | 24.5 / 21.5 | 19.8 / 16.4 |

### 5.5 Heap (peak / added by the call / retained MB, one call in a fresh process)

| Fixture | asd 1.0.6 | asd 2.0.0 | fork 4.0.1 | @asyncapi/diff | microdiff | jsondiffpatch | deep-diff | fast-json-patch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `aa2-events` | 8.1 / 1.2 / 0.1 | 9.5 / 0.6 / 0.1 | n/a | 7.1 / 0.2 / 0.0 | 6.6 / 0.0 / 0.1 | 6.9 / 0.1 / 0.0 | 6.6 / 0.1 / 0.0 | 6.6 / 0.0 / 0.0 |
| `aa3-events` | n/a | 9.8 / 0.8 / 0.3 | 28.3 / 16.9 / 0.2 | 7.0 / 0.2 / 0.1 | 6.6 / 0.0 / 0.1 | 7.1 / 0.3 / 0.0 | 6.6 / 0.1 / 0.1 | 6.6 / 0.0 / 0.0 |
| `aa2-identical` | 8.2 / 1.3 / 0.0 | 8.1 / 0.1 / 0.0 | n/a | 7.0 / 0.1 / 0.0 | 6.6 / 0.0 / 0.3 | 6.9 / 0.1 / 0.4 | 6.6 / 0.1 / 0.0 | 6.6 / 0.0 / 0.3 |
| `aa3-identical` | n/a | 8.2 / 0.1 / 0.1 | 28.4 / 17.1 / 0.1 | 7.0 / 0.1 / 0.0 | 6.6 / 0.0 / 0.1 | 6.9 / 0.1 / 0.1 | 6.6 / 0.1 / 0.0 | 6.6 / 0.0 / 0.2 |
| `aa2-wide-500` | 25.5 / 17.2 / 0.5 | 11.9 / 2.2 / 0.6 | n/a | 9.2 / 1.1 / 0.0 | 8.3 / 0.6 / 0.0 | 10.0 / 2.0 / 0.0 | 11.3 / 3.5 / 0.0 | 8.7 / 0.9 / 0.0 |
| `aa3-wide-500` | n/a | 19.3 / 8.0 / 0.9 | 173.6 / 160.2 / 2.8 | 10.3 / 1.4 / 0.1 | 9.5 / 1.0 / 0.1 | 11.8 / 2.9 / 0.3 | 13.6 / 5.0 / 0.1 | 9.8 / 1.2 / 0.0 |
| `aa2-wide-2000` | 49.6 / 37.5 / 1.9 | 21.2 / 7.3 / 1.9 | n/a | 15.9 / 4.0 / 0.0 | 12.5 / 0.9 / 0.1 | 19.6 / 7.8 / 0.1 | 25.8 / 14.3 / 0.1 | 15.1 / 3.6 / 0.1 |
| `aa3-wide-2000` | n/a | 54.2 / 32.7 / 3.8 | 1049.1 / 1028.1 / 17.0 | 24.5 / 6.7 / 0.0 | 19.9 / 2.4 / 0.1 | 30.3 / 12.5 / 0.1 | 39.0 / 21.5 / 0.1 | 23.3 / 5.8 / 0.4 |
