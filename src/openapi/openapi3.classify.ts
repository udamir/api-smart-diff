import {
  deepEqual,
  followRefs,
  getParentContext,
  annotation,
  breaking,
  invertedScopes,
  isExtractedComponent,
  isRenamedEntry,
  lessSevere,
  nonBreaking,
  risky,
  transformClassifyRule,
  unclassified,
} from "../core"
import { getKeyValue, isNotEmptyArray, isExist, isObject, isString } from "../utils"
import {
  emptySecurity,
  includeSecurity,
  inheritsGlobalSecurity,
  referencedSecuritySchemes,
  refResolver,
} from "./openapi3.utils"
import { breakingIf, breakingIfAfterTrue, itemsAcceptScalarStrings, nonDirectional } from "../jsonSchema"
import type {
  ClassifyRule,
  ClassifyTuple,
  CompareSide,
  DiffType,
  DiffTypeClassifier,
  CompareContext,
  NodeContext,
} from "../types"

type Resolve = (value: unknown) => unknown

// OpenAPI structural rules keep their literal meaning in every scope (only JSON Schema rules invert in responses)
const fixed = (tuple: ClassifyTuple): ClassifyRule => nonDirectional(tuple)

export const parameterStyleClassifyRule: ClassifyRule = fixed([
  ({ after }) => (after.value === "form" ? annotation : breaking),
  ({ before }) => (before.value === "form" ? annotation : breaking),
  breaking,
])

const PRIMITIVE_TYPES = new Set(["string", "number", "integer", "boolean", "null"])

// the parameter serializes a primitive value: `explode` has no effect on it (POLICY-10 decided (a), ISSUE-133)
const isPrimitiveParameter = (ctx: CompareContext, side: CompareSide) => {
  const schema = refResolver(ctx, side)(getKeyValue(ctx[side].parent, "schema"))
  const type = getKeyValue(schema, "type")
  const types = Array.isArray(type) ? type : [type]
  return types.length > 0 && types.every((t) => isString(t) && PRIMITIVE_TYPES.has(t))
}

const explodeRule: ClassifyRule = fixed([
  ({ after }) =>
    (after.value && getKeyValue(after.parent, "style") === "form") ||
    (!after.value && getKeyValue(after.parent, "style") !== "form")
      ? annotation
      : breaking,
  ({ before }) =>
    (before.value && getKeyValue(before.parent, "style") === "form") ||
    (!before.value && getKeyValue(before.parent, "style") !== "form")
      ? annotation
      : breaking,
  breaking,
])

export const parameterExplodeClassifyRule: ClassifyRule = transformClassifyRule(explodeRule, (type, ctx) =>
  isPrimitiveParameter(ctx, ctx.before.parent !== undefined ? "before" : "after") &&
  isPrimitiveParameter(ctx, ctx.after.parent !== undefined ? "after" : "before")
    ? annotation
    : type,
)

/** A parameter field that applies to query parameters only (`allowEmptyValue`, `allowReserved`; ISSUE-133). */
export const queryOnly = (rule: ClassifyRule): ClassifyRule =>
  transformClassifyRule(rule, (type, { before, after }) => {
    const location = getKeyValue(before.parent, "in") ?? getKeyValue(after.parent, "in")
    return location === undefined || location === "query" ? type : annotation
  })

const IGNORED_HEADERS = new Set(["accept", "content-type", "authorization"])

/** OAS: header parameters named `Accept`, `Content-Type` or `Authorization` SHALL be ignored (ISSUE-133). */
export const isIgnoredHeaderParameter = (param: unknown) => {
  const name = getKeyValue(param, "name")
  return getKeyValue(param, "in") === "header" && isString(name) && IGNORED_HEADERS.has(name.toLowerCase())
}

export const parameterNameClassifyRule: ClassifyRule = fixed([
  nonBreaking,
  breaking,
  ({ before, after }) => {
    const location = getKeyValue(before.parent, "in")
    // HTTP header field names are case-insensitive (RFC 9110 §5.1; ISSUE-74)
    if (
      location === "header" &&
      isString(before.value) &&
      isString(after.value) &&
      before.value.toLowerCase() === after.value.toLowerCase()
    ) {
      return annotation
    }
    return location === "path" ? nonBreaking : breaking
  },
])

const hasSchemaDefault = (ctx: CompareContext) => isExist(getKeyValue(ctx.after.parent, "schema", "default"))

// a parameter the API sends (a webhook or callback request, POLICY-12 (a)): read by the receiver as response data
// (ISSUE-452)
const sentByApi = (ctx: CompareContext) => invertedScopes.has(ctx.scope)

export const parameterRequiredClassifyRule: ClassifyRule = fixed([
  (ctx) => (sentByApi(ctx) ? nonBreaking : ctx.after.value && !hasSchemaDefault(ctx) ? breaking : nonBreaking),
  (ctx) => (sentByApi(ctx) && ctx.before.value ? breaking : nonBreaking),
  (ctx) =>
    sentByApi(ctx) ? breakingIf(!ctx.after.value) : hasSchemaDefault(ctx) ? nonBreaking : breakingIfAfterTrue(ctx),
])

/**
 * `type` of a parameter schema: an exploded form-style query parameter accepts a single value where an array is
 * expected (string -> array is harmless); the other changes are read on the wire by `wireAware` (POLICY-162).
 */
export const paramSchemaTypeClassifyRule: ClassifyRule = fixed([
  breaking,
  nonBreaking,
  ({ before, after, scope, session }) => {
    const paramContext = getParentContext(before, "")
    const paramStyle = getKeyValue(paramContext?.value, "style") ?? "form"
    const explode = getKeyValue(paramContext?.value, "explode") ?? paramStyle === "form"
    // one occurrence of an exploded form parameter (`?a=x`); not exploded, a value `x,y` would be read as two items
    // (the wire model of POLICY-162, ISSUE-472)
    if (getKeyValue(paramContext?.value, "in") === "query" && paramStyle === "form" && explode === true) {
      // as long as the items accept every value of the scalar (ISSUE-442)
      if (
        before.value === "string" &&
        after.value === "array" &&
        itemsAcceptScalarStrings(
          followRefs(getKeyValue(after.parent, "items"), session, "after", after.root),
          before.parent,
        )
      ) {
        return nonBreaking
      }
    }
    // every integer is a number: the server accepts every value it accepted before (ISSUE-94); a callback parameter
    // is sent by the API, so the reader may receive values it does not accept
    if (before.value === "integer" && after.value === "number") {
      return invertedScopes.has(scope) ? breaking : nonBreaking
    }
    return breaking
  },
])

// an exploded form-style object query parameter serializes as one query parameter per property (`?a=1&b=2`)
const explodedProperties = (param: unknown, resolve: Resolve): Record<string, unknown> | undefined => {
  if (getKeyValue(param, "in") !== "query") {
    return
  }
  const style = getKeyValue(param, "style") ?? "form"
  const explode = getKeyValue(param, "explode") ?? style === "form"
  const schema = resolve(getKeyValue(param, "schema"))
  const properties = getKeyValue(schema, "properties")
  return style === "form" && explode === true && isObject(properties) && Object.keys(properties).length
    ? properties
    : undefined
}

const queryParams = (list: unknown, resolve: Resolve) => {
  const result = new Map<string, unknown>()
  if (Array.isArray(list)) {
    for (const item of list) {
      const param = resolve(item)
      const name = getKeyValue(param, "name")
      if (getKeyValue(param, "in") === "query" && isString(name)) {
        result.set(name, param)
      }
    }
  }
  return result
}

/**
 * The exploded object parameter `object` (one side) and the query parameters `params` (other side) serialize the
 * same requests: every property is a parameter of the other side with the same schema, which the object side does
 * not declare by itself (ISSUE-79).
 */
const sameSerialization = (
  object: unknown,
  objectResolve: Resolve,
  objectList: unknown,
  list: unknown,
  resolve: Resolve,
): boolean => {
  const properties = explodedProperties(object, objectResolve)
  if (!properties) {
    return false
  }
  const params = queryParams(list, resolve)
  const own = queryParams(objectList, objectResolve)
  return Object.keys(properties).every(
    (name) =>
      !own.has(name) &&
      params.has(name) &&
      deepEqual(objectResolve(properties[name]), resolve(getKeyValue(params.get(name), "schema"))),
  )
}

// a query parameter added / removed as a property of an exploded object parameter removed / added on the other side
const isExplodedProperty = (
  param: unknown,
  side: NodeContext,
  sideResolve: Resolve,
  other: NodeContext,
  otherResolve: Resolve,
): boolean => {
  const name = getKeyValue(param, "name")
  if (getKeyValue(param, "in") !== "query" || !isString(name) || !Array.isArray(other.parent)) {
    return false
  }
  const names = queryParams(side.parent, sideResolve)
  return other.parent.some((item) => {
    const object = otherResolve(item)
    const properties = explodedProperties(object, otherResolve)
    return (
      !!properties &&
      name in properties &&
      !names.has(String(getKeyValue(object, "name"))) &&
      sameSerialization(object, otherResolve, other.parent, side.parent, sideResolve)
    )
  })
}

export const paramClassifyRule: ClassifyRule = fixed([
  (ctx) => {
    const { before, after } = ctx
    const bResolve = refResolver(ctx, "before")
    const aResolve = refResolver(ctx, "after")
    const param = aResolve(after.value)
    if (
      isIgnoredHeaderParameter(param) ||
      sameSerialization(param, aResolve, after.parent, before.parent, bResolve) ||
      isExplodedProperty(param, after, aResolve, before, bResolve)
    ) {
      return annotation
    }
    if (sentByApi(ctx)) {
      return nonBreaking
    }
    return getKeyValue(param, "required") && !isExist(getKeyValue(param, "schema", "default")) ? breaking : nonBreaking
  },
  (ctx) => {
    const { before, after } = ctx
    const bResolve = refResolver(ctx, "before")
    const aResolve = refResolver(ctx, "after")
    const param = bResolve(before.value)
    if (
      isIgnoredHeaderParameter(param) ||
      sameSerialization(param, bResolve, before.parent, after.parent, aResolve) ||
      isExplodedProperty(param, before, bResolve, after, aResolve)
    ) {
      return annotation
    }
    // a parameter the API no longer sends: breaking where the receiver could rely on it
    return sentByApi(ctx) ? breakingIf(getKeyValue(param, "required") === true) : breaking
  },
  unclassified,
])

/** A request body that is required from the start rejects every existing call without a body. */
export const requestBodyClassifyRule: ClassifyRule = fixed([
  (ctx) => (getKeyValue(refResolver(ctx, "after")(ctx.after.value), "required") === true ? breaking : nonBreaking),
  breaking,
  breaking,
])

/** Keys that differ only by case (response codes, header names) are renamed without semantic change. */
export const caseOnlyRename = (otherwise: DiffType | DiffTypeClassifier): DiffTypeClassifier => {
  return (ctx) => {
    const { before, after } = ctx
    if (
      isString(before.key) &&
      isString(after.key) &&
      before.key !== after.key &&
      before.key.toLowerCase() === after.key.toLowerCase()
    ) {
      return annotation
    }
    return typeof otherwise === "function" ? otherwise(ctx) : otherwise
  }
}

const headerRequired = (ctx: CompareContext, side: CompareSide, value: unknown = ctx[side].value) =>
  getKeyValue(refResolver(ctx, side)(value), "required") === true

const anyHeaderRequired = (ctx: CompareContext, side: CompareSide) => {
  const value = ctx[side].value
  return isObject(value) && Object.values(value).some((header) => headerRequired(ctx, side, header))
}

/**
 * A header follows the direction of its message (ISSUE-61 (fixed)). Request side (encoding part headers, callback
 * responses): a new required header rejects callers that do not send it, a removed header is no longer read. Response
 * side: the client reads the header, so a removed required header breaks it, a removed optional one and any added
 * header do not. A case-only rename is an annotation (header names are case-insensitive).
 */
export const headerClassifyRule: ClassifyRule = [
  (ctx) => (headerRequired(ctx, "after") ? breaking : nonBreaking),
  nonBreaking,
  caseOnlyRename(breaking),
  nonBreaking,
  (ctx) => (headerRequired(ctx, "before") ? breaking : nonBreaking),
  caseOnlyRename(breaking),
]

/** A whole headers map added or removed: as its headers (ISSUE-61 (fixed)). */
export const headersClassifyRule: ClassifyRule = [
  (ctx) => (anyHeaderRequired(ctx, "after") ? breaking : nonBreaking),
  nonBreaking,
  breaking,
  nonBreaking,
  (ctx) => (anyHeaderRequired(ctx, "before") ? breaking : nonBreaking),
  breaking,
]

/**
 * `required` of a header or a request body: a stronger demand on the sender, a stronger guarantee to the reader
 * (ISSUE-61 (fixed); a webhook / callback request body is read by the client, ISSUE-135 (fixed)).
 */
export const requiredFlagClassifyRule: ClassifyRule = [
  breakingIfAfterTrue,
  nonBreaking,
  breakingIfAfterTrue,
  nonBreaking,
  ({ before }) => (before.value === true ? breaking : nonBreaking),
  ({ after }) => (after.value === true ? nonBreaking : breaking),
]

const slotValue = (slot: DiffType | DiffTypeClassifier, ctx: CompareContext): DiffType =>
  typeof slot === "function" ? slot(ctx) : slot

const isPublic = (requirements: unknown) => !Array.isArray(requirements) || emptySecurity(requirements)

/**
 * Global security applies to the operations of `paths` without their own `security` only: when no operation inherits
 * it on either side, no request changes (ISSUE-67, oasdiff api-global-security-added INFO).
 */
const inheritedOnly =
  (slot: DiffType | DiffTypeClassifier): DiffTypeClassifier =>
  (ctx) => {
    const type = slotValue(slot, ctx)
    if (type !== breaking && type !== risky) {
      return type
    }
    return inheritsGlobalSecurity(ctx, ctx.before.root) || inheritsGlobalSecurity(ctx, ctx.after.root)
      ? type
      : nonBreaking
  }

const globalOnly = (tuple: ClassifyTuple): ClassifyRule =>
  fixed([inheritedOnly(tuple[0]), inheritedOnly(tuple[1]), inheritedOnly(tuple[2])])

export const globalSecurityClassifyRule: ClassifyRule = globalOnly([
  ({ after }) => (!emptySecurity(after.value) ? breaking : nonBreaking),
  nonBreaking,
  ({ after, before }) =>
    includeSecurity(after.value, before.value) || emptySecurity(after.value) ? nonBreaking : breaking,
])

// a requirement alternative: adding one to a secured API opens a new option, removing one of several closes it
const securityItemTuple: ClassifyTuple = [
  ({ before }) => (isNotEmptyArray(before.parent) ? nonBreaking : breaking),
  ({ after }) => (isNotEmptyArray(after.parent) && !emptySecurity(after.parent) ? breaking : nonBreaking),
  ({ after, before }) =>
    includeSecurity(after.parent, before.parent) || emptySecurity(after.value) ? nonBreaking : breaking,
]

export const globalSecurityItemClassifyRule: ClassifyRule = globalOnly(securityItemTuple)

// a scheme inside a requirement (AND): adding one demands more, removing one demands less; a scheme renamed with an
// identical definition (every requirement repointed) changes nothing on the wire (ISSUE-78)
const requirementSchemeTuple: ClassifyTuple = [
  breaking,
  nonBreaking,
  ({ before, after }) => (before.key !== after.key ? annotation : breaking),
]
export const securityRequirementSchemeClassifyRule: ClassifyRule = fixed(requirementSchemeTuple)
export const globalSecurityRequirementSchemeClassifyRule: ClassifyRule = globalOnly(requirementSchemeTuple)

// a scope inside a requirement: requiring an additional scope rejects previously valid tokens
export const securityScopeClassifyRule: ClassifyRule = fixed([breaking, nonBreaking, breaking])
export const globalSecurityScopeClassifyRule: ClassifyRule = globalOnly([breaking, nonBreaking, breaking])

/**
 * Operation `security`: it replaces the global requirements of the operation. Removing it makes the global
 * requirements apply again, so it is harmless when they are absent (the operation becomes public, ISSUE-66) or
 * offer every alternative the operation accepted.
 */
export const operationSecurityClassifyRule: ClassifyRule = fixed([
  ({ before, after }) =>
    emptySecurity(after.value) || includeSecurity(after.value, getKeyValue(before.root, "security"))
      ? nonBreaking
      : breaking,
  ({ before, after }) => {
    const global = getKeyValue(after.root, "security")
    return isPublic(global) || includeSecurity(global, before.value) ? nonBreaking : breaking
  },
  ({ before, after }) =>
    includeSecurity(after.value, before.value) || emptySecurity(after.value) ? nonBreaking : breaking,
])

export const operationSecurityItemClassifyRule: ClassifyRule = fixed(securityItemTuple)

/** Name of the security scheme a node of `components.securitySchemes` belongs to. */
const securitySchemeName = ({ before, after }: CompareContext): string | undefined => {
  const path = before.path.length >= 3 ? before.path : after.path
  return path[0] === "components" && path[1] === "securitySchemes" && isString(path[2]) ? path[2] : undefined
}

/**
 * A security scheme no requirement references (in either document) has no effect on any request: its changes are
 * unclassified (POLICY-11 decided (a), decision §11.18).
 */
const referencedSchemeOnly =
  (slot: DiffType | DiffTypeClassifier): DiffTypeClassifier =>
  (ctx) => {
    const name = securitySchemeName(ctx)
    if (
      name !== undefined &&
      !referencedSecuritySchemes(ctx, ctx.before.root).has(name) &&
      !referencedSecuritySchemes(ctx, ctx.after.root).has(name)
    ) {
      return unclassified
    }
    return slotValue(slot, ctx)
  }

/**
 * A removed security scheme: unclassified, the security requirements that named it report the change (POLICY-150);
 * a scheme an after-document requirement still names is `otherwise` (breaking, POLICY-163: the requirement itself
 * shows no change).
 */
export const removedSecurityScheme =
  (otherwise: DiffType): DiffTypeClassifier =>
  (ctx) => {
    const name = securitySchemeName(ctx)
    return name !== undefined && referencedSecuritySchemes(ctx, ctx.after.root).has(name) ? otherwise : unclassified
  }

/** Classifier of a node of a security scheme: as given while a requirement references the scheme, else unclassified. */
export const securitySchemeRule = (tuple: ClassifyTuple): ClassifyRule =>
  fixed([referencedSchemeOnly(tuple[0]), referencedSchemeOnly(tuple[1]), referencedSchemeOnly(tuple[2])])

/** A value compared case-insensitively (HTTP authentication scheme names, RFC 9110 §11.1; ISSUE-77). */
export const caseInsensitiveValue =
  (otherwise: DiffType): DiffTypeClassifier =>
  ({ before, after }) =>
    isString(before.value) && isString(after.value) && before.value.toLowerCase() === after.value.toLowerCase()
      ? annotation
      : otherwise

/**
 * The `name` of an apiKey security scheme: a header name is case-insensitive (RFC 9110 §5.1), so a case-only change in
 * a header scheme sends the credential in the same header (ISSUE-448).
 */
export const apiKeyNameClassifier =
  (otherwise: DiffType): DiffTypeClassifier =>
  (ctx) =>
    getKeyValue(ctx.before.parent, "in") === "header" && getKeyValue(ctx.after.parent, "in") === "header"
      ? caseInsensitiveValue(otherwise)(ctx)
      : otherwise

/**
 * A removed component (`components.<kind>.<name>`) is unclassified: a component has no effect of its own, the effects
 * of the change are reported at its usages, e.g. a removed operation or a difference between the component and an
 * inline copy (POLICY-150, replacing POLICY-18 (b)).
 */
export const removedComponent = (rule: ClassifyRule): ClassifyRule =>
  transformClassifyRule(rule, (type, _ctx, action) => (action === "remove" ? unclassified : type))

/**
 * A component entry (`components.<kind>.<name>`): classified by the scopes that reference it (decision §11.4); its
 * removal is unclassified (POLICY-150), and so is its addition when it was extracted from identical inline values
 * (ISSUE-436).
 */
export const componentOf = (rule: ClassifyRule): ClassifyRule =>
  transformClassifyRule(rule, (type, ctx, action) =>
    // a component renamed with every reference repointed is an annotation; its content is compared on its own
    // (POLICY-101; a rename is read through the replace slot)
    action === "replace" && isRenamedEntry(ctx)
      ? annotation
      : action === "remove" || (action === "add" && type !== unclassified && isExtractedComponent(ctx))
        ? unclassified
        : type,
  )

export const componentRule: ClassifyRule = componentOf(fixed([nonBreaking, breaking, breaking]))

const pathTemplate = (key: string) => key.replace(/\{.*?\}/g, "{}")

/**
 * A renamed path (`pathMappingResolver`): another parameter name in the same template is non-breaking (the URL a client
 * builds is unchanged, the parameter it fills is renamed); a path mapped through its effective URL (server prefix moved
 * into the path, ISSUE-80) or with its repeated slashes collapsed (POLICY-43 decided (b)) is an annotation.
 */
export const pathRenameClassifier: DiffTypeClassifier = ({ before, after }) =>
  isString(before.key) && isString(after.key) && pathTemplate(before.key) !== pathTemplate(after.key)
    ? annotation
    : nonBreaking

const baseMediaType = (key: string) => key.split(";")[0].trim().toLowerCase()

// `a` covers `b` (`*/*` covers every type, `application/*` every application type)
const coversMediaType = (a: string, b: string) => {
  const [aType, aSub] = a.split("/")
  const [bType, bSub] = b.split("/")
  return (aType === "*" || aType === bType) && (aSub === "*" || aSub === bSub)
}

/**
 * A media type mapped to another key (`contentMediaTypeMappingResolver`, ISSUE-63): a case-only change is an annotation
 * (RFC 6838 names are case-insensitive), a parameter-only change non-breaking (POLICY-15 decided (a)); a wildcard
 * narrowed to a specific type rejects the other types a sender used (breaking in a request), generalized to a wildcard
 * it lets the server send types a reader does not expect (breaking in a response); the opposite directions are
 * non-breaking.
 */
export const mediaTypeRenameClassifier: DiffTypeClassifier = ({ before, after, scope }) => {
  if (!isString(before.key) || !isString(after.key) || before.key === after.key) {
    return nonBreaking
  }
  if (before.key.toLowerCase() === after.key.toLowerCase()) {
    return annotation
  }
  const b = baseMediaType(before.key)
  const a = baseMediaType(after.key)
  if (b === a) {
    return nonBreaking
  }
  const response = invertedScopes.has(scope)
  if (coversMediaType(b, a)) {
    return response ? nonBreaking : breaking
  }
  if (coversMediaType(a, b)) {
    return response ? breaking : nonBreaking
  }
  return breaking
}

const statusClass = (code: unknown) => (isString(code) || typeof code === "number" ? String(code)[0] : "")
const isRangeCode = (code: unknown) => isString(code) && /^[1-5]xx$/i.test(code)
const isSuccessCode = (code: unknown) => statusClass(code) === "2"

/**
 * Removing a response: a success outcome clients rely on is breaking, a non-success or `default` response is
 * non-breaking (POLICY-13 decided (b), ISSUE-134).
 */
const plainResponseRemoval: DiffTypeClassifier = ({ before }) => (isSuccessCode(before.key) ? breaking : nonBreaking)

/**
 * A response mapped to another key: a case-only change of a range is an annotation; an explicit code replaced by its
 * range lets the server answer codes clients do not expect (breaking), a range narrowed to one of its codes does not
 * (POLICY-14 decided (b), ISSUE-134).
 */
export const responseRenameClassifier: DiffTypeClassifier = caseOnlyRename(({ before, after }) => {
  if (!isRangeCode(before.key) && isRangeCode(after.key)) {
    return breaking
  }
  if (isRangeCode(before.key) && !isRangeCode(after.key)) {
    return nonBreaking
  }
  return breaking
})

/** A removed response: as its code, or as a rename to a range that still covers it (ISSUE-437). */
export const responseRemoveClassifier: DiffTypeClassifier = (ctx) =>
  coveredRemoval(plainResponseRemoval, responseRenameClassifier, rangeCovers)(ctx)

/**
 * A removed key that a wildcard media type or a status range of the other side still covers (`application/xml` with
 * `application/*`, `201` with `2XX`): the mapping pairs one key with the wildcard, the others are classified like a key
 * renamed to it (`rename`, read with the covering key as the after key), but never more severely than a plain removal
 * of the key (`404` next to `400 -> 4XX` is a non-success response removed: non-breaking; ISSUE-437).
 */
const coveredRemoval =
  (
    remove: DiffType | DiffTypeClassifier,
    rename: DiffTypeClassifier,
    covers: (wide: string, key: string) => boolean,
  ): DiffTypeClassifier =>
  (ctx) => {
    const { before, after } = ctx
    const map = after.parent
    const key = before.key
    if (isObject(map) && !Array.isArray(map) && (isString(key) || typeof key === "number")) {
      for (const wide of Object.keys(map)) {
        if (wide !== String(key) && covers(wide, String(key))) {
          return lessSevere(
            rename({ ...ctx, after: { ...after, key: wide, value: map[wide] } }),
            typeof remove === "function" ? remove(ctx) : remove,
          )
        }
      }
    }
    return typeof remove === "function" ? remove(ctx) : remove
  }

const mediaTypeCovers = (wide: string, key: string) => {
  const w = baseMediaType(wide)
  return w.includes("*") && w !== baseMediaType(key) && coversMediaType(w, baseMediaType(key))
}

const rangeCovers = (wide: string, key: string) => isRangeCode(wide) && !isRangeCode(key) && wide[0] === key[0]

/** A removed media type: breaking, or as a rename to a wildcard that still covers it (ISSUE-437). */
export const mediaTypeRemoveClassifier: DiffTypeClassifier = coveredRemoval(
  breaking,
  mediaTypeRenameClassifier,
  mediaTypeCovers,
)

export { fixed }
