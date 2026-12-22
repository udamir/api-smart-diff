import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./info-tags-docs.cases"

runCases("adopted", "info-tags-docs", adopted("info-tags-docs", cases), import.meta.filename)
