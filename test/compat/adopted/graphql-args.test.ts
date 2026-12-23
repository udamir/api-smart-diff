import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./graphql-args.cases"

runCases("adopted", "graphql-args", adopted("graphql-args", cases), import.meta.filename)
