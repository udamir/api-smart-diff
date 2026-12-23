import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./combinators.cases"

runCases("adopted", "combinators", adopted("combinators", cases), import.meta.filename)
