import { adopted } from "../../helpers/adopted"
import { runCases } from "../../helpers/compat"
import { cases } from "./dbapi-ddl.cases"

// T-90: the fork's 58 DDL compatibility cases as DBAPI documents; the test id leads each title (`kanban trace`)
runCases(
  "adopted",
  "dbapi-ddl",
  adopted("dbapi-ddl", cases).map((c) => ({ ...c, title: `T-90 ${c.title}` })),
  import.meta.filename,
)
