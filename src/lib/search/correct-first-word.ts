import { editDistance } from "./distance";

/** Fewer letters than this could be the start of almost anything. */
const MIN_LETTERS = 5;

/** Fewer letters than this say too little about how a word sounds. */
const MIN_LETTERS_BY_SOUND = 6;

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

/** Spellings of the same sound become one: "yashodeep" and "yasodip" -> "iasodip". */
const soundOf = (word: string) =>
  word
    .replace(/ph/g, "f")
    .replace(/(?<=.)h/g, "") // silent, and "sh" is typed as "s"
    .replace(/ee/g, "i")
    .replace(/oo/g, "u")
    .replace(/w/g, "v")
    .replace(/z/g, "j")
    .replace(/y/g, "i")
    .replace(/(.)\1+/g, "$1");

/**
 * The same, by sound: "washundhara" -> "vasundhra". The whole word has to be there. Null
 * unless one word is clearly the closest, with one mistake at most besides the sounds.
 */
export function correctBySound(typed: string, firstWords: ReadonlySet<string>): string | null {
  if (typed.length < MIN_LETTERS_BY_SOUND || !/^[a-z]+$/.test(typed)) return null;
  const sound = soundOf(typed);
  const close = [...firstWords]
    .map((word) => ({ word, sound: soundOf(word) }))
    .filter((w) => w.sound[0] === sound[0])
    .map((w) => ({ word: w.word, edits: editDistance(sound, w.sound) }))
    .filter((w) => w.edits <= 1)
    .sort((a, b) => a.edits - b.edits);
  const [best, next] = close;
  return best && best.edits !== next?.edits ? best.word : null;
}
