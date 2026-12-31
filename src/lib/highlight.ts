import { isCloseSpelling } from "./search/distance";
import { pairWords, startsOrMisspellsWord, startsWord } from "./search/match-words";
import { LEGAL_WORDS, parseName } from "./search/normalize";

/** Pairs typed words with words in the name by the search's own rules, strictest first. */
function pair(typed: string[], name: string[]): number[] | null {
  for (const test of [startsWord, startsOrMisspellsWord]) {
    const found = pairWords(typed, name, test, "after_name") ?? pairWords(typed, name, test, "always");
    if (found) return found;
  }
  // A space in the wrong place: "blue peak infra", "kaveriyatrading".
  const real = name.flatMap((word, i) => (LEGAL_WORDS.has(word) ? [] : [i]));
  if (isCloseSpelling(typed.join(""), real.map((i) => name[i]).join(""))) return real;
  for (let i = 0; i + 1 < typed.length; i++) {
    const merged = typed.toSpliced(i, 2, typed[i]! + typed[i + 1]!);
    const found = pairWords(merged, name, startsOrMisspellsWord);
    if (found) return found;
  }
  return null;
}

/**
 * The positions of the words in `name` that the typed text stands for, corrected spellings
 * included. The first text that fits is used. "Private" and "Limited" are left out, because
 * nearly every name has them, unless nothing else was typed.
 */
export function matchedWords(texts: string[], name: string): number[] {
  const words = parseName(name).words;
  if (words.length !== name.split(" ").length) return [];
  for (const text of texts) {
    const typed = parseName(text);
    if (typed.words.length === 0) continue;
    if (!typed.base) return words.flatMap((w, i) => (typed.words.includes(w) ? [i] : []));
    const found = pair(typed.base.split(" "), words);
    if (found) return found.filter((i) => !LEGAL_WORDS.has(words[i]!)).sort((a, b) => a - b);
  }
  return [];
}
