// pb33f libasyncapi (https://github.com/pb33f/libasyncapi @ 176cafe3, MIT): every comparing test of the tool, run
// on its original documents (test/resources/compat/originals/libasyncapi.json, license in licenses/libasyncapi.txt). The
// expectation is asd's output where it is correct per the specification; the case rationale names the review verdict
// and, for a convention or a wrong originating tool, the root cause (temp/case-matrix/REPORT.md sections 7 and 8).
// Verdicts: agree 73, convention 21, harness-artifact 17, tool-error 1.

import { runCases } from "../../helpers/compat"
import { originalCases } from "../../helpers/originals"

runCases("originals", "libasyncapi", originalCases("libasyncapi"), import.meta.filename)
