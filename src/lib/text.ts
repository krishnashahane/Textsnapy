/** The first sentence of a paragraph, with exactly one closing mark. */
export const firstSentence = (s: string) => /^.*?[.!?](?=\s|$)/s.exec(s)?.[0] ?? s
