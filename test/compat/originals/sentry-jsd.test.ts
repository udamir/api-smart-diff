// getsentry json-schema-diff (https://github.com/getsentry/json-schema-diff @ b06e6f41, Apache-2.0): every comparing test of the tool, run
// on its original documents (test/resources/compat/originals/sentry-jsd.json, license in licenses/sentry-jsd.txt). The
// expectation is asd's output where it is correct per the specification; the case rationale names the review verdict
// and, for a convention or a wrong originating tool, the root cause (temp/case-matrix/REPORT.md sections 7 and 8).
// Verdicts: agree 75, asd-bug 3, convention 5, tool-error 2.
// pending owner decision (Q1, anyOf / oneOf narrowing whose effect a sibling branch may cover): ORIG-SJD-0006, ORIG-SJD-0007 expect asd's current output

import { runCases } from "../../helpers/compat"
import { originalCases } from "../../helpers/originals"

runCases("originals", "sentry-jsd", originalCases("sentry-jsd"), import.meta.filename)
