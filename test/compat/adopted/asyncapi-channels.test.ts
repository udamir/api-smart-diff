import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./asyncapi-channels.cases"

runCases("adopted", "asyncapi-channels", adopted("asyncapi-channels", cases), import.meta.filename)
