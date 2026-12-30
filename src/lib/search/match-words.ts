import { isCloseSpelling } from "./distance";
import { LEGAL_WORDS } from "./normalize";

type WordTest = (typed: string, word: string, isLastTyped: boolean) => boolean;

/** The word itself or the start of it. One letter only counts while still typing. */
export const startsWord: WordTest = (typed, word, isLast) =>
  typed === word || ((typed.length > 1 || isLast) && word.startsWith(typed));

/** Long forms people type for words the register shortens. */
const LONG_FORMS: ReadonlyMap<string, string> = new Map([["infrastructure", "infra"]]);

export const startsOrMisspellsWord: WordTest = (typed, word, isLast) =>
  startsWord(typed, word, isLast) ||
  isCloseSpelling(typed, word) ||
  LONG_FORMS.get(typed) === word;

/**
 * What a half-typed word such as "l" may stand for. "after_name": Limited or Private
 * only once the rest of the name is there. "always": at any point.
 */
export type LegalGuess = "after_name" | "always";

/**
 * Pairs every typed word with its own word in the name, in any order. Gives the
 * position in the name for each typed word, or null when one has no partner.
 * "Private" and "Limited" can pair, but cannot be the only words that do.
 */
export function pairWords(
  typed: string[],
  name: string[],
  test: WordTest,
  legalGuess: LegalGuess = "always",
): number[] | null {
  if (typed.length === 0 || typed.length > name.length) return null;
  // Kept in typed order, which is also the order the pairs were made.
  const used = new Set<number>();
  // India is optional: "manthan logistics l" also fits Manthan Logistics India.
  const nameIsComplete = () =>
    name.every((word, j) => used.has(j) || LEGAL_WORDS.has(word) || word === "india");
  const pair = (i: number, foundRealWord: boolean, guessed: boolean): boolean => {
    if (i === typed.length) {
      return foundRealWord && (!guessed || legalGuess === "always" || nameIsComplete());
    }
    return name.some((word, j) => {
      if (used.has(j) || !test(typed[i]!, word, i === typed.length - 1)) return false;
      used.add(j);
      const isLegal = LEGAL_WORDS.has(word);
      if (pair(i + 1, foundRealWord || !isLegal, guessed || (isLegal && typed[i] !== word))) return true;
      used.delete(j);
      return false;
    });
  };
  return pair(0, false, false) ? [...used] : null;
}

/**
 * Does the typed brand word fit this one? Stricter than startsWord: "Falcon" is
 * most of "Falconry", but "Blue" is only half of "Bluepeak" and could be anything.
 */
export function fitsBrand(typed: string, brand: string): boolean {
  const mostOfIt = brand.startsWith(typed) && typed.length / brand.length > 0.65;
  return mostOfIt || isCloseSpelling(typed, brand);
}

/** Same root: "traders" and "trading" share their first four letters. */
export const isRelatedWord = (typed: string, word: string) =>
  startsOrMisspellsWord(typed, word, false) ||
  (typed.length > 4 && typed.slice(0, 4) === word.slice(0, 4));
