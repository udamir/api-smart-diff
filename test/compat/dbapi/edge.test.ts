import { runCases } from "../../helpers/compat"
import { cases } from "./edge.cases"

runCases("dbapi", "edge", cases, import.meta.filename)
