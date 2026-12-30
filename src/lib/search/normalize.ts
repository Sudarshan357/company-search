export type LegalForm = "private limited" | "limited";

export interface ParsedName {
  /** All words, lower case, with abbreviations spelled out. */
  words: string[];
  /** The words without the legal ending: "kaveriya trading". */
  base: string;
  form: LegalForm | null;
}

export const LEGAL_WORDS = new Set(["private", "limited"]);

/** "Kaveriya Trading (P) Ltd." -> kaveriya trading + private limited */
export function parseName(text: string): ParsedName {
  const words = text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // accents
    .toLowerCase()
    .replace(/^\s*m\/s\b/, " ") // "M/s Kaveriya Trading"
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\bpvt\b/g, "private")
    .replace(/\bltd\b/g, "limited")
    .replace(/\bp limited$|\bp limited /, "private limited ")
    .trim()
    .split(" ")
    .filter(Boolean);

  const baseWords = [...words];
  let form: LegalForm | null = null;
  if (baseWords.at(-1) === "limited") {
    baseWords.pop();
    form = "limited";
  }
  if (baseWords.at(-1) === "private") {
    baseWords.pop();
    form = "private limited";
  }
  return { words, base: baseWords.join(" "), form };
}

/** Company numbers are compared without spaces or punctuation. */
export const compact = (text: string) => text.toUpperCase().replace(/[^A-Z0-9]/g, "");
