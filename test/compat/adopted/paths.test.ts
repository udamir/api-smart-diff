import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./paths.cases"

runCases("adopted", "paths", adopted("paths", cases), import.meta.filename)
