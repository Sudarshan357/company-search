const REPEATED = /([a-z])\1{2,}/gi;
/** Shorter than this, what is left could be the start of almost anything: "aaaaaa" -> "aa". */
const MIN_LETTERS = 4;

export interface Shortened {
  text: string;
  /** The words that were changed, in lower case. */
  words: string[];
}

/**
 * Three or more of the same letter in a row is a slip of the finger. Gives the text
 * with each run as one letter, then as two: "quilllllon" -> "quilon", "quillon".
 */
export function shortenRepeats(text: string): Shortened[] {
  return ["$1", "$1$1"].flatMap((replacement) => {
    const words: string[] = [];
    const shortened = text.replace(/[a-z]+/gi, (word) => {
      const shorter = word.replace(REPEATED, replacement);
      if (shorter === word || shorter.length < MIN_LETTERS) return word;
      words.push(shorter.toLowerCase());
      return shorter;
    });
    return words.length > 0 ? [{ text: shortened, words }] : [];
  });
}
