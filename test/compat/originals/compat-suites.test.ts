// Netcracker qubership-apihub-compatibility-suites (https://github.com/Netcracker/qubership-apihub-compatibility-suites @ 9e5afb28, Apache-2.0): every comparing test of the tool, run
// on its original documents (test/resources/compat/originals/compat-suites.json, license in licenses/compat-suites.txt). The
// expectation is asd's output where it is correct per the specification; the case rationale names the review verdict
// and, for a convention or a wrong originating tool, the root cause (temp/case-matrix/REPORT.md sections 7 and 8).
// Verdicts: agree 999, convention 129, harness-artifact 38, tool-error 601.

import { runCases } from "../../helpers/compat"
import { originalCases } from "../../helpers/originals"

runCases("originals", "compat-suites", originalCases("compat-suites"), import.meta.filename)
