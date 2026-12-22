import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./graphql-directives.cases"

runCases("adopted", "graphql-directives", adopted("graphql-directives", cases), import.meta.filename)
