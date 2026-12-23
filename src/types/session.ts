import type { JsonPath } from "json-crawl"

import type { CompareContext } from "./rules"
import type { SourcePathState } from "../core/sourcePaths"
import type { AnnotateHook, CompareError, CompareResult, CompareScope, CompareOptions, Diff } from "./compare"

export type CompareSide = "before" | "after"

export interface RefTarget {
  // resolved value
  value: unknown
  // document the pointer was resolved against (the root or an external source)
  document: unknown
  // path of the value inside `document`
  path: JsonPath
  // normalized reference ("#/components/schemas/Pet", "ext.yaml#/X")
  ref: string
}

export interface CachedCompareResult extends CompareResult {
  // contexts of the cached diffs (parallel to `diffs`), used to re-describe them at another usage site
  contexts: CompareContext[]
  bPath: JsonPath
  aPath: JsonPath
  // usage scopes of the enclosing component when the result was computed in the `components` scope with diffs
  direction?: string
  // diffs left to the declaration while the result was computed (POLICY-57), with their contexts; replayed into the
  // session on a cache hit
  suppressedDiffs: Diff[]
  suppressedContexts: CompareContext[]
  // the nominal diffs nested in the result (`CompareSession.nominalDiffs` added while it was computed), replayed on a hit
  // outside a nominal reference as a fresh comparison would count them (ISSUE-422); `undefined` when the result was
  // computed where nested references are not nominal (inside a nominal reference, or nominal itself): such an entry
  // is compared again at a hit that would count them
  nestedNominal: number | undefined
}

export interface NestedCompareResult extends CompareResult {
  contexts: CompareContext[]
}

export interface UsageIndex {
  // scopes that reference a component pointer (transitively through other components)
  usage: (pointer: string) => Set<CompareScope>
}

/**
 * The budget of a bounded trial comparison (a combinator branch pair): `count` diffs emitted so far into the walks of
 * the trial that return all their diffs (not those of references nominal at the declaration, which the pairing does not
 * count; an annotation diff counts half), a lower bound of the pair's weight; above `cap` the trial is abandoned by
 * throwing the budget itself.
 */
export interface TrialBudget {
  count: number
  cap: number
  // `nominalNesting` when the trial started: diffs inside a nominal reference opened later are not counted
  nominalNesting: number
}

export interface CompareSession {
  options: CompareOptions
  errors: CompareError[]
  // report an error through `options.onError`, or collect it
  report: (error: CompareError) => void
  // resolve a `$ref` against the document root (or `externalSources`); undefined when it cannot be resolved
  resolveRef: (side: CompareSide, root: unknown, $ref: string) => RefTarget | undefined
  // resolve a `$ref` written in the node being compared: like `resolveRef`, but a local reference inside an external
  // document is resolved against that document (`base`)
  resolveNodeRef: (side: CompareSide, root: unknown, $ref: string) => RefTarget | undefined
  // the document the node being compared is in (the root, or the external document of `base`)
  nodeDocument: (side: CompareSide, root: unknown) => unknown
  // the external document (its file path as `externalSources` names it) whose content is being compared, per side;
  // `undefined` in the root document
  base: Record<CompareSide, string | undefined>
  // references currently being resolved, per side (cycle detection), and the pairs (`before ref|after ref`) they are
  // resolved in: a cycle that closes on the same pair is the comparison already in progress (ISSUE-99)
  refStack: Record<CompareSide, Set<string>>
  refPairs: Set<string>
  // containers on the current comparison path (object identity): guards against cyclic object graphs
  pathStack: object[]
  // input containers written into `merged` by reference, copied by the nearest changed ancestor
  aliases: WeakSet<object>
  // results of `$ref` pair comparisons keyed by (scope, bRef, aRef), plus the component direction when it differs
  refResults: Map<string, CachedCompareResult>
  // running number of diffs produced in this session (used to detect unchanged subtrees)
  diffCount: number
  // > 0 while the content of a component is compared at one of its usage locations (a `$ref` naming the same
  // declaration on both sides): annotation diffs are then reported at the declaration only (POLICY-57, ISSUE-190)
  declarationOnly: number
  // > 0 while the branches of an `anyOf` / `oneOf` whose union accepts the same values on both sides are compared: a
  // change inside them has no effect on the union and is an annotation (POLICY-160, ISSUE-474)
  unionNeutral: number
  // 1 (-1) while the paired branches of an `anyOf` / `oneOf` whose union provably accepts more (fewer) values after
  // are compared: a change whose own class reads the other direction takes the class of the union's effect
  // (POLICY-165, ISSUE-476); while its added and removed branches are reported, also 2 when the union provably lost
  // some values and gained others (POLICY-24 (a) revised, ISSUE-479); 0 otherwise
  unionDirection: number
  // the diffs not emitted at a usage location because of `declarationOnly` (POLICY-57), with their contexts: checked
  // against the declaration's diffs at the end of the call (POLICY-60)
  suppressedDiffs: Diff[]
  suppressedContexts: CompareContext[]
  // keys (`declarationKey`) of the changes the declaration does not report: emitted at the usage locations even in
  // `declarationOnly` mode (POLICY-60); set for the second pass of a call only
  keepAtUsage: Set<string> | undefined
  // diffs (emitted or left to the declaration) produced inside references nested in the content of a usage whose two
  // sides name the same declaration, and the nesting of such references: at the declaration those references are
  // nominal, so a combinator at a usage leaves these diffs out when it pairs branches, as the declaration does
  nominalDiffs: number
  nominalNesting: number
  // the trial comparison of a combinator branch pair in progress, bounded by its diff budget (see `TrialBudget`)
  trial: TrialBudget | undefined
  // per-session, lazily built indexes keyed by an arbitrary string (usage index, allOf mergers, ...)
  caches: Map<string, unknown>
  // the options the engine reads on every node, copied once: the options object is built per call by spreading, and
  // reading it in the walk keeps the walk's property caches from settling (ISSUE-191)
  metaKey: string | symbol
  arrayMeta: boolean
  // merged nodes hold the compared (normalized) values; false for rule trees marked with `keepOriginalMerged`
  normalized: boolean
  annotateHook: AnnotateHook | undefined
  unclassifiedComponents: boolean
  // number of errors reported in this session (through `onError` or into `errors`)
  reportCount: number
  // a node of this session was compared as a value merged from several places (an allOf merge): diffs then look up
  // the declaration their value comes from (`mergedDeclarationPaths`, ISSUE-427)
  mergedValues: boolean
  // the source locations of compared nodes (`options.sourcePaths`), `undefined` without the option
  sourcePaths: SourcePathState | undefined
}
