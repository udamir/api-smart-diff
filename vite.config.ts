import { createRequire } from "node:module"

import { defineConfig } from "vite-plus"

// ES2020 output (POLICY-110): optional chaining and `??` stay native; requires Node >= 18 and Chrome 80 / Firefox 74 /
// Safari 13.1
const target = "es2020"

// tsdown's chunk file name (a pattern, or a function of the chunk for declaration chunks) moved to dist/chunks/
const inChunksFolder = <C>(names: string | ((chunk: C) => string) | undefined) =>
  typeof names === "function" ? (chunk: C) => `chunks/${names(chunk)}` : `chunks/${names ?? "[name]-[hash].js"}`

// the chunk of an engine's detect module (`src/<engine>/<engine>.detect.ts`), or null for any other module
const detectChunkName = (moduleId: string) => {
  const engine = /[\\/]src[\\/][^\\/]+[\\/]([^\\/]+)\.detect\.ts$/.exec(moduleId)?.[1]
  return engine === undefined ? null : `detect-${engine}`
}

// test files that assert wall-clock limits
const timedTests = ["test/performance.test.ts", "test/compat/core/performance-targets.test.ts"]

export default defineConfig({
  pack: [
    {
      // library: ESM + CJS with declarations; json-crawl and allof-merge stay runtime dependencies. One entry per
      // subpath export (D-03, D-15); the modules they share go to chunks in dist/chunks/, so every entry of one
      // installed copy loads the same core (R-05)
      entry: {
        index: "src/index.ts",
        core: "src/entries/core.ts",
        jsonschema: "src/entries/jsonschema.ts",
        openapi: "src/entries/openapi.ts",
        asyncapi: "src/entries/asyncapi.ts",
        graphapi: "src/entries/graphapi.ts",
        protoapi: "src/entries/protoapi.ts",
        dbapi: "src/entries/dbapi.ts",
      },
      format: ["esm", "cjs"],
      platform: "neutral",
      target,
      dts: true,
      sourcemap: true,
      // every entry exports exactly its public list (D-15): without this, the detect group below makes rolldown fall
      // back to 'allow-extension', which adds internal names to the entries
      inputOptions: (options) => ({ ...options, preserveEntrySignatures: "strict" }),
      outputOptions: (options) => ({
        ...options,
        chunkFileNames: inChunksFolder(options.chunkFileNames),
        // each engine's detect module gets a chunk of its own (`detect-<engine>`): otherwise it lands in its engine's
        // chunk, whose rule tables are top-level side effects a bundler cannot drop, and the root `detectSpec` alone
        // would bundle every engine (D-07, D-10, T-20). One chunk per engine keeps a subpath from loading the
        // detection of the others (T-11, T-12); what a detect module imports (utils, errors) stays in the shared chunks
        codeSplitting: {
          groups: [
            // what the detect modules import gets its own chunk first, so a detect chunk holds only its detect module
            { name: "utils", test: /[\\/]src[\\/](?:utils|core[\\/]errors)\.ts$/, priority: 1 },
            { name: detectChunkName, debugName: "detect" },
          ],
        },
      }),
    },
    {
      // self-contained browser build for <script> tags and CDNs, exposes the `ApiSmartDiff` global
      entry: { "api-smart-diff": "src/index.ts" },
      format: "iife",
      globalName: "ApiSmartDiff",
      platform: "browser",
      target,
      minify: true,
      // no map and no `sourceMappingURL` comment: the map is not published (D-11)
      sourcemap: false,
      deps: { alwaysBundle: ["json-crawl", "allof-merge"], onlyBundle: ["json-crawl", "allof-merge"] },
      // the 1.x file name, kept for the CDN links (`unpkg` / `jsdelivr`) and the demo page
      outputOptions: { entryFileNames: "[name].min.js" },
      clean: false,
    },
  ],
  test: {
    globals: true,
    // the CommonJS gqlapi build loads graphql's CommonJS entry; the tests must use that same module, or GraphQL's realm
    // check rejects the schemas they build (Vite would pick graphql's ESM `module` entry for the test files)
    alias: { graphql: createRequire(import.meta.url).resolve("graphql") },
    // the tests with time limits run after the others, one file at a time, so that parallel test files do not slow
    // them down (inline projects inherit everything else above)
    projects: [
      {
        test: {
          name: "unit",
          include: ["test/**/*.test.ts"],
          exclude: [...timedTests, "test/package/**"],
          sequence: { groupOrder: 0 },
        },
      },
      {
        test: { name: "timed", include: timedTests, fileParallelism: false, sequence: { groupOrder: 1 } },
      },
      {
        // tests of the built package (`dist/`): run after `vp pack`, one file at a time (D-17); never part of `pnpm test`
        test: {
          name: "package",
          include: ["test/package/**/*.test.ts"],
          fileParallelism: false,
          testTimeout: 120_000,
        },
      },
    ],
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      reporter: ["text", "lcov"],
    },
  },
  lint: {
    // benchmark/ is an independent project with its own package.json, dependencies and tooling
    ignorePatterns: [
      "dist/**",
      "coverage/**",
      "temp/**",
      "benchmark/**",
      "test/package/consumers/**",
      "docs/.vitepress/cache/**",
      "docs/.vitepress/dist/**",
    ],
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
  fmt: {
    ignorePatterns: [
      "dist/**",
      "coverage/**",
      "temp/**",
      "benchmark/**",
      "pnpm-lock.yaml",
      "docs/.vitepress/cache/**",
      "docs/.vitepress/dist/**",
      "*.md",
      "test/compat/coverage/**",
      // fixtures are test data: their exact text is part of what the tests read
      "test/resources/**",
      // verbatim copy of `@dbapi/tools` normalize (D-06, D-39): upstream style (semicolons, its own wrapping) is kept
      // byte-equal; it type-checks and lints with the rest of src/
      "src/dbapi/dbapi.normalize.ts",
    ],
    semi: false,
    printWidth: 120,
  },
})
