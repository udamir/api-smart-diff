import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./graphql-fields.cases"

runCases("adopted", "graphql-fields", adopted("graphql-fields", cases), import.meta.filename)
