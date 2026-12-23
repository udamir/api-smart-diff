import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./schemas.cases"

runCases("adopted", "schemas", adopted("schemas", cases), import.meta.filename)
