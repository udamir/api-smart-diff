import { spawnSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

import { ROOT } from "./helpers"

const WORK = path.join(ROOT, "temp", "package-downstream")
const CONSUMERS = path.join(import.meta.dirname, "consumers")
const TSC = path.join(ROOT, "node_modules", ".bin", "tsc")

// the diff counts each scratch consumer prints
const EXPECTED: Record<string, Record<string, number>> = {
  "api-viewer-next": { mapped: 1, generic: 2, openapi: 1 },
  "api-diff-viewer": { diffs: 1, added: 1 },
  "dbapi-examples": { schema: 1, generic: 1 },
}

const TSCONFIG_MODES = {
  node16: { module: "node16", moduleResolution: "node16" },
  bundler: { module: "esnext", moduleResolution: "bundler" },
} as const

const run = (command: string, args: string[], cwd: string) =>
  spawnSync(command, args, { cwd, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 })

// installs the packed tarball (not the working tree) into `<WORK>/<consumer>/node_modules`
const install = (tarball: string, consumer: string, label: string): string => {
  const dir = path.join(WORK, label)
  fs.rmSync(dir, { recursive: true, force: true })
  fs.mkdirSync(path.join(dir, "node_modules"), { recursive: true })
  const extract = path.join(dir, "extract")
  fs.mkdirSync(extract)
  expect(run("tar", ["-xzf", tarball, "-C", extract], dir).status).toBe(0)
  fs.renameSync(path.join(extract, "package"), path.join(dir, "node_modules", "api-smart-diff"))
  for (const dependency of ["allof-merge", "json-crawl"]) {
    fs.symlinkSync(
      fs.realpathSync(path.join(ROOT, "node_modules", dependency)),
      path.join(dir, "node_modules", dependency),
    )
  }
  fs.copyFileSync(path.join(CONSUMERS, consumer, "main.ts"), path.join(dir, "main.ts"))
  fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ name: consumer, private: true, type: "module" }))
  return dir
}

describe("api-smart-diff#004 downstream consumers", () => {
  let tarball = ""

  beforeAll(() => {
    fs.rmSync(WORK, { recursive: true, force: true })
    fs.mkdirSync(WORK, { recursive: true })
    const pack = run("pnpm", ["pack", "--pack-destination", WORK], ROOT)
    expect(pack.status, pack.stderr).toBe(0)
    tarball = path.join(
      WORK,
      fs.readdirSync(WORK).find((file) => file.endsWith(".tgz"))!,
    )
  })

  for (const consumer of Object.keys(EXPECTED)) {
    for (const [mode, options] of Object.entries(TSCONFIG_MODES)) {
      it(`T-18 ${consumer} type-checks with tsc (${mode})`, () => {
        const dir = install(tarball, consumer, `${consumer}-${mode}`)
        fs.writeFileSync(
          path.join(dir, "tsconfig.json"),
          JSON.stringify({
            compilerOptions: {
              ...options,
              target: "es2022",
              strict: true,
              noEmit: true,
              skipLibCheck: false,
              types: [],
            },
            files: ["main.ts"],
          }),
        )
        const result = run(TSC, ["-p", "."], dir)
        expect(result.stdout + result.stderr, "tsc output").toBe("")
        expect(result.status).toBe(0)
      })
    }

    it(`T-18 ${consumer} runs and produces the expected diff counts`, () => {
      const dir = install(tarball, consumer, `${consumer}-run`)
      const result = run(process.execPath, ["main.ts"], dir)
      expect(result.status, result.stderr).toBe(0)
      expect(JSON.parse(result.stdout)).toEqual(EXPECTED[consumer])
    })
  }
})
