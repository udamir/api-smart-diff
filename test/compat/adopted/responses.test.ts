import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./responses.cases"

runCases("adopted", "responses", adopted("responses", cases), import.meta.filename)
