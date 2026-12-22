// fabsrc graphql-schema-diff (https://github.com/fabsrc/graphql-schema-diff @ 7e4d620e, MIT): every comparing test of the tool, run
// on its original documents (test/resources/compat/originals/graphql-schema-diff.json, license in licenses/graphql-schema-diff.txt). The
// expectation is asd's output where it is correct per the specification; the case rationale names the review verdict
// and, for a convention or a wrong originating tool, the root cause (temp/case-matrix/REPORT.md sections 7 and 8).
// Verdicts: agree 6, convention 1.

import { runCases } from "../../helpers/compat"
import { originalCases } from "../../helpers/originals"

runCases("originals", "graphql-schema-diff", originalCases("graphql-schema-diff"), import.meta.filename)
