import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./extensions.cases"

runCases("adopted", "extensions", adopted("extensions", cases), import.meta.filename)
