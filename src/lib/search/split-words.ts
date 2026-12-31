import { STATE_CODES, type State } from "../companies/types";
import { editDistance, isCloseSpelling } from "./distance";
import { startsOrMisspellsWord } from "./match-words";
import { LEGAL_WORDS, parseName } from "./normalize";

/** Shorter pieces fit too many words by chance. */
const MIN_PART = 3;
/** A half-typed part needs one more: "infrastar" is not "infras tar", for Tarangini Infra. */
const MIN_UNFINISHED = 4;
/** Nothing longer can be a name: the longest in the data has 45 characters. */
const MAX_WORD = 45;
/** Splits kept at each step, best first. Real names need one or two. */
const MAX_SPLITS = 5;

/** Only full names, spelled right: a code such as "up" or "tn" could be part of any word. */
const STATES = new Map(
  (Object.keys(STATE_CODES) as State[]).flatMap((state) => {
    const joined = state.toLowerCase().replace(" ", "");
    return [
      [joined, { state, spaced: state.toLowerCase() }],
      [`in${joined}`, { state, spaced: `in ${state.toLowerCase()}` }],
    ] as const;
  }),
);

export interface SplitText {
  text: string;
  /** The parts that have to be in the company's name. */
  words: string[];
  /** A state that was joined to the name. */
  state: State | null;
}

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
  const longest = Math.max(0, ...[...words, ...STATES.keys()].map((w) => w.length)) + 2;

  /** How far a part is from a real word, or null when it is not one. */
  function editsNeeded(part: string, isLast: boolean): number | null {
    if (vocabulary.has(part) || STATES.has(part)) return 0;
    // "pvt" is right as it is, but "privat" is a slip.
    const [written] = parseName(part).words;
    if (vocabulary.has(written!)) return isCloseSpelling(part, written!) ? editDistance(part, written!) : 0;
    if (isLast && part.length >= MIN_UNFINISHED && words.some((w) => w.startsWith(part))) return 0;
    const close = words.filter((w) => isCloseSpelling(part, w));
    if (close.length > 0) return Math.min(...close.map((w) => editDistance(part, w)));
    // "infrastructure", which the list writes as "infra". A half-typed word was handled above.
    return words.some((w) => !w.startsWith(part) && startsOrMisspellsWord(part, w, false)) ? 0 : null;
  }

  const isKnown = (word: string) =>
    word.length >= MIN_PART && words.some((w) => startsOrMisspellsWord(word, w, false));

  function splitWord(word: string, beforeYear: boolean): Split[] {
    // "agro1985", "delhi2015" and "indelhi" only miss a space beside a year or "in".
    if (STATES.get(word)?.spaced.startsWith("in ") || (beforeYear && (STATES.has(word) || isKnown(word)))) {
      return [{ parts: [word], edits: 0 }];
    }
    if (word.length < MIN_PART * 2 || word.length > MAX_WORD) return [];
    // One word that is already understood needs no splitting.
    if (isKnown(word)) return [];
    if (parseName(word).words.every((w) => LEGAL_WORDS.has(w))) return []; // "pvtltd"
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
    return upTo[word.length]!.filter((s) => s.parts.length > 1);
  }

  /** The text with its joined words split, best guess first. Empty when no word can be. */
  return function splitJoinedWords(text: string): SplitText[] {
    let guesses: SplitText[] = [{ text: "", words: [], state: null }];
    let wasSplit = false;
    const pieces = text.split(/([a-z]+)/i);
    const isYear = (piece = "") => /^(19|20)\d\d(?!\d)/.test(piece);
    for (const [i, piece] of pieces.entries()) {
      const splits = splitWord(piece.toLowerCase(), isYear(pieces[i + 1]));
      const gap = wasSplit && isYear(piece) ? " " : "";
      if (piece) wasSplit = splits.length > 0;
      if (splits.length === 0) {
        guesses = guesses.map((g) => ({ ...g, text: g.text + gap + piece }));
        continue;
      }
      guesses = guesses
        .flatMap((g) =>
          splits.map(({ parts }) => ({
            text: g.text + parts.map((p) => STATES.get(p)?.spaced ?? p).join(" "),
            words: [...g.words, ...parts.filter((p) => !STATES.has(p))],
            state: parts.map((p) => STATES.get(p)?.state).find(Boolean) ?? g.state,
          })),
        )
        .slice(0, MAX_SPLITS);
    }
    return guesses.filter((g) => g.words.length > 0 || g.state);
  };
}
