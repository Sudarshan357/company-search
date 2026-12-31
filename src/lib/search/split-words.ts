import { editDistance, isCloseSpelling } from "./distance";
import { startsOrMisspellsWord } from "./match-words";
import { parseName } from "./normalize";

/** Shorter pieces fit too many words by chance. */
const MIN_PART = 3;
/** A half-typed part needs one more: "infrastar" is not "infras tar", for Tarangini Infra. */
const MIN_UNFINISHED = 4;
/** Nothing longer can be a name: the longest in the data has 45 characters. */
const MAX_WORD = 45;
/** Splits kept at each step, best first. Real names need one or two. */
const MAX_SPLITS = 5;

interface Split {
  parts: string[];
  /** Letters that have to change for every part to be a real word. */
  edits: number;
}

const bestFirst = (splits: Split[]) =>
  splits.sort((a, b) => a.edits - b.edits || a.parts.length - b.parts.length).slice(0, MAX_SPLITS);

/**
 * For words typed without the space: "vasundraelect" -> "vasundra elect". Every part
 * must be a word from the list, small slips allowed. Only the last can be half typed.
 */
export function createSplitter(vocabulary: ReadonlySet<string>) {
  const words = [...vocabulary];
  const longest = Math.max(0, ...words.map((w) => w.length)) + 2;

  /** How far a part is from a real word, or null when it is not one. */
  function editsNeeded(part: string, isLast: boolean): number | null {
    if (vocabulary.has(part)) return 0;
    // "pvt" is right as it is, but "privat" is a slip.
    const [written] = parseName(part).words;
    if (vocabulary.has(written!)) return isCloseSpelling(part, written!) ? editDistance(part, written!) : 0;
    if (isLast && part.length >= MIN_UNFINISHED && words.some((w) => w.startsWith(part))) return 0;
    const close = words.filter((w) => isCloseSpelling(part, w));
    if (close.length > 0) return Math.min(...close.map((w) => editDistance(part, w)));
    // "infrastructure", which the list writes as "infra". A half-typed word was handled above.
    return words.some((w) => !w.startsWith(part) && startsOrMisspellsWord(part, w, false)) ? 0 : null;
  }

  function splitWord(word: string): Split[] {
    if (word.length < MIN_PART * 2 || word.length > MAX_WORD) return [];
    // One word that is already understood needs no splitting.
    if (words.some((w) => startsOrMisspellsWord(word, w, false))) return [];
    /** The best ways to split the first n letters. */
    const upTo: Split[][] = [[{ parts: [], edits: 0 }]];
    for (let end = 1; end <= word.length; end++) {
      const found: Split[] = [];
      for (let start = Math.max(0, end - longest); start <= end - MIN_PART; start++) {
        if (upTo[start]!.length === 0) continue;
        const part = word.slice(start, end);
        const edits = editsNeeded(part, end === word.length);
        if (edits === null) continue;
        for (const s of upTo[start]!) found.push({ parts: [...s.parts, part], edits: s.edits + edits });
      }
      upTo.push(bestFirst(found));
    }
    return upTo[word.length]!;
  }

  /** The text with its joined words split, best guess first. Empty when no word can be. */
  return function splitJoinedWords(text: string): { text: string; words: string[] }[] {
    let guesses = [{ text: "", words: [] as string[] }];
    for (const piece of text.split(/([a-z]+)/i)) {
      const splits = splitWord(piece.toLowerCase());
      guesses =
        splits.length === 0
          ? guesses.map((g) => ({ ...g, text: g.text + piece }))
          : guesses
              .flatMap((g) =>
                splits.map(({ parts }) => ({
                  text: g.text + parts.join(" "),
                  words: [...g.words, ...parts],
                })),
              )
              .slice(0, MAX_SPLITS);
    }
    return guesses.filter((g) => g.words.length > 0);
  };
}
