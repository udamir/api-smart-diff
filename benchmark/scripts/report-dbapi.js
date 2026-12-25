"use strict"
// Tables of the DBAPI report (type dbapi): templates/DBAPI.template.md -> results/DBAPI.md, rendered by
// scripts/report.js (`node scripts/report.js --only dbapi`). Reads results/dbapi/{quality,corpus,bench,heap,clone}.json,
// build/manifest.json and the fixture metadata. Only the repository build reads DBAPI documents; the structural
// floors are the other rows (adapters.js).
const fs = require("node:fs")
const path = require("node:path")
const P = require("./paths")
const F = require("../fixtures")
const TY = require("../lib/types")
const { LETTER } = require("../lib/vocab")

const ASD = "asd-2.0.0"
const FLOORS = ["microdiff", "jsondiffpatch", "deep-diff", "fast-json-patch"]
const TOOLS = [ASD, ...FLOORS]
const LABEL = { [ASD]: "asd 2.0.0", microdiff: "microdiff", jsondiffpatch: "jsondiffpatch", "deep-diff": "deep-diff", "fast-json-patch": "fast-json-patch" }

const read = (file, dflt) => {
  const p = TY.resultFile("dbapi", file)
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : dflt
}
const table = (head, rows) => [`| ${head.join(" | ")} |`, `| ${head.map(() => "---").join(" | ")} |`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n")
const fmtMs = (v) => (v === undefined || v === null ? "—" : v >= 1000 ? `${(v / 1000).toFixed(2)} s` : v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v.toFixed(2))
const fmtMB = (b) => (b === undefined || b === null ? "—" : (b / 2 ** 20).toFixed(1))
const pct = (a, b) => (b ? `${a}/${b} (${Math.round((a / b) * 100)}%)` : "—")
const KB = (b) => (b === undefined ? "—" : b >= 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${(b / 1024).toFixed(0)} KB`)

const placeholders = () => {
  const T = {}
  const quality = read("quality.json", { cells: {} })
  const bench = read("bench.json", { cells: {} })
  const heap = read("heap.json", { cells: {} })
  const clone = read("clone.json", {})
  const corpus = read("corpus.json", null)
  const manifest = fs.existsSync(path.join(P.BUILD, "manifest.json")) ? JSON.parse(fs.readFileSync(path.join(P.BUILD, "manifest.json"), "utf8")) : { variants: {} }
  const fixtures = F.all.filter((f) => TY.typeOf(f) === "dbapi")
  const meta = (name) => {
    try {
      return F.readMeta(name)
    } catch {
      return {}
    }
  }
  const q = (fx, tool) => quality.cells[`${fx}|${tool}`]

  // ---- environment ----
  const v = manifest.variants
  const env = bench.env || {}
  const asdBuild = v[ASD] || {}
  const asdText = [asdBuild.source || asdBuild.label || "", asdBuild.version ? `version ${asdBuild.version}` : "", asdBuild.git?.commit ? `${asdBuild.git.branch || "?"} at ${asdBuild.git.commit}${asdBuild.git.dirtySrcFiles ? ` with ${asdBuild.git.dirtySrcFiles} uncommitted src files` : ""}` : "", asdBuild.deps ? Object.entries(asdBuild.deps).map(([k, x]) => `${k} ${x}`).join(", ") : ""].filter(Boolean).join("; ")
  T.env_dbapi = table(
    ["", ""],
    [
      ["Date", (env.date || "").slice(0, 10)],
      ["Node", `${env.node || process.version}, run as \`node --expose-gc --max-old-space-size=8192 --stack-size=4000\``],
      ["CPU / RAM", `${env.cpu || "?"}, ${env.cores || "?"} logical cores, ${env.memGB || "?"} GB`],
      ["OS", env.platform || "?"],
      ["Builder", `esbuild ${manifest.esbuild || "?"} (\`scripts/build.js\`)`],
      ["asd 2.0.0 (DBAPI engine)", asdText || "?"],
      ["npm floors", FLOORS.map((k) => `${k} ${v[k]?.version || "?"}`).join(", ")],
    ],
  )

  // ---- fixtures ----
  T.fixtures_dbapi = table(
    ["Fixture", "Kind", "What", "JSON before / after", "Expected changes"],
    fixtures.map((f) => {
      const m = meta(f.name)
      return [`\`${f.name}\``, f.kind, f.desc, `${KB(m.formats?.json?.beforeBytes)} / ${KB(m.formats?.json?.afterBytes)}`, m.expectedChanges ?? "—"]
    }),
  )

  // ---- quality ----
  const qualityRow = (fx, tool) => {
    const c = q(fx, tool)
    if (!c) return [LABEL[tool], "—", "—", "—", "—", "—", "—", "—"]
    if (c.status !== "ok") return [LABEL[tool], c.status, "", "", "", "", "", ""]
    return [
      LABEL[tool],
      String(c.diffs),
      pct(c.detected, c.expected),
      c.precision === null || c.precision === undefined ? "—" : `${Math.round(c.precision * 100)}%`,
      pct(c.classAgree, c.detectedAll),
      pct(c.breakingAgree, c.detectedAll),
      c.missedBreaking?.length ? String(c.missedBreaking.length) : "0",
      c.diffs ? `${Math.round((c.described / c.diffs) * 100)}%` : "—",
    ]
  }
  const qualityTable = (fx) => table(["Tool", "Diffs", "Detected", "Precision", "Class agreement", "Breaking agreement", "Missed breaking", "Described"], TOOLS.map((t) => qualityRow(fx, t)))
  T.quality_dbapi = fixtures
    .filter((f) => f.kind !== "identical")
    .map((f) => `\`${f.name}\`:\n\n${qualityTable(f.name)}`)
    .join("\n\n")

  // per scripted change of dbapi-pg-500: expected class and the asd verdict; the usages of the changed enum in one row
  const expected = F.readExpected("dbapi-pg-500") || []
  const cell = q("dbapi-pg-500", ASD)
  const verdictOf = (id) => {
    const ch = cell?.status === "ok" ? cell.changes?.find((x) => x.id === id) : undefined
    return ch ? (ch.detected ? LETTER[ch.verdict] || "?" : "–") : "?"
  }
  const usages = expected.filter((e) => e.id.startsWith("U"))
  const usageVerdicts = [...new Set(usages.map((e) => verdictOf(e.id)))].join(", ")
  T.matrix_dbapi = table(
    ["Change", "What", "Expected", "asd", "Rule"],
    [
      ...expected.filter((e) => !e.id.startsWith("U")).map((e) => [e.id, e.what, LETTER[e.class], verdictOf(e.id), e.row || ""]),
      ...(usages.length ? [[`U (${usages.length})`, usages[0].what.replace(/ at its usage .*/, " at each of its usages"), LETTER[usages[0].class], usageVerdicts || "?", usages[0].row || ""]] : []),
    ],
  )

  T.identical_dbapi = table(
    ["Tool", "Diffs on `dbapi-pg-500-identical`"],
    TOOLS.map((t) => {
      const c = q("dbapi-pg-500-identical", t)
      return [LABEL[t], c ? (c.status === "ok" ? String(c.diffs) : c.status) : "—"]
    }),
  )
  T.mutation_dbapi = table(
    ["Tool", ...fixtures.map((f) => `\`${f.name}\``)],
    TOOLS.map((t) => [
      LABEL[t],
      ...fixtures.map((f) => {
        const c = q(f.name, t)
        if (!c?.run) return "—"
        return `${c.run.mutatedInput === true ? "**mutates input**" : c.run.mutatedInput === false ? "no mutation" : "n/a"}${c.run.mergedDocument ? ", merged document" : ""}`
      }),
    ]),
  )

  // ---- corpus ----
  if (corpus) {
    const s = corpus.summary
    const row = (t) => {
      const x = s[t]
      if (!x) return [LABEL[t] || t, "—", "—", "—", "—", "—", "—", "—"]
      const run = x.variants - x.na
      return [LABEL[t] || t, String(run), pct(x.detected, run), pct(...x.classified), pct(...x.breaking), pct(...x.described), `${x.risky.agree}/${x.risky.expected}`, x.strict ? `${Math.round((x.strict.D / x.strict.of) * 100)}% / ${Math.round((x.strict.C / x.strict.of) * 100)}% / ${Math.round((x.strict.A / x.strict.of) * 100)}% / **${Math.round((x.strict.all / x.strict.of) * 100)}%**` : "—"]
    }
    T.corpus_dbapi = `${corpus.export?.variants ?? "?"} variants of ${corpus.export?.cases ?? "?"} cases (compat family \`dbapi\` and the adopted fork DDL cases), exported ${String(corpus.export?.exportedAt || "").slice(0, 10)}; run ${String(corpus.generatedAt).slice(0, 10)}${corpus.selection ? ` (**partial run**: ${JSON.stringify(corpus.selection)})` : ""}.\n\n${table(["Tool", "Variants run", "Detected", "Classified", "Breaking side", "Described", "Risky", "Strict D / C / A / all"], corpus.tools.map(row))}`
  } else {
    T.corpus_dbapi = "(no corpus run: `node scripts/corpus.js --type=dbapi`)"
  }

  // ---- timing ----
  const timing = (fx, tool) => {
    const c = bench.cells[`${fx}|${tool}`]
    if (!c) return "—"
    if (c.status !== "ok") return c.status
    return `${fmtMs(c.medianMs)} / ${fmtMs(c.minMs)}`
  }
  T.timing_dbapi = table(["Tool", ...fixtures.map((f) => `\`${f.name}\``)], TOOLS.map((t) => [LABEL[t], ...fixtures.map((f) => timing(f.name, t))]))
  const heapCell = (fx, tool) => {
    const c = heap.cells[`${fx}|${tool}`]
    if (!c) return "—"
    if (c.status !== "ok") return c.status
    const added = c.peakHeapBytes && c.heapBeforeCallBytes ? Math.max(0, c.peakHeapBytes - c.heapBeforeCallBytes) : undefined
    return `${fmtMB(c.peakHeapBytes)} / ${fmtMB(added)} / ${fmtMB(c.heapRetainedBytes)}`
  }
  T.heap_dbapi = table(["Tool", ...fixtures.map((f) => `\`${f.name}\``)], TOOLS.map((t) => [LABEL[t], ...fixtures.map((f) => heapCell(f.name, t))]))
  T.clone_dbapi = Object.keys(clone).length
    ? table(["Fixture", "structuredClone(before) + structuredClone(after), median / min ms", "asd min ms", "asd / clone"], Object.entries(clone).map(([n, c]) => [`\`${n}\``, `${fmtMs(c.medianMs)} / ${fmtMs(c.minMs)}`, fmtMs(bench.cells[`${n}|${ASD}`]?.minMs), bench.cells[`${n}|${ASD}`]?.minMs ? `${(bench.cells[`${n}|${ASD}`].minMs / c.minMs).toFixed(2)}×` : "—"]))
    : "—"
  return T
}

module.exports = { placeholders }
