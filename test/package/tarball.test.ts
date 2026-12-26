import { spawnSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

import { ROOT, SUBPATH_ENTRIES, isFacade } from "./helpers"

const WORK = path.join(ROOT, "temp", "package-tarball")
// estimate 6 661 065 B + 3.6 %; Phase 2 measured 6 733 376 B, whose + 3 % (6 935 377 B) is above this bound, so the
// bound stays (2.5 % headroom over the measurement)
const MAX_UNPACKED_BYTES = 6_900_000

const walk = (dir: string): string[] =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    return entry.isDirectory() ? walk(full) : [full]
  })

describe("api-smart-diff#004 npm tarball", () => {
  it("T-17 the tarball holds the entries, chunks, library maps and one IIFE, with two dependencies", () => {
    fs.rmSync(WORK, { recursive: true, force: true })
    fs.mkdirSync(path.join(WORK, "extract"), { recursive: true })
    const pack = spawnSync("pnpm", ["pack", "--pack-destination", WORK, "--json"], { cwd: ROOT, encoding: "utf8" })
    expect(pack.status, pack.stderr).toBe(0)
    const tarball = fs.readdirSync(WORK).find((file) => file.endsWith(".tgz"))!
    expect(tarball).toBeDefined()
    const extract = spawnSync("tar", ["-xzf", path.join(WORK, tarball), "-C", path.join(WORK, "extract")])
    expect(extract.status).toBe(0)

    const packageDir = path.join(WORK, "extract", "package")
    const files = walk(packageDir).map((file) => path.relative(packageDir, file).split("\\").join("/"))
    const unpacked = walk(packageDir).reduce((sum, file) => sum + fs.statSync(file).size, 0)

    for (const entry of ["index", ...SUBPATH_ENTRIES]) {
      for (const extension of ["js", "cjs", "d.ts", "d.cts"]) {
        expect(files, `dist/${entry}.${extension}`).toContain(`dist/${entry}.${extension}`)
        // library maps stay in the package (D-11)
      }
      // an entry with code of its own has its map; a facade entry has no code to map
      for (const extension of ["js", "cjs"]) {
        const file = `dist/${entry}.${extension}`
        if (!isFacade(fs.readFileSync(path.join(packageDir, file), "utf8"))) {
          expect(files, `${file}.map`).toContain(`${file}.map`)
        }
      }
    }
    expect(files).toContain("dist/index.js.map")
    expect(files).toContain("dist/index.cjs.map")
    // every chunk has its map next to it
    for (const chunk of files.filter((file) => file.startsWith("dist/chunks/") && /\.c?js$/.test(file))) {
      expect(files, `${chunk}.map`).toContain(`${chunk}.map`)
    }
    expect(files.some((file) => file.startsWith("dist/chunks/") && file.endsWith(".js"))).toBe(true)
    expect(files.some((file) => file.startsWith("dist/chunks/") && file.endsWith(".cjs"))).toBe(true)

    // one all-in-one IIFE, without its map (D-11)
    expect(files.filter((file) => file.endsWith(".min.js"))).toEqual(["dist/api-smart-diff.min.js"])
    expect(files).not.toContain("dist/api-smart-diff.min.js.map")
    expect(files.filter((file) => !file.startsWith("dist/")).sort((a, b) => a.localeCompare(b))).toEqual(
      expect.arrayContaining(["package.json"]),
    )

    const manifest = JSON.parse(fs.readFileSync(path.join(packageDir, "package.json"), "utf8"))
    expect(Object.keys(manifest.dependencies).sort()).toEqual(["allof-merge", "json-crawl"])
    expect(unpacked).toBeLessThanOrEqual(MAX_UNPACKED_BYTES)
  })
})
