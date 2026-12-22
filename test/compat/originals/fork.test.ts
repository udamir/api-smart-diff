// Netcracker qubership-apihub-api-diff (the fork) (https://github.com/Netcracker/qubership-apihub-api-diff @ ce76b667, Apache-2.0): every comparing test of the tool, run
// on its original documents (test/resources/compat/originals/fork.json, license in licenses/fork.txt). The
// expectation is asd's output where it is correct per the specification; the case rationale names the review verdict
// and, for a convention or a wrong originating tool, the root cause (temp/case-matrix/REPORT.md sections 7 and 8).
// Verdicts: agree 4266, convention 62, harness-artifact 28, tool-error 15.
// ISSUE-457: a property inside the value of a specification extension of a schema's externalDocs or xml object, in a schema an operation uses, is unclassified instead of an annotation (POLICY-06; the same change one level up, the extension itself, is an annotation) (378 cases, ORIG-FRK-2462 .. ORIG-FRK-4313; `it.fails`, the expectation is the correct output)
// ISSUE-458: a change under a key the JSON Schema engine does not know (`defs`, or a document without a specification marker) is described by the key alone: no location, a weak description (4 cases, ORIG-FRK-0098 .. ORIG-FRK-0103; `it.fails`, the expectation is the correct output)
// pending owner decision (Q4, oneOf branches that reference two definitions whose contents are swapped): ORIG-FRK-0098, ORIG-FRK-0099, ORIG-FRK-0100 expect asd's current output

import { runCases } from "../../helpers/compat"
import { originalCases } from "../../helpers/originals"

runCases("originals", "fork", originalCases("fork"), import.meta.filename)
