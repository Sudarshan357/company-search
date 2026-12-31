import { isCloseSpelling } from "./distance";

export type LegalForm = "private limited" | "limited";

export interface ParsedName {
  /** All words, lower case, with abbreviations spelled out. */
  words: string[];
  /** The words without the legal ending: "kaveriya trading". */
  base: string;
  form: LegalForm | null;
}

export const LEGAL_WORDS = new Set(["private", "limited"]);

const SHORT_FORMS = new Map([
  ...["pvt", "prvt", "pvte", "pte", "pvrt", "prv"].map((w) => [w, "private"] as const),
  ...["ltd", "ldt", "lmt", "lmtd", "ltdd", "lt", "limt", "litd", "lts"].map((w) => [w, "limited"] as const),
]);

/** Legal words are the same everywhere, so their misspellings are always safe to fix. */
function fixLegalWord(word: string): string {
  const known = SHORT_FORMS.get(word);
  if (known) return known;
  for (const legal of LEGAL_WORDS) if (isCloseSpelling(word, legal)) return legal;
  return word;
}

/** "Kaveriya Trading (P) Ltd." -> kaveriya trading + private limited */
export function parseName(text: string): ParsedName {
  const words = text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // accents
    .toLowerCase()
    .replace(/^\s*m\/s\b/, " ") // "M/s Kaveriya Trading"
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\bpvt(ltd|l td)\b/g, "private limited")
    .trim()
    .split(" ")
    .filter(Boolean)
    .map(fixLegalWord)
    // "P Ltd", "Priv Ltd"
    .map((word, i, all) => (all[i + 1] === "limited" && "private".startsWith(word) ? "private" : word));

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
