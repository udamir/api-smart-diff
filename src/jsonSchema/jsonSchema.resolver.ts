import { hasOwnKey, isRefNode } from "../own"
import { copySourcePaths } from "../core/sourcePaths"

import {
  diffFactory,
  convertDiffToMeta,
  createMergeMeta,
  compareNested,
  createChildContext,
  createTrialBudget,
  mergedValue,
  resolveNodeRules,
  DIFF_META_KEY,
  deepEqual,
  isComponentsScope,
  componentUsageScopes,
  isDeclarationTarget,
  isDeclarationOnly,
  allAnnotation,
  renamedReference,
  isEqualWithRefs,
  classifyDiff,
  parseRefCached,
  breaking,
  risky,
  nonBreaking,
} from "../core"
import { getCompareId } from "./jsonSchema.utils"
import { branchEffectDirection, sameUnionAt, unionRelationAt } from "./jsonSchema.union"
import { booleanSchemaClassifyRule } from "./jsonSchema.classify"
import { booleanSchemaChange, equivalentSchemaChange } from "./jsonSchema.annotate"
import {
  acceptsEverything,
  acceptsEveryValue,
  equalIgnoringAnnotations,
  equivalentBySetRewrite,
  hasSetLevelKeyword,
  isAnnotationKeyword,
  isUnsatisfiable,
  schemaTypes,
} from "./jsonSchema.semantics"
import type { JsonSchemaCompareCache } from "./jsonSchema.types"
import type {
  CachedCompareResult,
  CompareContext,
  CompareResolver,
  CompareResult,
  CompareRules,
  CompareSide,
  Diff,
  NestedCompareResult,
  NodeContext,
} from "../types"
import { deepCopy, getKeyValue, isArray, isObject, isPlainObject, isString } from "../utils"
import { isSchemaKeyword, jsonSchemaAllowedSibling } from "./jsonSchema.consts"

/** Cheap signature of a schema branch used to order combinator candidates before the full comparison. */
const branchSignature = (value: unknown): string => {
  if (!isObject(value) || isArray(value)) {
    return typeof value
  }
  const parts: string[] = []
  if (isString(value.$ref)) {
    parts.push(`$ref:${value.$ref}`)
  }
  if (value.type !== undefined) {
    parts.push(`type:${JSON.stringify(value.type)}`)
  }
  if (isString(value.title)) {
    parts.push(`title:${value.title}`)
  }
  if (value.const !== undefined) {
    parts.push(`const:${JSON.stringify(value.const)}`)
  }
  if (isObject(value.properties)) {
    parts.push(`props:${Object.keys(value.properties).sort().join(",")}`)
  }
  return parts.join("|")
}

// the types a branch admits by its `type` keyword, as a comparable key ("" when it does not restrict the type)
const branchTypes = (value: unknown): string => {
  const types = schemaTypes(value)
  return types ? [...types].sort().join(",") : ""
}

interface ComparedItem {
  before: number
  after: number
  diffs: Diff[]
  contexts: CompareContext[]
  merged: unknown
  // diffs left to the declaration (POLICY-57) with their contexts: counted for the pairing, so that a usage pairs the
  // branches as the declaration does, and recorded again for the chosen pairs only (POLICY-60)
  suppressedDiffs: Diff[]
  suppressedContexts: CompareContext[]
  // of these, the diffs of references nested in a usage's content that name the same declaration on both sides
  // (nominal at the declaration, so not counted for the pairing either)
  nominal: number
  weight: number
}

// a candidate pair of branches: `lb` is a lower bound of its weight until it is compared in full (`item`)
interface CandidatePair {
  i: number
  j: number
  row: number
  // position in the order of the full comparison (rows in before order, candidates by rank)
  idx: number
  // the branches admit the same types (or one does not restrict the type): preferred over a pair of branches of
  // different types, however few diffs that pair has (ISSUE-150)
  sameType: boolean
  lb: number
  item: ComparedItem | undefined
  // after a pair of its row without diffs (where the full comparison of the row stops)
  dead: boolean
}

// pairing order: same type first, then fewer diffs, then comparison order (the stable sort of the full comparison)
const pairOrder = (a: CandidatePair, b: CandidatePair): number =>
  +b.sameType - +a.sameType || (a.item ? a.item.weight : a.lb) - (b.item ? b.item.weight : b.lb) || a.idx - b.idx

// a binary min-heap of candidate pairs by `pairOrder`
const heapPush = (heap: CandidatePair[], pair: CandidatePair) => {
  let k = heap.push(pair) - 1
  while (k > 0) {
    const parent = (k - 1) >> 1
    if (pairOrder(heap[parent], pair) <= 0) {
      break
    }
    heap[k] = heap[parent]
    k = parent
  }
  heap[k] = pair
}

const heapPop = (heap: CandidatePair[]): CandidatePair | undefined => {
  const top = heap[0]
  const last = heap.pop() as CandidatePair
  if (heap.length) {
    let k = 0
    for (;;) {
      const l = 2 * k + 1
      if (l >= heap.length) {
        break
      }
      const c = l + 1 < heap.length && pairOrder(heap[l + 1], heap[l]) < 0 ? l + 1 : l
      if (pairOrder(last, heap[c]) <= 0) {
        break
      }
      heap[k] = heap[c]
      k = c
    }
    heap[k] = last
  }
  return top
}

// one per diff, a half per annotation diff (as a trial budget counts them)
const diffWeight = (diffs: Diff[]): number => {
  let weight = 0
  for (let k = 0; k < diffs.length; k++) {
    weight += diffs[k].type === "annotation" ? 0.5 : 1
  }
  return weight
}

// compares a branch pair; with a finite `cap` the comparison is abandoned once more than `cap` counted diffs are
// emitted, and the number of counted diffs (a lower bound of its weight, > cap) is returned instead of the result
const compareBranchPair = (
  ctx: CompareContext,
  rules: CompareRules | undefined,
  i: number,
  j: number,
  cap: number,
): ComparedItem | number => {
  const { session, before, after } = ctx
  const child = createChildContext(ctx, i, j)
  const mark = session.suppressedDiffs.length
  const nominalMark = session.nominalDiffs
  const outer = session.trial
  const budget = createTrialBudget(cap, session)
  session.trial = budget
  let nested: NestedCompareResult
  try {
    nested = compareNested(child, (before.value as unknown[])[i], (after.value as unknown[])[j], { rules })
  } catch (error) {
    if (error !== budget) {
      throw error
    }
    session.suppressedDiffs.length = mark
    session.suppressedContexts.length = mark
    session.nominalDiffs = nominalMark
    return budget.count
  } finally {
    session.trial = outer
  }
  const { diffs, merged, contexts } = nested
  const suppressedDiffs = session.suppressedDiffs.splice(mark)
  const suppressedContexts = session.suppressedContexts.splice(mark)
  const nominal = session.nominalDiffs - nominalMark
  // an annotation diff (a `title` the branch gained) weighs half of a diff that changes what the branch accepts, so a
  // branch is paired with the one it describes, not with one it differs from in the same number of keywords
  // (ISSUE-454)
  const weight = Math.max(
    (diffs.length + suppressedDiffs.length - nominal) / 2,
    diffWeight(diffs) + diffWeight(suppressedDiffs) - nominal,
  )
  return { before: i, after: j, diffs, contexts, merged, suppressedDiffs, suppressedContexts, nominal, weight }
}

/**
 * Pairs the branches left after the exact matches as comparing every remaining combination would (rows in before
 * order, candidates with an equal signature first, then those admitting the same types, a row ending at its first pair
 * without diffs; then the pairs with the fewest diffs taken first, same type first, ISSUE-150), but compares each pair
 * only as far as needed: a comparison is abandoned once it emits more diffs than its budget, which leaves a lower bound
 * of its weight, and is made in full only when that bound makes the pair the next candidate. Returns the chosen pairs
 * in the order they are taken.
 */
const pairBranches = (
  ctx: CompareContext,
  rules: CompareRules | undefined,
  beforeMatched: Set<number>,
  afterMatched: Set<number>,
  afterSignatures: string[],
  afterTypes: string[],
): ComparedItem[] => {
  const { session } = ctx
  const beforeValue = ctx.before.value as unknown[]
  const rows: CandidatePair[][] = []
  const heap: CandidatePair[] = []
  const freeB = new Set(beforeMatched)
  const freeA = new Set(afterMatched)
  let idx = 0
  for (const i of beforeMatched) {
    const signature = branchSignature(beforeValue[i])
    const types = branchTypes(beforeValue[i])
    const rank = (j: number) => (afterSignatures[j] === signature ? 0 : afterTypes[j] === types ? 1 : 2)
    const candidates = [...afterMatched].sort((a, b) => rank(a) - rank(b) || a - b)
    const row: CandidatePair[] = []
    for (const j of candidates) {
      const pair: CandidatePair = {
        i,
        j,
        row: rows.length,
        idx: idx++,
        sameType: !types || !afterTypes[j] || afterTypes[j] === types,
        lb: 0,
        item: undefined,
        dead: false,
      }
      row.push(pair)
      heapPush(heap, pair)
    }
    rows.push(row)
  }
  // the fewest diffs of a fully compared pair per row and per after branch: the budget of the other pairs there
  const rowBest: number[] = []
  const colBest = new Map<number, number>()
  const diffCountStart = session.diffCount

  const evaluate = (pair: CandidatePair, cap: number) => {
    const result = compareBranchPair(ctx, rules, pair.i, pair.j, cap)
    if (typeof result === "number") {
      pair.lb = result
      return
    }
    pair.item = result
    rowBest[pair.row] = Math.min(rowBest[pair.row] ?? Infinity, result.weight)
    colBest.set(pair.j, Math.min(colBest.get(pair.j) ?? Infinity, result.weight))
    if (!result.weight) {
      // the full comparison of the row stops here: its later candidates are not compared
      const row = rows[pair.row]
      for (let k = row.indexOf(pair) + 1; k < row.length; k++) {
        row[k].dead = true
      }
    }
  }

  const chosen: ComparedItem[] = []
  while (heap.length) {
    const pair = heapPop(heap) as CandidatePair
    if (pair.dead || !freeB.has(pair.i) || !freeA.has(pair.j)) {
      continue
    }
    if (!pair.item) {
      evaluate(pair, Math.max(4, 2 * pair.lb, rowBest[pair.row] ?? 0, colBest.get(pair.j) ?? 0))
      heapPush(heap, pair)
      continue
    }
    // the pair exists only if no earlier candidate of its row is without diffs
    const row = rows[pair.row]
    const position = row.indexOf(pair)
    let unknown: CandidatePair | undefined
    for (let k = 0; k < position; k++) {
      if (!row[k].item && !row[k].lb) {
        unknown = row[k]
        break
      }
    }
    if (unknown) {
      evaluate(unknown, 0)
      heapPush(heap, unknown)
      heapPush(heap, pair)
      continue
    }
    freeB.delete(pair.i)
    freeA.delete(pair.j)
    chosen.push(pair.item)
  }

  // the comparisons not made would have counted their diffs in the session (an enclosing container is then not an
  // unchanged subtree): when none of those made counted any, the rest are made for that effect alone
  if (session.diffCount === diffCountStart) {
    for (const row of rows) {
      for (const pair of row) {
        if (pair.dead) {
          break
        }
        if (!pair.item) {
          evaluate(pair, Infinity)
        }
      }
    }
  }
  return chosen
}

/**
 * Compares the branches of a combinator. Inside an `anyOf` / `oneOf` whose union accepts the same values before and
 * after, every change is an annotation (POLICY-160, ISSUE-474): a value one branch lost is still accepted by another.
 * The branches are paired by the classes their changes have on their own; only when a chosen pair holds a change that
 * is not an annotation (or a branch is added or removed) is the union checked, and the chosen pairs are then compared
 * again with the union effect, so the pairing does not depend on it.
 */
export const combinaryCompareResolver: CompareResolver = (ctx) => {
  const { session } = ctx
  const depth = session.unionNeutral
  const direction = session.unionDirection
  try {
    return compareCombinator(ctx)
  } finally {
    session.unionNeutral = depth
    session.unionDirection = direction
  }
}

const isSubstantive = (diff: Diff): boolean =>
  diff.type === breaking || diff.type === risky || diff.type === nonBreaking

const holdsSubstantive = (item: ComparedItem): boolean =>
  item.diffs.some(isSubstantive) || item.suppressedDiffs.some(isSubstantive)

// raises `session.unionNeutral` (the caller restores it) when the union is the same on both sides
const compareCombinator = (ctx: CompareContext): CompareResult | undefined => {
  const { before, after, options } = ctx
  const { arrayMeta, metaKey = DIFF_META_KEY } = options

  if (!isArray(before.value) || !isArray(after.value)) {
    if (ctx.session.unionNeutral === 0 && sameUnionAt(ctx)) {
      ctx.session.unionNeutral++
    }
    const diff = diffFactory.replaced(before.path, before.value, after.value, ctx)
    return {
      diffs: [diff],
      merged: after.value,
      rootMergeMeta: convertDiffToMeta(diff),
      contexts: [ctx],
    } as CompareResult
  }

  const { session } = ctx
  const afterMatched = new Set<number>(after.value.keys())
  const beforeMatched = new Set<number>(before.value.keys())
  const nominalStart = session.nominalDiffs
  const _merged: unknown[] = []
  const _diffs: Diff[] = []
  const _contexts: CompareContext[] = []

  const rules = resolveNodeRules(ctx.rules, "*", before.path, before.value)
  const afterSignatures = after.value.map(branchSignature)
  const afterTypes = after.value.map(branchTypes)

  // structurally equal branches are paired first: without a comparison when their `$ref` targets are unchanged too;
  // a reference whose target changed stays paired with the same reference and is compared with it, so the change is
  // reported at this usage too (ISSUE-420) and the branch is not paired with another one that happens to have fewer
  // diffs
  const samePairs: [number, number][] = []
  const pairedAfter = new Set<number>()
  for (const i of before.value.keys()) {
    for (const j of afterMatched) {
      if (pairedAfter.has(j)) {
        continue
      }
      // (equal with unchanged targets implies structurally equal: the structural check runs only when that fails)
      if (isEqualWithRefs(ctx, before.value[i], after.value[j])) {
        afterMatched.delete(j)
        beforeMatched.delete(i)
        _merged[j] = after.value[j]
        break
      }
      if (deepEqual(before.value[i], after.value[j])) {
        samePairs.push([i, j])
        pairedAfter.add(j)
        break
      }
    }
  }

  // the remaining branches are paired by comparing them: the pairs with the fewest diffs first (see `pairBranches`)
  let comparedItems: ComparedItem[]
  const unmatched = beforeMatched.size
  if (samePairs.length) {
    const sameItems = samePairs.map(([i, j]) => compareBranchPair(ctx, rules, i, j, Infinity) as ComparedItem)
    const pairedBefore = new Set(samePairs.map(([i]) => i))
    const restBefore = new Set([...beforeMatched].filter((i) => !pairedBefore.has(i)))
    const restAfter = new Set([...afterMatched].filter((j) => !pairedAfter.has(j)))
    comparedItems = [...sameItems, ...pairBranches(ctx, rules, restBefore, restAfter, afterSignatures, afterTypes)]
  } else {
    comparedItems = pairBranches(ctx, rules, beforeMatched, afterMatched, afterSignatures, afterTypes)
  }
  // only the chosen pairs count for an enclosing combinator
  session.nominalDiffs = nominalStart

  if (
    session.unionNeutral === 0 &&
    (comparedItems.length < unmatched ||
      before.value.length !== after.value.length ||
      comparedItems.some(holdsSubstantive))
  ) {
    const relation = unionRelationAt(ctx)
    if (relation === "same") {
      // the chosen pairs compared again: their changes do not alter what the union accepts
      session.unionNeutral++
      comparedItems = comparedItems.map(
        (item) => compareBranchPair(ctx, rules, item.before, item.after, Infinity) as ComparedItem,
      )
    } else if (
      session.unionDirection === 0 &&
      (relation === "wider" || relation === "narrower") &&
      comparedItems.some(holdsSubstantive)
    ) {
      // the chosen pairs compared again with the direction of the union's change (POLICY-165, ISSUE-476)
      session.unionDirection = relation === "wider" ? 1 : -1
      comparedItems = comparedItems.map(
        (item) => compareBranchPair(ctx, rules, item.before, item.after, Infinity) as ComparedItem,
      )
      session.unionDirection = 0
    }
  }

  // keywords placed next to the combinator were lifted into every branch for comparison: a change to such a
  // keyword is reported once, at the combinator's parent, unless the branch itself declares the keyword
  const siblings = liftedSiblingKeys(ctx)
  const reported = new Set<string>()
  const parentPath = before.path.slice(0, -1)

  for (const compared of comparedItems) {
    if (!afterMatched.has(compared.after) || !beforeMatched.has(compared.before)) {
      continue
    }
    afterMatched.delete(compared.after)
    beforeMatched.delete(compared.before)
    for (let k = 0; k < compared.suppressedDiffs.length; k++) {
      session.suppressedDiffs.push(compared.suppressedDiffs[k])
      session.suppressedContexts.push(compared.suppressedContexts[k])
    }
    session.nominalDiffs += compared.nominal
    const bBranch = getKeyValue(before.source ?? before.value, compared.before)
    const aBranch = getKeyValue(after.source ?? after.value, compared.after)
    const ownKeys = new Set([
      ...(isObject(bBranch) ? Object.keys(bBranch) : []),
      ...(isObject(aBranch) ? Object.keys(aBranch) : []),
    ])
    const isLifted = (key: unknown) => isString(key) && siblings.has(key) && !ownKeys.has(key)

    compared.diffs.forEach((diff, i) => {
      const relative = diff.path.slice(before.path.length + 1)
      const lifted = !relative.length
        ? undefined
        : isLifted(relative[0])
          ? relative
          : liftedItemPath(ctx, siblings, bBranch, aBranch, diff, relative)
      if (lifted) {
        const remapped: Diff = { ...diff, path: [...parentPath, ...lifted] }
        copySourcePaths(ctx.session, diff, remapped)
        const id = `${remapped.action}|${remapped.path.join("\u0000")}`
        if (reported.has(id)) {
          return
        }
        reported.add(id)
        _diffs.push(remapped)
      } else if (compared.before !== compared.after && relative.length) {
        // inside a branch paired with a branch at another index the diff is reported at the branch's merged (after)
        // position, where its merge meta is (decision §11.2, ISSUE-211)
        const moved: Diff = { ...diff, path: [...before.path, compared.after, ...relative] }
        copySourcePaths(ctx.session, diff, moved)
        _diffs.push(moved)
      } else {
        _diffs.push(diff)
      }
      _contexts.push(compared.contexts[i])
    })

    // with original merged values (`keepOriginalMerged`) a lifted keyword stays at the combinator's parent only: it is
    // dropped from the branch (the compared branches hold it, as the normalized merged document does). The branch
    // result may be a cached `$ref` result lent to this usage (`refsCompareResolver`): copied before the lifted keys
    // are dropped, never changed in place
    if (isObject(compared.merged) && !isArray(compared.merged) && !session.normalized) {
      const keys = Object.keys(compared.merged)
      const meta = (compared.merged as Record<string | symbol, unknown>)[metaKey as string]
      const metaKeys = isObject(meta) ? Object.keys(meta) : []
      if (keys.some(isLifted) || metaKeys.some(isLifted)) {
        const branch: Record<string | symbol, unknown> = { ...compared.merged }
        for (const key of keys) {
          if (isLifted(key)) {
            delete branch[key]
          }
        }
        if (isObject(meta)) {
          const branchMeta: Record<string, unknown> = { ...meta }
          for (const key of metaKeys) {
            if (isLifted(key)) {
              delete branchMeta[key]
            }
          }
          if (Object.keys(branchMeta).length) {
            branch[metaKey as string] = branchMeta
          } else {
            delete branch[metaKey as string]
          }
        }
        compared.merged = branch
      }
    }
    _merged[compared.after] = compared.merged
  }

  const arrayMetaDiffs: Diff[] = []
  // an added or removed `oneOf` branch takes the class of its own effect on the union when the overlap analysis decides
  // it: a branch added next to a branch that accepts a whole JSON type too makes the `oneOf` reject the values of that
  // type (POLICY-24 (a) revised, ISSUE-479); otherwise it keeps its own class (POLICY-24)
  const directed = session.unionNeutral === 0 && session.unionDirection === 0
  for (const j of afterMatched) {
    _merged[j] = after.value[j]
    const child = createChildContext(ctx, undefined, j)
    if (directed) {
      session.unionDirection = branchEffectDirection(ctx, "after", j)
    }
    const diff = diffFactory.added([...before.path, j], after.value[j], child)
    if (isDeclarationOnly(diff, child)) {
      continue
    }
    arrayMetaDiffs.push(diff)
    _diffs.push(diff)
    _contexts.push(child)
  }

  // removed branches are appended after the last after index
  for (const i of beforeMatched) {
    const child = createChildContext(ctx, i, undefined)
    if (directed) {
      session.unionDirection = branchEffectDirection(ctx, "before", i)
    }
    const diff = diffFactory.removed([...before.path, i], before.value[i], child)
    if (isDeclarationOnly(diff, child)) {
      continue
    }
    const mkey = _merged.length
    _merged.push(before.value[i])
    arrayMetaDiffs.push({ ...diff, path: [...before.path, mkey] })
    _diffs.push(diff)
    _contexts.push(child)
  }
  if (directed) {
    session.unionDirection = 0
  }
  const rootArrayMeta = createMergeMeta(arrayMetaDiffs)

  if (arrayMeta) {
    ;(_merged as any)[metaKey] = rootArrayMeta
  }

  return {
    diffs: _diffs,
    contexts: _contexts,
    merged: _merged,
    rootMergeMeta: !arrayMeta && Object.keys(rootArrayMeta).length ? { array: rootArrayMeta } : undefined,
  } as CompareResult
}

/**
 * The path below the combinator's parent of a diff inside a branch that declares a lifted keyword itself, when the diff
 * is about an item of the parent's keyword (ISSUE-425): the branch compares the merge of both, so an item added next to
 * the combinator showed up in the branch's merged list at a path that exists in neither document. An item of a list
 * keyword (`required`, `enum`, `type`) belongs to the parent when its value is in the parent's list on that side and
 * not in the branch's own; an entry of a map keyword (`properties`, `patternProperties`, `dependentRequired`, …) when
 * its name is in the parent's map and not in the branch's own. The path takes the parent's index or name.
 */
const liftedItemPath = (
  ctx: CompareContext,
  siblings: Set<string>,
  bBranch: unknown,
  aBranch: unknown,
  diff: Diff,
  relative: (string | number)[],
): (string | number)[] | undefined => {
  const key = relative[0]
  if (relative.length < 2 || !isString(key) || !siblings.has(key)) {
    return
  }
  const bParent = getKeyValue(ctx.before.up?.source, key)
  const aParent = getKeyValue(ctx.after.up?.source, key)
  const bOwn = getKeyValue(bBranch, key)
  const aOwn = getKeyValue(aBranch, key)
  if (isArray(bParent) || isArray(aParent)) {
    if (relative.length !== 2) {
      return
    }
    // the parent's index of the item on the side it is on (the after side for an added or replacing item)
    const indexIn = (parent: unknown, own: unknown, value: unknown): number => {
      if (!isArray(parent) || (isArray(own) && own.some((item) => deepEqual(item, value)))) {
        return -1
      }
      return parent.findIndex((item) => deepEqual(item, value))
    }
    const index = diff.action === "remove" ? indexIn(bParent, bOwn, diff.before) : indexIn(aParent, aOwn, diff.after)
    return index < 0 ? undefined : [key, index]
  }
  if (isPlainObject(bParent) || isPlainObject(aParent)) {
    const name = relative[1]
    const inParent = (parent: unknown, own: unknown) =>
      isPlainObject(parent) && hasOwn(parent, name) && !(isPlainObject(own) && hasOwn(own, name))
    const lifted =
      relative.length === 2 && diff.action === "add"
        ? inParent(aParent, aOwn)
        : relative.length === 2 && diff.action === "remove"
          ? inParent(bParent, bOwn)
          : inParent(bParent, bOwn) || inParent(aParent, aOwn)
    return lifted ? relative : undefined
  }
  return
}

const hasOwn = (value: Record<string, unknown>, key: string | number) => hasOwnKey(value, String(key))

// schema keywords next to the combinator in either original parent node (except the combinator itself and the allowed
// siblings): the keys the normalization lifts into every branch (a key that is no schema keyword stays at the parent
// and is compared there, ISSUE-424)
const LIFT_EXCLUDED = new Set([...jsonSchemaAllowedSibling, "oneOf", "anyOf", "allOf", "discriminator"])
const liftedSiblingKeys = (ctx: CompareContext): Set<string> => {
  const keys = new Set<string>()
  for (const side of [ctx.before, ctx.after]) {
    const parent = side.up?.source
    if (!isObject(parent) || isArray(parent)) {
      continue
    }
    for (const key of Object.keys(parent)) {
      if (!LIFT_EXCLUDED.has(key) && isSchemaKeyword(key)) {
        keys.add(key)
      }
    }
  }
  return keys
}

const NONE: never[] = []

const rebasePath = (path: (string | number)[], from: (string | number)[], to: (string | number)[]) => [
  ...to,
  ...path.slice(from.length),
]

/**
 * A node context of a cached `$ref` result moved to another usage: the node at the depth of the reference (the root of
 * the cached nested compare) takes the usage's path, key, parent and parent chain; the nodes below it keep their keys
 * and values with re-based paths. Shared nodes are rebuilt once per usage (`done`).
 */
const rebaseNode = (
  node: NodeContext,
  from: (string | number)[],
  usage: NodeContext,
  done: Map<NodeContext, NodeContext>,
): NodeContext => {
  const known = done.get(node)
  if (known) {
    return known
  }
  let result: NodeContext
  if (node.path.length <= from.length || !node.up) {
    result = {
      path: usage.path,
      key: usage.key,
      value: node.value,
      parent: usage.parent,
      root: node.root,
      up: usage.up,
      scope: node.scope,
      source: node.source,
      origin: node.origin,
      kind: usage.kind,
    }
  } else {
    const up = rebaseNode(node.up, from, usage, done)
    result = {
      path: rebasePath(node.path, from, usage.path),
      key: node.key,
      value: node.value,
      parent: node.parent,
      root: node.root,
      up,
      scope: node.scope,
      source: node.source,
      origin: node.origin,
      kind: node.kind,
    }
  }
  done.set(node, result)
  return result
}

// `prefix` is an ancestor path of `path` (or the same path); the target then contains the node being compared
const isPathPrefix = (prefix: (string | number)[], path: (string | number)[]) =>
  prefix.length <= path.length && prefix.every((step, i) => String(step) === String(path[i]))

/**
 * The `$ref` closes a cycle at this node: its target is being resolved higher up the current path, or is an ancestor
 * of the node (the checks of `refsCompareResolver`). Such a reference is compared as written, so the normalization
 * does not merge it with its sibling keywords or its allOf (ISSUE-421: the merge inlined the target and closed the
 * cycle two levels below the node, reporting every change inside it three times).
 */
export const isCyclicRef = (
  ctx: CompareContext,
  side: "before" | "after",
  $ref: unknown,
  // also a reference the allOf merge of this node itself inlined (for the keywords of its merged value)
  ownMerge = false,
): boolean => {
  if (!isString($ref)) {
    return false
  }
  const node = ctx[side]
  const target = ctx.session.resolveNodeRef(side, node.root, $ref)
  if (!target) {
    return false
  }
  return (
    ctx.session.refStack[side].has(target.ref) ||
    (target.document === ctx.session.nodeDocument(side, node.root) &&
      isPathPrefix(target.path, node.origin ?? node.path)) ||
    isInlinedAbove(ctx, side, target.ref, ownMerge)
  )
}

// the reference at the end of a chain of plain references (`A: { $ref: B }`): the object both stand for ("" for a
// chain that loops)
const chainEnd = (ctx: CompareContext, side: CompareSide, ref: string): string => {
  let current = ref
  let seen: Set<string> | undefined
  for (let hop = 0; hop < 32; hop++) {
    const target = ctx.session.resolveRef(side, ctx[side].root, current)
    const value = target?.value
    if (!target || !isRefNode(value) || !isString(value.$ref) || Object.keys(value).length !== 1) {
      return target?.ref ?? current
    }
    // a chain of references back to one of them ends nowhere (ISSUE-441)
    seen ??= new Set()
    if (seen.has(target.ref)) {
      return ""
    }
    seen.add(target.ref)
    current = refInside(target.ref, value.$ref)
  }
  return ""
}

// the reference leads only to references, back to one of them: no schema to expand (`OK: { $ref: OK }`)
const isRefLoop = (ctx: CompareContext, side: CompareSide, ref: string): boolean => chainEnd(ctx, side, ref) === ""

// a reference to the location of a value written in place in the root document
const ownLocation = (ctx: CompareContext, side: CompareSide): string => {
  if (ctx.session.base[side] !== undefined) {
    return ""
  }
  const node = ctx[side]
  const path = node.origin ?? node.path
  return `#${path.map((step) => `/${String(step).replace(/~/g, "~0").replace(/\//g, "~1")}`).join("")}`
}

// the pair of references (or of the objects they stand for) is being compared higher up the current path
const isPairInProgress = (ctx: CompareContext, bRef: string, aRef: string): boolean =>
  ctx.session.refPairs.has(`${bRef}|${aRef}`) ||
  ctx.session.refPairs.has(`${chainEnd(ctx, "before", bRef)}|${chainEnd(ctx, "after", aRef)}`)

const INLINED_REFS_KEY = "allof-inlined-refs"

interface InlinedRefsCache {
  // merged value of a node -> the references its allOf merge inlined
  merged: Record<CompareSide, WeakMap<object, ReadonlySet<string>>>
  // every reference inlined somewhere (a quick check before the walk up the parent chain)
  all: Record<CompareSide, Set<string>>
  // reference -> the references an allOf merge of its target inlines with it
  byRef: Record<CompareSide, Map<string, ReadonlySet<string>>>
  // written allOf list -> the references its merge inlines (null: none)
  byAllOf: Record<CompareSide, WeakMap<unknown[], ReadonlySet<string> | null>>
  // the sets already added to `all`
  noted: WeakSet<ReadonlySet<string>>
}

const inlinedRefsCache = (session: CompareContext["session"]): InlinedRefsCache => {
  let cache = session.caches.get(INLINED_REFS_KEY) as InlinedRefsCache | undefined
  if (!cache) {
    cache = {
      merged: { before: new WeakMap(), after: new WeakMap() },
      all: { before: new Set(), after: new Set() },
      byRef: { before: new Map(), after: new Map() },
      byAllOf: { before: new WeakMap(), after: new WeakMap() },
      noted: new WeakSet(),
    }
    session.caches.set(INLINED_REFS_KEY, cache)
  }
  return cache
}

// a local reference written inside the target of `containerRef` is resolved against the target's document
const refInside = (containerRef: string, $ref: string) => {
  const file = $ref.charAt(0) === "#" ? parseRefCached(containerRef).filePath : ""
  return file ? `${file}${$ref}` : $ref
}

const NO_REFS: ReadonlySet<string> = new Set()

// a `$ref` anywhere inside `value` other than the items in `skip`
const holdsRefOtherThan = (value: unknown, skip: Set<unknown>): boolean => {
  const stack: unknown[] = [value]
  while (stack.length) {
    const current = stack.pop()
    if (isArray(current)) {
      for (const item of current) {
        stack.push(item)
      }
    } else if (isPlainObject(current)) {
      if (typeof current.$ref === "string" && !skip.has(current)) {
        return true
      }
      for (const key in current) {
        const child: unknown = current[key]
        if (typeof child === "object" && child !== null) {
          stack.push(child)
        }
      }
    }
  }
  return false
}

/**
 * The references the allOf merge inlines for one `$ref` item: its target and, transitively, every `$ref` item of the
 * allOf chain at the top of that target. References outside an allOf, and allOf inside a property or an item of the
 * target (merged into that subschema only), are not inlined above the node. None when no inlined target holds another
 * `$ref`: the merged content then cannot lead back to them, so no cycle closes through the merge.
 */
const refsInlinedWith = (
  session: CompareContext["session"],
  side: CompareSide,
  root: unknown,
  ref: string,
): ReadonlySet<string> => {
  const byRef = inlinedRefsCache(session).byRef[side]
  const known = byRef.get(ref)
  if (known) {
    return known
  }
  const refs = new Set<string>()
  const pending: string[] = [ref]
  let holdsRef = false
  while (pending.length) {
    const current = pending.pop() as string
    const target = session.resolveRef(side, root, current)
    if (!target || refs.has(target.ref)) {
      continue
    }
    refs.add(target.ref)
    // only the allOf chain at the top of the target is inlined with it: an allOf inside a property or an item is
    // merged into that subschema, not above every node of the target
    const chain = new Set<unknown>()
    const stack: unknown[] = [target.value]
    while (stack.length) {
      const value = stack.pop()
      const allOf = isPlainObject(value) ? value.allOf : undefined
      if (!isArray(allOf)) {
        continue
      }
      for (const item of allOf) {
        if (isRefNode(item) && isString(item.$ref)) {
          chain.add(item)
          pending.push(refInside(target.ref, item.$ref))
        } else if (isPlainObject(item)) {
          stack.push(item)
        }
      }
    }
    holdsRef ||= holdsRefOtherThan(target.value, chain)
  }
  const result = holdsRef ? refs : NO_REFS
  byRef.set(ref, result)
  return result
}

/**
 * Records the references the allOf merge of a node inlined into its merged `value` (ISSUE-440). A reference among
 * them met again below the node closes a cycle through the merge: a oneOf branch `$ref: Dog` whose target is
 * `allOf: [{ $ref: Pet }]` with `Pet: { oneOf: [{ $ref: Dog }] }` inlines Pet, whose branch is Dog again, at every
 * level, so the walk never ended.
 */
export const recordAllOfInlined = (
  ctx: CompareContext,
  side: CompareSide,
  written: unknown,
  value: unknown,
): ReadonlySet<string> | undefined => {
  const allOf = isPlainObject(written) ? written.allOf : undefined
  if (!isArray(allOf)) {
    return
  }
  const { session } = ctx
  const byAllOf = inlinedRefsCache(session).byAllOf[side]
  let refs = byAllOf.get(allOf)
  if (refs === undefined) {
    let found: Set<string> | undefined
    for (const item of allOf) {
      if (!isRefNode(item) || !isString(item.$ref)) {
        continue
      }
      const target = session.resolveNodeRef(side, ctx[side].root, item.$ref)
      if (!target) {
        continue
      }
      for (const ref of refsInlinedWith(session, side, ctx[side].root, target.ref)) {
        found ??= new Set()
        found.add(ref)
      }
    }
    refs = found ?? null
    byAllOf.set(allOf, refs)
  }
  if (!refs) {
    return
  }
  markInlined(ctx, side, refs, value)
  return refs
}

/** Marks `value` (a node's written value while it is normalized, then its merged value) as holding `refs` inlined. */
export const markInlined = (ctx: CompareContext, side: CompareSide, refs: ReadonlySet<string>, value: unknown) => {
  const cache = inlinedRefsCache(ctx.session)
  const merged = cache.merged[side]
  if (!cache.noted.has(refs)) {
    cache.noted.add(refs)
    for (const ref of refs) {
      cache.all[side].add(ref)
    }
  }
  if (typeof value === "object" && value !== null) {
    merged.set(value, refs)
  }
}

// the reference was inlined by the allOf merge of an ancestor of the node, or of the node itself with `ownMerge`
// (ISSUE-440)
const isInlinedAbove = (ctx: CompareContext, side: CompareSide, ref: string, ownMerge = false): boolean => {
  const cache = ctx.session.caches.get(INLINED_REFS_KEY) as InlinedRefsCache | undefined
  if (!cache?.all[side].has(ref)) {
    return false
  }
  const merged = cache.merged[side]
  for (let node: NodeContext | undefined = ownMerge ? ctx[side] : ctx[side].up; node; node = node.up) {
    const value = node.value
    if (typeof value === "object" && value !== null && merged.get(value)?.has(ref)) {
      return true
    }
  }
  return false
}

/**
 * Direction of a node in the `components` scope: the usage scopes of the enclosing component (ISSUE-102). Two
 * components used in different directions classify the same `$ref` target differently, so a cached result is reused
 * only by a component with the same usage scopes. Other scopes carry their direction in the scope itself.
 */
const componentDirection = (ctx: CompareContext): string =>
  isComponentsScope(ctx.scope) && ctx.options.components !== "unclassified"
    ? [...componentUsageScopes(ctx)].sort().join(",")
    : ""

// identity of a rule tree, for the key of a cached `$ref` result
const ruleTreeIds = new WeakMap<object, number>()
let nextRuleTreeId = 1
const ruleTreeId = (rules: unknown): number => {
  if (typeof rules !== "object" || rules === null) {
    return 0
  }
  let id = ruleTreeIds.get(rules)
  if (id === undefined) {
    id = nextRuleTreeId++
    ruleTreeIds.set(rules, id)
  }
  return id
}

// results of one `$ref` pair cached side by side for usages that classify its diffs differently (ISSUE-432)
const MAX_RESULT_VARIANTS = 8
const VARIANT_SUFFIX = /#\d+$/

interface RebasedResult {
  contexts: CompareContext[]
  suppressedContexts: CompareContext[]
}

/**
 * The contexts of a cached `$ref` result re-based onto the usage `ctx`, or `undefined` when a diff classifies
 * differently there: an emitted diff of another class, or a diff left to the declaration (an annotation) that is not
 * one here. Classifiers may read the usage above the reference (ISSUE-432), so the cached classes hold only where they
 * classify the same.
 */
const rebaseCachedResult = (ctx: CompareContext, cached: CachedCompareResult): RebasedResult | undefined => {
  const { before, after } = ctx
  const bChain = new Map<NodeContext, NodeContext>()
  const aChain = new Map<NodeContext, NodeContext>()
  const rebase = (cachedCtx: CompareContext): CompareContext => ({
    ...cachedCtx,
    before: rebaseNode(cachedCtx.before, cached.bPath, before, bChain),
    after: rebaseNode(cachedCtx.after, cached.aPath, after, aChain),
  })
  const contexts: CompareContext[] = []
  for (let i = 0; i < cached.diffs.length; i++) {
    const diff = cached.diffs[i]
    const _ctx = rebase(cached.contexts[i])
    if (classifyDiff(diff.action, _ctx) !== diff.type) {
      return
    }
    contexts.push(_ctx)
  }
  const suppressedContexts: CompareContext[] = []
  for (let i = 0; i < cached.suppressedDiffs.length; i++) {
    const _ctx = rebase(cached.suppressedContexts[i])
    if (classifyDiff(cached.suppressedDiffs[i].action, _ctx) !== cached.suppressedDiffs[i].type) {
      return
    }
    suppressedContexts.push(_ctx)
  }
  return { contexts, suppressedContexts }
}

/**
 * Compares `$ref` nodes by their resolved content, reporting the changes at the usage path. Results of a `$ref` pair
 * are cached per session, scope and direction (`componentDirection`); cycles are detected with the session's
 * reference stack.
 */
export const refsCompareResolver: CompareResolver = (ctx: CompareContext) => {
  const { before, after, rules, options, session, scope } = ctx

  const bRefNode = isRefNode(before.value) ? before.value : undefined
  const aRefNode = isRefNode(after.value) ? after.value : undefined
  if (!bRefNode && !aRefNode) {
    return
  }

  const bTarget = bRefNode ? session.resolveNodeRef("before", before.root, bRefNode.$ref) : undefined
  const aTarget = aRefNode ? session.resolveNodeRef("after", after.root, aRefNode.$ref) : undefined

  if (bRefNode && !bTarget) {
    session.report({ kind: "ref", message: `Cannot resolve $ref: ${bRefNode.$ref}`, path: before.path, scope })
    return
  }
  if (aRefNode && !aTarget) {
    session.report({ kind: "ref", message: `Cannot resolve $ref: ${aRefNode.$ref}`, path: after.path, scope })
    return
  }

  const bRef = bTarget?.ref ?? ""
  const aRef = aTarget?.ref ?? ""

  // a reference that is being resolved higher up the current path, or that points at an ancestor of the node
  // (e.g. "#"): compared as an opaque node; when both sides close their cycle on the pair being compared up there
  // (a reference retargeted between two recursive components), the change is the one that comparison reports
  // (ISSUE-99). A reference the allOf merge of an ancestor inlined is expanded here like any other: the merge transforms
  // keep it as written where it would close a cycle, and a cycle through this resolver ends at the reference stack
  // (ISSUE-440). Only a target in the node's own document can be its ancestor: a whole external document (`pet.json`,
  // `pet.json#`) resolves to the path `[]` of that document, which is no ancestor (ISSUE-417; a cycle through external
  // documents is caught by the reference stack)
  const bStacked = !!bRef && session.refStack.before.has(bRef)
  const aStacked = !!aRef && session.refStack.after.has(aRef)
  const bCyclic =
    bStacked ||
    (!!bTarget &&
      bTarget.document === session.nodeDocument("before", before.root) &&
      isPathPrefix(bTarget.path, before.origin ?? before.path))
  const aCyclic =
    aStacked ||
    (!!aTarget &&
      aTarget.document === session.nodeDocument("after", after.root) &&
      isPathPrefix(aTarget.path, after.origin ?? after.path))
  // a back-edge repointed to another target (only one side closes its cycle here): the targets are compared, the side
  // that closes its cycle once more (ISSUE-441: `items: $ref Item` -> `$ref Child` was one unclassified `$ref` replace,
  // the changes behind it were not reported). Each such step adds a reference of the other side to its stack, and a
  // pair already compared higher up is unchanged, so the comparison ends.
  let reentered = false
  if (bCyclic || aCyclic) {
    // ISSUE-310: a reference repointed through a rename names the same declaration, also when only one side closes its
    // cycle here (an inline copy of a renamed recursive component); a reference to a renamed ancestor (a recursive
    // component renamed with its references) is unchanged (POLICY-101)
    if (
      bRef &&
      aRef &&
      ((bStacked || aStacked ? isPairInProgress(ctx, bRef, aRef) : false) ||
        (bRef !== aRef && renamedReference(ctx, bRef) === aRef))
    ) {
      return { diffs: [], merged: mergedValue(ctx, after, after.value) }
    }
    // an inline schema facing a reference that closes a cycle (an inline value replaced by a reference to the schema
    // that contains it): the target is compared with the inline value, the reference side re-entering its cycle once
    // more (ISSUE-459: the inline `type` was reported removed and the `$ref` added, the target was not compared). The
    // pair of the inline location and the target ends the comparison when it is met again.
    const inlineReentry =
      bCyclic !== aCyclic &&
      (bCyclic ? !aRef && isPlainObject(after.value) : !bRef && isPlainObject(before.value)) &&
      !isRefLoop(ctx, bCyclic ? "before" : "after", bCyclic ? bRef : aRef)
    if (inlineReentry) {
      const bEnd = bRef ? chainEnd(ctx, "before", bRef) : ownLocation(ctx, "before")
      const aEnd = aRef ? chainEnd(ctx, "after", aRef) : ownLocation(ctx, "after")
      if (!bEnd || !aEnd) {
        return
      }
      if (session.refPairs.has(`${bEnd}|${aEnd}`)) {
        return { diffs: [], merged: mergedValue(ctx, after, after.value) }
      }
    } else if (
      bCyclic === aCyclic ||
      !bRef ||
      !aRef ||
      bRef === aRef ||
      isPairInProgress(ctx, bRef, aRef) ||
      isRefLoop(ctx, bCyclic ? "before" : "after", bCyclic ? bRef : aRef)
    ) {
      return
    }
    reentered = true
  }

  // inside the `components` section (schemas, responses, parameters, request bodies, messages, ...), a reference to
  // another declaration is nominal: the target's changes are reported once, at its own declaration, and not re-expanded
  // in every component that references it (ISSUE-53); the reference node itself (and any sibling keyword) is compared
  // as a plain node. Usage locations (operations, OpenAPI paths, AsyncAPI channels and their messages) keep expanding
  // references: each is a distinct location a client reads.
  // a reference repointed from a renamed declaration to its new key names the same declaration (POLICY-101)
  const repointed = !!bRef && !!aRef && bRef !== aRef && renamedReference(ctx, bRef) === aRef
  const sameDeclaration =
    !!bTarget &&
    !!aTarget &&
    (bRef === aRef || repointed) &&
    bTarget.document === before.root &&
    aTarget.document === after.root &&
    isDeclarationTarget(ctx, before.root, bTarget.path) &&
    isDeclarationTarget(ctx, after.root, aTarget.path)
  if (sameDeclaration && before.path[0] === "components" && after.path[0] === "components") {
    // a plain reference repointed by a rename is unchanged here: the content change is reported at the declaration
    if (
      repointed &&
      Object.keys(before.value as object).length === 1 &&
      Object.keys(after.value as object).length === 1
    ) {
      return { diffs: [], merged: mergedValue(ctx, after, after.value) }
    }
    if (!repointed) {
      return
    }
  }

  // at a usage location, the content of a declaration referenced on both sides is compared without its annotation
  // diffs: those are reported once, at the declaration (POLICY-57, ISSUE-190); results computed in this mode (also
  // inherited by references nested in it) are cached apart from the full ones. The rule tree of the reference is part
  // of the key: a parameter schema and a body schema compare the same target with different rules (ISSUE-432)
  const declarationOnly = sameDeclaration || session.declarationOnly > 0
  // a re-entered cycle depends on the references being compared higher up: not cached (ISSUE-441)
  let cacheKey =
    bRef && aRef && !reentered
      ? `${scope}|${ruleTreeId(rules)}|${getCompareId(bRef, aRef)}${declarationOnly ? "|d" : ""}${session.unionNeutral > 0 ? "|u" : ""}${session.unionDirection ? `|u${session.unionDirection}` : ""}`
      : ""
  let cached = cacheKey ? session.refResults.get(cacheKey) : undefined
  // a result without diffs does not depend on the direction; one with diffs is reused in the same direction only
  // (the usage index is built by then: the cached diffs were classified with it)
  if (cached?.direction !== undefined) {
    const direction = componentDirection(ctx)
    if (direction !== cached.direction) {
      cacheKey = `${cacheKey}|${direction}`
      cached = session.refResults.get(cacheKey)
    }
  }
  // an unchanged reference stays a reference in `merged` (decision §11.1: original values; the resolved target is
  // inlined only where it carries changes)
  if (cached && !cached.diffs.length && !cached.rootMergeMeta && !cached.suppressedDiffs.length) {
    return { diffs: [], merged: mergedValue(ctx, after, after.value) }
  }
  // a reference nested in the content of a usage that names the same declaration on both sides: nominal at the
  // declaration (counted apart for the combinator pairing, see `combinaryCompareResolver`)
  const nominal = sameDeclaration && session.declarationOnly > 0 && session.nominalNesting === 0
  // a hit counts the nominal diffs a fresh comparison would (ISSUE-422): the result's own when it is nominal here, else
  // those nested in it unless inside a nominal reference (where nothing nested is nominal); a result whose nested count
  // is not known is compared again
  if (cached && !nominal && session.nominalNesting === 0 && cached.nestedNominal === undefined) {
    cached = undefined
  }
  // the cached diffs re-based onto this usage keep their classes only where the classifiers read nothing of the usage
  // that differs from the usage the result was computed at (a parameter's `in` / `style`, a `not` or a read-only
  // property above the reference): a result whose diffs classify differently here is compared again, and the results
  // of the usages that classify differently are cached side by side (ISSUE-432)
  let reused: RebasedResult | undefined
  for (let variant = 1; cached; variant++) {
    reused = rebaseCachedResult(ctx, cached)
    if (reused || variant > MAX_RESULT_VARIANTS) {
      break
    }
    cacheKey = `${cacheKey.replace(VARIANT_SUFFIX, "")}#${variant}`
    cached = session.refResults.get(cacheKey)
  }
  if (cached && !reused) {
    // more usage-dependent results than are cached: compared without caching
    cacheKey = ""
    cached = undefined
  }
  if (cached && reused) {
    if (nominal) {
      session.nominalDiffs += cached.diffs.length + cached.suppressedDiffs.length
    } else if (session.nominalNesting === 0) {
      session.nominalDiffs += cached.nestedNominal as number
    }
    for (let k = 0; k < cached.suppressedDiffs.length; k++) {
      session.suppressedDiffs.push(cached.suppressedDiffs[k])
      session.suppressedContexts.push(reused.suppressedContexts[k])
    }
    if (!cached.diffs.length && !cached.rootMergeMeta) {
      return { diffs: [], merged: mergedValue(ctx, after, after.value) }
    }
    // the contexts of the cached diffs are re-based onto this usage: paths and the parent chain above the
    // reference, so a description names this usage's media type, status code, header or channel (ISSUE-55)
    const contexts = reused.contexts
    const diffs = cached.diffs.map((diff, i) => {
      const _ctx = contexts[i]
      // without the cached description (a `delete` would turn every re-based diff into a slow dictionary object)
      const { description: _description, ...rest } = diff
      const _diff: Diff = { ...rest, path: rebasePath(diff.path, cached.bPath, before.path) }
      if (session.sourcePaths) {
        copySourcePaths(session, diff, _diff)
      }
      const description = options.annotateHook?.(_diff, _ctx)
      if (description) {
        _diff.description = description
      }
      session.diffCount++
      return _diff
    })
    // the cached contexts (as computed): the declaration-only check of the caller reads their declaration paths, which
    // re-basing does not change (ISSUE-432 needs the re-based ones for classifying and describing only)
    return {
      diffs,
      contexts: cached.contexts,
      merged: deepCopy(cached.merged),
      rootMergeMeta: cached.rootMergeMeta ? deepCopy(cached.rootMergeMeta) : undefined,
    } as CompareResult
  }

  const _before = bTarget ? bTarget.value : before.value
  const _after = aTarget ? aTarget.value : after.value

  // the side that re-enters its cycle keeps the entry of the comparison higher up
  const bPushed = !!bRef && !session.refStack.before.has(bRef)
  const aPushed = !!aRef && !session.refStack.after.has(aRef)
  if (bPushed) {
    session.refStack.before.add(bRef)
  }
  if (aPushed) {
    session.refStack.after.add(aRef)
  }
  const pair = bRef && aRef ? `${bRef}|${aRef}` : ""
  const newPair = !!pair && !session.refPairs.has(pair)
  if (newPair) {
    session.refPairs.add(pair)
  }
  // the pair of the objects the references stand for (the ends of `$ref` chains; a value written in place stands for
  // its own location): a cycle that closes through another reference of a chain, or on a declaration compared with a
  // reference, closes on the same comparison (ISSUE-441)
  const bEnd = bRef ? chainEnd(ctx, "before", bRef) : ownLocation(ctx, "before")
  const aEnd = aRef ? chainEnd(ctx, "after", aRef) : ownLocation(ctx, "after")
  const endPair = bEnd && aEnd ? `${bEnd}|${aEnd}` : ""
  const newEndPair = endPair !== pair && !!endPair && !session.refPairs.has(endPair)
  if (newEndPair) {
    session.refPairs.add(endPair)
  }
  if (sameDeclaration) {
    session.declarationOnly++
  }
  if (nominal) {
    session.nominalNesting++
  }

  // a local reference inside the target is resolved against the target's document (ISSUE-433)
  const bBase = session.base.before
  const aBase = session.base.after
  if (bTarget) {
    session.base.before = parseRefCached(bTarget.ref).filePath || undefined
  }
  if (aTarget) {
    session.base.after = parseRefCached(aTarget.ref).filePath || undefined
  }

  let result: CachedCompareResult
  const mark = session.suppressedDiffs.length
  const nominalMark = session.nominalDiffs
  // nested references are nominal (counted in `nominalDiffs`) only when this one is not and is outside a nominal one
  const nominalFree = !nominal && session.nominalNesting === 0
  try {
    const nested = compareNested(ctx, _before, _after, {
      rules,
      origin: {
        before: bTarget ? bTarget.path : (before.origin ?? before.path),
        after: aTarget ? aTarget.path : (after.origin ?? after.path),
      },
      targets: session.sourcePaths ? { before: bTarget, after: aTarget } : undefined,
    })
    // one shape for every cached result
    result = {
      diffs: nested.diffs,
      contexts: nested.contexts,
      merged: nested.merged,
      rootMergeMeta: nested.rootMergeMeta,
      bPath: before.path,
      aPath: after.path,
      direction: undefined,
      suppressedDiffs: session.suppressedDiffs.length > mark ? session.suppressedDiffs.slice(mark) : NONE,
      suppressedContexts: session.suppressedContexts.length > mark ? session.suppressedContexts.slice(mark) : NONE,
      nestedNominal: nominalFree ? session.nominalDiffs - nominalMark : undefined,
    }
  } finally {
    session.base.before = bBase
    session.base.after = aBase
    if (nominal) {
      session.nominalNesting--
    }
    if (sameDeclaration) {
      session.declarationOnly--
    }
    if (newPair) {
      session.refPairs.delete(pair)
    }
    if (newEndPair) {
      session.refPairs.delete(endPair)
    }
    if (bPushed) {
      session.refStack.before.delete(bRef)
    }
    if (aPushed) {
      session.refStack.after.delete(aRef)
    }
  }

  if (nominal) {
    session.nominalDiffs += result.diffs.length + result.suppressedDiffs.length
  }

  if (cacheKey) {
    if (result.diffs.length && isComponentsScope(scope)) {
      result.direction = componentDirection(ctx)
    }
    session.refResults.set(cacheKey, result)
    if (!result.diffs.length && !result.rootMergeMeta) {
      return { diffs: [], merged: mergedValue(ctx, after, after.value) }
    }
    // the first usage gets the cached merged value itself (nothing changes a merged subtree in place once it is
    // returned); a later usage of the same pair gets a deep copy of it
    return result
  }

  if (!result.diffs.length && !result.rootMergeMeta && aRefNode) {
    return { diffs: [], merged: mergedValue(ctx, after, after.value) }
  }
  return result
}

// the value of a node as the document writes it: a combinator branch is read from the schema holding the combinator
// (the transform of that schema lifts its sibling keywords into the branch), else the untransformed value
const writtenValue = (node: NodeContext): unknown => {
  const up = node.up
  const holder = up?.up
  if (up && holder && (up.key === "oneOf" || up.key === "anyOf")) {
    const written = getKeyValue(holder.source, up.key, node.key)
    if (isPlainObject(written)) {
      return written
    }
  }
  return node.source
}

// the keywords of a schema that accepts no value on either side: every change is an annotation
const UNSATISFIABLE_RULES: CompareRules = { $: allAnnotation, "/**": { $: allAnnotation } }

// keywords whose value is a schema (one step to it) or a map / list of schemas (two steps)
const SCHEMA_STEPS = new Map<string, number>([
  ...["items", "additionalItems", "not", "if", "then", "else", "contains", "propertyNames"].map(
    (key) => [key, 1] as const,
  ),
  ...["additionalProperties", "unevaluatedProperties", "unevaluatedItems"].map((key) => [key, 1] as const),
  ...["properties", "patternProperties", "dependentSchemas", "allOf", "anyOf", "oneOf", "prefixItems"].map(
    (key) => [key, 2] as const,
  ),
])

// a change at an annotation keyword of the schema at `path` or of a subschema (`oneOf/0/example/oh`, not `type`):
// a change of a validation keyword of a schema that accepts no value either way changes nothing
const atAnnotationKeyword = (path: readonly unknown[]): boolean => {
  let k = 0
  while (k < path.length) {
    const key = String(path[k])
    if (isAnnotationKeyword(key)) {
      return true
    }
    const steps = SCHEMA_STEPS.get(key)
    if (!steps) {
      return false
    }
    k += steps
  }
  return false
}

/**
 * Boolean schemas (`true`, `false`, including a `false` produced by an unsatisfiable allOf merge) are compared as one
 * change of the schema node: `false` forbids every value, `true` allows every value.
 */
export const booleanSchemaCompareResolver: CompareResolver = (ctx) => {
  const { before, after } = ctx
  if (typeof before.value !== "boolean" && typeof after.value !== "boolean") {
    return
  }
  if (before.value === after.value) {
    // two schemas that both accept nothing (a branch contradicting the keywords next to it): what they still differ
    // in is written in the document, reported as annotations (ISSUE-455)
    const beforeSource = before.value === false ? writtenValue(before) : undefined
    const afterSource = before.value === false ? writtenValue(after) : undefined
    if (isPlainObject(beforeSource) && isPlainObject(afterSource) && !deepEqual(beforeSource, afterSource)) {
      const { diffs } = compareNested(ctx, beforeSource, afterSource, { rules: UNSATISFIABLE_RULES })
      const depth = before.path.length
      return { diffs: diffs.filter((diff) => atAnnotationKeyword(diff.path.slice(depth))), merged: after.value }
    }
    return { diffs: [], merged: after.value }
  }
  // `true` and a schema that accepts every value (`{}`, a type list naming every type, ...), `false` and an
  // unsatisfiable schema are the same schema written differently: one annotation (ISSUE-89, ISSUE-153, POLICY-28)
  const other = typeof before.value === "boolean" ? after.value : before.value
  const equivalent =
    (typeof before.value === "boolean"
      ? before.value
        ? acceptsEverything(after.value)
        : isUnsatisfiable(after.value)
      : after.value
        ? acceptsEverything(before.value)
        : isUnsatisfiable(before.value)) ||
    // a partition of every value or a contradiction that only the set-level rewrites prove (ISSUE-153)
    (hasSetLevelKeyword(other) && equivalentBySetRewrite(before.value, after.value))
  const scoped: CompareContext = {
    ...ctx,
    rules: { ...ctx.rules, $: equivalent ? allAnnotation : booleanSchemaClassifyRule, annotate: booleanSchemaChange },
  }
  const diff = diffFactory.replaced(before.path, before.value, after.value, scoped)
  return {
    diffs: [diff],
    merged: mergedValue(ctx, after, after.value),
    rootMergeMeta: convertDiffToMeta(diff),
    contexts: [scoped],
  } as CompareResult
}

/**
 * Two schemas written differently that accept the same values (ISSUE-153: `maxItems: 0` ≡ `items: false`,
 * `additionalProperties: false` ≡ `maxProperties: 0`, two unsatisfiable schemas, branches partitioning a type, De
 * Morgan, double negation, a type list as a negated type) are one annotation of the schema node. Only checked where a
 * keyword on either side has another spelling (`hasSetLevelKeyword`) or both sides are unsatisfiable, and only when
 * the keyword-level comparison would not see the two as equal already.
 */
export const setEquivalenceCompareResolver: CompareResolver = (ctx) => {
  const { before, after, session } = ctx
  const b = before.value
  const a = after.value
  if (!isPlainObject(b) || !isPlainObject(a) || isRefNode(b) || isRefNode(a)) {
    return
  }
  if (!hasSetLevelKeyword(b) && !hasSetLevelKeyword(a) && !(isUnsatisfiable(b) && isUnsatisfiable(a))) {
    return
  }
  // a declaration and its usages compare the same source pair: proven once per session
  const bSource = isPlainObject(before.source) ? before.source : undefined
  const aSource = isPlainObject(after.source) ? after.source : undefined
  let cache = session.caches.get(SET_EQUIVALENCE_CACHE_KEY) as WeakMap<object, WeakMap<object, boolean>> | undefined
  let known = bSource && aSource ? cache?.get(bSource)?.get(aSource) : undefined
  if (known === undefined) {
    known = equivalentBySetRewrite(b, a)
    if (bSource && aSource) {
      if (!cache) {
        cache = new WeakMap()
        session.caches.set(SET_EQUIVALENCE_CACHE_KEY, cache)
      }
      let byAfter = cache.get(bSource)
      if (!byAfter) {
        byAfter = new WeakMap()
        cache.set(bSource, byAfter)
      }
      byAfter.set(aSource, known)
    }
  }
  // a pair that differs in annotations only (`not: {}` facing `not: { x-ext }`) is compared keyword by keyword, so the
  // annotation is reported where it is written (ISSUE-426)
  if (!known || equalIgnoringAnnotations(b, a)) {
    return
  }
  const scoped: CompareContext = { ...ctx, rules: { ...ctx.rules, $: allAnnotation, annotate: equivalentSchemaChange } }
  const diff = diffFactory.replaced(before.path, bSource ?? b, aSource ?? a, scoped)
  return {
    diffs: [diff],
    merged: mergedValue(ctx, after, a),
    rootMergeMeta: convertDiffToMeta(diff),
    contexts: [scoped],
  } as CompareResult
}

const SET_EQUIVALENCE_CACHE_KEY = "set-equivalence"

// an OpenAPI 3.0 document: its schemas have no `null` type (null is admitted by `nullable: true` only)
const isOpenApi30 = (root: unknown) => isPlainObject(root) && isString(root.openapi) && root.openapi.startsWith("3.0")

/**
 * A schema that accepts every value without saying so plainly (a recursive "any": an `anyOf` naming every type, whose
 * object and array branches refer back to it) facing one that does (`{}`, only annotations): the same schema written
 * differently, one annotation (ISSUE-419). Checked only where one side plainly accepts every value and the other does
 * not, so the cost is one cheap check per schema node.
 */
export const anyValueCompareResolver: CompareResolver = (ctx) => {
  const { before, after, session } = ctx
  const b = before.value
  const a = after.value
  const bPlain = acceptsEverything(b)
  if (bPlain === acceptsEverything(a)) {
    return
  }
  const side = bPlain ? after : before
  const sideName = bPlain ? "after" : "before"
  const options = {
    resolve: (ref: string) => {
      const target = session.resolveNodeRef(sideName, side.root, ref)
      return target && target.document === session.nodeDocument(sideName, side.root) ? target.value : undefined
    },
    withoutNull: isOpenApi30(before.root) && isOpenApi30(after.root),
  }
  if (!acceptsEveryValue(side.value, options)) {
    return
  }
  const scoped: CompareContext = { ...ctx, rules: { ...ctx.rules, $: allAnnotation, annotate: equivalentSchemaChange } }
  const diff = diffFactory.replaced(before.path, before.source ?? b, after.source ?? a, scoped)
  return {
    diffs: [diff],
    merged: mergedValue(ctx, after, a),
    rootMergeMeta: convertDiffToMeta(diff),
    contexts: [scoped],
  } as CompareResult
}

/** The schema node resolver: boolean schemas first, then equivalent rewrites, then `$ref` resolution. */
export const schemaCompareResolver: CompareResolver = (ctx) =>
  booleanSchemaCompareResolver(ctx) ??
  setEquivalenceCompareResolver(ctx) ??
  anyValueCompareResolver(ctx) ??
  refsCompareResolver(ctx)

/** Kept for compatibility: the resolver no longer holds state, the cache lives in the compare session. */
export const createRefsCompareResolver = (_cache?: JsonSchemaCompareCache): CompareResolver => refsCompareResolver

/** Compares a node as an opaque value: structurally equal values yield no diff, anything else one replace diff. */
export const valueCompareResolver: CompareResolver = (ctx) => {
  const { before, after } = ctx
  if (deepEqual(before.value, after.value)) {
    return { diffs: [], merged: after.value }
  }
  const diff = diffFactory.replaced(before.path, before.value, after.value, ctx)
  return {
    diffs: [diff],
    merged: after.value,
    rootMergeMeta: convertDiffToMeta(diff),
    contexts: [ctx],
  } as CompareResult
}
