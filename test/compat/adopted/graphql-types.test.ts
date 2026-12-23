import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./graphql-types.cases"

runCases("adopted", "graphql-types", adopted("graphql-types", cases), import.meta.filename)
