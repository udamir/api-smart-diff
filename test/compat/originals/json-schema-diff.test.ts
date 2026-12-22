// Atlassian json-schema-diff (npm tarball @ npm, Apache-2.0): every comparing test of the tool, run
// on its original documents (test/resources/compat/originals/json-schema-diff.json, license in licenses/json-schema-diff.txt). The
// expectation is asd's output where it is correct per the specification; the case rationale names the review verdict
// and, for a convention or a wrong originating tool, the root cause (temp/case-matrix/REPORT.md sections 7 and 8).
// Verdicts: agree 259, convention 62, harness-artifact 1.

import { runCases } from "../../helpers/compat"
import { originalCases } from "../../helpers/originals"

runCases("originals", "json-schema-diff", originalCases("json-schema-diff"), import.meta.filename)
