import { isPlainObject } from "../utils"
import { PROVIDER_GROUPS } from "./dbapi.const"

/**
 * How the after type of a pair relates to the before type (D-16, § Type model): `equal` after canonicalization;
 * `widen` same family, every old value fits; `narrow` same family, some old values do not fit; `shift` same family,
 * values convert with another meaning; `cross` another family; `unknown` unparseable, opaque or no model.
 */
export type TypeRelation = "equal" | "widen" | "narrow" | "shift" | "cross" | "unknown"

/**
 * A parsed type. `text` is the canonical spelling (equal texts are the same type; the rename finder compares it, D-14);
 * `family` decides `cross`; the other fields order the types inside a family.
 */
export interface ParsedType {
  readonly text: string
  readonly family: string
  readonly name: string
  // ordered size inside the family (bytes, length, precision); `Infinity` for unbounded
  readonly size?: number
  readonly scale?: number
  readonly signed?: boolean
  // enum labels (DBAPI enums, ClickHouse `Enum8`/`Enum16`) and their codes (ClickHouse)
  readonly labels?: readonly string[]
  readonly codes?: readonly number[]
  // elements of containers (arrays, maps, tuples) and the names of named tuple elements
  readonly items?: readonly (ParsedType | undefined)[]
  readonly fields?: readonly string[]
  // ClickHouse: time zone, value range in years, `Nullable` / `LowCardinality` wrappers (D-21)
  readonly zone?: string
  readonly range?: readonly [number, number]
  readonly nullable?: boolean
  readonly lowCardinality?: boolean
  // Redis value serialization
  readonly serialization?: Readonly<Record<string, unknown>>
}

/** The type model of a provider group (D-16). */
export interface TypeModel {
  /** Parses a type text or a structured descriptor (`{type, items}`, `{enum}`, `{storageType}`); `undefined` when unparseable. */
  parse(input: unknown): ParsedType | undefined
  /** The relation of a parsed pair. */
  relate(before: ParsedType, after: ParsedType): TypeRelation
  /** The relation of two type texts, cached per model (D-33); an unparseable text on either side is `unknown`. */
  relateText(before: string, after: string): TypeRelation
  /** The canonical text of a type text, or the text itself when it does not parse. */
  canonical(text: string): string
}

// ---------------------------------------------------------------------------------------------------------------
// shared helpers

const RANK: Record<TypeRelation, number> = { equal: 0, widen: 1, narrow: 2, shift: 3, unknown: 4, cross: 5 }

/** The most severe of relations (element-wise comparison of containers). */
const worstRelation = (relations: readonly TypeRelation[]): TypeRelation => {
  let worst: TypeRelation = "equal"
  for (const relation of relations) {
    if (RANK[relation] > RANK[worst]) {
      worst = relation
    }
  }
  return worst
}

const bySize = (b: number | undefined, a: number | undefined): TypeRelation => {
  const bs = b ?? Infinity
  const as = a ?? Infinity
  return bs === as ? "equal" : as > bs ? "widen" : "narrow"
}

// whitespace collapsed, no spaces inside or before brackets, none around commas (a space after `)` stays:
// `timestamp(3) with time zone`)
const squeeze = (text: string): string =>
  text
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\s*([([,=])\s*/g, "$1")
    .replace(/\s*([)\]])/g, "$1")

const balanced = (text: string): boolean => {
  let depth = 0
  let quote = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quote) {
      if (c === "\\") {
        i++
      } else if (c === "'") {
        quote = false
      }
    } else if (c === "'") {
      quote = true
    } else if (c === "(") {
      depth++
    } else if (c === ")" && --depth < 0) {
      return false
    }
  }
  return depth === 0 && !quote
}

const other = (text: string): ParsedType => ({ text, family: `other:${text}`, name: text })

/** An opaque type compared by its text only (a pointer to a declared composite type, an unknown name): `equal` or `unknown`. */
export const opaqueType = (text: string): ParsedType => other(text)

/** A DBAPI enum declaration (`{enum: [labels]}`, expanded): a string-valued type with a label set. */
const enumType = (labels: readonly unknown[]): ParsedType => {
  const list = labels.map(String)
  return {
    text: `enum(${list.map((label) => JSON.stringify(label)).join(",")})`,
    family: "enum",
    name: "enum",
    labels: list,
  }
}

const enumDescriptor = (input: unknown): ParsedType | undefined =>
  isPlainObject(input) && Array.isArray(input.enum) ? enumType(input.enum) : undefined

/** Labels: same list `equal`, same set reordered `shift`, a superset `widen`, otherwise `narrow`. */
const labelRelation = (b: readonly string[], a: readonly string[]): TypeRelation => {
  const after = new Set(a)
  if (!b.every((label) => after.has(label))) {
    return "narrow"
  }
  if (a.length > b.length) {
    return "widen"
  }
  return b.every((label, i) => label === a[i]) ? "equal" : "shift"
}

// caches of a model (D-33): parses and relations of type texts; bounded, cleared when full
const CACHE_LIMIT = 10_000

const withCaches = (
  parse: (input: unknown) => ParsedType | undefined,
  relate: (before: ParsedType, after: ParsedType) => TypeRelation,
): TypeModel => {
  const parsed = new Map<string, ParsedType | null>()
  const related = new Map<string, TypeRelation>()
  const parseText = (text: string): ParsedType | undefined => {
    let result = parsed.get(text)
    if (result === undefined) {
      if (parsed.size >= CACHE_LIMIT) {
        parsed.clear()
      }
      result = parse(text) ?? null
      parsed.set(text, result)
    }
    return result ?? undefined
  }
  return {
    parse: (input) => (typeof input === "string" ? parseText(input) : parse(input)),
    relate,
    relateText: (before, after) => {
      const key = `${before}\u0000${after}`
      let result = related.get(key)
      if (result === undefined) {
        const b = parseText(before)
        const a = parseText(after)
        result = b && a ? relate(b, a) : before === after ? "equal" : "unknown"
        if (related.size >= CACHE_LIMIT) {
          related.clear()
        }
        related.set(key, result)
      }
      return result
    },
    canonical: (text) => parseText(text)?.text ?? text,
  }
}

// a descriptor map: its enum, or its `type` text
const descriptorType = (input: unknown, parseText: (text: string) => ParsedType | undefined) => {
  if (typeof input === "string") {
    return parseText(input)
  }
  const labels = enumDescriptor(input)
  if (labels) {
    return labels
  }
  return isPlainObject(input) && typeof input.type === "string" ? parseText(input.type) : undefined
}

// ---------------------------------------------------------------------------------------------------------------
// generic model: equal canonical text or `unknown` (D-16)

const GENERIC_NAME = /^[a-z_][\w$ .]*(\(.*\))?(\[\d*\])*$/

const parseGeneric = (text: string): ParsedType | undefined => {
  const canonical = squeeze(text).toLowerCase()
  return canonical && balanced(canonical) && GENERIC_NAME.test(canonical) ? other(canonical) : undefined
}

const relateGeneric = (b: ParsedType, a: ParsedType): TypeRelation => {
  if (b.family === "enum" && a.family === "enum") {
    return labelRelation(b.labels ?? [], a.labels ?? [])
  }
  return b.text === a.text ? "equal" : "unknown"
}

// ---------------------------------------------------------------------------------------------------------------
// PostgreSQL (canonical names and families as in the fork's `typeMapper.ts`; `timestamptz` and `timetz` distinct, D-03)

const PG_INTEGERS: Record<string, [string, number]> = {
  smallint: ["smallint", 2],
  int2: ["smallint", 2],
  smallserial: ["smallint", 2],
  serial2: ["smallint", 2],
  integer: ["integer", 4],
  int: ["integer", 4],
  int4: ["integer", 4],
  serial: ["integer", 4],
  serial4: ["integer", 4],
  bigint: ["bigint", 8],
  int8: ["bigint", 8],
  bigserial: ["bigint", 8],
  serial8: ["bigint", 8],
}

// one family each (json and jsonb share one, a change between them is a shift)
const PG_SINGLE: Record<string, [string, string]> = {
  boolean: ["boolean", "boolean"],
  bool: ["boolean", "boolean"],
  date: ["date", "date"],
  uuid: ["uuid", "uuid"],
  bytea: ["bytea", "bytea"],
  json: ["json", "json"],
  jsonb: ["jsonb", "json"],
}

// `timestamp`, `time`, `interval` without a precision hold microseconds (6)
const PG_DEFAULT_PRECISION = 6

const pgTime = (text: string): ParsedType | undefined => {
  const match =
    /^(timestamp|time)(?:\((\d+)\))?(?: (with|without) time zone)?$|^(timestamptz|timetz)(?:\((\d+)\))?$/.exec(text)
  if (!match) {
    return
  }
  const zoned = match[4] !== undefined || match[3] === "with"
  const base = (match[1] ?? match[4]).replace(/tz$/, "")
  const name = `${base}${zoned ? "tz" : ""}`
  const precision = Number(match[2] ?? match[5] ?? PG_DEFAULT_PRECISION)
  return {
    text: precision === PG_DEFAULT_PRECISION ? name : `${name}(${precision})`,
    family: name,
    name,
    size: precision,
  }
}

const pgArgs = (args: string | undefined): number[] | undefined =>
  args === undefined ? undefined : args.split(",").map((arg) => Number(arg))

const pgString = (name: string, size: number): ParsedType => {
  const unbounded = size === Infinity
  return { text: unbounded ? name : `${name}(${size})`, family: "string", name, size }
}

const pgBase = (text: string): ParsedType | undefined => {
  const time = pgTime(text)
  if (time) {
    return time
  }
  const match = /^([a-z_][\w$ .]*?)(?:\((\d+(?:,-?\d+)?)\))?$/.exec(text)
  if (!match) {
    return /^[a-z_][\w$ .]*\(.*\)$/.test(text) ? other(text) : undefined
  }
  const name = match[1]
  const args = pgArgs(match[2])
  if (name in PG_INTEGERS && !args) {
    const [canonical, size] = PG_INTEGERS[name]
    return { text: canonical, family: "integer", name: canonical, size }
  }
  if (name in PG_SINGLE && !args) {
    const [canonical, family] = PG_SINGLE[name]
    return { text: canonical, family, name: canonical }
  }
  switch (name) {
    case "numeric":
    case "decimal": {
      if (!args) {
        return { text: "numeric", family: "numeric", name: "numeric", size: Infinity, scale: 0 }
      }
      const [precision, scale = 0] = args
      return { text: `numeric(${precision},${scale})`, family: "numeric", name: "numeric", size: precision, scale }
    }
    case "real":
    case "float4":
      return args ? undefined : { text: "real", family: "float", name: "real", size: 4 }
    case "double precision":
    case "float8":
      return args ? undefined : { text: "double precision", family: "float", name: "double precision", size: 8 }
    case "float": {
      // float(1..24) is real, float(25..53) and bare float double precision
      const size = args && args[0] <= 24 ? 4 : 8
      const canonical = size === 4 ? "real" : "double precision"
      return { text: canonical, family: "float", name: canonical, size }
    }
    case "text":
      return args ? undefined : pgString("text", Infinity)
    case "varchar":
    case "character varying":
      return pgString("varchar", args ? args[0] : Infinity)
    // `char` / `character` without a length is `char(1)`; `bpchar` without a length accepts any length
    case "char":
    case "character":
      return pgString("char", args ? args[0] : 1)
    case "bpchar":
      return pgString("char", args ? args[0] : Infinity)
    case "interval": {
      // fractional-second precision, 6 when not written (like `timestamp(p)`)
      const precision = args ? args[0] : PG_DEFAULT_PRECISION
      return args && args.length > 1
        ? undefined
        : {
            text: precision === PG_DEFAULT_PRECISION ? "interval" : `interval(${precision})`,
            family: "interval",
            name: "interval",
            size: precision,
          }
    }
    default:
      return other(match[2] === undefined ? name : `${name}(${match[2]})`)
  }
}

const parsePgText = (input: string): ParsedType | undefined => {
  let text = squeeze(input).toLowerCase()
  if (!text || !balanced(text)) {
    return
  }
  text = text.replace(/^pg_catalog\./, "")
  // the declared array dimensions do not change behaviour: any `[]` suffix (or `array`) is one array level; the
  // suffix is stripped from the end in one pass (linear in the text length)
  let end = text.length
  let array = false
  while (end > 0 && text[end - 1] === "]") {
    const open = text.lastIndexOf("[", end - 2)
    if (open < 0 || !/^\d*$/.test(text.slice(open + 1, end - 1))) {
      return
    }
    end = open
    array = true
  }
  if (text.slice(0, end).endsWith(" array")) {
    end -= " array".length
    array = true
  }
  if (array) {
    const element = pgBase(text.slice(0, end).replace(/^pg_catalog\./, ""))
    return element && { text: `${element.text}[]`, family: "array", name: "array", items: [element] }
  }
  return pgBase(text)
}

const parsePg = (input: unknown): ParsedType | undefined => descriptorType(input, parsePgText)

const pgStringRelation = (b: ParsedType, a: ParsedType): TypeRelation => {
  const bEnum = b.family === "enum"
  const aEnum = a.family === "enum"
  if (bEnum && aEnum) {
    return labelRelation(b.labels ?? [], a.labels ?? [])
  }
  // blank padding: char reads differently from varchar, text and enum labels
  if ((b.name === "char") !== (a.name === "char")) {
    return "shift"
  }
  if (bEnum) {
    const longest = Math.max(0, ...(b.labels ?? []).map((label) => label.length))
    return longest <= (a.size ?? Infinity) ? "widen" : "narrow"
  }
  if (aEnum) {
    return "narrow"
  }
  const relation = bySize(b.size, a.size)
  // `varchar` without a length and `text` hold the same values
  return relation === "equal" && b.name !== a.name ? "equal" : relation
}

const relatePg = (b: ParsedType, a: ParsedType): TypeRelation => {
  const stringLike = (t: ParsedType) => t.family === "string" || t.family === "enum"
  if (stringLike(b) && stringLike(a)) {
    return pgStringRelation(b, a)
  }
  if (b.family !== a.family) {
    return b.family.startsWith("other:") || a.family.startsWith("other:") ? "unknown" : "cross"
  }
  switch (b.family) {
    case "array": {
      const [be] = b.items ?? []
      const [ae] = a.items ?? []
      return be && ae ? relatePg(be, ae) : "unknown"
    }
    case "numeric": {
      if (b.size === a.size && b.scale === a.scale) {
        return "equal"
      }
      if (a.size === Infinity) {
        return "widen"
      }
      if (b.size === Infinity) {
        return "narrow"
      }
      const bs = b.scale ?? 0
      const as = a.scale ?? 0
      return (a.size ?? 0) - as >= (b.size ?? 0) - bs && as >= bs ? "widen" : "narrow"
    }
    case "json":
      return b.name === a.name ? "equal" : "shift"
    default:
      return b.size !== undefined || a.size !== undefined
        ? bySize(b.size, a.size)
        : b.text === a.text
          ? "equal"
          : "unknown"
  }
}

// ---------------------------------------------------------------------------------------------------------------
// ClickHouse (https://clickhouse.com/docs/sql-reference/data-types/; rows and sources in the implementation report)

type ChToken = { kind: "word" | "number" | "string" | "punct"; value: string }

const tokenizeCh = (text: string): ChToken[] | undefined => {
  const tokens: ChToken[] = []
  let i = 0
  while (i < text.length) {
    const c = text[i]
    if (/\s/.test(c)) {
      i++
    } else if (c === "'") {
      let value = ""
      i++
      while (i < text.length && text[i] !== "'") {
        if (text[i] === "\\") {
          i++
        }
        value += text[i++]
      }
      if (i >= text.length) {
        return
      }
      i++
      tokens.push({ kind: "string", value })
    } else if ("(),=".includes(c)) {
      tokens.push({ kind: "punct", value: c })
      i++
    } else {
      const match = /^-?\d+|^[A-Za-z_][\w.]*/.exec(text.slice(i))
      if (!match) {
        return
      }
      tokens.push({ kind: /^-?\d/.test(match[0]) ? "number" : "word", value: match[0] })
      i += match[0].length
    }
  }
  return tokens
}

// a parsed ClickHouse expression: a name with optional arguments (types, numbers, strings, enum entries)
type ChArg = { type: ChNode; field?: string } | { number: number } | { string: string; code?: number }
interface ChNode {
  name: string
  args?: ChArg[]
}

// the ClickHouse name tables, built on first use (no module-level work when the engine is not used)
interface ChTables {
  // SQL aliases (case-insensitive) of the integer, float, string and bool types
  aliases: Record<string, string>
  // canonical spellings of the type names (ClickHouse names are matched case-insensitively here, D-16)
  names: Record<string, string>
}

let chTablesCache: ChTables | undefined

const chTables = (): ChTables => (chTablesCache ??= buildChTables())

const buildChTables = (): ChTables => {
  const CH_ALIASES: Record<string, string> = {}
  const alias = (target: string, names: string) => {
    for (const name of names.split(",")) {
      CH_ALIASES[name.trim().toLowerCase()] = target
    }
  }
  alias("Int8", "TINYINT, INT1, BYTE, TINYINT SIGNED, INT1 SIGNED")
  alias("Int16", "SMALLINT, SMALLINT SIGNED")
  alias("Int32", "INT, INTEGER, MEDIUMINT, MEDIUMINT SIGNED, INT SIGNED, INTEGER SIGNED")
  alias("Int64", "BIGINT, SIGNED, BIGINT SIGNED")
  alias("UInt8", "TINYINT UNSIGNED, INT1 UNSIGNED")
  alias("UInt16", "SMALLINT UNSIGNED, YEAR")
  alias("UInt32", "MEDIUMINT UNSIGNED, INT UNSIGNED, INTEGER UNSIGNED")
  alias("UInt64", "UNSIGNED, BIGINT UNSIGNED, BIT, SET")
  alias("Float32", "FLOAT, REAL, SINGLE")
  alias("Float64", "DOUBLE, DOUBLE PRECISION")
  alias(
    "String",
    "LONGTEXT, MEDIUMTEXT, TINYTEXT, TEXT, LONGBLOB, MEDIUMBLOB, TINYBLOB, BLOB, VARCHAR, CHAR, CHAR LARGE OBJECT, CHAR VARYING, CHARACTER LARGE OBJECT, CHARACTER VARYING, NCHAR LARGE OBJECT, NCHAR VARYING, NATIONAL CHARACTER LARGE OBJECT, NATIONAL CHARACTER VARYING, NATIONAL CHAR VARYING, NATIONAL CHARACTER, NATIONAL CHAR, BINARY LARGE OBJECT, BINARY VARYING",
  )
  alias("Bool", "BOOL")

  const CH_NAMES: Record<string, string> = {}
  for (const name of [
    "String",
    "FixedString",
    "Float32",
    "Float64",
    "Decimal",
    "Decimal32",
    "Decimal64",
    "Decimal128",
    "Decimal256",
    "Bool",
    "Date",
    "Date32",
    "DateTime",
    "DateTime64",
    "Enum8",
    "Enum16",
    "Enum",
    "UUID",
    "IPv4",
    "IPv6",
    "Array",
    "Map",
    "Tuple",
    "Nested",
    "Nullable",
    "LowCardinality",
  ]) {
    CH_NAMES[name.toLowerCase()] = name
  }
  for (const bits of [8, 16, 32, 64, 128, 256]) {
    CH_NAMES[`int${bits}`] = `Int${bits}`
    CH_NAMES[`uint${bits}`] = `UInt${bits}`
  }
  return { aliases: CH_ALIASES, names: CH_NAMES }
}

const chName = (words: string[]): string => {
  const joined = words.join(" ").toLowerCase()
  const { aliases, names } = chTables()
  return aliases[joined] ?? names[joined] ?? words.join(" ")
}

const parseChTokens = (tokens: ChToken[]): ChNode | undefined => {
  let pos = 0
  const peek = () => tokens[pos]
  const isPunct = (value: string) => peek()?.kind === "punct" && peek()?.value === value

  const node = (): ChNode | undefined => {
    const words: string[] = []
    while (peek()?.kind === "word") {
      words.push(tokens[pos++].value)
    }
    if (!words.length) {
      return
    }
    const result: ChNode = { name: chName(words) }
    if (isPunct("(")) {
      pos++
      result.args = []
      if (isPunct(")")) {
        pos++
        return result
      }
      for (;;) {
        const value = arg()
        if (!value) {
          return
        }
        result.args.push(value)
        if (isPunct(",")) {
          pos++
        } else if (isPunct(")")) {
          pos++
          return result
        } else {
          return
        }
      }
    }
    return result
  }

  const arg = (): ChArg | undefined => {
    const token = peek()
    if (!token) {
      return
    }
    if (token.kind === "number") {
      pos++
      return { number: Number(token.value) }
    }
    if (token.kind === "string") {
      pos++
      if (isPunct("=")) {
        pos++
        const code = peek()
        if (code?.kind !== "number") {
          return
        }
        pos++
        return { string: token.value, code: Number(code.value) }
      }
      return { string: token.value }
    }
    // a named tuple element (`a Int32`): a first word that is not part of a known multi-word name
    const start = pos
    const words: string[] = []
    while (tokens[pos]?.kind === "word") {
      words.push(tokens[pos++].value)
    }
    pos = start
    if (words.length >= 2) {
      const lower = words.join(" ").toLowerCase()
      if (!(lower in chTables().aliases)) {
        const field = tokens[pos++].value
        const type = node()
        return type && { type, field }
      }
    }
    const type = node()
    return type && { type }
  }

  const root = node()
  return root && pos === tokens.length ? root : undefined
}

const DECIMAL_PRECISION: Record<string, number> = { Decimal32: 9, Decimal64: 18, Decimal128: 38, Decimal256: 76 }
// value ranges in years: DateTime from 1970 to 2106; DateTime64 to precision 7 from 0000 to 9999, precision 8 to about
// 4892, precision 9 from 1677 to 2262; Date from 1970 to 2149; Date32 from 0000 to 9999
const dateTime64Range = (precision: number): [number, number] =>
  precision <= 7 ? [0, 9999] : precision === 8 ? [0, 4892] : [1677, 2262]

const typeArgs = (node: ChNode): (ChNode | undefined)[] =>
  (node.args ?? []).map((arg) => ("type" in arg ? arg.type : undefined))
const numberArgs = (node: ChNode): number[] => (node.args ?? []).flatMap((arg) => ("number" in arg ? [arg.number] : []))
const stringArgs = (node: ChNode): string[] => (node.args ?? []).flatMap((arg) => ("string" in arg ? [arg.string] : []))

const quote = (value: string) => `'${value.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`

const chType = (node: ChNode): ParsedType | undefined => {
  const { name } = node
  const integer = /^(U?)Int(\d+)$/.exec(name)
  if (integer && !node.args) {
    return { text: name, family: "integer", name, size: Number(integer[2]), signed: integer[1] === "" }
  }
  switch (name) {
    case "Nullable":
    case "LowCardinality": {
      const [inner] = typeArgs(node)
      const type = inner && chType(inner)
      if (!type || node.args?.length !== 1) {
        return
      }
      return {
        ...type,
        text: `${name}(${type.text})`,
        nullable: name === "Nullable" || type.nullable,
        lowCardinality: name === "LowCardinality" || type.lowCardinality,
      }
    }
    case "Float32":
    case "Float64":
      return { text: name, family: "float", name, size: name === "Float32" ? 4 : 8 }
    case "Decimal":
    case "Decimal32":
    case "Decimal64":
    case "Decimal128":
    case "Decimal256": {
      const args = numberArgs(node)
      // Decimal is Decimal(10, 0), Decimal(P) is Decimal(P, 0); DecimalN(S) is Decimal(P of N, S)
      const precision = name === "Decimal" ? (args[0] ?? 10) : DECIMAL_PRECISION[name]
      const scale = name === "Decimal" ? (args[1] ?? 0) : (args[0] ?? 0)
      return { text: `Decimal(${precision},${scale})`, family: "decimal", name: "Decimal", size: precision, scale }
    }
    case "String":
      return { text: "String", family: "string", name, size: Infinity }
    case "FixedString": {
      const [length] = numberArgs(node)
      return length === undefined ? undefined : { text: `FixedString(${length})`, family: "string", name, size: length }
    }
    case "Date":
      return { text: name, family: "date", name, range: [1970, 2149] }
    case "Date32":
      return { text: name, family: "date", name, range: [0, 9999] }
    case "DateTime":
    case "DateTime64": {
      const [zone] = stringArgs(node)
      const precision = name === "DateTime" ? 0 : (numberArgs(node)[0] ?? 3)
      const range: [number, number] = name === "DateTime" ? [1970, 2106] : dateTime64Range(precision)
      const canonical = name === "DateTime" ? "DateTime" : `DateTime64(${precision}`
      const text =
        name === "DateTime"
          ? `DateTime${zone !== undefined ? `(${quote(zone)})` : ""}`
          : `${canonical}${zone !== undefined ? `,${quote(zone)}` : ""})`
      return { text, family: "datetime", name, size: precision, range, zone }
    }
    case "Enum":
    case "Enum8":
    case "Enum16": {
      const labels: string[] = []
      const codes: number[] = []
      let next = 1
      for (const arg of node.args ?? []) {
        if (!("string" in arg)) {
          return
        }
        const code = arg.code ?? next
        labels.push(arg.string)
        codes.push(code)
        next = code + 1
      }
      const kind = name === "Enum" ? (codes.every((code) => code >= -128 && code <= 127) ? "Enum8" : "Enum16") : name
      const entries = labels.map((label, i) => `${quote(label)}=${codes[i]}`).join(",")
      return { text: `${kind}(${entries})`, family: "enum", name: kind, labels, codes, size: kind === "Enum8" ? 8 : 16 }
    }
    case "Array":
    case "Map":
    case "Tuple":
    case "Nested": {
      const args = node.args ?? []
      const items = typeArgs(node).map((item) => item && chType(item))
      if (!args.length || items.some((item) => !item) || (name === "Array" && items.length !== 1)) {
        return
      }
      if (name === "Map" && items.length !== 2) {
        return
      }
      const fields = args.map((arg) => ("field" in arg && arg.field !== undefined ? arg.field : ""))
      const named = fields.some(Boolean)
      const inner = items.map((item, i) => `${named ? `${fields[i]} ` : ""}${item?.text}`).join(",")
      return {
        text: `${name}(${inner})`,
        family: name.toLowerCase(),
        name,
        items,
        fields: named ? fields : undefined,
      }
    }
    case "Bool":
    case "UUID":
    case "IPv4":
    case "IPv6":
      return node.args ? undefined : { text: name, family: name.toLowerCase(), name }
    default: {
      const text = squeeze(nodeText(node))
      return other(text)
    }
  }
}

const nodeText = (node: ChNode): string => {
  if (!node.args) {
    return node.name
  }
  const args = node.args.map((arg) => {
    if ("type" in arg) {
      return `${arg.field !== undefined ? `${arg.field} ` : ""}${nodeText(arg.type)}`
    }
    if ("number" in arg) {
      return String(arg.number)
    }
    return arg.code !== undefined ? `${quote(arg.string)}=${arg.code}` : quote(arg.string)
  })
  return `${node.name}(${args.join(",")})`
}

const parseChText = (input: string): ParsedType | undefined => {
  const tokens = tokenizeCh(input)
  const node = tokens && parseChTokens(tokens)
  return node && chType(node)
}

const parseCh = (input: unknown): ParsedType | undefined => descriptorType(input, parseChText)

const relateCh = (b: ParsedType, a: ParsedType): TypeRelation => {
  if (b.family !== a.family) {
    return b.family.startsWith("other:") || a.family.startsWith("other:") ? "unknown" : "cross"
  }
  switch (b.family) {
    case "integer": {
      const bs = b.size ?? 0
      const as = a.size ?? 0
      if (b.signed === a.signed) {
        return bySize(bs, as)
      }
      // unsigned to a wider signed type keeps every value; any change that drops negatives or bits narrows
      return !b.signed && a.signed && as > bs ? "widen" : "narrow"
    }
    case "decimal": {
      if (b.size === a.size && b.scale === a.scale) {
        return "equal"
      }
      const bs = b.scale ?? 0
      const as = a.scale ?? 0
      return (a.size ?? 0) - as >= (b.size ?? 0) - bs && as >= bs ? "widen" : "narrow"
    }
    case "date":
    case "datetime": {
      const [bMin, bMax] = b.range ?? [0, 0]
      const [aMin, aMax] = a.range ?? [0, 0]
      const covers = aMin <= bMin && aMax >= bMax
      const finer = (a.size ?? 0) >= (b.size ?? 0)
      const same = aMin === bMin && aMax === bMax && a.size === b.size
      const relation: TypeRelation = same ? "equal" : covers && finer ? "widen" : "narrow"
      // the time zone changes how values are read as text (the stored instant stays)
      return b.zone !== a.zone ? worstRelation([relation, "shift"]) : relation
    }
    case "enum": {
      const after = new Map((a.labels ?? []).map((label, i) => [label, a.codes?.[i]]))
      const bLabels = b.labels ?? []
      if (bLabels.some((label, i) => after.has(label) && after.get(label) !== b.codes?.[i])) {
        return "shift"
      }
      if (!bLabels.every((label) => after.has(label))) {
        return "narrow"
      }
      return (a.labels ?? []).length > bLabels.length ? "widen" : bySize(b.size, a.size)
    }
    case "array":
    case "map":
    case "tuple":
    case "nested": {
      const bItems = b.items ?? []
      const aItems = a.items ?? []
      if (bItems.length !== aItems.length || (b.fields ?? []).join() !== (a.fields ?? []).join()) {
        return "cross"
      }
      return worstRelation(bItems.map((item, i) => (item && aItems[i] ? relateCh(item, aItems[i]) : "unknown")))
    }
    default:
      return b.size !== undefined || a.size !== undefined
        ? bySize(b.size, a.size)
        : b.text === a.text
          ? "equal"
          : "unknown"
  }
}

/** ClickHouse wrapper changes of a pair (D-21), at the top level and inside containers (`Array(Nullable(T))`). */
interface WrapperChanges {
  // `Nullable` removed / added at the top level
  topNullableRemoved: boolean
  topNullableAdded: boolean
  // `Nullable` removed / added inside a container (element, map key or value, tuple element)
  nestedNullableRemoved: boolean
  nestedNullableAdded: boolean
  // `LowCardinality` added or removed at any level
  lowCardinality: boolean
}

/**
 * The `Nullable` and `LowCardinality` changes of a pair, at every nesting level where the two types have the same
 * container shape (items compared by position; a container kind change is a `cross` anyway).
 */
export const wrapperChanges = (before: ParsedType, after: ParsedType): WrapperChanges => {
  const changes: WrapperChanges = {
    topNullableRemoved: false,
    topNullableAdded: false,
    nestedNullableRemoved: false,
    nestedNullableAdded: false,
    lowCardinality: false,
  }
  const visit = (b: ParsedType, a: ParsedType, top: boolean) => {
    if (!!b.nullable !== !!a.nullable) {
      const removed = !!b.nullable
      if (top) {
        changes[removed ? "topNullableRemoved" : "topNullableAdded"] = true
      } else {
        changes[removed ? "nestedNullableRemoved" : "nestedNullableAdded"] = true
      }
    }
    if (!!b.lowCardinality !== !!a.lowCardinality) {
      changes.lowCardinality = true
    }
    const bItems = b.items ?? []
    const aItems = a.items ?? []
    if (b.family === a.family && bItems.length === aItems.length) {
      for (let i = 0; i < bItems.length; i++) {
        const bi = bItems[i]
        const ai = aItems[i]
        if (bi && ai) {
          visit(bi, ai, false)
        }
      }
    }
  }
  visit(before, after, true)
  return changes
}

// ---------------------------------------------------------------------------------------------------------------
// MongoDB (BSON type aliases, https://www.mongodb.com/docs/manual/reference/bson-types/; D-24)

// the BSON type names by their lower-case spelling, built on first use
let bsonTypesCache: Record<string, [string, number?]> | undefined

const bsonTypes = (): Record<string, [string, number?]> => {
  if (!bsonTypesCache) {
    const BSON_TYPES: Record<string, [string, number?]> = {}
    for (const name of [
      "double",
      "string",
      "object",
      "array",
      "binData",
      "undefined",
      "objectId",
      "bool",
      "date",
      "null",
      "regex",
      "dbPointer",
      "javascript",
      "symbol",
      "javascriptWithScope",
      "int",
      "timestamp",
      "long",
      "decimal",
      "minKey",
      "maxKey",
      "number",
    ]) {
      BSON_TYPES[name.toLowerCase()] = [name]
    }
    bsonTypesCache = BSON_TYPES
  }
  return bsonTypesCache
}
const BSON_FAMILY: Record<string, [string, number?]> = {
  int: ["integer", 4],
  long: ["integer", 8],
  double: ["double"],
  decimal: ["decimal"],
}
const NUMBER_MEMBERS = /*#__PURE__*/ new Set(["int", "long", "double", "decimal"])

const parseBsonText = (input: string): ParsedType | undefined => {
  const text = input.trim()
  if (!text) {
    return
  }
  const known = bsonTypes()[text.toLowerCase()]
  if (!known) {
    return parseGeneric(text)
  }
  const [name] = known
  const [family, size] = BSON_FAMILY[name] ?? [name]
  return { text: name, family, name, size }
}

const parseMongo = (input: unknown): ParsedType | undefined => {
  if (isPlainObject(input) && typeof input.type === "string") {
    const type = parseBsonText(input.type)
    if (type?.name === "array") {
      const items = input.items === undefined ? undefined : parseMongo(input.items)
      return { ...type, text: `array<${items?.text ?? ""}>`, items: [items] }
    }
    return type
  }
  return descriptorType(input, parseBsonText)
}

const relateMongo = (b: ParsedType, a: ParsedType): TypeRelation => {
  if (b.name === "number" || a.name === "number") {
    if (b.name === a.name) {
      return "equal"
    }
    // `number` is the union of int, long, double and decimal ($type alias)
    if (a.name === "number" && NUMBER_MEMBERS.has(b.name)) {
      return "widen"
    }
    return b.name === "number" && NUMBER_MEMBERS.has(a.name) ? "narrow" : "cross"
  }
  if (b.family !== a.family) {
    return b.family.startsWith("other:") || a.family.startsWith("other:") ? "unknown" : "cross"
  }
  if (b.name === "array") {
    const [bi] = b.items ?? []
    const [ai] = a.items ?? []
    return bi && ai ? relateMongo(bi, ai) : bi === ai ? "equal" : "unknown"
  }
  if (b.family === "enum") {
    return labelRelation(b.labels ?? [], a.labels ?? [])
  }
  return b.size !== undefined && a.size !== undefined ? bySize(b.size, a.size) : b.text === a.text ? "equal" : "unknown"
}

// ---------------------------------------------------------------------------------------------------------------
// Redis: a key pattern's `storageType` is identity; `bytes` values compare by `serialization` (D-16, D-17)

const SERIALIZATION_KEYS = ["encoding", "format", "precision"] as const

const parseRedis = (input: unknown): ParsedType | undefined => {
  if (typeof input === "string") {
    const text = input.trim().toLowerCase()
    return text ? { text, family: "value", name: text } : undefined
  }
  if (!isPlainObject(input)) {
    return
  }
  if (typeof input.storageType === "string") {
    const name = input.storageType.trim().toLowerCase()
    return { text: `storage:${name}`, family: "storage", name }
  }
  const labels = enumDescriptor(input)
  if (labels) {
    return labels
  }
  const name = typeof input.type === "string" ? input.type.trim().toLowerCase() : "bytes"
  const serialization: Record<string, unknown> = {}
  if (isPlainObject(input.serialization)) {
    for (const key of SERIALIZATION_KEYS) {
      if (input.serialization[key] !== undefined) {
        serialization[key] = input.serialization[key]
      }
    }
  }
  const parts = SERIALIZATION_KEYS.filter((key) => key in serialization).map(
    (key) => `${key}=${String(serialization[key])}`,
  )
  return { text: parts.length ? `${name}(${parts.join(",")})` : name, family: "value", name, serialization }
}

const relateRedis = (b: ParsedType, a: ParsedType): TypeRelation => {
  if (b.family !== a.family || b.name !== a.name) {
    return "cross"
  }
  if (b.family === "enum") {
    return labelRelation(b.labels ?? [], a.labels ?? [])
  }
  const bs = b.serialization ?? {}
  const as = a.serialization ?? {}
  const relations: TypeRelation[] = []
  for (const key of SERIALIZATION_KEYS) {
    const bv = bs[key]
    const av = as[key]
    if (bv === av) {
      continue
    }
    if (bv === undefined || av === undefined) {
      // declared on one side only: the stored representation cannot be judged
      relations.push("unknown")
    } else if (key === "precision" && typeof bv === "number" && typeof av === "number") {
      relations.push(bySize(bv, av))
    } else {
      relations.push(key === "precision" ? "unknown" : "cross")
    }
  }
  return worstRelation(relations)
}

// ---------------------------------------------------------------------------------------------------------------

const MODELS: Record<string, () => TypeModel> = {
  postgresql: () => withCaches(parsePg, relatePg),
  clickhouse: () => withCaches(parseCh, relateCh),
  mongodb: () => withCaches(parseMongo, relateMongo),
  redis: () => withCaches(parseRedis, relateRedis),
}
const GENERIC = "generic"
const built = new Map<string, TypeModel>()

/**
 * The type model of a provider (D-16): PostgreSQL (also Supabase, TimescaleDB), ClickHouse, MongoDB, Redis (also
 * Valkey), or the generic model (equal canonical text, otherwise `unknown`) for any other provider and for a document
 * without `database`.
 */
export const typeModelOf = (provider: string | undefined): TypeModel => {
  const group = provider === undefined ? GENERIC : (PROVIDER_GROUPS[provider] ?? GENERIC)
  let model = built.get(group)
  if (!model) {
    model = MODELS[group]?.() ?? withCaches((input) => descriptorType(input, parseGeneric), relateGeneric)
    built.set(group, model)
  }
  return model
}
