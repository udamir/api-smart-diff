import type { ClassifyRule, CompareRule, CompareRules } from "../types"
import { allAnnotation } from "../core"
import { DBAPI_COLLECTIONS, NAMED_MAPS, TEXT_KEYS } from "./dbapi.const"
import {
  dbApiClassify,
  lifecycleOrderClassify,
  type MemberKind,
  memberClassify,
  propertyOrderClassify,
  removalClass,
} from "./dbapi.classify"
import { expandDatabaseTransform, expandListMembers, expandTransform } from "./dbapi.expand"
import { checkListMapping, dbApiMapping, labelListMapping } from "./dbapi.mapping"
import { dbApiRenames } from "./dbapi.renames"
import {
  dbApiGenericResolver,
  dbApiMemberResolver,
  dbApiOwnerResolver,
  durationResolver,
  labelListResolver,
  lifecycleOrderResolver,
  physicalNameTransform,
  propertyOrderResolver,
  orderListTransform,
  termsOrderResolver,
  typeCompareResolver,
  typePointer,
} from "./dbapi.resolver"
import { constraintGroupsTransform, memberShapeTransform } from "./dbapi.transform"

/**
 * The classes of every node without a more specific rule: by position (the classification table, D-17), else the
 * generic fallback (D-08, D-26: added non-breaking, removed breaking, changed risky), so nothing is skipped (SPEC
 * "Comparison and preservation" item 4).
 */
export const dbApiFallback: ClassifyRule = dbApiClassify

type RuleNode = CompareRule & Record<string, unknown>

// named maps and the kind of their members (D-14, D-25, D-35)
const MEMBER_KINDS: Record<(typeof NAMED_MAPS)[number], MemberKind> = {
  properties: "property",
  systemFields: "property",
  indexes: "index",
  foreignKeys: "constraint",
  policies: "policy",
  triggers: "other",
  lifecycle: "lifecycle",
  parameters: "parameter",
  members: "other",
}

/**
 * The rule tree of the DBAPI engine: expansion transforms (D-11) on `database`, every collection map and every
 * declaration; identity, renames, repointing, alternatives and order (D-14, D-15, D-19, D-27); the generic fallback
 * (D-08, D-26) for every other change, and annotations for free text.
 *
 * Exact child rules are merged with the parent's `/*` rule, so a rule for a map of named members (columns, indexes,
 * collection members) overrides every exact key of the generic rule: a column called `description` is a column.
 */
const buildRules = (): CompareRules => {
  // free text: an annotation, whatever its shape
  const text: RuleNode = { $: allAnnotation }
  text["/*"] = text

  const generic: RuleNode = { $: dbApiFallback, compare: dbApiGenericResolver }

  // a map of named members: each member kind has its own map rule (filled below, once `generic` is complete)
  const namedMaps = {} as Record<string, RuleNode>
  for (const key of NAMED_MAPS) {
    namedMaps[key] = {}
  }
  const uniqueMap: RuleNode = {}
  const checksMap: RuleNode = {}
  const primaryKeyMap: RuleNode = {}

  // constraints: `primaryKey` is one constraint or a map of named ones, `unique` and `checks` are maps of named ones
  const constraints: RuleNode = {
    $: dbApiFallback,
    transform: [constraintGroupsTransform],
    "/unique": uniqueMap,
    "/checks": checksMap,
    "/primaryKey": primaryKeyMap,
    "/*": generic,
  }

  for (const key of TEXT_KEYS) {
    generic[`/${key}`] = text
  }
  for (const key of NAMED_MAPS) {
    generic[`/${key}`] = namedMaps[key]
  }
  generic["/constraints"] = constraints
  // unnamed checks: equal text first, then by position
  generic["/checks"] = { $: dbApiFallback, mapping: checkListMapping }
  generic["/propertyOrder"] = { $: propertyOrderClassify, compare: propertyOrderResolver }
  generic["/lifecycleOrder"] = { $: lifecycleOrderClassify, compare: lifecycleOrderResolver }
  // descriptor types: the provider's type model (D-16); any other `type` key keeps the generic resolver
  generic["/type"] = { $: dbApiFallback, compare: typeCompareResolver }
  // index terms: a reorder of the same terms is one diff (T-12)
  generic["/keys"] = { $: dbApiFallback, compare: termsOrderResolver }
  // lifecycle durations: equal durations in other units are no diff (D-22)
  generic["/duration"] = { $: dbApiFallback, compare: durationResolver }
  // a native clause or vendor payload (D-20, D-23): plain data, classified by position; no named maps, types or
  // alternatives inside (a MongoDB validator's `properties` is a JSON Schema keyword, not a map of columns)
  const vendor: RuleNode = { $: dbApiFallback, compare: dbApiGenericResolver }
  vendor["/*"] = vendor
  generic["/$ext"] = vendor
  generic["/*"] = generic

  // the exact keys of `generic`, each mapped to `child`: a map of names puts them under its member rule
  const exactKeys = Object.keys(generic).filter((key) => key !== "/*" && key.startsWith("/"))
  const asNames = (child: RuleNode): Record<string, RuleNode> => {
    const keys: Record<string, RuleNode> = {}
    for (const key of exactKeys) {
      keys[key] = child
    }
    return keys
  }

  // a map of named members: renames mapped to their new keys (D-14); no `compare` of its own (a map is not an owner)
  const fillMap = (map: RuleNode, kind: MemberKind) => {
    const removal = removalClass(kind)
    const member: RuleNode = {
      ...generic,
      $: memberClassify(kind),
      transform: [physicalNameTransform, memberShapeTransform],
      compare: dbApiMemberResolver(removal),
    }
    Object.assign(map, { $: dbApiFallback, mapping: dbApiMapping, compare: undefined }, asNames(member), {
      "/*": member,
    })
  }
  for (const key of NAMED_MAPS) {
    fillMap(namedMaps[key], MEMBER_KINDS[key])
  }
  fillMap(uniqueMap, "constraint")
  fillMap(checksMap, "constraint")
  fillMap(primaryKeyMap, "constraint")
  Object.assign(text, asNames(text))

  // a top-level declaration: expanded before it is compared (never when the unchanged-subtree check skips it); its
  // `compare` slot handles `$ref` directives (D-41), identity conflicts (D-14) and alternatives (D-19)
  const declaration = (kind: MemberKind, extra: Record<string, unknown> = {}): RuleNode => ({
    ...generic,
    $: memberClassify(kind),
    transform: [expandTransform, orderListTransform, physicalNameTransform, memberShapeTransform],
    compare: dbApiOwnerResolver(removalClass(kind)),
    ...extra,
  })
  const collectionOf = (member: RuleNode): RuleNode => ({
    $: dbApiFallback,
    transform: [expandListMembers],
    mapping: dbApiMapping,
    compare: undefined,
    ...asNames(member),
    "/*": member,
  })
  const member = declaration("declaration")
  const collection = collectionOf(member)

  // enum labels: by value, then by position; a reorder of the common labels is one diff (D-27)
  const labels: RuleNode = { $: dbApiFallback, mapping: labelListMapping, "/*": generic }
  const labelsWithOrder: RuleNode = { ...labels, compare: labelListResolver(() => labels as CompareRules) }
  const enums = collectionOf(declaration("declaration", { "/enum": labelsWithOrder }))

  const extensionKind: RuleNode = collectionOf(declaration("extension"))
  delete extensionKind.transform
  const extensions: RuleNode = { $: dbApiFallback, compare: undefined, ...asNames(extensionKind), "/*": extensionKind }

  const root: RuleNode = {
    $: dbApiFallback,
    referenceRenames: dbApiRenames,
    // a table that uses a changed enum, domain or type through a pointer string is walked (D-18)
    stringReference: typePointer,
    ...asNames(generic),
    "/info": { $: allAnnotation, ...asNames(text), "/*": text },
    "/database": { ...generic, transform: [expandDatabaseTransform] },
    "/extensions": extensions,
    "/*": generic,
  }
  for (const kind of DBAPI_COLLECTIONS) {
    root[`/${kind}`] = kind === "enums" ? enums : collection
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
