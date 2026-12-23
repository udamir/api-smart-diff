import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./media-types.cases"

runCases("adopted", "media-types", adopted("media-types", cases), import.meta.filename)
