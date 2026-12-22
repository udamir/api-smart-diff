// xuorig anicca (https://github.com/xuorig/anicca @ 16b09087, MIT): every comparing test of the tool, run
// on its original documents (test/resources/compat/originals/anicca.json, license in licenses/anicca.txt). The
// expectation is asd's output where it is correct per the specification; the case rationale names the review verdict
// and, for a convention or a wrong originating tool, the root cause (temp/case-matrix/REPORT.md sections 7 and 8).
// Verdicts: agree 15, convention 2.

import { runCases } from "../../helpers/compat"
import { originalCases } from "../../helpers/originals"

runCases("originals", "anicca", originalCases("anicca"), import.meta.filename)
