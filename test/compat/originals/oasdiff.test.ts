// oasdiff (https://github.com/oasdiff/oasdiff @ 3e72c90f, Apache-2.0): every comparing test of the tool, run
// on its original documents (test/resources/compat/originals/oasdiff.json, license in licenses/oasdiff.txt). The
// expectation is asd's output where it is correct per the specification; the case rationale names the review verdict
// and, for a convention or a wrong originating tool, the root cause (temp/case-matrix/REPORT.md sections 7 and 8).
// Verdicts: agree 768, asd-bug 1, convention 149, harness-artifact 87, tool-error 28.
// ISSUE-459: an inline schema replaced by a $ref to the schema that contains it (the change closes a recursion) is compared opaquely: the inline `type` is reported removed (breaking) and the `$ref` added (unclassified), the target is not compared (2 cases, ORIG-OD-0822 .. ORIG-OD-0823; `it.fails`, the expectation is the correct output)
// pending owner decision (Q2, request default changed or removed): ORIG-OD-0211, ORIG-OD-0212, ORIG-OD-0214, ORIG-OD-0215, ORIG-OD-0216, ORIG-OD-0217, ORIG-OD-0218 expect asd's current output
// pending owner decision (Q3, query parameter with a type list changed to a form-exploded array): ORIG-OD-0743 expect asd's current output

import { runCases } from "../../helpers/compat"
import { originalCases } from "../../helpers/originals"

runCases("originals", "oasdiff", originalCases("oasdiff"), import.meta.filename)
