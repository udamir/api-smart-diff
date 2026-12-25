# GraphQL benchmark: api-smart-diff vs the Netcracker fork vs graphql-inspector and graphql-js

Part of the api-smart-diff benchmark; the [overview](README.md) holds the shared methodology, the feature matrix, bundle sizes and the fork build validation. This report covers the GitHub public GraphQL schema with a scripted change set, the repository's schema pair and an identical schema. Run with `pnpm run bench:graphql` and render with `pnpm run report` ([README](../README.md)).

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
| GraphQL converters | gqlapi 0.5.1 (GraphApi 0.1.2, for 1.0.6; graphql 16.12.0); gqlapi 0.6.0 (GraphApi 1.0, for 2.0.0); fork graphapi 1.0.14 (graphql 16.12.0) |
| npm peers | graphql-inspector-core 8.0.3, graphql-js 16.12.0, microdiff 1.6.0, jsondiffpatch 0.7.7, deep-diff 1.0.2, fast-json-patch 3.1.1 |

## 2. Variants and peers

| Id | What | How it is called |
| --- | --- | --- |
| asd 1.0.6 | api-smart-diff 1.0.6, the published npm package | `apiCompare(before, after)` on GraphApi 0.1.2 documents built with gqlapi 0.5.1 `buildFromSchema` |
| asd 2.0.0 | api-smart-diff, the build of this repository | `apiCompare(before, after)` on GraphApi 1.0 documents built with gqlapi 0.6.0 `buildFromSchema`; auxiliary row `merged: "normalized"` |
| fork 4.0.1 | `@netcracker/qubership-apihub-api-diff`, built from source (see the [OpenAPI report](OPENAPI.md) §2) | `apiDiff(before, after, { validate: true, liftCombiners: true, unify: true, allowNotValidSyntheticChanges: true, beforeSource, afterSource })` on documents built with the fork's graphapi `buildFromSchema` |
| graphql-inspector | `@graphql-inspector/core`, npm | `diff(oldSchema, newSchema)` on `GraphQLSchema` objects built outside the timed region (the equivalent of the already parsed input of the other tools) |
| graphql-js | `graphql`, the GraphQL reference implementation | `findBreakingChanges` and `findDangerousChanges` on `GraphQLSchema` objects built outside the timed region; breaking → breaking, dangerous → risky; non-breaking, non-dangerous changes are not reported |
| floor | structural JSON diffs | `diff(before, after)` on the GraphApi 1.0 documents; no classification |

The GraphQL fixtures are converted per variant before timing (`scripts/fixtures.js`): gqlapi 0.5.1 for 1.0.6, gqlapi 0.6.0 for 2.0.0, the fork's graphapi for the fork, SDL → `buildSchema` for graphql-inspector and graphql-js, all with the same graphql copy.

## 3. Expected semantics and fixtures

Consumer viewpoint: a change is breaking when an existing client that follows the before schema can fail against the after schema. Removing an output field, argument or root field, making an output field nullable, adding a required argument or input field, making an argument non-null and changing a field type are breaking, the opposite directions non-breaking (graphql-js and graphql-inspector agree on all of these); removing an output-only enum value is breaking, with non-breaking accepted for scope-aware tools; adding an enum value is risky, with any classified verdict accepted. An unreferenced new type is an optional change (it may legitimately produce no diff).

### 3.1 Fixtures

| Fixture | Family | Kind | Description | Size (before / after, JSON) | Expected changes |
| --- | --- | --- | --- | --- | --- |
| `gql-github` | graphql | changeset | GitHub public GraphQL schema (1.1 MB SDL), 18 scripted changes | 1120 / 1120 KB SDL | 18 |
| `gql-github-identical` | graphql | identical | GitHub public GraphQL schema compared with itself | 1120 / 1120 KB SDL | 0 |
| `gql-repo-pair` | graphql | changeset | test/resources/schema-before.graphql -> schema-after.graphql (7 changes + comment edits and field reorders that are not changes) | 2 / 2 KB SDL | 7 |

## 4. Correctness and classification quality

Columns and verdict letters as in the [OpenAPI report](OPENAPI.md) §4.

### 4.1 Totals over the curated GraphQL change sets

Headline timings: min ms of the in-process call; `†` = that cell's correctness check failed.

| Tool | Change-set fixtures run | Detected | Precision | Class agreement | Breaking agreement | Risky | Described | `gql-repo-pair` (min ms) | `gql-github` (min ms) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| asd 1.0.6 | 1 (+1 error) | 7/7 (100%) | 84% | 6/7 (86%) | 6/7 (86%) | — | 10% | 45.8 | timeout |
| asd 2.0.0 | 2 | 24/24 (100%) | 100% | 25/25 (100%) | 25/25 (100%) | 1/1 (1 risky) | 100% | 0.25 | 27.4 |
| fork 4.0.1 | 2 | 24/24 (100%) | 100% | 25/25 (100%) | 25/25 (100%) | 1/1 (1 risky) | 100% | 17.4 | 3.29 s |
| graphql-inspector | 2 | 24/24 (100%) | 100% | 25/25 (100%) | 25/25 (100%) | 1/1 (1 risky) | 100% | 0.12 | 7.41 |
| graphql-js | 2 | 17/24 (71%) | 100% | 15/17 (88%) | 15/17 (88%) | 1/1 (3 risky) | 100% | 0.17 † | 10.6 † |
| fast-json-patch (floor) | — | no classification | — | — | — | — | — | 0.03 | 2.48 |

### 4.2 Change sets

| Fixture | Tool | Diffs | Detected (recall) | Precision | Class agreement | Breaking agreement | Risky | End-to-end | Described | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `gql-github` | asd 1.0.6 | timeout |  |  |  |  |  |  |  |  |
| `gql-github` | asd 2.0.0 | 18 | 17/17 (100%) | 100% | 18/18 | 18/18 | 1/1 (1 risky) | 100% | 100% |  |
| `gql-github` | fork 4.0.1 | 26 | 17/17 (100%) | 100% | 18/18 | 18/18 | 1/1 (1 risky) | 100% | 100% (12 weak) |  |
| `gql-github` | graphql-inspector | 22 | 17/17 (100%) | 100% | 18/18 | 18/18 | 1/1 (1 risky) | 100% | 100% |  |
| `gql-github` | graphql-js | 12 | 12/17 (71%) | 100% | 10/12 | 10/12 | 1/1 (3 risky) | 59% | 100% | false breaking: Q4, Q16 |
| `gql-repo-pair` | asd 1.0.6 | 82 | 7/7 (100%) | 84% | 6/7 | 6/7 | — | 86% | 10% | missed breaking: R7 |
| `gql-repo-pair` | asd 2.0.0 | 7 | 7/7 (100%) | 100% | 7/7 | 7/7 | — | 100% | 100% |  |
| `gql-repo-pair` | fork 4.0.1 | 9 | 7/7 (100%) | 100% | 7/7 | 7/7 | — | 100% | 100% (7 weak) |  |
| `gql-repo-pair` | graphql-inspector | 7 | 7/7 (100%) | 100% | 7/7 | 7/7 | — | 100% | 100% |  |
| `gql-repo-pair` | graphql-js | 5 | 5/7 (71%) | 100% | 5/5 | 5/5 | — | 71% | 100% |  |

Per-change verdicts, `gql-github` (GitHub GraphQL schema, scripted change set):

| Id | Change | Expected | asd 1.0.6 | asd 2.0.0 | fork 4.0.1 | graphql-inspector | graphql-js |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Q1 | ActorLocation.countryCode (output field) removed | B | timeout | B ✓ | B ✓ | B ✓ | B ✓ |
| Q2 | AddCommentPayload.benchAddedField added | N | timeout | N ✓ | N ✓ | N ✓ | **miss** |
| Q3 | AnnouncementBanner.isUserDismissible gains required argument | B | timeout | B ✓ | B ✓ | B ✓ | B ✓ |
| Q4 | App.clientId gains optional argument | N | timeout | N ✓ | N ✓ | N ✓ | **R ✗** |
| Q5 | AutoMergeDisabledEvent.reasonCode nullable -> non-null (output) | N | timeout | N ✓ | N ✓ | N ✓ | **miss** |
| Q6 | BaseRefChangedEvent.currentRefName non-null -> nullable (output) | B | timeout | B ✓ | B ✓ | B ✓ | B ✓ |
| Q7 | BranchProtectionRule.branchProtectionRuleConflicts(after) nullable -> non-null | B | timeout | B ✓ | B ✓ | B ✓ | B ✓ |
| Q8 | CheckSuite.matchingPullRequests argument states removed | B | timeout | B ✓ | B ✓ | B ✓ | B ✓ |
| Q9 | enum CommentAuthorAssociation value FIRST_TIMER removed | B (N) | timeout | N ✓ | N ✓ | B ✓ | B ✓ |
| Q10 | enum CheckAnnotationLevel value BENCH_NEW_VALUE added | R (N/B) | timeout | R ✓ | R ✓ | R ✓ | R ✓ |
| Q11 | Query.codesOfConduct (root field) removed | B | timeout | B ✓ | B ✓ | B ✓ | B ✓ |
| Q12 | Mutation.benchMutation added | N | timeout | N ✓ | N ✓ | N ✓ | **miss** |
| Q13 | AutoMergeRequest.enabledAt deprecated | D (N/A) | timeout | D ✓ | D ✓ | N ✓ | **miss** |
| Q14 | BlameRange.endingLine description changed | A | timeout | A ✓ | A ✓ | N ✓ | **miss** |
| Q15 | input AbortQueuedMigrationsInput gains required field | B | timeout | B ✓ | B ✓ | B ✓ | B ✓ |
| Q16 | input AbortRepositoryMigrationInput gains optional field | N | timeout | N ✓ | N ✓ | N ✓ | **R ✗** |
| Q17 | CVSS.vectorString String -> Int (output) | B | timeout | B ✓ | B ✓ | B ✓ | B ✓ |
| Q18 | type BenchNewType added (unreferenced) | N | timeout | N ✓ | N ✓ | N ✓ | – (ok) |

Per-change verdicts, `gql-repo-pair` (the repository's schema pair):

| Id | Change | Expected | asd 1.0.6 | asd 2.0.0 | fork 4.0.1 | graphql-inspector | graphql-js |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | Query2.continents [Continent]! -> [Continent] (output) | B | B ✓ | B ✓ | B ✓ | B ✓ | B ✓ |
| R2 | Country.code ID -> String | B | B ✓ | B ✓ | B ✓ | B ✓ | B ✓ |
| R3 | Country.states description changed | A | A ✓ | A ✓ | A ✓ | N ✓ | **miss** |
| R4 | Language.code ID -> String | B | B ✓ | B ✓ | B ✓ | B ✓ | B ✓ |
| R5 | Tweet.id ID! -> ID (output) | B | B ✓ | B ✓ | B ✓ | B ✓ | B ✓ |
| R6 | Stat.responses added | N | N ✓ | N ✓ | N ✓ | N ✓ | **miss** |
| R7 | Query.NotificationsMeta removed | B | **U ✗** | B ✓ | B ✓ | B ✓ | B ✓ |

### 4.3 Identical documents (every tool must report 0 changes)

| Fixture | asd 1.0.6 | asd 2.0.0 | fork 4.0.1 | graphql-inspector | graphql-js | microdiff | jsondiffpatch | deep-diff | fast-json-patch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `gql-github-identical` | timeout | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

### 4.4 Input mutation and merged document

| Tool | Fixtures run | Mutated an input | Merged / annotated document |
| --- | --- | --- | --- |
| asd 1.0.6 | 1 | none | yes |
| asd 2.0.0 | 3 | none | yes |
| fork 4.0.1 | 3 | none | yes |
| graphql-inspector | 3 | n/a (GraphQLSchema inputs cannot be snapshotted) | no |
| graphql-js | 3 | n/a (GraphQLSchema inputs cannot be snapshotted) | no |
| microdiff | 3 | none | no |
| jsondiffpatch | 3 | none | no |
| deep-diff | 3 | none | no |
| fast-json-patch | 3 | none | no |

### 4.5 Harvested compatibility corpus

The GraphQL cases of the repository's compatibility corpus, scored per variant as described in the [overview](README.md) §3: asd 2.0.0 and the structural diffs read the variant's GraphApi documents, graphql-inspector and graphql-js its SDL, asd 1.0.6 and the fork the SDL converted with their own GraphApi builders. graphql-js reports breaking and dangerous changes only, so a non-breaking change is not detected by it.

870 variants of 870 cases, exported 2026-12-24; run 2026-12-24.

| Tool | Variants run | Errors / timeouts | Detected | Classified | Breaking agreement | Risky | Described | All three | Strict D / C / A / all (asd) | Variants where it beats asd 2.0.0 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| asd 1.0.6 | 870 | 0 / 1 | 835/870 (96%) | 427/870 (49%) | 476/870 (55%) | 0/88 | 154/820 (19%) | 138/870 (16%) | 52% / 62% / 49% / **9%** | 0 |
| asd 2.0.0 | 870 | 0 | 870/870 (100%) | 870/870 (100%) | 870/870 (100%) | 88/88 (88 risky) | 819/819 (100%) | 870/870 (100%) | 100% / 100% / 100% / **100%** | — |
| fork 4.0.1 | 870 | 0 | 831/870 (96%) | 623/870 (72%) | 683/870 (79%) | 6/88 (6 risky) | 276/819 (34%) | 243/870 (28%) | — | 0 |
| graphql-inspector | 870 | 0 | 866/870 (100%) | 734/870 (84%) | 744/870 (86%) | 83/88 (204 risky) | 796/819 (97%) | 721/870 (83%) | — | 0 |
| graphql-js | 870 | 0 | 441/870 (51%) | 406/870 (47%) | 408/870 (47%) | 55/88 (84 risky) | 390/819 (48%) | 406/870 (47%) | — | 0 |
| microdiff | 870 | 0 | 867/870 (100%) | — | — | — | — | — | — | 0 |
| jsondiffpatch | 870 | 0 | 867/870 (100%) | — | — | — | — | — | — | 0 |
| deep-diff | 870 | 0 | 867/870 (100%) | — | — | — | — | — | — | 0 |
| fast-json-patch | 870 | 0 | 867/870 (100%) | — | — | — | — | — | — | 0 |

Per compat family:

| Family | Variants | asd 1.0.6 strict all | asd 2.0.0 strict D / C / A / all | asd 1.0.6 classified | asd 2.0.0 classified | fork 4.0.1 classified | graphql-inspector classified | graphql-js classified |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| adopted | 520 | 10% | 100% / 100% / 100% / **100%** | 54% | 100% | 68% | 83% | 43% |
| core | 1 | 0% | 100% / 100% / 100% / **100%** | 0% | 100% | 100% | 100% | 100% |
| graphql | 349 | 7% | 100% / 100% / 100% / **100%** | 42% | 100% | 76% | 86% | 53% |

Variants where another tool does better than asd 2.0.0:

No variant where another tool beats asd 2.0.0.

## 5. Performance

Cells are `median / min` in ms (s where marked) of the timed calls; `n/a` = the tool does not accept that kind of document; `error` = the tool threw; `timeout` = the first call did not finish within 60 s; `†` = the correctness check of that cell failed.

### 5.1 GraphQL (median / min ms)

| Fixture | asd 1.0.6 | asd 2.0.0 | fork 4.0.1 | graphql-inspector | graphql-js | microdiff | jsondiffpatch | deep-diff | fast-json-patch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `gql-github` | timeout | 28.4 / 27.4 | 3.37 s / 3.29 s | 7.87 / 7.41 | 11.5 / 10.6 † | 5.27 / 5.01 | 9.85 / 9.32 | 5.17 / 4.87 | 2.59 / 2.48 |
| `gql-github-identical` | timeout | 8.97 / 8.71 | 3.04 s / 2.89 s | 7.68 / 7.25 | 11.2 / 9.91 | 5.01 / 4.77 | 8.42 / 7.82 | 4.93 / 4.80 | 2.52 / 2.47 |
| `gql-repo-pair` | 47.0 / 45.8 | 0.34 / 0.25 | 19.1 / 17.4 | 0.12 / 0.12 | 0.18 / 0.17 † | 0.05 / 0.04 | 0.18 / 0.17 | 0.06 / 0.05 | 0.03 / 0.03 |

### 5.2 Scaling

There is no controlled size series for GraphQL; the table compares the small repository pair with the GitHub schema (input ratio of the SDL before + after).

| Series (min ms) | asd 1.0.6 | asd 2.0.0 | fork 4.0.1 | graphql-inspector | graphql-js | microdiff | jsondiffpatch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `gql-repo-pair` → `gql-github` (545× SDL input) | 45.8 → timeout (—) | 0.25 → 27.4 (110.56×) | 17.4 → 3.29 s (189.33×) | 0.12 → 7.41 (64.18×) | 0.17 → 10.6 (63.36×) | 0.04 → 5.01 (118.29×) | 0.17 → 9.32 (54.94×) |

### 5.3 Merged-document and option cost (median / min ms)

| Fixture | asd 2.0.0 | asd 2.0.0 merged:normalized | fork 4.0.1 | fork 4.0.1 normalizedResult | fork 4.0.1 plain options |
| --- | --- | --- | --- | --- | --- |
| `gql-github` | 28.4 / 27.4 | 22.8 / 22.2 | 3.37 s / 3.29 s | 2.80 s / 2.58 s | 1.84 s / 1.79 s |

### 5.4 Heap (peak / added by the call / retained MB, one call in a fresh process)

| Fixture | asd 1.0.6 | asd 2.0.0 | fork 4.0.1 | graphql-inspector | graphql-js | microdiff | jsondiffpatch | deep-diff | fast-json-patch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `gql-github` | timeout | 54.6 / 34.1 / 3.3 | 503.0 / 478.3 / 18.5 | 81.1 / 30.8 / -0.1 | 81.6 / 32.1 / -0.0 | 20.7 / 2.7 / 0.0 | 29.3 / 11.1 / 0.1 | 39.4 / 21.5 / 0.0 | 21.7 / 3.8 / 0.0 |
| `gql-github-identical` | timeout | 30.4 / 10.7 / 3.6 | 445.4 / 420.7 / 18.5 | 82.2 / 32.0 / -0.1 | 80.7 / 31.4 / -0.0 | 20.7 / 2.8 / 0.0 | 29.2 / 11.0 / 0.0 | 39.3 / 21.5 / 0.0 | 21.6 / 3.7 / 0.3 |
| `gql-repo-pair` | 16.0 / 8.7 / 0.1 | 8.4 / 0.3 / 0.1 | 28.2 / 17.0 / 0.1 | 8.5 / 0.3 / 0.0 | 8.0 / 0.7 / 0.0 | 6.6 / 0.0 / 0.0 | 7.0 / 0.1 / 0.0 | 6.7 / 0.1 / 0.0 | 6.6 / 0.0 / 0.2 |
