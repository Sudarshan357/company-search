import { compact } from "./normalize";

// L/U, 5 digits, state, year, PTC or similar, 6 digits, with any spaces or dashes between.
const run = (part: string, times: number) => `(?:[\\s.-]*${part}){${times}}`;
const COMPANY_NUMBER = new RegExp(
  `(?<![A-Z0-9])[LU]${run("\\d", 5)}${run("[A-Z]", 2)}${run("\\d", 4)}${run("[A-Z]", 3)}${run("\\d", 6)}(?![A-Z0-9])`,
  "gi",
);
const LABEL =
  /\b(?:corporate identi(?:ty|fication) number|company (?:number|no)|cin)\b(?:\s*(?:number|no)\b)?[\s.:#-]*/gi;

/** One long word that is mostly digits: a company number with a slip in it. */
function looksLikeNumber(word: string): boolean {
  const plain = compact(word);
  return /^[A-Z0-9]{19,23}$/.test(plain) && (plain.match(/\d/g)?.length ?? 0) >= 9;
}

/** "Manthan Logistics (CIN: U16488TG1997PTC100685)" -> the number, and the rest */
export function extractNumbers(text: string): { numbers: string[]; rest: string } {
  const numbers: string[] = [];
  const take = (found: string) => {
    numbers.push(compact(found));
    return " ";
  };
  let rest = text.replace(/\bcin(?=[lu]\d)/gi, " ").replace(LABEL, " ").replace(COMPANY_NUMBER, take);
  if (numbers.length === 0) {
    rest = rest.replace(/\S+/g, (word) => (looksLikeNumber(word) ? take(word) : word));
  }
  return { numbers: [...new Set(numbers)], rest: rest.replace(/\s+/g, " ").trim() };
}
