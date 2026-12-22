// graphql-inspector (https://github.com/graphql-hive/graphql-inspector @ 2890a60a, MIT): every comparing test of the tool, run
// on its original documents (test/resources/compat/originals/graphql-inspector.json, license in licenses/graphql-inspector.txt). The
// expectation is asd's output where it is correct per the specification; the case rationale names the review verdict
// and, for a convention or a wrong originating tool, the root cause (temp/case-matrix/REPORT.md sections 7 and 8).
// Verdicts: agree 206, convention 5, harness-artifact 26, tool-error 2.

import { runCases } from "../../helpers/compat"
import { originalCases } from "../../helpers/originals"

runCases("originals", "graphql-inspector", originalCases("graphql-inspector"), import.meta.filename)
