import type { CompareOptions } from "../types"

/** Options of `compareDbApi`. */
export type DbApiCompareOptions = CompareOptions & {
  /**
   * Form of the declarations in `merged`: `"written"` (default) keeps each declaration as it is written in the after
   * document (compact forms stay compact, the change meta of a compact value is one entry on its parent);
   * `"normalized"` gives the expanded comparison form of every compared declaration.
   */
  merged?: "written" | "normalized"
}

/** A DBAPI document as the engine reads it: only the fields it relies on are typed. */
export type DbApiDocument = {
  dbapi?: string | number
  database?: string | { type?: string; language?: string; [key: string]: unknown }
  [key: string]: unknown
}
