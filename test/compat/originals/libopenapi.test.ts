// pb33f libopenapi (https://github.com/pb33f/libopenapi @ 0987568b, MIT): every comparing test of the tool, run
// on its original documents (test/resources/compat/originals/libopenapi.json, license in licenses/libopenapi.txt). The
// expectation is asd's output where it is correct per the specification; the case rationale names the review verdict
// and, for a convention or a wrong originating tool, the root cause (temp/case-matrix/REPORT.md sections 7 and 8).
// Verdicts: agree 590, convention 81, harness-artifact 129, tool-error 23.
// ISSUE-460 (fixed): a change whose effect the finite value set of an enum / const in the same (allOf-merged) schema cancels is classified as a narrowing or widening: an enum value the type already rejects, a bound every enum value satisfies, an enum listing every value of a boolean / null type, an enum next to a const (22 cases, ORIG-LO-0064 .. ORIG-LO-0178: the 10 cases tagged with it promoted to `it`; 12 cases whose expectation was asd's output while the originating test asserts the effect `equivalent` (TestSchemaConstraintMasks, TestTypeUnionEvidence, TestSharedPropertyLocationsKeepIndependentConstraints, TestEnumMemberLocalConjunctionAndOuterGuard, TestOverlappingEnumMemberAtEachUse excluded / exclusive) corrected to the output the fix gives)
// pending owner decision (Q1, anyOf / oneOf narrowing whose effect a sibling branch may cover): ORIG-LO-0201, ORIG-LO-0203, ORIG-LO-0217 expect asd's current output

import { runCases } from "../../helpers/compat"
import { originalCases } from "../../helpers/originals"

runCases("originals", "libopenapi", originalCases("libopenapi"), import.meta.filename)
