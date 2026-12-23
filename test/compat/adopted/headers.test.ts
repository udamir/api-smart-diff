import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./headers.cases"

runCases("adopted", "headers", adopted("headers", cases), import.meta.filename)
