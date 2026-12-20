/** Split text into plain chunks and `[citation-id]` markers. */
export const splitCitations = (text) =>
  text
    .split(/(\[[^\]]+\])/)
    .filter(Boolean)
    .map((chunk) => (chunk.startsWith('[') ? { cite: chunk.slice(1, -1) } : { text: chunk }))
