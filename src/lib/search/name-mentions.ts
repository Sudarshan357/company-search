import { isCloseSpelling } from "./distance";
import { parseName, type LegalForm } from "./normalize";

export interface Mention {
  /** The name found, without its legal ending: "manthan logistics". */
  base: string;
  /** The legal ending written after it, if any. */
  form: LegalForm | null;
}

/**
 * Finds full names inside longer text, such as an invoice line. Small spelling
 * slips are allowed. The longest name wins, so "Manthan Logistics India" is not
 * also read as "Manthan Logistics".
 */
export function findMentions(text: string, bases: readonly string[][]): Mention[] {
  const { words } = parseName(text);
  const found: (Mention & { start: number; end: number })[] = [];

  for (let start = 0; start < words.length; start++) {
    for (const base of bases) {
      const end = start + base.length;
      if (end > words.length) continue;
      if (!base.every((word, i) => words[start + i] === word || isCloseSpelling(words[start + i]!, word))) continue;
      const form = words[end] === "limited" ? "limited" : words[end] === "private" ? "private limited" : null;
      found.push({ base: base.join(" "), form, start, end });
    }
  }
  return found.filter(
    (a) => !found.some((b) => b.start <= a.start && b.end >= a.end && b.end - b.start > a.end - a.start),
  );
}
