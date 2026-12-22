import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./refs-components.cases"

runCases("adopted", "refs-components", adopted("refs-components", cases), import.meta.filename)
