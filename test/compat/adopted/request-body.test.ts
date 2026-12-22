import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./request-body.cases"

runCases("adopted", "request-body", adopted("request-body", cases), import.meta.filename)
