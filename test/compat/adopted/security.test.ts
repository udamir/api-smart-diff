import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./security.cases"

runCases("adopted", "security", adopted("security", cases), import.meta.filename)
