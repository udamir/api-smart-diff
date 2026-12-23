import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./operations.cases"

runCases("adopted", "operations", adopted("operations", cases), import.meta.filename)
