// opticdev optic (https://github.com/opticdev/optic @ a7bf21eb, MIT): every comparing test of the tool, run
// on its original documents (test/resources/compat/originals/optic.json, license in licenses/optic.txt). The
// expectation is asd's output where it is correct per the specification; the case rationale names the review verdict
// and, for a convention or a wrong originating tool, the root cause (temp/case-matrix/REPORT.md sections 7 and 8).
// Verdicts: agree 119, convention 7, harness-artifact 6, tool-error 19.

import { runCases } from "../../helpers/compat"
import { originalCases } from "../../helpers/originals"

runCases("originals", "optic", originalCases("optic"), import.meta.filename)
