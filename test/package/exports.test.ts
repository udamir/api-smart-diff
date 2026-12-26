import { spawnSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

import { checkPackage, createPackageFromTarballData } from "@arethetypeswrong/core"
import { publint } from "publint"
import { formatMessage } from "publint/utils"

import { ROOT, SUBPATH_ENTRIES } from "./helpers"

const WORK = path.join(ROOT, "temp", "package-exports")

const ENTRIES = [".", ...SUBPATH_ENTRIES.map((entry) => `./${entry}`)]
const MODES = ["node10", "node16-cjs", "node16-esm", "bundler"] as const

describe("api-smart-diff#004 types and exports", () => {
  let tarball = ""

  beforeAll(() => {
    fs.rmSync(WORK, { recursive: true, force: true })
    fs.mkdirSync(WORK, { recursive: true })
    const pack = spawnSync("pnpm", ["pack", "--pack-destination", WORK], { cwd: ROOT, encoding: "utf8" })
    expect(pack.status, pack.stderr).toBe(0)
    tarball = path.join(
      WORK,
      fs.readdirSync(WORK).find((file) => file.endsWith(".tgz"))!,
    )
  })

  it("T-15 attw finds no problem in node10, node16-cjs, node16-esm and bundler on all 8 entries", async () => {
    const analysis = await checkPackage(createPackageFromTarballData(fs.readFileSync(tarball)))
    if (analysis.types === false) {
      throw new Error("attw found no types in the tarball")
    }
    expect(Object.keys(analysis.entrypoints)).toEqual(expect.arrayContaining(ENTRIES))
    const problems: string[] = []
    for (const problem of analysis.problems) {
      if ("entrypoint" in problem && !ENTRIES.includes(problem.entrypoint)) continue
      const resolutionKind = "resolutionKind" in problem ? problem.resolutionKind : undefined
      if (resolutionKind && !(MODES as readonly string[]).includes(resolutionKind)) continue
      problems.push(JSON.stringify(problem))
    }
    expect(problems).toEqual([])
  })

  it("T-15 publint reports no error on the packed tarball", async () => {
    const { messages, pkg } = await publint({ pkgDir: ROOT, pack: "pnpm" })
    const errors = messages.filter((message) => message.type === "error")
    expect(errors.map((message) => formatMessage(message, pkg))).toEqual([])
  })
})
