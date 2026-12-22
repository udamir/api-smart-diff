import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./jsonschema-structure.cases"

runCases("adopted", "jsonschema-structure", adopted("jsonschema-structure", cases), import.meta.filename)
