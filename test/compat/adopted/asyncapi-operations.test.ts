import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./asyncapi-operations.cases"

runCases("adopted", "asyncapi-operations", adopted("asyncapi-operations", cases), import.meta.filename)
