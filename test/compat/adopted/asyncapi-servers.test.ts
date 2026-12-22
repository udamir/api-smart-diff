import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./asyncapi-servers.cases"

runCases("adopted", "asyncapi-servers", adopted("asyncapi-servers", cases), import.meta.filename)
