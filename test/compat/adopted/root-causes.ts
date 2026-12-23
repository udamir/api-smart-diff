// Root causes of the cross-tool case review that the adopted cases cite: id -> [verdict, explanation].

export const ROOT_CAUSES: Record<string, [string, string]> = {
  "CONV-component-declaration-reported": [
    "convention",
    "The component declarations really changed (property removed, component renamed/replaced). asd reports them at the declaration (ISSUE-53), and the usage stays equivalent.",
  ],
  "CONV-criteo-warning-scale": [
    "convention",
    "criteo grades request narrowing / removals as Warning (mapped to risky); asd reports breaking, as oasdiff does for the same change.",
  ],
  "CONV-empty-path-item-ignored": [
    "convention",
    "The path item added or removed is empty ({}), so no operation exists and the API surface is unchanged; asd reports nothing. Fork and libopenapi report non-breaking.",
  ],
  "CONV-explode-primitive-annotation": [
    "convention",
    "Changing explode on a primitive parameter has no effect on serialization, so asd reports annotation (POLICY-10 a).",
  ],
  "CONV-info-version-annotation": [
    "convention",
    "asd treats info.version as an annotation; criteo raises an Error when the version goes backwards.",
  ],
  "CONV-openapitools-optin-prop-rules": [
    "convention",
    "OpenAPITools rule is opt-in (BackwardIncompatibleProp) and stricter than asd. asd uses its own class for these: non-success response removed, response required/enum/minLength loosened = risky (POLICY-05), OAuth URL = risky, bearerFormat/operationId = annotation.",
  ],
  "CONV-parameter-order-irrelevant": [
    "convention",
    "Parameter order has no meaning in OAS. asd matches parameters by (in, name); criteo reports the order.",
  ],
  "CONV-path-template-param-rename": [
    "convention",
    "asd reports a renamed path template parameter as a non-breaking rename. OpenAPITools and oasdiff treat the templates as equal or incompatible.",
  ],
  "CONV-request-property-removed-risky": [
    "convention",
    "asd reports a removed request property as risky; OpenAPITools reports it as compatible.",
  ],
  "CONV-response-bound-loosened-risky": [
    "convention",
    "A wider response range or an unset exclusive bound is risky in asd (POLICY-05 b); OpenAPITools RESPONSE_NUMERIC_RANGE_INCREASED and oasdiff call it breaking.",
  ],
  "CONV-response-enum-added-risky": [
    "convention",
    "A value added to a response enum is risky in asd (JS-ENUM-005/006); optic reports breaking.",
  ],
  "CONV-response-optional-removed-nonbreaking": [
    "convention",
    "asd reports removing an optional response property as non-breaking; optic reports breaking.",
  ],
  "CONV-server-variable-annotation": [
    "convention",
    "asd reports server variable and enum changes as annotation (POLICY-09 a).",
  ],
  "HA-criteo-version-only": [
    "harness-artifact",
    "criteo expects only NoVersionChange or a version-only message. asd reports branch reorders as none and version changes as annotation.",
  ],
  "HA-openapitools-noop-or-render-only": [
    "harness-artifact",
    "The test asserts a parser exception, render output or a custom assertion on documents that are equal for asd's purposes, or the input is Swagger 2 (n/a). No diff is expected.",
  ],
  "HA-optic-config-or-location": [
    "harness-artifact",
    "The test exercises optic configuration (extension matchers, skip on major version), which has no asd equivalent.",
  ],
  "RC-AGREE-peer-consensus": ["agree", ""],
  "RC-conv-allof-merged-path": [
    "convention",
    "allOf changes are reported at the merged path (with origin at the item); the fork reports at allOf/N. Documented DON'T FIX (GAP-ANALYSIS Gap 6). The class difference in these rows is the optional-property-removed convention or the fork's AsyncAPI direction.",
  ],
  "RC-conv-allof-sibling-requirement": [
    "convention",
    "A requirement kept by an allOf sibling is reported only at the component, as an annotation since ISSUE-478 (every usage merges to the same schema).",
  ],
  "RC-conv-annotation-only": [
    "convention",
    "Description/title/extension/header-name-case changes are reported as annotations (oasdiff reports nothing or a CLI-level view).",
  ],
  "RC-conv-async-channel-address": [
    "convention",
    "AsyncAPI 3 channel `address` set from absent/null to a value = non-breaking (an absent/null address means unknown/dynamic); null<->absent = annotation.",
  ],
  "RC-conv-closed-object-property-removed-risky": [
    "convention",
    "Optional request property removed from an object with additionalProperties:false is risky.",
  ],
  "RC-conv-discriminator-breaking": ["convention", "Discriminator mapping / propertyName changes are breaking."],
  "RC-conv-enum-added-response-risky": [
    "convention",
    "Enum value added (or whole enum removed) in a response/output = risky, request = non-breaking (compat JS-ENUM-006); libopenapi/oasdiff call any use breaking.",
  ],
  "RC-conv-equivalent-schema-annotation": [
    "convention",
    "Empty schema -> anyOf of every type: asd one 'equivalent schema' annotation; fork a description add inside items.",
  ],
  "RC-conv-extensible-enum": ["convention", "x-extensible-enum changes are annotations."],
  "RC-conv-extension-annotation-vs-unclassified": [
    "convention",
    "x-* extension changes: asd annotation, fork unclassified (earlier harness 1404 tests, documented).",
  ],
  "RC-conv-extensions-annotation": [
    "convention",
    "Specification extensions (x-*) are annotations (POLICY-06); libopenapi counts some removals as breaking.",
  ],
  "RC-conv-global-security-location": [
    "convention",
    "Global security changes are reported at /security (and root-inherited security once), not per operation.",
  ],
  "RC-CONV-gql-default-removed-non-null": [
    "convention",
    "default removed from a non-null argument / input field: asd breaking (it becomes required), graphql-inspector dangerous",
  ],
  "RC-CONV-gql-field-order": ["convention", "field order only (text diff tool); no API meaning"],
  "RC-CONV-gql-repeatable-removed": [
    "convention",
    "`repeatable` removed: asd and graphql-js breaking, graphql-inspector dangerous",
  ],
  "RC-conv-granularity": [
    "convention",
    "Granularity: one equivalent-schema annotation or one replace vs the fork's per-keyword diffs; documented.",
  ],
  "RC-conv-graphql-convention": ["convention", "GraphQL @deprecated location / directive definitions; documented."],
  "RC-conv-graphql-unused-directive-definitions": [
    "convention",
    "asd reports changes to directive definitions with no usage, the fork strips them; documented.",
  ],
  "RC-conv-graphql-usage-aware-enum": [
    "convention",
    "Enum value removed from an output-only enum: asd non-breaking (usage-aware), graphql-js/graphql-inspector breaking (usage-agnostic).",
  ],
  "RC-CONV-js-equivalent-rewrite-annotation": [
    "convention",
    "equivalent schema rewrites (contradiction -> false, De Morgan, redundant integer/number, merged anyOf) reported by asd as one annotation diff; json-schema-diff reports nothing",
  ],
  "RC-CONV-js-property-added-open-object": [
    "convention",
    "POLICY-42 (a): property declaration added under open additionalProperties is non-breaking; set inclusion says breaking",
  ],
  "RC-CONV-js-property-removed-risky": [
    "convention",
    "property declaration removed under open additionalProperties: asd risky, json-schema-diff / sentry non-breaking (widening), fork / libopenapi breaking",
  ],
  "RC-conv-lifecycle-annotation": [
    "convention",
    "x-sunset / x-stability-level / deprecation-date rules are annotations in asd; removing a deprecated element is classified by the removal itself (breaking) whatever the sunset date or stability level.",
  ],
  "RC-conv-loosening-non-breaking": [
    "convention",
    "Loosening changes are non-breaking: required->optional parameter, requestBody (optional) added, response `default`/404 removed, link parameter added, encoding headers/style added, operation security emptied, oauth reply message added for a send operation.",
  ],
  "RC-conv-mediatype-identity": [
    "convention",
    "Media types are matched by name (after parameter normalization); application/json -> application/problem+json(;q=1) is remove + add (breaking in the response), not a specialization.",
  ],
  "RC-conv-mediatype-parameter-rename": [
    "convention",
    "Media-type parameter-only change (charset) is a non-breaking rename.",
  ],
  "RC-conv-metadata-annotation": [
    "convention",
    "Info/contact/tags/externalDocs/xml/$dynamicAnchor/$vocabulary/$self/openapi version/discriminator metadata/examples changes are annotations.",
  ],
  "RC-conv-oas30-bounds": [
    "convention",
    "OAS 3.0 boolean exclusiveMaximum/Minimum without the numeric bound: asd no diff/annotation (the keyword has no effect), fork breaking; documented.",
  ],
  "RC-conv-oneof-exclusivity-not-modelled": [
    "convention",
    "Wrapping a schema into oneOf with a non-exclusive alternative (or unwrapping it) is classified as if oneOf were anyOf by asd and the fork; oasdiff reports risky. Strictly, instances matching both branches become invalid.",
  ],
  "RC-conv-oneof-overlap": [
    "convention",
    "oneOf exclusivity is not modeled: wrapping into overlapping oneOf branches or changing nullability of one of two null-accepting branches is classified per branch.",
  ],
  "RC-conv-overridden-path-param-no-effect": [
    "convention",
    "A path-level parameter fully overridden by an operation-level parameter with the same (in, name) has no effect; asd compares the effective operation parameters and reports nothing (oasdiff agrees; libopenapi reports a non-breaking change).",
  ],
  "RC-conv-path-param-rename": ["convention", "A path template parameter rename is a non-breaking rename."],
  "RC-conv-pattern-change-breaking": [
    "convention",
    'Any request pattern change asd cannot prove to be a generalization (and any response pattern loosening) is breaking; includes `^\\w+$ -> ""`, which is trivially universal.',
  ],
  "RC-conv-readonly-request": [
    "convention",
    "readOnly added on a request property is breaking, and constraint changes on a property that is/becomes readOnly are still classified in the request (oasdiff ignores read-only properties in requests and caps at WARN).",
  ],
  "RC-conv-renamed-path-inner-diff-at-before-key": [
    "convention",
    "Inside a renamed path entry asd reports the inner change at the before key (/paths/~1users/servers/0/url); the fork at the after key.",
  ],
  "RC-conv-request-default-breaking": [
    "convention",
    "Request default changed/removed: breaking before owner decision Q2; risky since POLICY-161 (clients relying on the server default get another value).",
  ],
  "RC-conv-request-param-removed-breaking": ["convention", "Request parameter removed is breaking (oasdiff WARN)."],
  "RC-conv-required-with-default": ["convention", "A required request property with a default is non-breaking."],
  "RC-conv-reserved-header-params-annotation": [
    "convention",
    "Accept / Content-Type / Authorization header parameters: asd annotation (OAS says they are ignored), fork unclassified, peers breaking.",
  ],
  "RC-conv-response-required-or-optional-removed": [
    "convention",
    "Optional property removed: request risky / response non-breaking (JS-OBJ-010); required removed in response = risky, in request non-breaking.",
  ],
  "RC-conv-response-risky-tier": [
    "convention",
    "Response loosening (enum value added, property became optional, min/max loosened, enum removed) is risky in asd vs oasdiff ERR.",
  ],
  "RC-conv-response-widening-breaking": [
    "convention",
    "A response schema wrapped into oneOf with the original preserved is breaking (responses may now take the new branch).",
  ],
  "RC-conv-risky-vs-breaking": [
    "convention",
    "Response/output widening (enum value added, bound relaxed, required removed) is risky in asd and the fork, breaking in oasdiff/openapi-changes/OpenAPITools.",
  ],
  "RC-conv-schema-convention": [
    "convention",
    "Documented schema conventions: optional request property removed risky vs breaking; optional response header removed non-breaking; header renamed; mandatory security requirement removed non-breaking; unused component unclassified.",
  ],
  "RC-conv-semantic-noop-not-reported": [
    "convention",
    "Semantic no-ops are not reported: `items: true` on a non-array schema, equivalent allOf rewrite, structurally identical $ref retarget, dependentRequired order.",
  ],
  "RC-conv-serialized-type-strict": [
    "convention",
    "Type changes in response headers, nested properties of object-valued query parameters and XML bodies are classified with JSON types (string -> integer, number -> string, object <-> string breaking); oasdiff treats these weakly typed positions as compatible.",
  ],
  "RC-conv-server-prefix-path-matching": [
    "convention",
    "asd and the fork match operations when a server prefix moves into the path; peers report path removal + addition.",
  ],
  "RC-conv-servers-annotation": [
    "convention",
    "Server, server variable, link/operation/channel server changes are annotations (POLICY-09; compat OAS-SRV-003/004/008, OAS-LINK-007), incl. AsyncAPI server protocol/host and channel server refs.",
  ],
  "RC-conv-structural-ref": [
    "convention",
    "Schemas are compared structurally: swapping a $ref for an identical schema (or inline -> $ref) reports only the component add/remove/annotation, and the change location is the declaration (POLICY-57/60).",
  ],
  "RC-conv-union-branch-local-classification": [
    "convention",
    "A change inside one anyOf / oneOf branch is judged by its effect on the whole union since POLICY-160 (owner decision Q1); it keeps the branch-local class only where the effect is undecidable (for example overlapping oneOf branches).",
  ],
  "RC-conv-untyped-schema-object-inference": [
    "convention",
    "An untyped schema with `properties` is treated as an object, so numeric keywords on it are annotations.",
  ],
  "RC-conv-unused-component-unclassified": [
    "convention",
    "Changes in components no operation uses are unclassified in asd (documented).",
  ],
  "RC-conv-unused-components-unclassified": [
    "convention",
    "Changes in components not referenced from any operation/channel are reported as `unclassified` (usage-scoped classification); libopenapi classifies declarations directly.",
  ],
  "RC-conv-unused-security-scheme": [
    "convention",
    "Changes to security schemes not referenced by any operation are unclassified; when used they are breaking (verified).",
  ],
  "RC-fork-asyncapi-direction-inverted": [
    "tool-error",
    "The fork (and its compatibility-suite expectations) classifies AsyncAPI 3 send/receive message changes in the opposite direction: send (the app publishes, consumers read) is treated as input, receive as output. asd: receive = request-like, send = response-like. Covers the 6 operation-{send,receive,reply-*}-message-{payload,headers}-schema suites and asyncapi.multiformat-schema.",
  ],
  "RC-fork-format-widening": [
    "tool-error",
    "float -> double in a request is widening (asd non-breaking), fork breaking.",
  ],
  "RC-fork-graphql-asd-right": [
    "tool-error",
    "Fork GraphQL classifications that graphql-js contradicts (argument default changed, union member added, directive argument/location removed); earlier harness fork-wrong.",
  ],
  "RC-fork-graphql-classification": [
    "tool-error",
    "Fork does not classify deleting a directive argument / its default on an unused directive definition; graphql-js breaking/dangerous.",
  ],
  "RC-fork-graphql-interface-implementation-dropped": [
    "tool-error",
    "Fork reports nothing when an object type adds/removes an implemented interface; graphql-js IMPLEMENTED_INTERFACE_REMOVED (breaking) / _ADDED (dangerous); asd breaking / risky.",
  ],
  "RC-fork-security-removal": [
    "tool-error",
    "Security requirement removed: fewer obligations for the client (asd non-breaking), fork breaking.",
  ],
  "RC-harness-32-fields-in-31-wrapper": [
    "harness-artifact",
    "OpenAPI 3.2-only fields (itemSchema, itemEncoding, prefixEncoding, discriminator.defaultMapping, additionalOperations, query) in a document marked 3.1: asd profile-gates them (unclassified/annotation). Re-run under 3.2.0 classifies correctly (min/is-*, if-*, dm-*, ao-*).",
  ],
  "RC-harness-anonymous-access-index": [
    "harness-artifact",
    "TestAPISecurityAnonymousAccess expectations were mapped to the wrong sub-case index (expected 'added' where oasdiff's actual run says 'removed' and vice versa); asd agrees with the actual run.",
  ],
  "RC-harness-async-wrapper-no-operation": [
    "harness-artifact",
    "AsyncAPI fragment wrapped into a channel with no operation: message direction undefined, asd reports unclassified.",
  ],
  "RC-harness-cli-options": [
    "harness-artifact",
    "internal/* CLI tests assert exit codes / formats / option effects (exclude-elements, case-insensitive-headers, flatten, include-checks, severity levels, match path).",
  ],
  "RC-harness-custom-rule-config": [
    "harness-artifact",
    "Test configures custom breaking rules (Configurable/CustomRule/override); expectation is not the default policy. asd's default answer checked and consistent with its policies.",
  ],
  "RC-harness-diff-report-structure": [
    "harness-artifact",
    "diff/* tests assert diff-report structure (Empty, Nil errors, excluded elements, titles, composed mode), not classified changes.",
  ],
  "RC-harness-empty-expectation": [
    "harness-artifact",
    "Expectation extracted as `contains` with no concrete change (the Go test asserts something else); asd's output checked and plausible for the document.",
  ],
  "RC-harness-fork-only-options-or-partial-assertion": [
    "harness-artifact",
    "Fork tests that use fork-only options (customScope, compare operation mode, firstReferenceKeyProperty, inlineRefsFlag) or assert only the absence of one diff / an untyped diff; the extracted expectation reads as 'no change'.",
  ],
  "RC-harness-fork-test-assertion-subset": [
    "harness-artifact",
    "Suite test asserts no diffs while the fork itself reports the interface field change; asd matches graphql-js.",
  ],
  "RC-harness-fragment-wrapping": [
    "harness-artifact",
    "The fork test compares a path-item fragment; wrapping it into a document adds components whose removal asd reports (unclassified).",
  ],
  "RC-HARNESS-gi-introspection": ["harness-artifact", "introspection-built schemas"],
  "RC-HARNESS-gi-opt-in-rule": ["harness-artifact", "expectations computed with opt-in graphql-inspector rules"],
  "RC-HARNESS-gi-programmatic-default": ["harness-artifact", "programmatic defaults not representable in SDL"],
  "RC-HARNESS-gjs-breaking-only": ["harness-artifact", "findBreakingChanges-only test"],
  "RC-HARNESS-jsd-error-test": ["harness-artifact", "tool rejection test on identical documents"],
  "RC-harness-location-heuristic-fork-paths": [
    "harness-artifact",
    "compare.cjs cannot parse the fork's 'paths//x/...' locations; asd's location is identical.",
  ],
  "RC-harness-option-dependent-case": [
    "harness-artifact",
    "data/cases relying on oasdiff options with no asd counterpart (flatten params).",
  ],
  "RC-harness-unused-component-wrapper": [
    "harness-artifact",
    "Fragment wrapped as an unreferenced component (security scheme, OAuth flow, message without operation): asd reports it unclassified; when referenced it is classified (verified min/s-b/s-a).",
  ],
  "RC-harness-wrapper-dual-usage": [
    "harness-artifact",
    "Wrapper references the schema from both a request body and a response, so asd reports both directions (B in request, N in response or vice versa); per-direction answers are correct.",
  ],
  "RC-harness-wrapper-shape": [
    "harness-artifact",
    "Wrapper differs from the Go fixture (components.components nesting, info.title left/right in `_NoChange` tests, YAML null in `type`, `openapi: 3` numeric marker, broken refs).",
  ],
  "RC-JS-anyof-branch-pairing-annotation": ["asd-bug", ""],
  "RC-JS-keywordwise-narrowing-ignores-sibling": ["asd-bug", ""],
  "RC-peers-direction-insensitive-or-cross-version": [
    "tool-error",
    "Peers mark request widening (exclusive -> inclusive bound, bound removed, union type added) or response narrowing as breaking, ignoring direction or the 3.0 -> 3.1 bound translation.",
  ],
  "RC-peers-no-semantic-equivalence": [
    "tool-error",
    "oasdiff / openapi-changes / OpenAPITools flag equivalent rewrites as breaking: OAS 3.0 <-> 3.1 equivalents (boolean vs numeric exclusive bounds, nullable vs type null, union type vs anyOf), description/summary overrides next to $ref, defaults that equal the keyword's absence (minItems 0, uniqueItems false, minProperties 0), multi-format content equal to the plain schema. asd and the fork report no change or an annotation.",
  ],
  "RC-peers-report-non-breaking-noise": [
    "agree",
    "Peers report non-breaking diffs on documents the fork test (and asd) treats as unchanged or annotation-only (no-op defaults, writeOnly in a response, $ref with identical siblings); no class impact.",
  ],
  "RC-peers-request-body-optional-flagged-breaking": [
    "tool-error",
    "openapi-changes / OpenAPITools mark requestBody.required true -> false as breaking.",
  ],
  "RC-rename-inner-diff-description-self-ref": ["agree", ""],
  "RC-schema-type-array-element-diff-ignores-widening": ["asd-bug", ""],
  "RC-TOOL-ambro17-input-nullability-loosened": ["tool-error", "ambro17: input field [ID!]! -> [ID] is breaking"],
  "RC-TOOL-ambro17-interface-field-removed": ["tool-error", "ambro17: interface field removed is only dangerous"],
  "RC-TOOL-ambro17-root-added": ["tool-error", "ambro17: mutation root added (from none) is breaking"],
  "RC-TOOL-gi-oneOf-by-name": [
    "tool-error",
    "graphql-inspector treats a custom directive named oneOf on FIELD_DEFINITION / UNION as the built-in input-object @oneOf (breaking)",
  ],
  "RC-tool-libasyncapi-coarse-breaking": [
    "tool-error",
    "libasyncapi calls a reply message added to a send operation breaking.",
  ],
  "RC-tool-libopenapi-coarse-breaking": [
    "tool-error",
    "libopenapi default rules call structurally loosening or no-op edits breaking (items on string, `if` without then/else, allOf duplicated by anyOf, DeletePoly, request-side tightening counted the wrong way, adding prefixItems in response, $vocabulary on non-metaschema, oneOf branch append).",
  ],
  "RC-tool-libopenapi-security-requirement-direction": [
    "tool-error",
    "libopenapi inverts security-requirement direction: adding a scheme/scope inside a requirement object (AND) is breaking (asd B), removing one or emptying `security` is non-breaking (asd N).",
  ],
  "RC-tool-oasdiff-allof-disclaimer-cap": [
    "tool-error",
    "oasdiff compares allOf branches one at a time and caps the level at WARN with a disclaimer; asd merges allOf and classifies the merged schema (breaking where the merged change is breaking).",
  ],
  "RC-tool-oasdiff-hedges-prefixItems": [
    "tool-error",
    "prefixItems [integer] added/removed beside items: string changes position 0 incompatibly in both directions; asd breaking in request and response is exact, oasdiff hedges at WARN.",
  ],
  "RC-tool-oasdiff-inapplicable-keyword": [
    "tool-error",
    "oasdiff classifies constraint keywords that do not apply to the instance type (maxLength/minLength on objects, maximum on strings/arrays, maxItems on string items, minimum on an object root); asd reports them as annotations.",
  ],
  "RC-tool-oasdiff-misses-dangling-required": [
    "tool-error",
    "`required` names a property with no definition (or the empty name ''); oasdiff ignores it, asd reports the added requirement as breaking in the request.",
  ],
  "RC-tool-oasdiff-not-subschema": [
    "tool-error",
    "Under `not`, removing a property/required constraint enlarges the negated set (breaking in a request); asd inverts consistently, oasdiff mixes levels.",
  ],
  "RC-tool-oasdiff-unsatisfiable-or-equivalent": [
    "tool-error",
    "Validation-equivalent before/after (unsatisfiable allOf of closed objects, allOf[type:object] excluding null, inconsistent path template) where asd's verdict is exact and oasdiff reports a change.",
  ],
  "RC-TOOL-sentry-redundant-bound": [
    "tool-error",
    "sentry: minimum 1 + exclusiveMinimum 0.5 -> exclusiveMinimum 0.4 called breaking (it widens)",
  ],
  "RC-TOOL-sentry-silent-widening": [
    "tool-error",
    "sentry reports nothing for const object -> properties const (a widening)",
  ],
  "TE-oas30-exclusive-without-bound": [
    "tool-error",
    "In OAS 3.0, a boolean exclusiveMaximum/Minimum has no effect without maximum/minimum. asd correctly reports nothing; OpenAPITools, oasdiff and the fork report a change.",
  ],
  "TE-openapitools-missed-default": [
    "tool-error",
    "OpenAPITools reports the documents as identical, but a default value was added. asd's non-breaking add is correct.",
  ],
  "TE-openapitools-response-schema-added-incompatible": [
    "tool-error",
    "criteo reports an Error for a schema added to a response, which only narrows it. asd's non-breaking is correct.",
  ],
  "TE-optic-union-variance-inverted": [
    "tool-error",
    "optic's union-transition helper flags narrowing a response union or widening a request union as breaking, which inverts instance-set variance. asd, oasdiff and the fork report non-breaking; this is a client-codegen view, not wire compatibility.",
  ],
  "TE-single-branch-oneof-wrap": [
    "tool-error",
    "Wrapping or unwrapping a single-branch oneOf leaves the schema the same, so asd's 'none' is correct. criteo, libopenapi, OpenAPITools and oasdiff report a change.",
  ],
  "TE-uniqueItems-non-array": [
    "tool-error",
    "uniqueItems on type integer has no effect, so asd's annotation is correct. OpenAPITools and oasdiff classify it as a constraint.",
  ],
}
