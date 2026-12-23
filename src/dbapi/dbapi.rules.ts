import type { ClassifyRule, CompareRule, CompareRules } from "../types"
import { allAnnotation, breaking, nonBreaking, risky } from "../core"
import { DBAPI_COLLECTIONS, NAMED_MAPS, TEXT_KEYS } from "./dbapi.const"
import { expandDatabaseTransform, expandListMembers, expandTransform } from "./dbapi.expand"
import { dbApiOwnerResolver } from "./dbapi.resolver"

/**
 * The generic fallback (D-08, D-26): an added value is non-breaking, a removed one breaking, a changed one risky.
 * Every node without a more specific rule uses it, so nothing is skipped (SPEC "Comparison and preservation" item 4).
 */
export const dbApiFallback: ClassifyRule = [nonBreaking, breaking, risky]

type RuleNode = CompareRule & Record<string, unknown>

/**
 * The rule tree of the DBAPI engine. Phase 1 skeleton: expansion transforms (D-11) on `database`, every collection map
 * and every declaration, the generic fallback at every level and annotations for free text.
 *
 * Exact child rules are merged with the parent's `/*` rule, so a rule for a map of named members (columns, indexes,
 * collection members) overrides every exact key of the generic rule: a column called `description` is a column.
 */
const buildRules = (): CompareRules => {
  // free text: an annotation, whatever its shape
  const text: RuleNode = { $: allAnnotation }
  text["/*"] = text

  const generic: RuleNode = { $: dbApiFallback }
  const namedMap: RuleNode = { $: dbApiFallback }

  // the exact keys of `generic`, each mapped to `child`: a map of names puts them under its member rule
  const asNames = (child: RuleNode): Record<string, RuleNode> => {
    const keys: Record<string, RuleNode> = {}
    for (const key of [...TEXT_KEYS, ...NAMED_MAPS, "constraints"]) {
      keys[`/${key}`] = child
    }
    return keys
  }

  // constraints: `primaryKey` is one constraint, `unique` and `checks` are maps of named constraints
  const constraints: RuleNode = { $: dbApiFallback, "/unique": namedMap, "/checks": namedMap, "/*": generic }

  for (const key of TEXT_KEYS) {
    generic[`/${key}`] = text
  }
  for (const key of NAMED_MAPS) {
    generic[`/${key}`] = namedMap
  }
  generic["/constraints"] = constraints
  generic["/*"] = generic
  Object.assign(namedMap, asNames(generic), { "/*": generic })
  Object.assign(text, asNames(text))

  // a top-level declaration: expanded before it is compared (never when the unchanged-subtree check skips it); its
  // `compare` slot handles `$ref` directives (D-41)
  const member: RuleNode = { ...generic, transform: [expandTransform], compare: dbApiOwnerResolver }
  const collection: RuleNode = { $: dbApiFallback, transform: [expandListMembers], ...asNames(member), "/*": member }

  const extensionKind: RuleNode = { $: dbApiFallback, ...asNames(member), "/*": member }
  const extensions: RuleNode = { $: dbApiFallback, ...asNames(extensionKind), "/*": extensionKind }

  const root: RuleNode = {
    $: dbApiFallback,
    ...asNames(generic),
    "/info": { $: allAnnotation, ...asNames(text), "/*": text },
    "/database": { ...generic, transform: [expandDatabaseTransform] },
    "/extensions": extensions,
    "/*": generic,
  }
  for (const kind of DBAPI_COLLECTIONS) {
    root[`/${kind}`] = collection
  }
  return root as CompareRules
}

let cached: CompareRules | undefined

/**
 * The built-in rules of the DBAPI engine (built once and shared: rule objects are immutable). `compareDbApi` keeps
 * the written form in `merged`; `compare` with these rules directly gives the expanded form.
 */
export const dbApiRules = (): CompareRules => {
  cached ??= buildRules()
  return cached
}
