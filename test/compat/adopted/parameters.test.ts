import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./parameters.cases"

runCases("adopted", "parameters", adopted("parameters", cases), import.meta.filename)
