import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./callbacks-webhooks.cases"

runCases("adopted", "callbacks-webhooks", adopted("callbacks-webhooks", cases), import.meta.filename)
