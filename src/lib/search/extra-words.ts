import { STATE_CODES, type State } from "../companies/types";
import { isCloseSpelling } from "./distance";
import { LEGAL_WORDS, parseName } from "./normalize";

/** Words people add around a name. None is used in a name in the list. */
const FILLER = new Set(["the", "messrs", "ms", "co", "company", "and", "of"]);

const STATES = (Object.keys(STATE_CODES) as State[]).map((state) => ({
  state,
  plain: state.toLowerCase().replace(" ", ""),
  code: STATE_CODES[state].toLowerCase(),
}));

const plain = (words: string[]) => words.join("").toLowerCase().replace(/[^a-z0-9]/g, "");

function readState(words: string[], isLast: boolean): State | null {
  const typed = plain(words);
  const match = STATES.find(
    (s) =>
      typed === s.plain ||
      isCloseSpelling(typed, s.plain) ||
      // Codes and half-typed states only count at the very end.
      (isLast && (typed === s.code || (typed.length >= 3 && s.plain.startsWith(typed)))),
  );
  return match?.state ?? null;
}

export interface WithoutExtras {
  /** What is left, as typed. */
  text: string;
  state: State | null;
  ignored: string[];
}

/** "The Manthan Logistics, Telangana" -> "Manthan Logistics" + Telangana */
export function removeExtraWords(text: string): WithoutExtras {
  const words = text.split(/[\s,;()]+/).filter((w) => /[a-z0-9]/i.test(w));
  const kept: string[] = [];
  const ignored: string[] = [];
  let state: State | null = null;

  for (let i = 0; i < words.length; i++) {
    // A state first in a longer text ("Delhi Foods") is more likely part of a name.
    for (const size of state ? [] : [2, 1]) {
      const group = words.slice(i, i + size);
      const isWholeText = size === words.length;
      if (group.length < size || (i === 0 && !isWholeText)) continue;
      state = readState(group, i + size === words.length);
      if (state) {
        i += size;
        break;
      }
    }
    const word = words[i];
    if (word === undefined) break;
    if (FILLER.has(plain([word]))) ignored.push(word);
    else kept.push(word);
  }

  // "Udayan Healthcare Limited India": here India is a place, not part of the name.
  const parsed = parseName(kept.join(" ")).words;
  if (parsed.at(-1) === "india" && LEGAL_WORDS.has(parsed.at(-2) ?? "")) ignored.push(kept.pop()!);

  return { text: kept.join(" "), state, ignored };
}
