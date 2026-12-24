import { runCases } from "../../helpers/compat"
import { cases } from "./review.cases"

runCases("dbapi", "review", cases, import.meta.filename)
