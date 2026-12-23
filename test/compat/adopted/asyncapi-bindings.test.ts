import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./asyncapi-bindings.cases"

runCases("adopted", "asyncapi-bindings", adopted("asyncapi-bindings", cases), import.meta.filename)
