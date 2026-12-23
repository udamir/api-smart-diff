import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./links-examples.cases"

runCases("adopted", "links-examples", adopted("links-examples", cases), import.meta.filename)
