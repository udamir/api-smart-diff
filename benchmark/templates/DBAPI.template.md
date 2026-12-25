# DBAPI benchmark: api-smart-diff on database schemas

Part of the api-smart-diff benchmark ([overview](README.md)). api-smart-diff compares database schemas written as DBAPI 0.1 documents: declarations are compared in their expanded form whatever form they are written in, types through a per-provider type model, renames by `id` or by an identical definition, and a change of an enum or domain is also reported at every column that uses it. This report covers a synthetic PostgreSQL schema of 500 tables with 21 scripted changes, the same schema compared with itself and the DBAPI part of the repository's compatibility corpus. Run with `pnpm run bench:dbapi` and render with `pnpm run report --only dbapi` ([README](../README.md)).

{{note_dbapi}}

## 1. Environment

{{env_dbapi}}

## 2. Variants and peers

| Id | What | How it is called |
| --- | --- | --- |
| asd 2.0.0 | api-smart-diff, the build of this repository | `apiCompare(before, after)` on the DBAPI documents (detected by their `dbapi` marker) |
| floor | `microdiff`, `jsondiffpatch`, `deep-diff`, `fast-json-patch` | structural diff of the DBAPI documents as written: no expansion, no classification, no database semantics |

No other tool reads DBAPI documents. The published api-smart-diff 1.0.6 would compare them as JSON Schema. The Netcracker fork has a PostgreSQL DDL engine, but it compares `ddlapi` documents built from SQL by a parser that is not public, so it has no input in common with this report.

## 3. Expected semantics and fixtures

Reader viewpoint (applications that read the data) with a data-loss rule: a change is **breaking** when reads that worked before fail (a dropped column, a renamed table), **risky** when it may lose or reject data or change what readers get (a narrowed type), **non-breaking** when existing readers keep working (a widened type, an added nullable column, an added enum label). An enum change is reported at the enum and at every column that uses it, with the class of the change at that column.

### 3.1 Fixtures

{{fixtures_dbapi}}

## 4. Correctness and classification quality

### 4.1 Change sets

{{quality_dbapi}}

### 4.2 `dbapi-pg-500` per change

Expected class / asd verdict (B breaking, R risky, N non-breaking, D deprecated, A annotation, – not reported).

{{matrix_dbapi}}

### 4.3 Identical documents (every tool must report 0 changes)

{{identical_dbapi}}

### 4.4 Input mutation and merged document

{{mutation_dbapi}}

### 4.5 Harvested compatibility corpus (DBAPI documents)

Every variant of the repository's compatibility corpus whose documents are DBAPI documents: the compat family `dbapi` and the fork's DDL test cases re-authored as DBAPI documents, exported by `scripts/corpus-export.ts`. Case-level scoring as for the other types ([overview](README.md) §3).

{{corpus_dbapi}}

## 5. Performance

Cells are `median / min` in ms of the timed calls, one case per fresh process (20 warm-ups or a 60 s warm-up budget, 7 or 11 timed runs).

### 5.1 In-process (median / min ms)

{{timing_dbapi}}

### 5.2 Heap (peak / added by the call / retained MB, one call in a fresh process)

{{heap_dbapi}}

### 5.3 structuredClone baseline

{{clone_dbapi}}
