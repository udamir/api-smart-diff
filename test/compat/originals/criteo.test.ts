// criteo openapi-comparator (https://github.com/criteo/openapi-comparator @ f72c8f08, Apache-2.0): every comparing test of the tool, run
// on its original documents (test/resources/compat/originals/criteo.json, license in licenses/criteo.txt). The
// expectation is asd's output where it is correct per the specification; the case rationale names the review verdict
// and, for a convention or a wrong originating tool, the root cause (temp/case-matrix/REPORT.md sections 7 and 8).
// Verdicts: agree 46, convention 30, harness-artifact 3, tool-error 3.

import { runCases } from "../../helpers/compat"
import { originalCases } from "../../helpers/originals"

runCases("originals", "criteo", originalCases("criteo"), import.meta.filename)
