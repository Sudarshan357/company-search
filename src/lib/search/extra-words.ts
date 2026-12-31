import { STATE_CODES, type State, type Status } from "../companies/types";
import { isCloseSpelling } from "./distance";
import { LEGAL_WORDS, parseName } from "./normalize";

/** Words people add around a name. None is used in a name in the list. */
const FILLER = new Set(["the", "messrs", "messers", "ms", "co", "company", "companies", "and"]);

/** Which office someone means says nothing about the name. The longest is tried first. */
const OFFICE = new Set(["headoffice", "registeredoffice", "regdoffice", "branchoffice", "branch", "office"]);

const STATES = [
  ...(Object.keys(STATE_CODES) as State[]).map((state) => ({ state, plain: state.toLowerCase().replace(" ", "") })),
  // The city, which people type for the state.
  { state: "Delhi" as const, plain: "newdelhi" },
].map((s) => ({ ...s, code: STATE_CODES[s.state].toLowerCase() }));

const STATUS_WORDS = new Map<string, Status>([
  ["active", "Active"],
  ["amalgamated", "Amalgamated"],
  ["strikeoff", "Strike Off"],
  ["struckoff", "Strike Off"],
  ["underliquidation", "Under Liquidation"],
]);

const plain = (words: string[]) => words.join("").toLowerCase().replace(/[^a-z0-9]/g, "");

type Place = "start" | "middle" | "end";

function readState(words: string[], place: Place): State | null {
  const typed = plain(words);
  const match = STATES.find(
    (s) =>
      typed === s.plain ||
      isCloseSpelling(typed, s.plain) ||
      // In the middle, a code could be anything. Only the last word can be half typed.
      (place !== "middle" && typed === s.code) ||
      (place === "end" && typed.length >= 3 && typed !== "new" && s.plain.startsWith(typed)),
  );
  return match?.state ?? null;
}

/**
 * States written out in full, misspellings included. Codes are left out: next to a
 * company number, "UP" or "KA" may well mean something else.
 */
export function findStateNames(text: string): State[] {
  const words = text.split(/[^a-z]+/i).filter(Boolean);
  const found = words.flatMap((_, i) =>
    [1, 2].flatMap((size) => (i + size <= words.length ? (readState(words.slice(i, i + size), "middle") ?? []) : [])),
  );
  return [...new Set(found)];
}

export interface WithoutExtras {
  /** What is left, as typed. */
  text: string;
  state: State | null;
  status: Status | null;
  /** A year after the name, unless it looks like part of a company number. */
  year: string | null;
  /** Everything left out except the state, as typed and in order. */
  ignored: string[];
}

interface Word {
  text: string;
  index: number;
}

/**
 * "Find Manthan Logistics, Telangana, Active" -> "Manthan Logistics" + Telangana + Active.
 * A state at the start of a longer text may be part of a name, so it is only taken as a
 * state when `stateFirst` is set.
 */
export function removeExtraWords(text: string, stateFirst = false): WithoutExtras {
  const words: Word[] = text
    .split(/[\s,;()]+/)
    .filter((w) => /[a-z0-9]/i.test(w))
    .map((w, index) => ({ text: w, index }));
  const ignored: Word[] = [];
  /** Takes `size` words out at `at` and remembers them as one. */
  const leaveOut = (at: number, size: number) => {
    const removed = words.splice(at, size);
    ignored.push({ text: removed.map((w) => w.text).join(" "), index: removed[0]!.index });
  };
  const plainAt = (at: number, size: number) =>
    at >= 0 && at + size <= words.length ? plain(words.slice(at, at + size).map((w) => w.text)) : "";

  /** "U20269 DL 1985" and "PTC 1985" are pieces of a company number, not years. */
  const isInNumber = (at: number) => {
    const before = STATES.some((s) => s.code === plainAt(at - 1, 1)) ? at - 2 : at - 1;
    return /\d|^p[tl]c$/.test(plainAt(before, 1));
  };

  let status: Status | null = null;
  let lastYear: Word | null = null;
  for (let i = 0; i < words.length; ) {
    const size = [2, 1].find((n) => STATUS_WORDS.has(plainAt(i, n)));
    if (size) {
      status ??= STATUS_WORDS.get(plainAt(i, size))!;
      leaveOut(i, size);
    } else if (/^(19|20)\d\d$/.test(plainAt(i, 1))) {
      lastYear = isInNumber(i) ? null : words[i]!;
      leaveOut(i, 1);
    } else i++;
  }
  if (plainAt(0, 1) === "find") leaveOut(0, 1);
  if (plainAt(words.length - 2, 2) === "companydetails") leaveOut(words.length - 2, 2);

  // Before the state is read, so "Telangana branch" ends in a state.
  for (let i = 0; i < words.length; ) {
    const size = [2, 1].find((n) => OFFICE.has(plainAt(i, n)));
    if (size) leaveOut(i, size);
    else i++;
  }

  let state: State | null = null;
  for (let i = 0; i < (stateFirst ? 1 : words.length) && !state; i++) {
    for (const size of [2, 1]) {
      if (i + size > words.length || (i === 0 && size !== words.length && !stateFirst)) continue;
      const group = words.slice(i, i + size).map((w) => w.text);
      // Not "in Karnataka" as a misspelt "Karnataka": "in" is dealt with below.
      if (size === 2 && plainAt(i, 1) === "in") continue;
      // "Gujarat, India": the country after a state says nothing about the name.
      const beforeIndia = i > 0 && i + size === words.length - 1 && plainAt(i + size, 1) === "india";
      const isEnd = i + size === words.length || beforeIndia;
      state = readState(group, isEnd ? "end" : i === 0 ? "start" : "middle");
      if (state) {
        if (beforeIndia) leaveOut(i + size, 1);
        // "Foods in Delhi". Anywhere else, "in" may be the start of India.
        const hasIn = plainAt(i - 1, 1) === "in";
        words.splice(hasIn ? i - 1 : i, hasIn ? size + 1 : size);
        break;
      }
    }
  }
  // "Yashodeep Agro in 1985", once nothing but extra words comes after the name.
  const yearWord = lastYear && words.every((w) => w.index < lastYear.index) ? lastYear : null;
  const last = words.length - 1;
  if (yearWord && plainAt(last, 1) === "in" && words[last]!.index === yearWord.index - 1) words.pop();

  for (let i = 0; i < words.length; ) {
    if (FILLER.has(plainAt(i, 1))) leaveOut(i, 1);
    else i++;
  }

  // "Udayan Healthcare Limited India": here India is a place, not part of the name.
  const parsed = parseName(words.map((w) => w.text).join(" ")).words;
  if (parsed.at(-1) === "india" && LEGAL_WORDS.has(parsed.at(-2) ?? "")) leaveOut(words.length - 1, 1);

  return {
    text: words.map((w) => w.text).join(" "),
    state,
    status,
    year: yearWord && plain([yearWord.text]),
    ignored: ignored.sort((a, b) => a.index - b.index).map((w) => w.text),
  };
}
