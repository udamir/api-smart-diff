# DBAPI benchmark: api-smart-diff on database schemas

Part of the api-smart-diff benchmark ([overview](README.md)). api-smart-diff compares database schemas written as DBAPI 0.1 documents: declarations are compared in their expanded form whatever form they are written in, types through a per-provider type model, renames by `id` or by an identical definition, and a change of an enum or domain is also reported at every column that uses it. This report covers a synthetic PostgreSQL schema of 500 tables with 21 scripted changes, the same schema compared with itself and the DBAPI part of the repository's compatibility corpus. Run with `pnpm run bench:dbapi` and render with `pnpm run report --only dbapi` ([README](../README.md)).

## 1. Environment

|  |  |
| --- | --- |
| Date | 2026-12-24 |
| Node | v26.13.1, run as `node --expose-gc --max-old-space-size=8192 --stack-size=4000` |
| CPU / RAM | Apple M5 Pro, 15 logical cores, 24 GB |
| OS | Darwin 25.3.0 arm64 |
| Builder | esbuild 0.28.2 (`scripts/build.js`) |
| asd 2.0.0 (DBAPI engine) | repository build (../dist); version 2.1.0; feature/003-dbapi-engine at bbb619e; allof-merge 1.2.0, json-crawl 1.2.0 |
| npm floors | microdiff 1.6.0, jsondiffpatch 0.7.7, deep-diff 1.0.2, fast-json-patch 3.1.1 |

## 2. Variants and peers

| Id | What | How it is called |
| --- | --- | --- |
| asd 2.0.0 | api-smart-diff, the build of this repository | `apiCompare(before, after)` on the DBAPI documents (detected by their `dbapi` marker) |
| floor | `microdiff`, `jsondiffpatch`, `deep-diff`, `fast-json-patch` | structural diff of the DBAPI documents as written: no expansion, no classification, no database semantics |

No other tool reads DBAPI documents. The published api-smart-diff 1.0.6 would compare them as JSON Schema. The Netcracker fork has a PostgreSQL DDL engine, but it compares `ddlapi` documents built from SQL by a parser that is not public, so it has no input in common with this report.

## 3. Expected semantics and fixtures

Reader viewpoint (applications that read the data) with a data-loss rule: a change is **breaking** when reads that worked before fail (a dropped column, a renamed table), **risky** when it may lose or reject data or change what readers get (a narrowed type), **non-breaking** when existing readers keep working (a widened type, an added nullable column, an added enum label). An enum change is reported at the enum and at every column that uses it, with the class of the change at that column.

### 3.1 Fixtures

| Fixture | Kind | What | JSON before / after | Expected changes |
| --- | --- | --- | --- | --- |
| `dbapi-pg-500` | synthetic | synthetic PostgreSQL schema, 500 tables × 12 columns, 20 enums; 21 scripted changes (5 widened, 5 narrowed, 4 added and 4 dropped columns, 2 tables renamed by id, an enum label added) and the enum's 50 usages | 305 KB / 305 KB | 71 |
| `dbapi-pg-500-identical` | identical | dbapi-pg-500 before document compared with itself | 305 KB / 305 KB | 0 |

## 4. Correctness and classification quality

### 4.1 Change sets

`dbapi-pg-500`:

| Tool | Diffs | Detected | Precision | Class agreement | Breaking agreement | Missed breaking | Described |
| --- | --- | --- | --- | --- | --- | --- | --- |
| asd 2.0.0 | 71 | 71/71 (100%) | 100% | 71/71 (100%) | 71/71 (100%) | 0 | 100% |
| microdiff | 25 | 19/71 (27%) | 76% | 0/19 (0%) | 0/19 (0%) | 11 | 0% |
| jsondiffpatch | 25 | 19/71 (27%) | 76% | 0/19 (0%) | 0/19 (0%) | 11 | 0% |
| deep-diff | 25 | 19/71 (27%) | 76% | 0/19 (0%) | 0/19 (0%) | 11 | 0% |
| fast-json-patch | 25 | 19/71 (27%) | 76% | 0/19 (0%) | 0/19 (0%) | 11 | 0% |

### 4.2 `dbapi-pg-500` per change

Expected class / asd verdict (B breaking, R risky, N non-breaking, D deprecated, A annotation, – not reported).

| Change | What | Expected | asd | Rule |
| --- | --- | --- | --- | --- |
| W10 | t10.qty integer -> bigint | N | N | column type widened |
| W60 | t60.qty integer -> bigint | N | N | column type widened |
| W110 | t110.qty integer -> bigint | N | N | column type widened |
| W160 | t160.qty integer -> bigint | N | N | column type widened |
| W210 | t210.qty integer -> bigint | N | N | column type widened |
| S20 | t20.name varchar(100) -> varchar(50) | R | R | column type narrowed |
| S70 | t70.name varchar(100) -> varchar(50) | R | R | column type narrowed |
| S120 | t120.name varchar(100) -> varchar(50) | R | R | column type narrowed |
| S170 | t170.name varchar(100) -> varchar(50) | R | R | column type narrowed |
| S220 | t220.name varchar(100) -> varchar(50) | R | R | column type narrowed |
| A30 | t30.extra added (nullable text) | N | N | column added |
| A130 | t130.extra added (nullable text) | N | N | column added |
| A230 | t230.extra added (nullable text) | N | N | column added |
| A330 | t330.extra added (nullable text) | N | N | column added |
| D40 | t40.note dropped | B | B | column removed |
| D140 | t140.note dropped | B | B | column removed |
| D240 | t240.note dropped | B | B | column removed |
| D340 | t340.note dropped | B | B | column removed |
| R250 | table t250 renamed r250 (same id; the foreign key of t251 follows it) | B | B | table renamed |
| R450 | table t450 renamed r450 (same id; the foreign key of t451 follows it) | B | B | table renamed |
| E | label d added to enum e3 | N | N | enum label added |
| U (50) | label d of enum e3 at each of its usages | N | N | enum label added, at a column that uses the enum |

### 4.3 Identical documents (every tool must report 0 changes)

| Tool | Diffs on `dbapi-pg-500-identical` |
| --- | --- |
| asd 2.0.0 | 0 |
| microdiff | 0 |
| jsondiffpatch | 0 |
| deep-diff | 0 |
| fast-json-patch | 0 |

### 4.4 Input mutation and merged document

| Tool | `dbapi-pg-500` | `dbapi-pg-500-identical` |
| --- | --- | --- |
| asd 2.0.0 | no mutation, merged document | no mutation, merged document |
| microdiff | no mutation | no mutation |
| jsondiffpatch | no mutation | no mutation |
| deep-diff | no mutation | no mutation |
| fast-json-patch | no mutation | no mutation |

### 4.5 Harvested compatibility corpus (DBAPI documents)

Every variant of the repository's compatibility corpus whose documents are DBAPI documents: the compat family `dbapi` and the fork's DDL test cases re-authored as DBAPI documents, exported by `scripts/corpus-export.ts`. Case-level scoring as for the other types ([overview](README.md) §3).

92 variants of 92 cases (compat family `dbapi` and the adopted fork DDL cases), exported 2026-12-24; run 2026-12-24.

| Tool | Variants run | Detected | Classified | Breaking side | Described | Risky | Strict D / C / A / all |
| --- | --- | --- | --- | --- | --- | --- | --- |
| asd 2.0.0 | 92 | 92/92 (100%) | 92/92 (100%) | 92/92 (100%) | 90/90 (100%) | 32/32 | 100% / 100% / 100% / **100%** |
| microdiff | 92 | 90/92 (98%) | — | — | — | 0/32 | — |
| jsondiffpatch | 92 | 90/92 (98%) | — | — | — | 0/32 | — |
| deep-diff | 92 | 90/92 (98%) | — | — | — | 0/32 | — |
| fast-json-patch | 92 | 90/92 (98%) | — | — | — | 0/32 | — |

## 5. Performance

Cells are `median / min` in ms of the timed calls, one case per fresh process (20 warm-ups or a 60 s warm-up budget, 7 or 11 timed runs).

### 5.1 In-process (median / min ms)

| Tool | `dbapi-pg-500` | `dbapi-pg-500-identical` |
| --- | --- | --- |
| asd 2.0.0 | 11.6 / 10.7 | 1.24 / 1.23 |
| microdiff | 1.94 / 1.84 | 1.93 / 1.88 |
| jsondiffpatch | 5.80 / 5.40 | 5.29 / 4.32 |
| deep-diff | 2.12 / 1.85 | 1.78 / 1.70 |
| fast-json-patch | 0.93 / 0.88 | 0.78 / 0.74 |

### 5.2 Heap (peak / added by the call / retained MB, one call in a fresh process)

| Tool | `dbapi-pg-500` | `dbapi-pg-500-identical` |
| --- | --- | --- |
| asd 2.0.0 | 28.2 / 16.5 / 1.2 | 13.3 / 2.6 / 1.1 |
| microdiff | 10.9 / 1.3 / 0.2 | 10.8 / 1.3 / 0.0 |
| jsondiffpatch | 14.3 / 4.4 / 0.1 | 14.2 / 4.4 / 0.0 |
| deep-diff | 17.4 / 7.9 / 0.0 | 17.3 / 7.8 / 0.0 |
| fast-json-patch | 11.2 / 1.7 / 0.0 | 11.1 / 1.6 / 0.1 |

### 5.3 structuredClone baseline

| Fixture | structuredClone(before) + structuredClone(after), median / min ms | asd min ms | asd / clone |
| --- | --- | --- | --- |
| `dbapi-pg-500` | 6.50 / 6.11 | 10.7 | 1.76× |
