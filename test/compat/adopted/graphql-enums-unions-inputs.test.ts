import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./graphql-enums-unions-inputs.cases"

runCases("adopted", "graphql-enums-unions-inputs", adopted("graphql-enums-unions-inputs", cases), import.meta.filename)
