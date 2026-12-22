import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./asyncapi-components.cases"

runCases("adopted", "asyncapi-components", adopted("asyncapi-components", cases), import.meta.filename)
