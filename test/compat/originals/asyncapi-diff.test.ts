// @asyncapi/diff (https://github.com/asyncapi/diff @ 2b322bf5, Apache-2.0): every comparing test of the tool, run
// on its original documents (test/resources/compat/originals/asyncapi-diff.json, license in licenses/asyncapi-diff.txt). The
// expectation is asd's output where it is correct per the specification; the case rationale names the review verdict
// and, for a convention or a wrong originating tool, the root cause (temp/case-matrix/REPORT.md sections 7 and 8).
// Verdicts: agree 9, convention 1.
// ISSUE-458: a change under a key the JSON Schema engine does not know (`defs`, or a document without a specification marker) is described by the key alone: no location, a weak description (ORIG-AAD-0004; `it.fails`, the expectation is the correct output)

import { runCases } from "../../helpers/compat"
import { originalCases } from "../../helpers/originals"

runCases("originals", "asyncapi-diff", originalCases("asyncapi-diff"), import.meta.filename)
