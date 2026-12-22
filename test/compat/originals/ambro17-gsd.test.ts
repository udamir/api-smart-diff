// Ambro17 graphql-schema-diff (https://github.com/Ambro17/graphql-schema-diff @ 7d2aa1c1, GPL-3.0): every comparing test of the tool, run
// on its original documents (test/resources/compat/originals/ambro17-gsd.json, license in licenses/ambro17-gsd.txt). The
// expectation is asd's output where it is correct per the specification; the case rationale names the review verdict
// and, for a convention or a wrong originating tool, the root cause (temp/case-matrix/REPORT.md sections 7 and 8).
// Verdicts: agree 110, tool-error 3.

import { runCases } from "../../helpers/compat"
import { originalCases } from "../../helpers/originals"

runCases("originals", "ambro17-gsd", originalCases("ambro17-gsd"), import.meta.filename)
