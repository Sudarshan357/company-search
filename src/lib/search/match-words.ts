import { isCloseSpelling } from "./distance";
import { LEGAL_WORDS } from "./normalize";

type WordTest = (typed: string, word: string, isLastTyped: boolean) => boolean;

/** The word itself or the start of it. One letter only counts while still typing. */
export const startsWord: WordTest = (typed, word, isLast) =>
  typed === word || ((typed.length > 1 || isLast) && word.startsWith(typed));

export const startsOrMisspellsWord: WordTest = (typed, word, isLast) =>
  startsWord(typed, word, isLast) || isCloseSpelling(typed, word);

/**
 * True when every typed word pairs with its own word in the name, in any order.
 * "Private" and "Limited" can pair, but cannot be the only words that do.
 */
export function matchesAllWords(typed: string[], name: string[], test: WordTest): boolean {
  if (typed.length === 0 || typed.length > name.length) return false;
  const used = new Set<number>();
  const pair = (i: number, foundRealWord: boolean): boolean => {
    if (i === typed.length) return foundRealWord;
    return name.some((word, j) => {
      if (used.has(j) || !test(typed[i]!, word, i === typed.length - 1)) return false;
      used.add(j);
      const ok = pair(i + 1, foundRealWord || !LEGAL_WORDS.has(word));
      used.delete(j);
      return ok;
    });
  };
  return pair(0, false);
}
