// pb33f openapi-changes (https://github.com/pb33f/openapi-changes @ 0bced19a, Apache-2.0): every comparing test of the tool, run
// on its original documents (test/resources/compat/originals/openapi-changes.json, license in licenses/openapi-changes.txt). The
// expectation is asd's output where it is correct per the specification; the case rationale names the review verdict
// and, for a convention or a wrong originating tool, the root cause (temp/case-matrix/REPORT.md sections 7 and 8).
// Verdicts: agree 16, convention 6.

import { runCases } from "../../helpers/compat"
import { originalCases } from "../../helpers/originals"

runCases("originals", "openapi-changes", originalCases("openapi-changes"), import.meta.filename)
