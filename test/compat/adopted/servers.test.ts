import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./servers.cases"

runCases("adopted", "servers", adopted("servers", cases), import.meta.filename)
