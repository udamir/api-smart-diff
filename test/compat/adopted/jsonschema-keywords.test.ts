import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./jsonschema-keywords.cases"

runCases("adopted", "jsonschema-keywords", adopted("jsonschema-keywords", cases), import.meta.filename)
