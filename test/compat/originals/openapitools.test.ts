// OpenAPITools openapi-diff (https://github.com/OpenAPITools/openapi-diff @ 10f9a78c, Apache-2.0): every comparing test of the tool, run
// on its original documents (test/resources/compat/originals/openapitools.json, license in licenses/openapitools.txt). The
// expectation is asd's output where it is correct per the specification; the case rationale names the review verdict
// and, for a convention or a wrong originating tool, the root cause (temp/case-matrix/REPORT.md sections 7 and 8).
// Verdicts: agree 203, convention 30, harness-artifact 10, tool-error 5.
// ISSUE-456: an allOf wrapper around a $ref (with a title and a description) replaced by the bare $ref inside a recursive schema: the comparison unrolls the recursion and reports a removed type, removed properties and an added allOf five levels down; only the removed title and description are changes (ORIG-OAT-0068; `it.fails`, the expectation is the correct output)

import { runCases } from "../../helpers/compat"
import { originalCases } from "../../helpers/originals"

runCases("originals", "openapitools", originalCases("openapitools"), import.meta.filename)
