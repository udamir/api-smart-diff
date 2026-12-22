// graphql-js (https://github.com/graphql/graphql-js @ 8a3febf1, MIT): every comparing test of the tool, run
// on its original documents (test/resources/compat/originals/graphql-js.json, license in licenses/graphql-js.txt). The
// expectation is asd's output where it is correct per the specification; the case rationale names the review verdict
// and, for a convention or a wrong originating tool, the root cause (temp/case-matrix/REPORT.md sections 7 and 8).
// Verdicts: agree 57, harness-artifact 1.

import { runCases } from "../../helpers/compat"
import { originalCases } from "../../helpers/originals"

runCases("originals", "graphql-js", originalCases("graphql-js"), import.meta.filename)
