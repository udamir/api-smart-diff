// Detection of JSON Schema documents: the fallback for a document without a specification marker

/** A document without a specification marker is a JSON Schema; it has no version of its own. */
export const detectJsonSchema = (_document: Record<string, unknown>): { version?: string } => ({})
