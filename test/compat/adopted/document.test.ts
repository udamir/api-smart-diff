import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./document.cases"

runCases("adopted", "document", adopted("document", cases), import.meta.filename)
