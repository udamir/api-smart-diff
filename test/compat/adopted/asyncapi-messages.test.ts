import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./asyncapi-messages.cases"

runCases("adopted", "asyncapi-messages", adopted("asyncapi-messages", cases), import.meta.filename)
