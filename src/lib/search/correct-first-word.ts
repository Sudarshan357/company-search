import { editDistance } from "./distance";

/** Fewer letters than this could be the start of almost anything. */
const MIN_LETTERS = 5;

/** Edits needed to turn the typed word into the start of this one, so half-typed words count. */
function editsFromStart(typed: string, word: string): number {
  const starts = Array.from({ length: word.length }, (_, i) => word.slice(0, i + 1));
  return Math.min(...starts.map((start) => editDistance(typed, start)));
}

/**
 * The first word of a company name that a misspelt one was meant to be: "vasunmdr" ->
 * "vasundhra". Null unless the first letter is right and one word is clearly the closest.
 */
export function correctFirstWord(typed: string, firstWords: ReadonlySet<string>): string | null {
  if (typed.length < MIN_LETTERS || !/^[a-z]+$/.test(typed)) return null;
  let fewest = typed.length === MIN_LETTERS ? 1 : 2;
  let closest: string[] = [];
  for (const word of firstWords) {
    if (word[0] !== typed[0]) continue;
    const edits = editsFromStart(typed, word);
    if (edits > fewest) continue;
    if (edits < fewest) closest = [];
    fewest = edits;
    closest.push(word);
  }
  return closest.length === 1 ? closest[0]! : null;
}
