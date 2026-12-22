import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./graphql-schema.cases"

runCases("adopted", "graphql-schema", adopted("graphql-schema", cases), import.meta.filename)
