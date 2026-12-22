import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./deprecation-lifecycle.cases"

runCases("adopted", "deprecation-lifecycle", adopted("deprecation-lifecycle", cases), import.meta.filename)
