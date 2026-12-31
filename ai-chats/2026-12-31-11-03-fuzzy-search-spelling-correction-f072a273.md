# Fuzzy search spelling correction

## User

_2026-12-31T11:03:40.655Z_

<ide_opened_file>The user opened the file c:\Users\polsu\AppData\Local\Temp\claude\s\175004080492\scratchpad\lt\s1.png in the IDE. This may or may not be related to the current task.</ide_opened_file>

## User

_2026-12-31T11:03:40.655Z_



<pasted_content id="55ee">
Another Claude Code chat is working on the frontend in this same folder right now. We share the folder and the branch, so follow these rules strictly:

RULES
- Stay on the current branch. Never use git switch, checkout, stash, reset, restore, clean, rebase, merge, pull or push.
- Edit only the search files (src/lib/search, src/lib/companies), search tests, the quality folder and ARCHITECTURE.md. Don't touch components, styles, pages, images or package files.
- Files you didn't change may appear as modified. They belong to the other chat. Leave them alone.
- Commit only your own files, by name: git commit -m "..." -- file1 file2 (add new files by name first). Never use "git add ." or "git add -A" or "commit -a".
- Don't start, stop or restart the server on port 3000, and don't run npm run build. It could break the other chat's work.
- If a test fails because of unfinished frontend work, tell me. Don't fix it.
- If the fix needs a frontend change, stop and tell me.

THE PROBLEM
"vasunmdr" and "chsdik" find nothing, but Google would suggest the right word.

THE FIX
Only when a search finds nothing, before returning "no match":
1. Compare the first typed word with the beginning of each company's first word, so unfinished words count. Include current and old names.
2. Accept it only if the first letter is the same and there is one clear closest word:
   - 5 letters typed: 1 mistake at most
   - 6 or more letters: 2 mistakes at most
   - fewer than 5 letters, or a tie: no suggestion
3. Search again with the corrected word plus the rest of what was typed. If that finds nothing, return the same "no match" and closest names as today.
4. Return it as a spelling correction, so the page shows: Showing results for "Vasundhra". No company matches "vasunmdr" as typed. Never as an exact match.

TESTS
- "vasunmdr" shows 31, "chsdik" shows 20, "yashdep" shows Yashodeep companies
- "vasunmdr chemicals" shows Vasundhra Chemicals
- "titan", "indus", "parle", "zomato", "flipkart" and "zomato foods" find nothing
- Every search that finds something today gives exactly the same result. Compare the 3,259 searches, the quality report and the AI-written list.

Remove "chsdik" from the known limits in ARCHITECTURE.md. Run the search tests and npm run typecheck, commit, show me before and after, and stop.
</pasted_content id="55ee">


## Claude used a tool: Bash

_2026-12-31T11:03:44.499Z_

```json
{
  "command": "cd \"/d/File Share\"; git status --short; git log --oneline | head -5; ls; cat package.json; find src/lib tests test quality scripts -type f 2>/dev/null | grep -v node_modules | xargs wc -c; grep -n -i \"chsdik\\|3,259\\|3259\" -r --include=*.md --include=*.ts --include=*.mjs --include=*.js --include=*.tsx --exclude-dir=node_modules --exclude-dir=.next . | cut -c1-300",
  "description": "Survey the repository and search files"
}
```

## Tool result

_2026-12-31T11:03:46.417Z_

```
 M src/app/companies/page.tsx
 M src/app/company/[number]/page.tsx
 M src/app/globals.css
 M src/app/icon.svg
 M src/app/layout.tsx
 M src/components/back-to-search.tsx
 M src/components/button-style.ts
 M src/components/company-list.tsx
D  src/components/drawing.tsx
 M src/components/examples.tsx
 M src/components/filter.tsx
 M src/components/home-start.tsx
 M src/components/message.tsx
 M src/components/not-found-search.tsx
 M src/components/opening.tsx
 M src/components/page-top.tsx
 M src/components/results.tsx
 M src/components/search-page.tsx
?? public/
?? src/app/fonts.ts
?? src/app/hero.css
?? src/components/hero-picture.tsx
?? src/fonts/
25c8e8e Add a day and night button
087bee9 Sort the companies only once for the home page
2b15012 Keep rows readable with very large text on a phone
0980bdf Give the not found pages the light theme
620c619 Give the company page the light theme
AGENTS.md
ARCHITECTURE.md
PS.md
README.md
companies.csv
company-search-final-design.html
company-search-light-theme.html
next-env.d.ts
next.config.ts
node_modules
package-lock.json
package.json
postcss.config.mjs
public
quality
scale
screenshots
scripts
src
tests
tsconfig.json
tsconfig.tsbuildinfo
{
  "name": "company-search",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "engines": {
    "node": "24.x"
  },
  "scripts": {
    "build:data": "tsx scripts/build-data.ts",
    "predev": "npm run build:data",
    "dev": "next dev",
    "build": "npm run build:data && next build",
    "start": "next start",
    "pretest": "npm run build:data",
    "test": "vitest run",
    "pretypecheck": "npm run build:data",
    "typecheck": "tsc --noEmit",
    "quality": "tsx quality/report.ts",
    "scale": "tsx scale/run.ts"
  },
  "dependencies": {
    "csv-parse": "^7.0.3",
    "next": "^16.5.3",
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.3.5",
    "@types/node": "^26.6.12",
    "@types/react": "^19.3.4",
    "@types/react-dom": "^19.3.0",
    "esbuild": "0.28.2",
    "tailwindcss": "^4.3.5",
    "tsx": "^4.23.18",
    "typescript": "^7.1.2",
    "vitest": "^5.1.2"
  }
}
  1987 src/lib/api/search-request.ts
   441 src/lib/api/search-response.ts
   345 src/lib/companies/a-to-z.ts
  3853 src/lib/companies/parse-csv.ts
  1280 src/lib/companies/service.ts
   710 src/lib/companies/types.ts
   892 src/lib/copy.ts
   551 src/lib/differences.ts
  1259 src/lib/format.ts
  1815 src/lib/highlight.ts
  1605 src/lib/last-search.ts
  7020 src/lib/notice.ts
  1057 src/lib/search/distance.ts
  5553 src/lib/search/extra-words.ts
  1353 src/lib/search/extract-numbers.ts
 28666 src/lib/search/index.ts
    91 src/lib/search/limits.ts
  2929 src/lib/search/match-words.ts
  1296 src/lib/search/name-mentions.ts
  1950 src/lib/search/normalize.ts
  2222 src/lib/search/related.ts
   929 src/lib/search/repeated-letters.ts
  5314 src/lib/search/split-words.ts
   328 src/lib/theme.ts
  3507 tests/api.test.ts
  3428 tests/copy-button.test.ts
  2975 tests/highlight.test.ts
  7479 tests/joined-words.test.ts
  2352 tests/notice.test.ts
  2627 tests/parse-csv.test.ts
  9938 tests/pasted-text.test.ts
   580 tests/proxy.test.ts
  7888 tests/quality-fixes.test.ts
  3411 tests/real-typing.test.ts
  3114 tests/related.test.ts
  8567 tests/search-fixes.test.ts
  7432 tests/search.test.ts
  2612 tests/single-letter.test.ts
  6000 tests/spelling.test.ts
  4056 tests/state-first.test.ts
  1289 tests/theme.test.ts
  1672 quality/after.txt
 13548 quality/ai-written-searches-expected.csv
  5187 quality/ai-written.ts
  5782 quality/before-stricter.txt
  3163 quality/before.txt
  3533 quality/expected.ts
  7191 quality/generated.ts
  3102 quality/hand-written.txt
  5890 quality/joined-words-changes.txt
  6482 quality/report.ts
   611 scripts/build-data.ts
206862 total
./ARCHITECTURE.md:111:| `chsdik` | Nothing is found or suggested | It is three letters from "Chandika", and the limit is two. Allowing more would link names that are simply different |
./README.md:53:- At most two letters in a word may be wrong, so `chsdik` finds nothing, though Chandika was probably meant.
```

## Claude used a tool: Bash

_2026-12-31T11:03:49.173Z_

```json
{
  "command": "cd \"/d/File Share\"; cat src/lib/search/index.ts src/lib/companies/{service,types}.ts scripts/build-data.ts",
  "description": "Read the core search code"
}
```

## Claude used a tool: Bash

_2026-12-31T11:03:50.185Z_

```json
{
  "command": "cd \"/d/File Share\"; cd src/lib/search; cat distance.ts limits.ts match-words.ts normalize.ts related.ts repeated-letters.ts name-mentions.ts split-words.ts; cat ../notice.ts",
  "description": "Read the search helpers and notice text"
}
```

## Claude used a tool: Bash

_2026-12-31T11:03:50.957Z_

```json
{
  "command": "cd \"/d/File Share\"; cat ARCHITECTURE.md quality/report.ts quality/generated.ts quality/ai-written.ts quality/after.txt; git check-ignore -v src/data/* data/* 2>/dev/null",
  "description": "Read architecture notes and quality scripts"
}
```

## Claude used a tool: Bash

_2026-12-31T11:03:52.153Z_

```json
{
  "command": "cd \"/d/File Share\"; cat tests/spelling.test.ts tests/real-typing.test.ts tests/notice.test.ts; sed -n 1,200p src/lib/highlight.ts; head -5 companies.csv; grep -n -i \"chandika\\|vasun\\|yash\" companies.csv | cut -c1-200",
  "description": "Read existing tests and relevant companies"
}
```

## Tool result

_2026-12-31T11:03:52.855Z_

```
<persisted-output>
Output too large (30.5KB). Full output saved to: C:\Users\polsu\.claude\projects\d--File-Share\f072a273-4657-4155-8c6a-0d4b29e5edde\tool-results\b1oqn6mct.txt

Preview (first 2KB):
import type { Company, State, Status } from "../companies/types";
import { editDistance, isCloseSpelling } from "./distance";
import { extractNumbers } from "./extract-numbers";
import { findStateNames, removeExtraWords } from "./extra-words";
import {
  fitsBrand,
  isRelatedWord,
  pairWords,
  startsOrMisspellsWord,
  startsWord,
  type LegalGuess,
} from "./match-words";
import { findMentions } from "./name-mentions";
import { MAX_QUERY_LENGTH } from "./limits";
import { compact, LEGAL_WORDS, parseName, type ParsedName } from "./normalize";
import { shortenRepeats } from "./repeated-letters";
import { createSplitter } from "./split-words";

/** Best first. This order is the ranking. */
export const REASON_ORDER = [
  "exact_number",
  "exact_name",
  "name_without_legal_form",
  "different_legal_form",
  "exact_old_name",
  "old_name_different_legal_form",
  "partial",
  "misspelling",
  "fits_filters",
  "starts_with",
] as const;

export type ReasonType = (typeof REASON_ORDER)[number];
export type MatchedField = "companyNumber" | "name" | "oldName";

export interface MatchReason {
  type: ReasonType;
  /** Null when there was no text, only filters. */
  field: MatchedField | null;
  /** Plain words for the page to show. */
  message: string;
}

export interface Match {
  company: Company;
  reason: MatchReason;
  /** How many companies, including this one, have exactly this name today. */
  sameNameCount: number;
}

/** Offered when nothing matched. Kept apart from Match so it can never pass for one. */
export interface ClosestName {
  company: Company;
  /** True when it is the old name, not the current one, that is close. */
  viaOldName: boolean;
  sameNameCount: number;
}

export type SearchStatus =
  | "ok"
  | "empty"
  | "no_searchable_text"
  | "too_general"
  | "too_long"
  | "no_match"
  | "filtered_out";

export interface SearchResult {
  status: SearchStatus;
  matches: Match[];
...
</persisted-output>
```

## Tool result

_2026-12-31T11:03:52.950Z_

```
/** Edits (add, drop, change or swap neighbouring letters) needed to turn a into b. */
export function editDistance(a: string, b: string): number {
  let beforeLast: number[] = [];
  let last = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const same = a[i - 1] === b[j - 1];
      let best = Math.min(last[j]! + 1, row[j - 1]! + 1, last[j - 1]! + (same ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        best = Math.min(best, beforeLast[j - 2]! + 1);
      }
      row.push(best);
    }
    beforeLast = last;
    last = row;
  }
  return last[b.length]!;
}

/** Short words get no slack: one edit can turn them into a different word. */
export function isCloseSpelling(a: string, b: string): boolean {
  const longest = Math.max(a.length, b.length);
  const allowed = longest >= 8 ? 2 : longest >= 5 ? 1 : 0;
  return Math.abs(a.length - b.length) <= allowed && editDistance(a, b) <= allowed;
}
/** The longest name in the data is 45 characters. */
export const MAX_QUERY_LENGTH = 150;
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
import { isCloseSpelling } from "./distance";

export type LegalForm = "private limited" | "limited";

export interface ParsedName {
  /** All words, lower case, with abbreviations spelled out. */
  words: string[];
  /** The words without the legal ending: "kaveriya trading". */
  base: string;
  form: LegalForm | null;
}

export const LEGAL_WORDS = new Set(["private", "limited"]);

const SHORT_FORMS = new Map([
  ...["pvt", "prvt", "pvte", "pte", "pvrt"].map((w) => [w, "private"] as const),
  ...["ltd", "ldt", "lmt", "lmtd", "ltdd", "lt", "limt", "litd"].map((w) => [w, "limited"] as const),
]);

/** Legal words are the same everywhere, so their misspellings are always safe to fix. */
function fixLegalWord(word: string): string {
  const known = SHORT_FORMS.get(word);
  if (known) return known;
  for (const legal of LEGAL_WORDS) if (isCloseSpelling(word, legal)) return legal;
  return word;
}

/** "Kaveriya Trading (P) Ltd." -> kaveriya trading + private limited */
export function parseName(text: string): ParsedName {
  const words = text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // accents
    .toLowerCase()
    .replace(/^\s*m\/s\b/, " ") // "M/s Kaveriya Trading"
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\bpvtltd\b/g, "private limited")
    .trim()
    .split(" ")
    .filter(Boolean)
    .map(fixLegalWord)
    // "P Ltd", "Priv Ltd"
    .map((word, i, all) => (all[i + 1] === "limited" && "private".startsWith(word) ? "private" : word));

  const baseWords = [...words];
  let form: LegalForm | null = null;
  if (baseWords.at(-1) === "limited") {
    baseWords.pop();
    form = "limited";
  }
  if (baseWords.at(-1) === "private") {
    baseWords.pop();
    form = "private limited";
  }
  return { words, base: baseWords.join(" "), form };
}

/** Company numbers are compared without spaces or punctuation. */
export const compact = (text: string) => text.toUpperCase().replace(/[^A-Z0-9]/g, "");
import type { Company } from "../companies/types";
import { parseName } from "./normalize";

/** Closest first. "similar" differs only by legal ending or the word India. */
const RELATIONS = ["same_name", "similar_name", "former_name"] as const;

export interface RelatedCompany {
  company: Company;
  relation: (typeof RELATIONS)[number];
}

export interface Related {
  similar: RelatedCompany[];
  /** Other companies whose name today is this company's old name. */
  oldNameNowUsedBy: Company[];
}

const fullName = (name: string) => parseName(name).words.join(" ");
const withoutIndia = (name: string) =>
  parseName(name).base.split(" ").filter((word) => word !== "india").join(" ");
const sortText = (c: Company) => [c.name, c.state, c.incorporated, c.companyNumber].join("|");

export function createRelated(companies: readonly Company[]) {
  const entries = companies
    .map((company) => ({
      company,
      full: fullName(company.name),
      core: withoutIndia(company.name),
      old: company.oldName ? fullName(company.oldName) : null,
    }))
    .sort((a, b) => (sortText(a.company) < sortText(b.company) ? -1 : 1));

  return function related(company: Company): Related {
    const full = fullName(company.name);
    const core = withoutIndia(company.name);
    const old = company.oldName ? fullName(company.oldName) : null;
    const others = entries.filter((e) => e.company.companyNumber !== company.companyNumber);

    const similar = others.flatMap((e): RelatedCompany[] => {
      if (e.full === full) return [{ company: e.company, relation: "same_name" }];
      if (e.core === core) return [{ company: e.company, relation: "similar_name" }];
      if (e.old === full) return [{ company: e.company, relation: "former_name" }];
      return [];
    });
    // The sort is stable, so ties keep their name, state and date order.
    const words = (r: RelatedCompany) => parseName(r.company.name).base.split(" ").length;
    similar.sort(
      (a, b) =>
        RELATIONS.indexOf(a.relation) - RELATIONS.indexOf(b.relation) || words(a) - words(b),
    );

    return {
      similar,
      oldNameNowUsedBy: old ? others.filter((e) => e.full === old).map((e) => e.company) : [],
    };
  };
}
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
import { isCloseSpelling } from "./distance";
import { parseName, type LegalForm } from "./normalize";

export interface Mention {
  /** The name found, without its legal ending: "manthan logistics". */
  base: string;
  /** The legal ending written after it, if any. */
  form: LegalForm | null;
}

/**
 * Finds full names inside longer text, such as an invoice line. Small spelling
 * slips are allowed. The longest name wins, so "Manthan Logistics India" is not
 * also read as "Manthan Logistics".
 */
export function findMentions(text: string, bases: readonly string[][]): Mention[] {
  const { words } = parseName(text);
  const found: (Mention & { start: number; end: number })[] = [];

  for (let start = 0; start < words.length; start++) {
    for (const base of bases) {
      const end = start + base.length;
      if (end > words.length) continue;
      if (!base.every((word, i) => words[start + i] === word || isCloseSpelling(words[start + i]!, word))) continue;
      const form = words[end] === "limited" ? "limited" : words[end] === "private" ? "private limited" : null;
      found.push({ base: base.join(" "), form, start, end });
    }
  }
  return found.filter(
    (a) => !found.some((b) => b.start <= a.start && b.end >= a.end && b.end - b.start > a.end - a.start),
  );
}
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
import type { SearchResponse } from "./api/search-response";
import type { Status } from "./companies/types";
import type { CorrectedWord } from "./search";
import { countCompanies } from "./format";

export interface Notice {
  title: string;
  detail?: string;
  /** The words quoted in the title, so the page can show the corrected ones in bold. */
  corrected?: CorrectedWord[];
  /** Something the person typed is wrong, not just unclear. */
  warning?: boolean;
}

export const CORRECTED_TITLE = "Showing results for";
const COMPARE = "Check the state, year and company number before you pick one.";

const STATUS_COMPANIES: Record<Status, string> = {
  Active: "active companies",
  Amalgamated: "amalgamated companies",
  "Strike Off": "struck off companies",
  "Under Liquidation": "companies under liquidation",
};

/** Says which words were not used, and what to use instead of a typed status. */
export function leftOutNote({ ignoredWords, statusInText }: SearchResponse): string | null {
  if (ignoredWords.length === 0) return null;
  const leftOut = `Left out ${ignoredWords.map((w) => `“${w}”`).join(", ")}.`;
  if (!statusInText) return leftOut;
  return `${leftOut} Use the Status filter to see only ${STATUS_COMPANIES[statusInText]}.`;
}

/** Says that a typed state was used, and how. A clash with the State filter has its own message. */
export function stateNote({ stateInText: typed, total, hiddenByFilters }: SearchResponse): string | null {
  if (!typed || typed.filterState) return null;
  if (typed.inState === 0) return `You typed ${typed.state}, but none of these is there.`;
  return total + hiddenByFilters > typed.inState
    ? `You typed ${typed.state}, so companies there come first. Other states are listed below them.`
    : `You typed ${typed.state}, so only companies there are listed.`;
}

/** Says that a typed year was used, and how. */
function yearNote(r: SearchResponse): string | null {
  const { yearInText: typed, yearHiddenByFilters: hidden, stateInText, total, hiddenByFilters } = r;
  if (!typed) return null;
  const { year, inYear } = typed;
  if (inYear === 0 && hidden > 0) {
    const companies = hidden === 1 ? "the only company" : `all ${hidden} companies`;
    return `You typed ${year}. Your filters are hiding ${companies} registered that year.`;
  }
  if (inYear === 0) return `You typed ${year}, but none of these was registered that year, so all are shown.`;
  if (inYear === total) return `You typed ${year}, and all of these were registered that year.`;
  const inState = stateInText?.inState ?? 0;
  const isGroupedByState = !stateInText?.filterState && inState > 0 && inState < total + hiddenByFilters;
  return isGroupedByState
    ? `Companies registered in ${year} come first in each group.`
    : `You typed ${year}, so companies registered that year come first. Other years are listed below them.`;
}

/** Everything to say about how the text was read, whenever part of it was not used as a name. */
export function readingNote(r: SearchResponse): string | null {
  // A year that was used for the order was not left out.
  const ignoredWords = r.ignoredWords.filter((w) => w !== r.yearInText?.year);
  const notes = [leftOutNote({ ...r, ignoredWords }), stateNote(r), yearNote(r)].filter(Boolean);
  return notes.length > 0 ? notes.join(" ") : null;
}

/** The one line above the results that says how sure we are. */
export function noticeFor(r: SearchResponse): Notice | null {
  const notice = mainNotice(r);
  if (!r.stateCheck || r.matches.length === 0) return notice;
  const wrongState = `This company is in ${r.stateCheck.actual}, not ${r.stateCheck.typed}`;
  if (!notice) {
    return { title: wrongState, detail: "Check that this is the company you mean.", warning: true };
  }
  return { ...notice, detail: `${notice.detail ?? ""} ${wrongState}.`.trim() };
}

function mainNotice(r: SearchResponse): Notice | null {
  const first = r.matches[0];
  if (!first) return null;

  if (r.numberCheck?.problem === "name_differs") {
    const others = r.matches.length > 1 ? " Companies with the name you typed are listed below it." : "";
    return {
      title: "The name and number don’t match",
      detail: `You typed “${r.numberCheck.name}”, but ${r.numberCheck.number} belongs to a company with a different name.${others}`,
      warning: true,
    };
  }
  if (r.numberCheck?.problem === "name_unconfirmed") {
    return {
      title: "We couldn’t confirm the name",
      detail: "This company has the number you typed, but the rest of the text doesn’t include its name.",
    };
  }
  if (r.numberCheck?.problem === "old_name") {
    return {
      title: `Formerly ${first.company.oldName}`,
      detail: `The number is right. This company is now called ${first.company.name}.`,
    };
  }
  if (r.numberCheck?.problem === "not_found" && first.reason.field !== "companyNumber") {
    return {
      title: "No company has this number",
      detail: `${r.numberCheck.number} isn’t in the list. These match the name you typed.`,
      warning: true,
    };
  }

  if (r.correctedTo) {
    const { words, oldName } = r.correctedTo;
    const name = words.map((w) => w.text).join(" ");
    const asTyped = `No company matches “${r.query}” as typed.`;
    const old = {
      all: ` “${name}” is an old name.`,
      some: " Some of these companies used this name before.",
      none: "",
    }[oldName];
    return { title: `${CORRECTED_TITLE} “${name}”`, detail: asTyped + old, corrected: words };
  }

  if (first.reason.type === "misspelling") {
    return first.reason.field === "companyNumber"
      ? { title: "No company has this number, showing the closest one" }
      : { title: "No exact match, showing close spellings" };
  }

  const usedTo =
    r.formerNameCount > 0
      ? `${countCompanies(r.formerNameCount)} used to have this name.`
      : undefined;

  if (r.exactNameCount > 1) {
    return {
      title: `${countCompanies(r.exactNameCount)} have this exact name`,
      detail: usedTo ? `${COMPARE} ${usedTo}` : COMPARE,
    };
  }
  if (r.nameWithoutFormCount > 1) {
    const identical = r.matches.some((m) => m.sameNameCount === r.nameWithoutFormCount);
    return {
      title: identical
        ? `${countCompanies(r.nameWithoutFormCount)} have this exact name`
        : `${countCompanies(r.nameWithoutFormCount)} are called “${r.searchedText}”, with different endings`,
      detail: usedTo ? `${COMPARE} ${usedTo}` : COMPARE,
    };
  }
  if (r.exactNameCount + r.nameWithoutFormCount === 1) {
    return usedTo ? { title: "1 company has this name today", detail: usedTo } : null;
  }
  if (r.formerNameCount > 0) {
    return {
      title: `This is an old name of ${countCompanies(r.formerNameCount)}`,
      detail: "No company has this exact name today.",
    };
  }
  if (first.reason.type === "different_legal_form") {
    return { title: "No company has this exact name", detail: "Showing the same name with a different legal form." };
  }
  return null;
}
```

## Tool result

_2026-12-31T11:03:53.399Z_

````
<persisted-output>
Output too large (29.4KB). Full output saved to: C:\Users\polsu\.claude\projects\d--File-Share\f072a273-4657-4155-8c6a-0d4b29e5edde\tool-results\bl9113qhb.txt

Preview (first 2KB):
# Architecture

A Next.js app with one search page, one search API, a page for each company and a list of all of them. The data is checked at build time and held in memory.

```
companies.csv
   │  build: check every row, stop on any error
   ▼
companies.json ──► search module ──► /api/search ──► search page
              └──► 600 company pages and the full list, built ahead of time
```

## One search, from start to finish

Someone types **"kaveria trading"** and picks **Karnataka**.

1. **Page** ([search-page.tsx](src/components/search-page.tsx), [use-search.ts](src/components/use-search.ts)). It waits for a 200 ms pause in typing, cancels any older request, and calls `/api/search?q=kaveria+trading&state=Karnataka`. The same search goes into the page address, so reload, back and sharing work.
2. **API** ([route.ts](src/app/api/search/route.ts), [search-request.ts](src/lib/api/search-request.ts)). It checks the input: some text or a filter, at most 150 characters, and a state and status from the known lists. Bad input gets a 400 with a readable message. There is no search logic here.
3. **Clean the text** ([extract-numbers.ts](src/lib/search/extract-numbers.ts), [normalize.ts](src/lib/search/normalize.ts)). A company number anywhere in the text would be pulled out and looked up; there is none here. Letters become lower case, punctuation goes, "Pvt Ltd" becomes "private limited", and that ending is separated from the name.
4. **Match** ([search/index.ts](src/lib/search/index.ts)). The text is compared with every company's number, name and old name. No name fits "kaveria trading" as typed, so a second pass allows small spelling mistakes: one letter in words of five to seven letters, two in longer ones, none in shorter ones. "kaveria" is one letter from "kaveriya", so six companies match.
5. **Rank.** Matches are sorted by reason, and each keeps its reason: here, `misspelling`. Ties go by name, state and date, never by which company looks better.
...
</persisted-output>
````

## Tool result

_2026-12-31T11:03:53.505Z_

```
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { noticeFor } from "../src/lib/notice";
import { createSearch, type Filters } from "../src/lib/search";

const search = createSearch(parseCompaniesCsv(readFileSync("companies.csv", "utf8")));
const notice = (query: string, filters?: Filters) => {
  const r = search(query, filters);
  return noticeFor({ ...r, query, total: r.matches.length, closestTotal: r.closest.length });
};
const GENERIC = "No exact match, showing close spellings";
const bold = (q: string) => notice(q)?.corrected?.filter((w) => w.corrected).map((w) => w.text);
const nameFound = (q: string) =>
  search(q).matches.map((m) => (m.reason.field === "oldName" ? m.company.oldName : m.company.name));

describe("6. spelling corrected to one name", () => {
  it("Udaan: says when it is an old name for only some of the results", () => {
    expect(notice("Udaan")).toMatchObject({
      title: "Showing results for “Udayan”",
      detail: "No company matches “Udaan” as typed. Some of these companies used this name before.",
    });
    expect(bold("Udaan")).toEqual(["Udayan"]);
  });

  it("does not call a stretched state name a company name", () => {
    expect(search("gujaaaarat").matches).toEqual([]);
  });

  it.each([
    ["mantan logistix", "Manthan Logistics", ["Manthan", "Logistics"]],
    ["manthan logistix", "Manthan Logistics", ["Logistics"]],
    ["logistix mantan", "Manthan Logistics", ["Manthan", "Logistics"]],
    ["kaveria trading", "Kaveriya Trading", ["Kaveriya"]],
    ["chandra textiles", "Chandika Textiles", ["Chandika"]],
    ["Kaveriya Infrastructure", "Kaveriya Infra", ["Infra"]],
    ["blue peak infra", "Bluepeak Infra", ["Bluepeak"]],
    ["kaveriyatrading", "Kaveriya Trading", ["Kaveriya", "Trading"]],
  ])("%s", (q, words, corrected) => {
    expect(notice(q)).toMatchObject({
      title: `Showing results for “${words}”`,
      detail: `No company matches “${q}” as typed.`,
    });
    expect(bold(q)).toEqual(corrected);
  });

  it("adds India only when it was typed", () => {
    expect(notice("mantan logistix india")?.title).toBe("Showing results for “Manthan Logistics India”");
    expect(bold("mantan logistix india")).toEqual(["Manthan", "Logistics"]);
  });

  it("adds a typed legal ending only when every result has it", () => {
    expect(notice("vasundara chemicals pvt ltd")?.title).toBe(
      "Showing results for “Vasundhra Chemicals Private Limited”",
    );
    // One of these is Manthan Logistics Limited.
    expect(notice("mantan logistix pvt ltd")?.title).toBe("Showing results for “Manthan Logistics”");
  });

  it("shows an old name, and says it is one", () => {
    expect(notice("evrline foods")).toMatchObject({
      title: "Showing results for “Everline Foods”",
      detail: "No company matches “evrline foods” as typed. “Everline Foods” is an old name.",
    });
  });

  it("says when it is an old name for only some of them", () => {
    const fields = new Set(search("arohan foods").matches.map((m) => m.reason.field));
    expect(fields).toEqual(new Set(["name", "oldName"]));
    expect(notice("arohan foods")).toMatchObject({
      title: "Showing results for “Aarohan Foods”",
      detail: "No company matches “arohan foods” as typed. Some of these companies used this name before.",
    });
  });

  it("stays the same when a filter hides some results", () => {
    expect(notice("kaveria trading", { state: "Karnataka" })?.title).toBe("Showing results for “Kaveriya Trading”");
  });

  it("does not appear when the text matched as typed", () => {
    for (const q of ["Manthan Logistics", "manthan l", "Falcon Logistics", "Everline Foods", "Udayan Healthcare Limited"]) {
      expect(search(q).correctedTo).toBeNull();
    }
  });
});

describe("7. spelling corrected to different names", () => {
  it.each(["kaveria t", "mantan"])("%s", (q) => {
    const words = new Set(nameFound(q).map((n) => n!.split(" ").slice(0, 2).join(" ")));
    expect(words.size).toBeGreaterThan(1);
    if (q === "kaveria t") expect(notice(q)?.title).toBe(GENERIC);
    // Every result of "mantan" corrects to the one word that was typed.
    else expect(notice(q)?.title).toBe("Showing results for “Manthan”");
  });
});

describe("8. repeated letters", () => {
  it.each([
    ["maaaanthan logistics", /^Manthan Logistics /, "Manthan Logistics", ["Manthan"]],
    ["quilllllon", /^Quillon /, "Quillon", ["Quillon"]],
    ["Manthan Logisticsssss", /^Manthan Logistics /, "Manthan Logistics", ["Logistics"]],
    ["quilllllon traaaaading", /^Quillon Trading /, "Quillon Trading", ["Quillon", "Trading"]],
    ["maaaanthan logistix", /^Manthan Logistics /, "Manthan Logistics", ["Manthan", "Logistics"]],
  ])("%s", (q, name, title, corrected) => {
    const { matches } = search(q);
    expect(matches.length).toBeGreaterThan(0);
    for (const found of nameFound(q)) expect(found).toMatch(name);
    for (const m of matches) expect(m.reason.type).toBe("misspelling");
    expect(notice(q)?.title).toBe(`Showing results for “${title}”`);
    expect(bold(q)).toEqual(corrected);
  });

  it("finds the same companies, in the same order, as the right spelling", () => {
    const ids = (q: string) => search(q).matches.map((m) => m.company.companyNumber);
    expect(ids("maaaanthan logistics")).toEqual(ids("Manthan Logistics"));
  });

  it.each(["Zomato", "Zomatoooo", "asdfgh", "aaaaaa", "aaaaaaaaaa", "aaaaaa foods", "innnnn", "teeee"])(
    "%s: no companies",
    (q) => expect(search(q).matches).toEqual([]),
  );
});

describe("9. company number typos keep their messages", () => {
  it("does not call them spelling corrections", () => {
    expect(notice("U24354DL2019PTC133219")?.title).toBe("No company has this number, showing the closest one");
    expect(search("U24354DL2019PTC133219").correctedTo).toBeNull();
  });
});
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { createSearch } from "../src/lib/search";

const companies = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
const search = createSearch(companies);

describe("mistakes real people make", () => {
  it.each([
    ["Vasundhara Chemicals", /^Vasundhra Chemicals /, 5, "misspelling"],
    ["Kaveriya Infrastructure", /^Kaveriya Infra /, 2, "misspelling"],
    ["Falcon Logistics", /^Falconry Logistics /, 4, "partial"],
    ["Sahyadriya Health Care", /^Sahyadriya Healthcare /, 3, "misspelling"],
    ["Logistics Manthan", /^Manthan Logistics /, 7, "partial"],
    ["Yashodeep Healthcare India", /^Yashodeep Healthcare \(?India\)? /, 3, "name_without_legal_form"],
  ])("%s", (typed, name, count, reason) => {
    const { matches } = search(typed);
    expect(matches).toHaveLength(count);
    for (const m of matches) {
      expect(m.company.name).toMatch(name);
      expect(m.reason.type).toBe(reason);
    }
  });

  it("Yashodeep Healthcare India includes the (India) spelling", () => {
    const names = search("Yashodeep Healthcare India").matches.map((m) => m.company.name);
    expect(names).toContain("Yashodeep Healthcare (India) Private Limited");
  });
});

describe("closest names: suggestions, never matches", () => {
  it("Kaveriya Traders suggests the Kaveriya Trading companies", () => {
    const r = search("Kaveriya Traders");
    expect(r).toMatchObject({ status: "no_match", matches: [] });
    expect(r.closest).toHaveLength(6);
    expect(r.closest.map((c) => c.company.name)).toEqual([
      ...Array(5).fill("Kaveriya Trading Private Limited"),
      "Kaveriya Trading India Private Limited",
    ]);
  });

  it("works when the first word is misspelt too", () => {
    expect(search("Kaveria Traders").closest).toHaveLength(6);
  });

  it("offers everything with that first word when the rest fits nothing", () => {
    const { closest } = search("Kaveriya Airlines");
    expect(closest.length).toBeGreaterThan(6);
    for (const c of closest) {
      expect(c.viaOldName ? c.company.oldName : c.company.name).toMatch(/^Kaveriya /);
    }
  });

  it.each(["Zomato Trading", "Zomato", "Trading Zomato", "Blue Star", "Lotus Herbals", "Tata Steels"])(
    "%s suggests nothing",
    (q) => expect(search(q)).toMatchObject({ status: "no_match", matches: [], closest: [] }),
  );

  it("respects filters and counts what they hide", () => {
    const r = search("Kaveriya Traders", { state: "Tamil Nadu" });
    expect(r.closest).toHaveLength(1);
    expect(r.hiddenByFilters).toBe(5);
  });

  it("is empty whenever there are real matches", () => {
    expect(search("Kaveriya Trading").closest).toEqual([]);
  });
});

describe("shared-name counts", () => {
  it("counts companies with the searched name, even ones a filter hides", () => {
    const r = search("Vasundhra Chemicals Private Limited", { state: "Delhi" });
    expect(r.matches).toHaveLength(1);
    expect(r.exactNameCount).toBe(5);
    expect(r.hiddenByFilters).toBe(4);
  });

  it("counts former holders separately", () => {
    expect(search("Udayan Healthcare Limited")).toMatchObject({ exactNameCount: 2, formerNameCount: 1 });
    expect(search("Rangoliya Steels Pvt Ltd")).toMatchObject({ exactNameCount: 0, formerNameCount: 3 });
  });
});
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { formatCapital, formatDate, formatRupees } from "../src/lib/format";
import { noticeFor } from "../src/lib/notice";
import { createSearch, type Filters } from "../src/lib/search";

const search = createSearch(parseCompaniesCsv(readFileSync("companies.csv", "utf8")));
const title = (query: string, filters?: Filters) => {
  const r = search(query, filters);
  return noticeFor({ ...r, query, total: r.matches.length, closestTotal: 0 })?.title ?? null;
};

describe("the notice above the results", () => {
  it.each([
    ["Vasundhra Chemicals Private Limited", "5 companies have this exact name"],
    ["Vasundhra Chemicals", "5 companies have this exact name"],
    ["Yashodeep Agro", "5 companies are called “Yashodeep Agro”, with different endings"],
    ["Udayan Healthcare Limited", "2 companies have this exact name"],
    ["kaveria trading", "Showing results for “Kaveriya Trading”"],
    ["U24354DL2019PTC133219", "No company has this number, showing the closest one"],
    ["Everline Foods", "This is an old name of 1 company"],
    ["Rangoliya Steels Private Limited", "This is an old name of 3 companies"],
    ["Everline Steels Private Limited", "1 company has this name today"],
    ["U24354DL2019PTC133291", null],
    ["Manthan", null],
  ])("%s: %s", (query, expected) => expect(title(query)).toBe(expected));

  it("still counts twins that a filter hides", () => {
    expect(title("Vasundhra Chemicals", { state: "Delhi" })).toBe("5 companies have this exact name");
  });

  it("never calls a name old because a filter hid its current holders", () => {
    expect(title("Udayan Healthcare", { state: "Maharashtra" })).toBe(
      "4 companies are called “Udayan Healthcare”, with different endings",
    );
  });
});

describe("dates and capital", () => {
  it("writes dates and full amounts the Indian way", () => {
    expect(formatDate("2019-01-15")).toBe("15 January 2019");
    expect(formatRupees(14200000)).toBe("₹1,42,00,000");
  });

  it.each([
    [200000, "₹2 lakh"],
    [14200000, "₹1.42 crore"],
    [49900000, "₹4.99 crore"],
    [50000, "₹50,000"],
  ])("%d is %s", (rupees, text) => expect(formatCapital(rupees)).toBe(text));
});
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
company_number,name,old_name,state,incorporated,status,paid_up_capital_inr
U63241UP2023PTC100000,Chandika Textiles Private Limited,,Uttar Pradesh,2023-07-22,Strike Off,14200000
U26441RJ1988PLC100137,Bluepeak Infra India Limited,,Rajasthan,1988-03-18,Active,1500000
U63583TN2003PTC100274,Kaveriya Trading India Private Limited,,Tamil Nadu,2003-11-25,Strike Off,10200000
U91543WB1991PTC100411,Quillon Agro India Private Limited,Everline Foods Pvt Ltd,West Bengal,1991-10-04,Active,47400000
2:U63241UP2023PTC100000,Chandika Textiles Private Limited,,Uttar Pradesh,2023-07-22,Strike Off,14200000
15:U39395MH1999PTC101781,Chandika Textiles India Private Limited,,Maharashtra,1999-12-16,Active,10700000
17:U80156RJ2000PTC102055,Yashodeep Agro Private Limited,,Rajasthan,2000-10-02,Active,4900000
19:U95885KL2008PTC102329,Yashodeep Chemicals Private Limited,,Kerala,2008-12-21,Amalgamated,42300000
22:U86586MH2014PLC102740,Vasundhra Packaging Limited,Udayan Healthcare Limited,Maharashtra,2014-05-09,Under Liquidation,19400000
39:U37014TN1989PTC105069,Vasundhra Steels India Private Limited,,Tamil Nadu,1989-04-06,Active,37800000
52:U74772KA2005PTC106850,Vasundhra Agro Private Limited,,Karnataka,2005-12-16,Active,18100000
53:U32382KA2017PLC106987,Vasundhra Agro India Limited,,Karnataka,2017-01-26,Active,33000000
70:U49984TG2022PTC109316,Vasundhra Chemicals Private Limited,,Telangana,2022-04-24,Active,24200000
82:U82246UP1986PTC110960,Chandika Infra Private Limited,Vasundhra Trading Private Limited,Uttar Pradesh,1986-11-10,Amalgamated,35400000
92:U79530TN2001PTC112330,Chandika Agro Private Limited,Parvatiya Agro Pvt Ltd,Tamil Nadu,2001-01-01,Active,17700000
95:U48857TN2005PTC112741,Vasundhra Chemicals Private Limited,,Tamil Nadu,2005-09-16,Active,45100000
96:U43645GJ2005PLC112878,Yashodeep Agro India Limited,,Gujarat,2005-10-10,Active,31200000
97:U73449RJ2021PTC113015,Chandika Electricals Private Limited,,Rajasthan,2021-11-18,Amalgamated,27600000
99:U14745KA2000PTC113289,Vasundhra Electricals India Private Limited,,Karnataka,2000-09-12,Amalgamated,43600000
105:U45760DL1987PTC114111,Yashodeep Packaging Private Limited,,Delhi,1987-05-11,Active,16600000
107:U42723KL2017PTC114385,Westbrooke Foods Private Limited,Vasundhra Healthcare Private Limited,Kerala,2017-03-23,Active,16500000
125:U47294WB2019PTC116851,Vasundhra Foods India Private Limited,,West Bengal,2019-02-25,Under Liquidation,38900000
130:U69439KL2013PTC117536,Vasundhra Healthcare Private Limited,,Kerala,2013-07-28,Under Liquidation,20200000
143:U49748UP2014PTC119317,Girnar Steels India Private Limited,Vasundhra Textiles Private Limited,Uttar Pradesh,2014-08-19,Strike Off,40100000
151:U98966KA1996PLC120413,Yashodeep Chemicals Limited,Parvatiya Healthcare Limited,Karnataka,1996-02-01,Strike Off,35000000
169:U82332DL2012PLC122879,Yashodeep Infra India Limited,,Delhi,2012-01-23,Active,1600000
171:U58233WB1995PTC123153,Yashodeep Agro India Private Limited,Rangoliya Packaging Private Limited,West Bengal,1995-08-23,Strike Off,23900000
175:U37212GJ2018PTC123701,Vasundhra Infra (India) Private Limited,,Gujarat,2018-06-27,Strike Off,15900000
186:U10324KL2021PTC125208,Vasundhra Software Private Limited,,Kerala,2021-10-14,Amalgamated,6000000
197:U20269DL1985PTC126715,Yashodeep Agro Private Limited,,Delhi,1985-12-15,Active,46700000
201:U99784MH2000PTC127263,Yashodeep Chemicals India Private Limited,,Maharashtra,2000-01-25,Under Liquidation,33600000
203:U88242GJ1997PTC127537,Yashodeep Packaging Private Limited,,Gujarat,1997-10-19,Active,22800000
227:U29132KA2018PTC130825,Vasundhra Electricals India Private Limited,,Karnataka,2018-02-28,Active,48600000
233:U92931MH1996PTC131647,Vasundhra Packaging Private Limited,,Maharashtra,1996-02-17,Active,18900000
245:U24354DL2019PTC133291,Vasundhra Chemicals Private Limited,,Delhi,2019-01-15,Active,41000000
251:U17533GJ2012PLC134113,Yashodeep Packaging Limited,,Gujarat,2012-09-25,Active,12800000
286:U71451TN2007PTC138908,Vasundhra Steels Private Limited,,Tamil Nadu,2007-01-12,Active,28200000
296:U42886WB2002PTC140278,Chandika Packaging India Private Limited,,West Bengal,2002-11-19,Under Liquidation,48700000
305:U27698TG2006PTC141511,Chandika Agro Private Limited,Everline Trading Pvt Ltd,Telangana,2006-07-26,Under Liquidation,6500000
338:U64897UP1993PTC146032,Vasundhra Logistics India Private Limited,,Uttar Pradesh,1993-02-09,Strike Off,7100000
341:U77062UP1999PTC146443,Vasundhra Infra Private Limited,,Uttar Pradesh,1999-02-03,Active,24600000
354:U93335MH1997PTC148224,Yashodeep Steels Private Limited,,Maharashtra,1997-07-16,Strike Off,800000
361:U68826DL1998PTC149183,Chandika Trading Private Limited,,Delhi,1998-02-07,Active,21100000
367:U22249TG2009PTC150005,Everline Packaging Private Limited,Vasundhra Agro Pvt Ltd,Telangana,2009-04-02,Under Liquidation,48900000
368:U59258KL1999PTC150142,Yashodeep Electricals India Private Limited,,Kerala,1999-11-06,Active,13800000
378:U94351WB2023PLC151512,Vasundhra Software Limited,,West Bengal,2023-07-22,Strike Off,23900000
382:U51307DL2011PTC152060,Vasundhra Healthcare India Private Limited,,Delhi,2011-04-25,Amalgamated,42200000
383:U77027GJ2009PTC152197,Yashodeep Foods India Private Limited,,Gujarat,2009-02-28,Amalgamated,4900000
385:U86370TN2015PTC152471,Yashodeep Foods India Private Limited,Aarohan Foods Pvt Ltd,Tamil Nadu,2015-08-07,Active,6000000
386:U70824RJ1986PTC152608,Vasundhra Electricals Private Limited,,Rajasthan,1986-05-04,Active,26700000
387:U54185TN2012PLC152745,Yashodeep Agro Limited,,Tamil Nadu,2012-10-17,Active,500000
402:U75622MH2000PTC154800,Everline Steels Private Limited,Vasundhra Software Pvt Ltd,Maharashtra,2000-12-05,Active,27700000
407:U83597KA1990PTC155485,Vasundhra Chemicals Private Limited,,Karnataka,1990-01-16,Active,12100000
424:U71724WB2016PTC157814,Yashodeep Healthcare Private Limited,,West Bengal,2016-01-17,Active,16500000
426:U48506KL2005PTC158088,Chandika Electricals Private Limited,,Kerala,2005-09-06,Active,46500000
427:U93293UP1990PTC158225,Jaldhara Healthcare Private Limited,Yashodeep Logistics Pvt Ltd,Uttar Pradesh,1990-10-17,Strike Off,32000000
432:U51928TN2003PTC158910,Yashodeep Software India Private Limited,,Tamil Nadu,2003-01-25,Amalgamated,5400000
436:U17280KA2007PTC159458,Chandika Healthcare Private Limited,,Karnataka,2007-03-15,Strike Off,21800000
437:U59980TN1990PTC159595,Chandika Electricals India Private Limited,,Tamil Nadu,1990-01-11,Amalgamated,42100000
439:U53389TG2014PTC159869,Yashodeep Healthcare India Private Limited,Lotusfield Software Pvt Ltd,Telangana,2014-08-06,Strike Off,6500000
441:U99653UP1997PTC160143,Chandika Software Private Limited,,Uttar Pradesh,1997-06-05,Active,18800000
445:U42544RJ2007PTC160691,Yashodeep Foods Private Limited,,Rajasthan,2007-12-20,Active,45000000
450:U86644WB2004PTC161376,Yashodeep Textiles Private Limited,,West Bengal,2004-11-21,Active,32900000
455:U98873UP2015PTC162061,Vasundhra Textiles Private Limited,,Uttar Pradesh,2015-05-23,Strike Off,2600000
459:U41337KA2002PTC162609,Chandika Steels Private Limited,,Karnataka,2002-08-11,Active,31400000
466:U64535TN2022PTC163568,Yashodeep Software India Private Limited,,Tamil Nadu,2022-03-20,Active,41500000
473:U54583KL1989PTC164527,Vasundhra Infra Private Limited,,Kerala,1989-02-12,Strike Off,26500000
483:U84360KL2007PTC165897,Vasundhra Chemicals Private Limited,,Kerala,2007-08-18,Active,31600000
486:U19068TN2023PTC166308,Vasundhra Textiles India Private Limited,,Tamil Nadu,2023-03-15,Active,5500000
492:U53191MH2017PTC167130,Yashodeep Healthcare India Private Limited,,Maharashtra,2017-11-16,Amalgamated,36100000
495:U89670UP1998PTC167541,Indrayani Electricals Private Limited,Vasundhra Packaging Private Limited,Uttar Pradesh,1998-04-22,Active,16000000
498:U12678GJ2013PTC167952,Yashodeep Healthcare (India) Private Limited,,Gujarat,2013-04-22,Amalgamated,42200000
500:U26974MH2011PTC168226,Yashodeep Steels India Private Limited,,Maharashtra,2011-09-05,Active,13500000
505:U32547RJ2023PTC168911,Yashodeep Chemicals Private Limited,Sahyadriya Infra Private Limited,Rajasthan,2023-09-26,Active,1600000
511:U80635KL2019PTC169733,Vasundhra Healthcare Private Limited,Harbourly Electricals Pvt Ltd,Kerala,2019-10-05,Active,36300000
519:U49764DL2015PTC170829,Yashodeep Agro Private Limited,,Delhi,2015-12-26,Active,2400000
522:U74859KA2005PLC171240,Chandika Logistics Limited,,Karnataka,2005-03-11,Amalgamated,7500000
525:U55625WB2012PLC171651,Chandika Logistics Limited,,West Bengal,2012-07-08,Active,33500000
528:U52419TN2023PLC172062,Chandika Trading Limited,,Tamil Nadu,2023-05-21,Active,29100000
529:U44070UP2023PTC172199,Vasundhra Steels Private Limited,Manthan Electricals Private Limited,Uttar Pradesh,2023-11-07,Active,12300000
531:U43824KA2019PTC172473,Vasundhra Healthcare India Private Limited,,Karnataka,2019-04-11,Active,25400000
561:U79363DL2021PTC176583,Yashodeep Chemicals Private Limited,,Delhi,2021-12-12,Under Liquidation,23800000
562:U70567UP2022PTC176720,Chandika Textiles India Private Limited,,Uttar Pradesh,2022-05-01,Amalgamated,41100000
563:U86806TN2019PTC176857,Vasundhra Packaging India Private Limited,Everline Agro Private Limited,Tamil Nadu,2019-10-15,Active,13800000
569:U59802GJ1987PTC177679,Chandika Trading Private Limited,,Gujarat,1987-07-11,Under Liquidation,30800000
586:U91585RJ2016PTC180008,Vasundhra Steels India Private Limited,,Rajasthan,2016-01-05,Active,2600000
589:U88446RJ1997PTC180419,Yashodeep Agro Private Limited,,Rajasthan,1997-07-24,Active,16600000
590:U24342WB1990PLC180556,Yashodeep Foods Limited,Harbourly Electricals Limited,West Bengal,1990-07-03,Under Liquidation,1300000
592:U40733RJ1986PTC180830,Vasundhra Agro Private Limited,,Rajasthan,1986-05-16,Strike Off,24900000
597:U64234WB1998PTC181515,Chandika Textiles Private Limited,,West Bengal,1998-01-04,Active,4200000
598:U48131KA2018PTC181652,Chandika Textiles Private Limited,,Karnataka,2018-11-04,Active,45300000
600:U72868GJ2008PLC181926,Devgiri Healthcare India Limited,Yashodeep Infra Limited,Gujarat,2008-03-25,Amalgamated,9000000
```

## Claude used a tool: Read

_2026-12-31T11:03:55.553Z_

```json
{
  "file_path": "C:\\Users\\polsu\\.claude\\projects\\d--File-Share\\f072a273-4657-4155-8c6a-0d4b29e5edde\\tool-results\\b1oqn6mct.txt",
  "offset": 65
}
```

## Tool result

_2026-12-31T11:03:55.716Z_

```
65	  | "no_match"
66	  | "filtered_out";
67	
68	export interface SearchResult {
69	  status: SearchStatus;
70	  matches: Match[];
71	  /** Only on no_match, and only when the distinctive first word fits. */
72	  closest: ClosestName[];
73	  /** Set when only one letter was typed, as a capital. */
74	  startsWith: string | null;
75	  /** Matches (or closest names) that the state or status filter removed. */
76	  hiddenByFilters: number;
77	  /** Companies whose current name is exactly what was typed, before filters. */
78	  exactNameCount: number;
79	  /** The same, when the legal ending was not typed: "Vasundhra Chemicals". */
80	  nameWithoutFormCount: number;
81	  /** Companies that used to have the typed name, before filters. */
82	  formerNameCount: number;
83	  /** On no_match: typed words that resemble nothing in the data. */
84	  unknownWords: string[];
85	  /** The text actually matched, after leaving out a state or filler words. */
86	  searchedText: string;
87	  /** Filler words that had to be left out to find anything, as typed. */
88	  ignoredWords: string[];
89	  /** A state typed with the name. Its companies are listed first. */
90	  stateInText: StateInText | null;
91	  /** A year typed after the name. Companies registered that year are listed first. */
92	  yearInText: YearInText | null;
93	  /** Matches from the typed year that the state or status filter removed. */
94	  yearHiddenByFilters: number;
95	  /** Set when there is something to say about a company number in the text. */
96	  numberCheck: NumberCheck | null;
97	  /** Set when a state typed next to a company number is not that company's state. */
98	  stateCheck: StateCheck | null;
99	  /** Set when spelling was forgiven and every result corrects to the same words. */
100	  correctedTo: Correction | null;
101	  /** A status that was left out of the name, unless the Status filter already asks for it. */
102	  statusInText: Status | null;
103	}
104	
105	export interface CorrectedWord {
106	  text: string;
107	  /** False when the word was typed right, or only half typed. */
108	  corrected: boolean;
109	}
110	
111	export interface Correction {
112	  /** In the company's own order and capitals. */
113	  words: CorrectedWord[];
114	  /** How many of the results have these words in an old name, not the current one. */
115	  oldName: "all" | "some" | "none";
116	}
117	
118	export interface StateCheck {
119	  typed: State;
120	  actual: State;
121	}
122	
123	export interface StateInText {
124	  state: State;
125	  /** How many of the matches are in that state, before filters. */
126	  inState: number;
127	  /** The state filter, when it disagrees with the typed state. The filter wins. */
128	  filterState: State | null;
129	}
130	
131	export interface YearInText {
132	  year: string;
133	  /** How many of the matches are from that year, after filters. */
134	  inYear: number;
135	}
136	
137	export interface NumberCheck {
138	  number: string;
139	  /** The rest of the text. Empty when only a number was typed. */
140	  name: string;
141	  /**
142	   * "name_differs": the text names another company. "name_unconfirmed": it names no
143	   * company we know. "old_name" is not a mistake: it is what the company was called.
144	   */
145	  problem: "not_found" | "name_differs" | "name_unconfirmed" | "old_name";
146	}
147	
148	export interface Filters {
149	  state?: State;
150	  status?: Status;
151	}
152	
153	interface Entry {
154	  company: Company;
155	  current: ParsedName;
156	  old: ParsedName | null;
157	  sameNameCount: number;
158	}
159	
160	interface Query extends ParsedName {
161	  number: string;
162	}
163	
164	interface NameSearch {
165	  matches: Match[];
166	  searchedText: string;
167	  query: Query;
168	  state: State | null;
169	  status: Status | null;
170	  year: string | null;
171	  ignored: string[];
172	  /** Words that were changed to find anything: repeated letters shortened, joined words split. */
173	  changed: string[];
174	}
175	
176	interface NumberSearch {
177	  matches: Match[];
178	  numberCheck: NumberCheck | null;
179	  stateCheck: StateCheck | null;
180	}
181	
182	const toQuery = (text: string): Query => ({ ...parseName(text), number: compact(text) });
183	const passes = (company: Company, { state, status }: Filters) =>
184	  (!state || company.state === state) && (!status || company.status === status);
185	const joined = (n: ParsedName) => n.base.replaceAll(" ", "");
186	
187	function matchName(
188	  q: Query,
189	  name: ParsedName,
190	  isOld: boolean,
191	  allowTypos: boolean,
192	  legalGuess: LegalGuess,
193	): ReasonType | null {
194	  if (q.base === name.base) {
195	    if (q.form === name.form) return isOld ? "exact_old_name" : "exact_name";
196	    if (q.form === null) return isOld ? "exact_old_name" : "name_without_legal_form";
197	    return isOld ? "old_name_different_legal_form" : "different_legal_form";
198	  }
199	  const typed = q.base.split(" ");
200	  if (pairWords(typed, name.words, startsWord, legalGuess)) return "partial";
201	  return allowTypos && pairMisspelt(typed, name, legalGuess) ? "misspelling" : null;
202	}
203	
204	interface Misspelt {
205	  /** The positions in the name that the typed words stand for. */
206	  positions: number[];
207	  /** The words only fit once a space was moved. */
208	  respaced: boolean;
209	}
210	
211	function pairMisspelt(typed: string[], name: ParsedName, legalGuess: LegalGuess): Misspelt | null {
212	  const pairs = pairWords(typed, name.words, startsOrMisspellsWord, legalGuess);
213	  if (pairs) return { positions: pairs, respaced: false };
214	  // Spacing slips: "blue peak infra", "kaveriyatrading".
215	  if (isCloseSpelling(typed.join(""), joined(name))) {
216	    return { positions: name.base.split(" ").map((_, i) => i), respaced: true };
217	  }
218	  for (let i = 0; i + 1 < typed.length; i++) {
219	    const pair = typed[i]! + typed[i + 1]!;
220	    // The joined pair must be spelled right, or "chandik ago" would match every Chandika.
221	    const test: typeof startsWord = (word, target, isLast) =>
222	      word === pair ? word === target : startsOrMisspellsWord(word, target, isLast);
223	    const merged = pairWords(typed.toSpliced(i, 2, pair), name.words, test, legalGuess);
224	    if (merged) return { positions: merged, respaced: true };
225	  }
226	  return null;
227	}
228	
229	function matchNumber(number: string, companyNumber: string, allowTypos: boolean): ReasonType | null {
230	  if (number === companyNumber) return "exact_number";
231	  if (!/\d/.test(number)) return null;
232	  // The start of the number, or its last six digits (the registration number).
233	  if (number.length >= 4 && companyNumber.startsWith(number)) return "partial";
234	  if (/^\d{6}$/.test(number) && companyNumber.endsWith(number)) return "partial";
235	  const nearlyComplete = Math.abs(number.length - companyNumber.length) <= 2;
236	  return allowTypos && nearlyComplete && editDistance(number, companyNumber) <= 2 ? "misspelling" : null;
237	}
238	
239	function messageFor(type: ReasonType, field: MatchedField, company: Company): string {
240	  if (field === "oldName") {
241	    const formerly = `Formerly ${company.oldName}`;
242	    if (type === "misspelling") return `${formerly} (close spelling)`;
243	    if (type === "old_name_different_legal_form") return `${formerly} (different legal form)`;
244	    return formerly;
245	  }
246	  if (field === "companyNumber") {
247	    if (type === "exact_number") return "Exact company number";
248	    if (type === "partial") return "Part of the company number";
249	    return "Close to this company number, not an exact match";
250	  }
251	  switch (type) {
252	    case "exact_name":
253	      return "Exact name";
254	    case "name_without_legal_form":
255	      return "Same name";
256	    case "different_legal_form":
257	      return "Same name, different legal form";
258	    case "misspelling":
259	      return "Close spelling";
260	    default:
261	      return "Name contains your words";
262	  }
263	}
264	
265	function bestReason(q: Query, entry: Entry, allowTypos: boolean, legalGuess: LegalGuess): MatchReason | null {
266	  const { company, current, old } = entry;
267	  const found: [ReasonType | null, MatchedField][] = [
268	    [matchName(q, current, false, allowTypos, legalGuess), "name"],
269	    [old && matchName(q, old, true, allowTypos, legalGuess), "oldName"],
270	    [matchNumber(q.number, company.companyNumber, allowTypos), "companyNumber"],
271	  ];
272	  let best: MatchReason | null = null;
273	  for (const [type, field] of found) {
274	    // Strictly better only, so a current name wins a tie with an old name.
275	    if (type && (!best || REASON_ORDER.indexOf(type) < REASON_ORDER.indexOf(best.type))) {
276	      best = { type, field, message: messageFor(type, field, company) };
277	    }
278	  }
279	  return best;
280	}
281	
282	const tieBreak = (c: Company) => [c.name, c.state, c.incorporated, c.companyNumber].join("|");
283	
284	export function createSearch(companies: readonly Company[]) {
285	  const nameCounts = new Map<string, number>();
286	  for (const { name } of companies) nameCounts.set(name, (nameCounts.get(name) ?? 0) + 1);
287	
288	  const entries: Entry[] = companies.map((company) => ({
289	    company,
290	    current: parseName(company.name),
291	    old: company.oldName ? parseName(company.oldName) : null,
292	    sameNameCount: nameCounts.get(company.name)!,
293	  }));
294	  const vocabulary = new Set(entries.flatMap((e) => [...e.current.words, ...(e.old?.words ?? [])]));
295	
296	  const splitJoinedWords = createSplitter(vocabulary);
297	
298	  const allNames = entries.flatMap((e) => (e.old ? [e.current, e.old] : [e.current]));
299	  const allBases = [...new Set(allNames.map((n) => n.base))].map((base) => base.split(" "));
300	
301	  /** Best reason per company. Spelling slips are only forgiven when asked. */
302	  function findAll(q: Query, text: string, allowTypos: boolean): Match[] {
303	    const scan = (legalGuess: LegalGuess) =>
304	      entries.flatMap((entry) => {
305	        const reason = bestReason(q, entry, allowTypos, legalGuess);
306	        return reason ? [{ entry, reason }] : [];
307	      });
308	    // "manthan l" means Logistics before it means Limited.
309	    let found = scan("after_name");
310	    if (found.length === 0) found = scan("always");
311	
312	    const typedName = text.trim().toLowerCase();
313	    // Lower sorts first. After the reason, prefer current names, then the closest
314	    // wording. Ties go by name, state and date, never by which company looks "better".
315	    const sortKey = ({ entry, reason }: (typeof found)[number]) => {
316	      const name = reason.field === "oldName" ? entry.old! : entry.current;
317	      return [
318	        REASON_ORDER.indexOf(reason.type),
319	        reason.field === "oldName" ? 1 : 0,
320	        entry.company.name.toLowerCase() === typedName ? 0 : 1,
321	        name.base.split(" ").length,
322	        q.form === null || q.form === name.form ? 0 : 1,
323	      ];
324	    };
325	    return found
326	      .map((f) => ({ ...f, key: sortKey(f) }))
327	      .sort((a, b) => {
328	        const i = a.key.findIndex((value, n) => value !== b.key[n]);
329	        if (i >= 0) return a.key[i]! - b.key[i]!;
330	        return tieBreak(a.entry.company) < tieBreak(b.entry.company) ? -1 : 1;
331	      })
332	      .map(({ entry, reason }) => ({
333	        company: entry.company,
334	        reason,
335	        sameNameCount: entry.sameNameCount,
336	      }));
337	  }
338	
339	  function findClosest(q: Query): ClosestName[] {
340	    const [brand, ...others] = q.base.split(" ");
341	    const scored = entries.flatMap(({ company, current, old, sameNameCount }) => {
342	      const viaOldName = !fitsBrand(brand!, current.words[0]!);
343	      const name = viaOldName ? old : current;
344	      if (!name || !fitsBrand(brand!, name.words[0]!)) return [];
345	      const related = others.filter((o) => name.words.slice(1).some((w) => isRelatedWord(o, w))).length;
346	      const length = name.base.split(" ").length;
347	      return [{ closest: { company, viaOldName, sameNameCount }, related, length }];
348	    });
349	    const most = Math.max(0, ...scored.map((s) => s.related));
350	    return scored
351	      .filter((s) => s.related === most)
352	      .sort(
353	        (a, b) =>
354	          Number(a.closest.viaOldName) - Number(b.closest.viaOldName) ||
355	          a.length - b.length ||
356	          (tieBreak(a.closest.company) < tieBreak(b.closest.company) ? -1 : 1),
357	      )
358	      .map((s) => s.closest);
359	  }
360	
361	  const browse = (filters: Filters): Match[] =>
362	    entries
363	      .filter((e) => passes(e.company, filters))
364	      .sort((a, b) => (tieBreak(a.company) < tieBreak(b.company) ? -1 : 1))
365	      .map(({ company, sameNameCount }) => ({
366	        company,
367	        sameNameCount,
368	        reason: { type: "fits_filters", field: null, message: "Fits your filters" },
369	      }));
370	
371	  /** Names in use today only, so the list reads like an index. */
372	  const browseLetter = (letter: string): Match[] =>
373	    browse({})
374	      .filter((m) => m.company.name.toUpperCase().startsWith(letter))
375	      .map((m) => ({
376	        ...m,
377	        reason: { type: "starts_with", field: "name", message: `Starts with ${letter}` },
378	      }));
379	
380	  /** Before filters. Returns a status when the text has nothing to search for. */
381	  function findByName(text: string): NameSearch | SearchStatus {
382	    const asTyped = findSpelled(text);
383	    if (typeof asTyped === "string" || asTyped.matches.length > 0) return asTyped;
384	    return findChanged(shortenRepeats(text)) ?? asTyped;
385	  }
386	
387	  /** The first of these rewritten texts that finds a name. */
388	  function findChanged(rewritten: { text: string; words: string[] }[]): NameSearch | null {
389	    for (const { text, words } of rewritten) {
390	      const found = findSpelled(text);
391	      if (typeof found === "string" || found.matches.length === 0 || found.searchedText === "") continue;
392	      // However well it fits now, it was not typed that way.
393	      const matches = found.matches.map((m): Match => {
394	        const field = m.reason.field ?? "name";
395	        const message = messageFor("misspelling", field, m.company);
396	        return { ...m, reason: { type: "misspelling", field, message } };
397	      });
398	      return { ...found, matches, changed: words };
399	    }
400	    return null;
401	  }
402	
403	  /** Every part has to be in the name, so "ramanthan" is never taken for Rajasthan. */
404	  function findSplit(text: string): NameSearch | null {
405	    for (const split of splitJoinedWords(text)) {
406	      const found = findChanged([split]);
407	      const parts = parseName(split.words.join(" ")).words;
408	      const readsState = !split.state || found?.state === split.state;
409	      if (found && readsState && parts.every((part) => found.query.words.includes(part))) return found;
410	    }
411	    return null;
412	  }
413	
414	  /** The words every result corrects to, or null when they differ. */
415	  function findCorrection({ matches, query, changed }: NameSearch): Correction | null {
416	    const isSpelling = ({ reason }: Match) =>
417	      reason.type === "misspelling" && reason.field !== "companyNumber";
418	    if (matches.length === 0 || !matches.every(isSpelling)) return null;
419	
420	    const typed = query.base.split(" ");
421	    const results = matches.map(({ company, reason }) => {
422	      const written = reason.field === "oldName" ? company.oldName! : company.name;
423	      const name = parseName(written);
424	      const display = written.replace(/[()]/g, "").split(" ");
425	      const fit = pairMisspelt(typed, name, "after_name") ?? pairMisspelt(typed, name, "always");
426	      if (!fit) return { words: [], form: name.form };
427	      const words = fit.positions
428	        .sort((a, b) => a - b)
429	        .filter((i) => !LEGAL_WORDS.has(name.words[i]!))
430	        .map((i): CorrectedWord => {
431	          const word = name.words[i]!;
432	          const typedRight = typed.some(
433	            (t) => (fit.respaced ? word === t : word.startsWith(t)) && !changed.includes(t),
434	          );
435	          return { text: display[i]!, corrected: !typedRight };
436	        });
437	      return { words, form: name.form };
438	    });
439	    const first = results[0]!;
440	    const same = (words: CorrectedWord[]) => words.map((w) => w.text.toLowerCase()).join(" ");
441	    if (first.words.length === 0 || results.some((r) => same(r.words) !== same(first.words))) return null;
442	
443	    // A typed ending is only repeated when it is true of every result.
444	    const ending = query.form !== null && results.every((r) => r.form === query.form) ? query.form : null;
445	    const endingWords = (ending?.split(" ") ?? []).map((w) => ({
446	      text: w[0]!.toUpperCase() + w.slice(1),
447	      corrected: false,
448	    }));
449	    const viaOldName = matches.filter((m) => m.reason.field === "oldName").length;
450	    return {
451	      words: [...first.words, ...endingWords],
452	      oldName: viaOldName === 0 ? "none" : viaOldName === matches.length ? "all" : "some",
453	    };
454	  }
455	
456	  function findSpelled(text: string): NameSearch | SearchStatus {
457	    const found = findWithoutExtras(text);
458	    if (typeof found === "string" || found.matches.length > 0) return found;
459	    // "Delhi Foods": nothing has that name, so read Delhi as a state after all.
460	    const extras = removeExtraWords(text, true);
461	    const query = toQuery(extras.text);
462	    if (!extras.state || query.base.length < 2) return found;
463	    for (const allowTypos of [false, true]) {
464	      const matches = findAll(query, extras.text, allowTypos);
465	      if (matches.length > 0) return { ...extras, matches, searchedText: extras.text, query, changed: [] };
466	    }
467	    return found;
468	  }
469	
470	  function findWithoutExtras(text: string): NameSearch | SearchStatus {
471	    const typed = toQuery(text);
472	    if (typed.words.length === 0) return "no_searchable_text";
473	    if (typed.base.length < 2) return "too_general";
474	
475	    const extras = removeExtraWords(text);
476	    const trimmed = toQuery(extras.text);
477	    const hasExtras = extras.state !== null || extras.ignored.length > 0;
478	
479	    // The text as typed always comes first, so extra words are only dropped when needed,
480	    // and spelling is only forgiven when nothing matches without it.
481	    for (const allowTypos of [false, true]) {
482	      const matches = findAll(typed, text, allowTypos);
483	      if (matches.length > 0) {
484	        return {
485	          matches,
486	          searchedText: text,
487	          query: typed,
488	          state: null,
489	          status: null,
490	          year: null,
491	          ignored: [],
492	          changed: [],
493	        };
494	      }
495	      if (!hasExtras || trimmed.base.length < 2) continue;
496	      const looser = findAll(trimmed, extras.text, allowTypos);
497	      if (looser.length > 0) {
498	        return { ...extras, matches: looser, searchedText: extras.text, query: trimmed, changed: [] };
499	      }
500	    }
501	    if (trimmed.base.length < 2) {
502	      if (!extras.state) {
503	        // Only a status or year was typed ("Active"), so there was no name to find.
504	        const hasOther = extras.status !== null || /\d/.test(text);
505	        return hasOther
506	          ? { ...extras, matches: [], searchedText: text, query: typed, changed: [] }
507	          : "too_general";
508	      }
509	      return {
510	        ...extras,
511	        matches: browse({ state: extras.state }),
512	        searchedText: "",
513	        query: trimmed,
514	        changed: [],
515	      };
516	    }
517	    return { ...extras, matches: [], searchedText: extras.text, query: trimmed, changed: [] };
518	  }
519	
520	  /** Is this text the company's name today, its old name, or neither? */
521	  function whichName(text: string, { company }: Match): "current" | "old" | null {
522	    const { current, old } = entries.find((e) => e.company === company)!;
523	    const typed = [toQuery(text), toQuery(removeExtraWords(text).text)];
524	    const mentions = findMentions(text, allBases);
525	    const fits = (name: ParsedName) =>
526	      typed.some((q) => {
527	        const type = q.base ? matchName(q, name, false, true, "always") : "exact_name";
528	        return type !== null && type !== "different_legal_form";
529	      }) ||
530	      // Or the full name is somewhere inside longer text, such as an invoice line.
531	      mentions.some((m) => m.base === name.base && (m.form === null || m.form === name.form));
532	    if (fits(current)) return "current";
533	    return old && fits(old) ? "old" : null;
534	  }
535	
536	  /** A full name in the text that belongs to a company other than `own`, or used to. */
537	  function otherNameIn(text: string, own: Match[]): string | null {
538	    const ownNames = own.flatMap(({ company }) => {
539	      const { current, old } = entries.find((e) => e.company === company)!;
540	      return old ? [current, old] : [current];
541	    });
542	    const other = findMentions(text, allBases).find(
543	      ({ base, form }) =>
544	        !ownNames.some((n) => n.base === base) ||
545	        // The same words with another ending count only if such a company exists.
546	        allNames.some((n) => n.base === base && n.form === form),
547	    );
548	    return other ? `${other.base} ${other.form ?? ""}`.trim() : null;
549	  }
550	
551	  /** For text with a company number in it. The number decides; the name is checked against it. */
552	  function findByNumber(numbers: string[], rest: string): NumberSearch {
553	    const byNumber = (allowTypos: boolean) =>
554	      entries.flatMap(({ company, sameNameCount }): Match[] => {
555	        const types = numbers.map((n) => matchNumber(n, company.companyNumber, allowTypos));
556	        const type = (["exact_number", "partial", "misspelling"] as const).find((t) => types.includes(t));
557	        if (!type) return [];
558	        const message = messageFor(type, "companyNumber", company);
559	        return [{ company, sameNameCount, reason: { type, field: "companyNumber", message } }];
560	      });
561	    const number = numbers[0]!;
562	    const hasName = toQuery(rest).words.length > 0;
563	    // Right as far as it goes: the whole number, or the start of it.
564	    const certain = byNumber(false);
565	    const found = certain.length > 0 ? certain : byNumber(true);
566	    const names = hasName ? found.map((m) => whichName(rest, m)) : [];
567	    const nameFits = !hasName || names.some((n) => n !== null);
568	    const otherName = nameFits ? null : otherNameIn(rest, found);
569	
570	    if (certain.length > 0) {
571	      const only = certain.length === 1 ? certain[0]! : null;
572	      const typedStates = only ? findStateNames(rest) : [];
573	      const stateCheck =
574	        only && typedStates.length > 0 && !typedStates.includes(only.company.state)
575	          ? { typed: typedStates[0]!, actual: only.company.state }
576	          : null;
577	      const answer = (problem: NumberCheck["problem"] | null): NumberSearch => ({
578	        matches: certain,
579	        numberCheck: problem && { number, name: rest, problem },
580	        stateCheck,
581	      });
582	      if (nameFits || numbers.length > 1) return answer(only && names[0] === "old" ? "old_name" : null);
583	      if (!otherName) return answer("name_unconfirmed");
584	      return { ...answer("name_differs"), matches: withNameMatches(certain, rest, otherName) };
585	    }
586	    return {
587	      matches: found.length > 0 && nameFits ? found : withNameMatches(found, rest, otherName),
588	      numberCheck: { number, name: rest, problem: "not_found" },
589	      stateCheck: null,
590	    };
591	  }
592	
593	  /** The number and the name disagree, so show both sides and let the person decide. */
594	  function withNameMatches(byNumber: Match[], rest: string, otherName: string | null): Match[] {
595	    const listed = new Set(byNumber.map((m) => m.company));
596	    const search = (text: string) => {
597	      const found = toQuery(text).words.length > 0 ? findByName(text) : null;
598	      return found && typeof found === "object" ? found.matches : [];
599	    };
600	    let byName = search(rest);
601	    if (byName.length === 0 && otherName) byName = search(otherName);
602	    const rank = (m: Match) => (listed.has(m.company) ? -1 : REASON_ORDER.indexOf(m.reason.type));
603	    return [...byNumber, ...byName.filter((m) => !listed.has(m.company))].sort((x, y) => rank(x) - rank(y));
604	  }
605	
606	  return function search(text: string, filters: Filters = {}): SearchResult {
607	    const result = (status: SearchStatus, extra: Partial<SearchResult> = {}): SearchResult => ({
608	      status,
609	      matches: [],
610	      closest: [],
611	      startsWith: null,
612	      hiddenByFilters: 0,
613	      exactNameCount: 0,
614	      nameWithoutFormCount: 0,
615	      formerNameCount: 0,
616	      unknownWords: [],
617	      searchedText: text.trim(),
618	      ignoredWords: [],
619	      stateInText: null,
620	      yearInText: null,
621	      yearHiddenByFilters: 0,
622	      numberCheck: null,
623	      stateCheck: null,
624	      correctedTo: null,
625	      statusInText: null,
626	      ...extra,
627	    });
628	    /** Applies the filters and fills in the counts. `all` is every match before filters. */
629	    const answer = (all: Match[], extra: Partial<SearchResult>) => {
630	      const matches = all.filter((m) => passes(m.company, filters));
631	      const count = (type: ReasonType) => all.filter((m) => m.reason.type === type).length;
632	      return result(matches.length > 0 ? "ok" : all.length > 0 ? "filtered_out" : "no_match", {
633	        matches,
634	        hiddenByFilters: all.length - matches.length,
635	        exactNameCount: count("exact_name"),
636	        nameWithoutFormCount: count("name_without_legal_form"),
637	        formerNameCount: count("exact_old_name"),
638	        ...extra,
639	      });
640	    };
641	
642	    if (!text.trim()) {
643	      if (!filters.state && !filters.status) return result("empty");
644	      const matches = browse(filters);
645	      return result(matches.length > 0 ? "ok" : "no_match", { matches });
646	    }
647	    if (text.length > MAX_QUERY_LENGTH) return result("too_long");
648	    if (/^[a-z]$/i.test(text.trim())) {
649	      const letter = text.trim().toUpperCase();
650	      return answer(browseLetter(letter), { startsWith: letter, searchedText: letter });
651	    }
652	
653	    const { numbers, rest } = extractNumbers(text);
654	    if (numbers.length > 0) {
655	      const { matches, numberCheck, stateCheck } = findByNumber(numbers, rest);
656	      return answer(matches, { numberCheck, stateCheck });
657	    }
658	
659	    let found = findByName(rest || text);
660	    if (typeof found === "string") return result(found);
661	    // A missing space must not change what is found, so the split text replaces a guess.
662	    // Anything that fits as typed stays as it is.
663	    if (found.matches.every((m) => m.reason.type === "misspelling")) {
664	      found = findSplit(rest || text) ?? found;
665	    }
666	    const { matches, query, searchedText, state, status, year, ignored } = found;
667	
668	    if (matches.length === 0) {
669	      const isKnown = (typed: string) =>
670	        [...vocabulary].some((word) => startsOrMisspellsWord(typed, word, false));
671	      const allClosest = findClosest(query);
672	      const closest = allClosest.filter((c) => passes(c.company, filters));
673	      return result("no_match", {
674	        closest,
675	        hiddenByFilters: allClosest.length - closest.length,
676	        unknownWords: query.base.split(" ").filter((w) => !isKnown(w)),
677	      });
678	    }
679	
680	    // A typed state or year is a hint, not a filter: its companies move up, and the rest stay.
681	    const isInState = (m: Match) => m.company.state === state;
682	    const inState = state ? matches.filter(isInState) : [];
683	    const isInYear = (m: Match) => year !== null && m.company.incorporated.startsWith(year);
684	    const place = (m: Match) => (state && !isInState(m) ? 2 : 0) + (year && !isInYear(m) ? 1 : 0);
685	    const ordered = [...matches].sort((a, b) => place(a) - place(b));
686	    const inYear = matches.filter(isInYear);
687	    const shownInYear = inYear.filter((m) => passes(m.company, filters)).length;
688	    return answer(ordered, {
689	      yearHiddenByFilters: inYear.length - shownInYear,
690	      searchedText,
691	      ignoredWords: ignored,
692	      yearInText: year ? { year, inYear: shownInYear } : null,
693	      correctedTo: findCorrection(found),
694	      statusInText: status === filters.status ? null : status,
695	      stateInText: state && {
696	        state,
697	        inState: inState.length,
698	        filterState: filters.state && filters.state !== state ? filters.state : null,
699	      },
700	    });
701	  };
702	}
703	import data from "../../data/companies.json";
704	import { createSearch } from "../search";
705	import { createRelated } from "../search/related";
706	import { aToZ } from "./a-to-z";
707	import type { Company } from "./types";
708	
709	// The JSON was checked when it was generated from companies.csv.
710	const companies = data as Company[];
711	
712	// Built once per server process, on first use.
713	let search: ReturnType<typeof createSearch> | undefined;
714	let related: ReturnType<typeof createRelated> | undefined;
715	
716	export function getSearch() {
717	  search ??= createSearch(companies);
718	  return search;
719	}
720	
721	export function getRelated(company: Company) {
722	  related ??= createRelated(companies);
723	  return related(company);
724	}
725	
726	export const getAllCompanies = (): readonly Company[] => companies;
727	
728	let sorted: Company[] | undefined;
729	
730	/** The home page sends only these, so it stays small. The rest load when asked for. */
731	export const getFirstCompanies = (count: number) => (sorted ??= aToZ(companies)).slice(0, count);
732	
733	/** For the home page, so the numbers always match the data. */
734	export const getStats = () => ({
735	  companies: companies.length,
736	  states: new Set(companies.map((c) => c.state)).size,
737	});
738	
739	export const getCompany = (companyNumber: string) =>
740	  companies.find((c) => c.companyNumber === companyNumber);
741	/** Every state in the data, with the code used inside its company numbers. */
742	export const STATE_CODES = {
743	  Delhi: "DL",
744	  Gujarat: "GJ",
745	  Karnataka: "KA",
746	  Kerala: "KL",
747	  Maharashtra: "MH",
748	  Rajasthan: "RJ",
749	  "Tamil Nadu": "TN",
750	  Telangana: "TG",
751	  "Uttar Pradesh": "UP",
752	  "West Bengal": "WB",
753	} as const;
754	
755	export const STATUSES = ["Active", "Amalgamated", "Strike Off", "Under Liquidation"] as const;
756	
757	export type State = keyof typeof STATE_CODES;
758	export type Status = (typeof STATUSES)[number];
759	
760	export interface Company {
761	  companyNumber: string;
762	  name: string;
763	  oldName: string | null;
764	  state: State;
765	  /** YYYY-MM-DD */
766	  incorporated: string;
767	  status: Status;
768	  paidUpCapitalInr: number;
769	}
770	// Turns companies.csv into the JSON the app bundles. A bad row stops the build.
771	import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
772	import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
773	
774	try {
775	  const companies = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
776	  mkdirSync("src/data", { recursive: true });
777	  writeFileSync("src/data/companies.json", JSON.stringify(companies));
778	  console.log(`Checked ${companies.length} companies and wrote src/data/companies.json`);
779	} catch (error) {
780	  console.error(error instanceof Error ? error.message : error);
781	  process.exit(1);
782	}
783	
```

## Claude used a tool: Read

_2026-12-31T11:03:56.374Z_

```json
{
  "file_path": "C:\\Users\\polsu\\.claude\\projects\\d--File-Share\\f072a273-4657-4155-8c6a-0d4b29e5edde\\tool-results\\bl9113qhb.txt",
  "offset": 20
}
```

## Tool result

_2026-12-31T11:03:56.448Z_

```
20	4. **Match** ([search/index.ts](src/lib/search/index.ts)). The text is compared with every company's number, name and old name. No name fits "kaveria trading" as typed, so a second pass allows small spelling mistakes: one letter in words of five to seven letters, two in longer ones, none in shorter ones. "kaveria" is one letter from "kaveriya", so six companies match.
21	5. **Rank.** Matches are sorted by reason, and each keeps its reason: here, `misspelling`. Ties go by name, state and date, never by which company looks better.
22	6. **Filter.** Karnataka leaves two companies. The other four are counted, not forgotten.
23	7. **Page.** Every match corrects to the same words, so it says "Showing results for **Kaveriya** Trading", lists the two companies, and adds "Your filters are hiding 4 matches".
24	
25	Opening one goes to `/company/<number>`. [related.ts](src/lib/search/related.ts) finds companies with the same or a similar name, and warns if the company's old name now belongs to someone else.
26	
27	**When step 4 finds nothing as typed,** the search tries again in a fixed order and says what it changed. It leaves out a state, status, year or words like "The" ([extra-words.ts](src/lib/search/extra-words.ts)), then forgives spelling, then reads a first word such as "Delhi" as a state, then shortens repeated letters. If there is still nothing, or only close spellings, it splits joined words such as "vasundraelect" ([split-words.ts](src/lib/search/split-words.ts)). Every part must then be in the name found, or be a full state name.
28	
29	## What could go wrong
30	
31	| Problem | What handles it |
32	|---|---|
33	| Bad data | The build stops and lists every bad row by line number |
34	| A slow answer arrives after a newer search | Older requests are cancelled |
35	| The API fails or the phone is offline | A clear message and "Try again" |
36	| A pasted name and number disagree | A warning, with both sides shown |
37	| A weak guess looks like a match | Suggestions are a separate field in the API, with their own label and style |
38	| A mistyped company link | A 404 page with a search box, already filled in |
39	| Copying is blocked | The button never shows a tick, and says how to copy by hand |
40	
41	## How good the search is
42	
43	`npm run quality` runs searches with known right answers and lists every failure. The answers come from the CSV, not from what the search shows.
44	
45	| Searches | Right one first, before | After |
46	|---|---|---|
47	| Hand-written (17) | 12 (70.5%) | 16 (94.1%) |
48	| Generated from the list (2,244) | 2,230 (99.3%) | 2,244 (100%) |
49	| All failures | 19 | 1 |
50	
51	Three fixes made the difference: "in" before a state ("Foods in Delhi") was read as the start of "India", a year did not put its companies first, and "textile companies in Kerala" found nothing. One of them exposed a gap in the report itself, which had accepted wrong companies when the right one was missing. Counted the stricter way used today, the old search had 44 failures, not 19.
52	
53	The one failure left is "Manthan Logistics, Telangana branch".
54	
55	**How much to trust this.** The generated searches are made from the same list and test what I thought of, so 100% there does not mean real people always succeed. The hand-written ones are better evidence, but there are only 17. A third group of 69 searches was written by an AI. They all pass, and are counted apart because no real person typed them.
56	
57	The saved reports are in [quality/](quality): `before.txt`, `before-stricter.txt` and `after.txt`.
58	
59	## How far this design goes
60	
61	Every search checks every company, so the work grows with the list. `npm run scale` measures it with made-up companies in the same proportions as the real list. They go to a temporary folder and are deleted.
62	
63	| Companies | Load | Memory for the data | Whole process | Median search | 95% finish within | Slowest |
64	|---|---|---|---|---|---|---|
65	| 600 | 23 ms | 0.3 MB | 54 MB | 0.8 ms | 16 ms | 23 ms |
66	| 5,000 | 125 ms | 4.3 MB | 62 MB | 4.9 ms | 139 ms | 170 ms |
67	| 10,000 | 209 ms | 8.5 MB | 76 MB | 9.3 ms | 275 ms | 365 ms |
68	| 20,000 | 510 ms | 17 MB | 101 MB | 18 ms | 548 ms | 640 ms |
69	| 40,000 | 895 ms | 34 MB | 127 MB | 33 ms | 1,032 ms | 1,340 ms |
70	| 100,000 | 2,180 ms | 85 MB | 230 MB | 77 ms | **2,140 ms** | 3,147 ms |
71	
72	Measured on 31 December 2026 on a laptop (Ryzen 5 6600H, Node 24), with 220 searches per size: 20 each of 11 kinds. This is the search alone, without the network. The live server will differ.
73	
74	**It gets too slow somewhere above 7,000 companies.** At 7,000, 95% of searches finish within 183 ms; by 10,000 that is 275 ms, and at 40,000 it is about a second. The median hides this, because only two kinds of search are slow:
75	
76	| At 100,000 companies | Median |
77	|---|---|
78	| Company number | 15 ms |
79	| Full name | 72 ms |
80	| Name with "in" and a state | 234 ms |
81	| Misspelt name | 1,454 ms |
82	| Name that is not in the list | 2,142 ms |
83	
84	Both go through the second, spelling pass, which compares the typed words with every word of every name. Node handles one search at a time, so one slow search also holds up everyone else on that server.
85	
86	**What I would change, in order.** None of this is built.
87	
88	1. **Compare each different word once.** The 100,000 companies have 474,485 words in their names, but only 4,207 different ones. Find which of those are close to the typed word, then look up the companies that use them. This removes the main cost and keeps the rules and the ranking.
89	2. **Look up exact names and company numbers directly** instead of scanning for them.
90	3. **Move the data out of memory** once loading takes too long for the first visitor after a server starts.
91	
92	## Why there is no database
93	
94	The whole list is 61 KB and changes only when the site is rebuilt. Held in memory, 600 companies take less than 1 MB and a typical search about 1 ms. A database would add a network call, a password to protect and something else that can fail, and would find nothing more.
95	
96	At FileSure's size the answer is different:
97	
98	- **Storage and search:** a database holds the records, and a search index (OpenSearch, or PostgreSQL with trigram matching) finds perhaps 200 candidates. The ranking rules here then order those, so results stay explainable.
99	- **Counts:** "5 companies have this exact name" must come from an indexed query on the cleaned name, not from the candidates, or it could be wrong.
100	- **Updates:** new filings arrive all the time. Bad records are set aside and reported instead of stopping everything.
101	- **Company pages:** built on first visit and cached, then refreshed when the record changes.
102	- **Data model:** a company can have several old names, each with dates, and LLPs have a different number format. Today's checks accept only what is in this CSV.
103	- **Operations:** rate limits on the API, monitoring, and a log of searches that found nothing, to improve matching.
104	
105	The page and the API's request and response could stay much as they are. The search module is the part to replace, and its tests describe what the replacement must do.
106	
107	## Known limits
108	
109	| Search | What happens | Why |
110	|---|---|---|
111	| `chsdik` | Nothing is found or suggested | It is three letters from "Chandika", and the limit is two. Allowing more would link names that are simply different |
112	| `manthanlogisticstelengana` | Nothing is found | A state joined to a name must be spelled right. "manthan logistics telengana", with spaces, works |
113	| `vasundhraele` | Nothing is found | An unfinished word joined to a name needs at least four letters; `vasundhraelec` works |
114	| `kaveripackaging` | Finds Kaveriya Packaging as a close spelling | The page labels it, but "Kaveri" could be another company |
115	| `Chandra Textiles` | Finds Chandika Textiles as a close spelling | "Chandra" is a real word, but one that is not in the list |
116	| `Manthan Logistics, Telangana branch` | No match, only the closest names | Ignoring more words risks dropping part of a real name |
117	
118	Names must be typed in English letters. The CSV has no dates for name changes, so the page can say "Formerly X" but not when.
119	import { readFileSync } from "node:fs";
120	import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
121	import type { Company } from "../src/lib/companies/types";
122	import { createSearch } from "../src/lib/search";
123	import { checkAiWritten, judge, readAiWritten } from "./ai-written";
124	import { LIKELIHOODS, readHandWritten, TYPES, type Expectation } from "./expected";
125	import { generateSearches } from "./generated";
126	
127	// npm run quality              measures the search and lists every failure
128	// npm run quality -- --check   only checks the expected answers against companies.csv; nothing is searched
129	
130	/** What the page shows before "Show more". */
131	const FIRST_PAGE = 20;
132	const WANTED = 40;
133	
134	const companies = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
135	const handWritten = readHandWritten(readFileSync("quality/hand-written.txt", "utf8"), companies);
136	const aiWritten = readAiWritten(readFileSync("quality/ai-written-searches-expected.csv", "utf8"));
137	const describe = (c: Company) =>
138	  `${c.companyNumber}  ${c.name}${c.oldName ? ` (formerly ${c.oldName})` : ""}, ${c.state}`;
139	
140	if (process.argv.includes("--check")) {
141	  for (const { query, type, likelihood, right, alsoFine } of handWritten) {
142	    const others = [...alsoFine].filter((c) => !right.has(c)).length;
143	    console.log(`\n${query}  [${type}, ${likelihood}]`);
144	    console.log(right.size > 0 ? [...right].map((c) => `  ${describe(c)}`).join("\n") : "  nothing");
145	    if (others > 0) console.log(`  also fine: ${others} more`);
146	  }
147	  console.log(`\n${handWritten.length} hand-written searches, all readable. The goal is at least ${WANTED}.`);
148	  const doubts = checkAiWritten(aiWritten, companies);
149	  console.log(`\n${aiWritten.length} AI-written searches, ${doubts.length} remarks about the expected answers`);
150	  for (const doubt of doubts) console.log(`  ${doubt}`);
151	  process.exit();
152	}
153	
154	interface Outcome extends Expectation {
155	  first: boolean;
156	  topFive: boolean;
157	  wrong: Company[];
158	  problems: string[];
159	}
160	
161	const search = createSearch(companies);
162	
163	function run(expected: Expectation): Outcome {
164	  const { matches } = search(expected.query);
165	  const shown = matches.map((m) => m.company);
166	  const { right, alsoFine } = expected;
167	  // "Also fine" means fine next to the right one. Without it, they only mislead.
168	  const isRightShown = shown.some((c) => right.has(c));
169	  const wrong = shown.filter((c) => !right.has(c) && !(isRightShown && alsoFine.has(c)));
170	  const problems: string[] = [];
171	
172	  const page = new Set(shown.slice(0, FIRST_PAGE));
173	  const missing = [...right].filter((c) => !page.has(c));
174	  const position = shown.findIndex((c) => right.has(c));
175	  if (right.size > 0) {
176	    if (shown.length === 0) problems.push("nothing found");
177	    else if (missing.length > 0) problems.push(`${missing.length} of ${right.size} right companies not on the first page`);
178	    if (position > 0) problems.push(`first right company is number ${position + 1}`);
179	  }
180	  if (wrong.length > 0) problems.push(`${wrong.length} wrong, such as ${wrong[0]!.name}`);
181	
182	  // These are all spelled right, so the page must not say it corrected them.
183	  const isSpelledRight = expected.type !== "typo" && expected.type !== "company number";
184	  if (isSpelledRight && right.size > 0 && matches[0]?.reason.type === "misspelling") {
185	    problems.push("called a spelling correction");
186	  }
187	
188	  const allShown = missing.length === 0;
189	  return {
190	    ...expected,
191	    first: right.size === 0 ? shown.length === 0 : allShown && position === 0,
192	    topFive: right.size === 0 ? shown.length === 0 : allShown && position < 5,
193	    wrong,
194	    problems,
195	  };
196	}
197	
198	const share = (part: number, whole: number) =>
199	  whole === 0 ? "-" : `${part}/${whole} ${(Math.floor((part / whole) * 1000) / 10).toFixed(1)}%`;
200	
201	function table(title: string, outcomes: Outcome[]) {
202	  const row = (cells: string[]) => console.log(cells.map((c, i) => c.padEnd(i === 0 ? 18 : 20)).join("").trimEnd());
203	  const count = (list: Outcome[], test: (o: Outcome) => boolean) => share(list.filter(test).length, list.length);
204	  console.log(`\n${title}`);
205	  row(["type", "right one first", "right one in top 5", "wrong one shown"]);
206	  for (const type of [...TYPES, "all"]) {
207	    const list = outcomes.filter((o) => type === "all" || o.type === type);
208	    row([type, count(list, (o) => o.first), count(list, (o) => o.topFive), count(list, (o) => o.wrong.length > 0)]);
209	  }
210	}
211	
212	const outcomes = [...handWritten, ...generateSearches(companies)].map(run);
213	const byHand = outcomes.filter((o) => o.source === "hand-written");
214	const generated = outcomes.filter((o) => o.source !== "hand-written");
215	table(`HAND-WRITTEN (${byHand.length} of at least ${WANTED})`, byHand);
216	table(`GENERATED (${generated.length})`, generated);
217	console.log(`
218	"Right" needs every right company on the first page, so identical names count only when all are shown.
219	For no-match, "right" means nothing was shown.`);
220	
221	const failures = outcomes.filter((o) => o.problems.length > 0);
222	console.log(`\nFAILURES (${failures.length} of ${outcomes.length})`);
223	for (const likelihood of LIKELIHOODS) {
224	  for (const source of new Set(outcomes.map((o) => o.source))) {
225	    const inRule = outcomes.filter((o) => o.source === source && o.likelihood === likelihood);
226	    const failed = inRule.filter((o) => o.problems.length > 0);
227	    if (failed.length === 0) continue;
228	    console.log(`\n${likelihood} | ${source} | ${failed.length} of ${inRule.length} failed`);
229	    for (const o of failed) console.log(`  ${o.query}  ->  ${o.problems.join("; ")}`);
230	  }
231	}
232	
233	const judged = aiWritten.map((row) => judge(row, search(row.search)));
234	const passed = judged.filter((o) => o.problems.length === 0);
235	console.log(`
236	AI-WRITTEN (${judged.length}, not written by real people, and not counted above)
237	A search passes only if every expected company is shown, before all others, with old names below them.`);
238	console.log(`passed ${share(passed.length, judged.length)}`);
239	for (const variation of new Set(judged.map((o) => o.variation))) {
240	  const own = judged.filter((o) => o.variation === variation);
241	  console.log(`  ${variation.padEnd(38)}${share(own.filter((o) => o.problems.length === 0).length, own.length)}`);
242	}
243	for (const o of judged.filter((o) => o.viaClosest)) console.log(`  ${o.id} passed through "Closest names"`);
244	console.log(`\nAI-WRITTEN FAILURES (${judged.length - passed.length} of ${judged.length})`);
245	for (const o of judged.filter((o) => o.problems.length > 0)) console.log(`  ${o.id} ${o.search}  ->  ${o.problems.join("; ")}`);
246	import type { Company } from "../src/lib/companies/types";
247	import { hasPhrase, plainName, type Expectation, type Likelihood, type SearchType } from "./expected";
248	
249	/** At most this many searches per rule, spread evenly over the list. */
250	const PER_RULE = 100;
251	
252	const baseOf = (name: string) => plainName(name).replace(/( private)?( limited)?$/, "");
253	const capitals = (text: string) => text.replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
254	
255	/** Real companies that are not in the list, and nonsense. */
256	const NOT_LISTED = [
257	  "Zomato", "Infosys", "Tata Steels", "Reliance", "Wipro", "Flipkart", "Godrej", "Bajaj Electricals",
258	  "Havells", "Britannia Foods", "Apollo Healthcare", "Cipla", "Paytm", "Swiggy", "Mahindra Logistics",
259	  "Adani Infra", "Raymond Textiles", "Dabur", "Haldiram Foods", "Larsen and Toubro", "Zoho Software",
260	  "Amul", "Blue Star", "Patanjali Foods", "Sun Chemicals", "Asian Paints", "New Bharat Trading",
261	  "Shree Ganesh Traders", "Om Sai Packaging", "asdfgh", "aaaaaa", "qwerty", "xyz", "test", "12345",
262	];
263	
264	function sample<T>(items: T[]): T[] {
265	  if (items.length <= PER_RULE) return items;
266	  return Array.from({ length: PER_RULE }, (_, i) => items[Math.floor((i * items.length) / PER_RULE)]!);
267	}
268	
269	const dropLetter = (word: string, seed: number) => {
270	  const at = 1 + (seed % (word.length - 2));
271	  return word.slice(0, at) + word.slice(at + 1);
272	};
273	const swapLetters = (word: string, seed: number) => {
274	  const at = 1 + (seed % (word.length - 3));
275	  return word.slice(0, at) + word[at + 1] + word[at] + word.slice(at + 2);
276	};
277	
278	export function generateSearches(companies: Company[]): Expectation[] {
279	  const group = (names: (c: Company) => string | null) => {
280	    const groups = new Map<string, Company[]>();
281	    for (const c of companies) {
282	      const name = names(c);
283	      if (name) groups.set(name, [...(groups.get(name) ?? []), c]);
284	    }
285	    return groups;
286	  };
287	  const byBase = group((c) => baseOf(c.name));
288	  const byFull = group((c) => plainName(c.name));
289	  const byOldBase = group((c) => c.oldName && baseOf(c.oldName));
290	  const byOldFull = group((c) => c.oldName && plainName(c.oldName));
291	
292	  /** A name with every one of these words is a fair result, whatever else is in it. */
293	  const withWordsOf = (base: string) =>
294	    new Set(
295	      companies.filter((c) =>
296	        [c.name, c.oldName].some((name) => base.split(" ").every((word) => hasPhrase(name, word))),
297	      ),
298	    );
299	
300	  const all: Expectation[] = [];
301	  function rule<T>(
302	    source: string,
303	    type: SearchType,
304	    likelihood: Likelihood,
305	    items: T[],
306	    make: (item: T, seed: number) => { query: string; right: Company[]; base?: string; alsoFine?: Company[] },
307	  ) {
308	    sample(items).forEach((item, seed) => {
309	      const { query, right, base, alsoFine } = make(item, seed);
310	      const fine = base ? withWordsOf(base) : new Set(alsoFine);
311	      all.push({ query, type, likelihood, right: new Set(right), alsoFine: fine, source });
312	    });
313	  }
314	
315	  const bases = [...byBase];
316	  const single = (groups: Map<string, Company[]>) => [...groups].filter(([, held]) => held.length === 1);
317	  const shared = (groups: Map<string, Company[]>) => [...groups].filter(([, held]) => held.length > 1);
318	
319	  rule("full name", "exact name", "high", single(byFull), ([, right]) => ({
320	    query: right[0]!.name, right, base: baseOf(right[0]!.name),
321	  }));
322	  rule("name without its ending", "exact name", "high", single(byBase), ([base, right]) => ({ query: base, right, base }));
323	
324	  // Where a current company has the same name, it is meant just as well: see "identical names".
325	  rule("old name", "old name", "high", [...byOldFull].filter(([name]) => !byBase.has(baseOf(name))), ([name, right]) => ({
326	    query: right[0]!.oldName!, right, base: baseOf(name),
327	  }));
328	
329	  const byNumber = (start: string) => companies.filter((c) => c.companyNumber.startsWith(start));
330	  rule("full number", "company number", "high", companies, (c) => ({ query: c.companyNumber, right: [c] }));
331	  rule("number with spaces, small letters", "company number", "medium", companies, (c) => ({
332	    query: c.companyNumber.toLowerCase().replace(/^(.{6})(.{6})/, "$1 $2 "), right: [c],
333	  }));
334	  rule("number cut short by two", "company number", "medium", companies, ({ companyNumber: n }) => ({
335	    query: n.slice(0, -2), right: byNumber(n.slice(0, -2)),
336	  }));
337	  rule("number with one wrong digit", "company number", "medium", companies, (c, seed) => {
338	    const at = 15 + (seed % 6);
339	    const wrong = (Number(c.companyNumber[at]) + 5) % 10;
340	    return { query: c.companyNumber.slice(0, at) + wrong + c.companyNumber.slice(at + 1), right: [c] };
341	  });
342	
343	  const misspell = (edit: (words: string[], seed: number) => string[]) =>
344	    ([base, right]: [string, Company[]], seed: number) => ({ query: edit(base.split(" "), seed).join(" "), right, base });
345	  rule("a letter missing in the first word", "typo", "high", bases,
346	    misspell(([first, ...rest], seed) => [dropLetter(first!, seed), ...rest]));
347	  rule("two letters swapped in the first word", "typo", "medium", bases,
348	    misspell(([first, ...rest], seed) => [swapLetters(first!, seed), ...rest]));
349	  rule("a letter missing in the second word", "typo", "medium", bases.filter(([base]) => base.split(" ")[1]!.length > 4),
350	    misspell(([first, second, ...rest], seed) => [first!, dropLetter(second!, seed), ...rest]));
351	  rule("a letter missing in both words", "typo", "low", bases.filter(([base]) => base.split(" ")[1]!.length > 4),
352	    misspell(([first, second, ...rest], seed) => [dropLetter(first!, seed), dropLetter(second!, seed + 1), ...rest]));
353	
354	  for (const [pattern, likelihood] of [
355	    ["M/s *", "high"], ["The *", "medium"], ["* active", "medium"], ["find *", "low"], ["* company details", "medium"],
356	  ] as const) {
357	    rule(pattern, "extra words", likelihood, bases, ([base, right]) => ({
358	      query: pattern.replace("*", capitals(base)), right, base,
359	    }));
360	  }
361	
362	  const inState = [...group((c) => `${baseOf(c.name)}|${c.state}`)];
363	  for (const [pattern, likelihood] of [
364	    ["* STATE", "high"], ["*, STATE", "medium"], ["* in STATE", "high"], ["STATE *", "medium"],
365	  ] as const) {
366	    rule(pattern, "state words", likelihood, inState, ([, right]) => {
367	      const base = baseOf(right[0]!.name);
368	      return { query: pattern.replace("*", capitals(base)).replace("STATE", right[0]!.state), right, base };
369	    });
370	  }
371	
372	  rule("full name held by several", "identical names", "high", shared(byFull), ([, right]) => ({
373	    query: right[0]!.name, right, base: baseOf(right[0]!.name),
374	  }));
375	  rule("name without its ending, held by several", "identical names", "high", shared(byBase), ([base, right]) => ({
376	    query: base, right, base,
377	  }));
378	  rule("name of one company, old name of another", "identical names", "high",
379	    [...byOldBase].filter(([base]) => byBase.has(base)), ([base, former]) => ({
380	      query: capitals(base), right: [...byBase.get(base)!, ...former], base,
381	    }));
382	
383	  rule("not in the list", "no-match", "medium", NOT_LISTED, (query) => ({ query, right: [] }));
384	  rule("not in the list, with a state", "no-match", "low", NOT_LISTED.slice(0, 29), (name, seed) => ({
385	    query: `${name} ${companies[seed]!.state}`, right: [],
386	  }));
387	  return all;
388	}
389	import { parse } from "csv-parse/sync";
390	import type { Company } from "../src/lib/companies/types";
391	import type { SearchResult } from "../src/lib/search";
392	import { hasPhrase, plainName } from "./expected";
393	
394	// Searches written by an AI, not by real people. They are always reported on their own,
395	// and with a stricter rule than the rest: the right companies must come before all others.
396	
397	export interface AiWritten {
398	  id: string;
399	  search: string;
400	  variation: string;
401	  name: string;
402	  count: number;
403	  first: string[];
404	  oldBelow: string[];
405	}
406	
407	/** Where the suggested names under "Closest names" are good enough. */
408	const CLOSEST_IS_ENOUGH = new Set(["Q066"]);
409	
410	const numbers = (cell: string) => cell.split(/\s+/).filter(Boolean);
411	
412	export function readAiWritten(file: string): AiWritten[] {
413	  const rows = parse(file, { bom: true, columns: true, skip_empty_lines: true }) as Record<string, string>[];
414	  return rows.map((r) => ({
415	    id: r.id!,
416	    search: r.search!,
417	    variation: r.variation!,
418	    name: r.expected_first_company_name!,
419	    count: Number(r.companies_with_that_name),
420	    first: numbers(r.expected_first_company_numbers!),
421	    oldBelow: numbers(r.old_name_matches_below!),
422	  }));
423	}
424	
425	/** Compares the expected answers with companies.csv. Nothing is searched. */
426	export function checkAiWritten(rows: AiWritten[], companies: Company[]): string[] {
427	  const byNumber = new Map(companies.map((c) => [c.companyNumber, c]));
428	  const withoutEnding = (name: string) => plainName(name).replace(/( private)?( limited)?$/, "");
429	  const difference = (a: string[], b: string[]) => a.filter((n) => !b.includes(n));
430	  return rows.flatMap((r) => {
431	    const problems: string[] = [];
432	    const unknown = [...r.first, ...r.oldBelow].filter((n) => !byNumber.has(n));
433	    if (unknown.length > 0) problems.push(`not in companies.csv: ${unknown.join(" ")}`);
434	    if (new Set([...r.first, ...r.oldBelow]).size !== r.first.length + r.oldBelow.length) problems.push("a number is repeated");
435	    if (r.first.length !== r.count) problems.push(`says ${r.count} companies but lists ${r.first.length}`);
436	
437	    const isName = companies.some((c) => plainName(c.name) === plainName(r.name));
438	    const phrase = isName ? r.name : r.search;
439	    const holds = (name: string | null) =>
440	      name !== null && (isName ? plainName(name) === plainName(phrase) : hasPhrase(name, phrase));
441	    const current = companies.filter((c) => holds(c.name)).map((c) => c.companyNumber);
442	    const former = companies.filter((c) => holds(c.oldName) && !holds(c.name)).map((c) => c.companyNumber);
443	    const compare = (label: string, listed: string[], found: string[]) => {
444	      const missing = difference(found, listed);
445	      const extra = difference(listed, found);
446	      if (missing.length > 0) problems.push(`${label}: missing ${missing.join(" ")}`);
447	      if (extra.length > 0) problems.push(`${label}: does not fit ${extra.join(" ")}`);
448	    };
449	    compare("first", r.first, current);
450	    compare("old names", r.oldBelow, former);
451	
452	    if (isName) {
453	      const typedIsListed = companies.some((c) => plainName(c.name) === plainName(r.search));
454	      if (typedIsListed && plainName(r.search) !== plainName(r.name)) problems.push("the typed name is another listed company");
455	      const otherEnding = companies.filter(
456	        (c) => c.oldName && !holds(c.oldName) && withoutEnding(c.oldName) === withoutEnding(r.name),
457	      );
458	      for (const c of otherEnding) {
459	        problems.push(`note: ${c.companyNumber} was "${c.oldName}", the same name with another ending`);
460	      }
461	    }
462	    return problems.map((p) => `${r.id} ${r.search}: ${p}`);
463	  });
464	}
465	
466	export interface AiOutcome extends AiWritten {
467	  problems: string[];
468	  viaClosest: boolean;
469	}
470	
471	export function judge(row: AiWritten, result: SearchResult): AiOutcome {
472	  const shown = result.matches.map((m) => m.company.companyNumber);
473	  const problems: string[] = [];
474	  const missing = row.first.filter((n) => !shown.includes(n));
475	  if (shown.length === 0) problems.push("nothing found");
476	  else if (missing.length > 0) problems.push(`missing ${missing.join(" ")}`);
477	
478	  const last = Math.max(...row.first.map((n) => shown.indexOf(n)));
479	  const before = result.matches.slice(0, last + 1).filter((m) => !row.first.includes(m.company.companyNumber));
480	  if (before.length > 0) {
481	    const { company } = before[0]!;
482	    problems.push(`${before.length} other listed above a right one, such as ${company.name}, ${company.companyNumber}`);
483	  }
484	  for (const number of shown.length > 0 ? row.oldBelow : []) {
485	    const at = shown.indexOf(number);
486	    if (at < 0) problems.push(`old name ${number} not shown`);
487	    else {
488	      if (at < last) problems.push(`old name ${number} is not below the right ones`);
489	      const { field, message } = result.matches[at]!.reason;
490	      if (field !== "oldName" || !message.startsWith("Formerly")) problems.push(`old name ${number} is not labelled "Formerly"`);
491	    }
492	  }
493	  const closest = result.closest.map((c) => c.company.companyNumber);
494	  const viaClosest = problems.length > 0 && CLOSEST_IS_ENOUGH.has(row.id) && row.first.every((n) => closest.includes(n));
495	  return { ...row, problems: viaClosest ? [] : problems, viaClosest };
496	}
497	
498	HAND-WRITTEN (17 of at least 40)
499	type              right one first     right one in top 5  wrong one shown
500	exact name        -                   -                   -
501	old name          -                   -                   -
502	company number    -                   -                   -
503	typo              8/8 100.0%          8/8 100.0%          0/8 0.0%
504	extra words       2/2 100.0%          2/2 100.0%          0/2 0.0%
505	state words       4/5 80.0%           4/5 80.0%           0/5 0.0%
506	identical names   1/1 100.0%          1/1 100.0%          0/1 0.0%
507	no-match          1/1 100.0%          1/1 100.0%          0/1 0.0%
508	all               16/17 94.1%         16/17 94.1%         0/17 0.0%
509	
510	GENERATED (2244)
511	type              right one first     right one in top 5  wrong one shown
512	exact name        200/200 100.0%      200/200 100.0%      0/200 0.0%
513	old name          23/23 100.0%        23/23 100.0%        0/23 0.0%
514	company number    400/400 100.0%      400/400 100.0%      0/400 0.0%
515	typo              400/400 100.0%      400/400 100.0%      0/400 0.0%
516	extra words       500/500 100.0%      500/500 100.0%      0/500 0.0%
517	state words       400/400 100.0%      400/400 100.0%      0/400 0.0%
518	identical names   257/257 100.0%      257/257 100.0%      0/257 0.0%
519	no-match          64/64 100.0%        64/64 100.0%        0/64 0.0%
520	all               2244/2244 100.0%    2244/2244 100.0%    0/2244 0.0%
521	
522	"Right" needs every right company on the first page, so identical names count only when all are shown.
523	For no-match, "right" means nothing was shown.
524	
525	FAILURES (1 of 2261)
526	
527	medium | hand-written | 1 of 4 failed
528	  Manthan Logistics, Telangana branch  ->  nothing found
529	.gitignore:6:src/data/companies.json	src/data/companies.json
530	
```

## Claude used a tool: Bash

_2026-12-31T11:03:57.921Z_

```json
{
  "command": "cd \"/d/File Share\"; cat scripts/build-data.ts src/lib/companies/service.ts .gitignore src/lib/api/search-response.ts; cat src/app/api/search/route.ts; git diff --stat; grep -rn \"matchedWords\\|correctedTo\\|searchedText\\|closest\" src/components | cut -c1-200; awk -F'\"|,' '{split($2,a,\" \");print a[1]; split($3,b,\" \");print b[1]}' companies.csv | sort | uniq -c; ls scale quality",
  "description": "Check data build, API and consumers of results"
}
```

## Tool result

_2026-12-31T11:03:59.123Z_

```
// Turns companies.csv into the JSON the app bundles. A bad row stops the build.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";

try {
  const companies = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
  mkdirSync("src/data", { recursive: true });
  writeFileSync("src/data/companies.json", JSON.stringify(companies));
  console.log(`Checked ${companies.length} companies and wrote src/data/companies.json`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
import data from "../../data/companies.json";
import { createSearch } from "../search";
import { createRelated } from "../search/related";
import { aToZ } from "./a-to-z";
import type { Company } from "./types";

// The JSON was checked when it was generated from companies.csv.
const companies = data as Company[];

// Built once per server process, on first use.
let search: ReturnType<typeof createSearch> | undefined;
let related: ReturnType<typeof createRelated> | undefined;

export function getSearch() {
  search ??= createSearch(companies);
  return search;
}

export function getRelated(company: Company) {
  related ??= createRelated(companies);
  return related(company);
}

export const getAllCompanies = (): readonly Company[] => companies;

let sorted: Company[] | undefined;

/** The home page sends only these, so it stays small. The rest load when asked for. */
export const getFirstCompanies = (count: number) => (sorted ??= aToZ(companies)).slice(0, count);

/** For the home page, so the numbers always match the data. */
export const getStats = () => ({
  companies: companies.length,
  states: new Set(companies.map((c) => c.state)).size,
});

export const getCompany = (companyNumber: string) =>
  companies.find((c) => c.companyNumber === companyNumber);
node_modules/
.next/
.vercel/
.env*
# Built from companies.csv by npm run build:data
src/data/companies.json
next-env.d.ts
*.tsbuildinfo
# Written by next dev
AGENTS.md
import type { SearchResult } from "../search";

/** What GET /api/search returns. Shared by the route and the page. */
export interface SearchResponse extends SearchResult {
  /** The text these results are for, so the page never mislabels late answers. */
  query: string;
  /** Counts before `limit` was applied. */
  total: number;
  closestTotal: number;
}

export interface ErrorResponse {
  error: { code: string; message: string };
}
import { parseSearchRequest, RequestError } from "../../../lib/api/search-request";
import type { ErrorResponse, SearchResponse } from "../../../lib/api/search-response";
import { getSearch } from "../../../lib/companies/service";

function errorResponse(status: number, code: string, message: string) {
  const body: ErrorResponse = { error: { code, message } };
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request) {
  try {
    const { query, filters, limit } = parseSearchRequest(new URL(request.url).searchParams);
    const result = getSearch()(query, filters);
    const body: SearchResponse = {
      ...result,
      query,
      total: result.matches.length,
      closestTotal: result.closest.length,
      matches: result.matches.slice(0, limit),
      closest: result.closest.slice(0, limit),
    };
    // The data only changes when the site is redeployed.
    return Response.json(body, { headers: { "Cache-Control": "public, max-age=60, s-maxage=3600" } });
  } catch (error) {
    if (error instanceof RequestError) return errorResponse(400, error.code, error.message);
    console.error("Search failed", error);
    return errorResponse(500, "server_error", "Something went wrong on our side. Please try again.");
  }
}
 src/app/companies/page.tsx          |  6 +--
 src/app/company/[number]/page.tsx   | 71 ++++++++++++++---------------
 src/app/globals.css                 | 78 +++++++++++++++++++++-----------
 src/app/icon.svg                    |  2 +-
 src/app/layout.tsx                  | 38 ++++++++++------
 src/components/back-to-search.tsx   |  2 +-
 src/components/button-style.ts      |  2 +-
 src/components/company-list.tsx     |  6 +--
 src/components/examples.tsx         |  4 +-
 src/components/filter.tsx           |  2 +-
 src/components/home-start.tsx       |  2 +-
 src/components/message.tsx          |  2 +-
 src/components/not-found-search.tsx | 89 ++++++++++++++++++++-----------------
 src/components/opening.tsx          |  2 +-
 src/components/page-top.tsx         | 12 ++---
 src/components/results.tsx          |  6 ++-
 src/components/search-page.tsx      | 34 +++++++-------
 17 files changed, 193 insertions(+), 165 deletions(-)
src/components/company-list.tsx:19:  matchedWords?: number[];
src/components/company-list.tsx:90:  matchedWords = [],
src/components/company-list.tsx:115:            <MarkedName name={company.name} matched={matchedWords} />
src/components/not-found-search.tsx:24:                Search below to find the closest number, or type the name instead.
src/components/results.tsx:5:import { matchedWords } from "../lib/highlight";
src/components/results.tsx:44:  searchedText,
src/components/results.tsx:47:  const typedNames = numberCheck ? [numberCheck.name, searchedText] : [searchedText];
src/components/results.tsx:66:      matchedWords: isNameMatch ? matchedWords(typedNames, company.name) : [],
src/components/results.tsx:153:  const closest = showAll ? data.closest : data.closest.slice(0, CLOSEST_SHOWN);
src/components/results.tsx:154:  const rest = data.closestTotal - closest.length;
src/components/results.tsx:167:      {closest.length > 0 && (
src/components/results.tsx:169:          <CompanyList dashed title="Closest names (not a match)" companies={closest} />
src/components/results.tsx:173:              onClick={() => onLimit(Math.max(data.closestTotal, PAGE_SIZE + 1))}
    510 
     19 Aarohan
     25 Bluepeak
     20 Chandika
     32 Devgiri
     27 Everline
     22 Falconry
     24 Girnar
     34 Harbourly
     33 Indrayani
     24 Jaldhara
     28 Kaveriya
     27 Lotusfield
     33 Manthan
     18 Nilgirica
     31 Orchidale
     35 Parvatiya
     31 Quillon
     26 Rangoliya
     24 Sahyadriya
     25 Tarangini
     34 Udayan
     37 Vasundhra
     25 Westbrooke
     32 Yashodeep
     24 Zephyrus
      1 name
      1 old_name
quality:
after.txt
ai-written-searches-expected.csv
ai-written.ts
before-stricter.txt
before.txt
expected.ts
generated.ts
hand-written.txt
joined-words-changes.txt
report.ts

scale:
fake-companies.ts
measure-one.ts
run.ts
```

## Claude used a tool: Bash

_2026-12-31T11:04:38.832Z_

```json
{
  "command": "cd /c/Users/polsu/AppData/Local/Temp/claude/s; ls -d */scratchpad; ls -la 641111201695/scratchpad; grep -rlE \"3,?259|generateSearches\" --include=*.ts --include=*.mjs --include=*.js --include=*.txt --include=*.md --exclude-dir=node_modules . 2>/dev/null | head -20\ncd \"/d/File Share\"; git log --all --oneline --grep=\"3,\\?259\" | head; grep -l \"3,259\" /c/Users/polsu/.claude/projects/d--File-Share/*.jsonl; cat quality/joined-words-changes.txt | head -20; head -c 1500 tests/joined-words.test.ts",
  "description": "Find where the 3,259-search comparison was defined"
}
```

## Tool result

_2026-12-31T11:04:51.973Z_

```
038988348208/scratchpad
060940237722/scratchpad
066130822865/scratchpad
123999839608/scratchpad
175004080492/scratchpad
301928836717/scratchpad
350350871884/scratchpad
370135610981/scratchpad
436231752330/scratchpad
453716041484/scratchpad
641111201695/scratchpad
total 0
drwxr-xr-x 1 polsu 197609 0 Dec 31 16:33 .
drwxr-xr-x 1 polsu 197609 0 Dec 31 16:33 ..
./123999839608/scratchpad/blobs.txt
./175004080492/scratchpad/blobs.txt
./175004080492/scratchpad/fresh/quality/generated.ts
./175004080492/scratchpad/fresh/quality/report.ts
./175004080492/scratchpad/part2/quality/generated.ts
./175004080492/scratchpad/part2/quality/report.ts
./175004080492/scratchpad/v2/quality/generated.ts
./175004080492/scratchpad/v2/quality/report.ts
/c/Users/polsu/.claude/projects/d--File-Share/998892fb-db8c-4e79-9a3b-17b907b87760.jsonl
/c/Users/polsu/.claude/projects/d--File-Share/f072a273-4657-4155-8c6a-0d4b29e5edde.jsonl
Every joined name whose results changed when joined words were made to match
spaced ones. All 394 names in the list, today's and old, were typed without spaces.
The other 273 show the same companies in the same order as before.
No company that was shown before is missing now.

typed                             before  now
aarohanlogistics                       1    2
bluepeakinfra                          1    3
bluepeaksoftware                       2    4
bluepeaksteels                         1    2
bluepeaktextiles                       1    2
bluepeaktrading                        2    3
chandikaelectricals                    2    3
chandikatextiles                       3    5
devgiriagro                            2    3
devgirihealthcare                      2    4
devgiriinfra                           2    4
devgirilogistics                       1    2
devgiripackaging                       1    2
devgiritextiles                        3    4
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { noticeFor } from "../src/lib/notice";
import { createSearch, type Filters } from "../src/lib/search";
import { parseName } from "../src/lib/search/normalize";

const companies = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
const search = createSearch(companies);
const ids = (q: string) => search(q).matches.map((m) => m.company.companyNumber);
const names = (q: string) =>
  search(q).matches.map((m) => (m.reason.field === "oldName" ? m.company.oldName : m.company.name));
const notice = (query: string, filters?: Filters) => {
  const r = search(query, filters);
  return noticeFor({ ...r, query, total: r.matches.length, closestTotal: r.closest.length });
};

describe("joined words that found nothing before", () => {
  it.each([
    ["vasundraelect", "vasundra elect", 3, "Vasundhra Electricals"],
    ["VasundraElect", "vasundra elect", 3, "Vasundhra Electricals"],
    ["kaveriyatradingpvtltd", "kaveriya trading pvt ltd", 6, "Kaveriya Trading Private Limited"],
    [
      "kaveriatradingprivatelimited",
      "kaveria trading private limited",
      6,
      "Kaveriya Trading Private Limited",
    ],
    [
      "aarohaninfraindiaprivatelimited",
      "aarohan infra india private limited",
      2,
      "Aarohan Infra India Private Limited",
    ],
    ["manthanlogis", "manthan logis", 7, "Manthan Logist
```

## Claude used a tool: Bash

_2026-12-31T11:04:55.522Z_

```json
{
  "command": "cd /c/Users/polsu/.claude/projects/d--File-Share; python - <<'E' 2>/dev/null || node -e '\nconst fs=require(\"fs\");for(const l of fs.readFileSync(\"998892fb-db8c-4e79-9a3b-17b907b87760.jsonl\",\"utf8\").split(\"\\n\")){let m;while(/3,?259/.test(l)){let i=l.search(/3,?259/);const all=[...l.matchAll(/3,?259/g)].slice(0,3);for(const a of all)console.log(\"...\",l.slice(Math.max(0,a.index-500),a.index+300).replace(/\\\\n/g,\"\\n\"));break}}' | head -c 12000\nE\nls /c/Users/polsu/AppData/Local/Temp/claude/s/*/scratchpad | head -150",
  "description": "Look up how the earlier chat built the search set"
}
```

## Tool result

_2026-12-31T11:06:57.878Z_

```
Command did not complete within its 120s timeout and was moved to the background (ID: befj5dvp1). Output is being written to: C:\Users\polsu\AppData\Local\Temp\claude\7b278a13fbe7c968\f072a273-4657-4155-8c6a-0d4b29e5edde\tasks\befj5dvp1.output. You will be notified when it completes. It is running now: do not start a second copy while it runs. No output had been read from it when it was moved. A program that buffers its output, or a pipe into one such as tail, can keep the output file empty until the command finishes. To check interim output, use Read on that file path.
Session cwd remains d:\File Share; directory changes made by the backgrounded command do not apply to subsequent commands.
```

## Claude

_2026-12-31T11:07:03.257Z_

I'm tracking down how the earlier chat built its 3,259 searches, so I can compare against the same set. That lookup command hung because I wrote it badly, so I'm stopping it and using a simpler one.

## Claude used a tool: ToolSearch

_2026-12-31T11:07:03.531Z_

```json
{
  "query": "select:TaskStop"
}
```

## Tool result

_2026-12-31T11:07:03.553Z_

```
[tool_reference not included]
```

## Claude used a tool: Grep

_2026-12-31T11:07:04.774Z_

```json
{
  "pattern": ".{0,500}3,?259.{0,300}",
  "path": "C:\\Users\\polsu\\.claude\\projects\\d--File-Share\\998892fb-db8c-4e79-9a3b-17b907b87760.jsonl",
  "output_mode": "content",
  "-o": true,
  "head_limit": 8
}
```

## Claude used a tool: Bash

_2026-12-31T11:07:05.737Z_

```json
{
  "command": "cd /c/Users/polsu/AppData/Local/Temp/claude/s; for d in */scratchpad; do echo \"== $d\"; ls \"$d\" | head -40 | tr '\\n' ' '; echo; done",
  "description": "List earlier scratchpad contents",
  "timeout": 20000
}
```

## Tool result

_2026-12-31T11:07:06.256Z_

```
381:[Omitted long matching line]
382:{"type":"last-prompt","lastPrompt":"Go for the company pages.  - Clicking a result opens a page with all details, a button to copy the company number, and a shareable link. - Going back keeps my search and filters. - Show \"Companies wit…","leafUuid":"b34bbacd-3259-4a42-92fb-2b8edb014303","sessionId":"998892fb-db8c-4e79-9a3b-17b907b87760"}
985:[Omitted long matching line]
1003:[Omitted long matching line]
1006:[Omitted long matching line]
1049:[Omitted long matching line]
1049:[Omitted long matching line]
1049:[Omitted long matching line]

[Showing results with pagination = limit: 8]
```

## Tool result

_2026-12-31T11:07:08.604Z_

```
== 038988348208/scratchpad
[personal details removed]
== 060940237722/scratchpad

== 066130822865/scratchpad
test.log types.log 
== 123999839608/scratchpad
L W b.new blobs.txt c.new dash_head.ts db2.cjs dbw.cjs dev.cjs devv.cjs diff.txt drop.cjs files.z fmt.cjs fx.cjs fxl.cjs health.cjs instr.bak leftover live mkdb.cjs msg.txt night.txt out pr-demo.md pr-live.md pr.md repro.cjs res.cjs rev.cjs seed.cjs shard.cjs shard2.cjs shard3.cjs shots snap.idx 
== 175004080492/scratchpad
after ai.log b-laptop.png b-phone.png bd.log before before-restore.patch before-tight.log blobs.txt build.log c1.mjs changes.tsv chk.cjs cmp.mjs copy.mjs copy2.mjs crash.mjs crop.mjs d0.cjs d0.log d1.cjs d1.log d2.cjs d2.log d3.log dev.log diff.mts diff2.mts diff3.mts diff3b.mts diffp.mjs diffq.mts diffqb.mts diffself.mjs dk drawn.mjs e1.cjs e2.cjs e3.cjs e4.cjs 
== 301928836717/scratchpad
live.log mail.log reset.log routes.log 
== 350350871884/scratchpad

== 370135610981/scratchpad
[personal details removed]
== 436231752330/scratchpad

== 453716041484/scratchpad

== 641111201695/scratchpad
Shell cwd was reset to d:\File Share
```

## Claude used a tool: TaskStop

_2026-12-31T11:07:10.786Z_

```json
{
  "task_id": "befj5dvp1"
}
```

## Tool result

_2026-12-31T11:07:10.886Z_

```
{"message":"Successfully stopped task: befj5dvp1 (cd /c/Users/polsu/.claude/projects/d--File-Share; python - <<'E' 2>/dev/null || node -e '\nconst fs=require(\"fs\");for(const l of fs.readFileSync(\"998892fb-db8c-4e79-9a3b-17b907b87760.jsonl\",\"utf8\").split(\"\\n\")){let m;while(/3,?259/.test(l)){let i=l.search(/3,?259/);const all=[...l.matchAll(/3,?259/g)].slice(0,3);for(const a of all)console.log(\"...\",l.slice(Math.max(0,a.index-500),a.index+300).replace(/\\\\n/g,\"\\n\"));break}}' | head -c 12000\nE\nls /c/Users/polsu/AppData/Local/Temp/claude/s/*/scratchpad | head -150)","task_id":"befj5dvp1","task_type":"local_bash","command":"cd /c/Users/polsu/.claude/projects/d--File-Share; python - <<'E' 2>/dev/null || node -e '\nconst fs=require(\"fs\");for(const l of fs.readFileSync(\"998892fb-db8c-4e79-9a3b-17b907b87760.jsonl\",\"utf8\").split(\"\\n\")){let m;while(/3,?259/.test(l)){let i=l.search(/3,?259/);const all=[...l.matchAll(/3,?259/g)].slice(0,3);for(const a of all)console.log(\"...\",l.slice(Math.max(0,a.index-500),a.index+300).replace(/\\\\n/g,\"\\n\"));break}}' | head -c 12000\nE\nls /c/Users/polsu/AppData/Local/Temp/claude/s/*/scratchpad | head -150"}
```

## Claude used a tool: Bash

_2026-12-31T11:07:13.657Z_

```json
{
  "command": "cd /c/Users/polsu/AppData/Local/Temp/claude/s/175004080492/scratchpad; ls | tr '\\n' ' '; for f in diff.mts diff2.mts diff3.mts diffq.mts; do echo; echo \"=== $f\"; cat $f; done; wc -l changes.tsv\ncat > ../../641111201695/scratchpad/find.cjs <<'E'\nconst fs=require(\"fs\");\nfor(const l of fs.readFileSync(process.argv[2],\"utf8\").split(\"\\n\")){\n let n=0,i=-1;\n while(n<2&&(i=l.indexOf(\"3,259\",i+1))>=0){n++;console.log(\"...\",l.slice(Math.max(0,i-400),i+200))}\n}\nE\ntimeout 20 node ../../641111201695/scratchpad/find.cjs C:/Users/polsu/.claude/projects/d--File-Share/998892fb-db8c-4e79-9a3b-17b907b87760.jsonl | head -c 5000",
  "description": "Read earlier comparison scripts and mentions of the count",
  "timeout": 40000
}
```

## Tool result

_2026-12-31T11:07:17.509Z_

```
after ai.log b-laptop.png b-phone.png bd.log before before-restore.patch before-tight.log blobs.txt build.log c1.mjs changes.tsv chk.cjs cmp.mjs copy.mjs copy2.mjs crash.mjs crop.mjs d0.cjs d0.log d1.cjs d1.log d2.cjs d2.log d3.log dev.log diff.mts diff2.mts diff3.mts diff3b.mts diffp.mjs diffq.mts diffqb.mts diffself.mjs dk drawn.mjs e1.cjs e2.cjs e3.cjs e4.cjs ed.cjs ed2.cjs eight.mts err.mjs f1.cjs f1d f1l f3.cjs fd fill.cjs film.mjs film2.mjs film3.mjs filmfade.mjs fix.cjs fix2.cjs fixold.cjs fresh fresh.log fresh.pid fresh2.log fsrc ft g1.cjs g2.cjs gap.mjs geo.mjs h.cjs h1.cjs h2.cjs h3.cjs h4.cjs h5.json hero.mjs hgt.mjs joined.mts joinedb.mts k.cjs l5.json land.mjs laptop-closest.png laptop-company.png laptop-home.png laptop-idle.png laptop-results.png laptop-similar.png laptop-udayan.png list.mts list2.mts live.json live.log live.mjs live12.mjs live13.mjs live3.json live4.json local.json local3.json local4.json logs look look.mjs look2.log look2.mjs lt lt1.cjs lt2.cjs lt3.cjs lt4.cjs lt5.cjs lt6.cjs m.cjs merge.txt mock mock.mjs mock.txt msg.txt n.mjs neg.mts node_modules now.mjs now.txt o.html o1.cjs o2.cjs o3.cjs o4.cjs o5.cjs old op.mjs op2.mjs p1.log p1.mts p1fix.cjs p2.log p2.mts p3.mts package-lock.json package.json pairs.mjs part2 paths.txt perf.mjs perfmain.mjs phone-404.png phone-closest.png phone-company.png phone-error.png phone-filter.png phone-home.png phone-idle.png phone-mismatch.png phone-none.png phone-oldname.png phone-results.png phone-state.png phone-typo.png phone-udayan.png phone-wrong-state.png prof.mts prof2.mts prof2.out.mjs q-new.txt q-old.txt q.log q1.log q3.log q4.log quality-now.txt r1.cjs r2.cjs r3.cjs r4.cjs r5.cjs r6.cjs r7.cjs rebuild.sh s-laptop.png s-phone.png scale-now.txt scale.log scale2.log scale3.log scale4.log sel.mjs seven.mts sheet-laptop.png sheet-phone.png sheet.mjs sheet2.mjs shot.mjs shots.mjs shots2.mjs six.mts speed.mjs speed.mts speed2.mjs speed2.mts t.log t1.log t2.log t200.log t200.mjs tab.mjs tick.mjs tsc.log two.mts u1.log u2.log u3.log ui.log ui.mjs ui10.log ui10.mjs ui11.log ui11.mjs ui12.log ui12.mjs ui13.mjs ui14.mjs ui15.mjs ui16.mjs ui2.log ui2.mjs ui3.log ui3.mjs ui4.log ui4.mjs ui5.log ui5.mjs ui5run.mjs ui6.log ui6.mjs ui7.log ui7.mjs ui8.log ui8.mjs ui9.mjs undefined v2 v3 v3.mjs v4 v5.mjs vis.mjs w1.cjs w2.cjs w3.cjs why.mjs wide.mts wide1.mts wide2.mts words.mts words.ts x1.cjs x2.cjs x3.cjs y.png y1.cjs y2.cjs z1.cjs 
=== diff.mts
import {readFileSync} from "node:fs";
const S="file:///C:/Users/polsu/AppData/Local/Temp/claude/s/175004080492/scratchpad/before/src/lib/",N="file:///D:/File%20Share/src/lib/";
const {parseCompaniesCsv}=await import(N+"companies/parse-csv.ts");const A=(await import(S+"search/index.ts")).createSearch,B=(await import(N+"search/index.ts")).createSearch;
const cs=parseCompaniesCsv(readFileSync("companies.csv","utf8")),a=A(cs),b=B(cs);const part=+process.argv[2];
const uniq=(x:string[])=>[...new Set(x)];const names=uniq(cs.flatMap((c:any)=>[c.name,c.oldName]).filter(Boolean) as string[]);
const base=(n:string)=>n.replace(/ (Private|Pvt)? ?(Limited|Ltd)$/,"");const bases=uniq(names.map(base));
const drop=(w:string,i:number)=>w.slice(0,i)+w.slice(i+1);
const sets=[names,bases,bases.map(n=>drop(n,3)),bases.map(n=>n+" Kerala"),bases.map(n=>"The "+n),bases.map(n=>n.split(" ").reverse().join(" ")),
 uniq(bases.map(n=>n.split(" ")[0]!)),uniq(bases.map(n=>n.split(" ").slice(0,2).map((w,i)=>i?w.slice(0,3):w).join(" "))),cs.slice(0,150).map((c:any)=>c.companyNumber),cs.slice(0,150).map((c:any)=>c.name+" CIN: "+c.companyNumber),
 cs.slice(0,150).map((c:any)=>drop(c.companyNumber,8)),["Zomato","asdfgh","aaaaaa","Zomato Logistics","Kaveriya Traders","Kaveriya Airlines","Blue Star","Delhi Foods","Karnataka","india","in","te","Private Limited","The",""]];
const qs=uniq(sets.flat()).filter((_,i)=>i%4===part);let n=0,d=0;
const key=(r:any)=>JSON.stringify([r.status,r.matches.map((m:any)=>[m.company.companyNumber,m.reason]),r.closest.map((c:any)=>c.company.companyNumber),r.hiddenByFilters,r.exactNameCount,r.nameWithoutFormCount,r.formerNameCount,r.ignoredWords,r.stateInText,r.numberCheck,r.unknownWords]);
for(const q of qs){n++;const x=a(q),y=b(q);if(key(x)!==key(y)){d++;console.log("DIFF",q,x.status,x.matches.length,x.numberCheck?.problem,"->",y.status,y.matches.length,y.numberCheck?.problem)}}
console.log(`part ${part}: ${n} searches, ${d} different`);

=== diff2.mts
import {readFileSync} from "node:fs";
const S="file:///C:/Users/polsu/AppData/Local/Temp/claude/s/175004080492/scratchpad/part2/src/lib/",N="file:///D:/File%20Share/src/lib/";
const {parseCompaniesCsv}=await import(N+"companies/parse-csv.ts");const A=(await import(S+"search/index.ts")).createSearch,B=(await import(N+"search/index.ts")).createSearch;
const cs=parseCompaniesCsv(readFileSync("companies.csv","utf8")),a=A(cs),b=B(cs);const part=+process.argv[2];
const uniq=(x:string[])=>[...new Set(x)];const names=uniq(cs.flatMap((c:any)=>[c.name,c.oldName]).filter(Boolean) as string[]);
const base=(n:string)=>n.replace(/ (Private|Pvt)? ?(Limited|Ltd)$/,"");const bases=uniq(names.map(base));
const drop=(w:string,i:number)=>w.slice(0,i)+w.slice(i+1);
const sets=[names,bases,bases.map(n=>drop(n,3)),bases.map(n=>n+" Kerala"),bases.map(n=>"The "+n),bases.map(n=>n.split(" ").reverse().join(" ")),
 uniq(bases.map(n=>n.split(" ")[0]!)),uniq(bases.map(n=>n.split(" ").slice(0,2).map((w,i)=>i?w.slice(0,3):w).join(" "))),cs.slice(0,150).map((c:any)=>c.companyNumber),cs.slice(0,150).map((c:any)=>c.name+" CIN: "+c.companyNumber),
 cs.slice(0,150).map((c:any)=>drop(c.companyNumber,8)),["Zomato","asdfgh","aaaaaa","Zomato Logistics","Kaveriya Traders","Kaveriya Airlines","Blue Star","Delhi Foods","Karnataka","india","in","te","Private Limited","The",""]];
const qs=uniq(sets.flat()).filter((_,i)=>i%4===part);let n=0,d=0;
const key=(r:any)=>JSON.stringify([r.status,r.matches.map((m:any)=>[m.company.companyNumber,m.reason]),r.closest.map((c:any)=>c.company.companyNumber),r.hiddenByFilters,r.exactNameCount,r.nameWithoutFormCount,r.formerNameCount,r.ignoredWords,r.stateInText,r.numberCheck,r.unknownWords]);
for(const q of qs){n++;const x=a(q),y=b(q);if(key(x)!==key(y)){d++;console.log("DIFF",q,x.status,x.matches.length,x.numberCheck?.problem,"->",y.status,y.matches.length,y.numberCheck?.problem)}}
console.log(`part ${part}: ${n} searches, ${d} different`);

=== diff3.mts
import {readFileSync} from "node:fs";
const S="file:///C:/Users/polsu/AppData/Local/Temp/claude/s/175004080492/scratchpad/v2/src/lib/",N="file:///D:/File%20Share/src/lib/";
const {parseCompaniesCsv}=await import(N+"companies/parse-csv.ts");const A=(await import(S+"search/index.ts")).createSearch,B=(await import(N+"search/index.ts")).createSearch;
const cs=parseCompaniesCsv(readFileSync("companies.csv","utf8")),a=A(cs),b=B(cs);const part=+process.argv[2];
const uniq=(x:string[])=>[...new Set(x)];const names=uniq(cs.flatMap((c:any)=>[c.name,c.oldName]).filter(Boolean) as string[]);
const base=(n:string)=>n.replace(/ (Private|Pvt)? ?(Limited|Ltd)$/,"");const bases=uniq(names.map(base));
const drop=(w:string,i:number)=>w.slice(0,i)+w.slice(i+1);
const sets=[names,bases,bases.map(n=>drop(n,3)),bases.map(n=>n+" Kerala"),bases.map(n=>"The "+n),bases.map(n=>n.split(" ").reverse().join(" ")),
 uniq(bases.map(n=>n.split(" ")[0]!)),uniq(bases.map(n=>n.split(" ").slice(0,2).map((w,i)=>i?w.slice(0,3):w).join(" "))),cs.slice(0,150).map((c:any)=>c.companyNumber),cs.slice(0,150).map((c:any)=>c.name+" CIN: "+c.companyNumber),
 cs.slice(0,150).map((c:any)=>drop(c.companyNumber,8)),["Zomato","asdfgh","aaaaaa","Zomato Logistics","Kaveriya Traders","Kaveriya Airlines","Blue Star","Delhi Foods","Karnataka","india","in","te","Private Limited","The",""]];
const qs=uniq(sets.flat()).filter((_,i)=>i%4===part);let n=0,d=0;
const key=(r:any)=>JSON.stringify([r.status,r.matches.map((m:any)=>[m.company.companyNumber,m.reason]),r.closest.map((c:any)=>c.company.companyNumber),r.hiddenByFilters,r.exactNameCount,r.nameWithoutFormCount,r.formerNameCount,r.ignoredWords,r.stateInText,r.numberCheck,r.unknownWords,r.correctedTo,r.yearInText,r.yearHiddenByFilters,r.stateCheck,r.statusInText,r.searchedText]);
for(const q of qs){n++;const x=a(q),y=b(q);if(key(x)!==key(y)){d++;console.log("DIFF",q,x.status,x.matches.length,x.numberCheck?.problem,"->",y.status,y.matches.length,y.numberCheck?.problem)}}
console.log(`part ${part}: ${n} searches, ${d} different`);

=== diffq.mts
import {readFileSync} from "node:fs";
const S="file:///C:/Users/polsu/AppData/Local/Temp/claude/s/175004080492/scratchpad/v2/src/lib/",N="file:///D:/File%20Share/src/lib/";
const {parseCompaniesCsv}=await import(N+"companies/parse-csv.ts");const A=(await import(S+"search/index.ts")).createSearch,B=(await import(N+"search/index.ts")).createSearch;
const cs=parseCompaniesCsv(readFileSync("companies.csv","utf8")),a=A(cs),b=B(cs);const part=+process.argv[2];
const {generateSearches}=await import("file:///D:/File%20Share/quality/generated.ts");const {parse}=await import("file:///D:/File%20Share/node_modules/csv-parse/lib/sync.js");
const ai=parse(readFileSync("quality/ai-written-searches-expected.csv","utf8"),{relax_column_count:true,bom:true}).slice(1).map((r:any)=>r[1]);const hand=readFileSync("quality/hand-written.txt","utf8").split(/\r?\n/).filter(l=>l&&!l.startsWith("#")).map(l=>l.split("|")[0]!.trim());
const gen=generateSearches(cs).map((e:any)=>e.query??e.search??e.text);console.log("sizes",ai.length,hand.length,gen.length,"|",ai[0],"|",hand[0],"|",gen[0]);const qs=[...ai,...hand,...gen];let n=0,d=0;
const key=(r:any)=>JSON.stringify([r.status,r.matches.map((m:any)=>[m.company.companyNumber,m.reason]),r.closest.map((c:any)=>c.company.companyNumber),r.hiddenByFilters,r.exactNameCount,r.nameWithoutFormCount,r.formerNameCount,r.ignoredWords,r.stateInText,r.numberCheck,r.unknownWords,r.correctedTo,r.yearInText,r.yearHiddenByFilters,r.stateCheck,r.statusInText,r.searchedText]);
for(const q of qs){n++;const x=a(q),y=b(q);if(key(x)!==key(y)){d++;console.log("DIFF",JSON.stringify(q),x.status,x.matches.length,x.numberCheck?.problem,"->",y.status,y.matches.length,y.numberCheck?.problem)}}
console.log(`quality lists: ${n} searches, ${d} different`);
120 changes.tsv
... {"parentUuid":"f8df93ec-723d-4885-9031-ec8892631c06","isSidechain":false,"message":{"model":"claude-opus-5-6","id":"msg_011CiYdeYBrT4uasvuunkZdm","type":"message","role":"assistant","content":[{"type":"text","text":"Same results for 3,259 ordinary searches, old code against new. Now a build and browser check, then the commit."}],"container":null,"stop_reason":"tool_use","stop_sequence":null,"stop_details":null,"usage":{"input_tok
... 6QRQZt2v8","type":"message","role":"assistant","content":[{"type":"text","text":"Part A is done and committed (`f9533e4`), and not pushed. I've stopped before Part B so you can check it.\n\n## Test results\n| Check | Result |\n|---|---|\n| `npm test` | **269 passed**, 0 failed (77 are new) |\n| `npm run typecheck` | No errors |\n| Browser checks | 93 passed, 0 failed |\n| Old code against new, on 3,259 ordinary searches | No differences in results or ranking |\n\n40 of the new tests failed before the fix. The other 37 protect behaviour that already worked.\n\n## Your Part A searches\n`CIN` bel
... browser. Push it to GitHub.\n\nThen start Part B with the rules and safeguards we agreed:\n- Only retry repeated letters if the shortened word has at least 4 letters, so \"aaaaaa\" still finds nothing.\n- Use the company's own word order in the title.\n- Keep the \"Close spelling\" heading.\n- Update the \"kaveria trading\" test, and no other existing test.\n\nCompare old and new code on the same 3,259 searches again. The results and ranking must not change. Commit it separately, then show me the test results and stop. Don't add any other features.\n</pasted_content id=\"81e8\">\n"}]},"uuid":"
... ` and show the results. List every search from the prompt with its result so the user can check by hand.\n\nLatest message's safeguards: only retry repeated letters if the shortened word has at least 4 letters; use the company's own word order in the title; keep the \"Close spelling\" heading; update the \"kaveria trading\" test and **no other existing test**; compare old and new code on the same 3,259 searches (results and ranking must not change); commit separately; show test results and **stop**; don't add any other features.\n\n## 2. Key Technical Concepts\n\n- Next.js 16.5.3 (App Router, 
... ub.com` and corrected the first four commits before any push.\n- User feedback fixed earlier: pasted CINs failing, filter-only lists empty, extra words breaking search, plain home page.\n\n## 5. Problem Solving\n\n**Checks run and results**\n- Part A final: `npm test` 269 passed, 0 failed; `npm run typecheck` clean; browser checks 93 passed (ui4 6, ui3 38, ui 22, ui2 27); old vs new comparison on 3,259 searches: 0 different.\n- Pre-push scan of Part A: no secrets or personal data. Push succeeded; local and GitHub both `f9533e4`.\n- Part B tests against the unchanged code: 23 failed, 9 passed, 
... ` and show the results. List every search from the prompt with its result so the user can check by hand.\n\nLatest message's safeguards: only retry repeated letters if the shortened word has at least 4 letters; use the company's own word order in the title; keep the \"Close spelling\" heading; update the \"kaveria trading\" test and **no other existing test**; compare old and new code on the same 3,259 searches (results and ranking must not change); commit separately; show test results and **stop**; don't add any other features.\n\n## 2. Key Technical Concepts\n\n- Next.js 16.5.3 (App Router, 
... ub.com` and corrected the first four commits before any push.\n- User feedback fixed earlier: pasted CINs failing, filter-only lists empty, extra words breaking search, plain home page.\n\n## 5. Problem Solving\n\n**Checks run and results**\n- Part A final: `npm test` 269 passed, 0 failed; `npm run typecheck` clean; browser checks 93 passed (ui4 6, ui3 38, ui 22, ui2 27); old vs new comparison on 3,259 searches: 0 different.\n- Pre-push scan of Part A: no secrets or personal data. Push succeeded; local and GitHub both `f9533e4`.\n- Part B tests against the unchanged code: 23 failed, 9 passed, 
... {"parentUuid":"0633ac03-7eac-4fab-a1c7-431fe25844dc","isSidechain":false,"message":{"model":"claude-opus-5-6","id":"msg_011CiYeFmEeZQ3JhFVjYBypH","type":"message","role":"assistant","content":[{"type":"text","text":"The results and ranking are identical on all 3,259 searches. Two tests still fail, so I'm checking those next."}],"container":null,"stop_reason":"tool_use","stop_sequence":null,"stop_details":null,"usage":{"input_tokens":2,"cache_creation_input_
... g_011CiYebWVBiCSuMG49d6ChN","type":"message","role":"assistant","content":[{"type":"text","text":"Part B is done and committed on its own as `13b89f1`. I haven't pushed it. It's running at http://localhost:3000 if you want to check it by hand.\n\n## Checks\n| Check | Result |\n|---|---|\n| `npm test` | **302 passed, 0 failed** |\n| `npm run typecheck` | No errors |\n| Old and new code on the same 3,259 searches | **0 different** in results or ranking |\n| Br
Shell cwd was reset to d:\File Share
```

## Claude

_2026-12-31T11:07:19.873Z_

I have the exact 3,259-search set. Next I'll save the old search code for comparison, then write the fix.

## Claude used a tool: Bash

_2026-12-31T11:07:46.974Z_

```json
{
  "command": "cd \"/d/File Share\"; SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad\nmkdir -p $SP/old && git archive 25c8e8e src/lib quality package.json | tar -x -C $SP/old\ngit status --short src/lib tests quality ARCHITECTURE.md\ncat > src/lib/search/correct-first-word.ts <<'E'\nimport { editDistance } from \"./distance\";\n\n/** Fewer letters than this could be the start of almost anything. */\nconst MIN_LETTERS = 5;\n\n/** Edits needed to turn the typed word into the start of this one, so half-typed words count. */\nfunction editsFromStart(typed: string, word: string): number {\n  const starts = Array.from({ length: word.length }, (_, i) => word.slice(0, i + 1));\n  return Math.min(...starts.map((start) => editDistance(typed, start)));\n}\n\n/**\n * The first word of a company name that a misspelt one was meant to be: \"vasunmdr\" ->\n * \"vasundhra\". Null unless the first letter is right and one word is clearly the closest.\n */\nexport function correctFirstWord(typed: string, firstWords: ReadonlySet<string>): string | null {\n  if (typed.length < MIN_LETTERS || !/^[a-z]+$/.test(typed)) return null;\n  let fewest = typed.length === MIN_LETTERS ? 1 : 2;\n  let closest: string[] = [];\n  for (const word of firstWords) {\n    if (word[0] !== typed[0]) continue;\n    const edits = editsFromStart(typed, word);\n    if (edits > fewest) continue;\n    if (edits < fewest) closest = [];\n    fewest = edits;\n    closest.push(word);\n  }\n  return closest.length === 1 ? closest[0]! : null;\n}\nE\ncat > $SP/patch.cjs <<'E'\nconst fs=require(\"fs\");\nfunction edit(f,pairs){let s=fs.readFileSync(f,\"utf8\");const crlf=s.includes(\"\\r\\n\");s=s.replace(/\\r\\n/g,\"\\n\");\nfor(const[a,b]of pairs){if(s.split(a).length!==2)throw new Error(f+\": \"+a);s=s.replace(a,()=>b)}\nfs.writeFileSync(f,crlf?s.replace(/\\n/g,\"\\r\\n\"):s)}\nedit(\"src/lib/search/index.ts\",[\n[`import { editDistance, isCloseSpelling }`,`import { correctFirstWord } from \"./correct-first-word\";\\nimport { editDistance, isCloseSpelling }`],\n[`  const allBases = [`,`  const firstWords = new Set(allNames.map((n) => n.words[0]!));\\n  const allBases = [`],\n[`  /** The words every result corrects to, or null`,`  /** The last try before \"no match\": the first word corrected, the rest as typed. */\n  function findCorrected(text: string, query: Query): NameSearch | null {\n    const typed = query.base.split(\" \")[0]!;\n    const word = correctFirstWord(typed, firstWords);\n    if (!word) return null;\n    const corrected = text.replace(new RegExp(\\`\\\\\\\\b\\${typed}\\\\\\\\b\\`, \"i\"), word);\n    return findChanged([{ text: corrected, words: [word] }]);\n  }\n\n  /** The words every result corrects to, or null`],\n[`      found = findSplit(rest || text) ?? found;\n    }\n`,`      found = findSplit(rest || text) ?? found;\n    }\n    if (found.matches.length === 0) found = findCorrected(rest || text, found.query) ?? found;\n`]]);\nedit(\"ARCHITECTURE.md\",[\n[`Every part must then be in the name found, or be a full state name.`,`Every part must then be in the name found, or be a full state name. Last of all, it corrects the first word if one company's first word is clearly the closest, so \"vasunmdr\" finds Vasundhra ([correct-first-word.ts](src/lib/search/correct-first-word.ts)).`],\n[\"| `chsdik` | Nothing is found or suggested | It is three letters from \\\"Chandika\\\", and the limit is two. Allowing more would link names that are simply different |\\n\",\"\"]]);\nE\nnode $SP/patch.cjs\ncat > $SP/look.mts <<'E'\nimport {readFileSync} from \"node:fs\";\nconst S=\"file:///C:/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/old/src/lib/\",N=\"file:///D:/File%20Share/src/lib/\";\nconst {parseCompaniesCsv}=await import(N+\"companies/parse-csv.ts\");const {noticeFor}=await import(N+\"notice.ts\");\nconst A=(await import(S+\"search/index.ts\")).createSearch,B=(await import(N+\"search/index.ts\")).createSearch;\nconst cs=parseCompaniesCsv(readFileSync(\"companies.csv\",\"utf8\")),a=A(cs),b=B(cs);\nconst show=(q:string,f:any)=>{const r=f(q);const n=noticeFor({...r,query:q,total:r.matches.length,closestTotal:r.closest.length});return `${r.status} ${r.matches.length} [${[...new Set(r.matches.map((m:any)=>m.reason.type))]}] ${n?.title??\"\"} | ${n?.detail??\"\"}`};\nfor(const q of [\"vasundhra\",\"vasunmdr\",\"chandika\",\"chsdik\",\"yashodeep\",\"yashdep\",\"vasunmdr chemicals\",\"vasunmdr c\",\"vasunmdr chemcials\",\"Vasunmdr Chemicals Pvt Ltd\",\"the vasunmdr chemicals\",\"vasunmdr chemicals delhi\",\"vasunmdr zomato\",\"titan\",\"indus\",\"parle\",\"zomato\",\"flipkart\",\"zomato foods\",\"chsd\"])console.log(q,\"\\n  old\",show(q,a),\"\\n  new\",show(q,b));\nconsole.log(\"--- real names newly finding something\");\nconst real=\"Sahara,Indian Oil,Indian,Indiana,Indigo,Infosys,Maruti,Mahindra,Reliance,Vedanta,Chandan,Chandra,Girish,Bluestar,Bluedart,Udaipur,Harish,Haldiram,Havells,Hindalco,Hindustan,Bharat,Bharti,Britannia,Berger,Birla,Lakme,Lupin,Larsen,Kirloskar,Kingfisher,Kalyan,Kotak,Karvy,Videocon,Voltas,Vodafone,Varun,Vardhman,Vasant,Siemens,Suzlon,Sundaram,Shriram,Sahyog,Jindal,Jaypee,Jubilant,Jyothy,Paytm,Patanjali,Pidilite,Piramal,Parag,Paras,Pantaloons,Cipla,Colgate,Canara,Ceat,Dabur,Devgan,Devyani,Emami,Eveready,Escorts,Exide,Godrej,Grasim,Girias,Glenmark,Marico,Manappuram,Mankind,Muthoot,Nestle,Nilkamal,Nilgiri,Nirma,Oberoi,Orchid,Oriental,Orient,Quikr,Quantum,Raymond,Ranbaxy,Rajesh,Rangoli,Rallis,Tata,Taj,Tarang,Thermax,Trident,Torrent,Usha,Ultratech,Unilever,Welspun,Westside,Western,Wipro,Yamaha,Yash,Zee,Zensar,Zydus,Zerodha,Zepto,Aarti,Aditya,Adani,Apollo,Arvind,Ashok,Asian,Amazon,Falguni,Finolex,Fortis,Fabindia\".split(\",\");\nfor(const n of real)for(const q of [n,n+\" Foods\",n+\" Steels\"]){const x=a(q),y=b(q);if(x.matches.length===0&&y.matches.length)console.log(q,\"->\",show(q,b))}\nE\ncat > $SP/diff.mts <<'E'\nimport {readFileSync} from \"node:fs\";\nconst S=\"file:///C:/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/old/src/lib/\",N=\"file:///D:/File%20Share/src/lib/\";\nconst {parseCompaniesCsv}=await import(N+\"companies/parse-csv.ts\");const A=(await import(S+\"search/index.ts\")).createSearch,B=(await import(N+\"search/index.ts\")).createSearch;\nconst cs=parseCompaniesCsv(readFileSync(\"companies.csv\",\"utf8\")),a=A(cs),b=B(cs);const part=+process.argv[2]!;\nconst uniq=(x:string[])=>[...new Set(x)];const names=uniq(cs.flatMap((c:any)=>[c.name,c.oldName]).filter(Boolean) as string[]);\nconst base=(n:string)=>n.replace(/ (Private|Pvt)? ?(Limited|Ltd)$/,\"\");const bases=uniq(names.map(base));\nconst drop=(w:string,i:number)=>w.slice(0,i)+w.slice(i+1);\nconst sets=[names,bases,bases.map(n=>drop(n,3)),bases.map(n=>n+\" Kerala\"),bases.map(n=>\"The \"+n),bases.map(n=>n.split(\" \").reverse().join(\" \")),\n uniq(bases.map(n=>n.split(\" \")[0]!)),uniq(bases.map(n=>n.split(\" \").slice(0,2).map((w,i)=>i?w.slice(0,3):w).join(\" \"))),cs.slice(0,150).map((c:any)=>c.companyNumber),cs.slice(0,150).map((c:any)=>c.name+\" CIN: \"+c.companyNumber),\n cs.slice(0,150).map((c:any)=>drop(c.companyNumber,8)),[\"Zomato\",\"asdfgh\",\"aaaaaa\",\"Zomato Logistics\",\"Kaveriya Traders\",\"Kaveriya Airlines\",\"Blue Star\",\"Delhi Foods\",\"Karnataka\",\"india\",\"in\",\"te\",\"Private Limited\",\"The\",\"\"]];\nconst {generateSearches}=await import(\"file:///D:/File%20Share/quality/generated.ts\");const {readAiWritten}=await import(\"file:///D:/File%20Share/quality/ai-written.ts\");const {readHandWritten}=await import(\"file:///D:/File%20Share/quality/expected.ts\");\nconst lists:Record<string,string[]>={ordinary:uniq(sets.flat()),generated:generateSearches(cs).map((e:any)=>e.query),hand:readHandWritten(readFileSync(\"quality/hand-written.txt\",\"utf8\"),cs).map((e:any)=>e.query),ai:readAiWritten(readFileSync(\"quality/ai-written-searches-expected.csv\",\"utf8\")).map((e:any)=>e.search)};\nfor(const [k,all] of Object.entries(lists)){let n=0,d=0;for(const q of all.filter((_,i)=>i%4===part)){n++;const x=a(q),y=b(q);if(JSON.stringify(x)!==JSON.stringify(y)){d++;console.log(\"DIFF\",k,q,x.status,x.matches.length,\"->\",y.status,y.matches.length)}}\nconsole.log(`${k} part ${part}: ${n} of ${all.length}, ${d} different`)}\nE\ngit diff src/lib ARCHITECTURE.md | head -80\n(timeout 100 npx tsx $SP/look.mts > $SP/look.log 2>&1) &\nfor p in 0 1 2 3; do (timeout 100 npx tsx $SP/diff.mts $p > $SP/d$p.log 2>&1) & done; wait\ncat $SP/look.log $SP/d?.log",
  "description": "Add the correction, then compare old and new search in parallel"
}
```

## Tool result

_2026-12-31T11:08:52.695Z_

```
diff --git a/ARCHITECTURE.md b/ARCHITECTURE.md
index 13c2f19..b02172d 100644
--- a/ARCHITECTURE.md
+++ b/ARCHITECTURE.md
@@ -24,7 +24,7 @@ Someone types **"kaveria trading"** and picks **Karnataka**.
 
 Opening one goes to `/company/<number>`. [related.ts](src/lib/search/related.ts) finds companies with the same or a similar name, and warns if the company's old name now belongs to someone else.
 
-**When step 4 finds nothing as typed,** the search tries again in a fixed order and says what it changed. It leaves out a state, status, year or words like "The" ([extra-words.ts](src/lib/search/extra-words.ts)), then forgives spelling, then reads a first word such as "Delhi" as a state, then shortens repeated letters. If there is still nothing, or only close spellings, it splits joined words such as "vasundraelect" ([split-words.ts](src/lib/search/split-words.ts)). Every part must then be in the name found, or be a full state name.
+**When step 4 finds nothing as typed,** the search tries again in a fixed order and says what it changed. It leaves out a state, status, year or words like "The" ([extra-words.ts](src/lib/search/extra-words.ts)), then forgives spelling, then reads a first word such as "Delhi" as a state, then shortens repeated letters. If there is still nothing, or only close spellings, it splits joined words such as "vasundraelect" ([split-words.ts](src/lib/search/split-words.ts)). Every part must then be in the name found, or be a full state name. Last of all, it corrects the first word if one company's first word is clearly the closest, so "vasunmdr" finds Vasundhra ([correct-first-word.ts](src/lib/search/correct-first-word.ts)).
 
 ## What could go wrong
 
@@ -108,7 +108,6 @@ The page and the API's request and response could stay much as they are. The sea
 
 | Search | What happens | Why |
 |---|---|---|
-| `chsdik` | Nothing is found or suggested | It is three letters from "Chandika", and the limit is two. Allowing more would link names that are simply different |
 | `manthanlogisticstelengana` | Nothing is found | A state joined to a name must be spelled right. "manthan logistics telengana", with spaces, works |
 | `vasundhraele` | Nothing is found | An unfinished word joined to a name needs at least four letters; `vasundhraelec` works |
 | `kaveripackaging` | Finds Kaveriya Packaging as a close spelling | The page labels it, but "Kaveri" could be another company |
diff --git a/src/lib/search/index.ts b/src/lib/search/index.ts
index 69d8324..c6466cc 100644
--- a/src/lib/search/index.ts
+++ b/src/lib/search/index.ts
@@ -1,4 +1,5 @@
 import type { Company, State, Status } from "../companies/types";
+import { correctFirstWord } from "./correct-first-word";
 import { editDistance, isCloseSpelling } from "./distance";
 import { extractNumbers } from "./extract-numbers";
 import { findStateNames, removeExtraWords } from "./extra-words";
@@ -296,6 +297,7 @@ export function createSearch(companies: readonly Company[]) {
   const splitJoinedWords = createSplitter(vocabulary);
 
   const allNames = entries.flatMap((e) => (e.old ? [e.current, e.old] : [e.current]));
+  const firstWords = new Set(allNames.map((n) => n.words[0]!));
   const allBases = [...new Set(allNames.map((n) => n.base))].map((base) => base.split(" "));
 
   /** Best reason per company. Spelling slips are only forgiven when asked. */
@@ -411,6 +413,15 @@ export function createSearch(companies: readonly Company[]) {
     return null;
   }
 
+  /** The last try before "no match": the first word corrected, the rest as typed. */
+  function findCorrected(text: string, query: Query): NameSearch | null {
+    const typed = query.base.split(" ")[0]!;
+    const word = correctFirstWord(typed, firstWords);
+    if (!word) return null;
+    const corrected = text.replace(new RegExp(`\\b${typed}\\b`, "i"), word);
+    return findChanged([{ text: corrected, words: [word] }]);
+  }
+
   /** The words every result corrects to, or null when they differ. */
   function findCorrection({ matches, query, changed }: NameSearch): Correction | null {
     const isSpelling = ({ reason }: Match) =>
@@ -663,6 +674,7 @@ export function createSearch(companies: readonly Company[]) {
     if (found.matches.every((m) => m.reason.type === "misspelling")) {
       found = findSplit(rest || text) ?? found;
     }
+    if (found.matches.length === 0) found = findCorrected(rest || text, found.query) ?? found;
     const { matches, query, searchedText, state, status, year, ignored } = found;
 
     if (matches.length === 0) {
vasundhra 
  old ok 37 [partial]  |  
  new ok 37 [partial]  | 
vasunmdr 
  old no_match 0 []  |  
  new ok 37 [misspelling] Showing results for “Vasundhra” | No company matches “vasunmdr” as typed. Some of these companies used this name before.
chandika 
  old ok 20 [partial]  |  
  new ok 20 [partial]  | 
chsdik 
  old no_match 0 []  |  
  new ok 20 [misspelling] Showing results for “Chandika” | No company matches “chsdik” as typed.
yashodeep 
  old ok 32 [partial]  |  
  new ok 32 [partial]  | 
yashdep 
  old ok 32 [misspelling] Showing results for “Yashodeep” | No company matches “yashdep” as typed. Some of these companies used this name before. 
  new ok 32 [misspelling] Showing results for “Yashodeep” | No company matches “yashdep” as typed. Some of these companies used this name before.
vasunmdr chemicals 
  old no_match 0 []  |  
  new ok 5 [misspelling] Showing results for “Vasundhra Chemicals” | No company matches “vasunmdr chemicals” as typed.
vasunmdr c 
  old no_match 0 []  |  
  new ok 5 [misspelling] Showing results for “Vasundhra Chemicals” | No company matches “vasunmdr c” as typed.
vasunmdr chemcials 
  old no_match 0 []  |  
  new ok 5 [misspelling] Showing results for “Vasundhra Chemicals” | No company matches “vasunmdr chemcials” as typed.
Vasunmdr Chemicals Pvt Ltd 
  old no_match 0 []  |  
  new ok 5 [misspelling] Showing results for “Vasundhra Chemicals Private Limited” | No company matches “Vasunmdr Chemicals Pvt Ltd” as typed.
the vasunmdr chemicals 
  old no_match 0 []  |  
  new ok 5 [misspelling] Showing results for “Vasundhra Chemicals” | No company matches “the vasunmdr chemicals” as typed.
vasunmdr chemicals delhi 
  old no_match 0 []  |  
  new ok 5 [misspelling] Showing results for “Vasundhra Chemicals” | No company matches “vasunmdr chemicals delhi” as typed.
vasunmdr zomato 
  old no_match 0 []  |  
  new no_match 0 []  | 
titan 
  old no_match 0 []  |  
  new no_match 0 []  | 
indus 
  old no_match 0 []  |  
  new no_match 0 []  | 
parle 
  old no_match 0 []  |  
  new no_match 0 []  | 
zomato 
  old no_match 0 []  |  
  new no_match 0 []  | 
flipkart 
  old no_match 0 []  |  
  new no_match 0 []  | 
zomato foods 
  old no_match 0 []  |  
  new no_match 0 []  | 
chsd 
  old no_match 0 []  |  
  new no_match 0 []  | 
--- real names newly finding something
Sahara -> ok 24 [misspelling] Showing results for “Sahyadriya” | No company matches “Sahara” as typed. Some of these companies used this name before.
Sahara Foods -> ok 5 [misspelling] Showing results for “Sahyadriya Foods” | No company matches “Sahara Foods” as typed.
Sahara Steels -> ok 3 [misspelling] Showing results for “Sahyadriya Steels” | No company matches “Sahara Steels” as typed.
Indiana -> ok 33 [misspelling] Showing results for “Indrayani” | No company matches “Indiana” as typed. Some of these companies used this name before.
Indiana Foods -> ok 3 [misspelling] Showing results for “Indrayani Foods” | No company matches “Indiana Foods” as typed. Some of these companies used this name before.
Indiana Steels -> ok 2 [misspelling] Showing results for “Indrayani Steels” | No company matches “Indiana Steels” as typed. Some of these companies used this name before.
Chandan -> ok 20 [misspelling] Showing results for “Chandika” | No company matches “Chandan” as typed.
Chandan Steels -> ok 1 [misspelling] Showing results for “Chandika Steels” | No company matches “Chandan Steels” as typed.
Varun -> ok 37 [misspelling] Showing results for “Vasundhra” | No company matches “Varun” as typed. Some of these companies used this name before.
Varun Foods -> ok 1 [misspelling] Showing results for “Vasundhra Foods” | No company matches “Varun Foods” as typed.
Varun Steels -> ok 4 [misspelling] Showing results for “Vasundhra Steels” | No company matches “Varun Steels” as typed.
Vasant -> ok 37 [misspelling] Showing results for “Vasundhra” | No company matches “Vasant” as typed. Some of these companies used this name before.
Vasant Foods -> ok 1 [misspelling] Showing results for “Vasundhra Foods” | No company matches “Vasant Foods” as typed.
Vasant Steels -> ok 4 [misspelling] Showing results for “Vasundhra Steels” | No company matches “Vasant Steels” as typed.
Sahyog -> ok 24 [misspelling] Showing results for “Sahyadriya” | No company matches “Sahyog” as typed. Some of these companies used this name before.
Sahyog Foods -> ok 5 [misspelling] Showing results for “Sahyadriya Foods” | No company matches “Sahyog Foods” as typed.
Sahyog Steels -> ok 3 [misspelling] Showing results for “Sahyadriya Steels” | No company matches “Sahyog Steels” as typed.
Devgan -> ok 32 [misspelling] Showing results for “Devgiri” | No company matches “Devgan” as typed. Some of these companies used this name before.
Girias -> ok 24 [misspelling] Showing results for “Girnar” | No company matches “Girias” as typed. Some of these companies used this name before.
Western -> ok 25 [misspelling] Showing results for “Westbrooke” | No company matches “Western” as typed. Some of these companies used this name before.
Western Foods -> ok 2 [misspelling] Showing results for “Westbrooke Foods” | No company matches “Western Foods” as typed.
Western Steels -> ok 5 [misspelling] Showing results for “Westbrooke Steels” | No company matches “Western Steels” as typed.
ordinary part 0: 815 of 3259, 0 different
generated part 0: 561 of 2244, 0 different
hand part 0: 5 of 17, 0 different
ai part 0: 18 of 69, 0 different
ordinary part 1: 815 of 3259, 0 different
generated part 1: 561 of 2244, 0 different
hand part 1: 4 of 17, 0 different
ai part 1: 17 of 69, 0 different
ordinary part 2: 815 of 3259, 0 different
generated part 2: 561 of 2244, 0 different
hand part 2: 4 of 17, 0 different
ai part 2: 17 of 69, 0 different
ordinary part 3: 814 of 3259, 0 different
generated part 3: 561 of 2244, 0 different
hand part 3: 4 of 17, 0 different
ai part 3: 17 of 69, 0 different
```

## Claude (thinking)

_2026-12-31T11:09:04.924Z_

All 5,589 comparison searches match, but one count is off: "vasunmdr" shows 37 rather than the 31 you quoted, which is the same 37 the correct spelling "vasundhra" returns. I'm checking that count in the tests next.



## Claude used a tool: Bash

_2026-12-31T11:09:16.817Z_

```json
{
  "command": "cd \"/d/File Share\"; SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad\ncat > tests/correct-first-word.test.ts <<'E'\nimport { readFileSync } from \"node:fs\";\nimport { describe, expect, it } from \"vitest\";\nimport { parseCompaniesCsv } from \"../src/lib/companies/parse-csv\";\nimport { noticeFor } from \"../src/lib/notice\";\nimport { createSearch } from \"../src/lib/search\";\nimport { correctFirstWord } from \"../src/lib/search/correct-first-word\";\n\nconst search = createSearch(parseCompaniesCsv(readFileSync(\"companies.csv\", \"utf8\")));\nconst ids = (q: string) => search(q).matches.map((m) => m.company.companyNumber);\nconst notice = (query: string) => {\n  const r = search(query);\n  return noticeFor({ ...r, query, total: r.matches.length, closestTotal: r.closest.length });\n};\n\ndescribe(\"a badly misspelt first word\", () => {\n  it.each([\n    [\"vasunmdr\", \"vasundhra\", 37, \"Vasundhra\"],\n    [\"chsdik\", \"chandika\", 20, \"Chandika\"],\n    [\"yashdep\", \"yashodeep\", 32, \"Yashodeep\"],\n    [\"vasunmdr chemicals\", \"vasundhra chemicals\", 5, \"Vasundhra Chemicals\"],\n    [\"the vasunmdr chemicals\", \"vasundhra chemicals\", 5, \"Vasundhra Chemicals\"],\n    [\"vasunmdr chemcials\", \"vasundhra chemicals\", 5, \"Vasundhra Chemicals\"],\n  ])(\"%s finds what %s finds, as a correction\", (typed, right, count, words) => {\n    expect(ids(typed)).toHaveLength(count);\n    expect(ids(typed)).toEqual(ids(right));\n    for (const m of search(typed).matches) expect(m.reason.type).toBe(\"misspelling\");\n    expect(notice(typed)?.title).toBe(`Showing results for “${words}”`);\n    expect(notice(typed)?.detail).toContain(`No company matches “${typed}” as typed.`);\n  });\n\n  it(\"vasunmdr: 31 companies have the name today, and 6 had it before\", () => {\n    const { matches } = search(\"vasunmdr\");\n    expect(matches.filter((m) => m.reason.field === \"name\")).toHaveLength(31);\n    expect(matches.filter((m) => m.reason.field === \"oldName\")).toHaveLength(6);\n  });\n\n  it.each([\"titan\", \"indus\", \"parle\", \"zomato\", \"flipkart\", \"zomato foods\", \"chsd\", \"vasunmdr zomato\"])(\n    \"%s finds nothing\",\n    (q) => expect(search(q)).toMatchObject({ status: \"no_match\", matches: [], correctedTo: null }),\n  );\n\n  it(\"keeps the closest names when the corrected text finds nothing\", () => {\n    const r = search(\"Kaveria Traders\");\n    expect(r.status).toBe(\"no_match\");\n    expect(r.closest).toHaveLength(6);\n  });\n});\n\ndescribe(\"which word is meant\", () => {\n  const words = new Set([\"chandika\", \"kaveriya\", \"kaverita\"]);\n  it.each([\n    [\"chsdik\", \"chandika\"], // two mistakes in six letters\n    [\"chsnd\", \"chandika\"], // one mistake in five\n    [\"chsdi\", null], // two mistakes in five\n    [\"chnd\", null], // too short\n    [\"shandika\", null], // another first letter\n    [\"kavreri\", null], // fits two words equally well\n  ])(\"%s: %s\", (typed, word) => expect(correctFirstWord(typed, words)).toBe(word));\n});\nE\n(npx vitest run > $SP/t.log 2>&1) & (npx tsx quality/report.ts > $SP/q.txt 2>&1) & wait\ntail -60 $SP/t.log; diff --strip-trailing-cr quality/after.txt $SP/q.txt; npm run typecheck 2>&1 | tail -15; git status --short",
  "description": "Run all tests, the quality report and the type check"
}
```

## Tool result

_2026-12-31T11:10:56.090Z_

```
 RUN  v5.1.2 D:/File Share


 Test Files  18 passed (18)
      Tests  506 passed (506)
   Start at  16:40:14
   Duration  10.69s (tests 86%, import 11%, transform 2%, worker 1%)

32a33,54
> 
> AI-WRITTEN (69, not written by real people, and not counted above)
> A search passes only if every expected company is shown, before all others, with old names below them.
> passed 69/69 100.0%
>   Exact transcription                   2/2 100.0%
>   Legal suffix abbreviation             21/21 100.0%
>   Singular/plural variation             9/9 100.0%
>   Dropped distinguishing token          7/7 100.0%
>   Word split + suffix abbreviation      1/1 100.0%
>   Word split                            3/3 100.0%
>   Added distinguishing token            6/6 100.0%
>   Phonetic spelling                     13/13 100.0%
>   Bracket removal + suffix abbreviation 1/1 100.0%
>   Punctuation variation                 1/1 100.0%
>   Expanded sector token                 1/1 100.0%
>   Query truncation                      1/1 100.0%
>   Changed legal suffix                  1/1 100.0%
>   Semantic expansion                    1/1 100.0%
>   Query shortening                      1/1 100.0%
>   Q066 passed through "Closest names"
> 
> AI-WRITTEN FAILURES (0 of 69)

> company-search@0.1.0 pretypecheck
> npm run build:data


> company-search@0.1.0 build:data
> tsx scripts/build-data.ts

Checked 600 companies and wrote src/data/companies.json

> company-search@0.1.0 typecheck
> tsc --noEmit

 M ARCHITECTURE.md
 M src/app/companies/page.tsx
 M src/app/company/[number]/page.tsx
 M src/app/globals.css
 M src/app/icon.svg
 M src/app/layout.tsx
 M src/components/back-to-search.tsx
 M src/components/button-style.ts
 M src/components/company-list.tsx
D  src/components/drawing.tsx
 M src/components/examples.tsx
 M src/components/filter.tsx
 M src/components/home-start.tsx
 M src/components/message.tsx
 M src/components/not-found-search.tsx
 M src/components/opening.tsx
 M src/components/page-top.tsx
 M src/components/results.tsx
 M src/components/search-page.tsx
 M src/lib/search/index.ts
?? public/
?? src/app/fonts.ts
?? src/app/hero.css
?? src/components/hero-picture.tsx
?? src/fonts/
?? src/lib/search/correct-first-word.ts
?? tests/correct-first-word.test.ts
```

## Claude used a tool: Bash

_2026-12-31T11:10:59.594Z_

```json
{
  "command": "cd \"/d/File Share\"; git branch --show-current; git add -- src/lib/search/correct-first-word.ts tests/correct-first-word.test.ts && git commit -q -m \"Correct a badly misspelt first word when nothing else is found\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\" -- src/lib/search/correct-first-word.ts tests/correct-first-word.test.ts src/lib/search/index.ts ARCHITECTURE.md; git show --stat --format=\"%h %s\" HEAD; git status --short | grep -v \"^ M\\|^??\"",
  "description": "Commit only the four search files by name"
}
```

## Tool result

_2026-12-31T11:11:01.285Z_

```
final-design
548f0be Correct a badly misspelt first word when nothing else is found

 ARCHITECTURE.md                      |  3 +-
 src/lib/search/correct-first-word.ts | 29 ++++++++++++++++++
 src/lib/search/index.ts              | 12 ++++++++
 tests/correct-first-word.test.ts     | 59 ++++++++++++++++++++++++++++++++++++
 4 files changed, 101 insertions(+), 2 deletions(-)
D  src/components/drawing.tsx
```

## Claude

_2026-12-31T11:11:08.134Z_

The fix works and is committed as `548f0be` on `final-design`, not pushed. The commit has only my four files, and no frontend change was needed.

## Before and after

| Search | Before | After |
|---|---|---|
| `vasunmdr` | nothing | **37** companies, "Showing results for “Vasundhra”" |
| `chsdik` | nothing | 20 companies, "Showing results for “Chandika”" |
| `vasunmdr chemicals` | nothing | 5 companies, "Showing results for “Vasundhra Chemicals”" |
| `yashdep` | 32 Yashodeep companies | the same; it already worked |
| `titan`, `indus`, `parle`, `zomato`, `flipkart`, `zomato foods` | nothing | nothing |

Each corrected search also says, for example, `No company matches “vasunmdr” as typed.` None is labelled an exact match.

**`vasunmdr` shows 37, not the 31 you expected.** 31 companies are called Vasundhra today, and 6 used to be. You asked for old names to count, and typing "vasundhra" correctly also shows 37, so I kept them.

## Checks
- **Old and new code:** results are identical on the 3,259 searches, the 2,261 quality report searches and the 69 AI-written ones.
- **Quality report:** still one known failure ("Manthan Logistics, Telangana branch"), and the AI-written list passes 69 of 69.
- **Tests:** all 506 pass, and `npm run typecheck` has no errors.
- I didn't check it in the browser.

## Before you merge
- **Some real names now get corrected too.** I tried about 125 other names, mostly well-known companies and brands, and 9 that found nothing before now show a different company:
  - Sahara and Sahyog show Sahyadriya
  - Varun and Vasant show Vasundhra
  - Indiana shows Indrayani
  - Chandan shows Chandika
  - Western shows Westbrooke
  - Devgan shows Devgiri
  - Girias shows Girnar

  This follows from the limits you set, and the page says it is a correction. Allowing only 1 mistake would stop most of these, but `vasunmdr` and `chsdik` would find nothing again.
- **The README is out of date.** [README.md:53](README.md#L53) still says `chsdik` finds nothing. It wasn't on my list of files to edit, so I left it.

## User

_2026-12-31T11:13:40.023Z_

<ide_opened_file>The user opened the file c:\Users\polsu\AppData\Local\Temp\claude\s\175004080492\scratchpad\fd\L.png in the IDE. This may or may not be related to the current task.</ide_opened_file>

## User

_2026-12-31T11:13:40.023Z_



<pasted_content id="55ee">
Accepted, including 37 for "vasunmdr" and the 2-mistake limit. Two last document changes, with no code changes:
1. README.md: remove the line saying "chsdik" finds nothing.
2. In the known limits in README.md and ARCHITECTURE.md, add: "A few unlisted names that look like a listed one are corrected to it, such as Sahara to Sahyadriya. The page always says no company matches what was typed."
Also add the "Two-step search" section to ARCHITECTURE.md, if it isn't there yet: real matches first in their exact order, then spelling and missing spaces, why it's automatic, and how the page tells the user. Check it against the code.
Commit only those two files by name, then stop.
</pasted_content id="55ee">


## Claude used a tool: Bash

_2026-12-31T11:13:42.847Z_

```json
{
  "command": "cd \"/d/File Share\"; git status --short README.md ARCHITECTURE.md; git branch --show-current; grep -n -i \"two-step\\|two step\" README.md ARCHITECTURE.md; file README.md ARCHITECTURE.md; cat README.md; grep -n \"Known limits\" -A14 ARCHITECTURE.md; cat src/lib/search/extra-words.ts; sed -n 30,200p src/components/results.tsx",
  "description": "Read both documents and the code they describe"
}
```

## Tool result

_2026-12-31T11:13:44.635Z_

````
final-design
README.md:       ASCII text, with very long lines (310)
ARCHITECTURE.md: Unicode text, UTF-8 text, with very long lines (725)
# Company search

Find an Indian company by name, old name or company number, and be sure it is the right one.

**Live:** https://company-search-ten-zeta.vercel.app

Built for FileSure's take-home project ([the brief](PS.md)). The 600 companies in `companies.csv` are made up, and 308 of them share their exact name with at least one other. So the page never quietly picks one: it shows every match, says why it matched, and puts the details that tell them apart side by side.

## What it does

- **Search** by name, old name or company number. Spelling mistakes, missing spaces and pasted text are fine.
- **Narrow down** with a state or year typed after the name, or with the filters. The page says when a filter hides matches.
- **Say how sure it is:** "5 companies have this exact name", or "Showing results for **Kaveriya** Trading" when it corrected the spelling.
- **Compare** on each company's page: similar companies are listed with the differences highlighted.

| Try | What it shows |
|---|---|
| `Vasundhra Chemicals` | Five companies with one name |
| `Udayan Healthcare Limited` | Companies with this name today, then one that used to have it |
| `kaveria trading` | A spelling mistake |
| `Yashodeep Agro 1985` | A year that puts the right company first |
| `CIN: U16488TG1997PTC100685` | A pasted company number |
| `Kaveriya Traders` | No match, with the closest names marked as not a match |

## Run and test it

You need Node.js 24. There are no accounts, keys or databases to set up.

```bash
npm install
npm test         # checks the CSV, then runs all tests
npm run build    # makes the production build
npm start        # http://localhost:3000
```

For development, use `npm run dev`. `npm run quality` measures how often the right company comes first, and `npm run scale` measures speed with up to 100,000 companies (a few minutes).

To change the data, edit `companies.csv` and build again. A bad row stops the build and gives its line number.

## Main decisions

- **Fixed rules, not a score.** Exact number, exact name, same name with another ending, old name, partial match, close spelling. Anyone can explain the order.
- **Guess only when needed.** Spelling is forgiven, and extra words are left out, only when nothing matches as typed. The page says so.
- **A weak guess is never a match.** It goes under "Closest names (not a match)".
- **A typed state or year is a hint.** Those companies come first and the rest stay below.
- **If a name and number disagree, show both** and let the person decide.
- **No database and no search library.** The list is 61 KB, so a small search module checks it in memory.

[ARCHITECTURE.md](ARCHITECTURE.md) follows one search from start to finish, with the measurements and what would change for a full register.

## Known limits

- At most two letters in a word may be wrong, so `chsdik` finds nothing, though Chandika was probably meant.
- A misspelt state joined to a name is not read: `manthanlogisticstelengana` finds nothing. With the spaces it works.
- Words like "branch" are not ignored, so `Manthan Logistics, Telangana branch` only suggests the closest names.
- A real but different word can count as a close spelling: `Chandra Textiles` finds Chandika Textiles, labelled as such.
- Names must be in English letters, and the CSV has no dates for name changes.
107:## Known limits
108-
109-| Search | What happens | Why |
110-|---|---|---|
111-| `manthanlogisticstelengana` | Nothing is found | A state joined to a name must be spelled right. "manthan logistics telengana", with spaces, works |
112-| `vasundhraele` | Nothing is found | An unfinished word joined to a name needs at least four letters; `vasundhraelec` works |
113-| `kaveripackaging` | Finds Kaveriya Packaging as a close spelling | The page labels it, but "Kaveri" could be another company |
114-| `Chandra Textiles` | Finds Chandika Textiles as a close spelling | "Chandra" is a real word, but one that is not in the list |
115-| `Manthan Logistics, Telangana branch` | No match, only the closest names | Ignoring more words risks dropping part of a real name |
116-
117-Names must be typed in English letters. The CSV has no dates for name changes, so the page can say "Formerly X" but not when.
import { STATE_CODES, type State, type Status } from "../companies/types";
import { isCloseSpelling } from "./distance";
import { LEGAL_WORDS, parseName } from "./normalize";

/** Words people add around a name. None is used in a name in the list. */
const FILLER = new Set(["the", "messrs", "ms", "co", "company", "companies", "and"]);

const STATES = (Object.keys(STATE_CODES) as State[]).map((state) => ({
  state,
  plain: state.toLowerCase().replace(" ", ""),
  code: STATE_CODES[state].toLowerCase(),
}));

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
      (place === "end" && typed.length >= 3 && s.plain.startsWith(typed)),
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

  let state: State | null = null;
  for (let i = 0; i < (stateFirst ? 1 : words.length) && !state; i++) {
    for (const size of [2, 1]) {
      if (i + size > words.length || (i === 0 && size !== words.length && !stateFirst)) continue;
      const group = words.slice(i, i + size).map((w) => w.text);
      // Not "in Karnataka" as a misspelt "Karnataka": "in" is dealt with below.
      if (size === 2 && plainAt(i, 1) === "in") continue;
      state = readState(group, i + size === words.length ? "end" : i === 0 ? "start" : "middle");
      if (state) {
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
const CLOSEST_SHOWN = 5;

interface Group {
  title: string;
  type: ReasonType;
  companies: ListedCompany[];
}

/** Matches arrive ranked, so each group is already one unbroken run. */
function groupMatches({
  matches,
  stateInText,
  yearInText,
  numberCheck,
  searchedText,
}: SearchResponse): Group[] {
  // Next to a company number, the name is what is left of the text.
  const typedNames = numberCheck ? [numberCheck.name, searchedText] : [searchedText];
  // With a typed state or year, its companies come first and get their own headings.
  const typedState = stateInText?.state;
  const isMixed = new Set(matches.map((m) => m.company.state === typedState)).size > 1;
  const typedYear = yearInText?.year;
  const isInYear = (c: Company) => c.incorporated.slice(0, 4) === typedYear;
  const isYearMixed = new Set(matches.map((m) => isInYear(m.company))).size > 1;
  const groups = new Map<string, Group>();
  for (const { company, reason, sameNameCount } of matches) {
    const place = !isMixed ? "" : company.state === typedState ? `, in ${typedState}` : ", in other states";
    const year = !isYearMixed ? "" : isInYear(company) ? `, registered in ${typedYear}` : ", other years";
    const title = GROUP_TITLES[reason.type] + place + year;
    const group = groups.get(title) ?? { title, type: reason.type, companies: [] };
    const viaOldName = reason.field === "oldName" || numberCheck?.problem === "old_name";
    const isNameMatch = reason.field === "name" && reason.type !== "starts_with";
    group.companies.push({
      company,
      sameNameCount,
      viaOldName,
      matchedWords: isNameMatch ? matchedWords(typedNames, company.name) : [],
    });
    groups.set(title, group);
  }
  return [...groups.values()];
}

interface HiddenNoteProps {
  count: number;
  noun: string;
  centered?: boolean;
  onClear: () => void;
}

function HiddenNote({ count, noun, centered, onClear }: HiddenNoteProps) {
  if (count === 0) return null;
  return (
    <div className={`mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 ${centered ? "justify-center" : ""}`}>
      <p>
        Your filters are hiding {count} {count === 1 ? noun : noun === "match" ? "matches" : `${noun}s`}.
      </p>
      <button type="button" onClick={onClear} className={buttonStyle}>
        Clear filters
      </button>
    </div>
  );
}

/** The typed state and the State filter disagree. The filter wins, but never silently. */
function StateConflict({ data, onState }: Pick<ResultsProps, "data" | "onState">) {
  const typed = data.stateInText;
  if (!typed?.filterState) return null;
  return (
    <div className="mb-4 rounded-card bg-warning px-4 py-3.5 text-on-warning md:px-5">
      <h2 className="text-lg font-semibold">
        You typed {typed.state}, but the State filter is set to {typed.filterState}
      </h2>
      <p className="mt-0.5">
        The filter is being used, so only {typed.filterState} is shown. {typed.state} has{" "}
        {countCompanies(typed.inState)} that match.
      </p>
      <button type="button" onClick={() => onState(typed.state)} className={`mt-3 mb-1 ${buttonStyle}`}>
        Use {typed.state} instead
      </button>
    </div>
  );
}

/** Says how the text was read, whenever part of it was not used as a name. */
function ReadingNote({ data }: { data: SearchResponse }) {
  const note = readingNote(data);
  return note && <p className="mt-4">{note}</p>;
}

function NoticeTitle({ title, corrected }: Notice) {
  if (!corrected) return <h2 className="text-lg font-semibold break-words">{title}</h2>;
  return (
    <h2 className="text-lg font-normal break-words">
      {CORRECTED_TITLE} “
      {corrected.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          {word.corrected ? <strong className="font-semibold">{word.text}</strong> : word.text}
        </Fragment>
      ))}
      ”
    </h2>
  );
}

function ShowMore({ shown, total, onMore }: { shown: number; total: number; onMore: () => void }) {
  if (shown >= total) return null;
  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
      <button type="button" onClick={onMore} className={buttonStyle}>
        Show more
      </button>
      <p className="text-muted">
        Showing {shown} of {total}
      </p>
    </div>
  );
}

function NoMatch({ data, limit, companies, onClear, onLimit, onExample }: ResultsProps) {
  // Suggestions are long shots, so show a few until asked for the rest.
  const showAll = limit > PAGE_SIZE;
  const closest = showAll ? data.closest : data.closest.slice(0, CLOSEST_SHOWN);
  const rest = data.closestTotal - closest.length;
  return (
    <>
      <Message title={`No company matches “${data.query}”`}>
        <p>Type only the first word, try an old name, or use the 21-character company number.</p>
        <HiddenNote centered count={data.hiddenByFilters} noun="close name" onClear={onClear} />
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-4">
          <Link href="/companies" prefetch={false} className={mainButtonStyle}>
            Browse all {companies} companies
          </Link>
          <Examples onSearch={onExample} className="justify-center" />
        </div>
      </Message>
      {closest.length > 0 && (
        <>
          <CompanyList dashed title="Closest names (not a match)" companies={closest} />
          {rest > 0 && (
            <button
              type="button"
              onClick={() => onLimit(Math.max(data.closestTotal, PAGE_SIZE + 1))}
              className={`mt-5 ${buttonStyle}`}
            >
              Show the other {rest}
            </button>
          )}
        </>
      )}
    </>
  );
}

interface ResultsProps {
  data: SearchResponse;
  limit: number;
  hasFilters: boolean;
  /** How many companies there are to browse. */
  companies: number;
  onExample: (text: string) => void;
  onClear: () => void;
  onLimit: (limit: number) => void;
  onState: (state: State) => void;
}

export function Results(props: ResultsProps) {
  const { data, limit, hasFilters, onClear, onLimit, onState } = props;
  switch (data.status) {
    case "no_match":
````

## Claude used a tool: Bash

_2026-12-31T11:13:57.114Z_

```json
{
  "command": "cd \"/d/File Share\"; SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad\nsed -n 1,30p src/components/results.tsx; sed -n 198,330p src/components/results.tsx\ncat > $SP/say.mts <<'E'\nimport {readFileSync} from \"node:fs\";\nconst N=\"file:///D:/File%20Share/src/lib/\";\nconst {parseCompaniesCsv}=await import(N+\"companies/parse-csv.ts\");const {noticeFor}=await import(N+\"notice.ts\");const {createSearch}=await import(N+\"search/index.ts\");\nconst s=createSearch(parseCompaniesCsv(readFileSync(\"companies.csv\",\"utf8\")));\nconst show=(q:string,f:any={})=>{const r=s(q,f);const n=noticeFor({...r,query:q,total:r.matches.length,closestTotal:r.closest.length});console.log(JSON.stringify(q),JSON.stringify(f),r.status,r.matches.length,\"hidden\",r.hiddenByFilters,[...new Set(r.matches.map((m:any)=>m.reason.type))].join(),\"|\",n?.title,\"|\",n?.detail)};\nshow(\"Sahara\");for(const l of \"abcdefghilmpst\")show(\"Sahara \"+l);\nfor(const st of [\"Kerala\",\"Delhi\",\"Gujarat\",\"Telangana\"])show(\"Sahara Steels\",{state:st});\nfor(const q of [\"Manthan Logistics\",\"The Manthan Logistics\",\"vasundraelect\",\"kaveria t\",\"quilllllon\",\"Kaveriya Traders\",\"U24354DL2019PTC133219\"])show(q);\nE\nnpx tsx $SP/say.mts",
  "description": "Check what the page says in each case",
  "timeout": 60000
}
```

## Tool result

_2026-12-31T11:14:03.206Z_

```
import Link from "next/link";
import { Fragment } from "react";
import type { SearchResponse } from "../lib/api/search-response";
import { countCompanies } from "../lib/format";
import { matchedWords } from "../lib/highlight";
import { CORRECTED_TITLE, noticeFor, readingNote, type Notice } from "../lib/notice";
import type { Company, State } from "../lib/companies/types";
import type { ReasonType } from "../lib/search";
import { buttonStyle, mainButtonStyle } from "./button-style";
import { CompanyList, type ListedCompany } from "./company-list";
import { Examples } from "./examples";
import { Message } from "./message";

const GROUP_TITLES: Record<ReasonType, string> = {
  exact_number: "Exact company number",
  exact_name: "Exact name",
  name_without_legal_form: "Same name",
  different_legal_form: "Same name, different legal form",
  exact_old_name: "Used to have this name",
  old_name_different_legal_form: "Used to have this name, different legal form",
  partial: "Contains what you typed",
  misspelling: "Close spelling",
  fits_filters: "A to Z",
  starts_with: "A to Z",
};

/** Matches per page. */
export const PAGE_SIZE = 20;
const MORE_STEP = 40;
const CLOSEST_SHOWN = 5;
  const { data, limit, hasFilters, onClear, onLimit, onState } = props;
  switch (data.status) {
    case "no_match":
      if (data.startsWith) {
        return (
          <Message
            title={`No company name starts with ${data.startsWith}. Keep typing or try another letter.`}
          />
        );
      }
      return <NoMatch {...props} />;
    case "no_searchable_text":
      return <Message title="Type a name in English letters, or a company number." />;
    case "too_general":
      return <Message title="Add the company’s own name to search." />;
    case "filtered_out":
      return (
        <>
          <StateConflict data={data} onState={onState} />
          <Message title="Nothing matches with these filters">
            <HiddenNote centered count={data.hiddenByFilters} noun="match" onClear={onClear} />
          </Message>
        </>
      );
  }

  const notice = noticeFor(data);
  const isBrowsing = data.matches[0]?.reason.type === "fits_filters";
  const foundText = data.startsWith
    ? `${data.total === 1 ? "starts" : "start"} with ${data.startsWith}`
    : isBrowsing
      ? "in this list"
      : "found";
  // The notice already counts these, so their rows need not repeat it.
  const nameHolders = data.exactNameCount || data.nameWithoutFormCount;
  const countedInNotice = (type: ReasonType, companies: ListedCompany[]) =>
    (type === "exact_name" || type === "name_without_legal_form") &&
    companies.every((c) => c.sameNameCount === nameHolders);
  return (
    <>
      <StateConflict data={data} onState={onState} />
      {notice ? (
        <div
          className={`rounded-card px-4.5 py-3.5 md:px-5 ${notice.warning ? "bg-warning text-on-warning" : "bg-notice"}`}
        >
          <NoticeTitle {...notice} />
          {notice.detail && <p className="mt-0.5 break-words">{notice.detail}</p>}
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <h2 className="text-xl font-semibold">
            {countCompanies(data.total)} {foundText}
          </h2>
          {isBrowsing && hasFilters && (
            <button type="button" onClick={onClear} className={buttonStyle}>
              Clear filters
            </button>
          )}
        </div>
      )}
      <ReadingNote data={data} />
      <HiddenNote count={data.hiddenByFilters} noun="match" onClear={onClear} />
      {groupMatches(data).map(({ title, type, companies }, i) => (
        <CompanyList
          key={title}
          title={title}
          showColumns={i === 0}
          companies={
            countedInNotice(type, companies)
              ? companies.map((c) => ({ ...c, sameNameCount: undefined }))
              : companies
          }
        />
      ))}
      <ShowMore shown={data.matches.length} total={data.total} onMore={() => onLimit(limit + MORE_STEP)} />
    </>
  );
}
"Sahara" {} ok 24 hidden 0 misspelling | Showing results for “Sahyadriya” | No company matches “Sahara” as typed. Some of these companies used this name before.
"Sahara a" {} ok 1 hidden 0 misspelling | Showing results for “Sahyadriya Agro” | No company matches “Sahara a” as typed.
"Sahara b" {} no_match 0 hidden 0  | undefined | undefined
"Sahara c" {} no_match 0 hidden 0  | undefined | undefined
"Sahara d" {} no_match 0 hidden 0  | undefined | undefined
"Sahara e" {} ok 1 hidden 0 misspelling | Showing results for “Sahyadriya Electricals” | No company matches “Sahara e” as typed.
"Sahara f" {} ok 5 hidden 0 misspelling | Showing results for “Sahyadriya Foods” | No company matches “Sahara f” as typed.
"Sahara g" {} no_match 0 hidden 0  | undefined | undefined
"Sahara h" {} ok 3 hidden 0 misspelling | Showing results for “Sahyadriya Healthcare” | No company matches “Sahara h” as typed.
"Sahara i" {} ok 9 hidden 0 misspelling | No exact match, showing close spellings | undefined
"Sahara l" {} ok 1 hidden 0 misspelling | Showing results for “Sahyadriya Logistics” | No company matches “Sahara l” as typed.
"Sahara m" {} no_match 0 hidden 0  | undefined | undefined
"Sahara p" {} ok 1 hidden 0 misspelling | Showing results for “Sahyadriya Packaging” | No company matches “Sahara p” as typed.
"Sahara s" {} ok 4 hidden 0 misspelling | No exact match, showing close spellings | undefined
"Sahara t" {} ok 5 hidden 0 misspelling | No exact match, showing close spellings | undefined
"Sahara Steels" {"state":"Kerala"} filtered_out 0 hidden 3  | undefined | undefined
"Sahara Steels" {"state":"Delhi"} ok 1 hidden 2 misspelling | Showing results for “Sahyadriya Steels” | No company matches “Sahara Steels” as typed.
"Sahara Steels" {"state":"Gujarat"} filtered_out 0 hidden 3  | undefined | undefined
"Sahara Steels" {"state":"Telangana"} filtered_out 0 hidden 3  | undefined | undefined
"Manthan Logistics" {} ok 7 hidden 0 name_without_legal_form,partial | 6 companies are called “Manthan Logistics”, with different endings | Check the state, year and company number before you pick one.
"The Manthan Logistics" {} ok 7 hidden 0 name_without_legal_form,partial | 6 companies are called “Manthan Logistics”, with different endings | Check the state, year and company number before you pick one.
"vasundraelect" {} ok 3 hidden 0 misspelling | Showing results for “Vasundhra Electricals” | No company matches “vasundraelect” as typed.
"kaveria t" {} ok 7 hidden 0 misspelling | No exact match, showing close spellings | undefined
"quilllllon" {} ok 31 hidden 0 misspelling | Showing results for “Quillon” | No company matches “quilllllon” as typed. Some of these companies used this name before.
"Kaveriya Traders" {} no_match 0 hidden 0  | undefined | undefined
"U24354DL2019PTC133219" {} ok 1 hidden 0 misspelling | No company has this number, showing the closest one | undefined
```

## Claude used a tool: Bash

_2026-12-31T11:14:14.868Z_

```json
{
  "command": "cd \"/d/File Share\"; SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad\ncat > $SP/docs.cjs <<'E'\nconst fs=require(\"fs\");\nconst limit=\"A few unlisted names that look like a listed one are corrected to it, such as Sahara to Sahyadriya. The page always says no company matches what was typed.\";\nfunction edit(f,pairs){let s=fs.readFileSync(f,\"utf8\");const crlf=s.includes(\"\\r\\n\");s=s.replace(/\\r\\n/g,\"\\n\");\nfor(const[a,b]of pairs){if(s.split(a).length!==2)throw new Error(f+\": \"+a);s=s.replace(a,()=>b)}\nfs.writeFileSync(f,crlf?s.replace(/\\n/g,\"\\r\\n\"):s)}\nedit(\"README.md\",[\n[\"- At most two letters in a word may be wrong, so `chsdik` finds nothing, though Chandika was probably meant.\\n\",\"\"],\n[\"finds Chandika Textiles, labelled as such.\\n\",\"finds Chandika Textiles, labelled as such.\\n- \"+limit+\"\\n\"]]);\nedit(\"ARCHITECTURE.md\",[\n[\"## What could go wrong\\n\",`## Two-step search\n\n**Step 1: real matches.** The search first looks for names that fit without changing any spelling. They are listed in a fixed order: exact name, the same name without its ending, the same name with a different ending, the same for old names, then names that only contain the words. If anything is found, the search stops there, so a guess is never mixed in with real matches. Extra words such as \"The\" may be left out in this step. If a state or year was typed, its companies move to the top.\n\n**Step 2: guesses.** Only when step 1 finds nothing does the search forgive spelling and missing spaces, in the order described above. Everything found this way is marked \\`misspelling\\`, however well it fits after the correction.\n\nA company number follows the same idea: the number as typed first, then the closest number with at most two mistakes.\n\n**Why it is automatic.** Someone who mistypes a name should not have to notice the mistake, or press \"Did you mean\", to see the company. It is safe because it only happens when the other choice is an empty page, and because the page says so.\n\n**How the page tells the user:**\n\n| What happened | What the page says |\n|---|---|\n| Every result corrects to the same words | \"Showing results for **Vasundhra**\", with the corrected words in bold, then: No company matches \"vasunmdr\" as typed |\n| The results correct to different names, as with \\`kaveria t\\` | \"No exact match, showing close spellings\" |\n| The company number was close | \"No company has this number, showing the closest one\" |\n| The filters hide every result | \"Nothing matches with these filters\", and how many are hidden |\n| Step 2 finds nothing either | \"No company matches\" what was typed, sometimes with \"Closest names (not a match)\" |\n\nCorrected names are listed under the heading \"Close spelling\", never \"Exact name\".\n\n## What could go wrong\n`],\n[\"\\nNames must be typed in English letters.\",\"\\n\"+limit+\"\\n\\nNames must be typed in English letters.\"]]);\nE\nnode $SP/docs.cjs && git diff --stat -- README.md ARCHITECTURE.md; git diff -- README.md\ngrep -n \"chsdik\" README.md ARCHITECTURE.md\ngit commit -q -m \"Describe the two-step search and update the known limits\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\" -- README.md ARCHITECTURE.md; git show --stat --format=\"%h %s\" HEAD",
  "description": "Update the two documents and commit only them"
}
```

## Tool result

_2026-12-31T11:14:15.867Z_

```
 ARCHITECTURE.md | 24 ++++++++++++++++++++++++
 README.md       |  2 +-
 2 files changed, 25 insertions(+), 1 deletion(-)
diff --git a/README.md b/README.md
index 4b4818a..0ef0eb7 100644
--- a/README.md
+++ b/README.md
@@ -50,8 +50,8 @@ To change the data, edit `companies.csv` and build again. A bad row stops the bu
 
 ## Known limits
 
-- At most two letters in a word may be wrong, so `chsdik` finds nothing, though Chandika was probably meant.
 - A misspelt state joined to a name is not read: `manthanlogisticstelengana` finds nothing. With the spaces it works.
 - Words like "branch" are not ignored, so `Manthan Logistics, Telangana branch` only suggests the closest names.
 - A real but different word can count as a close spelling: `Chandra Textiles` finds Chandika Textiles, labelled as such.
+- A few unlisted names that look like a listed one are corrected to it, such as Sahara to Sahyadriya. The page always says no company matches what was typed.
 - Names must be in English letters, and the CSV has no dates for name changes.
4d38690 Describe the two-step search and update the known limits

 ARCHITECTURE.md | 24 ++++++++++++++++++++++++
 README.md       |  2 +-
 2 files changed, 25 insertions(+), 1 deletion(-)
```

## Claude

_2026-12-31T11:14:19.759Z_

Both documents are updated and committed as `4d38690` on `final-design`, not pushed. The commit has only `README.md` and `ARCHITECTURE.md`, with no code changes.

- **README.md:** the `chsdik` line is gone, and your new known limit is in.
- **ARCHITECTURE.md:** your new known limit is in. The "Two-step search" section wasn't there, so I added it after "One search, from start to finish". I checked it against the code and by running searches.

**One word in your sentence isn't quite true.** I added it exactly as you wrote it, but "The page **always** says no company matches what was typed" has two exceptions:
- **Unfinished second word:** `Sahara s` could mean several names, so the page says "No exact match, showing close spellings".
- **Filters hide every result:** `Sahara Steels` with the Kerala filter says "Nothing matches with these filters".

The page never presents Sahara as a real match in either case, and the new section describes both messages correctly. To make the sentence exact, you could end it with: "The page never shows them as an exact match."

Do you want me to make that change in both files?

## User

_2026-12-31T11:15:42.620Z_

Yes. Change that sentence in both files to: "The page never shows them as an exact match." Commit only those two files by name, then stop. No more work in this chat.

## Claude used a tool: Bash

_2026-12-31T11:15:45.815Z_

```json
{
  "command": "cd \"/d/File Share\"; sed -i 's/The page always says no company matches what was typed\\./The page never shows them as an exact match./' README.md ARCHITECTURE.md\ngit diff --stat -- README.md ARCHITECTURE.md; grep -n \"never shows them as an exact match\\|always says no company\" README.md ARCHITECTURE.md\ngit commit -q -m \"Make the known limit about corrected names exact\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\" -- README.md ARCHITECTURE.md; git show --stat --format=\"%h %s\" HEAD",
  "description": "Change the sentence in both documents and commit them"
}
```

## Tool result

_2026-12-31T11:15:46.671Z_

```
 ARCHITECTURE.md | 2 +-
 README.md       | 2 +-
 2 files changed, 2 insertions(+), 2 deletions(-)
README.md:56:- A few unlisted names that look like a listed one are corrected to it, such as Sahara to Sahyadriya. The page never shows them as an exact match.
ARCHITECTURE.md:139:A few unlisted names that look like a listed one are corrected to it, such as Sahara to Sahyadriya. The page never shows them as an exact match.
d7daeb6 Make the known limit about corrected names exact

 ARCHITECTURE.md | 2 +-
 README.md       | 2 +-
 2 files changed, 2 insertions(+), 2 deletions(-)
```

## Claude

_2026-12-31T11:15:48.375Z_

The sentence now reads "The page never shows them as an exact match." in both files. It's committed as `d7daeb6` on `final-design`, with only `README.md` and `ARCHITECTURE.md` in it.

None of this chat's three commits (`548f0be`, `4d38690`, `d7daeb6`) has been pushed. I'm stopping here.

## User

_2026-12-31T11:37:39.565Z_



<pasted_content id="55ee">
Act as a strict tester trying to break the search. REPORT ONLY: don't change, create or commit any file in this project. The other chat is working in this folder, so don't switch branches, run the build, or start, stop or use the server on port 3000. Put any test script in the system temp folder and delete it at the end. Call the search code directly.

Try at least 300 searches that aren't in our tests or quality lists, typed the way real people type:
1. Phone typing: neighbouring keys, doubled letters, missing or extra spaces, unfinished words
2. Indian spellings: v/w, sh/s, ee/i, aa/a, th/t, such as "wasundhra", "yashodip", "parwatiya"
3. Word order, plurals and short forms: "chem", "elec", "infra", "engg", "co", "& sons", "M/s"
4. Old names with typos, missing spaces, a state or a year
5. Company numbers: one wrong character, missing characters, spaces, small letters, last 6 digits only, two numbers at once
6. State and year combinations, two states, a state that disagrees with the filter, impossible years
7. Odd input: Hindi or Marathi text, emoji, quotes, HTML, 5,000 characters, only symbols, only numbers
8. API: unknown state or status, repeated filters, negative or huge page numbers, missing values

Work out each expected answer from companies.csv BEFORE running the search, not from what the search returns.

Look for, in this order:
A. Crash or server error
B. Wrong company first, or a correction shown as an exact match
C. An identical-name company missing from the results
D. A clear message that isn't true
E. A reasonable search that finds nothing

Show me a table of real problems only: what you typed, expected, got, type A to E, and how likely a real person is to type it. Group those with the same cause. Say how many you tried in each group. If a result is debatable, say so. For each problem, suggest the smallest fix and its risk. Then stop.
</pasted_content id="55ee">


## Claude

_2026-12-31T11:37:45.601Z_

I'll read the two parts I haven't seen yet, number extraction and the API's input checks. Then I'll write the expected answers from the CSV before running any search.

## Claude used a tool: Bash

_2026-12-31T11:37:48.808Z_

```json
{
  "command": "cd \"/d/File Share\"; cat src/lib/search/extract-numbers.ts src/lib/api/search-request.ts; cat quality/hand-written.txt | tail -25; cut -d, -f2,3 quality/ai-written-searches-expected.csv | tr '\\n' ';'; git status --short; git log --oneline | head -3; git rev-parse HEAD\nnode -e '\nconst L=require(\"fs\").readFileSync(\"companies.csv\",\"utf8\").trim().split(/\\r?\\n/).slice(1).map(l=>l.split(\",\"));\nconst b=n=>n.replace(/[()]/g,\"\").replace(/ (Private|Pvt)? ?(Limited|Ltd)\\.?$/,\"\");\nconst g={};for(const c of L){(g[b(c[1])]??=[0,0])[0]++;if(c[2])(g[b(c[2])]??=[0,0])[1]++}\nconsole.log(Object.entries(g).sort().map(([k,v])=>k+\":\"+v).join(\"; \"));\nconsole.log(\"OLD\",L.filter(c=>c[2]).slice(0,45).map(c=>[c[2],c[1],c[3],c[4].slice(0,4),c[0]].join(\"|\")).join(\"\\n\"));'",
  "description": "Read remaining search code and summarise the company list"
}
```

## Claude used a tool: Bash

_2026-12-31T11:37:49.673Z_

```json
{
  "command": "cd \"/d/File Share\"; grep -hoE \"\\\"[^\\\"]{4,60}\\\"\" tests/*.test.ts | sort -u | tr '\\n' ' ' | head -c 14000",
  "description": "List searches already used in tests, to avoid repeats"
}
```

## Tool result

_2026-12-31T11:37:50.861Z_

```
import { compact } from "./normalize";

// L/U, 5 digits, state, year, PTC or similar, 6 digits, with any spaces or dashes between.
const run = (part: string, times: number) => `(?:[\\s.-]*${part}){${times}}`;
const COMPANY_NUMBER = new RegExp(
  `(?<![A-Z0-9])[LU]${run("\\d", 5)}${run("[A-Z]", 2)}${run("\\d", 4)}${run("[A-Z]", 3)}${run("\\d", 6)}(?![A-Z0-9])`,
  "gi",
);
const LABEL =
  /\b(?:corporate identi(?:ty|fication) number|company (?:number|no)|cin)\b(?:\s*(?:number|no)\b)?[\s.:#-]*/gi;

/** One long word that is mostly digits: a company number with a slip in it. */
function looksLikeNumber(word: string): boolean {
  const plain = compact(word);
  return /^[A-Z0-9]{19,23}$/.test(plain) && (plain.match(/\d/g)?.length ?? 0) >= 9;
}

/** "Manthan Logistics (CIN: U16488TG1997PTC100685)" -> the number, and the rest */
export function extractNumbers(text: string): { numbers: string[]; rest: string } {
  const numbers: string[] = [];
  const take = (found: string) => {
    numbers.push(compact(found));
    return " ";
  };
  let rest = text.replace(/\bcin(?=[lu]\d)/gi, " ").replace(LABEL, " ").replace(COMPANY_NUMBER, take);
  if (numbers.length === 0) {
    rest = rest.replace(/\S+/g, (word) => (looksLikeNumber(word) ? take(word) : word));
  }
  return { numbers: [...new Set(numbers)], rest: rest.replace(/\s+/g, " ").trim() };
}
import { STATE_CODES, STATUSES, type State, type Status } from "../companies/types";
import type { Filters } from "../search";
import { MAX_QUERY_LENGTH } from "../search/limits";

export const DEFAULT_LIMIT = 20;
export const MAX_LIMIT = 1000;

export interface SearchRequest {
  query: string;
  filters: Filters;
  limit: number;
}

/** A problem with what the caller sent. The message is safe to show people. */
export class RequestError extends Error {
  constructor(
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

export function parseSearchRequest(params: URLSearchParams): SearchRequest {
  const read = (name: string) => {
    const values = params.getAll(name);
    if (values.length > 1) throw new RequestError("repeated_parameter", `Send "${name}" only once.`);
    return values[0]?.trim() ?? "";
  };

  const query = read("q");
  if (query.length > MAX_QUERY_LENGTH) {
    throw new RequestError(
      "query_too_long",
      `That search is too long. Keep it under ${MAX_QUERY_LENGTH} characters.`,
    );
  }

  const state = read("state");
  if (state && !Object.hasOwn(STATE_CODES, state)) {
    throw new RequestError("unknown_state", "That state isn't in the list.");
  }
  const status = read("status");
  if (status && !(STATUSES as readonly string[]).includes(status)) {
    throw new RequestError("unknown_status", "That status isn't in the list.");
  }

  if (!query && !state && !status) {
    throw new RequestError("missing_query", "Enter a company name or number, or choose a filter.");
  }

  const limitText = read("limit");
  const limit = limitText ? Number(limitText) : DEFAULT_LIMIT;
  if (!Number.isInteger(limit) || limit < 1 || limit > MAX_LIMIT) {
    throw new RequestError("bad_limit", `"limit" must be a whole number from 1 to ${MAX_LIMIT}.`);
  }

  return {
    query,
    filters: {
      ...(state && { state: state as State }),
      ...(status && { status: status as Status }),
    },
    limit,
  };
}
# State words
Foods in Delhi | state words | high | Foods @ Delhi (1) | Foods; old: Foods
textile companies in Kerala | state words | high | Textiles @ Kerala (5) | Textiles; old: Textiles
Manthan Logistics, Telangana branch | state words | medium | Manthan Logistics @ Telangana (2) | Manthan Logistics
Yashodeep Agro Delhi 2015 | state words | medium | Yashodeep Agro @ Delhi @ 2015 (1) | Yashodeep Agro

# The common spelling of a name that is spelled differently in the list
Kaveri Trading | typo | high | Kaveriya Trading Private Limited (5) | Kaveriya Trading
Vasundhara Agro | typo | high | Vasundhra Agro Private Limited (2) | Vasundhra Agro; old: Vasundhra Agro
Sahyadri Foods | typo | high | Sahyadriya Foods Private Limited (4) | Sahyadriya Foods
Nilgiri Textiles | typo | high | Nilgirica Textiles (2) |

# Half-typed or split words, filed under typo
devgiri chem | typo | high | Devgiri Chemicals (5) | old: Devgiri Chemicals
chandika textile pvt | typo | high | Chandika Textiles Private Limited (3) | Chandika Textiles
blue peak software | typo | high | Bluepeak Software Private Limited (2) | Bluepeak Software

# Extra words
M/s Devgiri Chemicals | extra words | high | Devgiri Chemicals (5) | old: Devgiri Chemicals
Yashodeep Agro 1985 | extra words | medium | Yashodeep Agro @ 1985 (1) | Yashodeep Agro

# "Ltd" is the exact old name of one company. The five called this today end in "Private Limited".
Devgiri Chemicals Ltd | identical names | high | Devgiri Chemicals; old: Devgiri Chemicals (6) |

# Add yours below this line
search,variation;Chandika Textiles Private Limited,Exact transcription;Chandika Textiles Pvt Ltd,Legal suffix abbreviation;Chandika Textile Private Limited,Singular/plural variation;Chandika Textiles India Pvt Ltd,Legal suffix abbreviation;Chandika Textile India Private Limited,Singular/plural variation;Chandika Textiles Private Limited,Dropped distinguishing token;Blue Peak Software India Pvt Ltd,Word split + suffix abbreviation;Bluepeak Software India Private Limited,Exact transcription;Bluepeak Software Private Limited,Dropped distinguishing token;Bluepeak Software Pvt Ltd,Legal suffix abbreviation;Blue Peak Software Private Limited,Word split;Bluepeak Software India Private Limited,Added distinguishing token;Kaveriya Trading India Pvt Ltd,Legal suffix abbreviation;Kaveria Trading India Private Limited,Phonetic spelling;Kaveriya Trading Pvt Ltd,Dropped distinguishing token;Kaveriya Trading Pvt Ltd,Legal suffix abbreviation;Kaveria Trading Private Limited,Phonetic spelling;Kaveriya Trading India Private Limited,Added distinguishing token;Sahyadriya Healthcare Pvt Ltd,Legal suffix abbreviation;Sahyadri Healthcare Private Limited,Phonetic spelling;Sahyadriya Health Care Private Limited,Word split;Sahyadriya Logistics India Pvt Ltd,Legal suffix abbreviation;Sahyadri Logistics India Private Limited,Phonetic spelling;Sahyadriya Logistic India Pvt Ltd,Singular/plural variation;Vasundhra Chemicals Pvt Ltd,Legal suffix abbreviation;Vasundhara Chemicals Private Limited,Phonetic spelling;Vasundhra Chemical Private Limited,Singular/plural variation;Vasundhra Agro Pvt Ltd,Legal suffix abbreviation;Vasundhara Agro Private Limited,Phonetic spelling;Vasundhra Agro India Limited,Added distinguishing token;Vasundhra Agro India Ltd,Legal suffix abbreviation;Vasundhara Agro India Limited,Phonetic spelling;Vasundhra Agro Private Limited,Dropped distinguishing token;Tarangini Chemicals Ltd,Legal suffix abbreviation;Tarangini Chemical Limited,Singular/plural variation;Tarangini Chemicals India Private Limited,Added distinguishing token;Tarangini Chemicals India Pvt Ltd,Bracket removal + suffix abbreviation;Tarangini Chemical (India) Private Limited,Singular/plural variation;Tarangini Chemicals Limited,Dropped distinguishing token;Udayan Healthcare Ltd,Legal suffix abbreviation;Udayan Health Care Limited,Word split;Udayan Health-care Limited,Punctuation variation;Udayan Infra Ltd,Legal suffix abbreviation;Udayan Infrastructure Limited,Expanded sector token;Udayan,Query truncation;Devgiri Textiles Pvt Ltd,Legal suffix abbreviation;Devgiri Textile Private Limited,Singular/plural variation;Devgiri Textiles India Limited,Added distinguishing token;Devgiri Textiles India Ltd,Legal suffix abbreviation;Devgiri Textile India Limited,Singular/plural variation;Devgiri Textiles Private Limited,Dropped distinguishing token;Zephyrus Electricals Pvt Ltd,Legal suffix abbreviation;Zefyrus Electricals Private Limited,Phonetic spelling;Zephyrus Electrical Private Limited,Singular/plural variation;Zephyrus Electricals Ltd,Legal suffix abbreviation;Zefyrus Electricals Limited,Phonetic spelling;Zephyrus Electricals Private Limited,Changed legal suffix;Rangoliya Trading Ltd,Legal suffix abbreviation;Rangolia Trading Limited,Phonetic spelling;Rangoliya Trading India Private Limited,Added distinguishing token;Rangoliya Trading India Pvt Ltd,Legal suffix abbreviation;Rangolia Trading India Private Limited,Phonetic spelling;Rangoliya Trading Limited,Dropped distinguishing token;Quillon Agro India Pvt Ltd,Legal suffix abbreviation;Qwillon Agro India Private Limited,Phonetic spelling;Quillon Agriculture India Private Limited,Semantic expansion;Nilgirica Foods Ltd,Legal suffix abbreviation;Nilgirika Foods Limited,Phonetic spelling;Nilgiri Foods Ltd,Query shortening; M src/app/companies/page.tsx
 M src/app/company/[number]/page.tsx
 M src/app/globals.css
 M src/app/icon.svg
 M src/app/layout.tsx
 M src/components/back-to-search.tsx
 M src/components/button-style.ts
 M src/components/company-list.tsx
D  src/components/drawing.tsx
 M src/components/examples.tsx
 M src/components/filter.tsx
 M src/components/home-start.tsx
 M src/components/message.tsx
 M src/components/not-found-search.tsx
 M src/components/opening.tsx
 M src/components/page-top.tsx
 M src/components/results.tsx
 M src/components/search-page.tsx
?? public/
?? src/app/fonts.ts
?? src/app/hero.css
?? src/components/hero-picture.tsx
?? src/fonts/
d7daeb6 Make the known limit about corrected names exact
4d38690 Describe the two-step search and update the known limits
548f0be Correct a badly misspelt first word when nothing else is found
d7daeb6471cc962b9698c5594a5d3a25e74602ee
Aarohan Agro:3,0; Aarohan Chemicals India:1,0; Aarohan Electricals India:3,0; Aarohan Foods:2,2; Aarohan Infra India:2,0; Aarohan Logistics India:1,0; Aarohan Logistics:1,0; Aarohan Packaging India:1,0; Aarohan Software:1,0; Aarohan Steels:2,0; Bluepeak Agro:1,0; Bluepeak Chemicals:1,1; Bluepeak Electricals:2,0; Bluepeak Foods:3,0; Bluepeak Healthcare:1,0; Bluepeak Infra India:2,0; Bluepeak Infra:1,0; Bluepeak Logistics India:1,0; Bluepeak Packaging India:1,0; Bluepeak Software India:2,0; Bluepeak Software:2,0; Bluepeak Steels India:1,0; Bluepeak Steels:1,0; Bluepeak Textiles India:1,0; Bluepeak Textiles:1,0; Bluepeak Trading India:1,0; Bluepeak Trading:2,0; Chandika Agro:2,0; Chandika Electricals India:1,0; Chandika Electricals:2,0; Chandika Healthcare:1,0; Chandika Infra:1,0; Chandika Logistics:2,0; Chandika Packaging India:1,0; Chandika Software:1,0; Chandika Steels:1,0; Chandika Textiles India:2,0; Chandika Textiles:3,0; Chandika Trading:3,0; Devgiri Agro India:1,0; Devgiri Agro:2,0; Devgiri Chemicals:5,1; Devgiri Electricals:1,1; Devgiri Healthcare India:2,0; Devgiri Healthcare:2,0; Devgiri Infra India:2,0; Devgiri Infra:2,0; Devgiri Logistics India:1,0; Devgiri Logistics:1,0; Devgiri Packaging India:1,0; Devgiri Packaging:1,0; Devgiri Software:1,1; Devgiri Textiles India:1,0; Devgiri Textiles:3,0; Devgiri Trading India:1,0; Devgiri Trading:2,0; Everline Agro India:1,0; Everline Agro:2,1; Everline Chemicals India:1,0; Everline Chemicals:2,0; Everline Electricals India:2,0; Everline Electricals:1,0; Everline Foods:0,1; Everline Healthcare:1,0; Everline Infra India:1,0; Everline Logistics:2,0; Everline Packaging India:1,0; Everline Packaging:1,0; Everline Software India:3,0; Everline Steels India:1,0; Everline Steels:2,1; Everline Textiles India:2,0; Everline Trading:0,1; Falconry Agro India:1,0; Falconry Chemicals:1,0; Falconry Electricals:0,1; Falconry Healthcare India:2,0; Falconry Infra India:1,0; Falconry Logistics India:3,0; Falconry Logistics:1,0; Falconry Packaging India:1,0; Falconry Packaging:2,0; Falconry Software India:1,0; Falconry Software:2,1; Falconry Steels:2,0; Falconry Trading India:1,0; Falconry Trading:2,0; Girnar Agro India:1,0; Girnar Chemicals India:1,0; Girnar Chemicals:1,1; Girnar Foods India:1,0; Girnar Foods:0,1; Girnar Healthcare:2,0; Girnar Infra India:1,0; Girnar Infra:2,0; Girnar Logistics India:1,0; Girnar Packaging India:1,0; Girnar Software:1,0; Girnar Steels India:1,0; Girnar Steels:3,0; Girnar Textiles India:1,0; Girnar Textiles:2,0; Girnar Trading India:1,0; Girnar Trading:2,0; Harbourly Agro India:2,0; Harbourly Agro:0,1; Harbourly Chemicals India:3,0; Harbourly Chemicals:1,0; Harbourly Electricals India:2,0; Harbourly Electricals:2,3; Harbourly Foods:3,0; Harbourly Healthcare India:1,0; Harbourly Infra:0,1; Harbourly Logistics:3,0; Harbourly Packaging:0,1; Harbourly Software India:1,0; Harbourly Software:1,0; Harbourly Steels India:2,0; Harbourly Steels:2,0; Harbourly Textiles India:2,0; Harbourly Textiles:1,0; Harbourly Trading:1,1; Indrayani Agro India:2,0; Indrayani Agro:1,0; Indrayani Chemicals India:2,0; Indrayani Chemicals:3,0; Indrayani Electricals India:1,0; Indrayani Electricals:2,0; Indrayani Foods:2,1; Indrayani Healthcare India:1,0; Indrayani Healthcare:2,2; Indrayani Infra India:2,0; Indrayani Logistics:1,0; Indrayani Packaging India:2,0; Indrayani Software:1,0; Indrayani Steels:1,1; Indrayani Textiles India:2,0; Indrayani Textiles:1,0; Indrayani Trading:2,1; Jaldhara Agro India:1,0; Jaldhara Agro:2,0; Jaldhara Electricals:1,0; Jaldhara Foods India:1,0; Jaldhara Healthcare:3,2; Jaldhara Infra India:2,0; Jaldhara Infra:2,0; Jaldhara Logistics:1,0; Jaldhara Packaging India:1,0; Jaldhara Software:1,1; Jaldhara Steels:1,0; Jaldhara Textiles:3,1; Jaldhara Trading:1,0; Kaveriya Chemicals India:2,0; Kaveriya Chemicals:3,1; Kaveriya Electricals:3,0; Kaveriya Foods:3,0; Kaveriya Infra India:1,0; Kaveriya Infra:1,0; Kaveriya Logistics:1,0; Kaveriya Packaging India:2,0; Kaveriya Software:2,0; Kaveriya Steels:2,0; Kaveriya Textiles:1,0; Kaveriya Trading India:1,0; Kaveriya Trading:5,0; Lotusfield Agro:2,0; Lotusfield Chemicals India:2,0; Lotusfield Chemicals:2,0; Lotusfield Electricals:1,0; Lotusfield Foods:1,0; Lotusfield Healthcare:1,2; Lotusfield Logistics India:1,0; Lotusfield Packaging India:1,0; Lotusfield Packaging:2,1; Lotusfield Software:1,1; Lotusfield Steels:2,1; Lotusfield Textiles India:2,0; Lotusfield Textiles:1,0; Lotusfield Trading India:1,0; Lotusfield Trading:2,0; Manthan Agro India:1,0; Manthan Agro:1,1; Manthan Chemicals:2,0; Manthan Electricals India:1,0; Manthan Electricals:1,1; Manthan Foods India:2,0; Manthan Foods:0,1; Manthan Healthcare:1,1; Manthan Infra:3,1; Manthan Logistics India:1,0; Manthan Logistics:6,0; Manthan Software India:2,0; Manthan Steels India:1,0; Manthan Steels:0,1; Manthan Textiles India:1,0; Manthan Textiles:1,0; Manthan Trading India:1,0; Manthan Trading:2,0; Nilgirica Agro India:2,0; Nilgirica Agro:1,0; Nilgirica Electricals:1,0; Nilgirica Foods:2,1; Nilgirica Healthcare India:1,0; Nilgirica Healthcare:0,1; Nilgirica Infra:1,0; Nilgirica Logistics:0,1; Nilgirica Packaging:3,0; Nilgirica Steels India:1,0; Nilgirica Steels:1,0; Nilgirica Textiles:2,0; Orchidale Agro:2,0; Orchidale Chemicals India:1,0; Orchidale Chemicals:2,0; Orchidale Electricals India:2,0; Orchidale Electricals:1,0; Orchidale Foods:2,0; Orchidale Healthcare India:2,0; Orchidale Infra India:1,0; Orchidale Infra:2,0; Orchidale Logistics India:1,0; Orchidale Logistics:0,1; Orchidale Packaging India:1,0; Orchidale Packaging:1,0; Orchidale Software:3,0; Orchidale Steels India:2,0; Orchidale Steels:2,0; Orchidale Textiles India:1,0; Orchidale Textiles:2,0; Orchidale Trading India:1,0; Orchidale Trading:0,1; Parvatiya Agro India:1,0; Parvatiya Agro:1,1; Parvatiya Chemicals:1,0; Parvatiya Electricals India:1,0; Parvatiya Electricals:1,0; Parvatiya Foods India:1,0; Parvatiya Foods:1,2; Parvatiya Healthcare India:1,0; Parvatiya Healthcare:3,1; Parvatiya Infra:3,0; Parvatiya Logistics:0,1; Parvatiya Packaging India:1,0; Parvatiya Packaging:2,1; Parvatiya Software:2,0; Parvatiya Steels:2,0; Parvatiya Textiles India:1,0; Parvatiya Textiles:1,1; Parvatiya Trading India:1,0; Parvatiya Trading:4,0; Quillon Agro India:2,0; Quillon Agro:2,1; Quillon Chemicals:3,0; Quillon Electricals:1,0; Quillon Foods:0,1; Quillon Healthcare:2,0; Quillon Infra:2,0; Quillon Logistics:1,0; Quillon Packaging India:1,0; Quillon Packaging:1,1; Quillon Software:1,0; Quillon Steels India:3,0; Quillon Steels:3,0; Quillon Textiles India:1,0; Quillon Textiles:1,1; Quillon Trading:2,1; Rangoliya Agro India:1,0; Rangoliya Chemicals:3,1; Rangoliya Foods:1,0; Rangoliya Healthcare India:1,0; Rangoliya Healthcare:2,0; Rangoliya Infra:0,1; Rangoliya Logistics:2,1; Rangoliya Packaging:0,1; Rangoliya Steels India:1,0; Rangoliya Steels:0,3; Rangoliya Textiles India:1,0; Rangoliya Textiles:4,0; Rangoliya Trading India:1,0; Rangoliya Trading:2,0; Sahyadriya Agro:1,0; Sahyadriya Electricals:1,0; Sahyadriya Foods India:1,0; Sahyadriya Foods:4,0; Sahyadriya Healthcare:3,0; Sahyadriya Infra India:2,0; Sahyadriya Infra:0,1; Sahyadriya Logistics India:1,0; Sahyadriya Packaging India:1,0; Sahyadriya Software:0,1; Sahyadriya Steels India:1,0; Sahyadriya Steels:2,0; Sahyadriya Textiles India:1,0; Sahyadriya Textiles:1,0; Sahyadriya Trading India:1,0; Sahyadriya Trading:2,0; Tarangini Agro India:1,0; Tarangini Agro:1,0; Tarangini Chemicals India:2,0; Tarangini Chemicals:3,0; Tarangini Electricals India:1,0; Tarangini Electricals:1,0; Tarangini Foods:2,0; Tarangini Healthcare:1,1; Tarangini Infra:1,0; Tarangini Logistics India:1,0; Tarangini Packaging:3,0; Tarangini Software:1,1; Tarangini Steels India:1,0; Tarangini Steels:1,0; Tarangini Textiles India:1,0; Tarangini Textiles:2,0; Udayan Agro India:2,0; Udayan Agro:1,1; Udayan Chemicals India:2,0; Udayan Chemicals:1,1; Udayan Electricals India:1,0; Udayan Electricals:2,2; Udayan Foods:1,0; Udayan Healthcare:4,1; Udayan Infra:1,0; Udayan Logistics:1,0; Udayan Packaging:4,0; Udayan Software:1,1; Udayan Steels India:1,0; Udayan Steels:2,0; Udayan Textiles India:2,0; Udayan Textiles:1,1; Vasundhra Agro India:1,0; Vasundhra Agro:2,1; Vasundhra Chemicals:5,0; Vasundhra Electricals India:2,0; Vasundhra Electricals:1,0; Vasundhra Foods India:1,0; Vasundhra Healthcare India:2,0; Vasundhra Healthcare:2,1; Vasundhra Infra India:1,0; Vasundhra Infra:2,0; Vasundhra Logistics India:1,0; Vasundhra Packaging India:1,0; Vasundhra Packaging:2,1; Vasundhra Software:2,1; Vasundhra Steels India:2,0; Vasundhra Steels:2,0; Vasundhra Textiles India:1,0; Vasundhra Textiles:1,1; Vasundhra Trading:0,1; Westbrooke Chemicals:2,1; Westbrooke Electricals India:1,0; Westbrooke Foods India:1,0; Westbrooke Foods:1,0; Westbrooke Healthcare:1,1; Westbrooke Infra India:1,0; Westbrooke Infra:1,0; Westbrooke Packaging India:1,0; Westbrooke Packaging:3,0; Westbrooke Software:1,0; Westbrooke Steels India:1,0; Westbrooke Steels:4,0; Westbrooke Textiles India:1,0; Westbrooke Textiles:2,0; Westbrooke Trading:1,1; Yashodeep Agro India:2,0; Yashodeep Agro:5,0; Yashodeep Chemicals India:1,0; Yashodeep Chemicals:4,0; Yashodeep Electricals India:1,0; Yashodeep Foods India:2,0; Yashodeep Foods:2,0; Yashodeep Healthcare India:3,0; Yashodeep Healthcare:1,0; Yashodeep Infra India:1,0; Yashodeep Infra:0,1; Yashodeep Logistics:0,1; Yashodeep Packaging:3,0; Yashodeep Software India:2,0; Yashodeep Steels India:1,0; Yashodeep Steels:1,0; Yashodeep Textiles:1,0; Zephyrus Chemicals India:1,0; Zephyrus Chemicals:1,0; Zephyrus Electricals India:1,0; Zephyrus Electricals:3,0; Zephyrus Foods:1,0; Zephyrus Healthcare India:3,0; Zephyrus Healthcare:1,0; Zephyrus Infra India:1,0; Zephyrus Infra:1,0; Zephyrus Logistics:1,1; Zephyrus Packaging India:1,0; Zephyrus Software:2,0; Zephyrus Steels:2,0; Zephyrus Textiles:1,1; Zephyrus Trading India:1,0; Zephyrus Trading:1,0
OLD Everline Foods Pvt Ltd|Quillon Agro India Private Limited|West Bengal|1991|U91543WB1991PTC100411
Harbourly Electricals Private Limited|Manthan Logistics Private Limited|Telangana|1997|U16488TG1997PTC100685
Udayan Healthcare Limited|Vasundhra Packaging Limited|Maharashtra|2014|U86586MH2014PLC102740
Udayan Electricals Limited|Rangoliya Trading Limited|West Bengal|1988|U99973WB1988PLC103699
Vasundhra Trading Private Limited|Chandika Infra Private Limited|Uttar Pradesh|1986|U82246UP1986PTC110960
Parvatiya Logistics Pvt Ltd|Aarohan Steels Private Limited|Uttar Pradesh|1993|U33639UP1993PTC111097
Parvatiya Agro Pvt Ltd|Chandika Agro Private Limited|Tamil Nadu|2001|U79530TN2001PTC112330
Vasundhra Healthcare Private Limited|Westbrooke Foods Private Limited|Kerala|2017|U42723KL2017PTC114385
Manthan Steels Pvt Ltd|Everline Healthcare Private Limited|Tamil Nadu|2009|U42594TN2009PTC114933
Lotusfield Healthcare Pvt Ltd|Tarangini Foods Private Limited|Rajasthan|1992|U95186RJ1992PTC115207
Devgiri Software Pvt Ltd|Orchidale Foods Private Limited|Uttar Pradesh|1990|U42433UP1990PTC116029
Udayan Chemicals Pvt Ltd|Devgiri Chemicals Private Limited|Tamil Nadu|2007|U52469TN2007PTC116303
Lotusfield Packaging Limited|Parvatiya Infra Limited|Rajasthan|2010|U69598RJ2010PLC116577
Rangoliya Chemicals Pvt Ltd|Devgiri Infra Private Limited|West Bengal|1995|U99924WB1995PTC116988
Tarangini Healthcare Pvt Ltd|Girnar Healthcare Private Limited|Telangana|1989|U29988TG1989PTC117262
Vasundhra Textiles Private Limited|Girnar Steels India Private Limited|Uttar Pradesh|2014|U49748UP2014PTC119317
Parvatiya Healthcare Limited|Yashodeep Chemicals Limited|Karnataka|1996|U98966KA1996PLC120413
Quillon Trading Pvt Ltd|Manthan Infra Private Limited|Kerala|1998|U70324KL1998PTC122057
Nilgirica Foods Private Limited|Nilgirica Electricals Private Limited|Rajasthan|2020|U89543RJ2020PTC122468
Rangoliya Packaging Private Limited|Yashodeep Agro India Private Limited|West Bengal|1995|U58233WB1995PTC123153
Jaldhara Healthcare Private Limited|Nilgirica Agro India Private Limited|Gujarat|2013|U18346GJ2013PTC126030
Everline Steels Private Limited|Bluepeak Healthcare Private Limited|Telangana|2021|U26088TG2021PTC126852
Indrayani Healthcare Private Limited|Jaldhara Trading Private Limited|West Bengal|2005|U24017WB2005PTC127948
Westbrooke Healthcare Private Limited|Aarohan Logistics Private Limited|Uttar Pradesh|2022|U19826UP2022PTC129318
Quillon Packaging Pvt Ltd|Westbrooke Textiles Private Limited|Tamil Nadu|2000|U11134TN2000PTC130551
Indrayani Trading Pvt Ltd|Jaldhara Healthcare Private Limited|Uttar Pradesh|1994|U68183UP1994PTC132058
Jaldhara Software Private Limited|Harbourly Chemicals India Private Limited|Karnataka|2021|U30342KA2021PTC132606
Udayan Agro Private Limited|Aarohan Software Private Limited|Gujarat|2000|U27749GJ2000PTC133565
Tarangini Software Pvt Ltd|Quillon Chemicals Private Limited|Uttar Pradesh|2020|U80695UP2020PTC137812
Parvatiya Packaging Private Limited|Lotusfield Chemicals India Private Limited|Delhi|2000|U37497DL2000PTC137949
Udayan Textiles Private Limited|Bluepeak Textiles Private Limited|Rajasthan|2019|U56965RJ2019PTC139456
Kaveriya Chemicals Private Limited|Sahyadriya Foods Private Limited|Telangana|1987|U58638TG1987PTC139867
Girnar Chemicals Private Limited|Falconry Logistics India Private Limited|Delhi|1994|U49872DL1994PTC140004
Everline Trading Pvt Ltd|Chandika Agro Private Limited|Telangana|2006|U27698TG2006PTC141511
Quillon Textiles Private Limited|Indrayani Healthcare Private Limited|Kerala|1987|U85430KL1987PTC142059
Rangoliya Steels Private Limited|Bluepeak Packaging India Private Limited|Gujarat|1988|U49853GJ1988PTC142196
Manthan Infra Private Limited|Kaveriya Logistics Private Limited|Rajasthan|2023|U60724RJ2023PTC142470
Indrayani Steels Limited|Girnar Trading Limited|Telangana|2011|U96644TG2011PLC145073
Jaldhara Textiles Private Limited|Lotusfield Packaging India Private Limited|Gujarat|2024|U46621GJ2024PTC145621
Devgiri Electricals Private Limited|Zephyrus Trading India Private Limited|Maharashtra|2003|U66355MH2003PTC146991
Lotusfield Healthcare Pvt Ltd|Udayan Packaging Private Limited|Gujarat|2012|U60065GJ2012PTC149868
Vasundhra Agro Pvt Ltd|Everline Packaging Private Limited|Telangana|2009|U22249TG2009PTC150005
Sahyadriya Software Private Limited|Orchidale Steels India Private Limited|Maharashtra|2006|U15686MH2006PTC150827
Nilgirica Healthcare Private Limited|Devgiri Agro India Private Limited|Gujarat|2022|U53987GJ2022PTC151101
Manthan Agro Pvt Ltd|Everline Agro Private Limited|Gujarat|1987|U55060GJ1987PTC151649
```

## Tool result

_2026-12-31T11:37:51.348Z_

```
" }), " "${label}" "%d is %s" "%s + its number: no warning, says Formerly" "%s = %s" "%s finds %s" "%s finds nothing" "%s finds what %s finds, as a correction" "%s finds what “%s” finds" "%s gives the same answer as %s" "%s marks the right words of %s" "%s means Private Limited" "%s still finds Manthan Logistics" "%s still finds nothing" "%s suggests nothing" "%s: %s" "%s: Telangana first, the others still listed" "%s: a failure says what to do and never shows a tick" "%s: a two-letter code is not read as a state" "%s: a typo in both words never drops a word" "%s: no companies" "%s: no match" "%s: no name, no companies" "%s: says no name starts with it, filters or not" "%s: shows a tick and says it was copied" "%s: still no match" "%s: the 1997 company first, the rest in their usual order" "(P) Ltd" "(P) Ltd." ") && c.state === " ") && c.status === " ")).toEqual(search(" ").slice(0, 2).join(" ").status).toBe(" ", dark = " ", limit: " ", state: " ", status: " ", { state: " ", { status: " "../src/app/api/search/route" "../src/components/copy-button" "../src/lib/companies/parse-csv" "../src/lib/companies/service" "../src/lib/copy" "../src/lib/differences" "../src/lib/format" "../src/lib/highlight" "../src/lib/notice" "../src/lib/search" "../src/lib/search/correct-first-word" "../src/lib/search/normalize" "../src/lib/search/related" "../src/lib/theme" "../src/proxy" ".repeat(166) + " ".repeat(500) }), " ".repeat(500)).status).toBe(" "/company/%3Cscript%3E" "/company/U24354DL2019PTC133291" "/company/nonsense" "/company/u24354dl2019ptc133291" "1 company has this name today" "1. company numbers with the end missing" "126715" "133291" "133292" "15 January 2019" "1985 Yashodeep Agro" "1985" "1997" "2 companies have this exact name" "2. names around a company number" "2015" "2018-01-15" "2019" "2019-01-15" "2019-02-30" "20269 DL 1985" "3. a typed state that is not the company's" "4. words around a name" "41000000" "5 companies have this exact name" "5. a last word that is only half typed" "6. spelling corrected to one name" "7. spelling corrected to different names" "8. repeated letters" "9. company number typos keep their messages" "?q=%20%20" "?q=&state=" "?q=Everline+Foods&state=&status=" "?q=a&q=b" "?state=Karnataka" "@#$%" "@#$%^&*()!!" "ABCDEFGHIJKLMNOPQRSTUVWXYZ" "Aarohan Foods Private Limited" "Aarohan Foods Private Limited, Delhi 2003" "Aarohan Foods" "Aarohan Infra India Private Limited" "Aarohan Steels Private Limited" "Aarohan Steels in Delhi" "Active " "Active" "Amalgamated" "Blue Star" "Bluepeak Infra Private Limited" "Bluepeak Infra" "Bluepeak" "CIN: U16488-TG-1997-PTC-100685" "CIN: U16488TG1997PTC10068" "CSV validation" "Chandika Textiles India Private Limited" "Chandika Textiles India Private Limited, Uttar Pradesh 2022" "Chandika Textiles Private Limited, Uttar Pradesh 2023" "Chandika Textiles in Uttar Pradesh" "Chandika Textiles in" "Chandika Textiles" "Chandika" "Chandra Textiles" "Closed" "Companies registered in 2015 come first in each group." "Company number copied" "Copied" "Copy link" "Copy number" "Couldn’t copy. Copy the link from the address bar." "Couldn’t copy. Select the number and copy it yourself." "Dehli Foods" "Dehli" "Delhi Foods Private Limited" "Delhi Foods" "Delhi Manthan Logistics" "Delhi Zomato" "Delhi alone lists the 70 companies in Delhi" "Delhi" "Devgiri Chemicals 2006" "Electricals" "Everline Foods Kerala" "Everline Foods Private Limited" "Everline Foods Pvt Ltd" "Everline Foods West Bengal" "Everline Foods" "Everline Foods: found by old name" "Everline Steels Private Limited" "Everline Textiles India Private Limited" "Falcon Logistics" "Find Manthan Logistics Active 1997 company details" "Find" "Flipkart" "Foods Dehli" "Foods Delhi" "Foods Karnataka" "Foods TN" "Foods Tamil Nadu" "Foods in Delhi" "Foods in Karnataka" "Foods in TN" "Foods in Tamil Nadu" "Foods" "Formerly Everline Foods Pvt Ltd" "Formerly Harbourly Electricals Private Limited" "Formerly Udayan Healthcare Limited" "GET /api/search" "Girnar Textiles Private Limited" "Gujarat" "Harbourly Electricals Pvt. Ltd." "Harbourly Electricals" "India" "Infosys" "Infra" "Jaldhara Textiles Private Limited" "Karnataka Active" "Karnataka" "Kaveria Traders" "Kaveriya Airlines" "Kaveriya Infra" "Kaveriya Infrastructure" "Kaveriya Traders suggests the Kaveriya Trading companies" "Kaveriya Traders" "Kaveriya Trading India Private Limited" "Kaveriya Trading Private Limited" "Kaveriya Trading Pvt Ltd" "Kaveriya Trading" "Kaveriya" "Kerala Textiles" "Kerala" "Left out “1985”." "Left out “1997”." "Left out “Active”." "Limited" "Link copied" "Logistics Manthan" "Logistics" "Lotus Herbals" "M/s Udayan Healthcare Pvt Ltd" "M/s Zomato Logistics Pvt. Lmt" "M/s. Manthan Logistics" "Maharashtra" "Mahindra Logistics" "Manthan 1899x Logistics" "Manthan Logistics & Company" "Manthan Logistics 1899" "Manthan Logistics 1997" "Manthan Logistics 2100" "Manthan Logistics Active" "Manthan Logistics Co" "Manthan Logistics Limited" "Manthan Logistics Private Limited" "Manthan Logistics Pvt Ltd Telangana" "Manthan Logistics TG" "Manthan Logistics Telan" "Manthan Logistics Telangana Active" "Manthan Logistics Telangana" "Manthan Logistics U16488TG1997PTC10068" "Manthan Logistics Under Liquidation" "Manthan Logistics company details" "Manthan Logistics strike-off" "Manthan Logistics" "Manthan Logisticsssss" "Manthan Textiles India Private Limited" "Manthan" "Messrs Manthan Logistics" "Name, state year" "New Manthan Logistics" "No company has this number, showing the closest one" "No exact match, showing close spellings" "Orchidale (India)" "Orchidale Electricals (India) Private Limited" "P. Ltd" "PRIVATE LIMITED" "Paytm" "Private Limited" "Private Ltd" "Private" "Pvt Lmtd" "Pvt Ltd" "Pvt. Lmt" "Pvt.Ltd." "Quillon Agro India Private Limited" "Quillon Textiles Private Limited" "Quillon Trading" "Quillon" "Rajasthan" "Rangoliya Steels Private Limited" "Rangoliya Steels Pvt Ltd" "Rangoliya Textiles Private Limited" "Reliance" "Sahyadriya Health Care" "Showing results for “Aarohan Foods”" "Showing results for “Everline Foods”" "Showing results for “Kaveriya Trading”" "Showing results for “Manthan Logistics India”" "Showing results for “Manthan Logistics”" "Showing results for “Manthan”" "Showing results for “Udayan”" "Showing results for" "Shree Manthan Logistics" "Strike Off" "Sunrise Foods Private Limited" "Swiggy" "TN Foods" "Tamil Nadu Foods" "Tamil Nadu" "Tata Steels Karnataka" "Tata Steels" "Telangana Manthan Logistics Pvt Ltd" "Telangana mantan logistix" "Telangana" "Textiles Kerala" "Textiles" "The Kaveriya Traders" "The Manthan Logistics" "The Zomato Logistics" "The Zomato" "The name and number don’t match" "This company is in Telangana, not Kerala" "This is an old name of 1 company" "This is an old name of 3 companies" "Trading Zomato" "Trading" "U16488 TG 1997 PTC 100685" "U16488TG1997PTC1006" "U16488TG1997PTC10068" "U16488TG1997PTC100685" "U20269 DL 1985 PTC 126715" "U20269 DL 1985" "U20269DL1985" "U20269DL1985PTC126715" "U24354" "U24354DL2019PTC133219" "U24354DL2019PTC133291" "U24354DL2019PTC133291,Only Name" "U26088TG2021PTC126852" "U42279DL2015PLC104384" "U49764DL2015PTC170829" "U52469TN2007PTC116303" "U80156RJ2000PTC102055" "U80190KA2024PTC165760" "U88446RJ1997PTC180419" "U91543WB1991PTC100411" "U99924WB1995PTC116988" "U99999ZZ2019PTC999999" "Udaan" "Udayan Chemicals Private Limited" "Udayan Healthcare Lim" "Udayan Healthcare Limited India" "Udayan Healthcare Limited Telangana" "Udayan Healthcare Limited" "Udayan Healthcare Priv" "Udayan Healthcare Private Limited" "Udayan Healthcare" "Udayan" "Under Liquidation" "Uttar Pradesh" "Vasundhara Chemicals" "Vasundhra Chemicals CIN U24354DL2019PTC133219" "Vasundhra Chemicals Private Limited" "Vasundhra Chemicals U99999ZZ2019PTC999999" "Vasundhra Chemicals pvt ldt" "Vasundhra Chemicals" "Vasundhra Electricals" "Vasundhra Packaging Limited" "Vasundhra" "VasundraElect" "We couldn’t confirm the name" "West Bengal" "Wipro" "X24354" "Yashodeep Agro 1985 active" "Yashodeep Agro 1985" "Yashodeep Agro 1990" "Yashodeep Agro 2005" "Yashodeep Agro 2015 Delhi" "Yashodeep Agro Delhi 1997" "Yashodeep Agro Delhi 2015" "Yashodeep Agro India Limited, Gujarat 2005" "Yashodeep Agro Limited" "Yashodeep Agro PTC 1985" "Yashodeep Agro Private Limited + Delhi: both companies" "Yashodeep Agro Private Limited" "Yashodeep Agro Private Limited, Delhi 1985" "Yashodeep Agro U20269 DL 1985" "Yashodeep Agro U20269DL1985PTC126715" "Yashodeep Agro in 1985 active" "Yashodeep Agro in 1985" "Yashodeep Agro in 1985: the Delhi company first" "Yashodeep Agro in Delhi 2015 active" "Yashodeep Agro in Delhi in 2015" "Yashodeep Agro in PTC 1985" "Yashodeep Agro in" "Yashodeep Agro" "Yashodeep Healthcare (India) Private Limited" "Yashodeep Healthcare India includes the (India) spelling" "Yashodeep Healthcare India" "Yashodeep Healthcare" "Yashodeep" "You typed 2006, and all of these were registered that year." "You typed Delhi, but none of these is there." "You typed Delhi, so only companies there are listed." "Zomato 2019" "Zomato Active" "Zomato Delhi" "Zomato Logistics Telangana" "Zomato Logistics" "Zomato Pvt Lmt" "Zomato Telangana" "Zomato Trading" "Zomato companies" "Zomato company details" "Zomato" "Zomato: no match" "Zomatoooo" "] = css.split('html[data-theme=" "]*\binvisible\b[^" "__proto__" "a badly misspelt first word" "a company number returns only that company" "a missing space beside a state or a year" "a missing space changes nothing but the message" "a part that is not in the list finds nothing" "a state joined to the name" "a state typed before the name" "a year at the end" "a,b\n1,2" "aaaaaa foods" "aaaaaa" "aaaaaaaaaa" "aarohan infra india private limited" "aarohaninfraindiaprivatelimited" "accepts all 600 rows of the real file" "accepts the old name inside longer text, and says Formerly" "active companies" "adds India only when it was typed" "adds a typed legal ending only when every result has it" "adds it to another message instead of replacing that message" "agreed cases" "agro" "all 600 numbers cut to %i characters" "amalgamated companies" "applies filters and reports what they hide" "applies to exactly 53 companies in the file" "arohan foods" "asdfgh" "asdfghjklqwerty" "blank capital" "blank name" "blocked" "blue peak infra" "blue peak" "cache-control" "capital" "chandik ago" "chandika" "chandra textiles" "chnd" "chsd" "chsdi" "chsdik" "chsnd" "closest names: suggestions, never matches" "combines state and status and counts what is hidden" "combines state and status" "combines with a state" "companies in Delhi lists the 70 there" "companies in Delhi" "companies under liquidation" "companies" "companies.csv" "company details" "company numbers inside pasted text" "company" "companyNumber" "constructor" "copies the text" "copying" "counts former holders separately" "counts only what the filters leave" "covers every company once over the alphabet" "dark" "dates and capital" "delhi foods" "delhifoods" "delhikerala" "devgiri l" "different_legal_form" "dlfoods" "document" "does not appear when the text matched as typed" "does not call a stretched state name a company name" "does not call them spelling corrections" "does not suggest a filter that is already on" "empty" "empty, symbols-only and 500-character input do not crash" "error" "everline foods pvt ltd" "everline foods" "everlinefoods" "everlinefoodspvtltd" "every company is found by its number, in any case or spacing" "every old name with its number is accepted without a warning" "evrline foods" "exact_name" "exact_number" "exact_old_name" "extra words" "falls back to the name when no company has the number" "filtered_out" "filters without any text" "filters" "find Delhi Foods" "find Foods Delhi" "find Manthan Logistics" "find Zomato" "find" "finds Foods in Delhi" "finds a misspelt old name and still says Formerly" "finds a mistyped number next to its right name" "finds every number when several are pasted" "finds the company using the name today" "fits_filters" "flags a mistyped company number as close, not exact" "flipkart" "fods indelhi" "foods aarohan" "foods in dehli" "foods in delhi" "foodsindelhi" "foodsindl" "former_name" "getSearch" "gives every colour a dark value" "gives the same for capital, small and spaced letters" "gujaaaarat" "harborly electricals" "hides internal details when something breaks" "holds for names all through the list, today's and old" "http://localhost/company/U24354DL2019PTC133291" "impossible date" "in Delhi" "in Zomato Delhi" "includes a company that used to have this name" "india" "indus" "infras tar" "infrastar" "infrastructure" "innnnn" "is an old name." "is empty whenever there are real matches" "is light unless dark was chosen" "is light when storage is blocked" "is never called an exact match" "is not a spelling correction" "is not said when a filter hides the company from that year" "is only left out when it is not at the end" "is part of the name when the full text matches a company" "is true of every company with the name" "jaldha" "jaldharamanthan" "joined words that found nothing before" "kaveri packaging" "kaveria t" "kaveria trading private limited" "kaveria trading" "kaveriatradingprivatelimited" "kaverita" "kaveriya trading pvt ltd" "kaveriya" "kaveriyatrading" "kaveriyatradingpvtltd" "kavreri" "kavria trading" "keeps closest names out of matches" "keeps matching while the legal ending is half typed" "leaves %s alone" "leaves a disagreement with the filter to its own message" "legal form that disagrees with the number" "lets the right name win when the text names both" "light" "limits the page but reports the full total" "link" "lists a state typed on its own" "lists all other companies with the same name" "lists every company in the state, A to Z" "location" "logistix mantan" "maaaanthan logistics" "maaaanthan logistix" "malformed number" "man than logistics" "mantan logistics" "mantan logis
```

## Claude

_2026-12-31T11:38:23.944Z_

Now I'll write the cases and work out the expected answers from the CSV, before loading any search code. These scripts live in the temp folder.

## Claude used a tool: Bash

_2026-12-31T11:39:34.320Z_

```json
{
  "command": "SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; mkdir -p $SP/strict; cd \"/d/File Share\"\ncat > $SP/strict/cases.mjs <<'E'\n// group | typed | intent.  Intent: \"Base Name\" (+ \"@State\" \"@Year\" \"@ltd\"/\"@pvt\"), \"~words\" = any name with these words,\n// \"0\" nothing, \"#NUMBER\" that company first, \"?\" judged by hand.  Leading \"!\" = misspelt, so must never be called exact.\nexport const text = String.raw`\n1|vasubdhra chemicals|!Vasundhra Chemicals\n1|kaveriya trafing|!Kaveriya Trading\n1|manthan logostics|!Manthan Logistics\n1|yashodeep agto|!Yashodeep Agro\n1|yashodeep agri|!Yashodeep Agro\n1|udayan healthcsre|!Udayan Healthcare\n1|girnar stwels|!Girnar Steels\n1|quillon pavkaging|!Quillon Packaging\n1|chandika textilws|!Chandika Textiles\n1|parvatiya infta|!Parvatiya Infra\n1|devgiri chemivals|!Devgiri Chemicals\n1|orchidale siftware|!Orchidale Software\n1|zephyrus elevtricals|!Zephyrus Electricals\n1|harbourly fopds|!Harbourly Foods\n1|harbourly foofs|!Harbourly Foods\n1|girnar steel|Girnar Steels\n1|girnsr steels|!Girnar Steels\n1|gitnar steels|!Girnar Steels\n1|hirnar steels|!Girnar Steels\n1|idayan packaging|!Udayan Packaging\n1|udaysn packaging|!Udayan Packaging\n1|uday packaging|Udayan Packaging\n1|manthsn infra|!Manthan Infra\n1|nanthan infra|!Manthan Infra\n1|manyhan|!~Manthan\n1|qyillon steels|!Quillon Steels\n1|wuillon steels|!Quillon Steels\n1|zephurus steels|!Zephyrus Steels\n1|xephyrus steels|!Zephyrus Steels\n1|jaldhata textiles|!Jaldhara Textiles\n1|lotusfiekd agro|!Lotusfield Agro\n1|westbrooje steels|!Westbrooke Steels\n1|manthhan logistics|!Manthan Logistics\n1|kaveriyaa trading|!Kaveriya Trading\n1|udayann healthcare|!Udayan Healthcare\n1|yashodeeep agro|!Yashodeep Agro\n1|girnarr steels|!Girnar Steels\n1|girnar foodss|!~Girnar Foods\n1|devgiri aggro|!Devgiri Agro\n1|kaveriya inffra|!Kaveriya Infra\n1|  vasundhra    chemicals  |Vasundhra Chemicals\n1|vasun dhra chemicals|!Vasundhra Chemicals\n1|yasho deep agro|!Yashodeep Agro\n1|kaveriyat rading|!Kaveriya Trading\n1|girnar ste els|!Girnar Steels\n1|lotus field packaging|!Lotusfield Packaging\n1|west brooke steels|!Westbrooke Steels\n1|ever line steels|!Everline Steels\n1|sahya driya foods|!Sahyadriya Foods\n1|orchi dale foods|!Orchidale Foods\n1|udayan health care pvt ltd|!Udayan Healthcare@pvt\n1|udayanhealthcare|!Udayan Healthcare\n1|girnarsteels|!Girnar Steels\n1|chandikatextilesindia|!Chandika Textiles India\n1|devgirichemicalspvtltd|!Devgiri Chemicals@pvt\n1|udayanagro|!Udayan Agro\n1|lotusfieldagroltd|!Lotusfield Agro\n1|vasundhra che|Vasundhra Chemicals\n1|manthan log|Manthan Logistics\n1|kaveriya tra|Kaveriya Trading\n1|udayan heal|Udayan Healthcare\n1|zephyrus elect|Zephyrus Electricals\n1|parvat|~Parvatiya\n1|sahyad|~Sahyadriya\n1|westb|~Westbrooke\n1|harbo|~Harbourly\n1|orch|~Orchidale\n1|nilg|~Nilgirica\n1|va|~Vasundhra\n1|quillon p|~Quillon Packaging\n1|kaverya trad|!Kaveriya Trading\n1|vasundra chemi|!Vasundhra Chemicals\n1|mantan logis|!Manthan Logistics\n1|yashodep pack|!Yashodeep Packaging\n1|udyan health|!Udayan Healthcare\n1|girnra st|!~Girnar Steels\n1|chndika text|!Chandika Textiles\n1|manthan logisitcs pvt|!Manthan Logistics@pvt\n1|vasundhra chemicals private limi|Vasundhra Chemicals@pvt\n1|vasundhra.chemicals|Vasundhra Chemicals\n1|vasundhra-chemicals|Vasundhra Chemicals\n1|vasundhra,chemicals|Vasundhra Chemicals\n1|\"Vasundhra Chemicals\"|Vasundhra Chemicals\n1|manthan logistics.|Manthan Logistics\n2|wasundhra|!~Vasundhra\n2|wasundhara|!~Vasundhra\n2|vasundara|!~Vasundhra\n2|vasundhraa|!~Vasundhra\n2|vasoondhra|!~Vasundhra\n2|washundhara|!~Vasundhra\n2|vasundhara packaging|!Vasundhra Packaging\n2|wasundara steels|!Vasundhra Steels\n2|yashodip|!~Yashodeep\n2|yasodeep|!~Yashodeep\n2|yashodeepa|!~Yashodeep\n2|yashodhip|!~Yashodeep\n2|yashodip agro|!Yashodeep Agro\n2|yasodip agro|!Yashodeep Agro\n2|yashwadeep agro|!Yashodeep Agro\n2|parwatiya|!~Parvatiya\n2|parvathiya|!~Parvatiya\n2|parwati|!~Parvatiya\n2|parvathi|!~Parvatiya\n2|parwati infra|!Parvatiya Infra\n2|parvati trading|Parvatiya Trading\n2|parbatiya trading|!Parvatiya Trading\n2|kaweriya|!~Kaveriya\n2|kaveri foods|Kaveriya Foods\n2|kaweri foods|!Kaveriya Foods\n2|kaveriyaa|!~Kaveriya\n2|kawerya|!~Kaveriya\n2|cauvery foods|?\n2|caveriya foods|!Kaveriya Foods\n2|jaldhaara|!~Jaldhara\n2|jaldara|!~Jaldhara\n2|jaladhara textiles|!Jaldhara Textiles\n2|jaldhaara textiles|!Jaldhara Textiles\n2|jal dhara textiles|!Jaldhara Textiles\n2|zaldhara|!~Jaldhara\n2|devagiri|!~Devgiri\n2|devgeeri|!~Devgiri\n2|deogiri|!~Devgiri\n2|dewgiri|!~Devgiri\n2|deogiri chemicals|!Devgiri Chemicals\n2|devgiree textiles|!Devgiri Textiles\n2|dev giri textiles|!Devgiri Textiles\n2|girnaar|!~Girnar\n2|geernar|!~Girnar\n2|girinar steels|!Girnar Steels\n2|girnaar steel|!Girnar Steels\n2|udhayan|!~Udayan\n2|udayaan|!~Udayan\n2|oodayan|!~Udayan\n2|uddayan foods|!Udayan Foods\n2|udhyan healthcare|!Udayan Healthcare\n2|aarohaan|!~Aarohan\n2|arohan|!~Aarohan\n2|aarohan steel|Aarohan Steels\n2|arohan agro|!Aarohan Agro\n2|aarohun agro|!Aarohan Agro\n2|aroan agro|!Aarohan Agro\n2|aarohn|!~Aarohan\n2|maanthan|!~Manthan\n2|manthen|!~Manthan\n2|mantan infra|!Manthan Infra\n2|maanthan infra|!Manthan Infra\n2|manthun trading|!Manthan Trading\n2|chandeeka|!~Chandika\n2|chandica|!~Chandika\n2|chaandika|!~Chandika\n2|chandhika steels|!Chandika Steels\n2|chandikaa agro|!Chandika Agro\n2|chandi agro|Chandika Agro\n2|indrayanee|!~Indrayani\n2|indraayani foods|!Indrayani Foods\n2|indrayni foods|!Indrayani Foods\n2|eendrayani|!~Indrayani\n2|indryani healthcare|!Indrayani Healthcare\n2|sahyadri|~Sahyadriya\n2|sahyadhri|!~Sahyadriya\n2|sahayadri foods|!Sahyadriya Foods\n2|sayadri foods|!Sahyadriya Foods\n2|sahyadria healthcare|!Sahyadriya Healthcare\n2|shyadriya healthcare|!Sahyadriya Healthcare\n2|neelgiri|!~Nilgirica\n2|nilgiri|~Nilgirica\n2|neelgirica packaging|!Nilgirica Packaging\n2|nilgeerica packaging|!Nilgirica Packaging\n2|rangolia|!~Rangoliya\n2|rangoli textiles|Rangoliya Textiles\n2|rangooliya|!~Rangoliya\n2|rangolya textiles|!Rangoliya Textiles\n2|tharangini|!~Tarangini\n2|tarangani|!~Tarangini\n2|tarangini chemicls|!Tarangini Chemicals\n2|taranginee foods|!Tarangini Foods\n2|tarngini foods|!Tarangini Foods\n2|zephirus|!~Zephyrus\n2|zafyrus electricals|!Zephyrus Electricals\n2|jephyrus electricals|!Zephyrus Electricals\n2|quilon|!~Quillon\n2|kwillon steels|!Quillon Steels\n2|quilan steels|!Quillon Steels\n2|falconary logistics|!Falconry Logistics\n2|falkonry steels|!Falconry Steels\n2|harborly|!~Harbourly\n2|harbourley foods|!Harbourly Foods\n2|orkidale|!~Orchidale\n2|orchidel foods|!Orchidale Foods\n2|westbrook steels|Westbrooke Steels\n2|vestbrook steels|!Westbrooke Steels\n2|bluepeek foods|!Bluepeak Foods\n2|evarline logistics|!Everline Logistics\n2|lotusfeild agro|!Lotusfield Agro\n2|lotasfield agro|!Lotusfield Agro\n2|vasundhra helthcare|!Vasundhra Healthcare\n2|manthan lojistics|!Manthan Logistics\n2|chandika tekstiles|!Chandika Textiles\n2|girnar isteel|?\n2|devgiri kemicals|!Devgiri Chemicals\n2|kaveriya eletricals|!Kaveriya Electricals\n2|udayan pakaging|!Udayan Packaging\n2|zephyrus softwear|!Zephyrus Software\n2|tarangini fuds|?\n3|chemicals vasundhra|Vasundhra Chemicals\n3|trading kaveriya|Kaveriya Trading\n3|agro yashodeep|Yashodeep Agro\n3|steels westbrooke|Westbrooke Steels\n3|pvt ltd manthan logistics|Manthan Logistics@pvt\n3|limited udayan healthcare|Udayan Healthcare@ltd\n3|india kaveriya trading|Kaveriya Trading India\n3|vasundhra chem|Vasundhra Chemicals\n3|chem vasundhra|Vasundhra Chemicals\n3|kaveriya elec|Kaveriya Electricals\n3|zephyrus electric|Zephyrus Electricals\n3|zephyrus electrical works|?\n3|girnar infra ltd|Girnar Infra\n3|udayan hosp|?\n3|udayan pharma|?\n3|girnar engg|?\n3|girnar engineering|?\n3|manthan transport|?\n3|manthan logistics co|Manthan Logistics\n3|manthan logistics co.|Manthan Logistics\n3|manthan logistics & co|Manthan Logistics\n3|manthan logistics co ltd|Manthan Logistics\n3|manthan logistics co. ltd.|Manthan Logistics\n3|manthan logistics company pvt ltd|Manthan Logistics@pvt\n3|manthan logistics company limited|Manthan Logistics\n3|chandika textiles & sons|?\n3|girnar & sons|?\n3|m/s. kaveriya trading co|Kaveriya Trading\n3|M/S KAVERIYA TRADING PVT. LTD.|Kaveriya Trading@pvt\n3|M/s.Kaveriya Trading|Kaveriya Trading\n3|M/s: Udayan Packaging|Udayan Packaging\n3|ms udayan packaging|Udayan Packaging\n3|m s udayan packaging|Udayan Packaging\n3|messers udayan packaging|Udayan Packaging\n3|shri udayan packaging|?\n3|kaveriya foods and chemicals|?\n3|harbourly food|Harbourly Foods\n3|tarangini food|Tarangini Foods\n3|chandika textile|Chandika Textiles\n3|quillon chemical|Quillon Chemicals\n3|quillon chemicals pvt. limited|Quillon Chemicals@pvt\n3|quillon chemicals p ltd|Quillon Chemicals@pvt\n3|quillon chemicals (p) limited|Quillon Chemicals@pvt\n3|quillon chemicals pvt|Quillon Chemicals@pvt\n3|quillon chemicals private|Quillon Chemicals@pvt\n3|quillon chemicals plc|?\n3|quillon chemicals llp|?\n3|quillon chemicals inc|?\n3|quillon pkg|?\n3|quillon pack|Quillon Packaging\n3|orchidale soft|Orchidale Software\n3|orchidale it|?\n3|udayan health|Udayan Healthcare\n3|udayan healthcares|!Udayan Healthcare\n3|manthan logistic|Manthan Logistics\n3|manthan infrastructures|!Manthan Infra\n3|girnar infra structure|?\n3|orchidale infrastructure pvt ltd|!Orchidale Infra@pvt\n3|parvatiya agriculture|?\n3|kaveriya traders|?\n3|vasundhra steel india|Vasundhra Steels India\n3|vasundhra steels (india)|Vasundhra Steels India\n3|yashodeep healthcare (i) pvt ltd|?\n3|vasundhra group|?\n3|vasundhra group of companies|?\n3|vasundhra chemicals director|?\n3|vasundhra chemicals share price|?\n3|who is vasundhra chemicals|?\n3|vasundhra chemicals gst number|?\n3|vasundhra chemicals ltd company|Vasundhra Chemicals\n3|new kaveriya trading|?\n3|vasundhra chemicals vasundhra chemicals|?\n3|vasundhra agro chemicals|?\n4|evrline fods|!Everline Foods\n4|everlin foods|Everline Foods\n4|ever line foods|!Everline Foods\n4|everlinefood|!Everline Foods\n4|everline foods 1991|Everline Foods@West Bengal@1991\n4|everline food west bengal|Everline Foods@West Bengal\n4|everline foods wb|Everline Foods@West Bengal\n4|evrline foods west bengal 1991|!Everline Foods@West Bengal@1991\n4|old name everline foods|?\n4|formerly everline foods|?\n4|everline foods formerly|?\n4|rangolia steels|!~Rangoliya Steels\n4|rangoliyasteels|!~Rangoliya Steels\n4|rangoliya steels gujarat|~Rangoliya Steels@Gujarat\n4|rangoliya steels 1988|~Rangoliya Steels@1988\n4|rangoli steel gujrat|~Rangoliya Steels@Gujarat\n4|nilgirica logistic|Nilgirica Logistics\n4|nilgirika logistics|!Nilgirica Logistics\n4|nilgiricalogistics|!Nilgirica Logistics\n4|manthan steel|~Manthan Steels\n4|mantan steels|!~Manthan Steels\n4|manthan steels tamil nadu|~Manthan Steels@Tamil Nadu\n4|manthan steels tn 2009|~Manthan Steels@Tamil Nadu@2009\n4|manthansteels 2009|!~Manthan Steels@2009\n4|parvatiya logistcs|!Parvatiya Logistics\n4|parwatiya logistics up|!Parvatiya Logistics@Uttar Pradesh\n4|parvatiya logistics 1993|Parvatiya Logistics@1993\n4|vasundra trading|!Vasundhra Trading\n4|vasundhratrading|!Vasundhra Trading\n4|vasundhra trading uttarpradesh|Vasundhra Trading@Uttar Pradesh\n4|vasundhra trading 1986|Vasundhra Trading@1986\n4|yashodip infra|!~Yashodeep Infra\n4|yashodeep infra gujarat 2008|~Yashodeep Infra@Gujarat@2008\n4|yashodeep logistic up|Yashodeep Logistics@Uttar Pradesh\n4|yashodeeplogistics|!Yashodeep Logistics\n4|harborly infra|!Harbourly Infra\n4|harbourly packagin|Harbourly Packaging\n4|harbourlypackaging|!Harbourly Packaging\n4|falconry electrical|Falconry Electricals\n4|falcon electricals|Falconry Electricals\n4|girnar food|~Girnar Foods\n4|orchidale tradng|!~Orchidale Trading\n4|orchidaletrading|!~Orchidale Trading\n4|sahyadri infra 2023|~Sahyadriya Infra@2023\n4|sahyadriya software maharashtra 2006|Sahyadriya Software@Maharashtra@2006\n4|sahyadri softwares|!Sahyadriya Software\n4|quilon foods|!Quillon Foods\n4|rangoliya packaging 1995|Rangoliya Packaging@1995\n4|udayan electrical ltd|Udayan Electricals\n4|devgiri electricals maharashtra|Devgiri Electricals@Maharashtra\n6|vasundhra chemicals up|?\n6|vasundhra chemicals delhi 2019|Vasundhra Chemicals@Delhi@2019\n6|vasundhra chemicals 2019 delhi|Vasundhra Chemicals@Delhi@2019\n6|2019 vasundhra chemicals|Vasundhra Chemicals@2019\n6|vasundhra chemicals dl|Vasundhra Chemicals@Delhi\n6|vasundhra chemicals new delhi|Vasundhra Chemicals@Delhi\n6|vasundhra chemicals tamilnadu|Vasundhra Chemicals@Tamil Nadu\n6|vasundhra chemicals tamil nadu 2005|Vasundhra Chemicals@Tamil Nadu@2005\n6|vasundhra chemicals tamil nadu 2022|?\n6|vasundhra chemicals (kerala)|Vasundhra Chemicals@Kerala\n6|vasundhra chemicals - karnataka|Vasundhra Chemicals@Karnataka\n6|vasundhra chemicals karnatka|Vasundhra Chemicals@Karnataka\n6|vasundhra chemicals keral|Vasundhra Chemicals@Kerala\n6|vasundhra chemicals kerela|Vasundhra Chemicals@Kerala\n6|vasundhra chemicals telengana|Vasundhra Chemicals@Telangana\n6|vasundhra chemicals hyderabad|?\n6|vasundhra chemicals bangalore|?\n6|yashodeep agro jaipur|?\n6|yashodeep packaging gujrat|Yashodeep Packaging@Gujarat\n6|yashodeep agro rajsthan|Yashodeep Agro@Rajasthan\n6|yashodeep agro rajasthan 1997|Yashodeep Agro@Rajasthan@1997\n6|yashodeep agro since 1997|?\n6|yashodeep agro est 1997|?\n6|yashodeep agro estd. 1997|?\n6|yashodeep agro (1997)|Yashodeep Agro@1997\n6|yashodeep agro 97|?\n6|yashodeep agro 1997-98|?\n6|yashodeep agro 02/10/2000|?\n6|yashodeep agro october 2000|?\n6|yashodeep agro delhi rajasthan|?\n6|vasundhra chemicals delhi kerala|?\n6|vasundhra chemicals kerala delhi|?\n6|vasundhra chemicals delhi and kerala|?\n6|vasundhra chemicals 2005 2019|?\n6|vasundhra chemicals 1850|?\n6|vasundhra chemicals 2099|?\n6|vasundhra chemicals 0000|?\n6|vasundhra chemicals 20199|?\n6|manthan logistics maharastra|?\n6|girnar steels andhra pradesh|?\n6|girnar steels punjab|?\n6|girnar steels goa|?\n6|girnar steels madhya pradesh|?\n6|chandika textiles west bangal|Chandika Textiles@West Bengal\n6|chandika textiles kolkata|?\n6|chandika textiles w.b.|?\n6|chandika textiles u.p.|Chandika Textiles@Uttar Pradesh\n6|chandika textiles, uttar pradesh, india|?\n6|delhi vasundhra chemicals|Vasundhra Chemicals@Delhi\n6|kerala vasundhra|~Vasundhra@Kerala\n6|vasundhra kerala|~Vasundhra@Kerala\n6|vasundhra kerala 2007|~Vasundhra@Kerala@2007\n6|vasundhra 1990|~Vasundhra@1990\n6|wasundhra kerala|!~Vasundhra@Kerala\n6|vasunmdr kerala|!~Vasundhra@Kerala\n6|chsdik 1998|!~Chandika@1998\n6|chemicals kerala 2007|~Chemicals@Kerala@2007\n6|companies registered in 2019|?\n6|companies in kerala 2007|?\n6|kerala 2007|?\n6|active companies in kerala|?\n7|वसुंधरा केमिकल्स|?\n7|मंथन लॉजिस्टिक्स|?\n7|यशोदीप अॅग्रो|?\n7|Vasundhra केमिकल्स|?\n7|वसुंधरा Chemicals|?\n7|வசுந்தரா|?\n7|😀|0\n7|😀 Vasundhra Chemicals|Vasundhra Chemicals\n7|Vasundhra 🧪 Chemicals|Vasundhra Chemicals\n7|“Vasundhra Chemicals”|Vasundhra Chemicals\n7|'vasundhra chemicals'|Vasundhra Chemicals\n7|vasundhra's chemicals|?\n7|<b>Vasundhra Chemicals</b>|?\n7|<script>alert(1)</script>|0\n7|Vasundhra%20Chemicals|?\n7|Vasundhra+Chemicals|Vasundhra Chemicals\n7|vasundhra_chemicals|Vasundhra Chemicals\n7|vasundhra/chemicals|Vasundhra Chemicals\n7|' OR 1=1 --|0\n7|vasundhra*|~Vasundhra\n7|*|0\n7|???|0\n7|...|0\n7|-|0\n7|12|?\n7|2024|?\n7|100|?\n7|9876543210|0\n7|000000|?\n7|1997 1998|?\n7|null|0\n7|undefined|0\n7|toString|0\n7|hasOwnProperty|0\n7|(((((|0\n7|[a-z]+|?\n7|\\\\|0\n7|$1|?\n7|vasunmdr $1|?\n7|ＶＡＳＵＮＤＨＲＡ　ＣＨＥＭＩＣＡＬＳ|Vasundhra Chemicals\n7|Vasúndhrá Chemicals|Vasundhra Chemicals\n7|vásunmdr chemicals|?\n7|www.vasundhrachemicals.com|?\n7|vasundhrachemicals.com|?\n7|info@vasundhrachemicals.com|?\n7|https://company-search-ten-zeta.vercel.app/company/U24354DL2019PTC133291|#U24354DL2019PTC133291\n7|private|?\n7|the company|0\n7|a b c|?\n7|r&d|?\n7|x|0\n7|7|?\n`;\nE\ncat > $SP/strict/expect.mjs <<'E'\nimport {readFileSync,writeFileSync} from \"node:fs\"; import {text} from \"./cases.mjs\";\nconst L=readFileSync(\"companies.csv\",\"utf8\").trim().split(/\\r?\\n/).slice(1).map(l=>{const[n,name,old,state,date,status]=l.split(\",\");return{n,name,old,state,year:date.slice(0,4),status}});\nconst parts=s=>{const w=s.toLowerCase().replace(/[^a-z0-9]+/g,\" \").trim().replace(/\\bpvt\\b/g,\"private\").replace(/\\bltd\\b/g,\"limited\");const form=/ private limited$/.test(w)?\"pvt\":/ limited$/.test(w)?\"ltd\":\"\";return{base:w.replace(/( private)?( limited)$/,\"\"),form}};\nfor(const c of L){c.c=parts(c.name);c.o=c.old?parts(c.old):null}\nconst states=new Set(L.map(c=>c.state));\nconst out=[];const seen=new Set();\nfor(const line of text.split(\"\\n\")){if(!line.trim())continue;const i=line.indexOf(\"|\"),j=line.lastIndexOf(\"|\");const g=+line.slice(0,i),q=line.slice(i+1,j);let s=line.slice(j+1);\n if(seen.has(q))throw Error(\"dup \"+q);seen.add(q);\n const r={g,q,spec:s};\n if(s!==\"?\"&&s!==\"0\"&&s[0]!==\"#\"){\n  r.miss=s[0]===\"!\";if(r.miss)s=s.slice(1);const any=s[0]===\"~\";if(any)s=s.slice(1);\n  const[b,...tags]=s.split(\"@\");const base=b.toLowerCase(),words=base.split(\" \");\n  const has=p=>p&&words.every(w=>p.base.split(\" \").includes(w));\n  const eq=p=>p&&(any?has(p):p.base===base);\n  r.all=L.filter(c=>eq(c.c)||eq(c.o)).map(c=>c.n);                       // must all be shown\n  r.fine=L.filter(c=>has(c.c)||has(c.o)).map(c=>c.n);                    // nothing outside this\n  let f=L.filter(c=>eq(c.c));if(!f.length||any)f=L.filter(c=>eq(c.c)||eq(c.o));\n  for(const t of tags){const n=(any||true?(t===\"ltd\"||t===\"pvt\"?f:L.filter(c=>r.all.includes(c.n))):f).filter(c=>t===\"pvt\"||t===\"ltd\"?(c.c.base===base?c.c:c.o).form===t:true);f=n}\n  const st=tags.find(t=>states.has(t)),yr=tags.find(t=>/^\\d{4}$/.test(t));\n  if(st)f=f.filter(c=>c.state===st);if(yr)f=f.filter(c=>c.year===yr);\n  r.first=f.map(c=>c.n);if(!r.first.length)console.log(\"CHECK none expected:\",line);if(!r.all.length)console.log(\"CHECK no such name:\",line);\n }\n out.push(r)}\nwriteFileSync(process.argv[2],JSON.stringify(out));\nconst by={};for(const r of out)by[r.g]=(by[r.g]??0)+1;console.log(\"cases\",out.length,by);\nE\nnode $SP/strict/expect.mjs $SP/strict/expected.json",
  "description": "Write test searches and compute expected answers from the CSV only"
}
```

## Tool result

_2026-12-31T11:39:36.435Z_

```
cases 440 { '1': 84, '2': 120, '3': 73, '4': 50, '6': 61, '7': 52 }
```

## Claude

_2026-12-31T11:39:38.760Z_

Expected answers are fixed for 440 typed searches. Next come the company-number and API cases, also decided in advance, and then the first run.

## Claude used a tool: Bash

_2026-12-31T11:39:50.183Z_

```json
{
  "command": "SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; cd \"/d/File Share\"\ncat > $SP/strict/run.mts <<'E'\nimport {readFileSync,readdirSync} from \"node:fs\";\nconst N=\"file:///D:/File%20Share/\";const dir=process.argv[2]!;\nconst {parseCompaniesCsv}=await import(N+\"src/lib/companies/parse-csv.ts\");const {noticeFor,readingNote}=await import(N+\"src/lib/notice.ts\");const {createSearch}=await import(N+\"src/lib/search/index.ts\");const {generateSearches}=await import(N+\"quality/generated.ts\");\nconst cs=parseCompaniesCsv(readFileSync(\"companies.csv\",\"utf8\"));const search=createSearch(cs);\nconst known=new Set<string>(generateSearches(cs).map((e:any)=>e.query.toLowerCase()));\nconst testText=(readdirSync(\"tests\").map(f=>readFileSync(\"tests/\"+f,\"utf8\")).join(\"\\n\")+readFileSync(\"quality/hand-written.txt\",\"utf8\")+readFileSync(\"quality/ai-written-searches-expected.csv\",\"utf8\")).toLowerCase();\nconst isKnown=(q:string)=>known.has(q.toLowerCase())||[`\"${q}\"`,`\\n${q} |`,`,${q},`].some(x=>testText.includes(x.toLowerCase()));\nconst exp=JSON.parse(readFileSync(dir+\"/expected.json\",\"utf8\"));const count:any={},skip:string[]=[];const slow:any[]=[];\nfor(const e of exp){if(isKnown(e.q)){skip.push(e.q);continue}count[e.g]=(count[e.g]??0)+1;\n let r:any;const t=performance.now();try{r=search(e.q)}catch(x:any){console.log(\"A CRASH\",e.g,e.q,x.message);continue}slow.push([performance.now()-t,e.q]);\n const resp={...r,query:e.q.trim(),total:r.matches.length,closestTotal:r.closest.length};let n:any,note:any;try{n=noticeFor(resp);note=readingNote(resp)}catch(x:any){console.log(\"A CRASH notice\",e.q,x.message)}\n const ids=r.matches.map((m:any)=>m.company.companyNumber),bad:string[]=[];\n if(e.spec===\"0\"){if(ids.length)bad.push(\"B expected nothing\")}\n else if(e.spec[0]===\"#\"){if(ids[0]!==e.spec.slice(1))bad.push(ids.length?\"B first\":\"E nothing\")}\n else if(e.spec!==\"?\"){\n  if(!ids.length)bad.push(\"E nothing, wanted \"+e.all.length);else{\n   if(e.first.length&&!e.first.includes(ids[0]))bad.push(\"B first is wrong\");\n   const miss=e.all.filter((x:string)=>!ids.includes(x));if(miss.length)bad.push(`C missing ${miss.length} of ${e.all.length}`);\n   const extra=ids.filter((x:string)=>!e.fine.includes(x));if(extra.length)bad.push(`B? ${extra.length} unrelated`);\n   if(e.miss&&r.matches.some((m:any)=>m.reason.type!==\"misspelling\"))bad.push(\"B correction shown as \"+r.matches[0].reason.type)}}\n const f=r.matches[0];const line=`${e.g} ${JSON.stringify(e.q)} [${e.spec}] ${r.status} ${ids.length}${r.closest.length?\" closest \"+r.closest.length+\" \"+r.closest[0].company.name:\"\"} | ${f?`${f.reason.type}/${f.reason.field}: ${f.company.name}${f.reason.field===\"oldName\"?\" <\"+f.company.oldName+\">\":\"\"}, ${f.company.state} ${f.company.incorporated.slice(0,4)}`:\"\"} | ${n?n.title+\" / \"+(n.detail??\"\"):\"\"} | ${note??\"\"}`;\n console.log((bad.length?\"BAD \"+bad.join(\"; \")+\" \":e.spec===\"?\"?\"HAND \":\"ok \")+line)}\nconsole.log(\"COUNT\",JSON.stringify(count),\"SKIPPED as already tested\",JSON.stringify(skip));console.log(\"SLOW\",slow.sort((a,b)=>b[0]-a[0]).slice(0,6).map(x=>x[0].toFixed(0)+\"ms \"+x[1]).join(\"; \"));\nE\ntimeout 110 npx tsx $SP/strict/run.mts \"$(cygpath -m $SP/strict)\" > $SP/strict/run.txt 2>&1; grep -E \"^BAD|CRASH|COUNT|SLOW|Error\" $SP/strict/run.txt; echo; grep \"^HAND\" $SP/strict/run.txt",
  "description": "Run the searches against the expected answers"
}
```

## Claude used a tool: Bash

_2026-12-31T11:40:19.132Z_

```json
{
  "command": "SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; cd \"/d/File Share\"\ncat > $SP/strict/num.mts <<'E'\nimport {readFileSync} from \"node:fs\";\nconst N=\"file:///D:/File%20Share/\";\n// Expected answers first, straight from the CSV.\nconst L=readFileSync(\"companies.csv\",\"utf8\").trim().split(/\\r?\\n/).slice(1).map(l=>{const[n,name,old,state,date]=l.split(\",\");return{n:n!,name:name!,old,state,year:date!.slice(0,4)}});\nconst V=\"U24354DL2019PTC133291\",M=\"U16488TG1997PTC100685\",Y=\"U20269DL1985PTC126715\",C=\"U63241UP2023PTC100000\",Q=\"U91543WB1991PTC100411\",P=\"U22249TG2009PTC150005\";\nconst starts=(s:string)=>L.filter(c=>c.n.startsWith(s)).map(c=>c.n);\nconst cases:[string,string[]|\"0\"|\"?\",string?][]=[\n[\"U24354DL2019PTC133292\",[V]],[\"U24355DL2019PTC133291\",[V]],[\"U24354DL2018PTC133291\",[V]],[\"U24354DL2019PLC133291\",[V]],[\"L24354DL2019PTC133291\",[V]],[\"U24354KL2019PTC133291\",[V]],[\"U2435ADL2019PTC133291\",[V]],[\"U24354D12019PTC133291\",[V]],\n[\"U24354DL2O19PTC133291\",[V]],[\"U24354DL2019PTCI33291\",[V]],[\"u24354dl2019ptc13329i\",[V]],[\"U24354DL2019PTC33291\",[V]],[\"U24354DL209PTC133291\",[V]],[\"24354DL2019PTC133291\",[V]],[\"U24354DL2019TC133291\",[V]],[\"U24354DL2019PTC1333291\",[V]],\n[\"U24354DL2019PTC1332\",[V]],[\"U24354DL2019PTC\",starts(\"U24354DL2019PTC\")],[\"U24354DL2019\",starts(\"U24354DL2019\")],[\"U24354DL\",starts(\"U24354DL\")],[\"u24354 dl 2019\",[V]],[\"u 24354 dl 2019 ptc 133291\",[V]],[\"U-24354-DL-2019-PTC-133291\",[V]],[\"U24354/DL/2019/PTC/133291\",[V]],[\"U24354 DL2019 PTC133291.\",[V]],[\"U24354DL2019 PTC 133291\",[V]],[\"U24354DL2019PTC 133 291\",[V]],[\"u24354dl2019ptc133291 \",[V]],\n[\"100685\",[M]],[\"126715\",[Y]],[\"100000\",[C]],[\"100 685\",[M]],[\"PTC100685\",[M]],[\"ptc 100685\",[M]],[\"reg no 100685\",[M]],[\"registration number 100685\",[M]],[\"no. 100685\",[M]],[\"100686\",\"0\"],[\"10068\",[M]],[\"TG1997PTC100685\",[M]],[\"1997PTC100685\",[M]],\n[\"DL2019PTC133291\",[V]],[\"Vasundhra Chemicals 133291\",[V]],[\"133291 Vasundhra Chemicals\",[V]],[\"Vasundhra Chemicals DL2019PTC133291\",[V]],[\"Vasundhra U24354\",[V]],[\"Vasundhra Chemicals U24354DL2019\",[V]],\n[V+\" \"+M,[V,M]],[V+\", \"+M,[V,M]],[V+\"\\n\"+M,[V,M]],[V+M,[V,M]],[V+\" U99999DL2019PTC999999\",[V]],[\"U99999DL2019PTC999999 \"+V,[V]],[\"U24354DL2019PTC133292 \"+M,[V,M]],[\"133291 100685\",[V,M]],[\"U24354DL2019PTC133291 100685\",[V,M]],\n[\"CIN \"+V,[V]],[\"cin:\"+V.toLowerCase(),[V]],[\"CIN No. \"+V,[V]],[\"CIN - \"+V+\" Delhi\",[V]],[\"Vasundhra Chemicals Private Limited (\"+V+\")\",[V]],[\"Manthan Logistics \"+V,[V]],[\"Zomato \"+V,[V]],\n[\"vasunmdr chemicals \"+V,[V]],[\"wasundara chemicals \"+V,[V]],[\"Everline Foods \"+Q,[Q]],[\"evrline fods \"+Q,[Q]],[\"Quillon Agro India \"+Q,[Q]],[\"Vasundhra Agro \"+P,[P]],[\"Vasundhra Agro India \"+P,[P]],\n[\"Vasundhra Chemicals \"+\"U24354DL2019PTC133292\",[V]],[\"Vasundhra Chemicals \"+\"U24354DL2019PTC13329\",[V]],[\"vasunmdr chemicals U24354DL2019PTC133292\",[V]],[\"vasunmdr chemicals U99999ZZ2019PTC999999\",L.filter(c=>c.name===\"Vasundhra Chemicals Private Limited\").map(c=>c.n)],\n[V+\" Kerala\",[V]],[V+\" New Delhi\",[V]],[V+\" 2019\",[V]],[V+\" 2018\",[V]],[V+\" active\",[V]],[V+\" strike off\",[V]],[\"U00000XX0000XXX000000\",\"0\"],[\"AAB-1234\",\"?\"],[\"ABCDE1234F\",\"?\"],[\"29ABCDE1234F1Z5\",\"?\"],[\"LLPIN AAB-1234\",\"?\"],[\"U\",\"?\"],[\"U2\",starts(\"U2\")],[\"U24\",starts(\"U24\")],[\"U243\",starts(\"U243\")],[\"24354\",[V]],[\"DL2019\",\"?\"],[\"PTC\",\"?\"],\n];\nconst {parseCompaniesCsv}=await import(N+\"src/lib/companies/parse-csv.ts\");const {noticeFor,readingNote}=await import(N+\"src/lib/notice.ts\");const {createSearch}=await import(N+\"src/lib/search/index.ts\");\nconst s=createSearch(parseCompaniesCsv(readFileSync(\"companies.csv\",\"utf8\")));const tests=(await import(\"node:fs\")).readdirSync(\"tests\").map(f=>readFileSync(\"tests/\"+f,\"utf8\")).join(\"\");\nlet n=0;for(const[q,e]of cases){if(tests.includes(`\"${q}\"`)){console.log(\"SKIP known\",q);continue}n++;let r:any;try{r=s(q)}catch(x:any){console.log(\"A CRASH\",q,x.message);continue}\n const ids=r.matches.map((m:any)=>m.company.companyNumber);let v=\"ok\";\n if(e===\"?\")v=\"HAND\";else if(e===\"0\"){if(ids.length)v=\"BAD expected none\"}else if(!ids.length)v=\"BAD E nothing\";else if(!e.includes(ids[0]))v=\"BAD B first\";else if(e.some(x=>!ids.includes(x)))v=\"BAD C missing \"+e.filter(x=>!ids.includes(x)).length;\n const resp={...r,query:q,total:ids.length,closestTotal:r.closest.length};const no=noticeFor(resp);const f=r.matches[0];\n console.log(v,JSON.stringify(q),r.status,ids.length,f?`${f.reason.type}/${f.reason.field} ${f.company.name} ${f.company.companyNumber}`:\"\",\"|\",no?no.title+\" / \"+(no.detail??\"\"):\"\",\"|\",readingNote(resp)??\"\")}\nconsole.log(\"COUNT\",n);\nE\ncat > $SP/strict/api.mts <<'E'\nimport {readFileSync} from \"node:fs\";\nconst N=\"file:///D:/File%20Share/\";\nconst long=\"a\".repeat(5000);\n// [query string, expected HTTP status, optional check on the body]\nconst c:[string,number,((b:any)=>boolean)?][]=[\n[\"?q=manthan&state=Goa\",400],[\"?q=manthan&state=karnataka\",400],[\"?q=manthan&state=KA\",400],[\"?q=manthan&status=Closed\",400],[\"?q=manthan&status=active\",400],[\"?q=manthan&state=toString\",400],[\"?q=manthan&state=__proto__\",400],[\"?q=manthan&status=constructor\",400],\n[\"?q=manthan&state=Kerala&state=Delhi\",400],[\"?q=manthan&status=Active&status=Active\",400],[\"?q=manthan&limit=5&limit=6\",400],\n[\"?q=manthan&limit=-1\",400],[\"?q=manthan&limit=0\",400],[\"?q=manthan&limit=1.5\",400],[\"?q=manthan&limit=abc\",400],[\"?q=manthan&limit=1e3\",200],[\"?q=manthan&limit=0x10\",200],[\"?q=manthan&limit=1001\",400],[\"?q=manthan&limit=99999999999999999999\",400],[\"?q=manthan&limit=Infinity\",400],[\"?q=manthan&limit=NaN\",400],[\"?q=manthan&limit=\",200,b=>b.matches.length===20],[\"?q=manthan&limit=1\",200,b=>b.matches.length===1&&b.total>1],[\"?q=manthan&limit=1000\",200,b=>b.matches.length===b.total],\n[\"?q=manthan&page=-5\",200],[\"?q=manthan&page=999999\",200],[\"?q=manthan&foo=bar\",200],\n[\"\",400],[\"?\",400],[\"?q=\",400],[\"?q\",400],[\"?q=%20\",400],[\"?state=&status=\",400],[\"?limit=5\",400],[\"?q=&state=Kerala\",200,b=>b.total>0&&b.matches.every((m:any)=>m.company.state===\"Kerala\")],[\"?state=%20Kerala%20\",200],[\"?state=Kerala&status=Active\",200,b=>b.matches.every((m:any)=>m.company.state===\"Kerala\"&&m.company.status===\"Active\")],\n[\"?q=\"+long,400],[\"?q=\"+encodeURIComponent(\"व\".repeat(5000)),400],[\"?q=\"+\"a\".repeat(150),200],[\"?q=\"+\"a\".repeat(151),400],[\"?q=\"+\"%F0%9F%98%80\".repeat(75),200],[\"?q=\"+\"%F0%9F%98%80\".repeat(76),400],\n[\"?q=%00\",200],[\"?q=%00manthan\",200],[\"?q=%\",200],[\"?q=%E0%A4%A\",200],[\"?q=%ZZ\",200],[\"?q=manthan%0Alogistics\",200,b=>b.total===7],[\"?q=manthan+logistics\",200,b=>b.total===7],[\"?q=manthan&Q=zomato\",200],[\"?q[]=manthan\",400],[\"?q=<script>alert(1)</script>\",200],\n[\"?q=Vasundhra+Chemicals&state=Kerala\",200,b=>b.total===1&&b.hiddenByFilters===4],[\"?q=Vasundhra+Chemicals+Delhi&state=Kerala\",200,b=>b.stateInText?.filterState===\"Kerala\"],[\"?q=vasunmdr&state=Kerala&status=Active\",200,b=>b.matches.every((m:any)=>m.company.state===\"Kerala\"&&m.company.status===\"Active\")],[\"?q=U24354DL2019PTC133291&state=Kerala\",200,b=>b.status===\"filtered_out\"&&b.hiddenByFilters===1],[\"?q=v&state=Kerala\",200],\n];\nconst {GET}=await import(N+\"src/app/api/search/route.ts\");let n=0;\nfor(const[q,st,ok]of c){n++;try{const res=await GET(new Request(\"http://localhost/api/search\"+q));const b:any=await res.json();const good=res.status===st&&(!ok||ok(b));\nconsole.log(good?\"ok\":\"BAD\",q.slice(0,70),\"want\",st,\"got\",res.status,b.error?.message??`${b.status} total ${b.total} shown ${b.matches.length}`,res.headers.get(\"cache-control\"))}catch(x:any){console.log(\"A CRASH\",q.slice(0,70),x.message)}}\nconsole.log(\"COUNT\",n);\nE\n(timeout 110 npx tsx $SP/strict/num.mts > $SP/strict/num.txt 2>&1)& (timeout 110 npx tsx $SP/strict/api.mts > $SP/strict/api.txt 2>&1)& wait; cat $SP/strict/num.txt; echo; grep -v \"^ok\" $SP/strict/api.txt; grep -c \"^ok\" $SP/strict/api.txt",
  "description": "Test company numbers and the API handler directly"
}
```

## Tool result

_2026-12-31T11:40:44.688Z_

```
BAD E nothing, wanted 37 2 "washundhara" [!~Vasundhra] no_match 0 |  |  | 
BAD E nothing, wanted 5 2 "yasodip agro" [!Yashodeep Agro] no_match 0 |  |  | 
BAD E nothing, wanted 34 2 "oodayan" [!~Udayan] no_match 0 |  |  | 
BAD E nothing, wanted 3 2 "zafyrus electricals" [!Zephyrus Electricals] no_match 0 |  |  | 
BAD C missing 1 of 6 3 "pvt ltd manthan logistics" [Manthan Logistics@pvt] ok 6 | partial/name: Manthan Logistics Private Limited, Karnataka 1994 |  | 
BAD E nothing, wanted 4 3 "messers udayan packaging" [Udayan Packaging] no_match 0 |  |  | 
BAD E nothing, wanted 4 3 "manthan infrastructures" [!Manthan Infra] no_match 0 closest 4 Manthan Infra Limited |  |  | 
BAD E nothing, wanted 5 6 "vasundhra chemicals new delhi" [Vasundhra Chemicals@Delhi] no_match 0 closest 5 Vasundhra Chemicals Private Limited |  |  | 
COUNT {"1":84,"2":120,"3":70,"4":50,"6":61,"7":49} SKIPPED as already tested ["manthan logistics co","manthan logistic","kaveriya traders","toString","private","x"]
SLOW 395ms yashodeep agro estd. 1997; 362ms yashodeep agro est 1997; 359ms yashodeep agro since 1997; 334ms vasundhra group of companies; 327ms vasundhra chemicals new delhi; 307ms kaveriya foods and chemicals

HAND 2 "cauvery foods" [?] no_match 0 |  |  | 
HAND 2 "girnar isteel" [?] ok 3 | misspelling/name: Girnar Steels Limited, Rajasthan 2020 | Showing results for “Girnar Steels” / No company matches “girnar isteel” as typed. | 
HAND 2 "tarangini fuds" [?] ok 2 | misspelling/name: Tarangini Foods Limited, Kerala 2024 | Showing results for “Tarangini Foods” / No company matches “tarangini fuds” as typed. | 
HAND 3 "zephyrus electrical works" [?] no_match 0 closest 4 Zephyrus Electricals Limited |  |  | 
HAND 3 "udayan hosp" [?] no_match 0 closest 34 Udayan Agro Private Limited |  |  | 
HAND 3 "udayan pharma" [?] no_match 0 closest 34 Udayan Agro Private Limited |  |  | 
HAND 3 "girnar engg" [?] no_match 0 closest 24 Girnar Chemicals Limited |  |  | 
HAND 3 "girnar engineering" [?] no_match 0 closest 24 Girnar Chemicals Limited |  |  | 
HAND 3 "manthan transport" [?] no_match 0 closest 33 Manthan Agro Private Limited |  |  | 
HAND 3 "chandika textiles & sons" [?] no_match 0 closest 5 Chandika Textiles Private Limited |  |  | 
HAND 3 "girnar & sons" [?] no_match 0 closest 24 Girnar Chemicals Limited |  |  | 
HAND 3 "shri udayan packaging" [?] no_match 0 |  |  | 
HAND 3 "kaveriya foods and chemicals" [?] no_match 0 closest 9 Kaveriya Chemicals Private Limited |  |  | 
HAND 3 "quillon chemicals plc" [?] no_match 0 closest 3 Quillon Chemicals Private Limited |  |  | 
HAND 3 "quillon chemicals llp" [?] no_match 0 closest 3 Quillon Chemicals Private Limited |  |  | 
HAND 3 "quillon chemicals inc" [?] no_match 0 closest 3 Quillon Chemicals Private Limited |  |  | 
HAND 3 "quillon pkg" [?] no_match 0 closest 31 Quillon Agro Private Limited |  |  | 
HAND 3 "orchidale it" [?] no_match 0 closest 31 Orchidale Agro Private Limited |  |  | 
HAND 3 "girnar infra structure" [?] no_match 0 closest 3 Girnar Infra Private Limited |  |  | 
HAND 3 "parvatiya agriculture" [?] no_match 0 closest 35 Parvatiya Agro Private Limited |  |  | 
HAND 3 "yashodeep healthcare (i) pvt ltd" [?] ok 3 | partial/name: Yashodeep Healthcare (India) Private Limited, Gujarat 2013 |  | 
HAND 3 "vasundhra group" [?] no_match 0 closest 37 Vasundhra Agro Private Limited |  |  | 
HAND 3 "vasundhra group of companies" [?] no_match 0 closest 37 Vasundhra Agro Private Limited |  |  | 
HAND 3 "vasundhra chemicals director" [?] no_match 0 closest 5 Vasundhra Chemicals Private Limited |  |  | 
HAND 3 "vasundhra chemicals share price" [?] no_match 0 closest 5 Vasundhra Chemicals Private Limited |  |  | 
HAND 3 "who is vasundhra chemicals" [?] no_match 0 |  |  | 
HAND 3 "vasundhra chemicals gst number" [?] no_match 0 closest 5 Vasundhra Chemicals Private Limited |  |  | 
HAND 3 "new kaveriya trading" [?] no_match 0 |  |  | 
HAND 3 "vasundhra chemicals vasundhra chemicals" [?] no_match 0 closest 5 Vasundhra Chemicals Private Limited |  |  | 
HAND 3 "vasundhra agro chemicals" [?] no_match 0 closest 9 Vasundhra Agro Private Limited |  |  | 
HAND 4 "old name everline foods" [?] no_match 0 |  |  | 
HAND 4 "formerly everline foods" [?] no_match 0 |  |  | 
HAND 4 "everline foods formerly" [?] no_match 0 closest 1 Quillon Agro India Private Limited |  |  | 
HAND 6 "vasundhra chemicals up" [?] ok 5 | name_without_legal_form/name: Vasundhra Chemicals Private Limited, Delhi 2019 | 5 companies have this exact name / Check the state, year and company number before you pick one. | You typed Uttar Pradesh, but none of these is there.
HAND 6 "vasundhra chemicals tamil nadu 2022" [?] ok 5 | name_without_legal_form/name: Vasundhra Chemicals Private Limited, Tamil Nadu 2005 | 5 companies have this exact name / Check the state, year and company number before you pick one. | You typed Tamil Nadu, so companies there come first. Other states are listed below them. Companies registered in 2022 come first in each group.
HAND 6 "vasundhra chemicals hyderabad" [?] no_match 0 closest 5 Vasundhra Chemicals Private Limited |  |  | 
HAND 6 "vasundhra chemicals bangalore" [?] no_match 0 closest 5 Vasundhra Chemicals Private Limited |  |  | 
HAND 6 "yashodeep agro jaipur" [?] no_match 0 closest 7 Yashodeep Agro Limited |  |  | 
HAND 6 "yashodeep agro since 1997" [?] no_match 0 closest 7 Yashodeep Agro Limited |  |  | 
HAND 6 "yashodeep agro est 1997" [?] no_match 0 closest 7 Yashodeep Agro Limited |  |  | 
HAND 6 "yashodeep agro estd. 1997" [?] no_match 0 closest 7 Yashodeep Agro Limited |  |  | 
HAND 6 "yashodeep agro 97" [?] ok 5 | misspelling/name: Yashodeep Agro Limited, Tamil Nadu 2012 | Showing results for “Yashodeep Agro” / No company matches “yashodeep agro 97” as typed. | 
HAND 6 "yashodeep agro 1997-98" [?] no_match 0 closest 7 Yashodeep Agro Limited |  |  | 
HAND 6 "yashodeep agro 02/10/2000" [?] no_match 0 closest 7 Yashodeep Agro Limited |  |  | 
HAND 6 "yashodeep agro october 2000" [?] no_match 0 closest 7 Yashodeep Agro Limited |  |  | 
HAND 6 "yashodeep agro delhi rajasthan" [?] no_match 0 closest 7 Yashodeep Agro Limited |  |  | 
HAND 6 "vasundhra chemicals delhi kerala" [?] no_match 0 closest 5 Vasundhra Chemicals Private Limited |  |  | 
HAND 6 "vasundhra chemicals kerala delhi" [?] no_match 0 closest 5 Vasundhra Chemicals Private Limited |  |  | 
HAND 6 "vasundhra chemicals delhi and kerala" [?] no_match 0 closest 5 Vasundhra Chemicals Private Limited |  |  | 
HAND 6 "vasundhra chemicals 2005 2019" [?] ok 5 | name_without_legal_form/name: Vasundhra Chemicals Private Limited, Delhi 2019 | 5 companies have this exact name / Check the state, year and company number before you pick one. | Left out “2005”. You typed 2019, so companies registered that year come first. Other years are listed below them.
HAND 6 "vasundhra chemicals 1850" [?] no_match 0 closest 5 Vasundhra Chemicals Private Limited |  |  | 
HAND 6 "vasundhra chemicals 2099" [?] ok 5 | name_without_legal_form/name: Vasundhra Chemicals Private Limited, Delhi 2019 | 5 companies have this exact name / Check the state, year and company number before you pick one. | You typed 2099, but none of these was registered that year, so all are shown.
HAND 6 "vasundhra chemicals 0000" [?] no_match 0 closest 5 Vasundhra Chemicals Private Limited |  |  | 
HAND 6 "vasundhra chemicals 20199" [?] no_match 0 closest 5 Vasundhra Chemicals Private Limited |  |  | 
HAND 6 "manthan logistics maharastra" [?] ok 7 | name_without_legal_form/name: Manthan Logistics Private Limited, Maharashtra 2012 | 6 companies are called “manthan logistics”, with different endings / Check the state, year and company number before you pick one. | You typed Maharashtra, so companies there come first. Other states are listed below them.
HAND 6 "girnar steels andhra pradesh" [?] no_match 0 closest 4 Girnar Steels Limited |  |  | 
HAND 6 "girnar steels punjab" [?] no_match 0 closest 4 Girnar Steels Limited |  |  | 
HAND 6 "girnar steels goa" [?] no_match 0 closest 4 Girnar Steels Limited |  |  | 
HAND 6 "girnar steels madhya pradesh" [?] no_match 0 closest 4 Girnar Steels Limited |  |  | 
HAND 6 "chandika textiles kolkata" [?] no_match 0 closest 5 Chandika Textiles Private Limited |  |  | 
HAND 6 "chandika textiles w.b." [?] ok 5 | name_without_legal_form/name: Chandika Textiles Private Limited, West Bengal 1998 | 3 companies have this exact name / Check the state, year and company number before you pick one. | You typed West Bengal, so companies there come first. Other states are listed below them.
HAND 6 "chandika textiles, uttar pradesh, india" [?] ok 2 | name_without_legal_form/name: Chandika Textiles India Private Limited, Uttar Pradesh 2022 | 2 companies have this exact name / Check the state, year and company number before you pick one. | You typed Uttar Pradesh, so companies there come first. Other states are listed below them.
HAND 6 "companies registered in 2019" [?] no_match 0 |  |  | 
HAND 6 "companies in kerala 2007" [?] ok 52 | fits_filters/null: Vasundhra Chemicals Private Limited, Kerala 2007 |  | Left out “companies”. You typed Kerala, so only companies there are listed. You typed 2007, so companies registered that year come first. Other years are listed below them.
HAND 6 "kerala 2007" [?] ok 52 | fits_filters/null: Vasundhra Chemicals Private Limited, Kerala 2007 |  | You typed Kerala, so only companies there are listed. You typed 2007, so companies registered that year come first. Other years are listed below them.
HAND 6 "active companies in kerala" [?] ok 52 | fits_filters/null: Aarohan Electricals India Limited, Kerala 1994 |  | Left out “active”, “companies”. Use the Status filter to see only active companies. You typed Kerala, so only companies there are listed.
HAND 7 "वसुंधरा केमिकल्स" [?] no_searchable_text 0 |  |  | 
HAND 7 "मंथन लॉजिस्टिक्स" [?] no_searchable_text 0 |  |  | 
HAND 7 "यशोदीप अॅग्रो" [?] no_searchable_text 0 |  |  | 
HAND 7 "Vasundhra केमिकल्स" [?] ok 37 | partial/name: Vasundhra Agro Private Limited, Karnataka 2005 |  | 
HAND 7 "वसुंधरा Chemicals" [?] ok 70 | partial/name: Bluepeak Chemicals Private Limited, Maharashtra 1991 |  | 
HAND 7 "வசுந்தரா" [?] no_searchable_text 0 |  |  | 
HAND 7 "vasundhra's chemicals" [?] ok 5 | misspelling/name: Vasundhra Chemicals Private Limited, Delhi 2019 | Showing results for “Vasundhra Chemicals” / No company matches “vasundhra's chemicals” as typed. | 
HAND 7 "<b>Vasundhra Chemicals</b>" [?] ok 5 | misspelling/name: Vasundhra Chemicals Private Limited, Delhi 2019 | Showing results for “Vasundhra Chemicals” / No company matches “<b>Vasundhra Chemicals</b>” as typed. | 
HAND 7 "Vasundhra%20Chemicals" [?] ok 5 | misspelling/name: Vasundhra Chemicals Private Limited, Delhi 2019 | Showing results for “Vasundhra Chemicals” / No company matches “Vasundhra%20Chemicals” as typed. | 
HAND 7 "12" [?] no_match 0 |  |  | 
HAND 7 "2024" [?] no_match 0 |  |  | 
HAND 7 "100" [?] no_match 0 |  |  | 
HAND 7 "000000" [?] no_match 0 |  |  | 
HAND 7 "1997 1998" [?] no_match 0 |  |  | 
HAND 7 "[a-z]+" [?] no_match 0 |  |  | 
HAND 7 "$1" [?] too_general 0 |  |  | 
HAND 7 "vasunmdr $1" [?] no_match 0 |  |  | 
HAND 7 "vásunmdr chemicals" [?] no_match 0 |  |  | 
HAND 7 "www.vasundhrachemicals.com" [?] no_match 0 |  |  | 
HAND 7 "vasundhrachemicals.com" [?] no_match 0 |  |  | 
HAND 7 "info@vasundhrachemicals.com" [?] no_match 0 |  |  | 
HAND 7 "a b c" [?] no_match 0 |  |  | 
HAND 7 "r&d" [?] no_match 0 |  |  | 
HAND 7 "7" [?] too_general 0 |  |  |
```

## Tool result

_2026-12-31T11:40:51.013Z_

```
ok "U24354DL2019PTC133292" ok 1 misspelling/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | No company has this number, showing the closest one /  | 
ok "U24355DL2019PTC133291" ok 1 misspelling/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | No company has this number, showing the closest one /  | 
ok "U24354DL2018PTC133291" ok 1 misspelling/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | No company has this number, showing the closest one /  | 
ok "U24354DL2019PLC133291" ok 1 misspelling/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | No company has this number, showing the closest one /  | 
ok "L24354DL2019PTC133291" ok 1 misspelling/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | No company has this number, showing the closest one /  | 
ok "U24354KL2019PTC133291" ok 1 misspelling/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | No company has this number, showing the closest one /  | 
ok "U2435ADL2019PTC133291" ok 1 misspelling/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | No company has this number, showing the closest one /  | 
ok "U24354D12019PTC133291" ok 1 misspelling/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | No company has this number, showing the closest one /  | 
ok "U24354DL2O19PTC133291" ok 1 misspelling/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | No company has this number, showing the closest one /  | 
ok "U24354DL2019PTCI33291" ok 1 misspelling/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | No company has this number, showing the closest one /  | 
ok "u24354dl2019ptc13329i" ok 1 misspelling/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | No company has this number, showing the closest one /  | 
ok "U24354DL2019PTC33291" ok 1 misspelling/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | No company has this number, showing the closest one /  | 
ok "U24354DL209PTC133291" ok 1 misspelling/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | No company has this number, showing the closest one /  | 
ok "24354DL2019PTC133291" ok 1 misspelling/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | No company has this number, showing the closest one /  | 
ok "U24354DL2019TC133291" ok 1 misspelling/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | No company has this number, showing the closest one /  | 
ok "U24354DL2019PTC1333291" ok 1 misspelling/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | No company has this number, showing the closest one /  | 
ok "U24354DL2019PTC1332" ok 1 partial/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "U24354DL2019PTC" ok 1 partial/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "U24354DL2019" ok 1 partial/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "U24354DL" ok 1 partial/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "u24354 dl 2019" ok 1 partial/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "u 24354 dl 2019 ptc 133291" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "U-24354-DL-2019-PTC-133291" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "U24354/DL/2019/PTC/133291" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "U24354 DL2019 PTC133291." ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "U24354DL2019 PTC 133291" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "U24354DL2019PTC 133 291" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "u24354dl2019ptc133291 " ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "100685" ok 1 partial/companyNumber Manthan Logistics Private Limited U16488TG1997PTC100685 |  | 
SKIP known 126715
ok "100000" ok 1 partial/companyNumber Chandika Textiles Private Limited U63241UP2023PTC100000 |  | 
ok "100 685" ok 1 partial/companyNumber Manthan Logistics Private Limited U16488TG1997PTC100685 |  | 
BAD E nothing "PTC100685" no_match 0  |  | 
BAD E nothing "ptc 100685" no_match 0  |  | 
BAD E nothing "reg no 100685" no_match 0  |  | 
BAD E nothing "registration number 100685" no_match 0  |  | 
BAD E nothing "no. 100685" no_match 0  |  | 
ok "100686" no_match 0  |  | 
BAD E nothing "10068" no_match 0  |  | 
BAD E nothing "TG1997PTC100685" no_match 0  |  | 
BAD E nothing "1997PTC100685" no_match 0  |  | 
BAD E nothing "DL2019PTC133291" no_match 0  |  | 
BAD E nothing "Vasundhra Chemicals 133291" no_match 0  |  | 
BAD E nothing "133291 Vasundhra Chemicals" no_match 0  |  | 
BAD E nothing "Vasundhra Chemicals DL2019PTC133291" no_match 0  |  | 
BAD E nothing "Vasundhra U24354" no_match 0  |  | 
BAD E nothing "Vasundhra Chemicals U24354DL2019" no_match 0  |  | 
ok "U24354DL2019PTC133291 U16488TG1997PTC100685" ok 2 exact_number/companyNumber Manthan Logistics Private Limited U16488TG1997PTC100685 |  | 
ok "U24354DL2019PTC133291, U16488TG1997PTC100685" ok 2 exact_number/companyNumber Manthan Logistics Private Limited U16488TG1997PTC100685 |  | 
ok "U24354DL2019PTC133291\nU16488TG1997PTC100685" ok 2 exact_number/companyNumber Manthan Logistics Private Limited U16488TG1997PTC100685 |  | 
BAD E nothing "U24354DL2019PTC133291U16488TG1997PTC100685" no_match 0  |  | 
ok "U24354DL2019PTC133291 U99999DL2019PTC999999" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "U99999DL2019PTC999999 U24354DL2019PTC133291" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
BAD C missing 1 "U24354DL2019PTC133292 U16488TG1997PTC100685" ok 1 exact_number/companyNumber Manthan Logistics Private Limited U16488TG1997PTC100685 |  | 
BAD E nothing "133291 100685" no_match 0  |  | 
BAD C missing 1 "U24354DL2019PTC133291 100685" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | We couldn’t confirm the name / This company has the number you typed, but the rest of the text doesn’t include its name. | 
ok "CIN U24354DL2019PTC133291" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "cin:u24354dl2019ptc133291" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "CIN No. U24354DL2019PTC133291" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "CIN - U24354DL2019PTC133291 Delhi" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "Vasundhra Chemicals Private Limited (U24354DL2019PTC133291)" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "Manthan Logistics U24354DL2019PTC133291" ok 8 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | The name and number don’t match / You typed “Manthan Logistics”, but U24354DL2019PTC133291 belongs to a company with a different name. Companies with the name you typed are listed below it. | 
ok "Zomato U24354DL2019PTC133291" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | We couldn’t confirm the name / This company has the number you typed, but the rest of the text doesn’t include its name. | 
ok "vasunmdr chemicals U24354DL2019PTC133291" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | We couldn’t confirm the name / This company has the number you typed, but the rest of the text doesn’t include its name. | 
ok "wasundara chemicals U24354DL2019PTC133291" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "Everline Foods U91543WB1991PTC100411" ok 1 exact_number/companyNumber Quillon Agro India Private Limited U91543WB1991PTC100411 | Formerly Everline Foods Pvt Ltd / The number is right. This company is now called Quillon Agro India Private Limited. | 
ok "evrline fods U91543WB1991PTC100411" ok 1 exact_number/companyNumber Quillon Agro India Private Limited U91543WB1991PTC100411 | Formerly Everline Foods Pvt Ltd / The number is right. This company is now called Quillon Agro India Private Limited. | 
ok "Quillon Agro India U91543WB1991PTC100411" ok 1 exact_number/companyNumber Quillon Agro India Private Limited U91543WB1991PTC100411 |  | 
ok "Vasundhra Agro U22249TG2009PTC150005" ok 1 exact_number/companyNumber Everline Packaging Private Limited U22249TG2009PTC150005 | Formerly Vasundhra Agro Pvt Ltd / The number is right. This company is now called Everline Packaging Private Limited. | 
ok "Vasundhra Agro India U22249TG2009PTC150005" ok 2 exact_number/companyNumber Everline Packaging Private Limited U22249TG2009PTC150005 | The name and number don’t match / You typed “Vasundhra Agro India”, but U22249TG2009PTC150005 belongs to a company with a different name. Companies with the name you typed are listed below it. | 
ok "Vasundhra Chemicals U24354DL2019PTC133292" ok 1 misspelling/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | No company has this number, showing the closest one /  | 
ok "Vasundhra Chemicals U24354DL2019PTC13329" ok 1 partial/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "vasunmdr chemicals U24354DL2019PTC133292" ok 1 misspelling/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | No company has this number, showing the closest one /  | 
BAD E nothing "vasunmdr chemicals U99999ZZ2019PTC999999" no_match 0  |  | 
ok "U24354DL2019PTC133291 Kerala" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | This company is in Delhi, not Kerala / Check that this is the company you mean. | 
ok "U24354DL2019PTC133291 New Delhi" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 | We couldn’t confirm the name / This company has the number you typed, but the rest of the text doesn’t include its name. | 
ok "U24354DL2019PTC133291 2019" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "U24354DL2019PTC133291 2018" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "U24354DL2019PTC133291 active" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "U24354DL2019PTC133291 strike off" ok 1 exact_number/companyNumber Vasundhra Chemicals Private Limited U24354DL2019PTC133291 |  | 
ok "U00000XX0000XXX000000" no_match 0  |  | 
HAND "AAB-1234" no_match 0  |  | 
HAND "ABCDE1234F" no_match 0  |  | 
HAND "29ABCDE1234F1Z5" no_match 0  |  | 
HAND "LLPIN AAB-1234" no_match 0  |  | 
HAND "U" ok 27 starts_with/name Udayan Agro (India) Limited U71287TN1999PLC160554 |  | 
BAD E nothing "U2" no_match 0  |  | 
BAD E nothing "U24" no_match 0  |  | 
ok "U243" ok 3 partial/companyNumber Parvatiya Packaging Private Limited U24343UP2014PTC151923 |  | 
BAD E nothing "24354" no_match 0  |  | 
HAND "DL2019" no_match 0  |  | 
HAND "PTC" no_match 0  |  | 
COUNT 91

COUNT 58
58
```

## Claude (thinking)

_2026-12-31T11:41:04.108Z_

No crashes so far. I'm now running the same mistake checks across all brands and comparing every message against the CSV, and I'll also review the messages on passing searches.



## Claude used a tool: Bash

_2026-12-31T11:41:35.609Z_

```json
{
  "command": "SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; cd \"/d/File Share\"\ncat > $SP/strict/sweep.mts <<'E'\nimport {readFileSync} from \"node:fs\";\nconst N=\"file:///D:/File%20Share/\";const part=+process.argv[2]!;\nconst L=readFileSync(\"companies.csv\",\"utf8\").trim().split(/\\r?\\n/).slice(1).map(l=>{const[n,name,old,state,date,status]=l.split(\",\") as string[];return{n:n!,name:name!,old:old!,state:state!,year:date!.slice(0,4),status:status!}});\nconst norm=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,\" \").trim().replace(/\\bpvt\\b/g,\"private\").replace(/\\bltd\\b/g,\"limited\");const base=(s:string)=>norm(s).replace(/( private)? limited$/,\"\");\nconst names=L.flatMap(c=>[{c,t:c.name,old:false},...(c.old?[{c,t:c.old,old:true}]:[])]);\nconst brands=[...new Set(names.map(x=>base(x.t).split(\" \")[0]!))].sort();\nconst near:Record<string,string>={q:\"w\",w:\"e\",e:\"r\",r:\"t\",t:\"y\",y:\"u\",u:\"i\",i:\"o\",o:\"p\",p:\"o\",a:\"s\",s:\"d\",d:\"f\",f:\"g\",g:\"h\",h:\"j\",j:\"k\",k:\"l\",l:\"k\",z:\"x\",x:\"c\",c:\"v\",v:\"b\",b:\"n\",n:\"m\",m:\"n\"};\nconst holds=(b:string)=>names.filter(x=>base(x.t)===b).map(x=>x.c.n);const withBrand=(b:string)=>new Set(names.filter(x=>base(x.t).split(\" \")[0]===b).map(x=>x.c.n));\ntype T={k:string,q:string,all:string[],first?:Set<string>,miss:boolean,f?:any};const T:T[]=[];\nconst sectorOf=(b:string)=>[...new Set(names.filter(x=>base(x.t).startsWith(b+\" \")).map(x=>base(x.t)).filter(x=>x.split(\" \").length===2))];\nconst tr:[string,(b:string)=>string][]=[[\"v>w\",b=>b.replace(/v/g,\"w\")],[\"w>v\",b=>b.replace(/w/g,\"v\")],[\"sh>s\",b=>b.replace(/sh/g,\"s\")],[\"s>sh\",b=>b.replace(/s(?!h)/g,\"sh\")],[\"th>t\",b=>b.replace(/th/g,\"t\")],[\"t>th\",b=>b.replace(/t(?!h)/g,\"th\")],[\"dh>d\",b=>b.replace(/dh/g,\"d\")],[\"d>dh\",b=>b.replace(/d(?!h)/g,\"dh\")],[\"i>ee\",b=>b.replace(/i/g,\"ee\")],[\"ee>i\",b=>b.replace(/ee/g,\"i\")],[\"first a>aa\",b=>b.replace(/a(?!a)/,\"aa\")],[\"aa>a\",b=>b.replace(/aa/g,\"a\")],[\"u>oo\",b=>b.replace(/u/g,\"oo\")],[\"ya>ia\",b=>b.replace(/ya/g,\"ia\")],[\"drop last\",b=>b.slice(0,-1)],[\"y>i\",b=>b.replace(/y/g,\"i\")],[\"drop h\",b=>b.replace(/h/g,\"\")],[\"a>u\",b=>b.replace(/a(?=[^a]*$)/,\"u\")]];\nconst br=(b:string)=>{const s=sectorOf(b);return [s[0]!,s[Math.floor(s.length/2)]!]};\nfor(const b of brands){for(const[k,f]of tr){const v=f(b);if(v===b)continue;T.push({k:\"indian \"+k,q:v,all:[...withBrand(b)],miss:!b.startsWith(v)});for(const s of br(b))T.push({k:\"indian+sector \"+k,q:v+s.slice(b.length),all:holds(s),miss:!b.startsWith(v)})}\n for(let i=0;i<b.length;i++){const v=b.slice(0,i)+near[b[i]!]+b.slice(i+1);T.push({k:i?\"near key\":\"near key, first letter\",q:v,all:[...withBrand(b)],miss:true});for(const s of br(b).slice(0,1))T.push({k:(i?\"near key\":\"near key, first letter\")+\"+sector\",q:v+s.slice(b.length),all:holds(s),miss:true})}}\nconst olds=L.filter(c=>c.old);olds.forEach((c,i)=>{const b=base(c.old),[x,y]=b.split(\" \") as [string,string];const at=1+i%(x.length-2);const d=x.slice(0,at)+x.slice(at+1);const all=holds(b);const me=new Set([c.n]);\n T.push({k:\"old typo\",q:d+\" \"+y,all,miss:true},{k:\"old joined\",q:x+y,all,miss:true},{k:\"old state\",q:b+\" \"+c.state,all,first:new Set(L.filter(o=>all.includes(o.n)&&o.state===c.state).map(o=>o.n)),miss:false},{k:\"old year\",q:b+\" \"+c.year,all,first:new Set(L.filter(o=>all.includes(o.n)&&o.year===c.year).map(o=>o.n)),miss:false},{k:\"old typo state year\",q:`${d} ${y} ${c.state} ${c.year}`,all,first:me,miss:true},{k:\"old filter\",q:c.old,all:[],miss:false,f:{state:c.state}},{k:\"old other ending\",q:b+(/(Pvt|Private)/.test(c.old)?\" Limited\":\" Private Limited\"),all:holds(b),miss:false})});\nconst groups=[...new Set(L.map(c=>c.name))];groups.forEach((g,i)=>{const cs=L.filter(c=>c.name===g);const c=cs[i%cs.length]!;const other=L[(i*37)%L.length]!.state;const b=base(g);const all=cs.map(o=>o.n);\n T.push({k:\"name lower pvt ltd\",q:norm(g).replace(\"private\",\"pvt\").replace(\"limited\",\"ltd\"),all,first:new Set(all),miss:false},{k:\"name,state,filter\",q:b+\" \"+c.state,all:[],miss:false,f:{state:other}},{k:\"name+wrong year\",q:b+\" 1984\",all,miss:false},{k:\"name status filter\",q:b,all:[],miss:false,f:{status:c.status}},{k:\"name other ending\",q:b+(/Private/.test(g)?\" ltd\":\" pvt ltd\"),all,miss:false})});\nfor(let i=0;i<L.length;i+=10){const c=L[i]!;for(let p=0;p<21;p++){const ch=c.n[p]!;const w=/\\d/.test(ch)?String((+ch+3)%10):near[ch.toLowerCase()]!.toUpperCase();T.push({k:\"number wrong char\",q:c.n.slice(0,p)+w+c.n.slice(p+1),all:[c.n],first:new Set([c.n]),miss:true},{k:\"number dropped char\",q:c.n.slice(0,p)+c.n.slice(p+1),all:[c.n],first:new Set([c.n]),miss:p<18})}\n T.push({k:\"last six\",q:c.n.slice(-6),all:[c.n],first:new Set([c.n]),miss:false},{k:\"number wrong + right name\",q:base(c.name)+\" \"+c.n.slice(0,-1)+String((+c.n.slice(-1)+3)%10),all:[c.n],first:new Set([c.n]),miss:true})}\nconst {parseCompaniesCsv}=await import(N+\"src/lib/companies/parse-csv.ts\");const {noticeFor,readingNote}=await import(N+\"src/lib/notice.ts\");const {createSearch}=await import(N+\"src/lib/search/index.ts\");const search=createSearch(parseCompaniesCsv(readFileSync(\"companies.csv\",\"utf8\")));\nconst by=new Map(L.map(c=>[c.n,c]));const tot:any={},bad:any={},ex:any={};\nconst flag=(k:string,t:string,q:string)=>{const id=t+\" | \"+k;bad[id]=(bad[id]??0)+1;(ex[id]??=[]).length<(+(process.argv[3]??4))&&ex[id].push(q)};\nfor(const[i,t]of T.entries()){if(i%4!==part)continue;tot[t.k]=(tot[t.k]??0)+1;let r:any,no:any,note:any;try{r=search(t.q,t.f);const resp={...r,query:t.q,total:r.matches.length,closestTotal:r.closest.length};no=noticeFor(resp);note=readingNote(resp)??\"\"}catch(e:any){flag(t.k,\"A crash \"+e.message,t.q);continue}\n const ids=r.matches.map((m:any)=>m.company.companyNumber);const say=t.q+(t.f?\" \"+JSON.stringify(t.f):\"\");\n if(!ids.length&&t.all.length){flag(t.k,\"E nothing\",say+(r.closest.length?\" (closest names shown)\":\"\"))}\n else{const mi=t.all.filter(x=>!ids.includes(x));if(mi.length)flag(t.k,\"C missing\",`${say} -> ${mi.length} of ${t.all.length}, first ${r.matches[0].company.name}`);\n  if(t.first?.size&&!t.first.has(ids[0]))flag(t.k,\"B wrong first\",`${say} -> ${r.matches[0].company.name} ${ids[0]}`);\n  if(t.all.length&&!t.first&&!t.all.includes(ids[0]))flag(t.k,\"B other first\",`${say} -> ${r.matches[0].company.name}<${r.matches[0].company.oldName}`)}\n if(t.miss&&r.matches.some((m:any)=>m.reason.type!==\"misspelling\"&&m.reason.field!==\"companyNumber\"))flag(t.k,\"B called \"+r.matches.find((m:any)=>m.reason.type!==\"misspelling\").reason.type,say);\n // Message truth\n const text=(no?no.title+\" / \"+(no.detail??\"\"):\"\")+\" | \"+note;const n=norm(t.q);\n let m;const cur=(f:(s:string)=>string,v:string)=>L.filter(c=>f(c.name)===v).length;\n const q0=norm(r.searchedText);\n if((m=/^(\\d+) compan(?:y|ies) (?:have|has) this exact name/.exec(text))&&+m[1]!==cur(norm,q0)&&+m[1]!==cur(base,base(q0)))flag(t.k,\"D exact count\",say+\" -> \"+text);\n if((m=/^(\\d+) companies are called/.exec(text))&&+m[1]!==cur(base,base(q0)))flag(t.k,\"D called count\",say+\" -> \"+text);\n if((m=/old name of (\\d+)/.exec(text))&&(+m[1]!==L.filter(c=>c.old&&(norm(c.old)===q0||base(c.old)===q0)).length))flag(t.k,\"D old count\",say+\" -> \"+text);\n if(/No company has this exact name( today)?/.test(text)&&(cur(norm,q0)>0||(q0===base(q0)&&cur(base,q0)>0)))flag(t.k,\"D exists today\",say+\" -> \"+text);\n if(/No company matches/.test(text)&&names.some(x=>norm(x.t)===n||base(x.t)===n))flag(t.k,\"D matches as typed\",say+\" -> \"+text);\n const st=/You typed ([A-Z][A-Za-z ]+?),/.exec(note)?.[1];if(st&&/but none of these is there/.test(note)&&ids.some((x:string)=>by.get(x)!.state===st))flag(t.k,\"D none there\",say+\" -> \"+text);\n if(st&&/so only companies there/.test(note)&&ids.some((x:string)=>by.get(x)!.state!==st))flag(t.k,\"D only there\",say+\" -> \"+text);\n const yr=/You typed (\\d{4})/.exec(note)?.[1];if(yr&&/none of these was/.test(note)&&ids.some((x:string)=>by.get(x)!.year===yr))flag(t.k,\"D year none\",say+\" -> \"+text);\n if(/isn’t in the list/.test(text)&&L.some(c=>t.q.includes(c.n)))flag(t.k,\"D number\",say);\n}\nconsole.log(JSON.stringify({tot,bad,ex}));\nE\nfor p in 0 1 2 3; do (timeout 115 npx tsx $SP/strict/sweep.mts $p 4 > $SP/strict/s$p.json 2>$SP/strict/s$p.err; echo \"part $p exit $?\")& done; wait\ncat > $SP/strict/merge.mjs <<'E'\nimport {readFileSync} from \"node:fs\";const T={},B={},X={};for(const p of [0,1,2,3]){const j=JSON.parse(readFileSync(new URL(`s${p}.json`,import.meta.url),\"utf8\"));for(const k in j.tot)T[k]=(T[k]??0)+j.tot[k];for(const k in j.bad){B[k]=(B[k]??0)+j.bad[k];(X[k]??=[]).push(...j.ex[k])}}\nconsole.log(\"total\",Object.values(T).reduce((a,b)=>a+b),JSON.stringify(T));for(const k of Object.keys(B).sort())console.log(`\\n${k}: ${B[k]} of ${T[k.split(\" | \")[1]]}\\n   `+X[k].slice(0,7).join(\"\\n   \"));\nE\nnode $SP/strict/merge.mjs",
  "description": "Sweep mistakes over all names in four parallel parts",
  "timeout": 125000
}
```

## Claude used a tool: Bash

_2026-12-31T11:41:36.852Z_

```json
{
  "command": "SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; grep \"^ok\" $SP/strict/run.txt | cut -c1-420 | sed -E 's/ \\/ Check the state, year and company number before you pick one\\.//; s/ Private Limited/ PL/g'; echo; grep \"^ok\" $SP/strict/api.txt",
  "description": "Read the messages on searches that passed"
}
```

## Tool result

_2026-12-31T11:42:00.872Z_

```
part 1 exit 0
part 2 exit 0
part 0 exit 0
part 3 exit 0
total 6224 {"indian first a>aa":19,"indian+sector aa>a":2,"indian+sector drop last":50,"indian a>u":19,"near key, first letter+sector":25,"near key+sector":182,"indian u>oo":7,"indian+sector a>u":38,"indian i>ee":14,"indian+sector first a>aa":38,"indian+sector v>w":10,"indian+sector d>dh":16,"indian drop last":25,"near key":182,"indian y>i":10,"indian+sector i>ee":28,"indian+sector y>i":20,"indian+sector drop h":20,"near key, first letter":25,"indian+sector ya>ia":14,"indian v>w":5,"indian t>th":4,"indian+sector th>t":2,"indian drop h":10,"indian+sector u>oo":14,"indian+sector s>sh":10,"indian+sector t>th":8,"indian ya>ia":7,"indian+sector dh>d":4,"indian+sector w>v":2,"indian+sector sh>s":2,"indian ee>i":1,"old state":90,"old other ending":90,"old year":90,"old typo":90,"old typo state year":90,"old joined":90,"old filter":90,"name lower pvt ltd":424,"name other ending":424,"name status filter":424,"name+wrong year":424,"name,state,filter":424,"number wrong char":1260,"indian d>dh":8,"indian dh>d":2,"indian s>sh":5,"indian+sector ee>i":2,"number dropped char":1260,"indian w>v":1,"indian sh>s":1,"last six":60,"indian aa>a":1,"indian th>t":1,"number wrong + right name":60}

B other first | name other ending: 99 of 424
   vasundhra packaging pvt ltd -> Vasundhra Packaging Private Limited<null
   nilgirica agro india pvt ltd -> Nilgirica Agro India Private Limited<Jaldhara Healthcare Private Limited
   kaveriya electricals pvt ltd -> Kaveriya Electricals Private Limited<Orchidale Logistics Pvt Ltd
   parvatiya infra pvt ltd -> Parvatiya Infra Private Limited<null
   bluepeak infra india pvt ltd -> Bluepeak Infra India Private Limited<null
   manthan logistics ltd -> Manthan Logistics Limited<null
   yashodeep chemicals ltd -> Yashodeep Chemicals Limited<Parvatiya Healthcare Limited

B other first | name+wrong year: 53 of 424
   indrayani chemicals india 1984 -> Indrayani Chemicals India Limited<null
   yashodeep packaging 1984 -> Yashodeep Packaging Limited<null
   harbourly electricals india 1984 -> Harbourly Electricals India Limited<null
   tarangini foods 1984 -> Tarangini Foods Limited<null
   yashodeep agro 1984 -> Yashodeep Agro Limited<null
   harbourly agro india 1984 -> Harbourly Agro India Limited<null
   orchidale foods 1984 -> Orchidale Foods Limited<null

B other first | old typo: 12 of 90
   orchiale logistics -> Orchidale Logistics India Limited<Parvatiya Textiles Limited
   ragoliya steels -> Rangoliya Steels India Private Limited<null
   harourly agro -> Harbourly Agro India Limited<null
   orchdale trading -> Orchidale Trading (India) Private Limited<null
   rangoiya steels -> Rangoliya Steels India Private Limited<null
   yashodep infra -> Yashodeep Infra India Limited<null
   mantan steels -> Manthan Steels India Limited<null

B wrong first | name lower pvt ltd: 7 of 424
   aarohan infra india pvt ltd -> Aarohan Infra (India) Private Limited U81513WB1996PTC161102
   jaldhara infra india pvt ltd -> Jaldhara Infra (India) Private Limited U36166RJ1988PTC115755
   everline textiles india pvt ltd -> Everline Textiles (India) Private Limited U60933GJ1991PTC175213
   yashodeep healthcare india pvt ltd -> Yashodeep Healthcare (India) Private Limited U12678GJ2013PTC167952
   indrayani packaging india pvt ltd -> Indrayani Packaging (India) Private Limited U89691DL2001PTC106302
   orchidale steels india pvt ltd -> Orchidale Steels (India) Private Limited U54312TN2010PTC179460
   udayan agro india ltd -> Udayan Agro (India) Limited U71287TN1999PLC160554

E nothing | indian i>ee: 4 of 14
   neelgeereeca
   devgeeree
   eendrayanee
   tarangeenee

E nothing | indian u>oo: 1 of 7
   oodayan

E nothing | indian+sector i>ee: 8 of 28
   neelgeereeca foods
   devgeeree chemicals
   eendrayanee steels
   neelgeereeca electricals
   tarangeenee chemicals
   devgeeree logistics
   eendrayanee logistics
```

## Tool result

_2026-12-31T11:42:01.331Z_

```
<persisted-output>
Output too large (72.6KB). Full output saved to: C:\Users\polsu\.claude\projects\d--File-Share\f072a273-4657-4155-8c6a-0d4b29e5edde\tool-results\bbn4wsrmm.txt

Preview (first 2KB):
ok 1 "vasubdhra chemicals" [!Vasundhra Chemicals] ok 5 | misspelling/name: Vasundhra Chemicals PL, Delhi 2019 | Showing results for “Vasundhra Chemicals” / No company matches “vasubdhra chemicals” as typed. | 
ok 1 "kaveriya trafing" [!Kaveriya Trading] ok 6 | misspelling/name: Kaveriya Trading PL, Karnataka 1985 | Showing results for “Kaveriya Trading” / No company matches “kaveriya trafing” as typed. | 
ok 1 "manthan logostics" [!Manthan Logistics] ok 7 | misspelling/name: Manthan Logistics Limited, Kerala 2018 | Showing results for “Manthan Logistics” / No company matches “manthan logostics” as typed. | 
ok 1 "yashodeep agto" [!Yashodeep Agro] ok 5 | misspelling/name: Yashodeep Agro Limited, Tamil Nadu 2012 | Showing results for “Yashodeep Agro” / No company matches “yashodeep agto” as typed. | 
ok 1 "yashodeep agri" [!Yashodeep Agro] ok 5 | misspelling/name: Yashodeep Agro Limited, Tamil Nadu 2012 | Showing results for “Yashodeep Agro” / No company matches “yashodeep agri” as typed. | 
ok 1 "udayan healthcsre" [!Udayan Healthcare] ok 5 | misspelling/name: Udayan Healthcare Limited, Delhi 2015 | Showing results for “Udayan Healthcare” / No company matches “udayan healthcsre” as typed. Some of these companies used this name before. | 
ok 1 "girnar stwels" [!Girnar Steels] ok 4 | misspelling/name: Girnar Steels Limited, Rajasthan 2020 | Showing results for “Girnar Steels” / No company matches “girnar stwels” as typed. | 
ok 1 "quillon pavkaging" [!Quillon Packaging] ok 3 | misspelling/name: Quillon Packaging PL, Maharashtra 1996 | Showing results for “Quillon Packaging” / No company matches “quillon pavkaging” as typed. Some of these companies used this name before. | 
ok 1 "chandika textilws" [!Chandika Textiles] ok 5 | misspelling/name: Chandika Textiles PL, Karnataka 2018 | Showing results for “Chandika Textiles” / No company matches “chandika textilws” as typed. | 
...
</persisted-output>
```

## Claude

_2026-12-31T11:42:10.868Z_

The sweep of 6,224 variations found few failures. The full output was cut off, so I'm reading the messages for the groups where the wording matters most.

## Claude used a tool: Bash

_2026-12-31T11:42:12.784Z_

```json
{
  "command": "SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; F='s/ \\/ Check the state, year and company number before you pick one\\.//; s/ Private Limited/ PL/g; s/name_without_legal_form/same/; s/misspelling/miss/; s/Showing results for/SRF/; s/No company matches “[^”]*” as typed\\./NCM/; s/^ok //'\ngrep -E \"^ok [467] |^ok 3 \" $SP/strict/run.txt | sed -E \"$F\" | cut -c1-330 | head -c 27000",
  "description": "Read messages for word order, old names, states and odd input"
}
```

## Claude used a tool: Bash

_2026-12-31T11:42:15.176Z_

```json
{
  "command": "SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; F='s/ Private Limited/ PL/g; s/misspelling/miss/; s/^ok //'\ngrep -E \"^ok 7 \" $SP/strict/run.txt | sed -E \"$F\" | cut -c1-260\necho; grep -E \"^ok [12] \" $SP/strict/run.txt | grep -v \"Showing results for\" | sed -E \"$F\" | cut -c1-260\necho; grep -E \"^ok [12] \" $SP/strict/run.txt | grep \"Showing results for\" | sed -E 's/^ok ([12]) (\"[^\"]*\").*\\| (Showing results for “[^”]*”).*/\\2 \\3/; s/Showing results for/=>/'\necho; grep \"^ok\" $SP/strict/api.txt",
  "description": "Read messages for typos, odd input and the API"
}
```

## Tool result

_2026-12-31T11:42:15.434Z_

```
3 "chemicals vasundhra" [Vasundhra Chemicals] ok 5 | partial/name: Vasundhra Chemicals PL, Delhi 2019 |  | 
3 "trading kaveriya" [Kaveriya Trading] ok 6 | partial/name: Kaveriya Trading PL, Karnataka 1985 |  | 
3 "agro yashodeep" [Yashodeep Agro] ok 7 | partial/name: Yashodeep Agro Limited, Tamil Nadu 2012 |  | 
3 "steels westbrooke" [Westbrooke Steels] ok 5 | partial/name: Westbrooke Steels Limited, Karnataka 2008 |  | 
3 "limited udayan healthcare" [Udayan Healthcare@ltd] ok 5 | partial/name: Udayan Healthcare Limited, Delhi 2015 |  | 
3 "india kaveriya trading" [Kaveriya Trading India] ok 1 | partial/name: Kaveriya Trading India PL, Tamil Nadu 2003 |  | 
3 "vasundhra chem" [Vasundhra Chemicals] ok 5 | partial/name: Vasundhra Chemicals PL, Delhi 2019 |  | 
3 "chem vasundhra" [Vasundhra Chemicals] ok 5 | partial/name: Vasundhra Chemicals PL, Delhi 2019 |  | 
3 "kaveriya elec" [Kaveriya Electricals] ok 3 | partial/name: Kaveriya Electricals Limited, Tamil Nadu 2024 |  | 
3 "zephyrus electric" [Zephyrus Electricals] ok 4 | partial/name: Zephyrus Electricals Limited, Tamil Nadu 2009 |  | 
3 "girnar infra ltd" [Girnar Infra] ok 3 | different_legal_form/name: Girnar Infra PL, Kerala 2012 | No company has this exact name / Showing the same name with a different legal form. | 
3 "manthan logistics co." [Manthan Logistics] ok 7 | same/name: Manthan Logistics Limited, Kerala 2018 | 6 companies are called “manthan logistics”, with different endings | Left out “co.”.
3 "manthan logistics & co" [Manthan Logistics] ok 7 | same/name: Manthan Logistics Limited, Kerala 2018 | 6 companies are called “manthan logistics”, with different endings | Left out “co”.
3 "manthan logistics co ltd" [Manthan Logistics] ok 7 | exact_name/name: Manthan Logistics Limited, Kerala 2018 |  | Left out “co”.
3 "manthan logistics co. ltd." [Manthan Logistics] ok 7 | exact_name/name: Manthan Logistics Limited, Kerala 2018 |  | Left out “co.”.
3 "manthan logistics company pvt ltd" [Manthan Logistics@pvt] ok 7 | exact_name/name: Manthan Logistics PL, Karnataka 1994 | 5 companies have this exact name | Left out “company”.
3 "manthan logistics company limited" [Manthan Logistics] ok 7 | exact_name/name: Manthan Logistics Limited, Kerala 2018 |  | Left out “company”.
3 "m/s. kaveriya trading co" [Kaveriya Trading] ok 6 | same/name: Kaveriya Trading PL, Karnataka 1985 | 5 companies have this exact name | Left out “m/s.”, “co”.
3 "M/S KAVERIYA TRADING PVT. LTD." [Kaveriya Trading@pvt] ok 6 | exact_name/name: Kaveriya Trading PL, Karnataka 1985 | 5 companies have this exact name | 
3 "M/s.Kaveriya Trading" [Kaveriya Trading] ok 6 | same/name: Kaveriya Trading PL, Karnataka 1985 | 5 companies have this exact name | 
3 "M/s: Udayan Packaging" [Udayan Packaging] ok 4 | same/name: Udayan Packaging Limited, Rajasthan 1991 | 4 companies are called “M/s: Udayan Packaging”, with different endings | 
3 "ms udayan packaging" [Udayan Packaging] ok 4 | same/name: Udayan Packaging Limited, Rajasthan 1991 | 4 companies are called “udayan packaging”, with different endings | Left out “ms”.
3 "m s udayan packaging" [Udayan Packaging] ok 4 | miss/name: Udayan Packaging Limited, Rajasthan 1991 | SRF “Udayan Packaging” / NCM | 
3 "harbourly food" [Harbourly Foods] ok 3 | partial/name: Harbourly Foods PL, Maharashtra 2020 |  | 
3 "tarangini food" [Tarangini Foods] ok 2 | partial/name: Tarangini Foods Limited, Kerala 2024 |  | 
3 "chandika textile" [Chandika Textiles] ok 5 | partial/name: Chandika Textiles PL, Karnataka 2018 |  | 
3 "quillon chemical" [Quillon Chemicals] ok 3 | partial/name: Quillon Chemicals PL, Rajasthan 2016 |  | 
3 "quillon chemicals pvt. limited" [Quillon Chemicals@pvt] ok 3 | exact_name/name: Quillon Chemicals PL, Rajasthan 2016 | 3 companies have this exact name | 
3 "quillon chemicals p ltd" [Quillon Chemicals@pvt] ok 3 | exact_name/name: Quillon Chemicals PL, Rajasthan 2016 | 3 companies have this exact name | 
3 "quillon chemicals (p) limited" [Quillon Chemicals@pvt] ok 3 | exact_name/name: Quillon Chemicals PL, Rajasthan 2016 | 3 companies have this exact name | 
3 "quillon chemicals pvt" [Quillon Chemicals@pvt] ok 3 | exact_name/name: Quillon Chemicals PL, Rajasthan 2016 | 3 companies have this exact name | 
3 "quillon chemicals private" [Quillon Chemicals@pvt] ok 3 | exact_name/name: Quillon Chemicals PL, Rajasthan 2016 | 3 companies have this exact name | 
3 "quillon pack" [Quillon Packaging] ok 3 | partial/name: Quillon Packaging PL, Maharashtra 1996 |  | 
3 "orchidale soft" [Orchidale Software] ok 3 | partial/name: Orchidale Software PL, Uttar Pradesh 1998 |  | 
3 "udayan health" [Udayan Healthcare] ok 5 | partial/name: Udayan Healthcare Limited, Delhi 2015 |  | 
3 "udayan healthcares" [!Udayan Healthcare] ok 5 | miss/name: Udayan Healthcare Limited, Delhi 2015 | SRF “Udayan Healthcare” / NCM Some of these companies used this name before. | 
3 "orchidale infrastructure pvt ltd" [!Orchidale Infra@pvt] ok 3 | miss/name: Orchidale Infra PL, Delhi 1994 | SRF “Orchidale Infra PL” / NCM | 
3 "vasundhra steel india" [Vasundhra Steels India] ok 2 | partial/name: Vasundhra Steels India PL, Rajasthan 2016 |  | 
3 "vasundhra steels (india)" [Vasundhra Steels India] ok 2 | same/name: Vasundhra Steels India PL, Rajasthan 2016 | 2 companies have this exact name | 
3 "vasundhra chemicals ltd company" [Vasundhra Chemicals] ok 5 | different_legal_form/name: Vasundhra Chemicals PL, Delhi 2019 | No company has this exact name / Showing the same name with a different legal form. | Left out “company”.
4 "evrline fods" [!Everline Foods] ok 1 | miss/oldName: Quillon Agro India PL <Everline Foods Pvt Ltd>, West Bengal 1991 | SRF “Everline Foods” / NCM “Everline Foods” is an old name. | 
4 "everlin foods" [Everline Foods] ok 1 | partial/oldName: Quillon Agro India PL <Everline Foods Pvt Ltd>, West Bengal 1991 |  | 
4 "ever line foods" [!Everline Foods] ok 1 | miss/oldName: Quillon Agro India PL <Everline Foods Pvt Ltd>, West Bengal 1991 | SRF “Everline Foods” / NCM “Everline Foods” is an old name. | 
4 "everlinefood" [!Everline Foods] ok 1 | miss/oldName: Quillon Agro India PL <Everline Foods Pvt Ltd>, West Bengal 1991 | SRF “Everline Foods” / NCM “Everline Foods” is an old name. | 
4 "everline foods 1991" [Everline Foods@West Bengal@1991] ok 1 | exact_old_name/oldName: Quillon Agro India PL <Everline Foods Pvt Ltd>, West Bengal 1991 | This is an old name of 1 company / No company has this exact name today. | You typed 1991, and all of these were registered that year.
4 "everline food west bengal" [Everline Foods@West Bengal] ok 1 | partial/oldName: Quillon Agro India PL <Everline Foods Pvt Ltd>, West Bengal 1991 |  | You typed West Bengal, so only companies there are listed.
4 "everline foods wb" [Everline Foods@West Bengal] ok 1 | exact_old_name/oldName: Quillon Agro India PL <Everline Foods Pvt Ltd>, West Bengal 1991 | This is an old name of 1 company / No company has this exact name today. | You typed West Bengal, so only companies there are listed.
4 "evrline foods west bengal 1991" [!Everline Foods@West Bengal@1991] ok 1 | miss/oldName: Quillon Agro India PL <Everline Foods Pvt Ltd>, West Bengal 1991 | SRF “Everline Foods” / NCM “Everline Foods” is an old name. | You typed West Bengal, so only companies there are listed. You typed 1991, and all of these were regis
4 "rangolia steels" [!~Rangoliya Steels] ok 4 | miss/name: Rangoliya Steels India PL, Gujarat 2023 | SRF “Rangoliya Steels” / NCM Some of these companies used this name before. | 
4 "rangoliyasteels" [!~Rangoliya Steels] ok 4 | miss/oldName: Bluepeak Packaging India PL <Rangoliya Steels PL>, Gujarat 1988 | SRF “Rangoliya Steels” / NCM Some of these companies used this name before. | 
4 "rangoliya steels gujarat" [~Rangoliya Steels@Gujarat] ok 4 | exact_old_name/oldName: Bluepeak Packaging India PL <Rangoliya Steels PL>, Gujarat 1988 | This is an old name of 3 companies / No company has this exact name today. | You typed Gujarat, so companies there come first. Other states are listed below them.
4 "rangoliya steels 1988" [~Rangoliya Steels@1988] ok 4 | exact_old_name/oldName: Bluepeak Packaging India PL <Rangoliya Steels PL>, Gujarat 1988 | This is an old name of 3 companies / No company has this exact name today. | You typed 1988, so companies registered that year come first. Other years are listed below them.
4 "rangoli steel gujrat" [~Rangoliya Steels@Gujarat] ok 4 | partial/name: Rangoliya Steels India PL, Gujarat 2023 |  | You typed Gujarat, so companies there come first. Other states are listed below them.
4 "nilgirica logistic" [Nilgirica Logistics] ok 1 | partial/oldName: Falconry Agro India PL <Nilgirica Logistics PL>, Delhi 2019 |  | 
4 "nilgirika logistics" [!Nilgirica Logistics] ok 1 | miss/oldName: Falconry Agro India PL <Nilgirica Logistics PL>, Delhi 2019 | SRF “Nilgirica Logistics” / NCM “Nilgirica Logistics” is an old name. | 
4 "nilgiricalogistics" [!Nilgirica Logistics] ok 1 | miss/oldName: Falconry Agro India PL <Nilgirica Logistics PL>, Delhi 2019 | SRF “Nilgirica Logistics” / NCM “Nilgirica Logistics” is an old name. | 
4 "manthan steel" [~Manthan Steels] ok 2 | partial/name: Manthan Steels India Limited, Karnataka 2021 |  | 
4 "mantan steels" [!~Manthan Steels] ok 2 | miss/name: Manthan Steels India Limited, Karnataka 2021 | SRF “Manthan Steels” / NCM Some of these companies used this name before. | 
4 "manthan steels tamil nadu" [~Manthan Steels@Tamil Nadu] ok 2 | exact_old_name/oldName: Everline Healthcare PL <Manthan Steels Pvt Ltd>, Tamil Nadu 2009 | This is an old name of 1 company / No company has this exact name today. | You typed Tamil Nadu, so companies there come first. Other states are listed below them.
4 "manthan steels tn 2009" [~Manthan Steels@Tamil Nadu@2009] ok 2 | exact_old_name/oldName: Everline Healthcare PL <Manthan Steels Pvt Ltd>, Tamil Nadu 2009 | This is an old name of 1 company / No company has this exact name today. | You typed Tamil Nadu, so companies there come first. Other states are listed below them. Compani
4 "manthansteels 2009" [!~Manthan Steels@2009] ok 2 | miss/oldName: Everline Healthcare PL <Manthan Steels Pvt Ltd>, Tamil Nadu 2009 | SRF “Manthan Steels” / NCM Some of these companies used this name before. | You typed 2009, so companies registered that year come first. Other years are listed below them.
4 "parvatiya logistcs" [!Parvatiya Logistics] ok 1 | miss/oldName: Aarohan Steels PL <Parvatiya Logistics Pvt Ltd>, Uttar Pradesh 1993 | SRF “Parvatiya Logistics” / NCM “Parvatiya Logistics” is an old name. | 
4 "parwatiya logistics up" [!Parvatiya Logistics@Uttar Pradesh] ok 1 | miss/oldName: Aarohan Steels PL <Parvatiya Logistics Pvt Ltd>, Uttar Pradesh 1993 | SRF “Parvatiya Logistics” / NCM “Parvatiya Logistics” is an old name. | You typed Uttar Pradesh, so only companies there are listed.
4 "parvatiya logistics 1993" [Parvatiya Logistics@1993] ok 1 | exact_old_name/oldName: Aarohan Steels PL <Parvatiya Logistics Pvt Ltd>, Uttar Pradesh 1993 | This is an old name of 1 company / No company has this exact name today. | You typed 1993, and all of these were registered that year.
4 "vasundra trading" [!Vasundhra Trading] ok 1 | miss/oldName: Chandika Infra PL <Vasundhra Trading PL>, Uttar Pradesh 1986 | SRF “Vasundhra Trading” / NCM “Vasundhra Trading” is an old name. | 
4 "vasundhratrading" [!Vasundhra Trading] ok 1 | miss/oldName: Chandika Infra PL <Vasundhra Trading PL>, Uttar Pradesh 1986 | SRF “Vasundhra Trading” / NCM “Vasundhra Trading” is an old name. | 
4 "vasundhra trading uttarpradesh" [Vasundhra Trading@Uttar Pradesh] ok 1 | exact_old_name/oldName: Chandika Infra PL <Vasundhra Trading PL>, Uttar Pradesh 1986 | This is an old name of 1 company / No company has this exact name today. | You typed Uttar Pradesh, so only companies there are listed.
4 "vasundhra trading 1986" [Vasundhra Trading@1986] ok 1 | exact_old_name/oldName: Chandika Infra PL <Vasundhra Trading PL>, Uttar Pradesh 1986 | This is an old name of 1 company / No company has this exact name today. | You typed 1986, and all of these were registered that year.
4 "yashodip infra" [!~Yashodeep Infra] ok 2 | miss/name: Yashodeep Infra India Limited, Delhi 2012 | SRF “Yashodeep Infra” / NCM Some of these companies used this name before. | 
4 "yashodeep infra gujarat 2008" [~Yashodeep Infra@Gujarat@2008] ok 2 | exact_old_name/oldName: Devgiri Healthcare India Limited <Yashodeep Infra Limited>, Gujarat 2008 | This is an old name of 1 company / No company has this exact name today. | You typed Gujarat, so companies there come first. Other states are listed below them
4 "yashodeep logistic up" [Yashodeep Logistics@Uttar Pradesh] ok 1 | partial/oldName: Jaldhara Healthcare PL <Yashodeep Logistics Pvt Ltd>, Uttar Pradesh 1990 |  | You typed Uttar Pradesh, so only companies there are listed.
4 "yashodeeplogistics" [!Yashodeep Logistics] ok 1 | miss/oldName: Jaldhara Healthcare PL <Yashodeep Logistics Pvt Ltd>, Uttar Pradesh 1990 | SRF “Yashodeep Logistics” / NCM “Yashodeep Logistics” is an old name. | 
4 "harborly infra" [!Harbourly Infra] ok 1 | miss/oldName: Nilgirica Textiles Limited <Harbourly Infra Limited>, Delhi 1996 | SRF “Harbourly Infra” / NCM “Harbourly Infra” is an old name. | 
4 "harbourly packagin" [Harbourly Packaging] ok 1 | partial/oldName: Kaveriya Steels PL <Harbourly Packaging PL>, Uttar Pradesh 2007 |  | 
4 "harbourlypackaging" [!Harbourly Packaging] ok 1 | miss/oldName: Kaveriya Steels PL <Harbourly Packaging PL>, Uttar Pradesh 2007 | SRF “Harbourly Packaging” / NCM “Harbourly Packaging” is an old name. | 
4 "falconry electrical" [Falconry Electricals] ok 1 | partial/oldName: Quillon Logistics PL <Falconry Electricals PL>, Uttar Pradesh 2003 |  | 
4 "falcon electricals" [Falconry Electricals] ok 1 | partial/oldName: Quillon Logistics PL <Falconry Electricals PL>, Uttar Pradesh 2003 |  | 
4 "girnar food" [~Girnar Foods] ok 2 | partial/name: Girnar Foods India PL, Telangana 2003 |  | 
4 "orchidale tradng" [!~Orchidale Trading] ok 2 | miss/name: Orchidale Trading (India) PL, Maharashtra 1999 | SRF “Orchidale Trading” / NCM Some of these companies used this name before. | 
4 "orchidaletrading" [!~Orchidale Trading] ok 2 | miss/oldName: Udayan Chemicals India PL <Orchidale Trading PL>, Telangana 2009 | SRF “Orchidale Trading” / NCM Some of these companies used this name before. | 
4 "sahyadri infra 2023" [~Sahyadriya Infra@2023] ok 3 | partial/oldName: Yashodeep Chemicals PL <Sahyadriya Infra PL>, Rajasthan 2023 |  | You typed 2023, so companies registered that year come first. Other years are listed below them.
4 "sahyadriya software maharashtra 2006" [Sahyadriya Software@Maharashtra@2006] ok 1 | exact_old_name/oldName: Orchidale Steels India PL <Sahyadriya Software PL>, Maharashtra 2006 | This is an old name of 1 company / No company has this exact name today. | You typed Maharashtra, so only companies there are listed. You typed 2006
4 "sahyadri softwares" [!Sahyadriya Software] ok 1 | miss/oldName: Orchidale Steels India PL <Sahyadriya Software PL>, Maharashtra 2006 | SRF “Sahyadriya Software” / NCM “Sahyadriya Software” is an old name. | 
4 "quilon foods" [!Quillon Foods] ok 1 | miss/oldName: Indrayani Foods PL <Quillon Foods PL>, Uttar Pradesh 1990 | SRF “Quillon Foods” / NCM “Quillon Foods” is an old name. | 
4 "rangoliya packaging 1995" [Rangoliya Packaging@1995] ok 1 | exact_old_name/oldName: Yashodeep Agro India PL <Rangoliya Packaging PL>, West Bengal 1995 | This is an old name of 1 company / No company has this exact name today. | You typed 1995, and all of these were registered that year.
4 "udayan electrical ltd" [Udayan Electricals] ok 5 | partial/name: Udayan Electricals PL, Uttar Pradesh 1985 |  | 
4 "devgiri electricals maharashtra" [Devgiri Electricals@Maharashtra] ok 2 | exact_old_name/oldName: Zephyrus Trading India PL <Devgiri Electricals PL>, Maharashtra 2003 | 1 company has this name today / 1 company used to have this name. | You typed Maharashtra, so companies there come first. Other states are listed below them.
6 "vasundhra chemicals delhi 2019" [Vasundhra Chemicals@Delhi@2019] ok 5 | same/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name | You typed Delhi, so companies there come first. Other states are listed below them. Companies registered in 2019 come first in each group.
6 "vasundhra chemicals 2019 delhi" [Vasundhra Chemicals@Delhi@2019] ok 5 | same/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name | You typed Delhi, so companies there come first. Other states are listed below them. Companies registered in 2019 come first in each group.
6 "2019 vasundhra chemicals" [Vasundhra Chemicals@2019] ok 5 | same/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name | Left out “2019”.
6 "vasundhra chemicals dl" [Vasundhra Chemicals@Delhi] ok 5 | same/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name | You typed Delhi, so companies there come first. Other states are listed below them.
6 "vasundhra chemicals tamilnadu" [Vasundhra Chemicals@Tamil Nadu] ok 5 | same/name: Vasundhra Chemicals PL, Tamil Nadu 2005 | 5 companies have this exact name | You typed Tamil Nadu, so companies there come first. Other states are listed below them.
6 "vasundhra chemicals tamil nadu 2005" [Vasundhra Chemicals@Tamil Nadu@2005] ok 5 | same/name: Vasundhra Chemicals PL, Tamil Nadu 2005 | 5 companies have this exact name | You typed Tamil Nadu, so companies there come first. Other states are listed below them. Companies registered in 2005 come first in each group.
6 "vasundhra chemicals (kerala)" [Vasundhra Chemicals@Kerala] ok 5 | same/name: Vasundhra Chemicals PL, Kerala 2007 | 5 companies have this exact name | You typed Kerala, so companies there come first. Other states are listed below them.
6 "vasundhra chemicals - karnataka" [Vasundhra Chemicals@Karnataka] ok 5 | same/name: Vasundhra Chemicals PL, Karnataka 1990 | 5 companies have this exact name | You typed Karnataka, so companies there come first. Other states are listed below them.
6 "vasundhra chemicals karnatka" [Vasundhra Chemicals@Karnataka] ok 5 | same/name: Vasundhra Chemicals PL, Karnataka 1990 | 5 companies have this exact name | You typed Karnataka, so companies there come first. Other states are listed below them.
6 "vasundhra chemicals keral" [Vasundhra Chemicals@Kerala] ok 5 | same/name: Vasundhra Chemicals PL, Kerala 2007 | 5 companies have this exact name | You typed Kerala, so companies there come first. Other states are listed below them.
6 "vasundhra chemicals kerela" [Vasundhra Chemicals@Kerala] ok 5 | same/name: Vasundhra Chemicals PL, Kerala 2007 | 5 companies have this exact name | You typed Kerala, so companies there come first. Other states are listed below them.
6 "vasundhra chemicals telengana" [Vasundhra Chemicals@Telangana] ok 5 | same/name: Vasundhra Chemicals PL, Telangana 2022 | 5 companies have this exact name | You typed Telangana, so companies there come first. Other states are listed below them.
6 "yashodeep packaging gujrat" [Yashodeep Packaging@Gujarat] ok 3 | same/name: Yashodeep Packaging Limited, Gujarat 2012 | 3 companies are called “yashodeep packaging”, with different endings | You typed Gujarat, so companies there come first. Other states are listed below them.
6 "yashodeep agro rajsthan" [Yashodeep Agro@Rajasthan] ok 7 | same/name: Yashodeep Agro PL, Rajasthan 1997 | 5 companies are called “yashodeep agro”, with different endings | You typed Rajasthan, so companies there come first. Other states are listed below them.
6 "yashodeep agro rajasthan 1997" [Yashodeep Agro@Rajasthan@1997] ok 7 | same/name: Yashodeep Agro PL, Rajasthan 1997 | 5 companies are called “yashodeep agro”, with different endings | You typed Rajasthan, so companies there come first. Other states are listed below them. Companies registered in 1997 come first in each grou
6 "yashodeep agro (1997)" [Yashodeep Agro@1997] ok 7 | same/name: Yashodeep Agro PL, Rajasthan 1997 | 5 companies are called “yashodeep agro”, with different endings | You typed 1997, so companies registered that year come first. Other years are listed below them.
6 "chandika textiles west bangal" [Chandika Textiles@West Bengal] ok 5 | same/name: Chandika Textiles PL, West Bengal 1998 | 3 companies have this exact name | You typed West Bengal, so companies there come first. Other states are listed below them.
6 "chandika textiles u.p." [Chandika Textiles@Uttar Pradesh] ok 5 | same/name: Chandika Textiles PL, Uttar Pradesh 2023 | 3 companies have this exact name | You typed Uttar Pradesh, so companies there come first. Other states are listed below them.
6 "delhi vasundhra chemicals" [Vasundhra Chemicals@Delhi] ok 5 | same/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name | You typed Delhi, so companies there come first. Other states are listed below them.
6 "kerala vasundhra" [~Vasundhra@Kerala] ok 37 | partial/name: Vasundhra Chemicals PL, Kerala 2007 |  | You typed Kerala, so companies there come first. Other states are listed below them.
6 "vasundhra kerala" [~Vasundhra@Kerala] ok 37 | partial/name: Vasundhra Chemicals PL, Kerala 2007 |  | You typed Kerala, so companies there come first. Other states are listed below them.
6 "vasundhra kerala 2007" [~Vasundhra@Kerala@2007] ok 37 | partial/name: Vasundhra Chemicals PL, Kerala 2007 |  | You typed Kerala, so companies there come first. Other states are listed below them. Companies registered in 2007 come first in each group.
6 "vasundhra 1990" [~Vasundhra@1990] ok 37 | partial/name: Vasundhra Chemicals PL, Karnataka 1990 |  | You typed 1990, so companies registered that year come first. Other years are listed below them.
6 "wasundhra kerala" [!~Vasundhra@Kerala] ok 37 | miss/name: Vasundhra Chemicals PL, Kerala 2007 | SRF “Vasundhra” / NCM Some of these companies used this name before. | You typed Kerala, so companies there come first. Other states are listed below them.
6 "vasunmdr kerala" [!~Vasundhra@Kerala] ok 37 | miss/name: Vasundhra Chemicals PL, Kerala 2007 | SRF “Vasundhra” / NCM Some of these companies used this name before. | You typed Kerala, so companies there come first. Other states are listed below them.
6 "chsdik 1998" [!~Chandika@1998] ok 20 | miss/name: Chandika Textiles PL, West Bengal 1998 | SRF “Chandika” / NCM | You typed 1998, so companies registered that year come first. Other years are listed below them.
6 "chemicals kerala 2007" [~Chemicals@Kerala@2007] ok 70 | partial/name: Vasundhra Chemicals PL, Kerala 2007 |  | You typed Kerala, so companies there come first. Other states are listed below them. Companies registered in 2007 come first in each group.
7 "😀" [0] no_searchable_text 0 |  |  | 
7 "😀 Vasundhra Chemicals" [Vasundhra Chemicals] ok 5 | same/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name | 
7 "Vasundhra 🧪 Chemicals" [Vasundhra Chemicals] ok 5 | same/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name | 
7 "“Vasundhra Chemicals”" [Vasundhra Chemicals] ok 5 | same/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name | 
7 "'vasundhra chemicals'" [Vasundhra Chemicals] ok 5 | same/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name | 
7 "<script>alert(1)</script>" [0] no_match 0 |  |  | 
7 "Vasundhra+Chemicals" [Vasundhra Chemicals] ok 5 | same/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name | 
7 "vasundhra_chemicals" [Vasundhra Chemicals] ok 5 | same/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name | 
7 "vasundhra/chemicals" [Vasundhra Chemicals] ok 5 | same/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name | 
7 "' OR 1=1 --" [0] no_match 0 |  |  | 
7 "vasundhra*" [~Vasundhra] ok 37 | partial/name: Vasundhra Agro PL, Karnataka 2005 |  | 
7 "*" [0] no_searchable_text 0 |  |  | 
7 "???" [0] no_searchable_text 0 |  |  | 
7 "..." [0] no_searchable_text 0 |  |  | 
7 "-" [0] no_searchable_text 0 |  |  | 
7 "9876543210" [0] no_match 0 |  |  | 
7 "null" [0] no_match 0 |  |  | 
7 "undefined" [0] no_match 0 |  |  | 
7 "hasOwnProperty" [0] no_match 0 |  |  | 
7 "(((((" [0] no_searchable_text 0 |  |  | 
7 "\\\\" [0] no_searchable_text 0 |  |  | 
7 "ＶＡＳＵＮＤＨＲＡ　ＣＨＥＭＩＣＡＬＳ" [Vasundhra Chemicals] ok 5 | same/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name | 
7 "Vasúndhrá Chemicals" [Vasundhra Chemicals] ok 5 | same/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name | 
7 "https://company-search-ten-zeta.vercel.app/company/U24354DL2019PTC133291" [#U24354DL2019PTC133291] ok 1 | exact_number/companyNumber: Vasundhra Chemicals PL, Delhi 2019 | We couldn’t confirm the name / This company has the number you typed, but the rest of the text doesn’t include its name. | 
7 "the company" [0] too_general 0 |  |  |
```

## Tool result

_2026-12-31T11:42:16.238Z_

```
7 "😀" [0] no_searchable_text 0 |  |  | 
7 "😀 Vasundhra Chemicals" [Vasundhra Chemicals] ok 5 | name_without_legal_form/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name / Check the state, year and company number before you pick one. | 
7 "Vasundhra 🧪 Chemicals" [Vasundhra Chemicals] ok 5 | name_without_legal_form/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name / Check the state, year and company number before you pick one. | 
7 "“Vasundhra Chemicals”" [Vasundhra Chemicals] ok 5 | name_without_legal_form/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name / Check the state, year and company number before you pick one. | 
7 "'vasundhra chemicals'" [Vasundhra Chemicals] ok 5 | name_without_legal_form/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name / Check the state, year and company number before you pick one. | 
7 "<script>alert(1)</script>" [0] no_match 0 |  |  | 
7 "Vasundhra+Chemicals" [Vasundhra Chemicals] ok 5 | name_without_legal_form/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name / Check the state, year and company number before you pick one. | 
7 "vasundhra_chemicals" [Vasundhra Chemicals] ok 5 | name_without_legal_form/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name / Check the state, year and company number before you pick one. | 
7 "vasundhra/chemicals" [Vasundhra Chemicals] ok 5 | name_without_legal_form/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name / Check the state, year and company number before you pick one. | 
7 "' OR 1=1 --" [0] no_match 0 |  |  | 
7 "vasundhra*" [~Vasundhra] ok 37 | partial/name: Vasundhra Agro PL, Karnataka 2005 |  | 
7 "*" [0] no_searchable_text 0 |  |  | 
7 "???" [0] no_searchable_text 0 |  |  | 
7 "..." [0] no_searchable_text 0 |  |  | 
7 "-" [0] no_searchable_text 0 |  |  | 
7 "9876543210" [0] no_match 0 |  |  | 
7 "null" [0] no_match 0 |  |  | 
7 "undefined" [0] no_match 0 |  |  | 
7 "hasOwnProperty" [0] no_match 0 |  |  | 
7 "(((((" [0] no_searchable_text 0 |  |  | 
7 "\\\\" [0] no_searchable_text 0 |  |  | 
7 "ＶＡＳＵＮＤＨＲＡ　ＣＨＥＭＩＣＡＬＳ" [Vasundhra Chemicals] ok 5 | name_without_legal_form/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name / Check the state, year and company number before you pick one. | 
7 "Vasúndhrá Chemicals" [Vasundhra Chemicals] ok 5 | name_without_legal_form/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name / Check the state, year and company number before you pick one. | 
7 "https://company-search-ten-zeta.vercel.app/company/U24354DL2019PTC133291" [#U24354DL2019PTC133291] ok 1 | exact_number/companyNumber: Vasundhra Chemicals PL, Delhi 2019 | We couldn’t confirm the name / This company has the number you typed, but the rest o
7 "the company" [0] too_general 0 |  |  | 

1 "girnar steel" [Girnar Steels] ok 4 | partial/name: Girnar Steels Limited, Rajasthan 2020 |  | 
1 "uday packaging" [Udayan Packaging] ok 4 | partial/name: Udayan Packaging Limited, Rajasthan 1991 |  | 
1 "  vasundhra    chemicals  " [Vasundhra Chemicals] ok 5 | name_without_legal_form/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name / Check the state, year and company number before you pick one. | 
1 "vasundhra che" [Vasundhra Chemicals] ok 5 | partial/name: Vasundhra Chemicals PL, Delhi 2019 |  | 
1 "manthan log" [Manthan Logistics] ok 7 | partial/name: Manthan Logistics Limited, Kerala 2018 |  | 
1 "kaveriya tra" [Kaveriya Trading] ok 6 | partial/name: Kaveriya Trading PL, Karnataka 1985 |  | 
1 "udayan heal" [Udayan Healthcare] ok 5 | partial/name: Udayan Healthcare Limited, Delhi 2015 |  | 
1 "zephyrus elect" [Zephyrus Electricals] ok 4 | partial/name: Zephyrus Electricals Limited, Tamil Nadu 2009 |  | 
1 "parvat" [~Parvatiya] ok 35 | partial/name: Parvatiya Agro PL, West Bengal 2015 |  | 
1 "sahyad" [~Sahyadriya] ok 24 | partial/name: Sahyadriya Agro Limited, Kerala 2000 |  | 
1 "westb" [~Westbrooke] ok 25 | partial/name: Westbrooke Chemicals PL, Delhi 2019 |  | 
1 "harbo" [~Harbourly] ok 34 | partial/name: Harbourly Chemicals PL, Delhi 1987 |  | 
1 "orch" [~Orchidale] ok 31 | partial/name: Orchidale Agro PL, Maharashtra 2006 |  | 
1 "nilg" [~Nilgirica] ok 17 | partial/name: Nilgirica Agro PL, Maharashtra 2011 |  | 
1 "va" [~Vasundhra] ok 37 | partial/name: Vasundhra Agro PL, Karnataka 2005 |  | 
1 "quillon p" [~Quillon Packaging] ok 3 | partial/name: Quillon Packaging PL, Maharashtra 1996 |  | 
1 "vasundhra chemicals private limi" [Vasundhra Chemicals@pvt] ok 5 | partial/name: Vasundhra Chemicals PL, Delhi 2019 |  | 
1 "vasundhra.chemicals" [Vasundhra Chemicals] ok 5 | name_without_legal_form/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name / Check the state, year and company number before you pick one. | 
1 "vasundhra-chemicals" [Vasundhra Chemicals] ok 5 | name_without_legal_form/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name / Check the state, year and company number before you pick one. | 
1 "vasundhra,chemicals" [Vasundhra Chemicals] ok 5 | name_without_legal_form/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name / Check the state, year and company number before you pick one. | 
1 "\"Vasundhra Chemicals\"" [Vasundhra Chemicals] ok 5 | name_without_legal_form/name: Vasundhra Chemicals PL, Delhi 2019 | 5 companies have this exact name / Check the state, year and company number before you pick one. | 
1 "manthan logistics." [Manthan Logistics] ok 7 | name_without_legal_form/name: Manthan Logistics Limited, Kerala 2018 | 6 companies are called “manthan logistics.”, with different endings / Check the state, year and company number before you pick one. | 
2 "parvati trading" [Parvatiya Trading] ok 5 | partial/name: Parvatiya Trading PL, Gujarat 1987 |  | 
2 "kaveri foods" [Kaveriya Foods] ok 3 | partial/name: Kaveriya Foods Limited, Gujarat 2023 |  | 
2 "aarohan steel" [Aarohan Steels] ok 2 | partial/name: Aarohan Steels PL, Delhi 1997 |  | 
2 "chandi agro" [Chandika Agro] ok 2 | partial/name: Chandika Agro PL, Tamil Nadu 2001 |  | 
2 "sahyadri" [~Sahyadriya] ok 24 | partial/name: Sahyadriya Agro Limited, Kerala 2000 |  | 
2 "nilgiri" [~Nilgirica] ok 17 | partial/name: Nilgirica Agro PL, Maharashtra 2011 |  | 
2 "rangoli textiles" [Rangoliya Textiles] ok 5 | partial/name: Rangoliya Textiles PL, Gujarat 1999 |  | 
2 "westbrook steels" [Westbrooke Steels] ok 5 | partial/name: Westbrooke Steels Limited, Karnataka 2008 |  | 

"vasubdhra chemicals" => “Vasundhra Chemicals”
"kaveriya trafing" => “Kaveriya Trading”
"manthan logostics" => “Manthan Logistics”
"yashodeep agto" => “Yashodeep Agro”
"yashodeep agri" => “Yashodeep Agro”
"udayan healthcsre" => “Udayan Healthcare”
"girnar stwels" => “Girnar Steels”
"quillon pavkaging" => “Quillon Packaging”
"chandika textilws" => “Chandika Textiles”
"parvatiya infta" => “Parvatiya Infra”
"devgiri chemivals" => “Devgiri Chemicals”
"orchidale siftware" => “Orchidale Software”
"zephyrus elevtricals" => “Zephyrus Electricals”
"harbourly fopds" => “Harbourly Foods”
"harbourly foofs" => “Harbourly Foods”
"girnsr steels" => “Girnar Steels”
"gitnar steels" => “Girnar Steels”
"hirnar steels" => “Girnar Steels”
"idayan packaging" => “Udayan Packaging”
"udaysn packaging" => “Udayan Packaging”
"manthsn infra" => “Manthan Infra”
"nanthan infra" => “Manthan Infra”
"manyhan" => “Manthan”
"qyillon steels" => “Quillon Steels”
"wuillon steels" => “Quillon Steels”
"zephurus steels" => “Zephyrus Steels”
"xephyrus steels" => “Zephyrus Steels”
"jaldhata textiles" => “Jaldhara Textiles”
"lotusfiekd agro" => “Lotusfield Agro”
"westbrooje steels" => “Westbrooke Steels”
"manthhan logistics" => “Manthan Logistics”
"kaveriyaa trading" => “Kaveriya Trading”
"udayann healthcare" => “Udayan Healthcare”
"yashodeeep agro" => “Yashodeep Agro”
"girnarr steels" => “Girnar Steels”
"girnar foodss" => “Girnar Foods”
"devgiri aggro" => “Devgiri Agro”
"kaveriya inffra" => “Kaveriya Infra”
"vasun dhra chemicals" => “Vasundhra Chemicals”
"yasho deep agro" => “Yashodeep Agro”
"kaveriyat rading" => “Kaveriya Trading”
"girnar ste els" => “Girnar Steels”
"lotus field packaging" => “Lotusfield Packaging”
"west brooke steels" => “Westbrooke Steels”
"ever line steels" => “Everline Steels”
"sahya driya foods" => “Sahyadriya Foods”
"orchi dale foods" => “Orchidale Foods”
"udayan health care pvt ltd" => “Udayan Healthcare”
"udayanhealthcare" => “Udayan Healthcare”
"girnarsteels" => “Girnar Steels”
"chandikatextilesindia" => “Chandika Textiles India”
"devgirichemicalspvtltd" => “Devgiri Chemicals”
"udayanagro" => “Udayan Agro”
"lotusfieldagroltd" => “Lotusfield Agro”
"kaverya trad" => “Kaveriya Trading”
"vasundra chemi" => “Vasundhra Chemicals”
"mantan logis" => “Manthan Logistics”
"yashodep pack" => “Yashodeep Packaging”
"udyan health" => “Udayan Healthcare”
"girnra st" => “Girnar Steels”
"chndika text" => “Chandika Textiles”
"manthan logisitcs pvt" => “Manthan Logistics”
"wasundhra" => “Vasundhra”
"wasundhara" => “Vasundhra”
"vasundara" => “Vasundhra”
"vasundhraa" => “Vasundhra”
"vasoondhra" => “Vasundhra”
"vasundhara packaging" => “Vasundhra Packaging”
"wasundara steels" => “Vasundhra Steels”
"yashodip" => “Yashodeep”
"yasodeep" => “Yashodeep”
"yashodeepa" => “Yashodeep”
"yashodhip" => “Yashodeep”
"yashodip agro" => “Yashodeep Agro”
"yashwadeep agro" => “Yashodeep Agro”
"parwatiya" => “Parvatiya”
"parvathiya" => “Parvatiya”
"parwati" => “Parvatiya”
"parvathi" => “Parvatiya”
"parwati infra" => “Parvatiya Infra”
"parbatiya trading" => “Parvatiya Trading”
"kaweriya" => “Kaveriya”
"kaweri foods" => “Kaveriya Foods”
"kaveriyaa" => “Kaveriya”
"kawerya" => “Kaveriya”
"caveriya foods" => “Kaveriya Foods”
"jaldhaara" => “Jaldhara”
"jaldara" => “Jaldhara”
"jaladhara textiles" => “Jaldhara Textiles”
"jaldhaara textiles" => “Jaldhara Textiles”
"jal dhara textiles" => “Jaldhara Textiles”
"zaldhara" => “Jaldhara”
"devagiri" => “Devgiri”
"devgeeri" => “Devgiri”
"deogiri" => “Devgiri”
"dewgiri" => “Devgiri”
"deogiri chemicals" => “Devgiri Chemicals”
"devgiree textiles" => “Devgiri Textiles”
"dev giri textiles" => “Devgiri Textiles”
"girnaar" => “Girnar”
"geernar" => “Girnar”
"girinar steels" => “Girnar Steels”
"girnaar steel" => “Girnar Steels”
"udhayan" => “Udayan”
"udayaan" => “Udayan”
"uddayan foods" => “Udayan Foods”
"udhyan healthcare" => “Udayan Healthcare”
"aarohaan" => “Aarohan”
"arohan" => “Aarohan”
"arohan agro" => “Aarohan Agro”
"aarohun agro" => “Aarohan Agro”
"aroan agro" => “Aarohan Agro”
"aarohn" => “Aarohan”
"maanthan" => “Manthan”
"manthen" => “Manthan”
"mantan infra" => “Manthan Infra”
"maanthan infra" => “Manthan Infra”
"manthun trading" => “Manthan Trading”
"chandeeka" => “Chandika”
"chandica" => “Chandika”
"chaandika" => “Chandika”
"chandhika steels" => “Chandika Steels”
"chandikaa agro" => “Chandika Agro”
"indrayanee" => “Indrayani”
"indraayani foods" => “Indrayani Foods”
"indrayni foods" => “Indrayani Foods”
"eendrayani" => “Indrayani”
"indryani healthcare" => “Indrayani Healthcare”
"sahyadhri" => “Sahyadriya”
"sahayadri foods" => “Sahyadriya Foods”
"sayadri foods" => “Sahyadriya Foods”
"sahyadria healthcare" => “Sahyadriya Healthcare”
"shyadriya healthcare" => “Sahyadriya Healthcare”
"neelgiri" => “Nilgirica”
"neelgirica packaging" => “Nilgirica Packaging”
"nilgeerica packaging" => “Nilgirica Packaging”
"rangolia" => “Rangoliya”
"rangooliya" => “Rangoliya”
"rangolya textiles" => “Rangoliya Textiles”
"tharangini" => “Tarangini”
"tarangani" => “Tarangini”
"tarangini chemicls" => “Tarangini Chemicals”
"taranginee foods" => “Tarangini Foods”
"tarngini foods" => “Tarangini Foods”
"zephirus" => “Zephyrus”
"jephyrus electricals" => “Zephyrus Electricals”
"quilon" => “Quillon”
"kwillon steels" => “Quillon Steels”
"quilan steels" => “Quillon Steels”
"falconary logistics" => “Falconry Logistics”
"falkonry steels" => “Falconry Steels”
"harborly" => “Harbourly”
"harbourley foods" => “Harbourly Foods”
"orkidale" => “Orchidale”
"orchidel foods" => “Orchidale Foods”
"vestbrook steels" => “Westbrooke Steels”
"bluepeek foods" => “Bluepeak Foods”
"evarline logistics" => “Everline Logistics”
"lotusfeild agro" => “Lotusfield Agro”
"lotasfield agro" => “Lotusfield Agro”
"vasundhra helthcare" => “Vasundhra Healthcare”
"manthan lojistics" => “Manthan Logistics”
"chandika tekstiles" => “Chandika Textiles”
"devgiri kemicals" => “Devgiri Chemicals”
"kaveriya eletricals" => “Kaveriya Electricals”
"udayan pakaging" => “Udayan Packaging”
"zephyrus softwear" => “Zephyrus Software”

ok ?q=manthan&state=Goa want 400 got 400 That state isn't in the list. no-store
ok ?q=manthan&state=karnataka want 400 got 400 That state isn't in the list. no-store
ok ?q=manthan&state=KA want 400 got 400 That state isn't in the list. no-store
ok ?q=manthan&status=Closed want 400 got 400 That status isn't in the list. no-store
ok ?q=manthan&status=active want 400 got 400 That status isn't in the list. no-store
ok ?q=manthan&state=toString want 400 got 400 That state isn't in the list. no-store
ok ?q=manthan&state=__proto__ want 400 got 400 That state isn't in the list. no-store
ok ?q=manthan&status=constructor want 400 got 400 That status isn't in the list. no-store
ok ?q=manthan&state=Kerala&state=Delhi want 400 got 400 Send "state" only once. no-store
ok ?q=manthan&status=Active&status=Active want 400 got 400 Send "status" only once. no-store
ok ?q=manthan&limit=5&limit=6 want 400 got 400 Send "limit" only once. no-store
ok ?q=manthan&limit=-1 want 400 got 400 "limit" must be a whole number from 1 to 1000. no-store
ok ?q=manthan&limit=0 want 400 got 400 "limit" must be a whole number from 1 to 1000. no-store
ok ?q=manthan&limit=1.5 want 400 got 400 "limit" must be a whole number from 1 to 1000. no-store
ok ?q=manthan&limit=abc want 400 got 400 "limit" must be a whole number from 1 to 1000. no-store
ok ?q=manthan&limit=1e3 want 200 got 200 ok total 33 shown 33 public, max-age=60, s-maxage=3600
ok ?q=manthan&limit=0x10 want 200 got 200 ok total 33 shown 16 public, max-age=60, s-maxage=3600
ok ?q=manthan&limit=1001 want 400 got 400 "limit" must be a whole number from 1 to 1000. no-store
ok ?q=manthan&limit=99999999999999999999 want 400 got 400 "limit" must be a whole number from 1 to 1000. no-store
ok ?q=manthan&limit=Infinity want 400 got 400 "limit" must be a whole number from 1 to 1000. no-store
ok ?q=manthan&limit=NaN want 400 got 400 "limit" must be a whole number from 1 to 1000. no-store
ok ?q=manthan&limit= want 200 got 200 ok total 33 shown 20 public, max-age=60, s-maxage=3600
ok ?q=manthan&limit=1 want 200 got 200 ok total 33 shown 1 public, max-age=60, s-maxage=3600
ok ?q=manthan&limit=1000 want 200 got 200 ok total 33 shown 33 public, max-age=60, s-maxage=3600
ok ?q=manthan&page=-5 want 200 got 200 ok total 33 shown 20 public, max-age=60, s-maxage=3600
ok ?q=manthan&page=999999 want 200 got 200 ok total 33 shown 20 public, max-age=60, s-maxage=3600
ok ?q=manthan&foo=bar want 200 got 200 ok total 33 shown 20 public, max-age=60, s-maxage=3600
ok  want 400 got 400 Enter a company name or number, or choose a filter. no-store
ok ? want 400 got 400 Enter a company name or number, or choose a filter. no-store
ok ?q= want 400 got 400 Enter a company name or number, or choose a filter. no-store
ok ?q want 400 got 400 Enter a company name or number, or choose a filter. no-store
ok ?q=%20 want 400 got 400 Enter a company name or number, or choose a filter. no-store
ok ?state=&status= want 400 got 400 Enter a company name or number, or choose a filter. no-store
ok ?limit=5 want 400 got 400 Enter a company name or number, or choose a filter. no-store
ok ?q=&state=Kerala want 200 got 200 ok total 52 shown 20 public, max-age=60, s-maxage=3600
ok ?state=%20Kerala%20 want 200 got 200 ok total 52 shown 20 public, max-age=60, s-maxage=3600
ok ?state=Kerala&status=Active want 200 got 200 ok total 29 shown 20 public, max-age=60, s-maxage=3600
ok ?q=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa want 400 got 400 That search is too long. Keep it under 150 characters. no-store
ok ?q=%E0%A4%B5%E0%A4%B5%E0%A4%B5%E0%A4%B5%E0%A4%B5%E0%A4%B5%E0%A4%B5%E0% want 400 got 400 That search is too long. Keep it under 150 characters. no-store
ok ?q=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa want 200 got 200 no_match total 0 shown 0 public, max-age=60, s-maxage=3600
ok ?q=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa want 400 got 400 That search is too long. Keep it under 150 characters. no-store
ok ?q=%F0%9F%98%80%F0%9F%98%80%F0%9F%98%80%F0%9F%98%80%F0%9F%98%80%F0%9F% want 200 got 200 no_searchable_text total 0 shown 0 public, max-age=60, s-maxage=3600
ok ?q=%F0%9F%98%80%F0%9F%98%80%F0%9F%98%80%F0%9F%98%80%F0%9F%98%80%F0%9F% want 400 got 400 That search is too long. Keep it under 150 characters. no-store
ok ?q=%00 want 200 got 200 no_searchable_text total 0 shown 0 public, max-age=60, s-maxage=3600
ok ?q=%00manthan want 200 got 200 ok total 33 shown 20 public, max-age=60, s-maxage=3600
ok ?q=% want 200 got 200 no_searchable_text total 0 shown 0 public, max-age=60, s-maxage=3600
ok ?q=%E0%A4%A want 200 got 200 too_general total 0 shown 0 public, max-age=60, s-maxage=3600
ok ?q=%ZZ want 200 got 200 no_match total 0 shown 0 public, max-age=60, s-maxage=3600
ok ?q=manthan%0Alogistics want 200 got 200 ok total 7 shown 7 public, max-age=60, s-maxage=3600
ok ?q=manthan+logistics want 200 got 200 ok total 7 shown 7 public, max-age=60, s-maxage=3600
ok ?q=manthan&Q=zomato want 200 got 200 ok total 33 shown 20 public, max-age=60, s-maxage=3600
ok ?q[]=manthan want 400 got 400 Enter a company name or number, or choose a filter. no-store
ok ?q=<script>alert(1)</script> want 200 got 200 no_match total 0 shown 0 public, max-age=60, s-maxage=3600
ok ?q=Vasundhra+Chemicals&state=Kerala want 200 got 200 ok total 1 shown 1 public, max-age=60, s-maxage=3600
ok ?q=Vasundhra+Chemicals+Delhi&state=Kerala want 200 got 200 ok total 1 shown 1 public, max-age=60, s-maxage=3600
ok ?q=vasunmdr&state=Kerala&status=Active want 200 got 200 ok total 3 shown 3 public, max-age=60, s-maxage=3600
ok ?q=U24354DL2019PTC133291&state=Kerala want 200 got 200 filtered_out total 0 shown 0 public, max-age=60, s-maxage=3600
ok ?q=v&state=Kerala want 200 got 200 ok total 5 shown 5 public, max-age=60, s-maxage=3600
```

## Claude

_2026-12-31T11:42:43.403Z_

The typed searches hold up well. A few results need a closer look: "…, Uttar Pradesh, India", "New Delhi", and short second words with a typo. I'll write their expected answers first too.

## Claude used a tool: Bash

_2026-12-31T11:43:05.406Z_

```json
{
  "command": "SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; cd \"/d/File Share\"\ncat > $SP/strict/probe.mts <<'E'\nimport {readFileSync} from \"node:fs\";const N=\"file:///D:/File%20Share/\";const part=process.argv[2];\nconst L=readFileSync(\"companies.csv\",\"utf8\").trim().split(/\\r?\\n/).slice(1).map(l=>{const[n,name,old,state,date,status]=l.split(\",\") as string[];return{n:n!,name:name!,old:old!,state:state!,year:date!.slice(0,4),status:status!}});\nconst base=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,\" \").trim().replace(/( (private|pvt))? (limited|ltd)$/,\"\");\nconst has=(b:string)=>L.filter(c=>[c.name,c.old].some(x=>x&&b.split(\" \").every(w=>base(x).split(\" \").includes(w))));const cur=(b:string)=>L.filter(c=>base(c.name)===b);\ntype P=[string,string,any,any?];const X:P[]=[];// label, typed, expected {first:set, all:set}\nconst uniq=[...new Set(L.map(c=>base(c.name)))];\nif(part===\"0\"){ // \"<name>, State, India\": the company in that state with that name must come first\n for(const c of L.filter(c=>!base(c.name).endsWith(\" india\")))X.push([\"address, India\",`${c.name.replace(/ (Private )?Limited$/,\"\")}, ${c.state}, India`,{first:cur(base(c.name)).filter(o=>o.state===c.state),all:cur(base(c.name))}]);\n for(const c of L.filter(c=>c.state===\"Delhi\"))X.push([\"New Delhi\",`${base(c.name)} new delhi`,{first:cur(base(c.name)).filter(o=>o.state===\"Delhi\"),all:cur(base(c.name))}]);\n for(const c of L.filter((c,i)=>!base(c.name).endsWith(\" india\")&&i%6===0))X.push([\"full name, State, India\",`${c.name}, ${c.state}, India`,{first:cur(base(c.name)).filter(o=>o.state===c.state),all:cur(base(c.name))}]);\n}else if(part===\"1\"){ // a slip in the second word: every company holding both words is wanted\n const sw=(w:string,k:string)=>k===\"swap\"?w.slice(0,-2)+w.at(-1)+w.at(-2):k===\"drop\"?w.slice(0,2)+w.slice(3):w.slice(0,2)+({r:\"t\",o:\"i\",f:\"g\",e:\"r\",x:\"c\",g:\"h\",a:\"s\",l:\"k\",c:\"v\",d:\"s\"} as any)[w[2]!]+w.slice(3);\n for(const b of uniq.filter(b=>b.split(\" \").length===2)){const[x,y]=b.split(\" \") as [string,string];for(const k of [\"swap\",\"drop\",\"near\"]){const w=sw(y,k);if(w===y||y.startsWith(w))continue;X.push([`2nd word ${y.length<=5?\"short (\"+y+\")\":\"long\"} ${k}`,`${x} ${w}`,{first:has(b),all:has(b)}])}}\n}else{\n const m=(q:string,b:string,o:any={})=>X.push([\"probe\",q,{first:o.state?cur(b).filter(c=>c.state===o.state):cur(b).length?cur(b):has(b),all:cur(b).length?cur(b):has(b)}]);\n for(const q of [\"manthan logistics pvt lts\",\"manthan logistics pvtltd\",\"manthan logistics p.ltd\",\"manthan logistics p.ltd.\",\"manthan logistics (p)ltd\",\"manthan logistics private limted\",\"manthan logistics pvt.ltd\",\"manthan logistics prv ltd\",\"manthan logistics pvt ltd.\",\"manthan logistics pvt lt\",\"manthan logistics pvtl td\",\"manthan logistics limited company\",\"manthan logistics opc pvt ltd\",\"manthan  logistics,pvt ltd\",\"manthanlogistics telangana\",\"manthan logisticstelangana\",\"manthanlogistics pvt ltd\",\"logisticsmanthan\",\"manthan logstcs\",\"mnthn lgstcs\",\"manthn logistics\",\"mathan logistics\",\"manthan logistics branch\",\"manthan logistics head office\",\"manthan logistics near me\",\"manthan logistics contact\",\"manthan logistics limited liability\"])m(q,\"manthan logistics\");\n for(const q of [\"new delhi vasundhra chemicals\",\"vasundhra chemicals, new delhi\",\"vasundhra chemicals n delhi\",\"vasundhra chemicals newdelhi\"])m(q,\"vasundhra chemicals\",{state:\"Delhi\"});\n for(const q of [\"vasundhra chemicals tamil\",\"vasundhra chemicals tamil nad\",\"vasundhra chemicals t.n.\",\"vasundhra chemicals tamilnad\",\"vasundhra chemicals chennai\",\"vasundhra chemicals tamil nadu india\"])m(q,\"vasundhra chemicals\",{state:\"Tamil Nadu\"});\n for(const q of [\"chandika textiles westbengal\",\"chandika textiles bengal\",\"chandika textiles w bengal\",\"chandika textiles in w.b\"])m(q,\"chandika textiles\",{state:\"West Bengal\"});\n for(const q of [\"vasundhra chemicals india\",\"vasundhra chemicals india pvt ltd\",\"vasundhra chemicals (india) pvt ltd\"])m(q,\"vasundhra chemicals\");\n for(const q of [\"udayan helth care\",\"udayan medicare\",\"udayan health-care\",\"udayan heathcare\",\"udyn healthcare\"])m(q,\"udayan healthcare\");\n for(const q of [\"yasodip agro\",\"yasodip\",\"yasho dip agro\",\"yashodip agro farms\"])m(q,\"yashodeep agro\");\n for(const q of [\"blue-peak foods\",\"blu peak foods\",\"bluepick foods\",\"blupeak foods\",\"blue pick foods\"])m(q,\"bluepeak foods\");\n for(const q of [\"zefirus steels\",\"zefyrus steel\",\"zephrus steels\",\"jefirus steels\"])m(q,\"zephyrus steels\");\n for(const q of [\"quilion steels\",\"queelon steels\",\"quilen steels\"])m(q,\"quillon steels\");\n for(const q of [\"parvtiya infra\",\"parvatya infra\",\"parvatia infra\",\"parvateeya infra\"])m(q,\"parvatiya infra\");\n for(const q of [\"shayadri foods\",\"sahyadhree foods\",\"saihadri foods\",\"sahyadrii foods\"])m(q,\"sahyadriya foods\");\n}\nconst {parseCompaniesCsv}=await import(N+\"src/lib/companies/parse-csv.ts\");const {noticeFor,readingNote}=await import(N+\"src/lib/notice.ts\");const {createSearch}=await import(N+\"src/lib/search/index.ts\");const s=createSearch(parseCompaniesCsv(readFileSync(\"companies.csv\",\"utf8\")));\nconst T:any={},B:any={},E:any={};for(const[k,q,e]of X){T[k]=(T[k]??0)+1;const r:any=s(q);const ids=r.matches.map((m:any)=>m.company.companyNumber);const resp={...r,query:q,total:ids.length,closestTotal:r.closest.length};const n=noticeFor(resp),note=readingNote(resp);\n const miss=e.all.filter((c:any)=>!ids.includes(c.n)).length;const v=!ids.length?\"E nothing\"+(r.closest.length?\" (closest shown)\":\"\"):!e.first.some((c:any)=>c.n===ids[0])?\"B wrong first\":miss?\"C missing\":\"ok\";\n const line=`${v} ${q} -> ${ids.length}${miss&&ids.length?` missing ${miss} of ${e.all.length}`:\"\"} ${ids[0]?r.matches[0].company.name+\", \"+r.matches[0].company.state+\" (\"+r.matches[0].reason.type+\")\":\"\"} | ${n?.title??\"\"} | ${note??\"\"}`;\n if(part===\"2\")console.log(line);else if(v!==\"ok\"){const id=k+\" | \"+v;B[id]=(B[id]??0)+1;(E[id]??=[]).length<4&&E[id].push(line)}}\nif(part!==\"2\"){console.log(JSON.stringify(T));for(const k in B)console.log(`\\n${k}: ${B[k]} of ${T[k.split(\" | \")[0]!]}\\n  `+E[k].join(\"\\n  \"))}else console.log(\"COUNT\",X.length);\nE\nfor p in 0 1 2; do (timeout 110 npx tsx $SP/strict/probe.mts $p > $SP/strict/p$p.txt 2>&1)& done; wait; cat $SP/strict/p0.txt $SP/strict/p1.txt $SP/strict/p2.txt",
  "description": "Probe addresses, New Delhi, short-word slips and legal endings"
}
```

## Tool result

_2026-12-31T11:44:58.526Z_

```
{"2nd word long swap":165,"2nd word long drop":165,"2nd word long near":165,"2nd word short (agro) swap":18,"2nd word short (agro) drop":18,"2nd word short (agro) near":18,"2nd word short (foods) swap":16,"2nd word short (foods) drop":16,"2nd word short (foods) near":16,"2nd word short (infra) swap":16,"2nd word short (infra) drop":16,"2nd word short (infra) near":16}

2nd word short (agro) swap | C missing: 12 of 18
  C missing yashodeep agor -> 5 missing 2 of 7 Yashodeep Agro Limited, Tamil Nadu (misspelling) | Showing results for “Yashodeep Agro” | 
  C missing vasundhra agor -> 3 missing 1 of 4 Vasundhra Agro Private Limited, Karnataka (misspelling) | Showing results for “Vasundhra Agro” | 
  C missing devgiri agor -> 2 missing 1 of 3 Devgiri Agro Private Limited, Uttar Pradesh (misspelling) | Showing results for “Devgiri Agro” | 
  C missing parvatiya agor -> 2 missing 1 of 3 Parvatiya Agro Private Limited, West Bengal (misspelling) | Showing results for “Parvatiya Agro” | 

2nd word short (agro) drop | C missing: 12 of 18
  C missing yashodeep ago -> 5 missing 2 of 7 Yashodeep Agro Limited, Tamil Nadu (misspelling) | Showing results for “Yashodeep Agro” | 
  C missing vasundhra ago -> 3 missing 1 of 4 Vasundhra Agro Private Limited, Karnataka (misspelling) | Showing results for “Vasundhra Agro” | 
  C missing devgiri ago -> 2 missing 1 of 3 Devgiri Agro Private Limited, Uttar Pradesh (misspelling) | Showing results for “Devgiri Agro” | 
  C missing parvatiya ago -> 2 missing 1 of 3 Parvatiya Agro Private Limited, West Bengal (misspelling) | Showing results for “Parvatiya Agro” | 

2nd word short (agro) near | C missing: 12 of 18
  C missing yashodeep agto -> 5 missing 2 of 7 Yashodeep Agro Limited, Tamil Nadu (misspelling) | Showing results for “Yashodeep Agro” | 
  C missing vasundhra agto -> 3 missing 1 of 4 Vasundhra Agro Private Limited, Karnataka (misspelling) | Showing results for “Vasundhra Agro” | 
  C missing devgiri agto -> 2 missing 1 of 3 Devgiri Agro Private Limited, Uttar Pradesh (misspelling) | Showing results for “Devgiri Agro” | 
  C missing parvatiya agto -> 2 missing 1 of 3 Parvatiya Agro Private Limited, West Bengal (misspelling) | Showing results for “Parvatiya Agro” | 
E nothing (closest shown) manthan logistics pvt lts -> 0  |  | 
ok manthan logistics pvtltd -> 7 Manthan Logistics Private Limited, Karnataka (exact_name) | 5 companies have this exact name | 
ok manthan logistics p.ltd -> 7 Manthan Logistics Private Limited, Karnataka (exact_name) | 5 companies have this exact name | 
ok manthan logistics p.ltd. -> 7 Manthan Logistics Private Limited, Karnataka (exact_name) | 5 companies have this exact name | 
ok manthan logistics (p)ltd -> 7 Manthan Logistics Private Limited, Karnataka (exact_name) | 5 companies have this exact name | 
ok manthan logistics private limted -> 7 Manthan Logistics Private Limited, Karnataka (exact_name) | 5 companies have this exact name | 
ok manthan logistics pvt.ltd -> 7 Manthan Logistics Private Limited, Karnataka (exact_name) | 5 companies have this exact name | 
E nothing (closest shown) manthan logistics prv ltd -> 0  |  | 
ok manthan logistics pvt ltd. -> 7 Manthan Logistics Private Limited, Karnataka (exact_name) | 5 companies have this exact name | 
ok manthan logistics pvt lt -> 7 Manthan Logistics Private Limited, Karnataka (exact_name) | 5 companies have this exact name | 
E nothing (closest shown) manthan logistics pvtl td -> 0  |  | 
ok manthan logistics limited company -> 7 Manthan Logistics Limited, Kerala (exact_name) |  | Left out “company”.
E nothing (closest shown) manthan logistics opc pvt ltd -> 0  |  | 
ok manthan  logistics,pvt ltd -> 7 Manthan Logistics Private Limited, Karnataka (exact_name) | 5 companies have this exact name | 
ok manthanlogistics telangana -> 7 Manthan Logistics Private Limited, Telangana (misspelling) | Showing results for “Manthan Logistics” | You typed Telangana, so companies there come first. Other states are listed below them.
ok manthan logisticstelangana -> 7 Manthan Logistics Private Limited, Telangana (misspelling) | Showing results for “Manthan Logistics” | You typed Telangana, so companies there come first. Other states are listed below them.
ok manthanlogistics pvt ltd -> 7 Manthan Logistics Private Limited, Karnataka (misspelling) | Showing results for “Manthan Logistics” | 
ok logisticsmanthan -> 7 Manthan Logistics Limited, Kerala (misspelling) | Showing results for “Manthan Logistics” | 
ok manthan logstcs -> 7 Manthan Logistics Limited, Kerala (misspelling) | Showing results for “Manthan Logistics” | 
E nothing mnthn lgstcs -> 0  |  | 
ok manthn logistics -> 7 Manthan Logistics Limited, Kerala (misspelling) | Showing results for “Manthan Logistics” | 
ok mathan logistics -> 7 Manthan Logistics Limited, Kerala (misspelling) | Showing results for “Manthan Logistics” | 
E nothing (closest shown) manthan logistics branch -> 0  |  | 
E nothing (closest shown) manthan logistics head office -> 0  |  | 
E nothing (closest shown) manthan logistics near me -> 0  |  | 
E nothing (closest shown) manthan logistics contact -> 0  |  | 
E nothing (closest shown) manthan logistics limited liability -> 0  |  | 
E nothing new delhi vasundhra chemicals -> 0  |  | 
E nothing (closest shown) vasundhra chemicals, new delhi -> 0  |  | 
ok vasundhra chemicals n delhi -> 5 Vasundhra Chemicals Private Limited, Delhi (name_without_legal_form) | 5 companies have this exact name | You typed Delhi, so companies there come first. Other states are listed below them.
E nothing (closest shown) vasundhra chemicals newdelhi -> 0  |  | 
ok vasundhra chemicals tamil -> 5 Vasundhra Chemicals Private Limited, Tamil Nadu (name_without_legal_form) | 5 companies have this exact name | You typed Tamil Nadu, so companies there come first. Other states are listed below them.
ok vasundhra chemicals tamil nad -> 5 Vasundhra Chemicals Private Limited, Tamil Nadu (name_without_legal_form) | 5 companies have this exact name | You typed Tamil Nadu, so companies there come first. Other states are listed below them.
ok vasundhra chemicals t.n. -> 5 Vasundhra Chemicals Private Limited, Tamil Nadu (name_without_legal_form) | 5 companies have this exact name | You typed Tamil Nadu, so companies there come first. Other states are listed below them.
ok vasundhra chemicals tamilnad -> 5 Vasundhra Chemicals Private Limited, Tamil Nadu (name_without_legal_form) | 5 companies have this exact name | You typed Tamil Nadu, so companies there come first. Other states are listed below them.
E nothing (closest shown) vasundhra chemicals chennai -> 0  |  | 
E nothing (closest shown) vasundhra chemicals tamil nadu india -> 0  |  | 
ok chandika textiles westbengal -> 5 Chandika Textiles Private Limited, West Bengal (name_without_legal_form) | 3 companies have this exact name | You typed West Bengal, so companies there come first. Other states are listed below them.
E nothing (closest shown) chandika textiles bengal -> 0  |  | 
E nothing (closest shown) chandika textiles w bengal -> 0  |  | 
ok chandika textiles in w.b -> 5 Chandika Textiles Private Limited, West Bengal (name_without_legal_form) | 3 companies have this exact name | You typed West Bengal, so companies there come first. Other states are listed below them.
E nothing (closest shown) vasundhra chemicals india -> 0  |  | 
E nothing (closest shown) vasundhra chemicals india pvt ltd -> 0  |  | 
E nothing (closest shown) vasundhra chemicals (india) pvt ltd -> 0  |  | 
ok udayan helth care -> 5 Udayan Healthcare Limited, Delhi (misspelling) | Showing results for “Udayan Healthcare” | 
E nothing (closest shown) udayan medicare -> 0  |  | 
ok udayan health-care -> 5 Udayan Healthcare Limited, Delhi (misspelling) | Showing results for “Udayan Healthcare” | 
ok udayan heathcare -> 5 Udayan Healthcare Limited, Delhi (misspelling) | Showing results for “Udayan Healthcare” | 
ok udyn healthcare -> 5 Udayan Healthcare Limited, Delhi (misspelling) | Showing results for “Udayan Healthcare” | 
E nothing yasodip agro -> 0  |  | 
E nothing yasodip -> 0  |  | 
ok yasho dip agro -> 5 Yashodeep Agro Limited, Tamil Nadu (misspelling) | Showing results for “Yashodeep Agro” | 
E nothing (closest shown) yashodip agro farms -> 0  |  | 
ok blue-peak foods -> 3 Bluepeak Foods Private Limited, Karnataka (misspelling) | Showing results for “Bluepeak Foods” | 
ok blu peak foods -> 3 Bluepeak Foods Private Limited, Karnataka (misspelling) | Showing results for “Bluepeak Foods” | 
ok bluepick foods -> 3 Bluepeak Foods Private Limited, Karnataka (misspelling) | Showing results for “Bluepeak Foods” | 
ok blupeak foods -> 3 Bluepeak Foods Private Limited, Karnataka (misspelling) | Showing results for “Bluepeak Foods” | 
ok blue pick foods -> 3 Bluepeak Foods Private Limited, Karnataka (misspelling) | Showing results for “Bluepeak Foods” | 
E nothing zefirus steels -> 0  |  | 
ok zefyrus steel -> 2 Zephyrus Steels Private Limited, Delhi (misspelling) | Showing results for “Zephyrus Steels” | 
ok zephrus steels -> 2 Zephyrus Steels Private Limited, Delhi (misspelling) | Showing results for “Zephyrus Steels” | 
E nothing jefirus steels -> 0  |  | 
ok quilion steels -> 6 Quillon Steels Private Limited, Tamil Nadu (misspelling) | Showing results for “Quillon Steels” | 
ok queelon steels -> 3 Quillon Steels Private Limited, Tamil Nadu (misspelling) | Showing results for “Quillon Steels” | 
ok quilen steels -> 3 Quillon Steels Private Limited, Tamil Nadu (misspelling) | Showing results for “Quillon Steels” | 
ok parvtiya infra -> 3 Parvatiya Infra Limited, Delhi (misspelling) | Showing results for “Parvatiya Infra” | 
ok parvatya infra -> 3 Parvatiya Infra Limited, Delhi (misspelling) | Showing results for “Parvatiya Infra” | 
ok parvatia infra -> 3 Parvatiya Infra Limited, Delhi (misspelling) | Showing results for “Parvatiya Infra” | 
ok parvateeya infra -> 3 Parvatiya Infra Limited, Delhi (misspelling) | Showing results for “Parvatiya Infra” | 
ok shayadri foods -> 5 Sahyadriya Foods Private Limited, Gujarat (misspelling) | Showing results for “Sahyadriya Foods” | 
E nothing sahyadhree foods -> 0  |  | 
ok saihadri foods -> 5 Sahyadriya Foods Private Limited, Gujarat (misspelling) | Showing results for “Sahyadriya Foods” | 
ok sahyadrii foods -> 5 Sahyadriya Foods Private Limited, Gujarat (misspelling) | Showing results for “Sahyadriya Foods” | 
COUNT 73
```

## Claude

_2026-12-31T11:45:03.304Z_

One part ran out of time without printing. I'll rerun it as a smaller even sample split four ways, and check how widespread the missing "India" companies are.

## Claude used a tool: Bash

_2026-12-31T11:45:15.755Z_

```json
{
  "command": "SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; cd \"/d/File Share\"\ncat > $SP/strict/p4.mts <<'E'\nimport {readFileSync} from \"node:fs\";const N=\"file:///D:/File%20Share/\";const part=+process.argv[2]!;\nconst L=readFileSync(\"companies.csv\",\"utf8\").trim().split(/\\r?\\n/).slice(1).map(l=>{const[n,name,old,state,date]=l.split(\",\") as string[];return{n:n!,name:name!,old:old!,state:state!}});\nconst base=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,\" \").trim().replace(/( (private|pvt))? (limited|ltd)$/,\"\");\nconst cur=(b:string)=>L.filter(c=>base(c.name)===b),has=(b:string)=>L.filter(c=>[c.name,c.old].some(x=>x&&b.split(\" \").every(w=>base(x).split(\" \").includes(w))));\nconst X:any[]=[];const plain=L.filter(c=>!base(c.name).endsWith(\" india\"));const every=(a:any[],n:number)=>a.filter((_,i)=>i%Math.ceil(a.length/n)===0);\nfor(const c of every(plain,120)){const e={first:cur(base(c.name)).filter(o=>o.state===c.state),all:cur(base(c.name))};const s=c.name.replace(/ (Private )?Limited$/,\"\");X.push([\"name, State, India\",`${s}, ${c.state}, India`,e])}\nfor(const c of every(plain,60)){const e={first:cur(base(c.name)).filter(o=>o.state===c.state),all:cur(base(c.name))};X.push([\"full name, State, India\",`${c.name}, ${c.state}, India`,e])}\nfor(const c of every(L.filter(c=>c.state===\"Delhi\"),40))X.push([\"name new delhi\",`${base(c.name)} new delhi`,{first:cur(base(c.name)).filter(o=>o.state===\"Delhi\"),all:cur(base(c.name))}]);\nconst uniq=[...new Set(plain.map(c=>base(c.name)))];every(uniq,200).forEach((b:string,i)=>{const[x,y]=b.split(\" \") as [string,string];const p=1+i%(x.length-2);const h=has(b);X.push([\"1 letter changed in first word\",x.slice(0,p)+(x[p]===\"e\"?\"a\":\"e\")+x.slice(p+1)+\" \"+y,{first:h,all:h}],[\"2 letters wrong in first word\",x.slice(0,p)+(x[p]===\"e\"?\"a\":\"e\")+x.slice(p+1,-1)+(x.at(-1)===\"u\"?\"i\":\"u\")+\" \"+y,{first:h,all:h}],[\"joined\",x+y,{first:h,all:h}])});\nconst {parseCompaniesCsv}=await import(N+\"src/lib/companies/parse-csv.ts\");const {noticeFor,readingNote}=await import(N+\"src/lib/notice.ts\");const {createSearch}=await import(N+\"src/lib/search/index.ts\");const s=createSearch(parseCompaniesCsv(readFileSync(\"companies.csv\",\"utf8\")));\nconst start=Date.now();let skipped=0;const out:any[]=[];for(const[i,[k,q,e]]of X.entries()){if(i%4!==part)continue;if(Date.now()-start>80000){skipped++;continue}const r:any=s(q);const ids=r.matches.map((m:any)=>m.company.companyNumber);const resp={...r,query:q,total:ids.length,closestTotal:r.closest.length};const miss=e.all.filter((c:any)=>!ids.includes(c.n));\n const v=!ids.length?\"E nothing\":!e.first.some((c:any)=>c.n===ids[0])?\"B wrong first\":miss.length?\"C missing\":\"ok\";out.push([k,v,`${q} -> ${ids.length} (missing ${miss.length} of ${e.all.length}) ${ids[0]?r.matches[0].company.name+\", \"+r.matches[0].company.state+\" [\"+r.matches[0].reason.type+\"]\":\"\"} | ${noticeFor(resp)?.title??\"\"} | ${readingNote(resp)??\"\"}`])}\nconsole.log(JSON.stringify({out,skipped}));\nE\nfor p in 0 1 2 3; do (timeout 110 npx tsx $SP/strict/p4.mts $p > $SP/strict/q$p.json 2>$SP/strict/q$p.err)& done\nwait; node -e '\nconst fs=require(\"fs\");const d=process.argv[1];const c={},x={};let sk=0;for(const p of [0,1,2,3]){const j=JSON.parse(fs.readFileSync(d+\"/q\"+p+\".json\"));sk+=j.skipped;for(const[k,v,l]of j.out){const i=k+\" | \"+v;c[i]=(c[i]??0)+1;if(v!==\"ok\")(x[i]??=[]).push(l)}}console.log(\"not reached\",sk);for(const k of Object.keys(c).sort())console.log(k+\": \"+c[k]+\"\\n   \"+(x[k]??[]).slice(0,5).join(\"\\n   \"))' \"$(cygpath -m $SP/strict)\"; cat $SP/strict/q*.err | head",
  "description": "Rerun address and missing-company checks in four parts",
  "timeout": 118000
}
```

## Tool result

_2026-12-31T11:46:47.475Z_

```
<anonymous_script>:1


SyntaxError: Unexpected end of JSON input
    at JSON.parse (<anonymous>)
    at [eval]:2:112
    at runScriptInThisContext (node:internal/vm:219:10)
    at node:internal/process/execution:451:12
    at [eval]-wrapper:6:24
    at runScriptInContext (node:internal/process/execution:449:60)
    at evalFunction (node:internal/process/execution:283:30)
    at evalTypeScript (node:internal/process/execution:295:3)
    at node:internal/main/eval_string:71:3

Node.js v24.14.0
/c/Program Files/nodejs/npx: line 46: /c/Program Files/nodejs/node.exe: Resource temporarily unavailable
Could not determine Node.js install directory
```

## Claude

_2026-12-31T11:46:49.886Z_

The machine ran out of resources. My timed-out script may have left a process running, so I'm checking for processes started from my own temp folder.

## Claude used a tool: PowerShell

_2026-12-31T11:46:52.279Z_

```json
{
  "command": "Get-CimInstance Win32_Process -Filter \"Name='node.exe'\" | Where-Object { $_.CommandLine -match '641111201695' } | Select-Object ProcessId, CreationDate, @{n='Cmd';e={$_.CommandLine.Substring([Math]::Max(0,$_.CommandLine.Length-110))}} | Format-List; $os=Get-CimInstance Win32_OperatingSystem; \"Free MB: $([int]($os.FreePhysicalMemory/1024)) of $([int]($os.TotalVisibleMemorySize/1024)); free virtual MB: $([int]($os.FreeVirtualMemory/1024))\"; \"node processes: $((Get-Process node -ErrorAction SilentlyContinue).Count)\"",
  "description": "List leftover processes from my test scripts and free memory"
}
```

## Claude used a tool: Bash

_2026-12-31T11:46:52.833Z_

```json
{
  "command": "cd /c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/strict; wc -c q*.json q*.err; cat q*.err | head -5",
  "description": "See which parts finished"
}
```

## Tool result

_2026-12-31T11:46:55.489Z_

```
Free MB: 3589 of 15677; free virtual MB: 5837
node processes: 7
```

## Tool result

_2026-12-31T11:46:56.306Z_

```
23947 q0.json
23578 q1.json
23711 q2.json
    0 q3.json
    0 q0.err
    0 q1.err
    0 q2.err
  151 q3.err
71387 total
/c/Program Files/nodejs/npx: line 46: /c/Program Files/nodejs/node.exe: Resource temporarily unavailable
Could not determine Node.js install directory
Shell cwd was reset to d:\File Share
```

## Claude

_2026-12-31T11:46:57.842Z_

Nothing of mine was left running, and three of the four parts finished. The fourth failed to start, so I'm running just that one.

## Claude used a tool: Bash

_2026-12-31T11:47:00.485Z_

```json
{
  "command": "SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; cd \"/d/File Share\"; timeout 110 npx tsx $SP/strict/p4.mts 3 > $SP/strict/q3.json 2>$SP/strict/q3.err\nnode -e '\nconst fs=require(\"fs\");const d=process.argv[1];const c={},x={};let sk=0;for(const p of [0,1,2,3]){const j=JSON.parse(fs.readFileSync(d+\"/q\"+p+\".json\"));sk+=j.skipped;for(const[k,v,l]of j.out){const i=k+\" | \"+v;c[i]=(c[i]??0)+1;if(v!==\"ok\")(x[i]??=[]).push(l)}}console.log(\"not reached\",sk);for(const k of Object.keys(c).sort())console.log(k+\": \"+c[k]+\"\\n   \"+(x[k]??[]).slice(0,6).join(\"\\n   \"))' \"$(cygpath -m $SP/strict)\"",
  "description": "Run the remaining part and combine all four",
  "timeout": 118000
}
```

## Tool result

_2026-12-31T11:47:10.617Z_

```
not reached 0
1 letter changed in first word | ok: 108
   
2 letters wrong in first word | C missing: 14
   gireau chemicals -> 2 (missing 1 of 3) Girnar Chemicals Limited, Karnataka [misspelling] | Showing results for “Girnar Chemicals” | 
   quilleu packaging -> 2 (missing 1 of 3) Quillon Packaging Private Limited, Maharashtra [misspelling] | Showing results for “Quillon Packaging” | 
   quileou steels -> 3 (missing 3 of 6) Quillon Steels Private Limited, Tamil Nadu [misspelling] | Showing results for “Quillon Steels” | 
   gireau textiles -> 2 (missing 1 of 3) Girnar Textiles Private Limited, Delhi [misspelling] | Showing results for “Girnar Textiles” | 
   maethau logistics -> 6 (missing 1 of 7) Manthan Logistics Limited, Kerala [misspelling] | Showing results for “Manthan Logistics” | 
   quielou textiles -> 2 (missing 1 of 3) Quillon Textiles Private Limited, West Bengal [misspelling] | Showing results for “Quillon Textiles” | 
2 letters wrong in first word | ok: 94
   
full name, State, India | ok: 56
   
joined | ok: 108
   
name new delhi | E nothing: 35
   bluepeak electricals new delhi -> 0 (missing 2 of 2)  |  | 
   tarangini electricals new delhi -> 0 (missing 1 of 1)  |  | 
   rangoliya logistics new delhi -> 0 (missing 2 of 2)  |  | 
   lotusfield chemicals india new delhi -> 0 (missing 2 of 2)  |  | 
   everline agro india new delhi -> 0 (missing 1 of 1)  |  | 
   tarangini steels new delhi -> 0 (missing 1 of 1)  |  | 
name, State, India | B wrong first: 50
   Chandika Textiles, Uttar Pradesh, India -> 2 (missing 3 of 3) Chandika Textiles India Private Limited, Uttar Pradesh [name_without_legal_form] | 2 companies have this exact name | You typed Uttar Pradesh, so companies there come first. Other states are listed below them.
   Rangoliya Healthcare, Tamil Nadu, India -> 1 (missing 2 of 2) Rangoliya Healthcare India Private Limited, Telangana [name_without_legal_form] |  | You typed Tamil Nadu, but none of these is there.
   Indrayani Healthcare, Maharashtra, India -> 1 (missing 2 of 2) Indrayani Healthcare India Private Limited, Uttar Pradesh [name_without_legal_form] |  | You typed Maharashtra, but none of these is there.
   Orchidale Textiles, Gujarat, India -> 1 (missing 2 of 2) Orchidale Textiles India Private Limited, Rajasthan [name_without_legal_form] |  | You typed Gujarat, but none of these is there.
   Tarangini Electricals, Delhi, India -> 1 (missing 1 of 1) Tarangini Electricals India Private Limited, Gujarat [name_without_legal_form] |  | You typed Delhi, but none of these is there.
   Sahyadriya Trading, Rajasthan, India -> 1 (missing 2 of 2) Sahyadriya Trading India Private Limited, Tamil Nadu [name_without_legal_form] |  | You typed Rajasthan, but none of these is there.
name, State, India | E nothing: 48
   Sahyadriya Healthcare, Rajasthan, India -> 0 (missing 3 of 3)  |  | 
   Manthan Infra, Tamil Nadu, India -> 0 (missing 3 of 3)  |  | 
   Udayan Packaging, Rajasthan, India -> 0 (missing 4 of 4)  |  | 
   Yashodeep Packaging, Gujarat, India -> 0 (missing 3 of 3)  |  | 
   Udayan Healthcare, Uttar Pradesh, India -> 0 (missing 4 of 4)  |  | 
   Udayan Packaging, Gujarat, India -> 0 (missing 4 of 4)  |  |
```

## Claude

_2026-12-31T11:47:26.722Z_

I have what I need, so I'm deleting my test scripts and checking the project is untouched.

## Claude used a tool: Bash

_2026-12-31T11:47:28.511Z_

```json
{
  "command": "SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; ls $SP; rm -rf \"$SP\"/strict \"$SP\"/old \"$SP\"/*.mts \"$SP\"/*.cjs \"$SP\"/*.log \"$SP\"/q.txt; echo \"left:\"; ls -A $SP\ncd \"/d/File Share\"; git log --oneline | head -2; git status --short -- src/lib tests quality README.md ARCHITECTURE.md companies.csv package.json; echo \"search files clean check done\"",
  "description": "Delete my own test files and confirm no project files changed"
}
```

## Tool result

_2026-12-31T11:47:29.762Z_

```
d0.log
d1.log
d2.log
d3.log
diff.mts
docs.cjs
find.cjs
look.log
look.mts
old
patch.cjs
q.txt
say.mts
strict
t.log
left:
d7daeb6 Make the known limit about corrected names exact
4d38690 Describe the two-step search and update the known limits
search files clean check done
```

## Claude

_2026-12-31T11:47:46.695Z_

I found no crashes or server errors, and no correction was labelled as an exact match. The most serious problem is that typing "India" after a state shows the wrong company or nothing. I changed nothing in the project and deleted my test scripts.

## What I tried

| Group | Searches |
|---|---|
| 1. Phone typing | 84 |
| 2. Indian spellings | 120 |
| 3. Word order, plurals, short forms | 70 |
| 4. Old names | 50 |
| 5. Company numbers | 91 |
| 6. States and years | 61 |
| 7. Odd input | 49 |
| 8. API | 58 |
| Follow-up checks on what I found | 73 |
| **Total written by hand** | **656** |

I also ran about 7,400 computer-made variations across all names. I worked out the expected answers from `companies.csv` first, but judged about 80 open-ended searches by hand afterwards. I called the code directly, so I haven't checked how anything looks on screen. All 58 API cases behaved as expected.

## Real problems

| # | Typed | Expected | Got | Type | How likely |
|---|---|---|---|---|---|
| 1 | `Rangoliya Healthcare, Tamil Nadu, India` | The Tamil Nadu company first | A different company, Rangoliya Healthcare **India**, in Telangana. The page also says "You typed Tamil Nadu, but none of these is there", though one with the typed name is. | B, D | **High** (pasted addresses) |
| | `Udayan Packaging, Gujarat, India` | 4 companies | No match, only closest names | E | **High** |
| 2 | `vasundhra chemicals new delhi` | The Delhi company first | No match, only closest names | E | **High** |
| | `new delhi vasundhra chemicals` | Same | Nothing at all | E | Medium |
| | `U24354DL2019PTC133291 New Delhi` | The company, no doubt raised | Right company, but "We couldn't confirm the name" | D (debatable) | Medium |
| 3 | `yashodeep agto` | 7 companies, as with the right spelling | 5; the two "Agro India" ones are missing, with no hint | C (related names, not identical ones) | Medium |
| 4 | `Vasundhra Chemicals 133291`, `reg no 100685`, `PTC100685` | The company with that number | Nothing | E | Medium |
| | `Vasundhra Chemicals U24354DL2019` | Same | Nothing | E | Low |
| 5 | `yasodip agro`, `washundhara`, `zefirus steels`, `oodayan` | Yashodeep, Vasundhra, Zephyrus, Udayan | Nothing | E | Medium |
| 6 | `manthan logistics prv ltd`, `pvt lts`, `pvtl td` | 7 companies | No match, only closest names | E | Medium |
| | `messers udayan packaging` | 4 companies | Nothing | E | Low |
| 7 | This site's own company link, pasted into the search | The company, no doubt raised | Right company, but "We couldn't confirm the name" | D (debatable) | Medium |
| 8 | `U24354DL2019PTC133292 U16488TG1997PTC100685` (first one mistyped) | Both, or a note about the first | Only the second, with no note | E | Low |
| 9 | `M/s: Udayan Packaging` | "4 companies are called Udayan Packaging" | "4 companies are called “M/s: Udayan Packaging”" | D | Low |
| 10 | `vasundhra chemicals tamil nadu 2022` | A note that none in Tamil Nadu is from 2022 | "Companies registered in 2022 come first in each group" | D (minor) | Low |
| 11 | `vasunmdr chemicals U99999ZZ2019PTC999999` | The 5 Vasundhra Chemicals companies | Nothing; the new correction isn't used when a number is typed | E | Low |

**How widespread the main ones are:**
- **1:** all 98 names I tried this way failed: 50 showed the wrong company and 48 showed no match. With "Private Limited" in the name, all 56 worked.
- **2:** all 35 names I tried with "new delhi" at the end failed.
- **3:** this happened in 36 of 54 searches with a slip in "agro", and 14 of 108 with two wrong letters in the first word.

## Smallest fix and its risk

| # | Fix | Risk |
|---|---|---|
| 1 | Ignore "India" when it comes straight after a state | Low |
| 2 | Read "New Delhi" as Delhi | Low |
| 3 | After correcting to one name, search again with the corrected words | Medium: some of today's results get longer, so compare old and new |
| 4 | Accept six digits beside a name or "reg no", only if a company has that number | Low to medium: a PIN code could match by chance |
| 5 | Treat sh/s, v/w, ee/i, oo/u and f/ph as the same sound when correcting the first word | Medium: more unlisted names would be corrected, as with Sahara |
| 6 | Add these spellings to the short-forms and filler lists | Very low |
| 7 | Keep only the company number from a pasted link | Low |
| 8 | Say which number wasn't found | Low: wording only |
| 9 | Leave "M/s" out of the quoted name | Very low |
| 10 | Change the wording when no company fits both the state and the year | Very low |
| 11 | Use the same first-word correction when a number is typed | Low to medium |

## Debatable
- **Extra words:** "branch", "contact", "since 1997", cities such as Hyderabad, states not in the list such as Punjab, or two states give no match. The closest names are still shown, and "branch" is already a known limit.
- **Typing a company number by hand:** `U2` and `U24` say no match until the fourth character, which could look like an error partway through.
- **Mixed Marathi and English:** `वसुंधरा Chemicals` shows all 70 Chemicals companies without saying the first word was ignored.
- **Misspelt old names:** `ragoliya steels` lists Rangoliya Steels India before the three companies that used to be Rangoliya Steels. The right spelling lists those three first.

I'd fix 1 and 2 first: they are the most likely to be typed, and both fixes are small. I've stopped here.

## User

_2026-12-31T11:50:29.361Z_



<pasted_content id="55ee">
Great report. Fix 1, 2, 3, 5 and 6 only. We still share this folder with the frontend chat, so the same rules apply: stay on the current branch, edit only search files, their tests, the quality folder, README.md and ARCHITECTURE.md, commit only your own files by name, no build, and don't touch the port 3000 server.

One commit each, in this order:
1. Ignore "India" straight after a state. "Rangoliya Healthcare, Tamil Nadu, India" shows the 1987 Tamil Nadu company first. "Udayan Packaging, Gujarat, India" shows 4 companies, Gujarat first. "Rangoliya Healthcare India" must work as it does now.
2. Read "New Delhi" as Delhi, at the start or end, and beside a company number.
6. Add "prv", "lts", "pvtl td" and "messers".
5. Only when nothing is found, compare the first word by sound: sh/s, v/w, ee/i, oo/u, ph/f, aa/a, z/j, y/i, silent h, double letters. Only for 6 or more letters, with one clear closest name, and at most 1 mistake left after matching sounds. Show it as a correction. "yasodip agro", "washundhara", "zefirus steels" and "oodayan" work. "zomato", "flipkart" and "lakshmi" find nothing.
3. After correcting to one clear name, show the same companies, in the same order, as the correct spelling. "yashodeep agto" shows all 7.

After each one, compare old and new on the 3,259 searches, the quality report and the AI-written list. List every change. Only fix 3 should change existing results. If fix 3 makes anything worse, undo it with a new commit and list it as a known limit.

Add the other problems to the known limits in one short list. Run all tests and typecheck, show me before and after, and stop. Stop at 6:00 pm, wherever you are.
</pasted_content id="55ee">


## Claude

_2026-12-31T11:51:19.524Z_

I'll check the time first, then save today's search code as the baseline and write the comparison tool.

## Claude used a tool: Bash

_2026-12-31T11:51:36.650Z_

```json
{
  "command": "date \"+%H:%M %Z\"; cd \"/d/File Share\"; git branch --show-current; git log --oneline | head -3; git status --short -- src/lib tests quality README.md ARCHITECTURE.md\nSP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; mkdir -p $SP/base && git archive HEAD src/lib | tar -x -C $SP/base\ncat > $SP/cmp.mts <<'E'\nimport {readFileSync} from \"node:fs\";\nconst [,,dir,p]=process.argv;const part=+p!;const N=\"file:///D:/File%20Share/\";\nconst {parseCompaniesCsv}=await import(N+\"src/lib/companies/parse-csv.ts\");\nconst A=(await import(\"file:///\"+dir+\"/src/lib/search/index.ts\")).createSearch,B=(await import(N+\"src/lib/search/index.ts\")).createSearch;\nconst cs=parseCompaniesCsv(readFileSync(\"companies.csv\",\"utf8\")),a=A(cs),b=B(cs);\nconst uniq=(x:string[])=>[...new Set(x)];const names=uniq(cs.flatMap((c:any)=>[c.name,c.oldName]).filter(Boolean) as string[]);\nconst base=(n:string)=>n.replace(/ (Private|Pvt)? ?(Limited|Ltd)$/,\"\");const bases=uniq(names.map(base));const drop=(w:string,i:number)=>w.slice(0,i)+w.slice(i+1);\nconst sets=[names,bases,bases.map(n=>drop(n,3)),bases.map(n=>n+\" Kerala\"),bases.map(n=>\"The \"+n),bases.map(n=>n.split(\" \").reverse().join(\" \")),uniq(bases.map(n=>n.split(\" \")[0]!)),uniq(bases.map(n=>n.split(\" \").slice(0,2).map((w,i)=>i?w.slice(0,3):w).join(\" \"))),cs.slice(0,150).map((c:any)=>c.companyNumber),cs.slice(0,150).map((c:any)=>c.name+\" CIN: \"+c.companyNumber),cs.slice(0,150).map((c:any)=>drop(c.companyNumber,8)),[\"Zomato\",\"asdfgh\",\"aaaaaa\",\"Zomato Logistics\",\"Kaveriya Traders\",\"Kaveriya Airlines\",\"Blue Star\",\"Delhi Foods\",\"Karnataka\",\"india\",\"in\",\"te\",\"Private Limited\",\"The\",\"\"]];\nconst {generateSearches}=await import(N+\"quality/generated.ts\");const {readAiWritten}=await import(N+\"quality/ai-written.ts\");const {readHandWritten}=await import(N+\"quality/expected.ts\");\nconst lists:Record<string,string[]>={ordinary:uniq(sets.flat()),generated:generateSearches(cs).map((e:any)=>e.query),hand:readHandWritten(readFileSync(\"quality/hand-written.txt\",\"utf8\"),cs).map((e:any)=>e.query),ai:readAiWritten(readFileSync(\"quality/ai-written-searches-expected.csv\",\"utf8\")).map((e:any)=>e.search)};\nconst ids=(r:any)=>r.matches.map((m:any)=>m.company.companyNumber);\nconst out:any={n:{},d:[]};\nfor(const[k,all]of Object.entries(lists)){out.n[k]=0;for(const q of all.filter((_,i)=>i%4===part)){out.n[k]++;const x=a(q),y=b(q);if(JSON.stringify(x)===JSON.stringify(y))continue;const i=ids(x),j=ids(y);\nconst same=i.length===j.length&&i.every((v:string)=>j.includes(v));const lost=i.filter((v:string)=>!j.includes(v)).length;\nconst kind=JSON.stringify(i)===JSON.stringify(j)?\"only wording/highlight text\":same?\"same companies, new order\":lost?\"LOST companies\":\"more companies\";\n// Does the new list equal the correct spelling's list?\nconst t=y.correctedTo?.words.map((w:any)=>w.text).join(\" \");\nout.d.push([k,kind,`${q}: ${i.length} -> ${j.length}${lost?\" lost \"+lost:\"\"} (${t??\"-\"})`,JSON.stringify(x.correctedTo)===JSON.stringify(y.correctedTo)?\"\":\"correction \"+JSON.stringify(x.correctedTo)+\" -> \"+JSON.stringify(y.correctedTo)])}}\nconsole.log(JSON.stringify(out));\nE\ncat > $SP/cmp.sh <<'E'\n# usage: cmp.sh <old dir name>\nSP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; W=$(cygpath -m $SP); cd \"/d/File Share\"\nfor p in 0 1 2 3; do timeout 110 npx tsx $SP/cmp.mts $W/$1 $p > $SP/c$p.json 2>$SP/c$p.err & done; wait\nnpx tsx quality/report.ts > $SP/quality-$2.txt 2>&1\nnode -e 'const fs=require(\"fs\");const n={},d=[];for(const p of[0,1,2,3]){const j=JSON.parse(fs.readFileSync(process.argv[1]+\"/c\"+p+\".json\"));for(const k in j.n)n[k]=(n[k]??0)+j.n[k];d.push(...j.d)}console.log(\"compared\",JSON.stringify(n),\"different\",d.length);const g={};for(const[k,t,l,c]of d)(g[k+\" | \"+t]??=[]).push(l+(c?\"  \"+c:\"\"));for(const k in g)console.log(\"\\n\"+k+\": \"+g[k].length+\"\\n  \"+g[k].slice(0,+process.argv[2]).join(\"\\n  \"));fs.writeFileSync(process.argv[1]+\"/changes-\"+process.argv[3]+\".json\",JSON.stringify(d))' $W \"${3:-12}\" $2\nE\nnpx tsx quality/report.ts > $SP/quality-base.txt; tail -4 $SP/quality-base.txt\npython - \"$PWD\" <<'E' 2>/dev/null || true\nE\ncat > $SP/e1.cjs <<'E'\nconst fs=require(\"fs\");const f=\"src/lib/search/extra-words.ts\";let s=fs.readFileSync(f,\"utf8\");const crlf=s.includes(\"\\r\\n\");s=s.replace(/\\r\\n/g,\"\\n\");\nconst r=(a,b)=>{if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)};\nr(`      state = readState(group, i + size === words.length ? \"end\" : i === 0 ? \"start\" : \"middle\");\n`,`      // \"Gujarat, India\": the country after a state says nothing about the name.\n      const beforeIndia = i > 0 && i + size === words.length - 1 && plainAt(i + size, 1) === \"india\";\n      const isEnd = i + size === words.length || beforeIndia;\n      state = readState(group, isEnd ? \"end\" : i === 0 ? \"start\" : \"middle\");\n`);\nr(`      if (state) {\n`,`      if (state) {\n        if (beforeIndia) leaveOut(i + size, 1);\n`);\nfs.writeFileSync(f,crlf?s.replace(/\\n/g,\"\\r\\n\"):s);\nE\nnode $SP/e1.cjs; git diff -- src/lib | head -40",
  "description": "Save the baseline, build the comparison tool and make fix 1",
  "timeout": 110000
}
```

## Tool result

_2026-12-31T11:53:26.857Z_

```
17:21 IST
final-design
8366ac8 Give every page the final design
d7daeb6 Make the known limit about corrected names exact
4d38690 Describe the two-step search and update the known limits
  Query shortening                      1/1 100.0%
  Q066 passed through "Closest names"

AI-WRITTEN FAILURES (0 of 69)
Command did not complete within its 110s timeout and was moved to the background (ID: bmzmor4xf). Output is being written to: C:\Users\polsu\AppData\Local\Temp\claude\7b278a13fbe7c968\f072a273-4657-4155-8c6a-0d4b29e5edde\tasks\bmzmor4xf.output. You will be notified when it completes. It is running now: do not start a second copy while it runs. To check interim output, use Read on that file path.
Session cwd remains d:\File Share; directory changes made by the backgrounded command do not apply to subsequent commands.
```

## Claude

_2026-12-31T11:53:28.827Z_

I left a stray `python` line in that script, and it hung. I'm stopping it and carrying on; there are about 35 minutes until 6:00.

## Claude used a tool: TaskStop

_2026-12-31T11:53:29.232Z_

```json
{
  "task_id": "bmzmor4xf"
}
```

## Tool result

_2026-12-31T11:53:29.336Z_

```
{"message":"Successfully stopped task: bmzmor4xf (date \"+%H:%M %Z\"; cd \"/d/File Share\"; git branch --show-current; git log --oneline | head -3; git status --short -- src/lib tests quality README.md ARCHITECTURE.md\nSP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; mkdir -p $SP/base && git archive HEAD src/lib | tar -x -C $SP/base\ncat > $SP/cmp.mts <<'E'\nimport {readFileSync} from \"node:fs\";\nconst [,,dir,p]=process.argv;const part=+p!;const N=\"file:///D:/File%20Share/\";\nconst {parseCompan\n\n... [4222 characters truncated] ...\n\ngth || beforeIndia;\n      state = readState(group, isEnd ? \"end\" : i === 0 ? \"start\" : \"middle\");\n`);\nr(`      if (state) {\n`,`      if (state) {\n        if (beforeIndia) leaveOut(i + size, 1);\n`);\nfs.writeFileSync(f,crlf?s.replace(/\\n/g,\"\\r\\n\"):s);\nE\nnode $SP/e1.cjs; git diff -- src/lib | head -40)","task_id":"bmzmor4xf","task_type":"local_bash","command":"date \"+%H:%M %Z\"; cd \"/d/File Share\"; git branch --show-current; git log --oneline | head -3; git status --short -- src/lib tests quality README.md ARCHITECTURE.md\nSP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; mkdir -p $SP/base && git archive HEAD src/lib | tar -x -C $SP/base\ncat > $SP/cmp.mts <<'E'\nimport {readFileSync} from \"node:fs\";\nconst [,,dir,p]=process.argv;const part=+p!;const N=\"file:///D:/File%20Share/\";\nconst {parseCompaniesCsv}=await import(N+\"src/lib/compan\n\n... [4183 characters truncated] ...\n\nngth || beforeIndia;\n      state = readState(group, isEnd ? \"end\" : i === 0 ? \"start\" : \"middle\");\n`);\nr(`      if (state) {\n`,`      if (state) {\n        if (beforeIndia) leaveOut(i + size, 1);\n`);\nfs.writeFileSync(f,crlf?s.replace(/\\n/g,\"\\r\\n\"):s);\nE\nnode $SP/e1.cjs; git diff -- src/lib | head -40"}
```

## Claude used a tool: Bash

_2026-12-31T11:53:38.309Z_

```json
{
  "command": "cd \"/d/File Share\"; SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad\ncat > $SP/edit.cjs <<'E'\n// edit.cjs file < JSON [[old,new],...]\nconst fs=require(\"fs\");module.exports=(f,pairs)=>{let s=fs.readFileSync(f,\"utf8\");const crlf=s.includes(\"\\r\\n\");s=s.replace(/\\r\\n/g,\"\\n\");for(const[a,b]of pairs){if(s.split(a).length!==2)throw Error(f+\": \"+a);s=s.replace(a,()=>b)}fs.writeFileSync(f,crlf?s.replace(/\\n/g,\"\\r\\n\"):s)};\nE\ncat > $SP/e1.cjs <<'E'\nrequire(\"./edit.cjs\")(\"src/lib/search/extra-words.ts\",[[`      state = readState(group, i + size === words.length ? \"end\" : i === 0 ? \"start\" : \"middle\");\n`,`      // \"Gujarat, India\": the country after a state says nothing about the name.\n      const beforeIndia = i > 0 && i + size === words.length - 1 && plainAt(i + size, 1) === \"india\";\n      const isEnd = i + size === words.length || beforeIndia;\n      state = readState(group, isEnd ? \"end\" : i === 0 ? \"start\" : \"middle\");\n`],[`      if (state) {\n`,`      if (state) {\n        if (beforeIndia) leaveOut(i + size, 1);\n`]]);\nE\nnode $SP/e1.cjs\ncat > tests/address-words.test.ts <<'E'\nimport { readFileSync } from \"node:fs\";\nimport { describe, expect, it } from \"vitest\";\nimport { parseCompaniesCsv } from \"../src/lib/companies/parse-csv\";\nimport { createSearch } from \"../src/lib/search\";\n\nconst search = createSearch(parseCompaniesCsv(readFileSync(\"companies.csv\", \"utf8\")));\nconst found = (q: string) =>\n  search(q).matches.map(({ company: c }) => `${c.name}, ${c.state} ${c.incorporated.slice(0, 4)}`);\n\ndescribe(\"India after a state is the country, not part of the name\", () => {\n  it(\"shows the company in that state first\", () => {\n    expect(found(\"Rangoliya Healthcare, Tamil Nadu, India\")[0]).toBe(\n      \"Rangoliya Healthcare Private Limited, Tamil Nadu 1987\",\n    );\n    const udayan = found(\"Udayan Packaging, Gujarat, India\");\n    expect(udayan).toHaveLength(4);\n    expect(udayan[0]).toContain(\", Gujarat \");\n  });\n\n  it.each([\n    [\"Udayan Packaging, Gujarat, India\", \"Udayan Packaging, Gujarat\"],\n    [\"Chandika Textiles UP India\", \"Chandika Textiles UP\"],\n    [\"Yashodeep Agro, Delhi, India 2015\", \"Yashodeep Agro, Delhi 2015\"],\n  ])(\"%s gives the same companies as %s\", (typed, same) => expect(found(typed)).toEqual(found(same)));\n\n  it(\"is still part of the name anywhere else\", () => {\n    expect(found(\"Rangoliya Healthcare India\")).toEqual([\"Rangoliya Healthcare India Private Limited, Telangana 2023\"]);\n    expect(found(\"Rangoliya Healthcare India, Tamil Nadu\")).toEqual(found(\"Rangoliya Healthcare India\"));\n  });\n});\nE\ngrep \"^[^,]*,Rangoliya Healthcare\" companies.csv\n(timeout 100 npx vitest run > $SP/t.log 2>&1; grep -E \"FAIL|Error:|Expected|Received|^\\s+[-+] |Tests|Files\" $SP/t.log | head -30); timeout 100 bash $SP/cmp.sh base 1",
  "description": "Make fix 1, add tests, then test and compare",
  "timeout": 200000
}
```

## Tool result

_2026-12-31T11:55:14.449Z_

```
U45965TN1987PTC103836,Rangoliya Healthcare Private Limited,,Tamil Nadu,1987-02-27,Active,45600000
U50539TG2009PTC127674,Rangoliya Healthcare India Private Limited,,Telangana,2009-04-20,Under Liquidation,4500000
U27372DL2018PTC146580,Rangoliya Healthcare Private Limited,,Delhi,2018-12-10,Under Liquidation,28600000
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/address-words.test.ts > India after a state is the country, not part of the name > is still part of the name anywhere else
AssertionError: expected [ Array(1) ] to deeply equal [ Array(1) ]
- Expected
+ Received
 Test Files  1 failed | 18 passed (19)
      Tests  1 failed | 510 passed (511)
compared {"ordinary":3259,"generated":2244,"hand":17,"ai":69} different 0
```

## Claude

_2026-12-31T11:55:16.831Z_

The one failure is my own test: I wrote 2023, but the CSV says 2009. Nothing changed across all 5,589 comparison searches. I'll correct the test, commit, and go on to "New Delhi".

## Claude used a tool: Bash

_2026-12-31T11:55:25.918Z_

```json
{
  "command": "cd \"/d/File Share\"; SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad\ncat > $SP/commit.sh <<'E'\nm=\"$1\"; shift; git add -- \"$@\" && git commit -q -m \"$m\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\" -- \"$@\"; git show --stat --format=\"%h %s\" HEAD\nE\nsed -i 's/Telangana 2023/Telangana 2009/' tests/address-words.test.ts\ntimeout 60 npx vitest run tests/address-words.test.ts 2>&1 | grep -E \"FAIL|Tests \" && bash $SP/commit.sh \"Ignore India straight after a state\" src/lib/search/extra-words.ts tests/address-words.test.ts\nmkdir -p $SP/v1 && git archive HEAD src/lib | tar -x -C $SP/v1\ncat > $SP/e2.cjs <<'E'\nconst e=require(\"./edit.cjs\");\ne(\"src/lib/search/extra-words.ts\",[[`const STATES = (Object.keys(STATE_CODES) as State[]).map((state) => ({\n  state,\n  plain: state.toLowerCase().replace(\" \", \"\"),\n  code: STATE_CODES[state].toLowerCase(),\n}));\n`,`const STATES = [\n  ...(Object.keys(STATE_CODES) as State[]).map((state) => ({ state, plain: state.toLowerCase().replace(\" \", \"\") })),\n  // The city, which people type for the state.\n  { state: \"Delhi\" as const, plain: \"newdelhi\" },\n].map((s) => ({ ...s, code: STATE_CODES[s.state].toLowerCase() }));\n`],[`(place === \"end\" && typed.length >= 3 && s.plain.startsWith(typed)),`,`(place === \"end\" && typed.length >= 3 && typed !== \"new\" && s.plain.startsWith(typed)),`]]);\ne(\"tests/address-words.test.ts\",[[`describe(\"India after`,`describe(\"New Delhi is read as Delhi\", () => {\n  it.each([\n    [\"vasundhra chemicals new delhi\", \"vasundhra chemicals delhi\"],\n    [\"new delhi vasundhra chemicals\", \"delhi vasundhra chemicals\"],\n    [\"Vasundhra Chemicals, New Delhi, India\", \"vasundhra chemicals delhi\"],\n    [\"vasundhra chemicals newdelhi\", \"vasundhra chemicals delhi\"],\n    [\"foods in new delhi\", \"foods in delhi\"],\n    [\"new delhi\", \"delhi\"],\n  ])(\"%s gives the same companies as %s\", (typed, same) => {\n    expect(found(typed)[0]).toContain(\", Delhi \");\n    expect(found(typed)).toEqual(found(same));\n    expect(search(typed).stateInText).toEqual(search(same).stateInText);\n  });\n\n  it(\"beside a company number it agrees with Delhi, and disagrees with another state\", () => {\n    expect(search(\"U24354DL2019PTC133291 New Delhi\")).toMatchObject({ numberCheck: null, stateCheck: null });\n    expect(search(\"U16488TG1997PTC100685 New Delhi\").stateCheck).toEqual({ typed: \"Delhi\", actual: \"Telangana\" });\n  });\n\n  it(\"does not read the word new alone as Delhi\", () => {\n    for (const q of [\"new\", \"vasundhra new\", \"New Manthan Logistics\"]) expect(found(q)).toEqual([]);\n  });\n});\n\ndescribe(\"India after`]]);\nE\nnode $SP/e2.cjs\n(timeout 100 npx vitest run > $SP/t.log 2>&1; grep -E \"FAIL|Error:|^\\s*[-+] |Tests |Files\" $SP/t.log | head -30); timeout 100 bash $SP/cmp.sh v1 2; date +%H:%M",
  "description": "Commit fix 1, make fix 2, test and compare",
  "timeout": 280000
}
```

## Tool result

_2026-12-31T11:56:35.074Z_

```
      Tests  5 passed (5)
d0151b2 Ignore India straight after a state

 src/lib/search/extra-words.ts |  6 +++++-
 tests/address-words.test.ts   | 30 ++++++++++++++++++++++++++++++
 2 files changed, 35 insertions(+), 1 deletion(-)
 Test Files  19 passed (19)
      Tests  519 passed (519)
compared {"ordinary":3259,"generated":2244,"hand":17,"ai":69} different 0
17:26
```

## Claude

_2026-12-31T11:56:36.947Z_

Fix 2 passes with nothing else changed. I'll commit it and do the spellings (6).

## Claude used a tool: Bash

_2026-12-31T11:56:43.558Z_

```json
{
  "command": "cd \"/d/File Share\"; SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad\nbash $SP/commit.sh \"Read New Delhi as Delhi\" src/lib/search/extra-words.ts tests/address-words.test.ts\nmkdir -p $SP/v2 && git archive HEAD src/lib | tar -x -C $SP/v2\ncat > $SP/e6.cjs <<'E'\nconst e=require(\"./edit.cjs\");\ne(\"src/lib/search/normalize.ts\",[[`\"pvte\", \"pte\", \"pvrt\"]`,`\"pvte\", \"pte\", \"pvrt\", \"prv\"]`],[`\"limt\", \"litd\"]`,`\"limt\", \"litd\", \"lts\"]`],[`.replace(/\\\\bpvtltd\\\\b/g, \"private limited\")`,`.replace(/\\\\bpvt(ltd|l td)\\\\b/g, \"private limited\")`]]);\ne(\"src/lib/search/extra-words.ts\",[[`[\"the\", \"messrs\", \"ms\",`,`[\"the\", \"messrs\", \"messers\", \"ms\",`]]);\nE\nnode $SP/e6.cjs\ncat > tests/legal-slips.test.ts <<'E'\nimport { readFileSync } from \"node:fs\";\nimport { describe, expect, it } from \"vitest\";\nimport { parseCompaniesCsv } from \"../src/lib/companies/parse-csv\";\nimport { createSearch } from \"../src/lib/search\";\n\nconst search = createSearch(parseCompaniesCsv(readFileSync(\"companies.csv\", \"utf8\")));\nconst ids = (q: string) => search(q).matches.map((m) => m.company.companyNumber);\n\ndescribe(\"more ways to mistype what surrounds a name\", () => {\n  it.each([\"prv ltd\", \"pvt lts\", \"pvtl td\", \"Prv. Lts.\"])(\"%s means Private Limited\", (ending) => {\n    expect(ids(`Manthan Logistics ${ending}`)).toHaveLength(7);\n    expect(ids(`Manthan Logistics ${ending}`)).toEqual(ids(\"Manthan Logistics Pvt Ltd\"));\n    expect(search(`Manthan Logistics ${ending}`).exactNameCount).toBe(5);\n  });\n\n  it(\"leaves out Messers, as it does Messrs\", () => {\n    expect(ids(\"Messers Udayan Packaging\")).toHaveLength(4);\n    expect(ids(\"Messers Udayan Packaging\")).toEqual(ids(\"Messrs Udayan Packaging\"));\n  });\n});\nE\n(timeout 100 npx vitest run > $SP/t.log 2>&1; grep -E \"FAIL|Error:|^\\s*[-+] |Tests |Files\" $SP/t.log | head -30); timeout 100 bash $SP/cmp.sh v2 6; date +%H:%M",
  "description": "Commit fix 2, make fix 6, test and compare",
  "timeout": 280000
}
```

## Tool result

_2026-12-31T11:57:44.132Z_

```
00d7a3f Read New Delhi as Delhi

 src/lib/search/extra-words.ts | 12 ++++++------
 tests/address-words.test.ts   | 24 ++++++++++++++++++++++++
 2 files changed, 30 insertions(+), 6 deletions(-)
 Test Files  20 passed (20)
      Tests  524 passed (524)
compared {"ordinary":3259,"generated":2244,"hand":17,"ai":69} different 0
17:27
```

## Claude

_2026-12-31T11:57:47.208Z_

Fix 6 passes with nothing else changed. Next is matching by sound (5), which I'll also try on a list of names that aren't in the data.

## Claude used a tool: Bash

_2026-12-31T11:58:07.219Z_

```json
{
  "command": "cd \"/d/File Share\"; SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad\nbash $SP/commit.sh \"Accept prv, lts, pvtl td and messers\" src/lib/search/normalize.ts src/lib/search/extra-words.ts tests/legal-slips.test.ts\nmkdir -p $SP/v3 && git archive HEAD src/lib | tar -x -C $SP/v3\ncat > $SP/e5.cjs <<'E'\nconst e=require(\"./edit.cjs\");\ne(\"src/lib/search/correct-first-word.ts\",[[`/** Edits needed to turn`,`/** Fewer letters than this say too little about how a word sounds. */\nconst MIN_LETTERS_BY_SOUND = 6;\n\n/** Edits needed to turn`]]);\nrequire(\"fs\").appendFileSync(\"src/lib/search/correct-first-word.ts\",`\n/** Spellings of the same sound become one: \"yashodeep\" and \"yasodip\" -> \"iasodip\". */\nconst soundOf = (word: string) =>\n  word\n    .replace(/ph/g, \"f\")\n    .replace(/(?<=.)h/g, \"\") // silent, and \"sh\" is typed as \"s\"\n    .replace(/ee/g, \"i\")\n    .replace(/oo/g, \"u\")\n    .replace(/w/g, \"v\")\n    .replace(/z/g, \"j\")\n    .replace(/y/g, \"i\")\n    .replace(/(.)\\\\1+/g, \"$1\");\n\n/**\n * The same, by sound: \"washundhara\" -> \"vasundhra\". The whole word has to be there. Null\n * unless one word is clearly the closest, with one mistake at most besides the sounds.\n */\nexport function correctBySound(typed: string, firstWords: ReadonlySet<string>): string | null {\n  if (typed.length < MIN_LETTERS_BY_SOUND || !/^[a-z]+$/.test(typed)) return null;\n  const sound = soundOf(typed);\n  const close = [...firstWords]\n    .map((word) => ({ word, sound: soundOf(word) }))\n    .filter((w) => w.sound[0] === sound[0])\n    .map((w) => ({ word: w.word, edits: editDistance(sound, w.sound) }))\n    .filter((w) => w.edits <= 1)\n    .sort((a, b) => a.edits - b.edits);\n  const [best, next] = close;\n  return best && best.edits !== next?.edits ? best.word : null;\n}\n`);\ne(\"src/lib/search/index.ts\",[[`import { correctFirstWord }`,`import { correctBySound, correctFirstWord }`],[`    const word = correctFirstWord(typed, firstWords);\n    if (!word) return null;\n    const corrected = text.replace(new RegExp(\\`\\\\\\\\b\\${typed}\\\\\\\\b\\`, \"i\"), word);\n    return findChanged([{ text: corrected, words: [word] }]);\n`,`    const words = [correctFirstWord(typed, firstWords), correctBySound(typed, firstWords)];\n    const isTyped = new RegExp(\\`\\\\\\\\b\\${typed}\\\\\\\\b\\`, \"i\");\n    return findChanged(\n      words.flatMap((word) => (word ? [{ text: text.replace(isTyped, word), words: [word] }] : [])),\n    );\n`]]);\ne(\"tests/correct-first-word.test.ts\",[[`import { correctFirstWord }`,`import { correctBySound, correctFirstWord }`]]);\nrequire(\"fs\").appendFileSync(\"tests/correct-first-word.test.ts\",`\ndescribe(\"a first word spelled the way it sounds\", () => {\n  it.each([\n    [\"yasodip agro\", \"yashodeep agro\", 7, \"Yashodeep Agro\"],\n    [\"washundhara\", \"vasundhra\", 37, \"Vasundhra\"],\n    [\"zefirus steels\", \"zephyrus steels\", 2, \"Zephyrus Steels\"],\n    [\"oodayan\", \"udayan\", 34, \"Udayan\"],\n  ])(\"%s finds what %s finds, as a correction\", (typed, right, count, words) => {\n    expect(ids(typed)).toHaveLength(count);\n    expect(ids(typed)).toEqual(ids(right));\n    for (const m of search(typed).matches) expect(m.reason.type).toBe(\"misspelling\");\n    expect(notice(typed)?.title).toBe(\\`Showing results for “\\${words}”\\`);\n  });\n\n  it.each([\"zomato\", \"flipkart\", \"lakshmi\", \"lakshmi foods\", \"yasodip zomato\"])(\"%s finds nothing\", (q) =>\n    expect(search(q)).toMatchObject({ status: \"no_match\", matches: [] }),\n  );\n\n  const words = new Set([\"yashodeep\", \"udayan\", \"manthara\", \"mantharo\"]);\n  it.each([\n    [\"yasodip\", \"yashodeep\"],\n    [\"yasodap\", \"yashodeep\"], // one mistake besides the sounds\n    [\"yasadap\", null], // two\n    [\"udian\", null], // too short\n    [\"mantari\", null], // fits two words equally well\n    [\"mantaro\", \"mantharo\"], // one of the two is clearly closer\n  ])(\"%s: %s\", (typed, word) => expect(correctBySound(typed, words)).toBe(word));\n});\n`);\nE\nnode $SP/e5.cjs\ncat > $SP/real.mts <<'E'\nimport {readFileSync} from \"node:fs\";const N=\"file:///D:/File%20Share/src/lib/\";const {parseCompaniesCsv}=await import(N+\"companies/parse-csv.ts\");\nconst B=(await import(N+\"search/index.ts\")).createSearch,A=(await import(\"file:///\"+process.argv[2]+\"/src/lib/search/index.ts\")).createSearch;const cs=parseCompaniesCsv(readFileSync(\"companies.csv\",\"utf8\")),a=A(cs),b=B(cs);\nconst l=\"Sahara,Indian Oil,Indiana,Infosys,Maruti,Mahindra,Reliance,Vedanta,Chandan,Girish,Bluestar,Haldiram,Havells,Hindalco,Hindustan,Bharat,Bharti,Britannia,Lakshmi,Laxmi,Kirloskar,Kingfisher,Kalyan,Videocon,Voltas,Vodafone,Vardhman,Vasant,Vasantha,Vasudha,Vasudeva,Vasanthi,Siemens,Sundaram,Shriram,Sahyog,Sahadev,Jindal,Jaypee,Jubilant,Jaldhar,Jalandhar,Patanjali,Pidilite,Piramal,Parvathy,Pantaloons,Colgate,Canara,Devyani,Devaki,Devika,Emami,Eveready,Escorts,Godrej,Grasim,Glenmark,Girija,Giridhar,Marico,Manappuram,Mankind,Muthoot,Mandhana,Manthra,Mathura,Nestle,Nilkamal,Nilima,Nilesh,Oberoi,Orient,Oriental,Quantum,Raymond,Ranbaxy,Rajesh,Rallis,Rangila,Tarangan,Tarini,Trident,Torrent,Thermax,Ultratech,Unilever,Udaipur,Udyogi,Udaya,Welspun,Western,Whitefield,Yamaha,Yashoda,Yashodhan,Yashodhara,Yeshwant,Yashraj,Zerodha,Zensar,Zephyr,Aditya,Apollo,Arvind,Arohi,Aaryan,Amazon,Falguni,Finolex,Fabindia,Kaveri,Kavitha,Kaviraj,Indrani,Indira,Indrajit,Harbour,Harbhajan,Chandrika,Chandini,Chandni,Zomato,Flipkart,Swiggy\".split(\",\");\nlet n=0;for(const x of l){const p=a(x),q=b(x);if(!p.matches.length&&q.matches.length){n++;console.log(x,\"->\",q.correctedTo?.words.map((w:any)=>w.text).join(\" \"))}}console.log(l.length,\"unlisted names,\",n,\"newly corrected\");\nE\n(timeout 100 npx vitest run > $SP/t.log 2>&1; grep -E \"FAIL|Error:|^\\s*[-+] |Tests |Files\" $SP/t.log | head -30); npx tsx $SP/real.mts $(cygpath -m $SP/v3); timeout 100 bash $SP/cmp.sh v3 5; date +%H:%M",
  "description": "Commit fix 6, add matching by sound, test and compare",
  "timeout": 280000
}
```

## Tool result

_2026-12-31T11:59:33.906Z_

```
8c27c6a Accept prv, lts, pvtl td and messers

 src/lib/search/extra-words.ts |  2 +-
 src/lib/search/normalize.ts   |  6 +++---
 tests/legal-slips.test.ts     | 20 ++++++++++++++++++++
 3 files changed, 24 insertions(+), 4 deletions(-)
 Test Files  21 passed (21)
      Tests  546 passed (546)
125 unlisted names, 0 newly corrected
compared {"ordinary":3259,"generated":2244,"hand":17,"ai":69} different 0
17:29
```

## Claude

_2026-12-31T11:59:38.305Z_

No unlisted name gets newly corrected, and no existing search changed. I'll commit that and start fix 3, the only one that should change existing results.

## Claude used a tool: Bash

_2026-12-31T11:59:48.079Z_

```json
{
  "command": "cd \"/d/File Share\"; SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad\nbash $SP/commit.sh \"Correct a first word spelled the way it sounds\" src/lib/search/correct-first-word.ts src/lib/search/index.ts tests/correct-first-word.test.ts\nmkdir -p $SP/v5 && git archive HEAD src/lib | tar -x -C $SP/v5\ncat > $SP/e3.cjs <<'E'\nconst e=require(\"./edit.cjs\");\ne(\"src/lib/search/index.ts\",[\n[`  /** The words every result corrects to, or null when they differ. */\n  function findCorrection({ matches, query, changed }: NameSearch): Correction | null {`,`  /** The words every result corrects to, or null when they differ. */\n  function findCorrectedWords({ matches, query, changed }: NameSearch): CorrectedWord[] | null {`],\n[`      const written = reason.field === \"oldName\" ? company.oldName! : company.name;\n      const name = parseName(written);\n      const display`,`      const written = matchedName({ company, reason });\n      const name = parseName(written);\n      const display`],\n[`      if (!fit) return { words: [], form: name.form };\n      const words = fit.positions`,`      if (!fit) return [];\n      return fit.positions`],\n[`          return { text: display[i]!, corrected: !typedRight };\n        });\n      return { words, form: name.form };\n    });`,`          return { text: display[i]!, corrected: !typedRight };\n        });\n    });`],\n[`    if (first.words.length === 0 || results.some((r) => same(r.words) !== same(first.words))) return null;\n\n    // A typed`,`    return first.length === 0 || results.some((words) => same(words) !== same(first)) ? null : first;\n  }\n\n  /** What the correct spelling finds, in the same order. Without this, \"agto\" misses some of \"agro\". */\n  function findAsCorrected(found: NameSearch, words: CorrectedWord[]): NameSearch {\n    const text = [...words.map((w) => w.text), found.query.form ?? \"\"].join(\" \").trim();\n    const right = findChanged([{ text, words: found.changed }]);\n    return right ? { ...found, matches: right.matches, searchedText: text } : found;\n  }\n\n  /** What the page says about the correction. */\n  function describeCorrection(corrected: CorrectedWord[], { matches, query }: NameSearch): Correction {\n    // A typed`],\n[`results.every((r) => r.form === query.form) ? query.form : null;`,`matches.every((m) => parseName(matchedName(m)).form === query.form) ? query.form : null;`],\n[`      words: [...first.words, ...endingWords],`,`      words: [...corrected, ...endingWords],`],\n[`    const { matches, query, searchedText, state, status, year, ignored } = found;\n`,`    const corrected = findCorrectedWords(found);\n    if (corrected) found = findAsCorrected(found, corrected);\n    const { matches, query, searchedText, state, status, year, ignored } = found;\n`],\n[`      correctedTo: findCorrection(found),`,`      correctedTo: corrected && describeCorrection(corrected, found),`],\n[`const tieBreak = (c: Company)`,`/** The name that was matched, as written in the list. */\nconst matchedName = ({ company, reason }: Pick<Match, \"company\" | \"reason\">) =>\n  reason.field === \"oldName\" ? company.oldName! : company.name;\n\nconst tieBreak = (c: Company)`]]);\nE\nnode $SP/e3.cjs; npx prettier --version >/dev/null 2>&1; npx tsc --noEmit 2>&1 | grep -E \"src/lib|tests/\" \ngit diff -- src/lib | head -120\n(timeout 100 npx vitest run > $SP/t.log 2>&1; grep -E \"FAIL|Error:|^\\s*[-+] |Tests |Files\" $SP/t.log | head -50); timeout 100 bash $SP/cmp.sh v5 3 14; diff $SP/quality-base.txt $SP/quality-3.txt && echo quality report identical; date +%H:%M",
  "description": "Commit fix 5, make fix 3, test and compare",
  "timeout": 290000
}
```

## Tool result

_2026-12-31T12:01:02.097Z_

```
a003a6c Correct a first word spelled the way it sounds

 src/lib/search/correct-first-word.ts | 32 ++++++++++++++++++++++++++++++++
 src/lib/search/index.ts              | 11 ++++++-----
 tests/correct-first-word.test.ts     | 30 +++++++++++++++++++++++++++++-
 3 files changed, 67 insertions(+), 6 deletions(-)
diff --git a/src/lib/search/index.ts b/src/lib/search/index.ts
index 551431a..fb4cbdd 100644
--- a/src/lib/search/index.ts
+++ b/src/lib/search/index.ts
@@ -280,6 +280,10 @@ function bestReason(q: Query, entry: Entry, allowTypos: boolean, legalGuess: Leg
   return best;
 }
 
+/** The name that was matched, as written in the list. */
+const matchedName = ({ company, reason }: Pick<Match, "company" | "reason">) =>
+  reason.field === "oldName" ? company.oldName! : company.name;
+
 const tieBreak = (c: Company) => [c.name, c.state, c.incorporated, c.companyNumber].join("|");
 
 export function createSearch(companies: readonly Company[]) {
@@ -424,19 +428,19 @@ export function createSearch(companies: readonly Company[]) {
   }
 
   /** The words every result corrects to, or null when they differ. */
-  function findCorrection({ matches, query, changed }: NameSearch): Correction | null {
+  function findCorrectedWords({ matches, query, changed }: NameSearch): CorrectedWord[] | null {
     const isSpelling = ({ reason }: Match) =>
       reason.type === "misspelling" && reason.field !== "companyNumber";
     if (matches.length === 0 || !matches.every(isSpelling)) return null;
 
     const typed = query.base.split(" ");
     const results = matches.map(({ company, reason }) => {
-      const written = reason.field === "oldName" ? company.oldName! : company.name;
+      const written = matchedName({ company, reason });
       const name = parseName(written);
       const display = written.replace(/[()]/g, "").split(" ");
       const fit = pairMisspelt(typed, name, "after_name") ?? pairMisspelt(typed, name, "always");
-      if (!fit) return { words: [], form: name.form };
-      const words = fit.positions
+      if (!fit) return [];
+      return fit.positions
         .sort((a, b) => a - b)
         .filter((i) => !LEGAL_WORDS.has(name.words[i]!))
         .map((i): CorrectedWord => {
@@ -446,21 +450,30 @@ export function createSearch(companies: readonly Company[]) {
           );
           return { text: display[i]!, corrected: !typedRight };
         });
-      return { words, form: name.form };
     });
     const first = results[0]!;
     const same = (words: CorrectedWord[]) => words.map((w) => w.text.toLowerCase()).join(" ");
-    if (first.words.length === 0 || results.some((r) => same(r.words) !== same(first.words))) return null;
+    return first.length === 0 || results.some((words) => same(words) !== same(first)) ? null : first;
+  }
+
+  /** What the correct spelling finds, in the same order. Without this, "agto" misses some of "agro". */
+  function findAsCorrected(found: NameSearch, words: CorrectedWord[]): NameSearch {
+    const text = [...words.map((w) => w.text), found.query.form ?? ""].join(" ").trim();
+    const right = findChanged([{ text, words: found.changed }]);
+    return right ? { ...found, matches: right.matches, searchedText: text } : found;
+  }
 
+  /** What the page says about the correction. */
+  function describeCorrection(corrected: CorrectedWord[], { matches, query }: NameSearch): Correction {
     // A typed ending is only repeated when it is true of every result.
-    const ending = query.form !== null && results.every((r) => r.form === query.form) ? query.form : null;
+    const ending = query.form !== null && matches.every((m) => parseName(matchedName(m)).form === query.form) ? query.form : null;
     const endingWords = (ending?.split(" ") ?? []).map((w) => ({
       text: w[0]!.toUpperCase() + w.slice(1),
       corrected: false,
     }));
     const viaOldName = matches.filter((m) => m.reason.field === "oldName").length;
     return {
-      words: [...first.words, ...endingWords],
+      words: [...corrected, ...endingWords],
       oldName: viaOldName === 0 ? "none" : viaOldName === matches.length ? "all" : "some",
     };
   }
@@ -676,6 +689,8 @@ export function createSearch(companies: readonly Company[]) {
       found = findSplit(rest || text) ?? found;
     }
     if (found.matches.length === 0) found = findCorrected(rest || text, found.query) ?? found;
+    const corrected = findCorrectedWords(found);
+    if (corrected) found = findAsCorrected(found, corrected);
     const { matches, query, searchedText, state, status, year, ignored } = found;
 
     if (matches.length === 0) {
@@ -703,7 +718,7 @@ export function createSearch(companies: readonly Company[]) {
       searchedText,
       ignoredWords: ignored,
       yearInText: year ? { year, inYear: shownInYear } : null,
-      correctedTo: findCorrection(found),
+      correctedTo: corrected && describeCorrection(corrected, found),
       statusInText: status === filters.status ? null : status,
       stateInText: state && {
         state,
 Test Files  21 passed (21)
      Tests  546 passed (546)
compared {"ordinary":3259,"generated":2244,"hand":17,"ai":69} different 821

ordinary | only wording/highlight text: 367
  Chadika Textiles: 5 -> 5 (Chandika Textiles)
  Eveline Foods: 1 -> 1 (Everline Foods)
  Sahadriya Healthcare: 3 -> 3 (Sahyadriya Healthcare)
  Kavriya Trading: 6 -> 6 (Kaveriya Trading)
  Manhan Steels India: 1 -> 1 (Manthan Steels India)
  Nilirica Foods: 3 -> 3 (Nilgirica Foods)
  Zepyrus Electricals: 4 -> 4 (Zephyrus Electricals)
  Wesbrooke Steels: 5 -> 5 (Westbrooke Steels)
  Ranoliya Healthcare: 3 -> 3 (Rangoliya Healthcare)
  Kavriya Foods: 3 -> 3 (Kaveriya Foods)
  Lotsfield Textiles India: 2 -> 2 (Lotusfield Textiles India)
  Zepyrus Healthcare India: 3 -> 3 (Zephyrus Healthcare India)
  Orcidale Electricals India: 2 -> 2 (Orchidale Electricals India)
  Vasndhra Agro India: 1 -> 1 (Vasundhra Agro India)

ordinary | same companies, new order: 36
  Paratiya Agro: 3 -> 3 (Parvatiya Agro)
  Paratiya Textiles: 3 -> 3 (Parvatiya Textiles)
  Quilon Packaging: 3 -> 3 (Quillon Packaging)
  Udaan Agro: 4 -> 4 (Udayan Agro)
  Manhan Electricals: 3 -> 3 (Manthan Electricals)
  Manhan Foods: 3 -> 3 (Manthan Foods)
  Paratiya Foods: 4 -> 4 (Parvatiya Foods)
  Girar Foods: 2 -> 2 (Girnar Foods)
  Udaan Chemicals: 4 -> 4 (Udayan Chemicals)
  Eveline Steels: 4 -> 4 (Everline Steels)
  Quilon Agro: 5 -> 5 (Quillon Agro)
  Paratiya Packaging: 4 -> 4 (Parvatiya Packaging)
  Nilirica Healthcare: 2 -> 2 (Nilgirica Healthcare)
  Orcidale Trading: 2 -> 2 (Orchidale Trading)

generated | only wording/highlight text: 372
  qullon agro india: 2 -> 2 (Quillon Agro India)
  nilgirca foods: 3 -> 3 (Nilgirica Foods)
  kaveiya foods: 3 -> 3 (Kaveriya Foods)
  nilgrica packaging: 3 -> 3 (Nilgirica Packaging)
  ginar infra: 3 -> 3 (Girnar Infra)
  wetbrooke trading: 2 -> 2 (Westbrooke Trading)
  pavatiya infra: 3 -> 3 (Parvatiya Infra)
  lousfield textiles: 3 -> 3 (Lotusfield Textiles)
  ranoliya chemicals: 4 -> 4 (Rangoliya Chemicals)
  vasundha software: 3 -> 3 (Vasundhra Software)
  parvtiya foods india: 1 -> 1 (Parvatiya Foods India)
  idrayani electricals india: 1 -> 1 (Indrayani Electricals India)
  jaldhaa agro: 3 -> 3 (Jaldhara Agro)
  quilon chemicals: 3 -> 3 (Quillon Chemicals)

generated | same companies, new order: 26
  vasundha agro: 4 -> 4 (Vasundhra Agro)
  vausndhra agro: 4 -> 4 (Vasundhra Agro)
  udaan textiles: 4 -> 4 (Udayan Textiles)
  girar chemicals: 3 -> 3 (Girnar Chemicals)
  mnthan electricals: 3 -> 3 (Manthan Electricals)
  udaayn textiles: 4 -> 4 (Udayan Textiles)
  grinar chemicals: 3 -> 3 (Girnar Chemicals)
  manhtan electricals: 3 -> 3 (Manthan Electricals)
  indrayani healthcre: 5 -> 5 (Indrayani Healthcare)
  idrayani healthcae: 5 -> 5 (Indrayani Healthcare)
  mathan agro: 3 -> 3 (Manthan Agro)
  udayn electricals: 5 -> 5 (Udayan Electricals)
  everine steels: 4 -> 4 (Everline Steels)
  udayn agro: 4 -> 4 (Udayan Agro)

hand | only wording/highlight text: 2
  kaveria trading: 6 -> 6 (Kaveriya Trading)
  blue peak software: 4 -> 4 (Bluepeak Software)

hand | same companies, new order: 1
  Vasundhara Agro: 4 -> 4 (Vasundhra Agro)

ai | only wording/highlight text: 16
  Kaveria Trading Private Limited: 6 -> 6 (Kaveriya Trading Private Limited)
  Sahyadriya Health Care Private Limited: 3 -> 3 (Sahyadriya Healthcare Private Limited)
  Udayan Health Care Limited: 5 -> 5 (Udayan Healthcare)
  Zefyrus Electricals Private Limited: 4 -> 4 (Zephyrus Electricals)
  Qwillon Agro India Private Limited: 2 -> 2 (Quillon Agro India Private Limited)
  Kaveria Trading India Private Limited: 1 -> 1 (Kaveriya Trading India Private Limited)
  Vasundhara Chemicals Private Limited: 5 -> 5 (Vasundhra Chemicals Private Limited)
  Udayan Health-care Limited: 5 -> 5 (Udayan Healthcare)
  Rangolia Trading India Private Limited: 1 -> 1 (Rangoliya Trading India Private Limited)
  Blue Peak Software India Pvt Ltd: 2 -> 2 (Bluepeak Software India Private Limited)
  Blue Peak Software Private Limited: 4 -> 4 (Bluepeak Software Private Limited)
  Rangolia Trading Limited: 3 -> 3 (Rangoliya Trading)
  Vasundhara Agro India Limited: 1 -> 1 (Vasundhra Agro India Limited)
  Udayan Infrastructure Limited: 1 -> 1 (Udayan Infra Limited)

ai | same companies, new order: 1
  Vasundhara Agro Private Limited: 4 -> 4 (Vasundhra Agro)
quality report identical
17:31
```

## Claude (thinking)

_2026-12-31T12:01:10.096Z_

No companies are lost and all tests pass; I'm checking that the 757 internal-text differences leave highlighting and messages unchanged, then trying more slips.



## Claude used a tool: Bash

_2026-12-31T12:01:24.682Z_

```json
{
  "command": "cd \"/d/File Share\"; SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; W=$(cygpath -m $SP)\ncat > $SP/w.cjs <<'E'\nconst e=require(\"./edit.cjs\");\ne(\"src/lib/search/index.ts\",[[`    const ending = query.form !== null && matches.every((m) => parseName(matchedName(m)).form === query.form) ? query.form : null;\n`,`    const allHaveIt = matches.every((m) => parseName(matchedName(m)).form === query.form);\n    const ending = allHaveIt ? query.form : null;\n`]]);\ne(\"tests/spelling.test.ts\",[[`describe(\"7. spelling corrected to different names\"`,`describe(\"a corrected name shows what the right spelling shows, in the same order\", () => {\n  const ids = (q: string) => search(q).matches.map((m) => m.company.companyNumber);\n  it.each([\n    [\"yashodeep agto\", \"Yashodeep Agro\", 7],\n    [\"yashodeep agto pvt ltd\", \"Yashodeep Agro Pvt Ltd\", 7],\n    [\"vasundhra agor\", \"Vasundhra Agro\", 4],\n    [\"queelon steels\", \"Quillon Steels\", 6],\n    [\"Vasundhara Agro\", \"Vasundhra Agro\", 4],\n    [\"yashodeep agto delhi\", \"Yashodeep Agro Delhi\", 7],\n  ])(\"%s\", (typed, right, count) => {\n    expect(ids(typed)).toHaveLength(count);\n    expect(ids(typed)).toEqual(ids(right));\n    for (const m of search(typed).matches) expect(m.reason.type).toBe(\"misspelling\");\n    expect(notice(typed)?.title).toBe(\"Showing results for “\" + right.split(\" \").slice(0, 2).join(\" \") + \"”\");\n  });\n});\n\ndescribe(\"7. spelling corrected to different names\"`]]);\nE\nnode $SP/w.cjs\ncat > $SP/v.mts <<'E'\nimport {readFileSync} from \"node:fs\";const [,,dir,p]=process.argv;const N=\"file:///D:/File%20Share/src/lib/\";const part=+p!;\nconst {parseCompaniesCsv}=await import(N+\"companies/parse-csv.ts\");const {matchedWords}=await import(N+\"highlight.ts\");const A=(await import(\"file:///\"+dir+\"/v5/src/lib/search/index.ts\")).createSearch,B=(await import(N+\"search/index.ts\")).createSearch;\nconst cs=parseCompaniesCsv(readFileSync(\"companies.csv\",\"utf8\")),a=A(cs),b=B(cs);const ids=(r:any)=>r.matches.map((m:any)=>m.company.companyNumber);\nconst hl=(r:any)=>new Map(r.matches.map((m:any)=>[m.company.companyNumber,m.reason.field===\"name\"?matchedWords([r.searchedText],m.company.name).join():\"\"]));\nconst d=[0,1,2,3].flatMap(i=>[]);const listed=(JSON.parse(readFileSync(dir+\"/changes-3.json\",\"utf8\")) as string[][]).map(x=>x[2]!.replace(/: \\d+ -> \\d+.*$/,\"\"));\nconst bases=[...new Set(cs.map((c:any)=>c.name.replace(/ \\(?India\\)?/,\"\").replace(/ (Private )?Limited$/,\"\")))] as string[];\nconst slips=bases.flatMap(n=>{const[x,y]=n.split(\" \") as [string,string];const sw=y.slice(0,-2)+y.at(-1)+y.at(-2);return [`${x} ${sw}`,`${x} ${y.slice(0,2)}${y.slice(3)}`,`${x.slice(0,2)}${x.slice(3)} ${y.slice(0,4)}`,`${x} ${sw} pvt ltd`,`${x} ${sw} ltd`,`${y} ${x.slice(0,2)}${x.slice(3)}`,`${x.slice(0,2)}${x.slice(3)} ${y.slice(0,1)}`]});\nconst T:any={},E:any={};const add=(k:string,q:string)=>{T[k]=(T[k]??0)+1;(E[k]??=[]).push(q)};\nfor(const[src,qs]of [[\"listed\",listed],[\"slip\",slips]] as const)for(const[i,q]of qs.entries()){if(i%4!==part)continue;const x=a(q),y=b(q);const i1=ids(x),i2=ids(y);T[src]=(T[src]??0)+1;\n if(JSON.stringify(x.correctedTo)!==JSON.stringify(y.correctedTo))add(src+\" correction text\",q+\" \"+JSON.stringify(x.correctedTo)+\" => \"+JSON.stringify(y.correctedTo));\n const h1=hl(x),h2=hl(y);if(i1.some((n:string)=>h2.has(n)&&h1.get(n)!==h2.get(n)))add(src+\" highlight\",`${q} (${x.searchedText} => ${y.searchedText})`);\n if(i1.some((n:string)=>!i2.includes(n)))add(src+\" LOST\",`${q} ${i1.length}->${i2.length} ${y.searchedText}`);else if(i2.length>i1.length)add(src+\" more\",`${q} ${i1.length}->${i2.length}`);else if(i1.join()!==i2.join())add(src+\" order\",q);\n if(y.correctedTo){const right=b(y.searchedText);if(ids(right).join()!==i2.join()&&!y.stateInText&&!y.yearInText)add(src+\" NOT same as right spelling\",q+\" / \"+y.searchedText)}}\nconsole.log(JSON.stringify({T,E}));\nE\nfor p in 0 1 2; do timeout 100 npx tsx $SP/v.mts $W $p > $SP/v$p.json 2>$SP/v$p.err & done; timeout 100 npx tsx $SP/v.mts $W 3 > $SP/v3.json 2>$SP/v3.err; wait\ncat $SP/v?.err; node -e 'const fs=require(\"fs\");const T={},E={};for(const p of[0,1,2,3]){const j=JSON.parse(fs.readFileSync(process.argv[1]+\"/v\"+p+\".json\"));for(const k in j.T)T[k]=(T[k]??0)+j.T[k];for(const k in j.E)(E[k]??=[]).push(...j.E[k])}console.log(T);for(const k in E)console.log(k+\"\\n  \"+E[k].slice(0,10).join(\"\\n  \"))' $W\nnpx vitest run 2>&1 | grep -E \"FAIL|Error:|Tests |Files\"; date +%H:%M",
  "description": "Check fix 3 for highlighting, messages and lost companies",
  "timeout": 240000
}
```

## Tool result

_2026-12-31T12:02:54.268Z_

```
{
  listed: 821,
  'listed order': 64,
  slip: 1820,
  'slip more': 52,
  'slip order': 215,
  'slip correction text': 7
}
listed order
  Paratiya Textiles
  Udaan Agro
  Manhan Electricals
  vasundha agro
  Vasundhara Agro Private Limited
  Quilon Agro
  Nilirica Healthcare
  Orcidale Trading
  udaan textiles
  girar chemicals
slip more
  Quillon Agor pvt ltd 3->5
  Yashodeep Ago 5->7
  Harbourly Ago 1->3
  Nilgirica Agor pvt ltd 1->3
  Devgiri Agor pvt ltd 2->3
  Parvatiya Agor 2->3
  Parvatiya Agor ltd 2->3
  Indrayani Agor 1->3
  Indrayani Agor ltd 1->3
  Jaldhara Agor 2->3
slip order
  Manthan Steesl
  Manthan Steesl ltd
  Kaeriya Chem
  Kaeriya C
  Agro Habourly
  Vaundhra Pack
  Vaundhra P
  Rangoliya Steesl pvt ltd
  Falconry Sotware
  Software Faconry
slip correction text
  Harbourly Ago {"words":[{"text":"Harbourly","corrected":false},{"text":"Agro","corrected":true}],"oldName":"all"} => {"words":[{"text":"Harbourly","corrected":false},{"text":"Agro","corrected":true}],"oldName":"some"}
  Nilgirica Agor pvt ltd {"words":[{"text":"Nilgirica","corrected":false},{"text":"Agro","corrected":true},{"text":"Private","corrected":false},{"text":"Limited","corrected":false}],"oldName":"none"} => {"words":[{"text":"Nilgirica","corrected":false},{"text":"Agro","corrected":true}],"oldName":"none"}
  Vasundhra Agor pvt ltd {"words":[{"text":"Vasundhra","corrected":false},{"text":"Agro","corrected":true},{"text":"Private","corrected":false},{"text":"Limited","corrected":false}],"oldName":"some"} => {"words":[{"text":"Vasundhra","corrected":false},{"text":"Agro","corrected":true}],"oldName":"some"}
  Udayan Agor pvt ltd {"words":[{"text":"Udayan","corrected":false},{"text":"Agro","corrected":true},{"text":"Private","corrected":false},{"text":"Limited","corrected":false}],"oldName":"some"} => {"words":[{"text":"Udayan","corrected":false},{"text":"Agro","corrected":true}],"oldName":"some"}
  Harbourly Agor pvt ltd {"words":[{"text":"Harbourly","corrected":false},{"text":"Agro","corrected":true},{"text":"Private","corrected":false},{"text":"Limited","corrected":false}],"oldName":"all"} => {"words":[{"text":"Harbourly","corrected":false},{"text":"Agro","corrected":true}],"oldName":"some"}
  Harbourly Agor {"words":[{"text":"Harbourly","corrected":false},{"text":"Agro","corrected":true}],"oldName":"all"} => {"words":[{"text":"Harbourly","corrected":false},{"text":"Agro","corrected":true}],"oldName":"some"}
  Harbourly Agor ltd {"words":[{"text":"Harbourly","corrected":false},{"text":"Agro","corrected":true}],"oldName":"all"} => {"words":[{"text":"Harbourly","corrected":false},{"text":"Agro","corrected":true}],"oldName":"some"}
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/pasted-text.test.ts > company numbers inside pasted text > works for every company as 'name CIN: number'
TestTimeoutError: Test timed out in 5000ms.
 Test Files  1 failed | 21 passed (22)
      Tests  1 failed | 556 passed (557)
17:32
```

## Claude (thinking)

_2026-12-31T12:02:59.344Z_

Fix 3 changed nothing for the worse; one unrelated test timed out under load, and I'm checking it before committing.



## Claude used a tool: Bash

_2026-12-31T12:03:04.676Z_

```json
{
  "command": "cd \"/d/File Share\"; SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; W=$(cygpath -m $SP)\ngit status --short -- tests quality src/lib\nnpx vitest run tests/pasted-text.test.ts --reporter=verbose 2>&1 | grep -E \"every company|Tests |Duration\"\ncat > $SP/list.mts <<'E'\nimport {readFileSync,writeFileSync} from \"node:fs\";const dir=process.argv[2];const N=\"file:///D:/File%20Share/src/lib/\";\nconst {parseCompaniesCsv}=await import(N+\"companies/parse-csv.ts\");const A=(await import(\"file:///\"+dir+\"/v5/src/lib/search/index.ts\")).createSearch,B=(await import(N+\"search/index.ts\")).createSearch;const cs=parseCompaniesCsv(readFileSync(\"companies.csv\",\"utf8\")),a=A(cs),b=B(cs);\nconst rows=JSON.parse(readFileSync(dir+\"/changes-3.json\",\"utf8\")).filter((x:any)=>x[1]===\"same companies, new order\");const seen=new Set<string>();const out:string[]=[];const first=(r:any)=>{const m=r.matches[0];return `${m.company.name}${m.reason.field===\"oldName\"?` (formerly ${m.company.oldName})`:\"\"}, ${m.company.state}`};let moved=0;\nfor(const r of rows){const q=r[2].replace(/: \\d+ -> .*$/,\"\");if(seen.has(q))continue;seen.add(q);const x=a(q),y=b(q);const same=first(x)===first(y)&&x.matches[0].company.companyNumber===y.matches[0].company.companyNumber;if(!same)moved++;out.push(`${q.padEnd(34)}${same?\"same first\":`${first(x)}  ->  ${first(y)}`}`)}\nwriteFileSync(\"quality/corrected-order-changes.txt\",`Every search whose order changed when a corrected name began to show what the right\nspelling shows, in the same order. Compared on 3,259 ordinary searches, the 2,261 of the\nquality report and the 69 written by an AI. All of them show the same companies as before.\n\ntyped                             first company: before  ->  now\n${out.join(\"\\n\")}\n`);console.log(rows.length,\"rows\",out.length,\"distinct\",moved,\"with another first company\");\nE\nnpx tsx $SP/list.mts $W; cat quality/corrected-order-changes.txt",
  "description": "Recheck the timed-out test and list every order change",
  "timeout": 90000
}
```

## Tool result

_2026-12-31T12:03:21.786Z_

```
 M src/lib/search/index.ts
 M tests/spelling.test.ts
?? src/lib/focus-search.ts
 ✓ tests/pasted-text.test.ts > company numbers inside pasted text > works for every company as 'name CIN: number' 2042ms
 ✓ tests/pasted-text.test.ts > filters without any text > lists every company in the state, A to Z 2ms
      Tests  66 passed (66)
   Duration  3.87s (tests 91%, import 5%, transform 3%)
64 rows 64 distinct 10 with another first company
Every search whose order changed when a corrected name began to show what the right
spelling shows, in the same order. Compared on 3,259 ordinary searches, the 2,261 of the
quality report and the 69 written by an AI. All of them show the same companies as before.

typed                             first company: before  ->  now
Paratiya Agro                     same first
Paratiya Textiles                 same first
Quilon Packaging                  same first
Udaan Agro                        same first
Manhan Electricals                same first
Manhan Foods                      Manthan Foods India Private Limited, Karnataka  ->  Tarangini Agro Private Limited (formerly Manthan Foods Pvt Ltd), Gujarat
Paratiya Foods                    same first
Girar Foods                       Girnar Foods India Private Limited, Telangana  ->  Tarangini Electricals India Private Limited (formerly Girnar Foods Pvt Ltd), Gujarat
vasundha agro                     same first
vausndhra agro                    same first
Vasundhara Agro                   same first
Vasundhara Agro Private Limited   same first
Udaan Chemicals                   same first
Eveline Steels                    same first
Quilon Agro                       same first
Paratiya Packaging                same first
Nilirica Healthcare               Nilgirica Healthcare India Limited, Delhi  ->  Devgiri Agro India Private Limited (formerly Nilgirica Healthcare Private Limited), Gujarat
Orcidale Trading                  Orchidale Trading (India) Private Limited, Maharashtra  ->  Udayan Chemicals India Private Limited (formerly Orchidale Trading Private Limited), Telangana
udaan textiles                    same first
girar chemicals                   same first
mnthan electricals                same first
udaayn textiles                   same first
grinar chemicals                  same first
manhtan electricals               same first
indrayani healthcre               same first
idrayani healthcae                same first
Kavriya Chemicals                 same first
Vasndhra Packaging                same first
Falonry Software                  same first
Udaan Textiles                    same first
Vasndhra Healthcare               same first
Quilon Textiles                   same first
Vasndhra Textiles                 same first
Ranoliya Steels                   Rangoliya Steels India Private Limited, Gujarat  ->  Bluepeak Packaging India Private Limited (formerly Rangoliya Steels Private Limited), Gujarat
Sahadriya Infra                   Sahyadriya Infra India Private Limited, Rajasthan  ->  Yashodeep Chemicals Private Limited (formerly Sahyadriya Infra Private Limited), Rajasthan
Yasodeep Infra                    Yashodeep Infra India Limited, Delhi  ->  Devgiri Healthcare India Limited (formerly Yashodeep Infra Limited), Gujarat
mathan agro                       same first
udayn electricals                 same first
everine steels                    same first
udayn agro                        same first
mantahn agro                      same first
udaayn electricals                same first
evreline steels                   same first
udaayn agro                       same first
parvatiya tetiles                 same first
parvtiya texiles                  same first
Harourly Electricals              same first
Udaan Electricals                 same first
Vasndhra Agro                     same first
Indayani Healthcare               same first
Paratiya Healthcare               same first
Manhan Steels                     Manthan Steels India Limited, Karnataka  ->  Everline Healthcare Private Limited (formerly Manthan Steels Pvt Ltd), Tamil Nadu
Lotsfield Packaging               same first
Girar Chemicals                   same first
Manhan Agro                       same first
Eveline Agro                      same first
Orcidale Logistics                Orchidale Logistics India Limited, Gujarat  ->  Kaveriya Electricals Private Limited (formerly Orchidale Logistics Pvt Ltd), Delhi
Harourly Agro                     Harbourly Agro India Limited, Maharashtra  ->  Quillon Steels Private Limited (formerly Harbourly Agro Pvt Ltd), Tamil Nadu
quilon textiles                   same first
quilon agro                       same first
parvaiya foods                    same first
qiullon textiles                  same first
qiullon agro                      same first
parvaitya foods                   same first
```

## Claude (thinking)

_2026-12-31T12:03:27.030Z_

That test passes alone in 2 seconds, and in fix 3 ten of the 64 searches now start with a different company, since the exact-name spelling lists former holders first. I'm committing that change and then updating the docs.



## Claude used a tool: Bash

_2026-12-31T12:03:38.103Z_

```json
{
  "command": "cd \"/d/File Share\"; SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad\nbash $SP/commit.sh \"Show the same companies for a corrected name as for the right spelling\" src/lib/search/index.ts tests/spelling.test.ts quality/corrected-order-changes.txt\ncat > $SP/d.cjs <<'E'\nconst e=require(\"./edit.cjs\");\ne(\"ARCHITECTURE.md\",[\n[`so \"vasunmdr\" finds Vasundhra ([correct-first-word.ts](src/lib/search/correct-first-word.ts)).`,`so \"vasunmdr\" finds Vasundhra, or if one clearly sounds the same, so \"yasodip agro\" finds Yashodeep Agro ([correct-first-word.ts](src/lib/search/correct-first-word.ts)).`],\n[\"Everything found this way is marked `misspelling`, however well it fits after the correction.\",\"Everything found this way is marked `misspelling`, however well it fits after the correction. When every result corrects to the same words, the page shows what the right spelling would show, in the same order.\"],\n[`\nNames must be typed in English letters.`,`\nSmaller problems found by testing, and not fixed:\n\n- Six digits beside a name or \"reg no\", such as \\`Vasundhra Chemicals 133291\\`, find nothing. The six digits alone work.\n- A pasted link to a company page finds the company, but also says the name couldn't be confirmed.\n- When two company numbers are typed and one is wrong, only the right one is shown, without a note about the other.\n- \\`M/s: Udayan Packaging\\` finds the right companies, but the page repeats \"M/s:\" as part of the name.\n- When a state and a year are typed and no company fits both, the page still says companies from that year come first in each group.\n- A badly misspelt name beside an unknown company number finds nothing.\n- Cities, states that are not in the list, two states, or words such as \"contact\" and \"since\" give only the closest names.\n- The first two or three characters of a company number show \"No company matches\" until a fourth is typed.\n- When Marathi or Hindi and English are mixed, only the English words are used, and the page doesn't say so.\n\nNames must be typed in English letters.`]]);\ne(\"README.md\",[[`- Names must be in English letters, and`,`- Smaller problems, such as six digits typed beside a name, are listed in [ARCHITECTURE.md](ARCHITECTURE.md#known-limits).\n- Names must be in English letters, and`]]);\nE\nnode $SP/d.cjs; git diff --stat -- README.md ARCHITECTURE.md\nbash $SP/commit.sh \"List the remaining search problems in the known limits\" README.md ARCHITECTURE.md\ncat > $SP/ba.mts <<'E'\nimport {readFileSync} from \"node:fs\";const dir=process.argv[2];const N=\"file:///D:/File%20Share/src/lib/\";\nconst {parseCompaniesCsv}=await import(N+\"companies/parse-csv.ts\");const {noticeFor}=await import(N+\"notice.ts\");const A=(await import(\"file:///\"+dir+\"/base/src/lib/search/index.ts\")).createSearch,B=(await import(N+\"search/index.ts\")).createSearch;const cs=parseCompaniesCsv(readFileSync(\"companies.csv\",\"utf8\")),a=A(cs),b=B(cs);\nconst s=(f:any,q:string)=>{const r=f(q),m=r.matches[0];return `${r.matches.length} ${m?`${m.company.name}, ${m.company.state} ${m.company.incorporated.slice(0,4)}`:\"\"} | ${noticeFor({...r,query:q,total:r.matches.length,closestTotal:0})?.title??\"\"} | ${r.ignoredWords.join()}`};\nfor(const q of [\"Rangoliya Healthcare, Tamil Nadu, India\",\"Udayan Packaging, Gujarat, India\",\"Rangoliya Healthcare India\",\"vasundhra chemicals new delhi\",\"new delhi vasundhra chemicals\",\"U24354DL2019PTC133291 New Delhi\",\"manthan logistics prv ltd\",\"manthan logistics pvt lts\",\"manthan logistics pvtl td\",\"messers udayan packaging\",\"yasodip agro\",\"washundhara\",\"zefirus steels\",\"oodayan\",\"zomato\",\"flipkart\",\"lakshmi\",\"yashodeep agto\"])console.log(q,\"\\n  before\",s(a,q),\"\\n  after \",s(b,q));\nE\nnpx tsx $SP/ba.mts $(cygpath -m $SP)\nnpx vitest run > $SP/t.log 2>&1; grep -E \"FAIL|Error:|Tests |Files\" $SP/t.log; npm run typecheck 2>&1 | tail -6; echo \"typecheck exit ${PIPESTATUS[0]}\"\ngit log --oneline | head -8; git status --short; date +%H:%M",
  "description": "Commit fix 3 and the documents, then run the final checks",
  "timeout": 150000
}
```

## Claude used a tool: Bash

_2026-12-31T12:03:39.561Z_

```json
{
  "command": "cd \"/d/File Share\"; timeout 100 bash /c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/cmp.sh base final 2 | grep -E \"compared|\\|\"; diff /c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/quality-{base,final}.txt && echo \"quality report identical\"",
  "description": "Compare the starting code with the final code once more",
  "timeout": 115000
}
```

## Tool result

_2026-12-31T12:04:06.542Z_

```
a68b544 Show the same companies for a corrected name as for the right spelling

 quality/corrected-order-changes.txt | 69 +++++++++++++++++++++++++++++++++++++
 src/lib/search/index.ts             | 34 +++++++++++++-----
 tests/spelling.test.ts              | 17 +++++++++
 3 files changed, 111 insertions(+), 9 deletions(-)
 ARCHITECTURE.md | 16 ++++++++++++++--
 README.md       |  1 +
 2 files changed, 15 insertions(+), 2 deletions(-)
1895057 List the remaining search problems in the known limits

 ARCHITECTURE.md | 16 ++++++++++++++--
 README.md       |  1 +
 2 files changed, 15 insertions(+), 2 deletions(-)
Rangoliya Healthcare, Tamil Nadu, India 
  before 1 Rangoliya Healthcare India Private Limited, Telangana 2009 |  |  
  after  3 Rangoliya Healthcare Private Limited, Tamil Nadu 1987 | 2 companies have this exact name | India
Udayan Packaging, Gujarat, India 
  before 0  |  |  
  after  4 Udayan Packaging Private Limited, Gujarat 2012 | 4 companies are called “Udayan Packaging”, with different endings | India
Rangoliya Healthcare India 
  before 1 Rangoliya Healthcare India Private Limited, Telangana 2009 |  |  
  after  1 Rangoliya Healthcare India Private Limited, Telangana 2009 |  | 
vasundhra chemicals new delhi 
  before 0  |  |  
  after  5 Vasundhra Chemicals Private Limited, Delhi 2019 | 5 companies have this exact name | 
new delhi vasundhra chemicals 
  before 0  |  |  
  after  5 Vasundhra Chemicals Private Limited, Delhi 2019 | 5 companies have this exact name | 
U24354DL2019PTC133291 New Delhi 
  before 1 Vasundhra Chemicals Private Limited, Delhi 2019 | We couldn’t confirm the name |  
  after  1 Vasundhra Chemicals Private Limited, Delhi 2019 |  | 
manthan logistics prv ltd 
  before 0  |  |  
  after  7 Manthan Logistics Private Limited, Karnataka 1994 | 5 companies have this exact name | 
manthan logistics pvt lts 
  before 0  |  |  
  after  7 Manthan Logistics Private Limited, Karnataka 1994 | 5 companies have this exact name | 
manthan logistics pvtl td 
  before 0  |  |  
  after  7 Manthan Logistics Private Limited, Karnataka 1994 | 5 companies have this exact name | 
messers udayan packaging 
  before 0  |  |  
  after  4 Udayan Packaging Limited, Rajasthan 1991 | 4 companies are called “udayan packaging”, with different endings | messers
yasodip agro 
  before 0  |  |  
  after  7 Yashodeep Agro Limited, Tamil Nadu 2012 | Showing results for “Yashodeep Agro” | 
washundhara 
  before 0  |  |  
  after  37 Vasundhra Agro Private Limited, Karnataka 2005 | Showing results for “Vasundhra” | 
zefirus steels 
  before 0  |  |  
  after  2 Zephyrus Steels Private Limited, Delhi 2009 | Showing results for “Zephyrus Steels” | 
oodayan 
  before 0  |  |  
  after  34 Udayan Agro Private Limited, Kerala 2003 | Showing results for “Udayan” | 
zomato 
  before 0  |  |  
  after  0  |  | 
flipkart 
  before 0  |  |  
  after  0  |  | 
lakshmi 
  before 0  |  |  
  after  0  |  | 
yashodeep agto 
  before 5 Yashodeep Agro Limited, Tamil Nadu 2012 | Showing results for “Yashodeep Agro” |  
  after  7 Yashodeep Agro Limited, Tamil Nadu 2012 | Showing results for “Yashodeep Agro” | 
 Test Files  22 passed (22)
      Tests  557 passed (557)

Checked 600 companies and wrote src/data/companies.json

> company-search@0.1.0 typecheck
> tsc --noEmit

typecheck exit 0
1895057 List the remaining search problems in the known limits
a68b544 Show the same companies for a corrected name as for the right spelling
6cb646c Add a way back to the home page above the results
c4fe069 Explain how the search works in a help panel
c66aa96 Copy a company number from any list
a003a6c Correct a first word spelled the way it sounds
2c822f4 Let people pick a state when companies share a name
8c27c6a Accept prv, lts, pvtl td and messers
17:34
```

## Tool result

_2026-12-31T12:05:29.466Z_

```
compared {"ordinary":3259,"generated":2244,"hand":17,"ai":69} different 821
ordinary | only wording/highlight text: 367
ordinary | same companies, new order: 36
generated | only wording/highlight text: 372
generated | same companies, new order: 26
hand | only wording/highlight text: 2
hand | same companies, new order: 1
ai | only wording/highlight text: 16
ai | same companies, new order: 1
quality report identical
```

## Claude

_2026-12-31T12:05:38.362Z_

All five fixes are in, one commit each, and none had to be undone. I finished at 5:34 pm, and nothing is pushed.

All 557 tests pass and typecheck has no errors. I called the search code directly and didn't check it in a browser.

## Before and after

| Fix | Typed | Before | After |
|---|---|---|---|
| 1 `d0151b2` | `Rangoliya Healthcare, Tamil Nadu, India` | 1, the wrong company (Telangana) | 3, with the 1987 Tamil Nadu company first |
| | `Udayan Packaging, Gujarat, India` | nothing | 4, Gujarat first |
| | `Rangoliya Healthcare India` | 1 | the same 1 |
| 2 `00d7a3f` | `vasundhra chemicals new delhi`, or with "new delhi" first | nothing | 5, Delhi first |
| | `U24354DL2019PTC133291 New Delhi` | "We couldn't confirm the name" | the company, with no warning |
| 6 `8c27c6a` | `manthan logistics` + `prv ltd`, `pvt lts` or `pvtl td` | nothing | 7 |
| | `messers udayan packaging` | nothing | 4 |
| 5 `a003a6c` | `yasodip agro` | nothing | 7, as a correction |
| | `washundhara` | nothing | 37, as a correction |
| | `zefirus steels` | nothing | 2, as a correction |
| | `oodayan` | nothing | 34, as a correction |
| | `zomato`, `flipkart`, `lakshmi` | nothing | nothing |
| 3 `a68b544` | `yashodeep agto` | 5 | all 7 |

For fix 5, I also tried 125 names, nearly all of them not in the list, and none is newly corrected. It needs the whole first word, so a half-typed one isn't matched by sound.

## What changed in existing searches
I compared old and new code after each fix, on the 3,259 searches, the 2,261 in the quality report and the 69 AI-written ones.

- **Fixes 1, 2, 5 and 6:** no changes.
- **Fix 3:** 821 searches differ, but none lost or gained a company, and the quality report is identical.
  - **757** show the same companies in the same order. Only an internal text field changed.
  - **64** show the same companies in a new order. They are all listed in [corrected-order-changes.txt](quality/corrected-order-changes.txt).

**Worth knowing:** 10 of those 64 now start with a different company. For example, `Manhan Steels` now starts with the company formerly called Manthan Steels, not Manthan Steels India. That is the order the correct spelling already gives, as you asked, so I kept it.

## Documents
The remaining problems are now one short list under the known limits in [ARCHITECTURE.md](ARCHITECTURE.md#known-limits), and the README links to it (`1895057`).

The other chat made four commits in between mine. I didn't touch its files.

## User

_2026-12-31T12:15:30.859Z_

<ide_opened_file>The user opened the file c:\Users\polsu\AppData\Local\Temp\claude\s\175004080492\scratchpad\s2\g.png in the IDE. This may or may not be related to the current task.</ide_opened_file>

## User

_2026-12-31T12:15:30.859Z_

The search chat is finished and closed, so you're the only one working in this folder now. Its last commits are search fixes I approved.

Finish the item you're on, commit it, and tell me what's done and what's left from: state buttons, copy buttons, Search help, Back to home link, search box glow. You have until 6 pm. If you need to drop something, drop the glow first, then the copy buttons.

Before you stop:
1. Run all tests, typecheck, build and the full browser checks.
2. In the browser, on phone and laptop, check: "Rangoliya Healthcare, Tamil Nadu, India", "yasodip agro", "vasunmdr", "vasundhra chemicals new delhi" and "Manthan Logistics Private Limited".
3. Check that the Search help text still matches what the search does.
Show me the results and screenshots. Don't merge yet.

## Claude

_2026-12-31T12:15:34.842Z_

This message reads as if it's meant for the frontend chat, and I'm the search chat. Before touching anything, I'll check what's committed, what's unfinished, and whether that chat is still working here.

## Claude used a tool: Bash

_2026-12-31T12:15:37.103Z_

```json
{
  "command": "date \"+%H:%M\"; cd \"/d/File Share\"; git branch --show-current; git log --format=\"%h %ad %s\" --date=format:%H:%M | head -14; echo; git status --short; git diff --stat; echo; git ls-files -mo --exclude-standard | while read -r f; do [ -f \"$f\" ] && stat -c \"%y %n\" \"$f\" | cut -c12-19,36-; done; echo; ls -lt --time-style=+%H:%M /c/Users/polsu/.claude/projects/d--File-Share/*.jsonl | head -4; netstat -ano | grep -E \":3[0-9]{3} .*LISTEN\"; grep -rn -i \"glow\" src --include=*.css --include=*.tsx | head",
  "description": "Check commits, unfinished work and signs of the other chat",
  "timeout": 30000
}
```

## Claude used a tool: ListAgents

_2026-12-31T12:15:37.198Z_

```json
{}
```

## Tool result

_2026-12-31T12:15:38.547Z_

```
17:45
final-design
29d7d62 17:43 Make the search bar glow, more so when it is selected
1895057 17:33 List the remaining search problems in the known limits
a68b544 17:33 Show the same companies for a corrected name as for the right spelling
6cb646c 17:33 Add a way back to the home page above the results
c4fe069 17:31 Explain how the search works in a help panel
c66aa96 17:30 Copy a company number from any list
a003a6c 17:29 Correct a first word spelled the way it sounds
2c822f4 17:28 Let people pick a state when companies share a name
8c27c6a 17:28 Accept prv, lts, pvtl td and messers
00d7a3f 17:26 Read New Delhi as Delhi
d0151b2 17:25 Ignore India straight after a state
8366ac8 17:19 Give every page the final design
d7daeb6 16:45 Make the known limit about corrected names exact
4d38690 16:44 Describe the two-step search and update the known limits



-rw-r--r-- 1 polsu 197609  2247545 17:45 /c/Users/polsu/.claude/projects/d--File-Share/f072a273-4657-4155-8c6a-0d4b29e5edde.jsonl
-rw-r--r-- 1 polsu 197609 90275593 17:43 /c/Users/polsu/.claude/projects/d--File-Share/998892fb-db8c-4e79-9a3b-17b907b87760.jsonl
-rw-r--r-- 1 polsu 197609   545160 16:08 /c/Users/polsu/.claude/projects/d--File-Share/f4a65395-e9c4-47c3-8c57-15931f845d03.jsonl
  TCP    0.0.0.0:3000           0.0.0.0:0              LISTENING       51928
  TCP    0.0.0.0:3200           0.0.0.0:0              LISTENING       116556
src/app/globals.css:48:  --color-glow-gold: rgb(244 185 66 / 0.2);
src/app/globals.css:49:  --color-glow-light: rgb(255 255 255 / 0.85);
src/app/globals.css:50:  --color-glow-accent: rgb(15 85 99 / 0.2);
src/app/globals.css:101:    --color-glow-gold: rgb(244 185 66 / 0.1);
src/app/globals.css:102:    --color-glow-light: rgb(127 208 220 / 0.14);
src/app/globals.css:103:    --color-glow-accent: transparent;
src/app/hero.css:4:@utility glow {
src/app/hero.css:6:    radial-gradient(32.5rem 21.25rem at 78% 4.5rem, var(--color-glow-gold), transparent 70%),
src/app/hero.css:7:    radial-gradient(40rem 26.25rem at 18% 0%, var(--color-glow-light), transparent 70%),
src/app/hero.css:9:      32.5rem 23.75rem at 96% var(--glow-end, 22rem),
```

## Tool result

_2026-12-31T12:15:38.743Z_

```
This session is Fuzzy search spelling correction [c06b98] — the name other sessions use to message it (it is not listed below; a message to it would be a message to yourself).

Peer sessions (1):
  Company search page for CAs and lawyers [3d67b7]  ·  interactive  ·  busy  ·  started 1h ago

[Cloud sessions and other computers are not listed because Remote Control is off in this session. The user can turn it on with /remote-control; then list again.]
```

## Claude (thinking)

_2026-12-31T12:15:46.036Z_

All five items are committed and nothing is left unfinished, but the frontend chat is still busy, so I'll run your checks on a separate copy of the latest commit on its own port.



## Claude used a tool: Bash

_2026-12-31T12:15:47.652Z_

```json
{
  "command": "SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; F=/c/Users/polsu/AppData/Local/Temp/claude/s/175004080492/scratchpad; mkdir -p $SP/copy; cd \"/d/File Share\"; git archive HEAD | tar -x -C $SP/copy; git rev-parse --short HEAD\nrobocopy \"D:\\\\File Share\\\\node_modules\" \"$(cygpath -w $SP/copy/node_modules)\" //E //MT:16 //NFL //NDL //NJH //NP | tail -6\ncat $F/package.json; ls $F/node_modules | head -20; ls -t $F/*.mjs | head -25 | xargs -n1 basename | tr '\\n' ' '\necho; ls src/components; cat src/components/*help*.tsx",
  "description": "Make a separate copy of the latest commit and read the help text",
  "timeout": 90000
}
```

## Tool result

_2026-12-31T12:16:05.990Z_

```
29d7d62


   Speed :           4,18,10,345 Bytes/sec.
   Speed :             2,392.407 MegaBytes/min.
   Ended : 31 December 2026 17:46:00

{
  "name": "scratchpad",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs",
  "dependencies": {
    "playwright-core": "^1.66.1"
  }
}
playwright-core
ui14.mjs q.mjs hero2.mjs ui15.mjs ui16.mjs crop.mjs hero.mjs op2.mjs op.mjs c1.mjs perfmain.mjs ui11.mjs land.mjs ui12.mjs ui3.mjs ui8.mjs ui10.mjs ui4.mjs ui2.mjs ui.mjs shot.mjs mock.mjs tick.mjs diffself.mjs diffp.mjs 
all-companies.tsx
back-to-home.tsx
back-to-search.tsx
bar-glow.tsx
button-style.ts
company-list.tsx
company-number.tsx
copy-button.tsx
copy-number-button.tsx
dark-mode-button.tsx
examples.tsx
filter.tsx
hero-picture.tsx
home-start.tsx
message.tsx
not-found-search.tsx
opening.tsx
page-top.tsx
results.tsx
saved-theme.tsx
search-help.tsx
search-page.tsx
state-buttons.tsx
status-label.tsx
use-same-name-states.ts
use-search.ts
"use client";

import type { MouseEvent } from "react";
import { mainButtonStyle } from "./button-style";

const ID = "search-help";

/** Every sentence is checked against the real search in tests/search-help.test.ts. */
export const STEPS = [
  ["Type what you know.", "A name, an old name, part of a name or a company number."],
  [
    "We look for a real match first.",
    "Exact names come first. When two match equally well, the current name comes before the old one. Old names are marked Formerly.",
  ],
  [
    "If nothing matches, we check for mistakes.",
    "We correct spelling and missing spaces, and tell you when we do.",
  ],
  [
    "Check before you pick.",
    "Different companies can share a name. Compare the state, year and company number.",
  ],
] as const;
export const TIP = "Add a state or year to see those companies first, like Yashodeep Agro 1985.";

export function SearchHelpButton({ className }: { className: string }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => (document.getElementById(ID) as HTMLDialogElement).showModal()}
      className={`min-h-12 items-center gap-2 font-semibold text-accent underline-offset-4 hover:underline ${className}`}
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="size-4.75 fill-none stroke-current stroke-2 max-md:hidden"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M9 10a3 3 0 1 1 4 3c-1 0-1 1-1 2M12 18v0" />
      </svg>
      Search help
    </button>
  );
}

/** Once in the layout. The browser handles Esc, and gives the focus back to the button. */
export function SearchHelp() {
  // The words are in a box inside, so only a press outside lands on the dialog itself.
  const closeFromOutside = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) e.currentTarget.close();
  };
  return (
    <dialog
      id={ID}
      aria-labelledby={`${ID}-title`}
      onClick={closeFromOutside}
      className="m-auto w-[min(35rem,calc(100vw-2rem))] overscroll-contain rounded-[1.25rem] bg-page text-ink backdrop:bg-backdrop"
    >
      <div className="p-5 md:p-8">
        <h2 id={`${ID}-title`} className="mb-4 text-2xl font-semibold md:text-[1.625rem]">
          How search works
        </h2>
        <ol className="mb-4 list-decimal space-y-3 pl-5.5">
          {STEPS.map(([start, rest]) => (
            <li key={start}>
              <strong className="font-semibold">{start}</strong> {rest}
            </li>
          ))}
        </ol>
        <p className="mb-5 rounded-xl bg-notice px-4 py-3">{TIP}</p>
        <form method="dialog">
          <button type="submit" className={mainButtonStyle}>
            Close
          </button>
        </form>
      </div>
    </dialog>
  );
}
```

## Claude

_2026-12-31T12:16:10.004Z_

The copy is ready. I'm running build, tests and typecheck there, and looking at how the existing browser checks are pointed at a server.

## Claude used a tool: Bash

_2026-12-31T12:16:12.833Z_

```json
{
  "command": "SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; F=/c/Users/polsu/AppData/Local/Temp/claude/s/175004080492/scratchpad; cd $SP/copy\nnpx tsx scripts/build-data.ts\n(npx next build > $SP/build.log 2>&1; echo \"build exit $?\" >> $SP/build.log) & (npx vitest run > $SP/t.log 2>&1) & wait\ntail -22 $SP/build.log; grep -E \"FAIL|Error:|Tests |Files\" $SP/t.log\nnpx tsc --noEmit; echo \"typecheck exit $?\"\ncd $F; grep -c \"\" ui*.mjs | tr '\\n' ' '; echo; grep -nE \"localhost:|process\\.(argv|env)|launch\\(\" ui*.mjs | cut -c1-230; date +%H:%M",
  "description": "Build, test and typecheck the copy, and list browser checks",
  "timeout": 118000
}
```

## Tool result

_2026-12-31T12:16:56.158Z_

```
Checked 600 companies and wrote src/data/companies.json
  Finalizing page optimization ...

Route (app)
┌ ƒ /
├ ○ /_not-found
├ ƒ /api/search
├ ○ /companies
├   /company/[number]
│ ├ ● /company/U63241UP2023PTC100000
│ ├ ● /company/U26441RJ1988PLC100137
│ ├ ● /company/U63583TN2003PTC100274
│ └ ● [+597 more paths]
└ ○ /icon.svg


ƒ Proxy (Middleware)

○  (Static)   prerendered as static content
●  (SSG)      prerendered as static HTML (uses generateStaticParams)
ƒ  (Dynamic)  server-rendered on demand

build exit 0
 Test Files  22 passed (22)
      Tests  557 passed (557)
typecheck exit 0
ui.mjs:23 ui10.mjs:10 ui11.mjs:11 ui12.mjs:25 ui13.mjs:11 ui14.mjs:35 ui15.mjs:13 ui16.mjs:24 ui2.mjs:31 ui3.mjs:24 ui4.mjs:20 ui5.mjs:18 ui5run.mjs:18 ui6.mjs:9 ui7.mjs:18 ui8.mjs:25 ui9.mjs:3 
ui.mjs:3:const b=await chromium.launch({channel:"msedge"});
ui10.mjs:1:import { chromium } from "playwright-core";const b=await chromium.launch({channel:"msedge"});const L=(n,ok,x="")=>console.log(ok?"PASS":"FAIL",n,ok?"":x);
ui10.mjs:3:await p.goto("http://localhost:3000/");await p.waitForLoadState("networkidle");const box=p.locator("input").first();const rows=()=>p.locator("main li h3").count();const has=t=>p.getByRole("heading",{name:t,exact:true}).
ui11.mjs:1:import { chromium } from "playwright-core";const b=await chromium.launch({channel:"msedge"});const L=(n,ok,x="")=>console.log(ok?"PASS":"FAIL",n,ok?"":x);const H="http://localhost:3000";
ui12.mjs:1:import { chromium } from "playwright-core";const b=await chromium.launch({channel:"msedge"});const L=(n,ok,x="")=>console.log(ok?"PASS":"FAIL",n,ok?"":JSON.stringify(x));const H="http://localhost:3000";
ui13.mjs:1:import { chromium } from "playwright-core";const b=await chromium.launch({channel:"msedge"});const L=(n,ok,x="")=>console.log(ok?"PASS":"FAIL",n,ok?"":JSON.stringify(x));const U="http://localhost:3000/company/U86586MH20
ui14.mjs:1:import { chromium } from "playwright-core";const b=await chromium.launch({channel:"msedge"});const H=process.env.BASE??"http://localhost:3000";const DARK=!!process.env.DARK;const L=(n,ok,x="")=>console.log(ok?"PASS":"FA
ui15.mjs:1:import { chromium } from "playwright-core";const b=await chromium.launch({channel:"msedge"});const H="http://localhost:3000";const L=(n,ok,x="")=>console.log(ok?"PASS":"FAIL",n,ok?"":JSON.stringify(x).slice(0,400));
ui16.mjs:1:import { chromium } from "playwright-core";import { createRequire } from "module";const sharp=createRequire("D:/File Share/package.json")("sharp");const b=await chromium.launch({channel:"msedge"});const H="http://localh
ui16.mjs:5:const p=await c.newPage();const out=new Set(),pics=[];p.on("request",r=>{const u=new URL(r.url());if(u.host!=="localhost:3000"&&u.protocol.startsWith("http"))out.add(u.host);if(/\.webp/.test(u.pathname))pics.push(u.path
ui2.mjs:3:const b=await chromium.launch({channel:"msedge"});
ui3.mjs:3:const b=await chromium.launch({channel:"msedge"});
ui4.mjs:3:const b=await chromium.launch({channel:"msedge"});
ui5.mjs:2:const base="http://192.168.0.109:3000";const b=await chromium.launch({channel:"msedge"});
ui5.mjs:14:  if(q[0]==="m")await p.screenshot({path:process.argv[2]+"/b-"+size+".png"});
ui5run.mjs:2:const base="http://192.168.0.109:3000";const b=await chromium.launch({channel:"msedge"});
ui5run.mjs:14:  if(q[0]==="m")await p.screenshot({path:process.argv[2]+"/b-"+size+".png"});
ui6.mjs:2:const b=await chromium.launch({channel:"msedge"});const log=(n,ok,x="")=>console.log(ok?"PASS":"FAIL",n,ok?"":x);
ui6.mjs:6:if(q==="Delhi Foods"){log(size+" first",(await p.locator("main li h3").first().innerText()).includes("Aarohan Foods"));await p.screenshot({path:process.argv[2]+"/s-"+size+".png",fullPage:false})}
ui7.mjs:2:const b=await chromium.launch({channel:"msedge"});const log=(n,ok,x="")=>console.log(ok?"PASS":"FAIL",n,ok?"":x);
ui7.mjs:17:if(q.endsWith("1985")&&size==="phone")await p.screenshot({path:process.argv[2]+"/y.png",fullPage:true})}}
ui8.mjs:2:const b=await chromium.launch({channel:"msedge"});const base="http://localhost:3000";const log=(n,ok,x="")=>console.log(ok?"PASS":"FAIL",n,ok?"":JSON.stringify(x));
ui9.mjs:1:import { chromium } from "playwright-core";const b=await chromium.launch({channel:"msedge"});
ui9.mjs:2:for(const [k,base] of [["before","https://company-search-ten-zeta.vercel.app"],["after","http://localhost:3000"]])for(const [z,w] of [["phone",390],["laptop",1440]]){const p=await b.newPage({viewport:{width:w,height:844}
17:46
Shell cwd was reset to d:\File Share
```

## Claude

_2026-12-31T12:16:59.215Z_

Build, all 557 tests and typecheck pass. Now I'll start the copy on port 3457 and check your five searches and the five features in the browser.

## Claude used a tool: Bash

_2026-12-31T12:16:59.882Z_

```json
{
  "command": "cd /c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/copy && exec node node_modules/next/dist/bin/next start -p 3457",
  "description": "Start my separate copy on port 3457",
  "run_in_background": true
}
```

## Claude used a tool: Bash

_2026-12-31T12:17:01.257Z_

```json
{
  "command": "cd \"/d/File Share/src/components\"; cat state-buttons.tsx copy-number-button.tsx copy-button.tsx back-to-home.tsx bar-glow.tsx company-number.tsx; grep -n \"SearchHelpButton\\|BackToHome\\|StateButtons\\|BarGlow\" *.tsx ../app/*.tsx ../app/*/*.tsx ../app/*/*/*.tsx",
  "description": "Read the new feature components"
}
```

## Claude used a tool: Bash

_2026-12-31T12:17:04.381Z_

```json
{
  "command": "SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; F=/c/Users/polsu/AppData/Local/Temp/claude/s/175004080492/scratchpad; mkdir -p $SP/ui/shots; cp -r $F/node_modules $SP/ui/; cp $F/package.json $SP/ui/; for f in ui ui2 ui3 ui4 ui6 ui7 ui8 ui10 ui11 ui12 ui13 ui14 ui15 ui16; do sed -E 's#(localhost|192\\.168\\.0\\.109):3000#localhost:3457#g; s#D:/File Share/package.json#C:/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/copy/package.json#' $F/$f.mjs > $SP/ui/$f.mjs; done; grep -ho \"localhost:[0-9]*\\|https\\?://[a-z0-9.-]*\" $SP/ui/*.mjs | sort | uniq -c; grep -nE \"writeFile|unlink|rm\\(|D:/|exec\" $SP/ui/*.mjs | cut -c1-160",
  "description": "Copy the browser checks, pointed at my own port"
}
```

## Tool result

_2026-12-31T12:17:04.423Z_

```
Command running in background with ID: b5ulsliab. Output is being written to: C:\Users\polsu\AppData\Local\Temp\claude\7b278a13fbe7c968\f072a273-4657-4155-8c6a-0d4b29e5edde\tasks\b5ulsliab.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains d:\File Share; directory changes made by the backgrounded command do not apply to subsequent commands.
```

## Tool result

_2026-12-31T12:17:04.583Z_

```
import type { StateCount } from "../lib/same-name-states";
import type { State } from "../lib/companies/types";

interface StateButtonsProps {
  states: StateCount[];
  /** The State filter. Empty for all states. */
  selected: string;
  onState: (state: State | "") => void;
}

/** One tap to the right state when several companies share a name. Sets the State filter. */
export function StateButtons({ states, selected, onState }: StateButtonsProps) {
  if (states.length === 0) return null;
  const total = states.reduce((sum, s) => sum + s.count, 0);
  const choices: { state: State | ""; count: number }[] = [{ state: "", count: total }, ...states];
  return (
    <div role="group" aria-label="State" className="mt-4 flex flex-wrap gap-2">
      {choices.map(({ state, count }) => (
        <button
          key={state}
          type="button"
          aria-pressed={selected === state}
          onClick={() => onState(state)}
          className={`min-h-11 rounded-xl border px-4 font-semibold ${
            selected === state
              ? "border-accent bg-accent text-on-accent"
              : "border-pale bg-sheet text-accent hover:bg-notice"
          }`}
        >
          {state || "All states"} ({count})
        </button>
      ))}
    </div>
  );
}
"use client";

import { announce } from "../lib/announce";
import { COPY_WORDS, useCopy } from "./copy-button";

/** The small button beside a company number in a list. It sits above the link that covers the row. */
export function CopyNumberButton({ number }: { number: string }) {
  const { worked, copy } = useCopy(number);
  const { copied, failed } = COPY_WORDS.number;
  return (
    <>
      <button
        type="button"
        aria-label={`Copy company number ${number}`}
        onClick={async () => announce((await copy()) ? copied : failed)}
        className="relative z-10 -my-1.5 ml-1 inline-grid size-8 shrink-0 place-items-center rounded-[0.625rem] align-middle text-accent after:absolute after:-inset-1.5 hover:bg-notice"
      >
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="size-4.25 fill-none stroke-current stroke-2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {worked ? (
            <path data-tick className="stroke-active" d="m5 13 4 4L19 7" />
          ) : (
            <>
              <rect x="8" y="8" width="12" height="12" rx="2" />
              <path d="M4 16V6a2 2 0 0 1 2-2h10" />
            </>
          )}
        </svg>
      </button>
      {worked === false && <span className="block basis-full font-sans text-ink">{failed}</span>}
    </>
  );
}
"use client";

import { useEffect, useState } from "react";
import { copyText } from "../lib/copy";
import { buttonStyle } from "./button-style";

export const COPY_WORDS = {
  number: {
    label: "Copy number",
    copied: "Company number copied",
    failed: "Couldn’t copy. Select the number and copy it yourself.",
  },
  link: {
    label: "Copy link",
    copied: "Link copied",
    failed: "Couldn’t copy. Copy the link from the address bar.",
  },
};
const COPIED_MS = 2000;

interface ViewProps {
  what: keyof typeof COPY_WORDS;
  /** Null until it is pressed, and again a while after it worked. */
  worked: boolean | null;
  onCopy?: () => void;
}

/** What the button looks like and says. Goes in a wrapping flex row, so a failure gets its own line. */
export function CopyButtonView({ what, worked, onCopy }: ViewProps) {
  const { label, copied, failed } = COPY_WORDS[what];
  return (
    <>
      {/* The name stays the same, so screen readers hear only the message below. */}
      <button type="button" aria-label={label} onClick={onCopy} className={buttonStyle}>
        {/* Both texts share one place, so the button is always as wide as the wider one. */}
        <span className="grid place-items-center">
          <span className={`col-start-1 row-start-1 ${worked ? "invisible" : ""}`}>{label}</span>
          <span
            className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 ${worked ? "" : "invisible"}`}
          >
            <svg
              aria-hidden
              viewBox="0 0 16 16"
              className={`size-4 fill-none stroke-current stroke-2 motion-safe:transition-transform ${worked ? "" : "scale-50"}`}
            >
              <path d="m2.5 8.5 3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Copied
          </span>
        </span>
      </button>
      <p role="status" className={worked === false ? "order-last w-full" : "sr-only"}>
        {worked === null ? "" : worked ? copied : failed}
      </p>
    </>
  );
}

/** Copies `text`, or this page's address when no text is given. */
export function useCopy(text?: string) {
  // An object, so that pressing again starts the two seconds again.
  const [result, setResult] = useState<{ worked: boolean } | null>(null);

  useEffect(() => {
    // A failure stays, because it says what to do instead.
    if (!result?.worked) return;
    const timer = setTimeout(() => setResult(null), COPIED_MS);
    return () => clearTimeout(timer);
  }, [result]);

  async function copy(): Promise<boolean> {
    if (!result?.worked) setResult(null); // So a second failure is read out again.
    const worked = await copyText(text ?? window.location.origin + window.location.pathname);
    setResult({ worked });
    return worked;
  }
  return { worked: result && result.worked, copy };
}

export function CopyButton({ what, text }: { what: ViewProps["what"]; text?: string }) {
  const { worked, copy } = useCopy(text);
  return <CopyButtonView what={what} worked={worked} onCopy={copy} />;
}
"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { askForSearchFocus } from "../lib/focus-search";

/** `onHome` is for the search page, which goes home without leaving. A new tab still opens normally. */
export function BackToHome({ onHome }: { onHome?: () => void }) {
  function onClick(e: MouseEvent) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!onHome) return askForSearchFocus();
    e.preventDefault();
    onHome();
  }
  return (
    <Link
      href="/"
      onClick={onClick}
      className="inline-flex min-h-12 items-center gap-2 font-semibold text-accent underline-offset-4 hover:underline"
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="size-5 fill-none stroke-current stroke-2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 12H5M11 5l-7 7 7 7" />
      </svg>
      Back to home
    </Link>
  );
}
"use client";

import { useEffect, useState } from "react";

/** Outside the component, so moving between pages doesn't run the light again. */
let lightWasShown = false;

/**
 * What a selected search bar looks like: a border and a stronger glow, laid over the bar so its size
 * never changes. The first time, a light runs once around the border. All the looks are in hero.css.
 */
export function BarGlow() {
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    const box = document.getElementById("q");
    if (!box) return;
    const start = () => {
      if (lightWasShown || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      lightWasShown = true;
      setIsRunning(true);
    };
    const stop = () => {
      lightWasShown = true;
      setIsRunning(false);
    };
    box.addEventListener("focus", start);
    box.addEventListener("input", stop);
    box.addEventListener("blur", stop);
    if (document.activeElement === box) start();
    return () => {
      box.removeEventListener("focus", start);
      box.removeEventListener("input", stop);
      box.removeEventListener("blur", stop);
    };
  }, []);

  return (
    <span aria-hidden data-bar-glow className="bar-glow">
      {isRunning && (
        <svg data-light className="bar-light" onAnimationEnd={() => setIsRunning(false)}>
          {/* A long faint line with a short bright one at its front. */}
          <rect pathLength="100" strokeDasharray="20 80" opacity="0.45" />
          <rect pathLength="100" strokeDasharray="0 12 8 80" />
        </svg>
      )}
    </span>
  );
}
import { Fragment } from "react";

/** U24354 DL 2019 PTC 133291: industry, state, year, type of company, registration. */
export const numberParts = (number: string) => [
  number.slice(0, 6),
  number.slice(6, 8),
  number.slice(8, 12),
  number.slice(12, 15),
  number.slice(15),
];

/**
 * A company number with small gaps between its parts, so two can be compared.
 * The gaps are margins, not spaces: it copies as one number. Screen readers get
 * the whole number instead of five pieces, and that copy cannot be selected.
 */
export function CompanyNumber({ number }: { number: string }) {
  return (
    <span className="relative font-mono">
      <span className="sr-only select-none">{number}</span>
      {/* One click selects all of it, ready to copy. */}
      <span aria-hidden className="select-all">
        {numberParts(number).map((part, i) => (
          <Fragment key={i}>
            <span className={i < 4 ? "mr-[0.4em]" : undefined}>{part}</span>
            {/* With very large text it wraps between parts, never inside one. */}
            <wbr />
          </Fragment>
        ))}
      </span>
    </span>
  );
}
back-to-home.tsx:8:export function BackToHome({ onHome }: { onHome?: () => void }) {
bar-glow.tsx:12:export function BarGlow() {
not-found-search.tsx:5:import { BarGlow } from "./bar-glow";
not-found-search.tsx:36:              <BarGlow />
search-help.tsx:26:export function SearchHelpButton({ className }: { className: string }) {
search-page.tsx:9:import { BackToHome } from "./back-to-home";
search-page.tsx:10:import { BarGlow } from "./bar-glow";
search-page.tsx:19:import { StateButtons } from "./state-buttons";
search-page.tsx:171:              <BarGlow />
search-page.tsx:269:            <BackToHome onHome={goHome} />
search-page.tsx:303:              stateButtons={<StateButtons states={sameNameStates} selected={state} onState={filterByState} />}
state-buttons.tsx:4:interface StateButtonsProps {
state-buttons.tsx:12:export function StateButtons({ states, selected, onState }: StateButtonsProps) {
../app/layout.tsx:5:import { SearchHelp, SearchHelpButton } from "../components/search-help";
../app/layout.tsx:42:              <SearchHelpButton className="hidden md:inline-flex" />
../app/layout.tsx:59:              <SearchHelpButton className="inline-flex" />
../app/companies/page.tsx:2:import { BackToHome } from "../../components/back-to-home";
../app/companies/page.tsx:22:          <BackToHome />
```

## Tool result

_2026-12-31T12:17:15.624Z_

```
     14 http://localhost
      1 localhost:3457
/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/ui/ui10.mjs:4:for(const [q,t,n] of [["C","20 companies start with C",20],["c","20 companies s
/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/ui/ui11.mjs:2:const C=JSON.parse((await import("fs")).readFileSync("D:/File Share/src/data/co
/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/ui/ui13.mjs:3:if(mode==="fails")await p.addInitScript(()=>{navigator.clipboard.writeText=()=>
/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/ui/ui13.mjs:6:const a=await st();await B.focus();await p.keyboard.press("Enter");await p.wait
/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/ui/ui3.mjs:11:const C="U16488TG1997PTC100685",out="D:/File Share/screenshots/";
```

## Claude

_2026-12-31T12:17:18.712Z_

One of the older checks saves pictures into the project's `screenshots/` folder, so I'm redirecting it to my temp folder first. Then I'll run my new check of the searches and features.

## Claude used a tool: Bash

_2026-12-31T12:17:33.626Z_

```json
{
  "command": "SP=/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; W=$(cygpath -m $SP); cd $SP/ui; sed -i \"s#D:/File Share/screenshots/#$W/ui/shots/old-#\" ui3.mjs\ncat > five.mjs <<'E'\nimport {chromium} from \"playwright-core\";const H=\"http://localhost:3457\";const b=await chromium.launch({channel:\"msedge\"});let pass=0,fail=0;const L=(n,ok,x=\"\")=>{ok?pass++:fail++;console.log(ok?\"PASS\":\"FAIL\",n,ok?\"\":JSON.stringify(x))};\nconst S=[[\"Rangoliya Healthcare, Tamil Nadu, India\",3,\"Rangoliya Healthcare Private Limited\",/2 companies have this exact name/,/Tamil Nadu/],[\"yasodip agro\",7,\"Yashodeep Agro Limited\",/Showing results for .Yashodeep Agro./,/No company matches .yasodip agro. as typed/],[\"vasunmdr\",37,\"Vasundhra Agro Private Limited\",/Showing results for .Vasundhra./,/No company matches .vasunmdr. as typed/],[\"vasundhra chemicals new delhi\",5,\"Vasundhra Chemicals Private Limited\",/5 companies have this exact name/,/You typed Delhi/],[\"Manthan Logistics Private Limited\",7,\"Manthan Logistics Private Limited\",/5 companies have this exact name/,/Check the state/]];\nfor(const [z,w,h] of [[\"phone\",390,844],[\"laptop\",1440,900]]){const c=await b.newContext({viewport:{width:w,height:h},isMobile:z===\"phone\",hasTouch:z===\"phone\"});await c.grantPermissions([\"clipboard-read\",\"clipboard-write\"],{origin:H});const p=await c.newPage();const errs=[];p.on(\"pageerror\",e=>errs.push(e.message));p.on(\"console\",m=>m.type()===\"error\"&&errs.push(m.text()));\n const wide=()=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);\n for(const[i,[q,n,first,title,detail]]of S.entries()){await p.goto(H+\"/\");const box=p.locator(\"#q\");await box.click();await box.pressSequentially(q,{delay:5});await p.waitForURL(u=>u.searchParams.get(\"q\")===q,{timeout:8000}).catch(()=>{});await p.locator(\"main li h3\").first().waitFor({timeout:8000});await p.waitForTimeout(400);\n  const main=await p.locator(\"main\").innerText();const names=await p.locator(\"main li h3\").allInnerTexts();L(`${z} ${q}: first`,names[0]?.replace(/\\s+/g,\" \").includes(first),names.slice(0,3));L(`${z} ${q}: rows`,names.length===Math.min(n,20),names.length);L(`${z} ${q}: title`,title.test(main.replace(/\\s+/g,\" \")),main.slice(0,500));L(`${z} ${q}: detail`,detail.test(main.replace(/\\s+/g,\" \")),main.slice(0,500));L(`${z} ${q}: fits width`,await wide()<=0,await wide());\n  if(/Tamil/.test(q))L(`${z} first is in Tamil Nadu`,(await p.locator(\"main li\").first().innerText()).includes(\"Tamil Nadu\"));if(/delhi/.test(q))L(`${z} first is in Delhi`,(await p.locator(\"main li\").first().innerText()).includes(\"Delhi\"));\n  await p.screenshot({path:`shots/${z}-${i+1}.png`})}\n // features, on the last search\n const g=p.getByRole(\"group\",{name:\"State\"});L(z+\" state buttons shown\",await g.count()===1);const bt=await g.getByRole(\"button\").allInnerTexts();console.log(\"   \",bt.join(\" | \"));\n await g.getByRole(\"button\").nth(1).click();await p.waitForTimeout(700);const st=bt[1].replace(/ \\(.*/,\"\");const want=+/\\((\\d+)\\)/.exec(bt[1])[1];L(z+\" state button filters\",new URL(p.url()).searchParams.get(\"state\")===st,p.url());L(z+\" state count is true\",await p.locator(\"main li h3\").count()>=want&&await g.getByRole(\"button\").nth(1).getAttribute(\"aria-pressed\")===\"true\",await p.locator(\"main li h3\").count());await p.screenshot({path:`shots/${z}-state.png`});await g.getByRole(\"button\").first().click();await p.waitForTimeout(500);\n const cp=p.getByRole(\"button\",{name:/^Copy company number/}).first();const num=(await cp.getAttribute(\"aria-label\")).split(\" \").pop();const url=p.url();await cp.click();await p.waitForTimeout(200);L(z+\" copy button copies, stays on page\",await p.evaluate(()=>navigator.clipboard.readText())===num&&p.url()===url);\n const hb=p.getByRole(\"button\",{name:\"Search help\"}).locator(\"visible=true\").first();await hb.scrollIntoViewIfNeeded();await hb.click();const d=p.locator(\"#search-help\");L(z+\" help opens\",await d.isVisible());await p.screenshot({path:`shots/${z}-help.png`});await p.keyboard.press(\"Escape\");L(z+\" help closes with Esc\",!(await d.isVisible()));\n await p.getByRole(\"link\",{name:\"Back to home\"}).click();await p.waitForTimeout(600);L(z+\" back to home\",new URL(p.url()).pathname===\"/\"&&!new URL(p.url()).search&&await p.locator(\"#q\").inputValue()===\"\",p.url());await p.locator(\"#q\").focus();await p.waitForTimeout(300);L(z+\" glow when selected\",await p.locator(\"[data-bar-glow]\").evaluate(e=>getComputedStyle(e).opacity!==\"0\"&&(getComputedStyle(e).boxShadow!==\"none\"||getComputedStyle(e,\"::before\").boxShadow!==\"none\")));await p.screenshot({path:`shots/${z}-home.png`});L(z+\" no page errors\",errs.length===0,errs);await c.close()}\nawait b.close();console.log(\"TOTAL\",pass,\"passed\",fail,\"failed\");\nE\ntimeout 100 node five.mjs; date +%H:%M",
  "description": "Check the five searches and features on phone and laptop",
  "timeout": 110000
}
```

## Claude used a tool: Bash

_2026-12-31T12:17:36.129Z_

```json
{
  "command": "cd /c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/ui; W=C:/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/ui/shots\nrun(){ for f in \"$@\"; do timeout 80 node $f.mjs $W > $f.log 2>&1; echo \"$f exit $?: $(grep -c PASS $f.log) pass, $(grep -c FAIL $f.log) fail\"; done; }\nrun ui16 ui15 ui10 ui8 ui6 & run ui14 ui13 ui11 ui7 & run ui12 ui4 ui3 ui2 ui & wait; date +%H:%M; for f in ui*.log; do echo \"== $f\"; grep -E \"FAIL|Error\" $f | cut -c1-260 | head -6; done",
  "description": "Run the existing browser checks in three parallel lanes",
  "timeout": 240000
}
```

## Tool result

_2026-12-31T12:18:11.051Z_

```
PASS phone Rangoliya Healthcare, Tamil Nadu, India: first 
PASS phone Rangoliya Healthcare, Tamil Nadu, India: rows 
PASS phone Rangoliya Healthcare, Tamil Nadu, India: title 
PASS phone Rangoliya Healthcare, Tamil Nadu, India: detail 
PASS phone Rangoliya Healthcare, Tamil Nadu, India: fits width 
FAIL phone first is in Tamil Nadu ""
PASS phone yasodip agro: first 
PASS phone yasodip agro: rows 
PASS phone yasodip agro: title 
PASS phone yasodip agro: detail 
PASS phone yasodip agro: fits width 
PASS phone vasunmdr: first 
PASS phone vasunmdr: rows 
PASS phone vasunmdr: title 
PASS phone vasunmdr: detail 
PASS phone vasunmdr: fits width 
PASS phone vasundhra chemicals new delhi: first 
PASS phone vasundhra chemicals new delhi: rows 
PASS phone vasundhra chemicals new delhi: title 
PASS phone vasundhra chemicals new delhi: detail 
PASS phone vasundhra chemicals new delhi: fits width 
FAIL phone first is in Delhi ""
PASS phone Manthan Logistics Private Limited: first 
PASS phone Manthan Logistics Private Limited: rows 
PASS phone Manthan Logistics Private Limited: title 
PASS phone Manthan Logistics Private Limited: detail 
PASS phone Manthan Logistics Private Limited: fits width 
PASS phone state buttons shown 
    All states (5) | Karnataka (1) | Maharashtra (1) | Rajasthan (1) | Telangana (2)
PASS phone state button filters 
PASS phone state count is true 
PASS phone copy button copies, stays on page 
PASS phone help opens 
PASS phone help closes with Esc 
PASS phone back to home 
PASS phone glow when selected 
PASS phone no page errors 
PASS laptop Rangoliya Healthcare, Tamil Nadu, India: first 
PASS laptop Rangoliya Healthcare, Tamil Nadu, India: rows 
PASS laptop Rangoliya Healthcare, Tamil Nadu, India: title 
PASS laptop Rangoliya Healthcare, Tamil Nadu, India: detail 
PASS laptop Rangoliya Healthcare, Tamil Nadu, India: fits width 
FAIL laptop first is in Tamil Nadu ""
PASS laptop yasodip agro: first 
PASS laptop yasodip agro: rows 
PASS laptop yasodip agro: title 
PASS laptop yasodip agro: detail 
PASS laptop yasodip agro: fits width 
PASS laptop vasunmdr: first 
PASS laptop vasunmdr: rows 
PASS laptop vasunmdr: title 
PASS laptop vasunmdr: detail 
PASS laptop vasunmdr: fits width 
PASS laptop vasundhra chemicals new delhi: first 
PASS laptop vasundhra chemicals new delhi: rows 
PASS laptop vasundhra chemicals new delhi: title 
PASS laptop vasundhra chemicals new delhi: detail 
PASS laptop vasundhra chemicals new delhi: fits width 
FAIL laptop first is in Delhi ""
PASS laptop Manthan Logistics Private Limited: first 
PASS laptop Manthan Logistics Private Limited: rows 
PASS laptop Manthan Logistics Private Limited: title 
PASS laptop Manthan Logistics Private Limited: detail 
PASS laptop Manthan Logistics Private Limited: fits width 
PASS laptop state buttons shown 
    All states (5) | Karnataka (1) | Maharashtra (1) | Rajasthan (1) | Telangana (2)
PASS laptop state button filters 
PASS laptop state count is true 
PASS laptop copy button copies, stays on page 
PASS laptop help opens 
PASS laptop help closes with Esc 
PASS laptop back to home 
PASS laptop glow when selected 
PASS laptop no page errors 
TOTAL 68 passed 4 failed
17:48
Shell cwd was reset to d:\File Share
```

## Tool result

_2026-12-31T12:22:11.423Z_

```
ui12 exit 124: 15 pass, 3 fail
ui14 exit 124: 184 pass, 0 fail
ui16 exit 124: 66 pass, 0 fail
ui4 exit 0: 6 pass, 0 fail
ui13 exit 0: 234 pass, 6 fail
ui3 exit 0: 36 pass, 2 fail
ui2 exit 0: 12 pass, 6 fail
ui15 exit 124: 64 pass, 0 fail
ui11 exit 0: 100 pass, 4 fail
Command did not complete within its 240s timeout and was moved to the background (ID: b0vsz4sc8). Output is being written to: C:\Users\polsu\AppData\Local\Temp\claude\7b278a13fbe7c968\f072a273-4657-4155-8c6a-0d4b29e5edde\tasks\b0vsz4sc8.output. You will be notified when it completes. It is running now: do not start a second copy while it runs. To check interim output, use Read on that file path.
Session cwd remains d:\File Share; directory changes made by the backgrounded command do not apply to subsequent commands.
```

## Claude

_2026-12-31T12:22:14.825Z_

My four failures look like a mistake in my check, because it read an empty list item. I'll confirm that from the screenshots and look at the older checks' failures.

## Claude used a tool: Bash

_2026-12-31T12:22:17.843Z_

```json
{
  "command": "cd /c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/ui; date +%H:%M; for f in ui*.log; do echo \"== $f $(grep -c PASS $f) pass $(grep -c FAIL $f) fail\"; grep -E \"FAIL|Error\" $f | cut -c1-330 | head -7; done\ncat > st.mjs <<'E'\nimport {chromium} from \"playwright-core\";const b=await chromium.launch({channel:\"msedge\"});for(const w of [390,1440]){const p=await b.newPage({viewport:{width:w,height:900}});for(const q of [\"Rangoliya Healthcare, Tamil Nadu, India\",\"vasundhra chemicals new delhi\"]){await p.goto(\"http://localhost:3457/?q=\"+encodeURIComponent(q));await p.locator(\"main li h3\").first().waitFor();console.log(w,q,\"=>\",(await p.locator(\"main li\").filter({has:p.locator(\"h3\")}).first().innerText()).replace(/\\s+/g,\" \"))}}await b.close();\nE\ntimeout 40 node st.mjs",
  "description": "Read browser check failures and recheck the first rows",
  "timeout": 50000
}
```

## Claude used a tool: Read

_2026-12-31T12:22:18.487Z_

```json
{
  "file_path": "C:\\Users\\polsu\\AppData\\Local\\Temp\\claude\\s\\641111201695\\scratchpad\\ui\\shots\\phone-1.png"
}
```

## Claude used a tool: Read

_2026-12-31T12:22:18.960Z_

```json
{
  "file_path": "C:\\Users\\polsu\\AppData\\Local\\Temp\\claude\\s\\641111201695\\scratchpad\\ui\\shots\\laptop-5.png"
}
```

## Claude used a tool: Read

_2026-12-31T12:22:19.469Z_

```json
{
  "file_path": "C:\\Users\\polsu\\AppData\\Local\\Temp\\claude\\s\\641111201695\\scratchpad\\ui\\shots\\phone-help.png"
}
```

## Claude used a tool: Read

_2026-12-31T12:22:19.979Z_

```json
{
  "file_path": "C:\\Users\\polsu\\AppData\\Local\\Temp\\claude\\s\\641111201695\\scratchpad\\ui\\shots\\laptop-home.png"
}
```

## Tool result

_2026-12-31T12:22:45.955Z_

```
17:52
== ui.log 6 pass 9 fail
FAIL laptop idle page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/", waiting until "load"[22m
FAIL laptop typed page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/", waiting until "load"[22m
FAIL laptop closest page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/?q=Kaveriya+Traders", waiting until "load"[22m
FAIL typo page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/?q=kaveria+trading", waiting until "load"[22m
FAIL filter page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/?q=Vasundhra+Chemicals", waiting until "load"[22m
FAIL none page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/?q=Zomato+Trading", waiting until "load"[22m
FAIL long page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/", waiting until "load"[22m
== ui10.log 60 pass 0 fail
== ui11.log 100 pass 4 fail
FAIL 390 /?q=Kaveriya+Airlines&state=Delhi things to tap 
FAIL 768 /?q=Kaveriya+Airlines&state=Delhi things to tap 
FAIL 1440 /?q=Kaveriya+Airlines&state=Delhi things to tap 
FAIL 360 /?q=Kaveriya+Airlines&state=Delhi things to tap 
== ui12.log 15 pass 3 fail
FAIL phone at most 1.2 s 1346
FAIL phone tap: opening was still playing ""
FAIL phone typing before the page is ready ["Vasundhra Chemicals","Vasundhra Chemicals"]
  name: 'TimeoutError'
== ui13.log 234 pass 6 fail
FAIL 768/16 reduce works Copy number still there at 1.65 s ""
FAIL 390/16 reduce works Copy number still there at 1.65 s ""
FAIL 390/32 reduce works Copy number copied ""
FAIL 1440/16 reduce works Copy number copied ""
FAIL 390/32 reduce works Copy link still there at 1.65 s ""
FAIL 1440/16 reduce works Copy link still there at 1.65 s ""
== ui14.log 184 pass 0 fail
  name: 'Error'
== ui15.log 64 pass 0 fail
  name: 'Error'
== ui16.log 66 pass 0 fail
== ui2.log 12 pass 6 fail
FAIL old name page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/company/U26088TG2021PTC126852", waiting until "load"[22m 
FAIL no similar page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/company/U20269DL1985PTC126715", waiting until "load"[22m 
FAIL copy page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/company/U24354DL2019PTC133291", waiting until "load"[22m 
FAIL not found locator.click: Error: strict mode violation: getByRole('button', { name: 'Search' }) resolved to 2 elements:     1) <button type="submit" class="shrink-0 md:min-h-14 md:px-6 inline-flex min-h-12 items-center rounded-xl px-4.5 font-semibold bg-accent text-on-accent hover:opacity-90">Search</button> aka getByRole('b
FAIL laptop click+back locator.inputValue: Error: strict mode violation: getByLabel('State', { exact: true }) resolved to 2 elements:     1) <select id="_r_0_" class="h-12 w-full appearance-none rounded-xl border border-pale pr-[calc(16px+0.625rem)] pl-3 text-ellipsis text-ink md:field-sizing-content md:border-0 md:pr-9 md:pl-3.
FAIL phone click+back locator.inputValue: Error: strict mode violation: getByLabel('State', { exact: true }) resolved to 2 elements:     1) <select id="_r_0_" class="h-12 w-full appearance-none rounded-xl border border-pale pr-[calc(16px+0.625rem)] pl-3 text-ellipsis text-ink md:field-sizing-content md:border-0 md:pr-9 md:pl-3.7
== ui3.log 36 pass 2 fail
FAIL phone 4 examples 
FAIL laptop 4 examples 
== ui4.log 6 pass 0 fail
== ui7.log 65 pass 0 fail
390 Rangoliya Healthcare, Tamil Nadu, India => TN Rangoliya Healthcare Private Limited State Tamil Nadu, Status Active registered 1987 Company number U45965TN1987PTC103836 U45965TN1987PTC103836 Paid-up capital ₹4.56 crore
390 vasundhra chemicals new delhi => DL Vasundhra Chemicals Private Limited State Delhi, Status Active registered 2019 Company number U24354DL2019PTC133291 U24354DL2019PTC133291 Paid-up capital ₹4.1 crore
1440 Rangoliya Healthcare, Tamil Nadu, India => GJ Aarohan Agro Limited State Gujarat Status Strike Off registered 10 Jun 2013 Company number U84883GJ2013PLC125071 U84883GJ2013PLC125071 Paid-up capital ₹2.14 crore
1440 vasundhra chemicals new delhi => DL Vasundhra Chemicals Private Limited State Delhi Status Active registered 15 Jan 2019 Company number U24354DL2019PTC133291 U24354DL2019PTC133291 Paid-up capital ₹4.1 crore
Shell cwd was reset to d:\File Share
```

## Tool result

_2026-12-31T12:22:47.146Z_

```
[image not included]
```

## Tool result

_2026-12-31T12:22:47.167Z_

```
[image not included]
```

## Tool result

_2026-12-31T12:22:47.289Z_

```
[image not included]
```

## Tool result

_2026-12-31T12:22:47.314Z_

```
[image not included]
```

## Claude

_2026-12-31T12:22:54.841Z_

The screenshots look right. Some older checks timed out because I ran too many at once, so I'm rerunning those with less load and looking into the four "things to tap" failures.

## Claude used a tool: Bash

_2026-12-31T12:23:00.973Z_

```json
{
  "command": "cd /c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/ui; W=C:/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/ui/shots\ncat > st.mjs <<'E'\nimport {chromium} from \"playwright-core\";const b=await chromium.launch({channel:\"msedge\"});\nfor(const w of [390,1440]){const p=await b.newPage({viewport:{width:w,height:900}});for(const q of [\"Rangoliya Healthcare, Tamil Nadu, India\",\"vasundhra chemicals new delhi\"]){await p.goto(\"http://localhost:3457/?q=\"+encodeURIComponent(q));await p.getByText(\"have this exact name\").waitFor();console.log(w,q,\"=>\",(await p.locator(\"main li\").filter({has:p.locator(\"h3\")}).first().innerText()).replace(/\\s+/g,\" \").slice(0,130))}\nawait p.goto(\"http://localhost:3457/?q=Kaveriya+Airlines&state=Delhi\");await p.waitForLoadState(\"networkidle\");console.log(w,\"tap targets under 44:\",JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll(\"main a,main button\")].map(e=>{const r=e.getBoundingClientRect();return [e.innerText.slice(0,30)||e.ariaLabel,Math.round(r.width),Math.round(r.height)]}).filter(x=>x[2]&&x[2]<44).slice(0,6))));if(w===390)await p.screenshot({path:\"shots/airlines.png\",fullPage:true})}await b.close();\nE\n(timeout 75 node st.mjs; timeout 70 node ui.mjs $W > ui.log 2>&1) & (timeout 85 node ui2.mjs $W > ui2.log 2>&1) & (timeout 85 node ui13.mjs $W > ui13.log 2>&1) & wait\nfor f in ui ui2 ui13; do echo \"== $f $(grep -c PASS $f.log) pass $(grep -c FAIL $f.log) fail\"; grep FAIL $f.log | cut -c1-200; done\ngrep -o '.\\{420\\}things to tap.\\{120\\}' ui11.mjs; grep -o '.\\{200\\}4 examples.\\{60\\}' ui3.mjs; date +%H:%M",
  "description": "Rerun timed-out checks and look at the tap-size failure",
  "timeout": 110000
}
```

## Claude used a tool: Bash

_2026-12-31T12:23:01.952Z_

```json
{
  "command": "cd \"/d/File Share\"; git status --short; git log --oneline | head -2; ls tests | tr '\\n' ' '; cat tests/search-help.test.ts 2>/dev/null | head -60",
  "description": "Check the project is unchanged and find the help text test"
}
```

## Tool result

_2026-12-31T12:24:14.222Z_

```
390 Rangoliya Healthcare, Tamil Nadu, India => TN Rangoliya Healthcare Private Limited State Tamil Nadu, Status Active registered 1987 Company number U45965TN1987PTC103836 U4596
390 vasundhra chemicals new delhi => DL Vasundhra Chemicals Private Limited State Delhi, Status Active registered 2019 Company number U24354DL2019PTC133291 U24354DL201
390 tap targets under 44: [["Vasundhra Chemicals\n. Five com",190,36],["kaveria trading\n. Spelling mis",142,36],["Everline Foods\n. Old names wor",139,36],["Yashodeep Agro 1985\n. Add a ye",192,36],["Copy company number U63232DL2013PTC153293",32,32],["Copy company number U70639DL1991PTC135620",32,32]]
1440 Rangoliya Healthcare, Tamil Nadu, India => TN Rangoliya Healthcare Private Limited State Tamil Nadu Status Active registered 27 Feb 1987 Company number U45965TN1987PTC103836
1440 vasundhra chemicals new delhi => DL Vasundhra Chemicals Private Limited State Delhi Status Active registered 15 Jan 2019 Company number U24354DL2019PTC133291 U2435
1440 tap targets under 44: [["Vasundhra Chemicals\n. Five com",190,36],["kaveria trading\n. Spelling mis",142,36],["Everline Foods\n. Old names wor",139,36],["Yashodeep Agro 1985\n. Add a ye",192,36],["Kaveriya Electricals Private L",279,22],["Copy company number U63232DL2013PTC153293",32,32]]
== ui 1 pass 12 fail
FAIL phone typed page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/", waiting until "load"[22m
FAIL phone closest page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/?q=Kaveriya+Traders", waiting until "load"[22m
FAIL laptop idle page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/", waiting until "load"[22m
FAIL laptop typed page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/", waiting until "load"[22m
FAIL laptop closest page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/?q=Kaveriya+Traders", waiting until "load"[22m
FAIL typo page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/?q=kaveria+trading", waiting until "load"[22m
FAIL filter page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/?q=Vasundhra+Chemicals", waiting until "load"[22m
FAIL none page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/?q=Zomato+Trading", waiting until "load"[22m
FAIL long page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/", waiting until "load"[22m
FAIL offline+html error page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/", waiting until "load"[22m
FAIL 500 error page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/?q=Manthan", waiting until "load"[22m
FAIL race page.goto: Timeout 8000ms exceeded. Call log: [2m  - navigating to "http://localhost:3457/", waiting until "load"[22m
== ui2 13 pass 4 fail
FAIL laptop click+back locator.selectOption: Error: strict mode violation: getByLabel('State', { exact: true }) resolved to 2 elements:     1) <select id="_R_6dinnb_" class="h-12 w-full appearance-non
FAIL phone click+back locator.selectOption: Error: strict mode violation: getByLabel('State', { exact: true }) resolved to 2 elements:     1) <select id="_R_6dinnb_" class="h-12 w-full appearance-none
FAIL (insecure address, no clipboard API) 
FAIL not found locator.click: Error: strict mode violation: getByRole('button', { name: 'Search' }) resolved to 2 elements:     1) <button type="submit" class="shrink-0 md:min-h-14 md:px-6 inline-flex
== ui13 219 pass 21 fail
FAIL 768/16 no-preference works Copy number still there at 1.65 s ""
FAIL 1440/16 no-preference works Copy number still there at 1.65 s ""
FAIL 390/32 no-preference works Copy number copied ""
FAIL 390/32 no-preference works Copy number still there at 1.65 s ""
FAIL 360/16 no-preference works Copy link still there at 1.65 s ""
FAIL 768/16 no-preference works Copy link still there at 1.65 s ""
FAIL 390/16 no-preference works Copy link still there at 1.65 s ""
FAIL 1440/16 no-preference works Copy link still there at 1.65 s ""
FAIL 390/32 no-preference works Copy link tick and message {"w":221.625,"h":96,"tick":false,"label":true,"said":"","role":"status","seen":false,"r":"24px","dur":"transform, translate, scale, rotate","
FAIL 390/32 no-preference works Copy link still there at 1.65 s ""
FAIL 360/16 reduce works Copy number still there at 1.65 s ""
FAIL 768/16 reduce works Copy number still there at 1.65 s ""
FAIL 1440/16 reduce works Copy number copied ""
FAIL 390/16 reduce works Copy number still there at 1.65 s ""
FAIL 390/32 reduce works Copy number copied ""
FAIL 1440/16 reduce works Copy number still there at 1.65 s ""
FAIL 390/32 reduce works Copy number still there at 1.65 s ""
FAIL 1440/16 reduce works Copy link tick and message {"w":111.8125,"h":48,"tick":false,"label":true,"said":"","role":"status","seen":false,"r":"12px","dur":"all","over":0}
FAIL 390/16 reduce works Copy link still there at 1.65 s ""
FAIL 1440/16 reduce works Copy link still there at 1.65 s ""
FAIL 390/32 reduce works Copy link still there at 1.65 s ""
17:54
Shell cwd was reset to d:\File Share
```

## Tool result

_2026-12-31T12:24:15.655Z_

```
29d7d62 Make the search bar glow, more so when it is selected
1895057 List the remaining search problems in the known limits
address-words.test.ts api.test.ts copy-button.test.ts correct-first-word.test.ts highlight.test.ts joined-words.test.ts legal-slips.test.ts notice.test.ts parse-csv.test.ts pasted-text.test.ts proxy.test.ts quality-fixes.test.ts real-typing.test.ts related.test.ts same-name-states.test.ts search-fixes.test.ts search-help.test.ts search.test.ts single-letter.test.ts spelling.test.ts state-first.test.ts theme.test.ts import { describe, expect, it } from "vitest";
import { STEPS, TIP } from "../src/components/search-help";
import { getAllCompanies, getSearch } from "../src/lib/companies/service";
import { noticeFor } from "../src/lib/notice";
import type { SearchResponse } from "../src/lib/api/search-response";

/** Each sentence in the help panel, tried on the real search. */
const search = (text: string) => getSearch()(text, {});
const words = [...STEPS.flat(), TIP].join(" ");

describe("the help panel tells the truth", () => {
  it("finds a name, an old name, part of a name and a company number", () => {
    expect(words).toContain("A name, an old name, part of a name or a company number.");
    const reason = (text: string) => search(text).matches[0]?.reason.type;
    expect(reason("Udayan Healthcare Limited")).toBe("exact_name");
    expect(reason("Everline Foods")).toBe("exact_old_name");
    expect(reason("Udayan")).toBe("partial");
    expect(reason("U86586MH2014PLC102740")).toBe("exact_number");
  });

  it("puts exact names first, and current before old when they match equally well", () => {
    expect(words).toContain("Exact names come first.");
    expect(words).toContain("the current name comes before the old one");
    const fields = (text: string) =>
      search(text).matches.map(
        (m) => `${m.reason.type === "partial" ? "partial" : "exact"} ${m.reason.field}`,
      );
    expect([...new Set(fields("Udayan Healthcare Limited"))]).toEqual(["exact name", "exact oldName"]);
    expect([...new Set(fields("Udayan"))]).toEqual(["partial name", "partial oldName"]);
  });

  it("only looks for mistakes when nothing matches, and says so", () => {
    expect(words).toContain("We correct spelling and missing spaces, and tell you when we do.");
    expect(search("Kaveriya Trading").matches.every((m) => m.reason.type !== "misspelling")).toBe(true);
    for (const text of ["kaveria trading", "vasundhrachemicals"]) {
      const found = search(text);
      expect(found.matches.every((m) => m.reason.type === "misspelling")).toBe(true);
      expect(noticeFor({ ...found, query: text } as SearchResponse)?.title).toMatch(/^Showing results for/);
    }
  });

  it("knows different companies that share a name", () => {
    expect(words).toContain("Different companies can share a name.");
    expect(new Set(getAllCompanies().map((c) => c.name)).size).toBeLessThan(getAllCompanies().length);
  });

  it("puts a typed state or year first", () => {
    expect(TIP).toContain("Add a state or year to see those companies first, like Yashodeep Agro 1985.");
    const years = search("Yashodeep Agro 1985").matches.map((m) => m.company.incorporated.slice(0, 4));
    expect(years[0]).toBe("1985");
    expect(years.lastIndexOf("1985")).toBe(years.filter((y) => y === "1985").length - 1);
    expect(search("Vasundhra Chemicals Kerala").matches[0]?.company.state).toBe("Kerala");
  });
});
```

## User (sent while Claude was working) or system notice

_2026-12-31T12:24:13.779Z_

<task-notification>
<task-id>b0vsz4sc8</task-id>
<tool-use-id>toolu_016zQiBNivzpbe1g8fjBJnPs</tool-use-id>
<output-file>C:\Users\polsu\AppData\Local\Temp\claude\7b278a13fbe7c968\f072a273-4657-4155-8c6a-0d4b29e5edde\tasks\b0vsz4sc8.output</output-file>
<status>completed</status>
<summary>Background command "Run the existing browser checks in three parallel lanes" completed (exit code 0)</summary>
</task-notification>

## Claude

_2026-12-31T12:24:20.813Z_

`ui.mjs` still times out, even though five other pages load fine, and the copy checks depend on exact timing. I'll check how busy the computer is, then run those two one at a time.

## Claude used a tool: Bash

_2026-12-31T12:24:24.726Z_

```json
{
  "command": "cd /c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/ui; W=C:/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/ui/shots\npowershell -NoProfile -Command '\"CPU \" + (Get-CimInstance Win32_Processor).LoadPercentage + \"%; free MB \" + [int]((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1024) + \"; edge processes \" + (Get-Process msedge -ErrorAction SilentlyContinue).Count'\nfor i in 1 2 3; do curl -s -o /dev/null -w \"%{time_total}s \" \"http://localhost:3457/?q=Manthan\"; done; echo\nsed -i -E 's/\\b8000\\b/20000/g; s/8e3/2e4/g' ui.mjs; timeout 60 node ui.mjs $W > ui.log 2>&1; echo \"ui exit $? $(grep -c PASS ui.log) pass $(grep -c FAIL ui.log) fail\"; grep -E \"FAIL\" ui.log | cut -c1-230\ntimeout 50 node ui13.mjs $W > ui13.log 2>&1; echo \"ui13 exit $? $(grep -c PASS ui13.log) pass $(grep -c FAIL ui13.log) fail\"; grep FAIL ui13.log | cut -c1-200 | head -5; date +%H:%M",
  "description": "Rerun the two load-sensitive checks one at a time",
  "timeout": 118000
}
```

## Claude used a tool: Read

_2026-12-31T12:24:25.303Z_

```json
{
  "file_path": "C:\\Users\\polsu\\AppData\\Local\\Temp\\claude\\s\\641111201695\\scratchpad\\ui\\shots\\phone-4.png"
}
```

## Claude used a tool: Read

_2026-12-31T12:24:25.875Z_

```json
{
  "file_path": "C:\\Users\\polsu\\AppData\\Local\\Temp\\claude\\s\\641111201695\\scratchpad\\ui\\shots\\laptop-3.png"
}
```

## Claude used a tool: Read

_2026-12-31T12:24:26.356Z_

```json
{
  "file_path": "C:\\Users\\polsu\\AppData\\Local\\Temp\\claude\\s\\641111201695\\scratchpad\\ui\\shots\\phone-2.png"
}
```

## Tool result

_2026-12-31T12:25:27.125Z_

```
CPU 50%; free MB 1699; edge processes 26
0.021753s 0.036946s 0.029036s 
ui exit 0 21 pass 1 fail
FAIL filter locator.selectOption: Error: strict mode violation: getByLabel('State') resolved to 2 elements:     1) <select id="_R_6dinnb_" class="h-12 w-full appearance-none rounded-xl border border-pale pr-[calc(16px+0.625rem)] p
ui13 exit 0 240 pass 0 fail
17:55
Shell cwd was reset to d:\File Share
```

## Tool result

_2026-12-31T12:25:27.320Z_

```
[image not included]
```

## Tool result

_2026-12-31T12:25:27.332Z_

```
[image not included]
```

## Tool result

_2026-12-31T12:25:27.343Z_

```
[image not included]
```

## Claude

_2026-12-31T12:25:32.912Z_

About three minutes left. I'll rerun the one check that hasn't had a quiet run, `ui12`, look at how the remaining failing checks are written, and then stop my server.

## Claude used a tool: Bash

_2026-12-31T12:25:35.634Z_

```json
{
  "command": "cd /c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/ui; timeout 45 node ui12.mjs shots > ui12.log 2>&1; echo \"ui12 exit $? $(grep -c PASS ui12.log) pass\"; grep -A4 -E \"FAIL|TimeoutError\" ui12.log | cut -c1-260 | head -14; tail -2 ui16.log | cut -c1-150\ngrep -n \"typing before the page\" ui12.mjs | cut -c1-500; grep -no '.\\{0,250\\}things to tap.\\{0,20\\}' ui11.mjs; grep -no '.\\{0,200\\}4 examples.\\{0,60\\}' ui3.mjs; date +%H:%M; cd \"/d/File Share\"; git status --short; git log --oneline | head -1",
  "description": "Rerun the opening check and read the failing check rules",
  "timeout": 60000
}
```

## Claude used a tool: TaskStop

_2026-12-31T12:25:35.874Z_

```json
{
  "task_id": "b5ulsliab"
}
```

## Tool result

_2026-12-31T12:26:26.260Z_

```
ui12 exit 124 37 pass
FAIL phone at most 1.2 s 1476.2000000476837
  phone lasted 1476 ms
PASS phone not on reload 
PASS phone not after a link inside 
PASS phone never on /?q=Zomato 
PASS 768 picture while typing 
PASS 768 glass, and solid without blur 
18:p=await fresh();await p.route("**/*.js",async r=>{await new Promise(d=>setTimeout(d,2000));await r.continue()});await p.goto(H+"/",{waitUntil:"commit"});await plays(p);await p.keyboard.type("Vasundhra Chemicals",{delay:15});const early=await p.locator("#q").inputValue();await p.getByText("5 companies have this exact name").first().waitFor().catch(()=>{});const late=await p.locator("#q").inputValue();L(s+" typing before the page is ready",early==="Vasundhra Chemicals"&&late===early&&await p.lo
7:for(const u of ["/?q=Zomato","/?q=Kaveriya+Airlines&state=Delhi"]){await go(u);const t=await p.locator("main").innerText();L(`${w} ${u} line gone`,!t.includes("No name in the list"));L(`${w} ${u} things to tap`,await p.getByRole(
15:J.push(run(size+" home",o,async p=>{await p.goto(base);await p.waitForTimeout(400);log(size+" header line",await p.getByText("600 companies in 10 states, A to Z").isVisible());log(size+" 4 examples",await p.locator("main li button:visible").count()===4);log
17:56
29d7d62 Make the search bar glow, more so when it is selected
```

## Tool result

_2026-12-31T12:26:26.367Z_

```
{"message":"Successfully stopped task: b5ulsliab (cd /c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/copy && exec node node_modules/next/dist/bin/next start -p 3457)","task_id":"b5ulsliab","task_type":"local_bash","command":"cd /c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/copy && exec node node_modules/next/dist/bin/next start -p 3457"}
```

## User (sent while Claude was working) or system notice

_2026-12-31T12:25:32.941Z_

Shift all data to D , Free up the C Drive

## Claude

_2026-12-31T12:26:29.343Z_

Got it. First I'll look at what's using space on C and how much room D has, without moving anything yet.

## Claude used a tool: PowerShell

_2026-12-31T12:26:32.753Z_

[personal details removed]

## Claude used a tool: Bash

_2026-12-31T12:26:35.258Z_

[personal details removed]

## Claude used a tool: Bash

_2026-12-31T12:26:36.409Z_

[personal details removed]

## Tool result

_2026-12-31T12:26:41.860Z_

[personal details removed]

## Tool result

_2026-12-31T12:27:34.667Z_

[personal details removed]

## Tool result

_2026-12-31T12:28:16.231Z_

[personal details removed]

## Claude

_2026-12-31T12:28:19.240Z_

C is nearly full, with only 0.5 GB free. The test copy I made is part of that, so I'm saving my screenshots to D and deleting the copy. I'm also measuring the big folders with a faster method.

## Claude used a tool: Bash

_2026-12-31T12:28:21.887Z_

[personal details removed]

## Claude used a tool: PowerShell

_2026-12-31T12:28:26.855Z_

[personal details removed]

## Tool result

_2026-12-31T12:28:53.214Z_

[personal details removed]

## Tool result (error)

_2026-12-31T12:29:28.140Z_

[personal details removed]

## Claude

_2026-12-31T12:29:33.281Z_

About 10 GB is plain personal data in Downloads and Videos. Another 36 GB is in app data, which needs more care. I'll look inside both before moving anything.

## Claude used a tool: PowerShell

_2026-12-31T12:29:37.822Z_

[personal details removed]

## Claude used a tool: PowerShell

_2026-12-31T12:29:42.615Z_

[personal details removed]

## Tool result

_2026-12-31T12:30:02.488Z_

[personal details removed]

## Tool result

_2026-12-31T12:30:32.872Z_

[personal details removed]

## Claude (thinking)

_2026-12-31T12:30:37.879Z_

I'm moving the Downloads and Videos folders to D, copying first and deleting the originals only after every file is confirmed there. Downloads stays put for now because Excel has a file open in it.



## Claude used a tool: PowerShell

_2026-12-31T12:30:39.619Z_

[personal details removed]

## Claude used a tool: PowerShell

_2026-12-31T12:30:41.775Z_

[personal details removed]

## Tool result

_2026-12-31T12:30:41.809Z_

[personal details removed]

## Tool result

_2026-12-31T12:30:55.560Z_

[personal details removed]

## User (sent while Claude was working) or system notice

_2026-12-31T12:30:44.019Z_

<task-notification>
<task-id>b66ldxun5</task-id>
<tool-use-id>toolu_01NETPDX7mbY4Qb4fvrxvuKW</tool-use-id>
<output-file>C:\Users\polsu\AppData\Local\Temp\claude\7b278a13fbe7c968\f072a273-4657-4155-8c6a-0d4b29e5edde\tasks\b66ldxun5.output</output-file>
<status>completed</status>
<summary>Background command "Copy Downloads and Videos to D, leaving the originals in place" completed (exit code 0)</summary>
</task-notification>

## Claude

_2026-12-31T12:30:59.176Z_

The copy finished. Now I'll compare every file on both drives by its contents, and remove an original only when its copy matches exactly.

## Claude used a tool: Bash

_2026-12-31T12:31:05.789Z_

[personal details removed]

## Tool result

_2026-12-31T12:31:26.933Z_

[personal details removed]

## Claude (thinking)

_2026-12-31T12:31:29.535Z_

The copy failed because its destination folder didn't exist yet, and nothing was removed. The folder is there now, so I'm running the copy again.



## Claude used a tool: PowerShell

_2026-12-31T12:31:30.677Z_

[personal details removed]

## Tool result

_2026-12-31T12:36:34.845Z_

[personal details removed]

## Claude

_2026-12-31T12:36:39.228Z_

All 56,620 files match (the other 3 are Windows' own `desktop.ini` files). Now I'm removing the originals, and checking each file again right before it goes.

## Claude used a tool: Bash

_2026-12-31T12:36:41.255Z_

[personal details removed]

## Tool result

_2026-12-31T12:40:16.168Z_

[personal details removed]

## Claude used a tool: Bash

_2026-12-31T12:40:21.800Z_

```json
{
  "command": "cd \"/d/Company search screenshots\"; for f in *.log; do echo \"$f $(grep -c PASS $f) pass $(grep -c FAIL $f) fail\"; done; grep -h FAIL ui6.log ui8.log ui3.log | cut -c1-200; grep -A3 \"insecure\" ui2.log | cut -c1-200",
  "description": "Total the saved browser check results"
}
```

## Tool result

_2026-12-31T12:40:24.664Z_

```
ui.log 21 pass 1 fail
ui10.log 96 pass 0 fail
ui11.log 100 pass 4 fail
ui12.log 37 pass 1 fail
ui13.log 240 pass 0 fail
ui14.log 184 pass 0 fail
ui15.log 64 pass 0 fail
ui16.log 66 pass 0 fail
ui2.log 13 pass 4 fail
ui3.log 36 pass 2 fail
ui4.log 6 pass 0 fail
ui6.log 0 pass 0 fail
ui7.log 70 pass 0 fail
ui8.log 227 pass 10 fail
FAIL 360 home text 16px+ ["U84883","GJ","2013","PLC","125071","U67246","MH","2007","PTC","135483","U62177","TG","1996","PTC","124660","U74676","WB","2022","PTC","113152","U49302","KL","1994","PLC","16
FAIL 360 same text 16px+ ["U24354","DL","2019","PTC","133291","U83597","KA","1990","PTC","155485","U84360","KL","2007","PTC","165897","U48857","TN","2005","PTC","112741","U49984","TG","2022","PTC","10
FAIL 360 old text 16px+ ["U42279","DL","2015","PLC","104384","U36867","UP","2001","PLC","136990","U77644","KL","2022","PTC","152334","U31713","TG","2013","PTC","153841","U86586","MH","2014","PLC","102
FAIL 360 close text 16px+ ["U50182","KA","1985","PTC","129592","U80190","KA","2024","PTC","165760","U66002","MH","2011","PTC","161650","U34950","MH","2019","PTC","101370","U36548","UP","1993","PTC","1
FAIL 360 state text 16px+ ["U17988","DL","1997","PTC","166993","U33639","UP","1993","PTC","111097"]
FAIL 360 number text 16px+ ["U24354","DL","2019","PTC","133291"]
FAIL 360 long text 16px+ ["U21285","UP","1992","PTC","156855","U35223","KL","2024","PLC","106439"]
FAIL 360 company text 16px+ ["U92931","MH","1996","PTC","131647","U86806","TN","2019","PTC","176857"]
FAIL 390 focus always visible [{"t":"INPUT","n":"q","href":null,"ring":false,"on":true}]
FAIL 1440 focus always visible [{"t":"INPUT","n":"q","href":null,"ring":false,"on":true}]
FAIL phone 4 examples 
FAIL laptop 4 examples 
FAIL (insecure address, no clipboard API) 
PASS 404 no overflow 
PASS similar 6 
PASS old name link
Shell cwd was reset to d:\File Share
```

## User

_2026-12-31T12:40:29.960Z_

[Request interrupted by user]

## User

_2026-12-31T12:41:37.900Z_

i told use just shift the data ou added in C drive now to D Drive not the whoole C drive to D , Roll back all and just keep claude , project files in D

## Claude (thinking)

_2026-12-31T12:41:44.588Z_

I'm restoring the Downloads and Videos files I wrongly moved, and the copies on D stay until everything is confirmed back on C.



## Claude used a tool: PowerShell

_2026-12-31T12:41:50.269Z_

[personal details removed]

## Tool result

_2026-12-31T12:45:00.360Z_

[personal details removed]

## Claude

_2026-12-31T12:45:03.480Z_

All 56,620 files and 5,953 folders are back on C, with matching contents and dates. Now I'll delete the duplicates I made on D and move only my own leftover files there.

## Claude used a tool: Bash

_2026-12-31T12:45:07.022Z_

[personal details removed]

## Tool result (error)

_2026-12-31T12:45:07.050Z_

[personal details removed]

## Claude used a tool: ListAgents

_2026-12-31T12:45:07.069Z_

```json
{}
```

## Tool result

_2026-12-31T12:45:07.083Z_

```
This session is Fuzzy search spelling correction [c06b98] — the name other sessions use to message it (it is not listed below; a message to it would be a message to yourself).

Peer sessions (2):
  Cloudflare temporary link [bb71e4]  ·  interactive  ·  idle  ·  started 24m ago
  Company search page for CAs and lawyers [3d67b7]  ·  interactive  ·  idle  ·  started 2h ago

[Cloud sessions and other computers are not listed because Remote Control is off in this session. The user can turn it on with /remote-control; then list again.]
```

## Claude

_2026-12-31T12:45:30.390Z_

A safety check blocked deleting the duplicate folder on D, so I'm leaving that for you. I'll carry on with moving my own files, which doesn't need it.

## Claude used a tool: Bash

_2026-12-31T12:45:33.124Z_

[personal details removed]

## Tool result

_2026-12-31T12:46:18.588Z_

[personal details removed]

## Claude

_2026-12-31T12:46:28.237Z_

Your Downloads and Videos are back on C, exactly where they were. I'm sorry: you meant only the files I had added, and I moved about 10 GB of your own.

## Drives
- **Rolled back:** all 56,620 files I had copied to D are on C again, with the same contents and dates. Nothing was lost.
- **My files:** my scripts, screenshots and check results are now in `D:\Claude files\search-chat`. I also deleted the test copy of the project I had made on C.
- **Project:** it was already in `D:\File Share`, and I didn't change it.
- **Space on C:** 4.3 GB free, up from 0.5 GB.
- **Left for you to delete:** `D:\Moved from C` holds only duplicates of those files and my two copy logs. A safety check stopped me from deleting it.
- **Not moved:** other Claude chats still have temporary files on C. The frontend chat's folder is the main one, and that chat is still open, so moving it could break its work.

## Company search
All five items are done and committed: state buttons, copy buttons, Search help, Back to home and the glow. Nothing was dropped or merged. The frontend chat had already finished them, so I only ran the checks, on commit `29d7d62`. It has since added `3fb2942` (company number size on small phones), which I haven't tested.

| Check | Result |
|---|---|
| Tests | 557 passed |
| Typecheck and build | No errors |
| Your five searches, phone and laptop | All correct |
| The five features, phone and laptop | All work |
| Search help text | Matches what the search does |
| Older browser checks | 1,160 passed, 22 failed; not a full pass |

**The 22 older failures:**
- **8:** company numbers were under 16px on a 360px phone. `3fb2942` looks like the fix.
- **2:** the check found no focus ring on the search box. The new glow may be replacing it, but someone should confirm that.
- **1:** the phone opening took 1.48 seconds against a limit of 1.2. The computer was busy, so this may not be real.
- **11:** at least 3 are old checks confused by the new State buttons. I haven't confirmed the cause of the rest.

Four of the older checks were also cut off by my time limit, and one gave no result. Before merging, rerun the older checks on the latest commit.

The screenshots are in `D:\Claude files\search-chat\browser-checks`, named `phone-…` and `laptop-…`.

## User

_2026-12-31T12:55:27.242Z_

<ide_opened_file>The user opened the file c:\Users\polsu\AppData\Local\Temp\claude\s\175004080492\scratchpad\live\s.png in the IDE. This may or may not be related to the current task.</ide_opened_file>

## User

_2026-12-31T12:55:27.242Z_



<pasted_content id="55ee">
Another chat may be working on the frontend in this same folder. Stay on the branch that's checked out. If it's main, create a branch called "extras". Never stash, reset, restore, rebase, merge or touch the port 3000 server. Commit only your own files, by name. Don't edit components, styles or search code. Push only "extras".

No changes to search results, ranking, API or design. You have 35 minutes. One commit each:

1. SCALE: we already have "npm run scale". Don't write a new one. Run it again with today's search code and update ARCHITECTURE.md with the new numbers, date, machine and Node version, even if they're worse.
2. CHECKS: add one GitHub Actions workflow for every push and pull request: npm ci, data build, tests, typecheck and production build, with the project's Node version. Don't run the scale test there. Confirm it passes on GitHub.
3. HEADERS: in the Next.js config, add X-Content-Type-Options, Referrer-Policy, X-Frame-Options and a small Permissions-Policy that still allows copying to the clipboard. No Content-Security-Policy.
4. ARCHITECTURE.md: correct anything that no longer matches the code. Add to known limits: no request limit and no error alerts, if that's true. Add an empty "Decisions" table: What we chose, What we rejected, Why, When we'd change it.

Don't run the build in this folder; the GitHub check does that. Show me the results and stop. Don't merge.
</pasted_content id="55ee">


## Claude used a tool: Bash

_2026-12-31T12:55:31.719Z_

```json
{
  "command": "date \"+%H:%M %Z %F\"; cd \"/d/File Share\"; git branch -avv | cut -c1-120; git status --short; git log --oneline | head -8; git remote -v; gh auth status 2>&1 | sed 's/Token:.*/Token: hidden/' | head -6; node -v; cat next.config.ts; ls -a .github 2>/dev/null; ls scale; cat scale/run.ts; cat src/proxy.ts; df -h /c | tail -1; cat /c/Users/polsu/.claude/projects/d--File-Share/memory/main-is-frozen.md",
  "description": "Check the branch, remote, config and scale script",
  "timeout": 30000
}
```

## Claude used a tool: Bash

_2026-12-31T12:55:32.488Z_

```json
{
  "command": "cd \"/d/File Share\"; cat ARCHITECTURE.md; cat scale/measure-one.ts; ls node_modules/next/dist/docs/01-app/03-api-reference/05-config/01-next-config-js | tr '\\n' ' '",
  "description": "Read ARCHITECTURE.md and the measuring script"
}
```

## Tool result

_2026-12-31T12:55:34.990Z_

```
18:25 IST 2026-12-31
* final-design                    3fb2942 Keep company numbers at 16px on small phones
  joined-words                    d979f1f List companies by their first letter when one letter is typed
  light-theme                     25c8e8e Add a day and night button
  main                            2d21d7a [origin/main] Merge branch 'final-design': teal design, dark mode, state butto
  opening                         140a580 Show a tick after copying a number or link
  stronger-backend                58d98e9 [origin/stronger-backend: ahead 11] Add 69 AI-written searches to the quality 
  ui-final                        302572e Explain the status on the company page and drop repeated details
  ui-polish                       f53fee3 Keep everything on screen when a phone's text is set to 200%
  remotes/origin/HEAD             -> origin/main
  remotes/origin/final-design     3fb2942 Keep company numbers at 16px on small phones
  remotes/origin/main             2d21d7a Merge branch 'final-design': teal design, dark mode, state buttons, copy butto
  remotes/origin/stronger-backend 13b89f1 Say what a misspelt search was corrected to
3fb2942 Keep company numbers at 16px on small phones
29d7d62 Make the search bar glow, more so when it is selected
1895057 List the remaining search problems in the known limits
a68b544 Show the same companies for a corrected name as for the right spelling
6cb646c Add a way back to the home page above the results
c4fe069 Explain how the search works in a help panel
c66aa96 Copy a company number from any list
a003a6c Correct a first word spelled the way it sounds
origin	https://github.com/Sudarshan357/company-search.git (fetch)
origin	https://github.com/Sudarshan357/company-search.git (push)
github.com
  ✓ Logged in to github.com account Sudarshan357 (keyring)
  - Active account: true
  - Git operations protocol: https
  - Token: hidden
  - Token scopes: 'gist', 'read:org', 'repo', 'workflow'
v24.14.0
import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
};

export default config;
fake-companies.ts
measure-one.ts
run.ts
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildSync } from "esbuild";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { fakeCompanies } from "./fake-companies";

// npm run scale                 600, 10,000 and 100,000 companies
// npm run scale -- 2000 5000    other sizes
// The fake companies go to a temporary folder outside the project and are deleted at the end.

const SECONDS_PER_SIZE = 240;
const LOADS = 3;

interface Result {
  loadMs: number;
  dataMb: number;
  rssMb: number;
  planned: number;
  times: { kind: string; ms: number }[];
}

const given = process.argv.slice(2).map(Number);
const sizes = given.length > 0 ? given : [600, 10_000, 100_000];
const real = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
const folder = mkdtempSync(join(tmpdir(), "company-search-scale-"));

const at = (values: number[], share: number) =>
  [...values].sort((a, b) => a - b)[Math.max(0, Math.ceil(values.length * share) - 1)] ?? NaN;
const show = (n: number) => (n < 10 ? n.toFixed(1) : Math.round(n).toLocaleString("en-US"));

try {
  // Compiled first, like the live site. Run through tsx, the same code is noticeably slower.
  const script = join(folder, "measure-one.mjs");
  buildSync({ entryPoints: ["scale/measure-one.ts"], outfile: script, bundle: true, platform: "node", format: "esm" });
  for (const size of sizes) {
    const file = join(folder, `${size}.json`);
    writeFileSync(file, JSON.stringify(fakeCompanies(real, size)));
    const measure = (seconds: number): Result =>
      JSON.parse(
        execFileSync(
          process.execPath,
          ["--expose-gc", script, file, String(seconds)],
          { encoding: "utf8" },
        ),
      );
    const loads = Array.from({ length: LOADS }, () => measure(0));
    const { times, planned } = measure(SECONDS_PER_SIZE);
    const all = times.map((t) => t.ms);

    console.log(`\n${size.toLocaleString("en-US")} companies (${show(statSync(file).size / 1024 / 1024)} MB of JSON)`);
    console.log(`  load      ${show(at(loads.map((l) => l.loadMs), 0.5))} ms`);
    console.log(`  memory    ${show(at(loads.map((l) => l.dataMb), 0.5))} MB for the data, ${show(at(loads.map((l) => l.rssMb), 0.5))} MB for the whole process`);
    console.log(`  search    median ${show(at(all, 0.5))} ms, p95 ${show(at(all, 0.95))} ms, slowest ${show(Math.max(...all))} ms`);
    console.log(`            ${all.length} of ${planned} searches${all.length < planned ? ", stopped at the time limit" : ""}`);
    for (const kind of new Set(times.map((t) => t.kind))) {
      const own = times.filter((t) => t.kind === kind).map((t) => t.ms);
      console.log(`            ${kind.padEnd(20)} median ${show(at(own, 0.5))} ms, slowest ${show(Math.max(...own))} ms`);
    }
  }
} finally {
  rmSync(folder, { recursive: true, force: true });
}
import { NextResponse, type NextRequest } from "next/server";

/**
 * Sends lower-case company links to the real address. This happens here, not in
 * the page, because pages are saved to disk: where file names ignore case, a saved
 * redirect would overwrite the company page it points to.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const number = pathname.slice("/company/".length);
  if (!/^[a-z0-9]{21}$/i.test(number) || number === number.toUpperCase()) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = `/company/${number.toUpperCase()}`;
  return NextResponse.redirect(url, 308);
}

export const config = { matcher: "/company/:number" };
C:              159G  154G  4.3G  98% /c
---
name: main-is-frozen
description: Don't touch the main branch of the company search project until the user says so; work on stronger-backend
metadata:
  type: feedback
---

Since 2026-12-31, do not commit to, merge into, or push `main` until the user says so. Work goes on the `stronger-backend` branch, created from tag `v1` (13b89f1).

On 2026-12-31 the user approved one merge: `ui-polish` into `main`, tagged `v2` (0415bb4) and pushed. Ask again before any further change to `main`.

**Why:** the user gave this instruction right after having `main` pushed and tagged `v1`; they did not state a reason.
**How to apply:** check the current branch before every commit or push. Remove this memory when the user lifts the freeze.
```

## Tool result

_2026-12-31T12:55:35.438Z_

````
# Architecture

A Next.js app with one search page, one search API, a page for each company and a list of all of them. The data is checked at build time and held in memory.

```
companies.csv
   │  build: check every row, stop on any error
   ▼
companies.json ──► search module ──► /api/search ──► search page
              └──► 600 company pages and the full list, built ahead of time
```

## One search, from start to finish

Someone types **"kaveria trading"** and picks **Karnataka**.

1. **Page** ([search-page.tsx](src/components/search-page.tsx), [use-search.ts](src/components/use-search.ts)). It waits for a 200 ms pause in typing, cancels any older request, and calls `/api/search?q=kaveria+trading&state=Karnataka`. The same search goes into the page address, so reload, back and sharing work.
2. **API** ([route.ts](src/app/api/search/route.ts), [search-request.ts](src/lib/api/search-request.ts)). It checks the input: some text or a filter, at most 150 characters, and a state and status from the known lists. Bad input gets a 400 with a readable message. There is no search logic here.
3. **Clean the text** ([extract-numbers.ts](src/lib/search/extract-numbers.ts), [normalize.ts](src/lib/search/normalize.ts)). A company number anywhere in the text would be pulled out and looked up; there is none here. Letters become lower case, punctuation goes, "Pvt Ltd" becomes "private limited", and that ending is separated from the name.
4. **Match** ([search/index.ts](src/lib/search/index.ts)). The text is compared with every company's number, name and old name. No name fits "kaveria trading" as typed, so a second pass allows small spelling mistakes: one letter in words of five to seven letters, two in longer ones, none in shorter ones. "kaveria" is one letter from "kaveriya", so six companies match.
5. **Rank.** Matches are sorted by reason, and each keeps its reason: here, `misspelling`. Ties go by name, state and date, never by which company looks better.
6. **Filter.** Karnataka leaves two companies. The other four are counted, not forgotten.
7. **Page.** Every match corrects to the same words, so it says "Showing results for **Kaveriya** Trading", lists the two companies, and adds "Your filters are hiding 4 matches".

Opening one goes to `/company/<number>`. [related.ts](src/lib/search/related.ts) finds companies with the same or a similar name, and warns if the company's old name now belongs to someone else.

**When step 4 finds nothing as typed,** the search tries again in a fixed order and says what it changed. It leaves out a state, status, year or words like "The" ([extra-words.ts](src/lib/search/extra-words.ts)), then forgives spelling, then reads a first word such as "Delhi" as a state, then shortens repeated letters. If there is still nothing, or only close spellings, it splits joined words such as "vasundraelect" ([split-words.ts](src/lib/search/split-words.ts)). Every part must then be in the name found, or be a full state name. Last of all, it corrects the first word if one company's first word is clearly the closest, so "vasunmdr" finds Vasundhra, or if one clearly sounds the same, so "yasodip agro" finds Yashodeep Agro ([correct-first-word.ts](src/lib/search/correct-first-word.ts)).

## Two-step search

**Step 1: real matches.** The search first looks for names that fit without changing any spelling. They are listed in a fixed order: exact name, the same name without its ending, the same name with a different ending, the same for old names, then names that only contain the words. If anything is found, the search stops there, so a guess is never mixed in with real matches. Extra words such as "The" may be left out in this step. If a state or year was typed, its companies move to the top.

**Step 2: guesses.** Only when step 1 finds nothing does the search forgive spelling and missing spaces, in the order described above. Everything found this way is marked `misspelling`, however well it fits after the correction. When every result corrects to the same words, the page shows what the right spelling would show, in the same order.

A company number follows the same idea: the number as typed first, then the closest number with at most two mistakes.

**Why it is automatic.** Someone who mistypes a name should not have to notice the mistake, or press "Did you mean", to see the company. It is safe because it only happens when the other choice is an empty page, and because the page says so.

**How the page tells the user:**

| What happened | What the page says |
|---|---|
| Every result corrects to the same words | "Showing results for **Vasundhra**", with the corrected words in bold, then: No company matches "vasunmdr" as typed |
| The results correct to different names, as with `kaveria t` | "No exact match, showing close spellings" |
| The company number was close | "No company has this number, showing the closest one" |
| The filters hide every result | "Nothing matches with these filters", and how many are hidden |
| Step 2 finds nothing either | "No company matches" what was typed, sometimes with "Closest names (not a match)" |

Corrected names are listed under the heading "Close spelling", never "Exact name".

## What could go wrong

| Problem | What handles it |
|---|---|
| Bad data | The build stops and lists every bad row by line number |
| A slow answer arrives after a newer search | Older requests are cancelled |
| The API fails or the phone is offline | A clear message and "Try again" |
| A pasted name and number disagree | A warning, with both sides shown |
| A weak guess looks like a match | Suggestions are a separate field in the API, with their own label and style |
| A mistyped company link | A 404 page with a search box, already filled in |
| Copying is blocked | The button never shows a tick, and says how to copy by hand |

## How good the search is

`npm run quality` runs searches with known right answers and lists every failure. The answers come from the CSV, not from what the search shows.

| Searches | Right one first, before | After |
|---|---|---|
| Hand-written (17) | 12 (70.5%) | 16 (94.1%) |
| Generated from the list (2,244) | 2,230 (99.3%) | 2,244 (100%) |
| All failures | 19 | 1 |

Three fixes made the difference: "in" before a state ("Foods in Delhi") was read as the start of "India", a year did not put its companies first, and "textile companies in Kerala" found nothing. One of them exposed a gap in the report itself, which had accepted wrong companies when the right one was missing. Counted the stricter way used today, the old search had 44 failures, not 19.

The one failure left is "Manthan Logistics, Telangana branch".

**How much to trust this.** The generated searches are made from the same list and test what I thought of, so 100% there does not mean real people always succeed. The hand-written ones are better evidence, but there are only 17. A third group of 69 searches was written by an AI. They all pass, and are counted apart because no real person typed them.

The saved reports are in [quality/](quality): `before.txt`, `before-stricter.txt` and `after.txt`.

## How far this design goes

Every search checks every company, so the work grows with the list. `npm run scale` measures it with made-up companies in the same proportions as the real list. They go to a temporary folder and are deleted.

| Companies | Load | Memory for the data | Whole process | Median search | 95% finish within | Slowest |
|---|---|---|---|---|---|---|
| 600 | 23 ms | 0.3 MB | 54 MB | 0.8 ms | 16 ms | 23 ms |
| 5,000 | 125 ms | 4.3 MB | 62 MB | 4.9 ms | 139 ms | 170 ms |
| 10,000 | 209 ms | 8.5 MB | 76 MB | 9.3 ms | 275 ms | 365 ms |
| 20,000 | 510 ms | 17 MB | 101 MB | 18 ms | 548 ms | 640 ms |
| 40,000 | 895 ms | 34 MB | 127 MB | 33 ms | 1,032 ms | 1,340 ms |
| 100,000 | 2,180 ms | 85 MB | 230 MB | 77 ms | **2,140 ms** | 3,147 ms |

Measured on 31 December 2026 on a laptop (Ryzen 5 6600H, Node 24), with 220 searches per size: 20 each of 11 kinds. This is the search alone, without the network. The live server will differ.

**It gets too slow somewhere above 7,000 companies.** At 7,000, 95% of searches finish within 183 ms; by 10,000 that is 275 ms, and at 40,000 it is about a second. The median hides this, because only two kinds of search are slow:

| At 100,000 companies | Median |
|---|---|
| Company number | 15 ms |
| Full name | 72 ms |
| Name with "in" and a state | 234 ms |
| Misspelt name | 1,454 ms |
| Name that is not in the list | 2,142 ms |

Both go through the second, spelling pass, which compares the typed words with every word of every name. Node handles one search at a time, so one slow search also holds up everyone else on that server.

**What I would change, in order.** None of this is built.

1. **Compare each different word once.** The 100,000 companies have 474,485 words in their names, but only 4,207 different ones. Find which of those are close to the typed word, then look up the companies that use them. This removes the main cost and keeps the rules and the ranking.
2. **Look up exact names and company numbers directly** instead of scanning for them.
3. **Move the data out of memory** once loading takes too long for the first visitor after a server starts.

## Why there is no database

The whole list is 61 KB and changes only when the site is rebuilt. Held in memory, 600 companies take less than 1 MB and a typical search about 1 ms. A database would add a network call, a password to protect and something else that can fail, and would find nothing more.

At FileSure's size the answer is different:

- **Storage and search:** a database holds the records, and a search index (OpenSearch, or PostgreSQL with trigram matching) finds perhaps 200 candidates. The ranking rules here then order those, so results stay explainable.
- **Counts:** "5 companies have this exact name" must come from an indexed query on the cleaned name, not from the candidates, or it could be wrong.
- **Updates:** new filings arrive all the time. Bad records are set aside and reported instead of stopping everything.
- **Company pages:** built on first visit and cached, then refreshed when the record changes.
- **Data model:** a company can have several old names, each with dates, and LLPs have a different number format. Today's checks accept only what is in this CSV.
- **Operations:** rate limits on the API, monitoring, and a log of searches that found nothing, to improve matching.

The page and the API's request and response could stay much as they are. The search module is the part to replace, and its tests describe what the replacement must do.

## Known limits

| Search | What happens | Why |
|---|---|---|
| `manthanlogisticstelengana` | Nothing is found | A state joined to a name must be spelled right. "manthan logistics telengana", with spaces, works |
| `vasundhraele` | Nothing is found | An unfinished word joined to a name needs at least four letters; `vasundhraelec` works |
| `kaveripackaging` | Finds Kaveriya Packaging as a close spelling | The page labels it, but "Kaveri" could be another company |
| `Chandra Textiles` | Finds Chandika Textiles as a close spelling | "Chandra" is a real word, but one that is not in the list |
| `Manthan Logistics, Telangana branch` | No match, only the closest names | Ignoring more words risks dropping part of a real name |

A few unlisted names that look like a listed one are corrected to it, such as Sahara to Sahyadriya. The page never shows them as an exact match.

Smaller problems found by testing, and not fixed:

- Six digits beside a name or "reg no", such as `Vasundhra Chemicals 133291`, find nothing. The six digits alone work.
- A pasted link to a company page finds the company, but also says the name couldn't be confirmed.
- When two company numbers are typed and one is wrong, only the right one is shown, without a note about the other.
- `M/s: Udayan Packaging` finds the right companies, but the page repeats "M/s:" as part of the name.
- When a state and a year are typed and no company fits both, the page still says companies from that year come first in each group.
- A badly misspelt name beside an unknown company number finds nothing.
- Cities, states that are not in the list, two states, or words such as "contact" and "since" give only the closest names.
- The first two or three characters of a company number show "No company matches" until a fourth is typed.
- When Marathi or Hindi and English are mixed, only the English words are used, and the page doesn't say so.

Names must be typed in English letters. The CSV has no dates for name changes, so the page can say "Formerly X" but not when.
import { readFileSync } from "node:fs";
import type { Company } from "../src/lib/companies/types";
import { createSearch } from "../src/lib/search";
import { seededRandom } from "./fake-companies";

// Started by scale/run.ts in a fresh process for each size, so nothing is shared or warmed up.
const [file, secondsText] = process.argv.slice(2);
const MB = 1024 * 1024;
const heap = () => {
  global.gc!();
  return process.memoryUsage().heapUsed / MB;
};

const before = heap();
const started = performance.now();
const companies = JSON.parse(readFileSync(file!, "utf8")) as Company[];
const search = createSearch(companies);
const loadMs = performance.now() - started;
const dataMb = heap() - before;

const PER_KIND = 20;
const random = seededRandom(7);
const some = () => companies[Math.floor(random() * companies.length)]!;
const renamed = companies.filter((c) => c.oldName);
const base = (c: Company) => c.name.replace(/( Private)? Limited$/, "");
const KINDS: Record<string, () => string> = {
  "full name": () => some().name,
  "name without ending": () => base(some()),
  "old name": () => renamed[Math.floor(random() * renamed.length)]!.oldName!,
  "company number": () => some().companyNumber,
  "first word": () => base(some()).split(" ")[0]!,
  "common word": () => base(some()).split(" ")[1]!,
  "half typed": () => base(some()).slice(0, 5),
  typo: () => base(some()).replace(/^(..)./, "$1"),
  "extra words": () => `M/s ${base(some())}`,
  "name in state": () => {
    const c = some();
    return `${base(c)} in ${c.state}`;
  },
  "not listed": () => `Zomato ${base(some()).split(" ")[1]}`,
};
// Taken in turns, so every kind is measured equally if time runs out.
const queries = Array.from({ length: PER_KIND }, () =>
  Object.entries(KINDS).map(([kind, make]) => ({ kind, query: make() })),
).flat();

const seconds = Number(secondsText);
const times: { kind: string; ms: number }[] = [];
if (seconds > 0) {
  for (const { query } of queries.slice(0, 11)) search(query); // warm up
  const end = performance.now() + seconds * 1000;
  for (const { kind, query } of queries) {
    if (performance.now() > end) break;
    const start = performance.now();
    search(query);
    times.push({ kind, ms: performance.now() - start });
  }
}
console.log(JSON.stringify({ loadMs, dataMb, rssMb: process.memoryUsage().rss / MB, planned: queries.length, times }));
ls: cannot access 'node_modules/next/dist/docs/01-app/03-api-reference/05-config/01-next-config-js': No such file or directory
````

## Claude (thinking)

_2026-12-31T12:55:43.131Z_

`final-design` is already checked out and contains `main`, so I'll commit there and push only to a remote branch named `extras`. The scale test runs first.



## Claude used a tool: Bash

_2026-12-31T12:55:43.606Z_

```json
{
  "command": "cd \"/d/File Share\" && npm run scale -- 600 5000 7000 10000 20000 40000 100000",
  "description": "Run the existing scale test at every size in the document",
  "timeout": 1200000,
  "run_in_background": true
}
```

## Claude used a tool: PowerShell

_2026-12-31T12:55:45.780Z_

```json
{
  "command": "$c=(Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1).OwningProcess; if($c){(Get-CimInstance Win32_Process -Filter \"ProcessId=$c\").CommandLine; $pp=(Get-CimInstance Win32_Process -Filter \"ProcessId=$c\").ParentProcessId; (Get-CimInstance Win32_Process -Filter \"ProcessId=$pp\").CommandLine}else{'nothing on 3000'}\n(Get-CimInstance Win32_Processor).Name; (Get-CimInstance Win32_Battery).BatteryStatus; (Get-CimInstance Win32_Processor).LoadPercentage",
  "description": "See what runs on port 3000 and which processor this is",
  "timeout": 20000
}
```

## Claude used a tool: Bash

_2026-12-31T12:55:47.831Z_

```json
{
  "command": "cd \"/d/File Share\"; f=$(find node_modules/next/dist/docs -name \"headers.md*\" | head -5); echo \"$f\"; cat $(echo \"$f\" | grep -i config | head -1) | head -60; find node_modules/next/dist/docs -iname \"*ci-build*\" ; cat src/lib/copy.ts; cat .gitignore | head -20; grep -n '\"node_modules/next\"' -A2 package-lock.json; grep -rn \"navigator\\.\\|getUserMedia\\|geolocation\" src --include=*.ts --include=*.tsx | head; ls src/components src/lib",
  "description": "Read the Next.js docs on headers and the copy code"
}
```

## Tool result

_2026-12-31T12:55:47.863Z_

```
Command running in background with ID: bc589rcff. Output is being written to: C:\Users\polsu\AppData\Local\Temp\claude\7b278a13fbe7c968\f072a273-4657-4155-8c6a-0d4b29e5edde\tasks\bc589rcff.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains d:\File Share; directory changes made by the backgrounded command do not apply to subsequent commands.
```

## Tool result

_2026-12-31T12:55:55.226Z_

```
"node"   "D:\File Share\node_modules\.bin\\..\next\dist\bin\next" start -H 0.0.0.0 -p 3000
C:\Windows\system32\cmd.exe /d /s /c next start -H 0.0.0.0 -p 3000
AMD Ryzen 5 6600H with Radeon Graphics         
2
38
```

## Tool result

_2026-12-31T12:55:56.714Z_

````
node_modules/next/dist/docs/app/api-reference/config/next-config-js/headers.md
node_modules/next/dist/docs/app/api-reference/functions/headers.md
node_modules/next/dist/docs/pages/api-reference/config/next-config-js/headers.md
---
title: headers
description: Add custom HTTP headers to your Next.js app.
---

{/* The content of this doc is shared between the app and pages router. You can use the `<PagesOnly>Content</PagesOnly>` component to add content that is specific to the Pages Router. Any shared content should not be wrapped in a component. */}

Headers allow you to set custom HTTP headers on the response to an incoming request on a given path.

To set custom HTTP headers you can use the `headers` key in `next.config.js`:

```js filename="next.config.js"
module.exports = {
  headers() {
    return [
      {
        source: '/about',
        headers: [
          {
            key: 'x-custom-header',
            value: 'my custom header value',
          },
          {
            key: 'x-another-custom-header',
            value: 'my other custom header value',
          },
        ],
      },
    ]
  },
}
```

`headers` can be defined as a synchronous or async function. It should return, or resolve to, an array of objects with `source` and `headers` properties:

- `source` is the incoming request path pattern.
- `headers` is an array of response header objects, with `key` and `value` properties.
- `basePath`: `false` or `undefined` - if false the basePath won't be included when matching, can be used for external rewrites only.
- `locale`: `false` or `undefined` - whether the locale should not be included when matching.
- `has` is an array of [has objects](#header-cookie-and-query-matching) with the `type`, `key` and `value` properties.
- `missing` is an array of [missing objects](#header-cookie-and-query-matching) with the `type`, `key` and `value` properties.

Headers are checked before the filesystem which includes pages and `/public` files.

## Header Overriding Behavior

If two headers match the same path and set the same header key, the last header key will override the first. Using the below headers, the path `/hello` will result in the header `x-hello` being `world` due to the last header value set being `world`.

```js filename="next.config.js"
module.exports = {
  headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'x-hello',
            value: 'there',
          },
        ],
node_modules/next/dist/docs/app/guides/ci-build-caching.md
node_modules/next/dist/docs/pages/guides/ci-build-caching.md
/** Puts text on the clipboard. False means it did not work, so nothing may claim it did. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // No clipboard API outside https, or permission was refused. Try the old way.
    return copyTheOldWay(text);
  }
}

function copyTheOldWay(text: string): boolean {
  const focused = document.activeElement as HTMLElement | null;
  const area = document.createElement("textarea");
  try {
    area.value = text;
    area.readOnly = true;
    area.style.cssText = "position:fixed;top:0;opacity:0";
    document.body.append(area);
    area.select();
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    area.remove();
    focused?.focus(); // Selecting moved it, and keyboard users would lose their place.
  }
}
node_modules/
.next/
.vercel/
.env*
# Built from companies.csv by npm run build:data
src/data/companies.json
next-env.d.ts
*.tsbuildinfo
# Written by next dev
AGENTS.md
2970:    "node_modules/next": {
2971-      "version": "16.5.3",
2972-      "resolved": "https://registry.npmjs.org/next/-/next-16.5.3.tgz",
src/components/use-search.ts:75:          errorMessage: navigator.onLine
src/lib/copy.ts:4:    await navigator.clipboard.writeText(text);
src/components:
all-companies.tsx
back-to-home.tsx
back-to-search.tsx
bar-glow.tsx
button-style.ts
company-list.tsx
company-number.tsx
copy-button.tsx
copy-number-button.tsx
dark-mode-button.tsx
examples.tsx
filter.tsx
hero-picture.tsx
home-start.tsx
message.tsx
not-found-search.tsx
opening.tsx
page-top.tsx
results.tsx
saved-theme.tsx
search-help.tsx
search-page.tsx
state-buttons.tsx
status-label.tsx
use-same-name-states.ts
use-search.ts

src/lib:
announce.ts
api
companies
copy.ts
differences.ts
focus-search.ts
format.ts
highlight.ts
last-search.ts
notice.ts
same-name-states.ts
search
theme.ts
````

## Claude

_2026-12-31T12:56:06.237Z_

Port 3000 runs a finished build, so editing the config file won't affect it. While the scale test runs, I'll write the workflow and headers, which barely use the processor.

## Claude used a tool: Bash

_2026-12-31T12:56:08.821Z_

```json
{
  "command": "cd \"/d/File Share\"; for a in checkout setup-node; do echo \"$a $(gh api repos/actions/$a/releases/latest --jq .tag_name)\"; done\ngh api repos/Sudarshan357/company-search --jq '{private,default_branch}'; gh run list -L 3; cat tsconfig.json; git check-ignore -v next-env.d.ts; grep -rln \"typegen\" node_modules/next/dist/docs | head -4; grep -n -A12 \"next typegen\" node_modules/next/dist/docs/app/api-reference/cli/next.md | head -50; cat \"C:\\Users\\polsu\\AppData\\Local\\Temp\\claude\\7b278a13fbe7c968\\f072a273-4657-4155-8c6a-0d4b29e5edde\\tasks\\bc589rcff.output\" | tail -30",
  "description": "Look up action versions, type setup and scale progress",
  "timeout": 40000
}
```

## Tool result

_2026-12-31T12:56:14.174Z_

````
checkout v7.0.1
setup-node v7.2.0
{"default_branch":"main","private":true}
{
  "compilerOptions": {
    "target": "ES2023",
    "lib": [
      "ES2023",
      "DOM",
      "DOM.Iterable"
    ],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "noEmit": true,
    "types": [
      "node"
    ],
    "jsx": "react-jsx",
    "allowJs": false,
    "esModuleInterop": true,
    "isolatedModules": true,
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ]
  },
  "include": [
    "next-env.d.ts",
    "src",
    "scripts",
    "tests",
    "next.config.ts",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts"
  ],
  "exclude": [
    "node_modules"
  ]
}
.gitignore:7:next-env.d.ts	next-env.d.ts
node_modules/next/dist/docs/app/api-reference/cli/next.md
node_modules/next/dist/docs/app/api-reference/config/typescript.md
node_modules/next/dist/docs/app/api-reference/file-conventions/layout.md
node_modules/next/dist/docs/app/api-reference/file-conventions/page.md
180:### `next typegen` options
181-
182:`next typegen` generates TypeScript definitions for your application's routes without performing a full build. This is useful for IDE autocomplete and CI type-checking of route usage.
183-
184-Previously, route types were only generated during `next dev` or `next build`, which meant running `tsc --noEmit` directly wouldn't validate your route types. Now you can generate types independently and validate them externally:
185-
186-```bash filename="Terminal"
187-# Generate route types first, then validate with TypeScript
188:next typegen && tsc --noEmit
189-
190-# Or in CI workflows for type checking without building
191:next typegen && npm run type-check
192-```
193-
194:The following options are available for the `next typegen` command:
195-
196-| Option        | Description                                                                                  |
197-| ------------- | -------------------------------------------------------------------------------------------- |
198-| `-h, --help`  | Show all available options.                                                                  |
199-| `[directory]` | A directory on which to generate types. If not provided, the current directory will be used. |
200-
201:Output files are written to `<distDir>/types` (typically `.next/types`). `next dev` writes its own types to `.next/dev/types`. When no `next dev` server is running, `next typegen` removes `.next/dev/types` so that types for moved or deleted routes don't fail type checking. `next dev` regenerates them when it starts.
202-
203-```bash filename="Terminal"
204:next typegen
205-# or for a specific app
206:next typegen ./apps/web
207-```
208-
209:Additionally, `next typegen` generates a `next-env.d.ts` file. We recommend adding `next-env.d.ts` to your `.gitignore` file.
210-
211-The `next-env.d.ts` file is included into your `tsconfig.json` file, to make Next.js types available to your project.
212-
213:To ensure `next-env.d.ts` is present before type-checking run `next typegen`. The commands `next dev` and `next build` also generate the `next-env.d.ts` file, but it is often undesirable to run these just to type-check, for example in CI/CD environments.
214-
215:> **Good to know**: `next typegen` loads your Next.js config (`next.config.js`, `next.config.mjs`, or `next.config.ts`) using the production build phase. Ensure any required environment variables and dependencies are available so the config can load correctly.
216-
217-### `next upgrade` options
218-
219-`next upgrade` upgrades your Next.js application to the latest version.
220-
221-The following options are available for the `next upgrade` command:
222-
223-| Option                  | Description                                                                                                                                                                                                                                                                               |
224-| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
225-| `-h, --help`            | Show all available options.                                                                                                                                                                                                                                                               |
226-| `[directory]`           | A directory with the Next.js application to upgrade. If not provided, the current directory will be used.                                                                                                                                                                                 |
227-| `--revision <revision>` | Specify a Next.js version or tag to upgrade to (e.g., `latest`, `canary`, `15.0.0`). Defaults to the release channel you have currently installed.                                                                                                                                        |
--
480:| `v15.5.0` | Add the `next typegen` command                                                  |
  search    median 1.6 ms, p95 35 ms, slowest 40 ms
            220 of 220 searches
            full name            median 1.6 ms, slowest 2.9 ms
            name without ending  median 1.4 ms, slowest 2.3 ms
            old name             median 1.4 ms, slowest 2.9 ms
            company number       median 0.4 ms, slowest 0.9 ms
            first word           median 1.2 ms, slowest 1.7 ms
            common word          median 1.6 ms, slowest 3.0 ms
            half typed           median 1.1 ms, slowest 3.3 ms
            typo                 median 23 ms, slowest 36 ms
            extra words          median 1.6 ms, slowest 3.4 ms
            name in state        median 3.7 ms, slowest 4.9 ms
            not listed           median 34 ms, slowest 40 ms

5,000 companies (1.0 MB of JSON)
  load      197 ms
  memory    4.3 MB for the data, 62 MB for the whole process
  search    median 7.6 ms, p95 186 ms, slowest 257 ms
            220 of 220 searches
            full name            median 7.4 ms, slowest 10 ms
            name without ending  median 7.6 ms, slowest 9.0 ms
            old name             median 6.7 ms, slowest 10 ms
            company number       median 1.8 ms, slowest 3.9 ms
            first word           median 4.7 ms, slowest 7.5 ms
            common word          median 8.9 ms, slowest 11 ms
            half typed           median 5.6 ms, slowest 11 ms
            typo                 median 148 ms, slowest 234 ms
            extra words          median 6.2 ms, slowest 8.6 ms
            name in state        median 21 ms, slowest 27 ms
            not listed           median 183 ms, slowest 257 ms
````

## Claude used a tool: Bash

_2026-12-31T12:56:26.651Z_

```json
{
  "command": "cd \"/d/File Share\"; mkdir -p .github/workflows\ncat > .github/workflows/checks.yml <<'E'\nname: Checks\n\non:\n  push:\n  pull_request:\n\npermissions:\n  contents: read\n\njobs:\n  checks:\n    runs-on: ubuntu-latest\n    timeout-minutes: 10\n    steps:\n      - uses: actions/checkout@v7\n      - uses: actions/setup-node@v7\n        with:\n          # The version in \"engines\", so there is one place to change it.\n          node-version-file: package.json\n          cache: npm\n      - run: npm ci\n      - run: npm run build:data\n      - run: npm test\n      # Writes the Next.js types that a fresh copy doesn't have yet.\n      - run: npx next typegen\n      - run: npm run typecheck\n      - run: npm run build\nE\ncat > next.config.ts <<'E'\nimport type { NextConfig } from \"next\";\n\nconst config: NextConfig = {\n  poweredByHeader: false,\n  headers: () => [\n    {\n      source: \"/:path*\",\n      headers: [\n        { key: \"X-Content-Type-Options\", value: \"nosniff\" },\n        { key: \"Referrer-Policy\", value: \"strict-origin-when-cross-origin\" },\n        { key: \"X-Frame-Options\", value: \"DENY\" },\n        // Nothing here needs a camera, microphone or location. The copy buttons need the clipboard.\n        {\n          key: \"Permissions-Policy\",\n          value: \"camera=(), microphone=(), geolocation=(), clipboard-write=(self)\",\n        },\n      ],\n    },\n  ],\n};\n\nexport default config;\nE\ngrep -n \"headers?\" -A3 node_modules/next/dist/server/config-shared.d.ts | head -6\ngit add -- .github/workflows/checks.yml && git commit -q -m \"Check every push and pull request on GitHub\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\" -- .github/workflows/checks.yml && git show --stat --format=\"%h %s\" HEAD | head -4; git branch --show-current; git push origin HEAD:refs/heads/extras 2>&1 | tail -3; date +%H:%M; tail -28 \"C:\\Users\\polsu\\AppData\\Local\\Temp\\claude\\7b278a13fbe7c968\\f072a273-4657-4155-8c6a-0d4b29e5edde\\tasks\\bc589rcff.output\" | grep -E \"companies|load|search  |memory\"",
  "description": "Add the workflow and headers, push the workflow to extras",
  "timeout": 60000
}
```

## Tool result

_2026-12-31T12:56:38.165Z_

```
1568:    headers?: () => Promise<Header[]> | Header[];
1569-    /**
1570-     * Rewrites allow you to map an incoming request path to a different destination path.
1571-     *
bfa264c Check every push and pull request on GitHub

 .github/workflows/checks.yml | 27 +++++++++++++++++++++++++++
 1 file changed, 27 insertions(+)
final-design
remote: 
To https://github.com/Sudarshan357/company-search.git
 * [new branch]      HEAD -> extras
18:26
10,000 companies (1.9 MB of JSON)
  load      280 ms
  memory    8.8 MB for the data, 74 MB for the whole process
  search    median 12 ms, p95 339 ms, slowest 527 ms
```

## Claude used a tool: Bash

_2026-12-31T12:56:46.526Z_

```json
{
  "command": "cd \"/d/File Share\"; sleep 25; gh run list -b extras -L 3; cat src/components/use-search.ts src/lib/same-name-states.ts src/components/use-same-name-states.ts src/lib/last-search.ts; grep -n \"matched\\|Try again\\|limit\\|All companies\" src/components/results.tsx src/components/search-page.tsx | head -30; cat src/components/all-companies.tsx | head -40; cat src/app/page.tsx; cat src/app/company/\\[number\\]/page.tsx | head -60; stat -c \"%s %n\" companies.csv; grep -rnE \"rate.?limit|sentry|monitor|analytics|429\" src package.json next.config.ts | head; git diff --stat",
  "description": "Check GitHub's run and compare the document with the code",
  "timeout": 60000
}
```

## Tool result

_2026-12-31T12:57:14.334Z_

```
<persisted-output>
Output too large (131.9KB). Full output saved to: C:\Users\polsu\.claude\projects\d--File-Share\f072a273-4657-4155-8c6a-0d4b29e5edde\tool-results\bzcsth6h5.txt

Preview (first 2KB):
in_progress		Check every push and pull request on GitHub	Checks	extras	push	52968604424	29s	2026-12-31T12:56:43Z
"use client";

import { useEffect, useState } from "react";
import type { ErrorResponse, SearchResponse } from "../lib/api/search-response";
import { recallResult, rememberResult } from "../lib/last-search";
import { MAX_QUERY_LENGTH } from "../lib/search/limits";

const TYPING_PAUSE_MS = 200;
const TIMEOUT_MS = 10_000;

export interface SearchInput {
  text: string;
  state: string;
  status: string;
  limit: number;
}

export interface SearchView {
  phase: "idle" | "loading" | "done" | "error" | "too_long";
  /** Kept while the next search loads, so the page does not flicker. */
  data: SearchResponse | null;
  errorMessage: string | null;
}

const IDLE: SearchView = { phase: "idle", data: null, errorMessage: null };

function toApiParams(query: string, state: string, status: string, limit: number): string {
  const params = new URLSearchParams({ limit: String(limit) });
  if (query) params.set("q", query);
  if (state) params.set("state", state);
  if (status) params.set("status", status);
  return params.toString();
}

export function useSearch({ text, state, status, limit }: SearchInput) {
  const query = text.trim();
  const apiParams = toApiParams(query, state, status, limit);
  const nothingAsked = !query && !state && !status;
  const [view, setView] = useState<SearchView>(() => {
    const data = recallResult(apiParams);
    return data ? { phase: "done", data, errorMessage: null } : IDLE;
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (nothingAsked) return setView(IDLE);
    if (query.length > MAX_QUERY_LENGTH) return setView({ ...IDLE, phase: "too_long" });

    const remembered = recallResult(apiParams);
    if (remembered) return setView({ phase: "done", data: remembered, errorMessage: null });

    const abort = new AbortController();
    let timeout: ReturnType<typeof setTimeout> | undefined;
...
</persisted-output>
```

## Claude used a tool: Bash

_2026-12-31T12:57:17.752Z_

```json
{
  "command": "O=$(cygpath 'C:\\Users\\polsu\\.claude\\projects\\d--File-Share\\f072a273-4657-4155-8c6a-0d4b29e5edde\\tool-results\\bzcsth6h5.txt'); sed -n 45,330p \"$O\" | cut -c1-220 | head -c 14000; echo; echo =====; tail -25 \"$O\" | cut -c1-200; cd \"/d/File Share\"; gh run list -b extras -L 2; tail -16 \"C:\\Users\\polsu\\AppData\\Local\\Temp\\claude\\7b278a13fbe7c968\\f072a273-4657-4155-8c6a-0d4b29e5edde\\tasks\\bc589rcff.output\"",
  "description": "Read the rest of the code and check both runs",
  "timeout": 30000
}
```

## Tool result

_2026-12-31T12:57:19.759Z_

```
  useEffect(() => {
    if (nothingAsked) return setView(IDLE);
    if (query.length > MAX_QUERY_LENGTH) return setView({ ...IDLE, phase: "too_long" });

    const remembered = recallResult(apiParams);
    if (remembered) return setView({ phase: "done", data: remembered, errorMessage: null });

    const abort = new AbortController();
    let timeout: ReturnType<typeof setTimeout> | undefined;
    setView((v) => ({ phase: "loading", data: v.data, errorMessage: null }));

    async function run() {
      let timedOut = false;
      timeout = setTimeout(() => {
        timedOut = true;
        abort.abort();
      }, TIMEOUT_MS);
      try {
        const response = await fetch(`/api/search?${apiParams}`, { signal: abort.signal });
        const body = (await response.json()) as SearchResponse | ErrorResponse;
        if (abort.signal.aborted) return;
        if ("error" in body) return setView({ ...IDLE, phase: "error", errorMessage: body.error.message });
        rememberResult(apiParams, body);
        setView({ phase: "done", data: body, errorMessage: null });
      } catch {
        // Aborted because a newer search replaced this one: nothing to report.
        if (abort.signal.aborted && !timedOut) return;
        setView({
          ...IDLE,
          phase: "error",
          errorMessage: navigator.onLine
            ? "The search didn’t go through. Please try again."
            : "You seem to be offline. Check your connection and try again.",
        });
      } finally {
        clearTimeout(timeout);
      }
    }

    const pause = setTimeout(run, TYPING_PAUSE_MS);
    return () => {
      clearTimeout(pause);
      clearTimeout(timeout);
      abort.abort();
    };
  }, [query, nothingAsked, apiParams, attempt]);

  return { view, retry: () => setAttempt((n) => n + 1) };
}
import type { SearchResponse } from "./api/search-response";
import type { State } from "./companies/types";

export interface StateCount {
  state: State;
  count: number;
}

/** Fewer than this are easy to compare without help. */
const ENOUGH_TO_CHOOSE = 3;

/**
 * Where the companies are that share exactly the name that was typed. Empty when fewer than three
 * do, or when a state was typed too: that already puts its companies first.
 */
export function sameNameStates({ matches, stateInText }: SearchResponse): StateCount[] {
  const first = matches[0];
  if (!first || stateInText) return [];
  const { type } = first.reason;
  if (type !== "exact_name" && type !== "name_without_legal_form") return [];
  const holders = matches.filter((m) => m.reason.type === type).map((m) => m.company);
  // Typed without its ending, "Blue Peak" can stand for a Limited and a Private Limited.
  if (holders.length < ENOUGH_TO_CHOOSE || holders.some((c) => c.name !== first.company.name)) return [];

  const counts = new Map<State, number>();
  for (const { state } of holders) counts.set(state, (counts.get(state) ?? 0) + 1);
  return [...counts].map(([state, count]) => ({ state, count })).sort((a, b) => (a.state < b.state ? -1 : 1));
}
import { useEffect, useMemo, useState } from "react";
import type { ErrorResponse, SearchResponse } from "../lib/api/search-response";
import { sameNameStates, type StateCount } from "../lib/same-name-states";
import type { SearchView } from "./use-search";

const NONE: StateCount[] = [];

/**
 * The states to choose from, counted without the State filter, so they all stay there after one is
 * picked. A link that arrives with a state already picked needs one more ordinary search for that.
 */
export function useSameNameStates({ phase, data }: SearchView, state: string, status: string): StateCount[] {
  const [known, setKnown] = useState<{ query: string; status: string; states: StateCount[] } | null>(null);
  const query = data?.query ?? "";
  const counted = useMemo(
    () => (phase === "done" && data && !state ? sameNameStates(data) : null),
    [phase, data, state],
  );
  const isKnown = known?.query === query && known.status === status;

  useEffect(() => {
    if (phase !== "done" || !query) return;
    if (counted) return setKnown({ query, status, states: counted });
    if (isKnown) return;
    const abort = new AbortController();
    const params = new URLSearchParams({ q: query, ...(status && { status }) });
    fetch(`/api/search?${params}`, { signal: abort.signal })
      .then((response) => response.json() as Promise<SearchResponse | ErrorResponse>)
      .then((body) => "error" in body || setKnown({ query, status, states: sameNameStates(body) }))
      .catch(() => {}); // The buttons are extra. The State filter does the same.
    return () => abort.abort();
  }, [phase, query, status, counted, isKnown]);

  return counted ?? (known?.query === query ? known.states : NONE);
}
import type { SearchResponse } from "./api/search-response";

/**
 * Remembers the last search in this tab, so going back from a company shows the
 * same results at once and the browser can return to the same scroll position.
 */
interface LastResult {
  apiParams: string;
  data: SearchResponse;
}

let lastResult: LastResult | null = null;
let lastLimit: { pageParams: string; limit: number } | null = null;
const STORAGE_KEY = "last-search";

export const rememberResult = (apiParams: string, data: SearchResponse) => {
  lastResult = { apiParams, data };
};
export const recallResult = (apiParams: string) =>
  lastResult?.apiParams === apiParams ? lastResult.data : null;

export const rememberLimit = (pageParams: string, limit: number) => {
  lastLimit = { pageParams, limit };
};
export const recallLimit = (pageParams: string) =>
  lastLimit?.pageParams === pageParams ? lastLimit.limit : null;

/** The address part survives a reload. Storage can be blocked, which is fine. */
export function rememberPageParams(pageParams: string) {
  try {
    sessionStorage.setItem(STORAGE_KEY, pageParams);
  } catch {}
}
export function recallPageParams(): string {
  try {
    return sessionStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function toPageParams(search: { text: string; state: string; status: string }): string {
  const params = new URLSearchParams();
  if (search.text.trim()) params.set("q", search.text.trim());
  if (search.state) params.set("state", search.state);
  if (search.status) params.set("status", search.status);
  return params.toString();
}
src/components/results.tsx:5:import { matchedWords } from "../lib/highlight";
src/components/results.tsx:66:      matchedWords: isNameMatch ? matchedWords(typedNames, company.name) : [],
src/components/results.tsx:150:function NoMatch({ data, limit, companies, onClear, onLimit, onExample }: ResultsProps) {
src/components/results.tsx:152:  const showAll = limit > PAGE_SIZE;
src/components/results.tsx:187:  limit: number;
src/components/results.tsx:193:  onLimit: (limit: number) => void;
src/components/results.tsx:200:  const { data, limit, hasFilters, onClear, onLimit, onState, stateButtons } = props;
src/components/results.tsx:276:      <ShowMore shown={data.matches.length} total={data.total} onMore={() => onLimit(limit + MORE_STEP)} />
src/components/search-page.tsx:7:import { MAX_QUERY_LENGTH } from "../lib/search/limits";
src/components/search-page.tsx:67:  const [limit, setLimit] = useState(() => recallLimit(pageParams) ?? PAGE_SIZE);
src/components/search-page.tsx:71:  const { view, retry } = useSearch({ text, state, status, limit });
src/components/search-page.tsx:86:    if (pageParams) rememberLimit(pageParams, limit);
src/components/search-page.tsx:87:  }, [pageParams, limit]);
src/components/search-page.tsx:290:                Try again
src/components/search-page.tsx:300:              limit={limit}
"use client";

import { useState } from "react";
import { aToZ } from "../lib/companies/a-to-z";
import type { Company } from "../lib/companies/types";
import { CompanyList } from "./company-list";

const MORE_STEP = 40;

// Kept outside the page, so coming back from a company shows the same rows at once.
let everything: Company[] | null = null;
let lastShown = 0;

/** A separate file that only downloads when someone asks for more. */
async function loadEverything(): Promise<Company[]> {
  everything ??= aToZ((await import("../data/companies.json")).default as Company[]);
  return everything;
}

/** Every company from A to Z. The page arrives with the first few. */
export function AllCompanies({ first, total }: { first: Company[]; total: number }) {
  const [shown, setShown] = useState(everything ? lastShown : first.length);
  const [phase, setPhase] = useState<"ready" | "loading" | "failed">("ready");
  const companies = everything ? everything.slice(0, shown) : first;

  async function showMore() {
    setPhase("loading");
    try {
      await loadEverything();
      lastShown = Math.min(total, shown + MORE_STEP);
      setShown(lastShown);
      setPhase("ready");
    } catch {
      setPhase("failed");
    }
  }

  return (
    <CompanyList
      companies={companies.map((company) => ({ company, viaOldName: false }))}
import { Opening } from "../components/opening";
import { SearchPage } from "../components/search-page";
import { getFirstCompanies, getStats } from "../lib/companies/service";

// Rendered per request, so a shared search link arrives with its text and filters filled in.
export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, unknown>> }) {
  // Anything in the address means a shared link, which should show its results at once.
  const isPlainHome = Object.keys(await searchParams).length === 0;
  return (
    <>
      {isPlainHome && <Opening />}
      <SearchPage {...getStats()} first={getFirstCompanies(8)} />
    </>
  );
}
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackToSearch } from "../../../components/back-to-search";
import { CompanyList } from "../../../components/company-list";
import { CompanyNumber } from "../../../components/company-number";
import { CopyButton } from "../../../components/copy-button";
import { pageWidth, titleStyle } from "../../../components/page-top";
import { StatusLabel } from "../../../components/status-label";
import { getAllCompanies, getCompany, getRelated } from "../../../lib/companies/service";
import type { Company, Status } from "../../../lib/companies/types";
import { formatCapital, formatDate, formatRupees } from "../../../lib/format";

/** What a status means, for people who don't meet these words every day. */
const STATUS_MEANING: Record<Status, string | null> = {
  Active: null,
  Amalgamated: "This company has merged into another company.",
  "Strike Off": "This company has been removed from the register.",
  "Under Liquidation": "This company is being closed and its assets sold to pay its debts.",
};

interface Props {
  params: Promise<{ number: string }>;
}

/** Every company page is built ahead of time. */
export const generateStaticParams = () => getAllCompanies().map((c) => ({ number: c.companyNumber }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const company = getCompany((await params).number);
  if (!company) return { title: "Company not found" };
  return {
    title: `${company.name}, ${company.state}`,
    description: `${company.companyNumber}. ${company.status}. Incorporated ${formatDate(company.incorporated)} in ${company.state}.`,
  };
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-card border border-line px-4 py-3 md:px-6 md:py-4">
      <dt className="text-muted">{label}</dt>
      <dd className="text-lg font-semibold md:text-xl">{children}</dd>
    </div>
  );
}

function OldNameNotice({ oldName, holders }: { oldName: string; holders: Company[] }) {
  return (
    <section className="mt-6 rounded-card bg-warning px-4 py-4 text-on-warning md:px-6">
      <h2 className="text-lg font-semibold">
        {holders.length === 1
          ? "This company’s old name now belongs to another company"
          : `This company’s old name now belongs to ${holders.length} other companies`}

=====
    <div className="rounded-card border border-line px-4 py-3 md:px-6 md:py-4">
      <dt className="text-muted">{label}</dt>
      <dd className="text-lg font-semibold md:text-xl">{children}</dd>
    </div>
  );
}

function OldNameNotice({ oldName, holders }: { oldName: string; holders: Company[] }) {
  return (
    <section className="mt-6 rounded-card bg-warning px-4 py-4 text-on-warning md:px-6">
      <h2 className="text-lg font-semibold">
        {holders.length === 1
          ? "This company’s old name now belongs to another company"
          : `This company’s old name now belongs to ${holders.length} other companies`}
      </h2>
      <p className="mt-0.5">
        It used to be called {oldName}. If that is the name you were given, check which one you need:
      </p>
      <ul className="mt-1">
        {holders.map((c) => (
          <li key={c.companyNumber}>
61117 companies.csv
src/data/companies.json:1:[{"companyNumber":"U63241UP2023PTC100000","name":"Chandika Textiles Private Limited","oldName":null,"state":"Uttar Pradesh","incorporated":"2023-07-22","status":"Strike Off",
 next.config.ts | 15 +++++++++++++++
 1 file changed, 15 insertions(+)
in_progress		Check every push and pull request on GitHub	Checks	extras	push	52968604424	36s	2026-12-31T12:56:43Z
20,000 companies (3.8 MB of JSON)
  load      593 ms
  memory    17 MB for the data, 99 MB for the whole process
  search    median 22 ms, p95 664 ms, slowest 837 ms
            220 of 220 searches
            full name            median 21 ms, slowest 30 ms
            name without ending  median 21 ms, slowest 31 ms
            old name             median 20 ms, slowest 30 ms
            company number       median 4.3 ms, slowest 9.3 ms
            first word           median 17 ms, slowest 26 ms
            common word          median 30 ms, slowest 47 ms
            half typed           median 17 ms, slowest 25 ms
            typo                 median 388 ms, slowest 788 ms
            extra words          median 21 ms, slowest 28 ms
            name in state        median 62 ms, slowest 100 ms
            not listed           median 639 ms, slowest 837 ms
```

## Automatic summary (added by Claude Code)

_2026-12-31T12:57:55.091Z_

This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<system-reminder>
<tools-used-before-summary>Bash, Grep, ListAgents, PowerShell, Read, TaskStop, ToolSearch</tools-used-before-summary>
</system-reminder>
Summary:
## 1. Primary Request and Intent

**Current (latest) request, received ~18:24 IST on 2026-12-31, budget 35 minutes (so stop by about 18:59 IST).** Verbatim:

> Another chat may be working on the frontend in this same folder. Stay on the branch that's checked out. If it's main, create a branch called "extras". Never stash, reset, restore, rebase, merge or touch the port 3000 server. Commit only your own files, by name. Don't edit components, styles or search code. Push only "extras".
>
> No changes to search results, ranking, API or design. You have 35 minutes. One commit each:
>
> 1. SCALE: we already have "npm run scale". Don't write a new one. Run it again with today's search code and update ARCHITECTURE.md with the new numbers, date, machine and Node version, even if they're worse.
> 2. CHECKS: add one GitHub Actions workflow for every push and pull request: npm ci, data build, tests, typecheck and production build, with the project's Node version. Don't run the scale test there. Confirm it passes on GitHub.
> 3. HEADERS: in the Next.js config, add X-Content-Type-Options, Referrer-Policy, X-Frame-Options and a small Permissions-Policy that still allows copying to the clipboard. No Content-Security-Policy.
> 4. ARCHITECTURE.md: correct anything that no longer matches the code. Add to known limits: no request limit and no error alerts, if that's true. Add an empty "Decisions" table: What we chose, What we rejected, Why, When we'd change it.
>
> Don't run the build in this folder; the GitHub check does that. Show me the results and stop. Don't merge.

Earlier requests in this session (all finished): first-word spelling correction; doc updates; strict-tester report; five search fixes; final browser checks of the frontend; the C→D data move (which was rolled back).

## 2. Key Technical Concepts
- Next.js 16.5.3 (App Router; docs in `node_modules/next/dist/docs/`, must be read before writing Next code per AGENTS.md), TypeScript 7, vitest 5, tsx, Tailwind 4, Node "24.x" in `engines` (local v24.14.0). Windows 11, AMD Ryzen 5 6600H, laptop on mains (BatteryStatus 2).
- Repo `https://github.com/Sudarshan357/company-search.git` (private, default branch `main`); `gh` is logged in as Sudarshan357 with `workflow` scope.
- `main` already contains a merge of `final-design` (2d21d7a). Memory note says main is frozen: never commit to, merge into or push main without asking.
- Commit messages end with `Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>`; commit by file name only (`git commit -m "..." -- files`).
- Style: plain, short English; ARCHITECTURE.md is for readers of the project.

## 3. Files and Code Sections
- **`.github/workflows/checks.yml`** (created, committed as `bfa264c`, pushed): on `push` and `pull_request`; `permissions: contents: read`; ubuntu-latest, 10-minute timeout; `actions/checkout@v7`, `actions/setup-node@v7` with `node-version-file: package.json` and `cache: npm`; then `npm ci`, `npm run build:data`, `npm test`, `npx next typegen` (writes the git-ignored `next-env.d.ts`/types), `npm run typecheck`, `npm run build`.
- **`next.config.ts`** (edited, NOT yet committed): `headers: () => [{ source: "/:path*", headers: [...] }]` with `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), clipboard-write=(self)`; `poweredByHeader: false` kept. No CSP.
- **`ARCHITECTURE.md`** (not yet edited for this request). Section "How far this design goes" holds: the size table (600; 5,000; 10,000; 20,000; 40,000; 100,000: load, memory for data, whole process, median, p95, slowest), the line "Measured on 31 December 2026 on a laptop (Ryzen 5 6600H, Node 24), with 220 searches per size: 20 each of 11 kinds…", "It gets too slow somewhere above 7,000 companies. At 7,000, 95% … within 183 ms; by 10,000 that is 275 ms, and at 40,000 it is about a second", "only two kinds of search are slow", a table of medians by kind at 100,000 (company number, full name, name with "in" and state, misspelt, not listed), "474,485 words … only 4,207 different ones". Other claims to re-check: "a typical search about 1 ms" (median at 600 is now 1.6 ms) and "less than 1 MB" in "Why there is no database"; "Both go through the second, spelling pass" (unlisted/misspelt names now also go through joined-word splitting, first-word and sound correction, and a re-search of the corrected name).
- **`scale/run.ts`, `scale/measure-one.ts`**: existing script, not changed. `npm run scale -- sizes`.
- **`src/components/use-search.ts`** checked: 200 ms typing pause, 10 s timeout, aborts older requests, remembers the last result (`src/lib/last-search.ts`): matches the document.
- `src/proxy.ts`: redirects lower-case company links to upper case (308).
- Full output of the code-vs-document comparison is saved at `C:\Users\polsu\.claude\projects\d--File-Share\f072a273-4657-4155-8c6a-0d4b29e5edde\tool-results\bzcsth6h5.txt` (only the first 2 KB was seen; it contains use-search, same-name-states, page files, companies.csv size, and the grep for rate limit/sentry/monitoring/analytics/429).

## 4. Errors and fixes
- **Misread "Shift all data to D":** I moved the user's Downloads and Videos (10.28 GB) to D. User: "i told use just shift the data ou added in C drive now to D Drive not the whoole C drive to D , Roll back all and just keep claude , project files in D". Rolled back: all 56,620 files and 5,953 folders verified back on C by content hash and date. Lesson: take scope narrowly and ask before touching personal files.
- `rm -rf "D:\Moved from C"` was denied by a built-in safety check. Not worked around; the folder (duplicates plus two copy logs) is left for the user to delete.
- First robocopy ran before its destination existed and copied nothing; caught by the verify step before anything was removed.
- `python - <<E` heredocs hang on this machine: don't use them; use node.
- Running too many heavy jobs at once caused timeouts and "Resource temporarily unavailable"; keep load low, especially while scale runs.

## 5. Problem Solving
- The checked-out branch is `final-design`, not main, but only "extras" may be pushed. Resolution: stay on `final-design`, commit there, and push with `git push origin HEAD:refs/heads/extras` (never push final-design or main).
- Port 3000 is a finished `next start` server (PID seen earlier), so editing `next.config.ts` doesn't affect it. Don't touch it.
- To check the headers on a real server and that the copy buttons still work, the plan is a separate copy of the commit on D (e.g. under `D:\Claude files\`), built and started there on another port such as 3457, only after the scale test ends. C has only about 4.3 GB free, so don't put copies on C. Optionally add a small `tests/headers.test.ts`.

**Checks run in this session and results**
- Search work: final state 557/557 tests passed, typecheck clean; quality report identical apart from the known failure "Manthan Logistics, Telangana branch"; AI-written 69/69; old-vs-new on 3,259 + 2,261 + 69 searches: only fix 3 changed anything (821 differ, 64 in order only, none lost companies).
- Frontend checks on commit `29d7d62` in a separate copy: build, typecheck and 557 tests passed; the five searches and five features correct on phone and laptop; older browser checks 1,160 passed, 22 failed (8 = company numbers under 16px at 360px, probably fixed by `3fb2942`; 2 = no focus ring found on the search box; 1 = phone opening 1.48 s vs 1.2 s limit; 11 others, at least 3 stale selectors); four were cut off by time and one (`ui6`) gave no result. Already reported to the user.
- Scale (this request, in progress), machine CPU at 38% load when it began:
  - 600: median 1.6 ms, p95 35 ms, slowest 40 ms (typo median 23 ms, not listed 34 ms)
  - 5,000: load 197 ms, 4.3 MB data, 62 MB process, median 7.6, p95 186, slowest 257 ms
  - A later size also finished: 10,000: load 280 ms, 8.8 MB, 74 MB, median 12, p95 339, slowest 527 ms. 7,000 is in the output file; 20,000, 40,000 and 100,000 were still to come.
- GitHub run 52968604424 on `extras` for `bfa264c`: still `in_progress` when last looked at; result not yet confirmed.

**Things changed that I did not create:** none outstanding in the project beyond `next.config.ts` (as asked). User's Downloads/Videos were moved and fully restored.

## 6. All user messages
1. Spelling-correction task ("vasunmdr", "chsdik") with shared-folder rules: "Stay on the current branch. Never use git switch, checkout, stash, reset, restore, clean, rebase, merge, pull or push."; edit only search files, tests, quality, ARCHITECTURE.md; "Never use "git add ." or "git add -A" or "commit -a""; "Don't start, stop or restart the server on port 3000, and don't run npm run build"; "If the fix needs a frontend change, stop and tell me."
2. Accepted 37 for "vasunmdr" and the 2-mistake limit; two document changes plus a "Two-step search" section.
3. Yes to changing the sentence to "The page never shows them as an exact match."; "No more work in this chat."
4. Strict tester, report only.
5. Fix 1, 2, 3, 5 and 6 only, one commit each, same rules; stop at 6:00 pm.
6. "The search chat is finished and closed…" — finish/report the frontend items, run all checks, show screenshots, "Don't merge yet."
7. "Shift all data to D , Free up the C Drive"
8. "[Request interrupted by user] i told use just shift the data ou added in C drive now to D Drive not the whoole C drive to D , Roll back all and just keep claude , project files in D"
9. The current request, quoted in full in section 1.

System-level reminders that keep applying: make slow commands finish sooner by splitting and parallelising without overloading the machine; still run every check; look at contents before deleting anything I didn't create and ask first; keep the user's email and personal details private.

## 7. Pending Tasks
1. SCALE: wait for the run to finish (background task `bc589rcff`), update ARCHITECTURE.md's numbers, commit on its own.
2. CHECKS: confirm the GitHub run passes; fix the workflow if it doesn't.
3. HEADERS: commit `next.config.ts` on its own (with a test file if added), push to `extras`, and verify the headers and clipboard on a separate copy.
4. ARCHITECTURE.md: separate commit correcting anything outdated, adding "no request limit and no error alerts" to known limits if true (package.json has no such dependency and the API route only does `console.error`; check the saved grep output), a mention of the GitHub checks/headers if useful, and an empty "Decisions" table with columns What we chose | What we rejected | Why | When we'd change it.
5. Push only `extras`, confirm the final GitHub run passes, show results, stop. Don't merge.

## 8. Current Work
The scale test is running in the background with `npm run scale -- 600 5000 7000 10000 20000 40000 100000`; output file: `C:\Users\polsu\AppData\Local\Temp\claude\7b278a13fbe7c968\f072a273-4657-4155-8c6a-0d4b29e5edde\tasks\bc589rcff.output`. A notification will arrive when it ends. The workflow commit `bfa264c` is on local `final-design` (on top of `3fb2942`) and pushed to `origin/extras`. `next.config.ts` is edited but uncommitted. I was checking the GitHub run and comparing ARCHITECTURE.md with the code when the summary was requested, at about 18:28 IST.

## 9. Optional Next Step
Check `gh run list -b extras` for the workflow result, then commit `next.config.ts` alone ("in the Next.js config, add X-Content-Type-Options, Referrer-Policy, X-Frame-Options and a small Permissions-Policy that still allows copying to the clipboard"). When the scale run ends, update ARCHITECTURE.md "with the new numbers, date, machine and Node version, even if they're worse" and commit; then make the separate document commit, push `HEAD:refs/heads/extras`, confirm GitHub passes, "Show me the results and stop. Don't merge."

If you need specific details from before compaction (like exact code snippets, error messages, or content you generated), read the full transcript at: C:\Users\polsu\.claude\projects\d--File-Share\f072a273-4657-4155-8c6a-0d4b29e5edde.jsonl
Continue the conversation from where it left off without asking the user any further questions. Resume directly — do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.

The messages after this summary are the most recent messages from before compaction, kept verbatim. The summary was written without seeing them, so something it says has not happened yet may already have happened in them.

## Claude

_2026-12-31T12:57:58.159Z_

The scale run is at 20,000 with two sizes left. In the meantime I'll commit the headers and read the document in full.

## Claude used a tool: Bash

_2026-12-31T12:58:00.136Z_

```json
{
  "command": "cd \"/d/File Share\"; git branch --show-current; date +%T; git diff next.config.ts; git commit -m \"Send basic security headers with every page\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\" -- next.config.ts; git status --short; grep -rnE \"clipboard|execCommand|navigator.share\" src | cut -c1-160; grep -rniE \"rate.?limit|sentry|monitor|analytics|\\b429\\b|console\\.error\" src package.json | cut -c1-160; ls; ls scale tests src/lib/search src/components .github/workflows",
  "description": "Commit the headers and look for limits, alerts and clipboard use"
}
```

## Claude used a tool: Read

_2026-12-31T12:58:00.431Z_

```json
{
  "file_path": "d:\\File Share\\ARCHITECTURE.md"
}
```

## Tool result

_2026-12-31T12:58:03.377Z_

```
final-design
18:28:02
diff --git a/next.config.ts b/next.config.ts
index 766cd0e..587d96d 100644
--- a/next.config.ts
+++ b/next.config.ts
@@ -2,6 +2,21 @@ import type { NextConfig } from "next";
 
 const config: NextConfig = {
   poweredByHeader: false,
+  headers: () => [
+    {
+      source: "/:path*",
+      headers: [
+        { key: "X-Content-Type-Options", value: "nosniff" },
+        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
+        { key: "X-Frame-Options", value: "DENY" },
+        // Nothing here needs a camera, microphone or location. The copy buttons need the clipboard.
+        {
+          key: "Permissions-Policy",
+          value: "camera=(), microphone=(), geolocation=(), clipboard-write=(self)",
+        },
+      ],
+    },
+  ],
 };
 
 export default config;
[final-design 0fb9ffb] Send basic security headers with every page
 1 file changed, 15 insertions(+)
src/lib/copy.ts:1:/** Puts text on the clipboard. False means it did not work, so nothing may claim it did. */
src/lib/copy.ts:4:    await navigator.clipboard.writeText(text);
src/lib/copy.ts:7:    // No clipboard API outside https, or permission was refused. Try the old way.
src/lib/copy.ts:21:    return document.execCommand("copy");
src/app/api/search/route.ts:26:    console.error("Search failed", error);
AGENTS.md
ARCHITECTURE.md
PS.md
README.md
companies.csv
company-search-final-design.html
company-search-light-theme.html
next-env.d.ts
next.config.ts
node_modules
package-lock.json
package.json
postcss.config.mjs
public
quality
scale
screenshots
scripts
src
tests
tsconfig.json
tsconfig.tsbuildinfo
.github/workflows:
checks.yml

scale:
fake-companies.ts
measure-one.ts
run.ts

src/components:
all-companies.tsx
back-to-home.tsx
back-to-search.tsx
bar-glow.tsx
button-style.ts
company-list.tsx
company-number.tsx
copy-button.tsx
copy-number-button.tsx
dark-mode-button.tsx
examples.tsx
filter.tsx
hero-picture.tsx
home-start.tsx
message.tsx
not-found-search.tsx
opening.tsx
page-top.tsx
results.tsx
saved-theme.tsx
search-help.tsx
search-page.tsx
state-buttons.tsx
status-label.tsx
use-same-name-states.ts
use-search.ts

src/lib/search:
correct-first-word.ts
distance.ts
extra-words.ts
extract-numbers.ts
index.ts
limits.ts
match-words.ts
name-mentions.ts
normalize.ts
related.ts
repeated-letters.ts
split-words.ts

tests:
address-words.test.ts
api.test.ts
copy-button.test.ts
correct-first-word.test.ts
highlight.test.ts
joined-words.test.ts
legal-slips.test.ts
notice.test.ts
parse-csv.test.ts
pasted-text.test.ts
proxy.test.ts
quality-fixes.test.ts
real-typing.test.ts
related.test.ts
same-name-states.test.ts
search-fixes.test.ts
search-help.test.ts
search.test.ts
single-letter.test.ts
spelling.test.ts
state-first.test.ts
theme.test.ts
```

## Tool result

_2026-12-31T12:58:03.506Z_

````
1	# Architecture
2	
3	A Next.js app with one search page, one search API, a page for each company and a list of all of them. The data is checked at build time and held in memory.
4	
5	```
6	companies.csv
7	   │  build: check every row, stop on any error
8	   ▼
9	companies.json ──► search module ──► /api/search ──► search page
10	              └──► 600 company pages and the full list, built ahead of time
11	```
12	
13	## One search, from start to finish
14	
15	Someone types **"kaveria trading"** and picks **Karnataka**.
16	
17	1. **Page** ([search-page.tsx](src/components/search-page.tsx), [use-search.ts](src/components/use-search.ts)). It waits for a 200 ms pause in typing, cancels any older request, and calls `/api/search?q=kaveria+trading&state=Karnataka`. The same search goes into the page address, so reload, back and sharing work.
18	2. **API** ([route.ts](src/app/api/search/route.ts), [search-request.ts](src/lib/api/search-request.ts)). It checks the input: some text or a filter, at most 150 characters, and a state and status from the known lists. Bad input gets a 400 with a readable message. There is no search logic here.
19	3. **Clean the text** ([extract-numbers.ts](src/lib/search/extract-numbers.ts), [normalize.ts](src/lib/search/normalize.ts)). A company number anywhere in the text would be pulled out and looked up; there is none here. Letters become lower case, punctuation goes, "Pvt Ltd" becomes "private limited", and that ending is separated from the name.
20	4. **Match** ([search/index.ts](src/lib/search/index.ts)). The text is compared with every company's number, name and old name. No name fits "kaveria trading" as typed, so a second pass allows small spelling mistakes: one letter in words of five to seven letters, two in longer ones, none in shorter ones. "kaveria" is one letter from "kaveriya", so six companies match.
21	5. **Rank.** Matches are sorted by reason, and each keeps its reason: here, `misspelling`. Ties go by name, state and date, never by which company looks better.
22	6. **Filter.** Karnataka leaves two companies. The other four are counted, not forgotten.
23	7. **Page.** Every match corrects to the same words, so it says "Showing results for **Kaveriya** Trading", lists the two companies, and adds "Your filters are hiding 4 matches".
24	
25	Opening one goes to `/company/<number>`. [related.ts](src/lib/search/related.ts) finds companies with the same or a similar name, and warns if the company's old name now belongs to someone else.
26	
27	**When step 4 finds nothing as typed,** the search tries again in a fixed order and says what it changed. It leaves out a state, status, year or words like "The" ([extra-words.ts](src/lib/search/extra-words.ts)), then forgives spelling, then reads a first word such as "Delhi" as a state, then shortens repeated letters. If there is still nothing, or only close spellings, it splits joined words such as "vasundraelect" ([split-words.ts](src/lib/search/split-words.ts)). Every part must then be in the name found, or be a full state name. Last of all, it corrects the first word if one company's first word is clearly the closest, so "vasunmdr" finds Vasundhra, or if one clearly sounds the same, so "yasodip agro" finds Yashodeep Agro ([correct-first-word.ts](src/lib/search/correct-first-word.ts)).
28	
29	## Two-step search
30	
31	**Step 1: real matches.** The search first looks for names that fit without changing any spelling. They are listed in a fixed order: exact name, the same name without its ending, the same name with a different ending, the same for old names, then names that only contain the words. If anything is found, the search stops there, so a guess is never mixed in with real matches. Extra words such as "The" may be left out in this step. If a state or year was typed, its companies move to the top.
32	
33	**Step 2: guesses.** Only when step 1 finds nothing does the search forgive spelling and missing spaces, in the order described above. Everything found this way is marked `misspelling`, however well it fits after the correction. When every result corrects to the same words, the page shows what the right spelling would show, in the same order.
34	
35	A company number follows the same idea: the number as typed first, then the closest number with at most two mistakes.
36	
37	**Why it is automatic.** Someone who mistypes a name should not have to notice the mistake, or press "Did you mean", to see the company. It is safe because it only happens when the other choice is an empty page, and because the page says so.
38	
39	**How the page tells the user:**
40	
41	| What happened | What the page says |
42	|---|---|
43	| Every result corrects to the same words | "Showing results for **Vasundhra**", with the corrected words in bold, then: No company matches "vasunmdr" as typed |
44	| The results correct to different names, as with `kaveria t` | "No exact match, showing close spellings" |
45	| The company number was close | "No company has this number, showing the closest one" |
46	| The filters hide every result | "Nothing matches with these filters", and how many are hidden |
47	| Step 2 finds nothing either | "No company matches" what was typed, sometimes with "Closest names (not a match)" |
48	
49	Corrected names are listed under the heading "Close spelling", never "Exact name".
50	
51	## What could go wrong
52	
53	| Problem | What handles it |
54	|---|---|
55	| Bad data | The build stops and lists every bad row by line number |
56	| A slow answer arrives after a newer search | Older requests are cancelled |
57	| The API fails or the phone is offline | A clear message and "Try again" |
58	| A pasted name and number disagree | A warning, with both sides shown |
59	| A weak guess looks like a match | Suggestions are a separate field in the API, with their own label and style |
60	| A mistyped company link | A 404 page with a search box, already filled in |
61	| Copying is blocked | The button never shows a tick, and says how to copy by hand |
62	
63	## How good the search is
64	
65	`npm run quality` runs searches with known right answers and lists every failure. The answers come from the CSV, not from what the search shows.
66	
67	| Searches | Right one first, before | After |
68	|---|---|---|
69	| Hand-written (17) | 12 (70.5%) | 16 (94.1%) |
70	| Generated from the list (2,244) | 2,230 (99.3%) | 2,244 (100%) |
71	| All failures | 19 | 1 |
72	
73	Three fixes made the difference: "in" before a state ("Foods in Delhi") was read as the start of "India", a year did not put its companies first, and "textile companies in Kerala" found nothing. One of them exposed a gap in the report itself, which had accepted wrong companies when the right one was missing. Counted the stricter way used today, the old search had 44 failures, not 19.
74	
75	The one failure left is "Manthan Logistics, Telangana branch".
76	
77	**How much to trust this.** The generated searches are made from the same list and test what I thought of, so 100% there does not mean real people always succeed. The hand-written ones are better evidence, but there are only 17. A third group of 69 searches was written by an AI. They all pass, and are counted apart because no real person typed them.
78	
79	The saved reports are in [quality/](quality): `before.txt`, `before-stricter.txt` and `after.txt`.
80	
81	## How far this design goes
82	
83	Every search checks every company, so the work grows with the list. `npm run scale` measures it with made-up companies in the same proportions as the real list. They go to a temporary folder and are deleted.
84	
85	| Companies | Load | Memory for the data | Whole process | Median search | 95% finish within | Slowest |
86	|---|---|---|---|---|---|---|
87	| 600 | 23 ms | 0.3 MB | 54 MB | 0.8 ms | 16 ms | 23 ms |
88	| 5,000 | 125 ms | 4.3 MB | 62 MB | 4.9 ms | 139 ms | 170 ms |
89	| 10,000 | 209 ms | 8.5 MB | 76 MB | 9.3 ms | 275 ms | 365 ms |
90	| 20,000 | 510 ms | 17 MB | 101 MB | 18 ms | 548 ms | 640 ms |
91	| 40,000 | 895 ms | 34 MB | 127 MB | 33 ms | 1,032 ms | 1,340 ms |
92	| 100,000 | 2,180 ms | 85 MB | 230 MB | 77 ms | **2,140 ms** | 3,147 ms |
93	
94	Measured on 31 December 2026 on a laptop (Ryzen 5 6600H, Node 24), with 220 searches per size: 20 each of 11 kinds. This is the search alone, without the network. The live server will differ.
95	
96	**It gets too slow somewhere above 7,000 companies.** At 7,000, 95% of searches finish within 183 ms; by 10,000 that is 275 ms, and at 40,000 it is about a second. The median hides this, because only two kinds of search are slow:
97	
98	| At 100,000 companies | Median |
99	|---|---|
100	| Company number | 15 ms |
101	| Full name | 72 ms |
102	| Name with "in" and a state | 234 ms |
103	| Misspelt name | 1,454 ms |
104	| Name that is not in the list | 2,142 ms |
105	
106	Both go through the second, spelling pass, which compares the typed words with every word of every name. Node handles one search at a time, so one slow search also holds up everyone else on that server.
107	
108	**What I would change, in order.** None of this is built.
109	
110	1. **Compare each different word once.** The 100,000 companies have 474,485 words in their names, but only 4,207 different ones. Find which of those are close to the typed word, then look up the companies that use them. This removes the main cost and keeps the rules and the ranking.
111	2. **Look up exact names and company numbers directly** instead of scanning for them.
112	3. **Move the data out of memory** once loading takes too long for the first visitor after a server starts.
113	
114	## Why there is no database
115	
116	The whole list is 61 KB and changes only when the site is rebuilt. Held in memory, 600 companies take less than 1 MB and a typical search about 1 ms. A database would add a network call, a password to protect and something else that can fail, and would find nothing more.
117	
118	At FileSure's size the answer is different:
119	
120	- **Storage and search:** a database holds the records, and a search index (OpenSearch, or PostgreSQL with trigram matching) finds perhaps 200 candidates. The ranking rules here then order those, so results stay explainable.
121	- **Counts:** "5 companies have this exact name" must come from an indexed query on the cleaned name, not from the candidates, or it could be wrong.
122	- **Updates:** new filings arrive all the time. Bad records are set aside and reported instead of stopping everything.
123	- **Company pages:** built on first visit and cached, then refreshed when the record changes.
124	- **Data model:** a company can have several old names, each with dates, and LLPs have a different number format. Today's checks accept only what is in this CSV.
125	- **Operations:** rate limits on the API, monitoring, and a log of searches that found nothing, to improve matching.
126	
127	The page and the API's request and response could stay much as they are. The search module is the part to replace, and its tests describe what the replacement must do.
128	
129	## Known limits
130	
131	| Search | What happens | Why |
132	|---|---|---|
133	| `manthanlogisticstelengana` | Nothing is found | A state joined to a name must be spelled right. "manthan logistics telengana", with spaces, works |
134	| `vasundhraele` | Nothing is found | An unfinished word joined to a name needs at least four letters; `vasundhraelec` works |
135	| `kaveripackaging` | Finds Kaveriya Packaging as a close spelling | The page labels it, but "Kaveri" could be another company |
136	| `Chandra Textiles` | Finds Chandika Textiles as a close spelling | "Chandra" is a real word, but one that is not in the list |
137	| `Manthan Logistics, Telangana branch` | No match, only the closest names | Ignoring more words risks dropping part of a real name |
138	
139	A few unlisted names that look like a listed one are corrected to it, such as Sahara to Sahyadriya. The page never shows them as an exact match.
140	
141	Smaller problems found by testing, and not fixed:
142	
143	- Six digits beside a name or "reg no", such as `Vasundhra Chemicals 133291`, find nothing. The six digits alone work.
144	- A pasted link to a company page finds the company, but also says the name couldn't be confirmed.
145	- When two company numbers are typed and one is wrong, only the right one is shown, without a note about the other.
146	- `M/s: Udayan Packaging` finds the right companies, but the page repeats "M/s:" as part of the name.
147	- When a state and a year are typed and no company fits both, the page still says companies from that year come first in each group.
148	- A badly misspelt name beside an unknown company number finds nothing.
149	- Cities, states that are not in the list, two states, or words such as "contact" and "since" give only the closest names.
150	- The first two or three characters of a company number show "No company matches" until a fourth is typed.
151	- When Marathi or Hindi and English are mixed, only the English words are used, and the page doesn't say so.
152	
153	Names must be typed in English letters. The CSV has no dates for name changes, so the page can say "Formerly X" but not when.
154	
````

## Claude

_2026-12-31T12:58:07.105Z_

Next I'll push the headers commit so GitHub checks it, and check the document's claims against the search code.

## Claude used a tool: Bash

_2026-12-31T12:58:08.210Z_

```json
{
  "command": "cd \"/d/File Share\"; git push origin HEAD:refs/heads/extras 2>&1 | tail -2; wc -l src/lib/search/*.ts; cat src/lib/search/index.ts",
  "description": "Push extras and read the main search file"
}
```

## Claude used a tool: Bash

_2026-12-31T12:58:09.314Z_

```json
{
  "command": "cd \"/d/File Share\"; cat package.json src/lib/search/correct-first-word.ts src/lib/search/limits.ts src/app/api/search/route.ts src/lib/api/search-request.ts; cat README.md; ls quality src/app src/app/*/; tail -8 quality/after.txt; grep -n \"fails\\|fail\" quality/after.txt | head",
  "description": "Read the API, README, limits and quality reports"
}
```

## Claude used a tool: Bash

_2026-12-31T12:58:10.013Z_

```json
{
  "command": "cd \"/d/File Share\"; cat src/components/results.tsx | sed -n 40,285p; grep -n \"tick\\|by hand\\|Couldn\\|copy\" src/components/copy-*.tsx | head -20",
  "description": "Read the page's result messages"
}
```

## Tool result

_2026-12-31T12:58:12.769Z_

```
<persisted-output>
Output too large (30.1KB). Full output saved to: C:\Users\polsu\.claude\projects\d--File-Share\f072a273-4657-4155-8c6a-0d4b29e5edde\tool-results\bz06kmp9r.txt

Preview (first 2KB):
To https://github.com/Sudarshan357/company-search.git
   bfa264c..0fb9ffb  HEAD -> extras
   61 src/lib/search/correct-first-word.ts
   26 src/lib/search/distance.ts
  148 src/lib/search/extra-words.ts
   30 src/lib/search/extract-numbers.ts
  731 src/lib/search/index.ts
    2 src/lib/search/limits.ts
   69 src/lib/search/match-words.ts
   32 src/lib/search/name-mentions.ts
   58 src/lib/search/normalize.ts
   57 src/lib/search/related.ts
   26 src/lib/search/repeated-letters.ts
  118 src/lib/search/split-words.ts
 1358 total
import type { Company, State, Status } from "../companies/types";
import { correctBySound, correctFirstWord } from "./correct-first-word";
import { editDistance, isCloseSpelling } from "./distance";
import { extractNumbers } from "./extract-numbers";
import { findStateNames, removeExtraWords } from "./extra-words";
import {
  fitsBrand,
  isRelatedWord,
  pairWords,
  startsOrMisspellsWord,
  startsWord,
  type LegalGuess,
} from "./match-words";
import { findMentions } from "./name-mentions";
import { MAX_QUERY_LENGTH } from "./limits";
import { compact, LEGAL_WORDS, parseName, type ParsedName } from "./normalize";
import { shortenRepeats } from "./repeated-letters";
import { createSplitter } from "./split-words";

/** Best first. This order is the ranking. */
export const REASON_ORDER = [
  "exact_number",
  "exact_name",
  "name_without_legal_form",
  "different_legal_form",
  "exact_old_name",
  "old_name_different_legal_form",
  "partial",
  "misspelling",
  "fits_filters",
  "starts_with",
] as const;

export type ReasonType = (typeof REASON_ORDER)[number];
export type MatchedField = "companyNumber" | "name" | "oldName";

export interface MatchReason {
  type: ReasonType;
  /** Null when there was no text, only filters. */
  field: MatchedField | null;
  /** Plain words for the page to show. */
  message: string;
}

export interface Match {
  company: Company;
  reason: MatchReason;
...
</persisted-output>
```

## Tool result

_2026-12-31T12:58:13.193Z_

```
  matches,
  stateInText,
  yearInText,
  numberCheck,
  searchedText,
}: SearchResponse): Group[] {
  // Next to a company number, the name is what is left of the text.
  const typedNames = numberCheck ? [numberCheck.name, searchedText] : [searchedText];
  // With a typed state or year, its companies come first and get their own headings.
  const typedState = stateInText?.state;
  const isMixed = new Set(matches.map((m) => m.company.state === typedState)).size > 1;
  const typedYear = yearInText?.year;
  const isInYear = (c: Company) => c.incorporated.slice(0, 4) === typedYear;
  const isYearMixed = new Set(matches.map((m) => isInYear(m.company))).size > 1;
  const groups = new Map<string, Group>();
  for (const { company, reason, sameNameCount } of matches) {
    const place = !isMixed ? "" : company.state === typedState ? `, in ${typedState}` : ", in other states";
    const year = !isYearMixed ? "" : isInYear(company) ? `, registered in ${typedYear}` : ", other years";
    const title = GROUP_TITLES[reason.type] + place + year;
    const group = groups.get(title) ?? { title, type: reason.type, companies: [] };
    const viaOldName = reason.field === "oldName" || numberCheck?.problem === "old_name";
    const isNameMatch = reason.field === "name" && reason.type !== "starts_with";
    group.companies.push({
      company,
      sameNameCount,
      viaOldName,
      matchedWords: isNameMatch ? matchedWords(typedNames, company.name) : [],
    });
    groups.set(title, group);
  }
  return [...groups.values()];
}

interface HiddenNoteProps {
  count: number;
  noun: string;
  centered?: boolean;
  onClear: () => void;
}

function HiddenNote({ count, noun, centered, onClear }: HiddenNoteProps) {
  if (count === 0) return null;
  return (
    <div className={`mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 ${centered ? "justify-center" : ""}`}>
      <p>
        Your filters are hiding {count} {count === 1 ? noun : noun === "match" ? "matches" : `${noun}s`}.
      </p>
      <button type="button" onClick={onClear} className={buttonStyle}>
        Clear filters
      </button>
    </div>
  );
}

/** The typed state and the State filter disagree. The filter wins, but never silently. */
function StateConflict({ data, onState }: Pick<ResultsProps, "data" | "onState">) {
  const typed = data.stateInText;
  if (!typed?.filterState) return null;
  return (
    <div className="mb-4 rounded-card bg-warning px-4 py-3.5 text-on-warning md:px-5">
      <h2 className="text-lg font-semibold">
        You typed {typed.state}, but the State filter is set to {typed.filterState}
      </h2>
      <p className="mt-0.5">
        The filter is being used, so only {typed.filterState} is shown. {typed.state} has{" "}
        {countCompanies(typed.inState)} that match.
      </p>
      <button type="button" onClick={() => onState(typed.state)} className={`mt-3 mb-1 ${buttonStyle}`}>
        Use {typed.state} instead
      </button>
    </div>
  );
}

/** Says how the text was read, whenever part of it was not used as a name. */
function ReadingNote({ data }: { data: SearchResponse }) {
  const note = readingNote(data);
  return note && <p className="mt-4">{note}</p>;
}

function NoticeTitle({ title, corrected }: Notice) {
  if (!corrected) return <h2 className="text-lg font-semibold break-words">{title}</h2>;
  return (
    <h2 className="text-lg font-normal break-words">
      {CORRECTED_TITLE} “
      {corrected.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          {word.corrected ? <strong className="font-semibold">{word.text}</strong> : word.text}
        </Fragment>
      ))}
      ”
    </h2>
  );
}

function ShowMore({ shown, total, onMore }: { shown: number; total: number; onMore: () => void }) {
  if (shown >= total) return null;
  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
      <button type="button" onClick={onMore} className={buttonStyle}>
        Show more
      </button>
      <p className="text-muted">
        Showing {shown} of {total}
      </p>
    </div>
  );
}

function NoMatch({ data, limit, companies, onClear, onLimit, onExample }: ResultsProps) {
  // Suggestions are long shots, so show a few until asked for the rest.
  const showAll = limit > PAGE_SIZE;
  const closest = showAll ? data.closest : data.closest.slice(0, CLOSEST_SHOWN);
  const rest = data.closestTotal - closest.length;
  return (
    <>
      <Message title={`No company matches “${data.query}”`}>
        <p>Type only the first word, try an old name, or use the 21-character company number.</p>
        <HiddenNote centered count={data.hiddenByFilters} noun="close name" onClear={onClear} />
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-4">
          <Link href="/companies" prefetch={false} className={mainButtonStyle}>
            Browse all {companies} companies
          </Link>
          <Examples onSearch={onExample} className="justify-center" />
        </div>
      </Message>
      {closest.length > 0 && (
        <>
          <CompanyList dashed title="Closest names (not a match)" companies={closest} />
          {rest > 0 && (
            <button
              type="button"
              onClick={() => onLimit(Math.max(data.closestTotal, PAGE_SIZE + 1))}
              className={`mt-5 ${buttonStyle}`}
            >
              Show the other {rest}
            </button>
          )}
        </>
      )}
    </>
  );
}

interface ResultsProps {
  data: SearchResponse;
  limit: number;
  hasFilters: boolean;
  /** How many companies there are to browse. */
  companies: number;
  onExample: (text: string) => void;
  onClear: () => void;
  onLimit: (limit: number) => void;
  onState: (state: State) => void;
  /** Goes between the notice and the lists. */
  stateButtons: React.ReactNode;
}

export function Results(props: ResultsProps) {
  const { data, limit, hasFilters, onClear, onLimit, onState, stateButtons } = props;
  switch (data.status) {
    case "no_match":
      if (data.startsWith) {
        return (
          <Message
            title={`No company name starts with ${data.startsWith}. Keep typing or try another letter.`}
          />
        );
      }
      return <NoMatch {...props} />;
    case "no_searchable_text":
      return <Message title="Type a name in English letters, or a company number." />;
    case "too_general":
      return <Message title="Add the company’s own name to search." />;
    case "filtered_out":
      return (
        <>
          <StateConflict data={data} onState={onState} />
          <div className="mb-4 empty:hidden">{stateButtons}</div>
          <Message title="Nothing matches with these filters">
            <HiddenNote centered count={data.hiddenByFilters} noun="match" onClear={onClear} />
          </Message>
        </>
      );
  }

  const notice = noticeFor(data);
  const isBrowsing = data.matches[0]?.reason.type === "fits_filters";
  const foundText = data.startsWith
    ? `${data.total === 1 ? "starts" : "start"} with ${data.startsWith}`
    : isBrowsing
      ? "in this list"
      : "found";
  // The notice already counts these, so their rows need not repeat it.
  const nameHolders = data.exactNameCount || data.nameWithoutFormCount;
  const countedInNotice = (type: ReasonType, companies: ListedCompany[]) =>
    (type === "exact_name" || type === "name_without_legal_form") &&
    companies.every((c) => c.sameNameCount === nameHolders);
  return (
    <>
      <StateConflict data={data} onState={onState} />
      {notice ? (
        <div
          className={`rounded-card px-4.5 py-3.5 md:px-5 ${notice.warning ? "bg-warning text-on-warning" : "bg-notice"}`}
        >
          <NoticeTitle {...notice} />
          {notice.detail && <p className="mt-0.5 break-words">{notice.detail}</p>}
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <h2 className="text-xl font-semibold">
            {countCompanies(data.total)} {foundText}
          </h2>
          {isBrowsing && hasFilters && (
            <button type="button" onClick={onClear} className={buttonStyle}>
              Clear filters
            </button>
          )}
        </div>
      )}
      {stateButtons}
      <ReadingNote data={data} />
      <HiddenNote count={data.hiddenByFilters} noun="match" onClear={onClear} />
      {groupMatches(data).map(({ title, type, companies }, i) => (
        <CompanyList
          key={title}
          title={title}
          showColumns={i === 0}
          companies={
            countedInNotice(type, companies)
              ? companies.map((c) => ({ ...c, sameNameCount: undefined }))
              : companies
          }
        />
      ))}
      <ShowMore shown={data.matches.length} total={data.total} onMore={() => onLimit(limit + MORE_STEP)} />
    </>
  );
}
src/components/copy-button.tsx:4:import { copyText } from "../lib/copy";
src/components/copy-button.tsx:11:    failed: "Couldn’t copy. Select the number and copy it yourself.",
src/components/copy-button.tsx:16:    failed: "Couldn’t copy. Copy the link from the address bar.",
src/components/copy-button.tsx:71:  async function copy(): Promise<boolean> {
src/components/copy-button.tsx:73:    const worked = await copyText(text ?? window.location.origin + window.location.pathname);
src/components/copy-button.tsx:77:  return { worked: result && result.worked, copy };
src/components/copy-button.tsx:81:  const { worked, copy } = useCopy(text);
src/components/copy-button.tsx:82:  return <CopyButtonView what={what} worked={worked} onCopy={copy} />;
src/components/copy-number-button.tsx:4:import { COPY_WORDS, useCopy } from "./copy-button";
src/components/copy-number-button.tsx:8:  const { worked, copy } = useCopy(number);
src/components/copy-number-button.tsx:15:        onClick={async () => announce((await copy()) ? copied : failed)}
src/components/copy-number-button.tsx:26:            <path data-tick className="stroke-active" d="m5 13 4 4L19 7" />
```

## Tool result

_2026-12-31T12:58:13.224Z_

````
{
  "name": "company-search",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "engines": {
    "node": "24.x"
  },
  "scripts": {
    "build:data": "tsx scripts/build-data.ts",
    "predev": "npm run build:data",
    "dev": "next dev",
    "build": "npm run build:data && next build",
    "start": "next start",
    "pretest": "npm run build:data",
    "test": "vitest run",
    "pretypecheck": "npm run build:data",
    "typecheck": "tsc --noEmit",
    "quality": "tsx quality/report.ts",
    "scale": "tsx scale/run.ts"
  },
  "dependencies": {
    "csv-parse": "^7.0.3",
    "next": "^16.5.3",
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.3.5",
    "@types/node": "^26.6.12",
    "@types/react": "^19.3.4",
    "@types/react-dom": "^19.3.0",
    "esbuild": "0.28.2",
    "tailwindcss": "^4.3.5",
    "tsx": "^4.23.18",
    "typescript": "^7.1.2",
    "vitest": "^5.1.2"
  }
}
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
/** The longest name in the data is 45 characters. */
export const MAX_QUERY_LENGTH = 150;
import { parseSearchRequest, RequestError } from "../../../lib/api/search-request";
import type { ErrorResponse, SearchResponse } from "../../../lib/api/search-response";
import { getSearch } from "../../../lib/companies/service";

function errorResponse(status: number, code: string, message: string) {
  const body: ErrorResponse = { error: { code, message } };
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request) {
  try {
    const { query, filters, limit } = parseSearchRequest(new URL(request.url).searchParams);
    const result = getSearch()(query, filters);
    const body: SearchResponse = {
      ...result,
      query,
      total: result.matches.length,
      closestTotal: result.closest.length,
      matches: result.matches.slice(0, limit),
      closest: result.closest.slice(0, limit),
    };
    // The data only changes when the site is redeployed.
    return Response.json(body, { headers: { "Cache-Control": "public, max-age=60, s-maxage=3600" } });
  } catch (error) {
    if (error instanceof RequestError) return errorResponse(400, error.code, error.message);
    console.error("Search failed", error);
    return errorResponse(500, "server_error", "Something went wrong on our side. Please try again.");
  }
}
import { STATE_CODES, STATUSES, type State, type Status } from "../companies/types";
import type { Filters } from "../search";
import { MAX_QUERY_LENGTH } from "../search/limits";

export const DEFAULT_LIMIT = 20;
export const MAX_LIMIT = 1000;

export interface SearchRequest {
  query: string;
  filters: Filters;
  limit: number;
}

/** A problem with what the caller sent. The message is safe to show people. */
export class RequestError extends Error {
  constructor(
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

export function parseSearchRequest(params: URLSearchParams): SearchRequest {
  const read = (name: string) => {
    const values = params.getAll(name);
    if (values.length > 1) throw new RequestError("repeated_parameter", `Send "${name}" only once.`);
    return values[0]?.trim() ?? "";
  };

  const query = read("q");
  if (query.length > MAX_QUERY_LENGTH) {
    throw new RequestError(
      "query_too_long",
      `That search is too long. Keep it under ${MAX_QUERY_LENGTH} characters.`,
    );
  }

  const state = read("state");
  if (state && !Object.hasOwn(STATE_CODES, state)) {
    throw new RequestError("unknown_state", "That state isn't in the list.");
  }
  const status = read("status");
  if (status && !(STATUSES as readonly string[]).includes(status)) {
    throw new RequestError("unknown_status", "That status isn't in the list.");
  }

  if (!query && !state && !status) {
    throw new RequestError("missing_query", "Enter a company name or number, or choose a filter.");
  }

  const limitText = read("limit");
  const limit = limitText ? Number(limitText) : DEFAULT_LIMIT;
  if (!Number.isInteger(limit) || limit < 1 || limit > MAX_LIMIT) {
    throw new RequestError("bad_limit", `"limit" must be a whole number from 1 to ${MAX_LIMIT}.`);
  }

  return {
    query,
    filters: {
      ...(state && { state: state as State }),
      ...(status && { status: status as Status }),
    },
    limit,
  };
}
# Company search

Find an Indian company by name, old name or company number, and be sure it is the right one.

**Live:** https://company-search-ten-zeta.vercel.app

Built for FileSure's take-home project ([the brief](PS.md)). The 600 companies in `companies.csv` are made up, and 308 of them share their exact name with at least one other. So the page never quietly picks one: it shows every match, says why it matched, and puts the details that tell them apart side by side.

## What it does

- **Search** by name, old name or company number. Spelling mistakes, missing spaces and pasted text are fine.
- **Narrow down** with a state or year typed after the name, or with the filters. The page says when a filter hides matches.
- **Say how sure it is:** "5 companies have this exact name", or "Showing results for **Kaveriya** Trading" when it corrected the spelling.
- **Compare** on each company's page: similar companies are listed with the differences highlighted.

| Try | What it shows |
|---|---|
| `Vasundhra Chemicals` | Five companies with one name |
| `Udayan Healthcare Limited` | Companies with this name today, then one that used to have it |
| `kaveria trading` | A spelling mistake |
| `Yashodeep Agro 1985` | A year that puts the right company first |
| `CIN: U16488TG1997PTC100685` | A pasted company number |
| `Kaveriya Traders` | No match, with the closest names marked as not a match |

## Run and test it

You need Node.js 24. There are no accounts, keys or databases to set up.

```bash
npm install
npm test         # checks the CSV, then runs all tests
npm run build    # makes the production build
npm start        # http://localhost:3000
```

For development, use `npm run dev`. `npm run quality` measures how often the right company comes first, and `npm run scale` measures speed with up to 100,000 companies (a few minutes).

To change the data, edit `companies.csv` and build again. A bad row stops the build and gives its line number.

## Main decisions

- **Fixed rules, not a score.** Exact number, exact name, same name with another ending, old name, partial match, close spelling. Anyone can explain the order.
- **Guess only when needed.** Spelling is forgiven, and extra words are left out, only when nothing matches as typed. The page says so.
- **A weak guess is never a match.** It goes under "Closest names (not a match)".
- **A typed state or year is a hint.** Those companies come first and the rest stay below.
- **If a name and number disagree, show both** and let the person decide.
- **No database and no search library.** The list is 61 KB, so a small search module checks it in memory.

[ARCHITECTURE.md](ARCHITECTURE.md) follows one search from start to finish, with the measurements and what would change for a full register.

## Known limits

- A misspelt state joined to a name is not read: `manthanlogisticstelengana` finds nothing. With the spaces it works.
- Words like "branch" are not ignored, so `Manthan Logistics, Telangana branch` only suggests the closest names.
- A real but different word can count as a close spelling: `Chandra Textiles` finds Chandika Textiles, labelled as such.
- A few unlisted names that look like a listed one are corrected to it, such as Sahara to Sahyadriya. The page never shows them as an exact match.
- Smaller problems, such as six digits typed beside a name, are listed in [ARCHITECTURE.md](ARCHITECTURE.md#known-limits).
- Names must be in English letters, and the CSV has no dates for name changes.
quality:
after.txt
ai-written-searches-expected.csv
ai-written.ts
before-stricter.txt
before.txt
corrected-order-changes.txt
expected.ts
generated.ts
hand-written.txt
joined-words-changes.txt
report.ts

src/app:
api
companies
company
fonts.ts
globals.css
hero.css
icon.svg
layout.tsx
not-found.tsx
opening.css
page.tsx

src/app/api/:
search

src/app/companies/:
page.tsx

src/app/company/:
[number]

"Right" needs every right company on the first page, so identical names count only when all are shown.
For no-match, "right" means nothing was shown.

FAILURES (1 of 2261)

medium | hand-written | 1 of 4 failed
  Manthan Logistics, Telangana branch  ->  nothing found
31:medium | hand-written | 1 of 4 failed
````

## Claude used a tool: Bash

_2026-12-31T12:58:15.492Z_

```json
{
  "command": "cd \"/d/File Share\"; sed -n 250,731p src/lib/search/index.ts",
  "description": "Read the order of the search steps"
}
```

## Claude used a tool: Bash

_2026-12-31T12:58:16.942Z_

```json
{
  "command": "cd \"/d/File Share\"; head -45 quality/after.txt; cat src/lib/search/split-words.ts | grep -nE \"^const|/\\*\\*|\\*\" ; cat src/proxy.ts | head -30; gh run view 52968604424 --json status,conclusion -q '.status+\" \"+.conclusion'; tail -3 \"C:\\Users\\polsu\\AppData\\Local\\Temp\\claude\\7b278a13fbe7c968\\f072a273-4657-4155-8c6a-0d4b29e5edde\\tasks\\bc589rcff.output\"; date +%T",
  "description": "Read the quality numbers and check progress"
}
```

## Tool result

_2026-12-31T12:58:16.971Z_

```
    return "Close to this company number, not an exact match";
  }
  switch (type) {
    case "exact_name":
      return "Exact name";
    case "name_without_legal_form":
      return "Same name";
    case "different_legal_form":
      return "Same name, different legal form";
    case "misspelling":
      return "Close spelling";
    default:
      return "Name contains your words";
  }
}

function bestReason(q: Query, entry: Entry, allowTypos: boolean, legalGuess: LegalGuess): MatchReason | null {
  const { company, current, old } = entry;
  const found: [ReasonType | null, MatchedField][] = [
    [matchName(q, current, false, allowTypos, legalGuess), "name"],
    [old && matchName(q, old, true, allowTypos, legalGuess), "oldName"],
    [matchNumber(q.number, company.companyNumber, allowTypos), "companyNumber"],
  ];
  let best: MatchReason | null = null;
  for (const [type, field] of found) {
    // Strictly better only, so a current name wins a tie with an old name.
    if (type && (!best || REASON_ORDER.indexOf(type) < REASON_ORDER.indexOf(best.type))) {
      best = { type, field, message: messageFor(type, field, company) };
    }
  }
  return best;
}

/** The name that was matched, as written in the list. */
const matchedName = ({ company, reason }: Pick<Match, "company" | "reason">) =>
  reason.field === "oldName" ? company.oldName! : company.name;

const tieBreak = (c: Company) => [c.name, c.state, c.incorporated, c.companyNumber].join("|");

export function createSearch(companies: readonly Company[]) {
  const nameCounts = new Map<string, number>();
  for (const { name } of companies) nameCounts.set(name, (nameCounts.get(name) ?? 0) + 1);

  const entries: Entry[] = companies.map((company) => ({
    company,
    current: parseName(company.name),
    old: company.oldName ? parseName(company.oldName) : null,
    sameNameCount: nameCounts.get(company.name)!,
  }));
  const vocabulary = new Set(entries.flatMap((e) => [...e.current.words, ...(e.old?.words ?? [])]));

  const splitJoinedWords = createSplitter(vocabulary);

  const allNames = entries.flatMap((e) => (e.old ? [e.current, e.old] : [e.current]));
  const firstWords = new Set(allNames.map((n) => n.words[0]!));
  const allBases = [...new Set(allNames.map((n) => n.base))].map((base) => base.split(" "));

  /** Best reason per company. Spelling slips are only forgiven when asked. */
  function findAll(q: Query, text: string, allowTypos: boolean): Match[] {
    const scan = (legalGuess: LegalGuess) =>
      entries.flatMap((entry) => {
        const reason = bestReason(q, entry, allowTypos, legalGuess);
        return reason ? [{ entry, reason }] : [];
      });
    // "manthan l" means Logistics before it means Limited.
    let found = scan("after_name");
    if (found.length === 0) found = scan("always");

    const typedName = text.trim().toLowerCase();
    // Lower sorts first. After the reason, prefer current names, then the closest
    // wording. Ties go by name, state and date, never by which company looks "better".
    const sortKey = ({ entry, reason }: (typeof found)[number]) => {
      const name = reason.field === "oldName" ? entry.old! : entry.current;
      return [
        REASON_ORDER.indexOf(reason.type),
        reason.field === "oldName" ? 1 : 0,
        entry.company.name.toLowerCase() === typedName ? 0 : 1,
        name.base.split(" ").length,
        q.form === null || q.form === name.form ? 0 : 1,
      ];
    };
    return found
      .map((f) => ({ ...f, key: sortKey(f) }))
      .sort((a, b) => {
        const i = a.key.findIndex((value, n) => value !== b.key[n]);
        if (i >= 0) return a.key[i]! - b.key[i]!;
        return tieBreak(a.entry.company) < tieBreak(b.entry.company) ? -1 : 1;
      })
      .map(({ entry, reason }) => ({
        company: entry.company,
        reason,
        sameNameCount: entry.sameNameCount,
      }));
  }

  function findClosest(q: Query): ClosestName[] {
    const [brand, ...others] = q.base.split(" ");
    const scored = entries.flatMap(({ company, current, old, sameNameCount }) => {
      const viaOldName = !fitsBrand(brand!, current.words[0]!);
      const name = viaOldName ? old : current;
      if (!name || !fitsBrand(brand!, name.words[0]!)) return [];
      const related = others.filter((o) => name.words.slice(1).some((w) => isRelatedWord(o, w))).length;
      const length = name.base.split(" ").length;
      return [{ closest: { company, viaOldName, sameNameCount }, related, length }];
    });
    const most = Math.max(0, ...scored.map((s) => s.related));
    return scored
      .filter((s) => s.related === most)
      .sort(
        (a, b) =>
          Number(a.closest.viaOldName) - Number(b.closest.viaOldName) ||
          a.length - b.length ||
          (tieBreak(a.closest.company) < tieBreak(b.closest.company) ? -1 : 1),
      )
      .map((s) => s.closest);
  }

  const browse = (filters: Filters): Match[] =>
    entries
      .filter((e) => passes(e.company, filters))
      .sort((a, b) => (tieBreak(a.company) < tieBreak(b.company) ? -1 : 1))
      .map(({ company, sameNameCount }) => ({
        company,
        sameNameCount,
        reason: { type: "fits_filters", field: null, message: "Fits your filters" },
      }));

  /** Names in use today only, so the list reads like an index. */
  const browseLetter = (letter: string): Match[] =>
    browse({})
      .filter((m) => m.company.name.toUpperCase().startsWith(letter))
      .map((m) => ({
        ...m,
        reason: { type: "starts_with", field: "name", message: `Starts with ${letter}` },
      }));

  /** Before filters. Returns a status when the text has nothing to search for. */
  function findByName(text: string): NameSearch | SearchStatus {
    const asTyped = findSpelled(text);
    if (typeof asTyped === "string" || asTyped.matches.length > 0) return asTyped;
    return findChanged(shortenRepeats(text)) ?? asTyped;
  }

  /** The first of these rewritten texts that finds a name. */
  function findChanged(rewritten: { text: string; words: string[] }[]): NameSearch | null {
    for (const { text, words } of rewritten) {
      const found = findSpelled(text);
      if (typeof found === "string" || found.matches.length === 0 || found.searchedText === "") continue;
      // However well it fits now, it was not typed that way.
      const matches = found.matches.map((m): Match => {
        const field = m.reason.field ?? "name";
        const message = messageFor("misspelling", field, m.company);
        return { ...m, reason: { type: "misspelling", field, message } };
      });
      return { ...found, matches, changed: words };
    }
    return null;
  }

  /** Every part has to be in the name, so "ramanthan" is never taken for Rajasthan. */
  function findSplit(text: string): NameSearch | null {
    for (const split of splitJoinedWords(text)) {
      const found = findChanged([split]);
      const parts = parseName(split.words.join(" ")).words;
      const readsState = !split.state || found?.state === split.state;
      if (found && readsState && parts.every((part) => found.query.words.includes(part))) return found;
    }
    return null;
  }

  /** The last try before "no match": the first word corrected, the rest as typed. */
  function findCorrected(text: string, query: Query): NameSearch | null {
    const typed = query.base.split(" ")[0]!;
    const words = [correctFirstWord(typed, firstWords), correctBySound(typed, firstWords)];
    const isTyped = new RegExp(`\\b${typed}\\b`, "i");
    return findChanged(
      words.flatMap((word) => (word ? [{ text: text.replace(isTyped, word), words: [word] }] : [])),
    );
  }

  /** The words every result corrects to, or null when they differ. */
  function findCorrectedWords({ matches, query, changed }: NameSearch): CorrectedWord[] | null {
    const isSpelling = ({ reason }: Match) =>
      reason.type === "misspelling" && reason.field !== "companyNumber";
    if (matches.length === 0 || !matches.every(isSpelling)) return null;

    const typed = query.base.split(" ");
    const results = matches.map(({ company, reason }) => {
      const written = matchedName({ company, reason });
      const name = parseName(written);
      const display = written.replace(/[()]/g, "").split(" ");
      const fit = pairMisspelt(typed, name, "after_name") ?? pairMisspelt(typed, name, "always");
      if (!fit) return [];
      return fit.positions
        .sort((a, b) => a - b)
        .filter((i) => !LEGAL_WORDS.has(name.words[i]!))
        .map((i): CorrectedWord => {
          const word = name.words[i]!;
          const typedRight = typed.some(
            (t) => (fit.respaced ? word === t : word.startsWith(t)) && !changed.includes(t),
          );
          return { text: display[i]!, corrected: !typedRight };
        });
    });
    const first = results[0]!;
    const same = (words: CorrectedWord[]) => words.map((w) => w.text.toLowerCase()).join(" ");
    return first.length === 0 || results.some((words) => same(words) !== same(first)) ? null : first;
  }

  /** What the correct spelling finds, in the same order. Without this, "agto" misses some of "agro". */
  function findAsCorrected(found: NameSearch, words: CorrectedWord[]): NameSearch {
    const text = [...words.map((w) => w.text), found.query.form ?? ""].join(" ").trim();
    const right = findChanged([{ text, words: found.changed }]);
    return right ? { ...found, matches: right.matches, searchedText: text } : found;
  }

  /** What the page says about the correction. */
  function describeCorrection(corrected: CorrectedWord[], { matches, query }: NameSearch): Correction {
    // A typed ending is only repeated when it is true of every result.
    const allHaveIt = matches.every((m) => parseName(matchedName(m)).form === query.form);
    const ending = allHaveIt ? query.form : null;
    const endingWords = (ending?.split(" ") ?? []).map((w) => ({
      text: w[0]!.toUpperCase() + w.slice(1),
      corrected: false,
    }));
    const viaOldName = matches.filter((m) => m.reason.field === "oldName").length;
    return {
      words: [...corrected, ...endingWords],
      oldName: viaOldName === 0 ? "none" : viaOldName === matches.length ? "all" : "some",
    };
  }

  function findSpelled(text: string): NameSearch | SearchStatus {
    const found = findWithoutExtras(text);
    if (typeof found === "string" || found.matches.length > 0) return found;
    // "Delhi Foods": nothing has that name, so read Delhi as a state after all.
    const extras = removeExtraWords(text, true);
    const query = toQuery(extras.text);
    if (!extras.state || query.base.length < 2) return found;
    for (const allowTypos of [false, true]) {
      const matches = findAll(query, extras.text, allowTypos);
      if (matches.length > 0) return { ...extras, matches, searchedText: extras.text, query, changed: [] };
    }
    return found;
  }

  function findWithoutExtras(text: string): NameSearch | SearchStatus {
    const typed = toQuery(text);
    if (typed.words.length === 0) return "no_searchable_text";
    if (typed.base.length < 2) return "too_general";

    const extras = removeExtraWords(text);
    const trimmed = toQuery(extras.text);
    const hasExtras = extras.state !== null || extras.ignored.length > 0;

    // The text as typed always comes first, so extra words are only dropped when needed,
    // and spelling is only forgiven when nothing matches without it.
    for (const allowTypos of [false, true]) {
      const matches = findAll(typed, text, allowTypos);
      if (matches.length > 0) {
        return {
          matches,
          searchedText: text,
          query: typed,
          state: null,
          status: null,
          year: null,
          ignored: [],
          changed: [],
        };
      }
      if (!hasExtras || trimmed.base.length < 2) continue;
      const looser = findAll(trimmed, extras.text, allowTypos);
      if (looser.length > 0) {
        return { ...extras, matches: looser, searchedText: extras.text, query: trimmed, changed: [] };
      }
    }
    if (trimmed.base.length < 2) {
      if (!extras.state) {
        // Only a status or year was typed ("Active"), so there was no name to find.
        const hasOther = extras.status !== null || /\d/.test(text);
        return hasOther
          ? { ...extras, matches: [], searchedText: text, query: typed, changed: [] }
          : "too_general";
      }
      return {
        ...extras,
        matches: browse({ state: extras.state }),
        searchedText: "",
        query: trimmed,
        changed: [],
      };
    }
    return { ...extras, matches: [], searchedText: extras.text, query: trimmed, changed: [] };
  }

  /** Is this text the company's name today, its old name, or neither? */
  function whichName(text: string, { company }: Match): "current" | "old" | null {
    const { current, old } = entries.find((e) => e.company === company)!;
    const typed = [toQuery(text), toQuery(removeExtraWords(text).text)];
    const mentions = findMentions(text, allBases);
    const fits = (name: ParsedName) =>
      typed.some((q) => {
        const type = q.base ? matchName(q, name, false, true, "always") : "exact_name";
        return type !== null && type !== "different_legal_form";
      }) ||
      // Or the full name is somewhere inside longer text, such as an invoice line.
      mentions.some((m) => m.base === name.base && (m.form === null || m.form === name.form));
    if (fits(current)) return "current";
    return old && fits(old) ? "old" : null;
  }

  /** A full name in the text that belongs to a company other than `own`, or used to. */
  function otherNameIn(text: string, own: Match[]): string | null {
    const ownNames = own.flatMap(({ company }) => {
      const { current, old } = entries.find((e) => e.company === company)!;
      return old ? [current, old] : [current];
    });
    const other = findMentions(text, allBases).find(
      ({ base, form }) =>
        !ownNames.some((n) => n.base === base) ||
        // The same words with another ending count only if such a company exists.
        allNames.some((n) => n.base === base && n.form === form),
    );
    return other ? `${other.base} ${other.form ?? ""}`.trim() : null;
  }

  /** For text with a company number in it. The number decides; the name is checked against it. */
  function findByNumber(numbers: string[], rest: string): NumberSearch {
    const byNumber = (allowTypos: boolean) =>
      entries.flatMap(({ company, sameNameCount }): Match[] => {
        const types = numbers.map((n) => matchNumber(n, company.companyNumber, allowTypos));
        const type = (["exact_number", "partial", "misspelling"] as const).find((t) => types.includes(t));
        if (!type) return [];
        const message = messageFor(type, "companyNumber", company);
        return [{ company, sameNameCount, reason: { type, field: "companyNumber", message } }];
      });
    const number = numbers[0]!;
    const hasName = toQuery(rest).words.length > 0;
    // Right as far as it goes: the whole number, or the start of it.
    const certain = byNumber(false);
    const found = certain.length > 0 ? certain : byNumber(true);
    const names = hasName ? found.map((m) => whichName(rest, m)) : [];
    const nameFits = !hasName || names.some((n) => n !== null);
    const otherName = nameFits ? null : otherNameIn(rest, found);

    if (certain.length > 0) {
      const only = certain.length === 1 ? certain[0]! : null;
      const typedStates = only ? findStateNames(rest) : [];
      const stateCheck =
        only && typedStates.length > 0 && !typedStates.includes(only.company.state)
          ? { typed: typedStates[0]!, actual: only.company.state }
          : null;
      const answer = (problem: NumberCheck["problem"] | null): NumberSearch => ({
        matches: certain,
        numberCheck: problem && { number, name: rest, problem },
        stateCheck,
      });
      if (nameFits || numbers.length > 1) return answer(only && names[0] === "old" ? "old_name" : null);
      if (!otherName) return answer("name_unconfirmed");
      return { ...answer("name_differs"), matches: withNameMatches(certain, rest, otherName) };
    }
    return {
      matches: found.length > 0 && nameFits ? found : withNameMatches(found, rest, otherName),
      numberCheck: { number, name: rest, problem: "not_found" },
      stateCheck: null,
    };
  }

  /** The number and the name disagree, so show both sides and let the person decide. */
  function withNameMatches(byNumber: Match[], rest: string, otherName: string | null): Match[] {
    const listed = new Set(byNumber.map((m) => m.company));
    const search = (text: string) => {
      const found = toQuery(text).words.length > 0 ? findByName(text) : null;
      return found && typeof found === "object" ? found.matches : [];
    };
    let byName = search(rest);
    if (byName.length === 0 && otherName) byName = search(otherName);
    const rank = (m: Match) => (listed.has(m.company) ? -1 : REASON_ORDER.indexOf(m.reason.type));
    return [...byNumber, ...byName.filter((m) => !listed.has(m.company))].sort((x, y) => rank(x) - rank(y));
  }

  return function search(text: string, filters: Filters = {}): SearchResult {
    const result = (status: SearchStatus, extra: Partial<SearchResult> = {}): SearchResult => ({
      status,
      matches: [],
      closest: [],
      startsWith: null,
      hiddenByFilters: 0,
      exactNameCount: 0,
      nameWithoutFormCount: 0,
      formerNameCount: 0,
      unknownWords: [],
      searchedText: text.trim(),
      ignoredWords: [],
      stateInText: null,
      yearInText: null,
      yearHiddenByFilters: 0,
      numberCheck: null,
      stateCheck: null,
      correctedTo: null,
      statusInText: null,
      ...extra,
    });
    /** Applies the filters and fills in the counts. `all` is every match before filters. */
    const answer = (all: Match[], extra: Partial<SearchResult>) => {
      const matches = all.filter((m) => passes(m.company, filters));
      const count = (type: ReasonType) => all.filter((m) => m.reason.type === type).length;
      return result(matches.length > 0 ? "ok" : all.length > 0 ? "filtered_out" : "no_match", {
        matches,
        hiddenByFilters: all.length - matches.length,
        exactNameCount: count("exact_name"),
        nameWithoutFormCount: count("name_without_legal_form"),
        formerNameCount: count("exact_old_name"),
        ...extra,
      });
    };

    if (!text.trim()) {
      if (!filters.state && !filters.status) return result("empty");
      const matches = browse(filters);
      return result(matches.length > 0 ? "ok" : "no_match", { matches });
    }
    if (text.length > MAX_QUERY_LENGTH) return result("too_long");
    if (/^[a-z]$/i.test(text.trim())) {
      const letter = text.trim().toUpperCase();
      return answer(browseLetter(letter), { startsWith: letter, searchedText: letter });
    }

    const { numbers, rest } = extractNumbers(text);
    if (numbers.length > 0) {
      const { matches, numberCheck, stateCheck } = findByNumber(numbers, rest);
      return answer(matches, { numberCheck, stateCheck });
    }

    let found = findByName(rest || text);
    if (typeof found === "string") return result(found);
    // A missing space must not change what is found, so the split text replaces a guess.
    // Anything that fits as typed stays as it is.
    if (found.matches.every((m) => m.reason.type === "misspelling")) {
      found = findSplit(rest || text) ?? found;
    }
    if (found.matches.length === 0) found = findCorrected(rest || text, found.query) ?? found;
    const corrected = findCorrectedWords(found);
    if (corrected) found = findAsCorrected(found, corrected);
    const { matches, query, searchedText, state, status, year, ignored } = found;

    if (matches.length === 0) {
      const isKnown = (typed: string) =>
        [...vocabulary].some((word) => startsOrMisspellsWord(typed, word, false));
      const allClosest = findClosest(query);
      const closest = allClosest.filter((c) => passes(c.company, filters));
      return result("no_match", {
        closest,
        hiddenByFilters: allClosest.length - closest.length,
        unknownWords: query.base.split(" ").filter((w) => !isKnown(w)),
      });
    }

    // A typed state or year is a hint, not a filter: its companies move up, and the rest stay.
    const isInState = (m: Match) => m.company.state === state;
    const inState = state ? matches.filter(isInState) : [];
    const isInYear = (m: Match) => year !== null && m.company.incorporated.startsWith(year);
    const place = (m: Match) => (state && !isInState(m) ? 2 : 0) + (year && !isInYear(m) ? 1 : 0);
    const ordered = [...matches].sort((a, b) => place(a) - place(b));
    const inYear = matches.filter(isInYear);
    const shownInYear = inYear.filter((m) => passes(m.company, filters)).length;
    return answer(ordered, {
      yearHiddenByFilters: inYear.length - shownInYear,
      searchedText,
      ignoredWords: ignored,
      yearInText: year ? { year, inYear: shownInYear } : null,
      correctedTo: corrected && describeCorrection(corrected, found),
      statusInText: status === filters.status ? null : status,
      stateInText: state && {
        state,
        inState: inState.length,
        filterState: filters.state && filters.state !== state ? filters.state : null,
      },
    });
  };
}
```

## Tool result

_2026-12-31T12:58:18.738Z_

```
HAND-WRITTEN (17 of at least 40)
type              right one first     right one in top 5  wrong one shown
exact name        -                   -                   -
old name          -                   -                   -
company number    -                   -                   -
typo              8/8 100.0%          8/8 100.0%          0/8 0.0%
extra words       2/2 100.0%          2/2 100.0%          0/2 0.0%
state words       4/5 80.0%           4/5 80.0%           0/5 0.0%
identical names   1/1 100.0%          1/1 100.0%          0/1 0.0%
no-match          1/1 100.0%          1/1 100.0%          0/1 0.0%
all               16/17 94.1%         16/17 94.1%         0/17 0.0%

GENERATED (2244)
type              right one first     right one in top 5  wrong one shown
exact name        200/200 100.0%      200/200 100.0%      0/200 0.0%
old name          23/23 100.0%        23/23 100.0%        0/23 0.0%
company number    400/400 100.0%      400/400 100.0%      0/400 0.0%
typo              400/400 100.0%      400/400 100.0%      0/400 0.0%
extra words       500/500 100.0%      500/500 100.0%      0/500 0.0%
state words       400/400 100.0%      400/400 100.0%      0/400 0.0%
identical names   257/257 100.0%      257/257 100.0%      0/257 0.0%
no-match          64/64 100.0%        64/64 100.0%        0/64 0.0%
all               2244/2244 100.0%    2244/2244 100.0%    0/2244 0.0%

"Right" needs every right company on the first page, so identical names count only when all are shown.
For no-match, "right" means nothing was shown.

FAILURES (1 of 2261)

medium | hand-written | 1 of 4 failed
  Manthan Logistics, Telangana branch  ->  nothing found
6:/** Shorter pieces fit too many words by chance. */
7:const MIN_PART = 3;
8:/** A half-typed part needs one more: "infrastar" is not "infras tar", for Tarangini Infra. */
9:const MIN_UNFINISHED = 4;
10:/** Nothing longer can be a name: the longest in the data has 45 characters. */
11:const MAX_WORD = 45;
12:/** Splits kept at each step, best first. Real names need one or two. */
13:const MAX_SPLITS = 5;
15:/** Only full names, spelled right: a code such as "up" or "tn" could be part of any word. */
16:const STATES = new Map(
28:  /** The parts that have to be in the company's name. */
30:  /** A state that was joined to the name. */
36:  /** Letters that have to change for every part to be a real word. */
40:const bestFirst = (splits: Split[]) =>
43:/**
44: * For words typed without the space: "vasundraelect" -> "vasundra elect". Every part
45: * must be a word from the list, small slips allowed. Only the last can be half typed.
46: */
51:  /** How far a part is from a real word, or null when it is not one. */
72:    if (word.length < MIN_PART * 2 || word.length > MAX_WORD) return [];
76:    /** The best ways to split the first n letters. */
92:  /** The text with its joined words split, best guess first. Empty when no word can be. */
import { NextResponse, type NextRequest } from "next/server";

/**
 * Sends lower-case company links to the real address. This happens here, not in
 * the page, because pages are saved to disk: where file names ignore case, a saved
 * redirect would overwrite the company page it points to.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const number = pathname.slice("/company/".length);
  if (!/^[a-z0-9]{21}$/i.test(number) || number === number.toUpperCase()) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = `/company/${number.toUpperCase()}`;
  return NextResponse.redirect(url, 308);
}

export const config = { matcher: "/company/:number" };
completed success
            extra words          median 37 ms, slowest 63 ms
            name in state        median 119 ms, slowest 183 ms
            not listed           median 1,366 ms, slowest 1,964 ms
18:28:18
```

## Claude

_2026-12-31T12:58:29.869Z_

The first GitHub run passed. I'll prepare a script that checks each example in the document against the real search, and run it once the scale test ends so it can't skew the timings.

## Claude used a tool: Bash

_2026-12-31T12:58:36.408Z_

```json
{
  "command": "cd \"/d/File Share\"; cat scale/fake-companies.ts | head -70; cat scale/run.ts | head -60; cat scale/measure-one.ts; grep -n \"getSearch\" -A6 src/lib/companies/service.ts\nS=\"C:/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad\"; mkdir -p \"$S\"\ncat > \"$S/doc-check.ts\" <<'E'\nimport { readFileSync } from \"node:fs\";\nimport { pathToFileURL } from \"node:url\";\nconst root = \"D:/File Share/\";\nconst { createSearch } = await import(pathToFileURL(root + \"src/lib/search/index.ts\").href);\nconst list = JSON.parse(readFileSync(root + \"src/data/companies.json\", \"utf8\"));\nconst s = createSearch(list);\nconst n = list[0].companyNumber;\nconst qs: [string, object?][] = [[\"kaveria trading\"],[\"kaveria trading\",{state:\"Karnataka\"}],[\"kaveria t\"],[\"vasundraelect\"],[\"vasunmdr\"],[\"yasodip agro\"],[\"Delhi Foods\"],\n[\"manthanlogisticstelengana\"],[\"manthan logistics telengana\"],[\"vasundhraele\"],[\"vasundhraelec\"],[\"kaveripackaging\"],[\"Chandra Textiles\"],[\"Manthan Logistics, Telangana branch\"],[\"Sahara\"],\n[\"Vasundhra Chemicals 133291\"],[\"133291\"],[\"https://company-search-ten-zeta.vercel.app/company/\"+n],[n+\" \"+list[1].companyNumber.slice(0,-3)+\"999\"],[\"M/s: Udayan Packaging\"],[\"Yashodeep Agro Kerala 1985\"],[\"vasunmdr U99999MH2001PTC999999\"],\n[\"Vasundhra Chemicals Mumbai\"],[\"Vasundhra Chemicals contact\"],[\"Vasundhra Chemicals since\"],[\"Vasundhra Chemicals Goa\"],[\"Vasundhra Chemicals Delhi Kerala\"],[\"U\"],[\"U1\"],[\"U16\"],[\"U164\"],[\"वसुंधरा Chemicals\"]];\nfor (const [q, f] of qs) { const r = s(q, f ?? {});\n console.log(q, JSON.stringify(f ?? \"\"), \"|\", r.status, r.matches.length, r.matches[0]?.company.name ?? \"-\", \"|\", r.matches[0]?.reason.type ?? \"\", \"| closest\", r.closest.length, \"| hidden\", r.hiddenByFilters, \"| num\", r.numberCheck?.problem ?? \"\", \"| fixed\", r.correctedTo?.words.map((w: any) => w.text).join(\" \") ?? \"\", \"| text\", r.searchedText); }\nE\necho written",
  "description": "Read the scale scripts and write a checking script"
}
```

## Claude used a tool: Bash

_2026-12-31T12:58:37.960Z_

```json
{
  "command": "O=\"C:\\Users\\polsu\\AppData\\Local\\Temp\\claude\\7b278a13fbe7c968\\f072a273-4657-4155-8c6a-0d4b29e5edde\\tasks\\bc589rcff.output\"; for i in $(seq 1 110); do grep -q \"^100,000\" \"$O\" && tail -1 \"$O\" | grep -q \"not listed\" && break; sleep 5; done; sleep 2; cat \"$O\"; date +%T; cd \"/d/File Share\"; git status --short",
  "description": "Wait for the scale test to finish",
  "timeout": 590000
}
```

## Tool result

_2026-12-31T12:58:38.629Z_

```
import { STATE_CODES, STATUSES, type Company, type State } from "../src/lib/companies/types";

const SECTORS = [
  "Agro", "Chemicals", "Electricals", "Foods", "Healthcare", "Infra",
  "Logistics", "Packaging", "Software", "Steels", "Textiles", "Trading",
];
const STARTS = ["Ba", "Cha", "De", "Fal", "Gi", "Har", "In", "Ja", "Ka", "Lo", "Man", "Nil", "Or", "Par", "Ran", "Sah", "Ta", "Uda", "Vas", "Yash", "Zeph"];
const MIDDLES = ["ba", "chi", "da", "ga", "ji", "ka", "li", "ma", "na", "pu", "ra", "shi", "ta", "va", "ya"];
const ENDS = ["dhar", "field", "giri", "kash", "line", "mani", "nath", "peak", "pur", "raj", "tara", "vik", "wala", "yan"];
/** As in the real list: about 24 companies for each first word. */
const COMPANIES_PER_BRAND = 24;

/** The same numbers every time, so two runs measure the same list. */
export function seededRandom(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
}

/** The real companies, then made-up ones in the same proportions until there are `size`. */
export function fakeCompanies(real: Company[], size: number): Company[] {
  const random = seededRandom(size);
  const pick = <T>(items: readonly T[]) => items[Math.floor(random() * items.length)]!;

  const brands = new Set<string>();
  while (brands.size < size / COMPANIES_PER_BRAND) {
    brands.add(pick(STARTS) + pick(MIDDLES) + (random() < 0.3 ? pick(MIDDLES) : "") + pick(ENDS));
  }
  const brandList = [...brands];
  const base = () => `${pick(brandList)} ${pick(SECTORS)}`;

  const all = real.slice(0, size);
  while (all.length < size) {
    const isPrivate = random() < 0.9;
    const state = pick(Object.keys(STATE_CODES) as State[]);
    const year = 1985 + Math.floor(random() * 40);
    const month = String(1 + Math.floor(random() * 12)).padStart(2, "0");
    const industry = 10000 + Math.floor(random() * 90000);
    const registration = String(200000 + all.length);
    all.push({
      companyNumber: `U${industry}${STATE_CODES[state]}${year}${isPrivate ? "PTC" : "PLC"}${registration}`,
      name: `${base()}${random() < 0.25 ? " India" : ""} ${isPrivate ? "Private Limited" : "Limited"}`,
      oldName: random() < 0.15 ? `${base()} ${random() < 0.5 ? "Pvt Ltd" : "Private Limited"}` : null,
      state,
      incorporated: `${year}-${month}-15`,
      status: random() < 0.6 ? "Active" : pick(STATUSES),
      paidUpCapitalInr: 100000 * (1 + Math.floor(random() * 500)),
    });
  }
  return all;
}
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildSync } from "esbuild";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { fakeCompanies } from "./fake-companies";

// npm run scale                 600, 10,000 and 100,000 companies
// npm run scale -- 2000 5000    other sizes
// The fake companies go to a temporary folder outside the project and are deleted at the end.

const SECONDS_PER_SIZE = 240;
const LOADS = 3;

interface Result {
  loadMs: number;
  dataMb: number;
  rssMb: number;
  planned: number;
  times: { kind: string; ms: number }[];
}

const given = process.argv.slice(2).map(Number);
const sizes = given.length > 0 ? given : [600, 10_000, 100_000];
const real = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
const folder = mkdtempSync(join(tmpdir(), "company-search-scale-"));

const at = (values: number[], share: number) =>
  [...values].sort((a, b) => a - b)[Math.max(0, Math.ceil(values.length * share) - 1)] ?? NaN;
const show = (n: number) => (n < 10 ? n.toFixed(1) : Math.round(n).toLocaleString("en-US"));

try {
  // Compiled first, like the live site. Run through tsx, the same code is noticeably slower.
  const script = join(folder, "measure-one.mjs");
  buildSync({ entryPoints: ["scale/measure-one.ts"], outfile: script, bundle: true, platform: "node", format: "esm" });
  for (const size of sizes) {
    const file = join(folder, `${size}.json`);
    writeFileSync(file, JSON.stringify(fakeCompanies(real, size)));
    const measure = (seconds: number): Result =>
      JSON.parse(
        execFileSync(
          process.execPath,
          ["--expose-gc", script, file, String(seconds)],
          { encoding: "utf8" },
        ),
      );
    const loads = Array.from({ length: LOADS }, () => measure(0));
    const { times, planned } = measure(SECONDS_PER_SIZE);
    const all = times.map((t) => t.ms);

    console.log(`\n${size.toLocaleString("en-US")} companies (${show(statSync(file).size / 1024 / 1024)} MB of JSON)`);
    console.log(`  load      ${show(at(loads.map((l) => l.loadMs), 0.5))} ms`);
    console.log(`  memory    ${show(at(loads.map((l) => l.dataMb), 0.5))} MB for the data, ${show(at(loads.map((l) => l.rssMb), 0.5))} MB for the whole process`);
    console.log(`  search    median ${show(at(all, 0.5))} ms, p95 ${show(at(all, 0.95))} ms, slowest ${show(Math.max(...all))} ms`);
    console.log(`            ${all.length} of ${planned} searches${all.length < planned ? ", stopped at the time limit" : ""}`);
    for (const kind of new Set(times.map((t) => t.kind))) {
      const own = times.filter((t) => t.kind === kind).map((t) => t.ms);
      console.log(`            ${kind.padEnd(20)} median ${show(at(own, 0.5))} ms, slowest ${show(Math.max(...own))} ms`);
    }
import { readFileSync } from "node:fs";
import type { Company } from "../src/lib/companies/types";
import { createSearch } from "../src/lib/search";
import { seededRandom } from "./fake-companies";

// Started by scale/run.ts in a fresh process for each size, so nothing is shared or warmed up.
const [file, secondsText] = process.argv.slice(2);
const MB = 1024 * 1024;
const heap = () => {
  global.gc!();
  return process.memoryUsage().heapUsed / MB;
};

const before = heap();
const started = performance.now();
const companies = JSON.parse(readFileSync(file!, "utf8")) as Company[];
const search = createSearch(companies);
const loadMs = performance.now() - started;
const dataMb = heap() - before;

const PER_KIND = 20;
const random = seededRandom(7);
const some = () => companies[Math.floor(random() * companies.length)]!;
const renamed = companies.filter((c) => c.oldName);
const base = (c: Company) => c.name.replace(/( Private)? Limited$/, "");
const KINDS: Record<string, () => string> = {
  "full name": () => some().name,
  "name without ending": () => base(some()),
  "old name": () => renamed[Math.floor(random() * renamed.length)]!.oldName!,
  "company number": () => some().companyNumber,
  "first word": () => base(some()).split(" ")[0]!,
  "common word": () => base(some()).split(" ")[1]!,
  "half typed": () => base(some()).slice(0, 5),
  typo: () => base(some()).replace(/^(..)./, "$1"),
  "extra words": () => `M/s ${base(some())}`,
  "name in state": () => {
    const c = some();
    return `${base(c)} in ${c.state}`;
  },
  "not listed": () => `Zomato ${base(some()).split(" ")[1]}`,
};
// Taken in turns, so every kind is measured equally if time runs out.
const queries = Array.from({ length: PER_KIND }, () =>
  Object.entries(KINDS).map(([kind, make]) => ({ kind, query: make() })),
).flat();

const seconds = Number(secondsText);
const times: { kind: string; ms: number }[] = [];
if (seconds > 0) {
  for (const { query } of queries.slice(0, 11)) search(query); // warm up
  const end = performance.now() + seconds * 1000;
  for (const { kind, query } of queries) {
    if (performance.now() > end) break;
    const start = performance.now();
    search(query);
    times.push({ kind, ms: performance.now() - start });
  }
}
console.log(JSON.stringify({ loadMs, dataMb, rssMb: process.memoryUsage().rss / MB, planned: queries.length, times }));
14:export function getSearch() {
15-  search ??= createSearch(companies);
16-  return search;
17-}
18-
19-export function getRelated(company: Company) {
20-  related ??= createRelated(companies);
written
```

## Tool result

_2026-12-31T13:08:15.157Z_

```
> company-search@0.1.0 scale
> tsx scale/run.ts 600 5000 7000 10000 20000 40000 100000


600 companies (0.1 MB of JSON)
  load      46 ms
  memory    0.7 MB for the data, 52 MB for the whole process
  search    median 1.6 ms, p95 35 ms, slowest 40 ms
            220 of 220 searches
            full name            median 1.6 ms, slowest 2.9 ms
            name without ending  median 1.4 ms, slowest 2.3 ms
            old name             median 1.4 ms, slowest 2.9 ms
            company number       median 0.4 ms, slowest 0.9 ms
            first word           median 1.2 ms, slowest 1.7 ms
            common word          median 1.6 ms, slowest 3.0 ms
            half typed           median 1.1 ms, slowest 3.3 ms
            typo                 median 23 ms, slowest 36 ms
            extra words          median 1.6 ms, slowest 3.4 ms
            name in state        median 3.7 ms, slowest 4.9 ms
            not listed           median 34 ms, slowest 40 ms

5,000 companies (1.0 MB of JSON)
  load      197 ms
  memory    4.3 MB for the data, 62 MB for the whole process
  search    median 7.6 ms, p95 186 ms, slowest 257 ms
            220 of 220 searches
            full name            median 7.4 ms, slowest 10 ms
            name without ending  median 7.6 ms, slowest 9.0 ms
            old name             median 6.7 ms, slowest 10 ms
            company number       median 1.8 ms, slowest 3.9 ms
            first word           median 4.7 ms, slowest 7.5 ms
            common word          median 8.9 ms, slowest 11 ms
            half typed           median 5.6 ms, slowest 11 ms
            typo                 median 148 ms, slowest 234 ms
            extra words          median 6.2 ms, slowest 8.6 ms
            name in state        median 21 ms, slowest 27 ms
            not listed           median 183 ms, slowest 257 ms

7,000 companies (1.3 MB of JSON)
  load      211 ms
  memory    6.3 MB for the data, 66 MB for the whole process
  search    median 8.6 ms, p95 226 ms, slowest 392 ms
            220 of 220 searches
            full name            median 7.4 ms, slowest 13 ms
            name without ending  median 7.7 ms, slowest 12 ms
            old name             median 7.1 ms, slowest 12 ms
            company number       median 2.0 ms, slowest 4.8 ms
            first word           median 6.1 ms, slowest 13 ms
            common word          median 10 ms, slowest 19 ms
            half typed           median 6.4 ms, slowest 9.7 ms
            typo                 median 172 ms, slowest 281 ms
            extra words          median 7.5 ms, slowest 11 ms
            name in state        median 22 ms, slowest 30 ms
            not listed           median 220 ms, slowest 392 ms

10,000 companies (1.9 MB of JSON)
  load      280 ms
  memory    8.8 MB for the data, 74 MB for the whole process
  search    median 12 ms, p95 339 ms, slowest 527 ms
            220 of 220 searches
            full name            median 11 ms, slowest 17 ms
            name without ending  median 11 ms, slowest 15 ms
            old name             median 11 ms, slowest 18 ms
            company number       median 2.0 ms, slowest 7.2 ms
            first word           median 8.5 ms, slowest 12 ms
            common word          median 14 ms, slowest 21 ms
            half typed           median 8.7 ms, slowest 18 ms
            typo                 median 227 ms, slowest 527 ms
            extra words          median 10 ms, slowest 15 ms
            name in state        median 31 ms, slowest 44 ms
            not listed           median 316 ms, slowest 437 ms

20,000 companies (3.8 MB of JSON)
  load      593 ms
  memory    17 MB for the data, 99 MB for the whole process
  search    median 22 ms, p95 664 ms, slowest 837 ms
            220 of 220 searches
            full name            median 21 ms, slowest 30 ms
            name without ending  median 21 ms, slowest 31 ms
            old name             median 20 ms, slowest 30 ms
            company number       median 4.3 ms, slowest 9.3 ms
            first word           median 17 ms, slowest 26 ms
            common word          median 30 ms, slowest 47 ms
            half typed           median 17 ms, slowest 25 ms
            typo                 median 388 ms, slowest 788 ms
            extra words          median 21 ms, slowest 28 ms
            name in state        median 62 ms, slowest 100 ms
            not listed           median 639 ms, slowest 837 ms

40,000 companies (7.7 MB of JSON)
  load      1,087 ms
  memory    34 MB for the data, 116 MB for the whole process
  search    median 41 ms, p95 1,377 ms, slowest 1,964 ms
            220 of 220 searches
            full name            median 40 ms, slowest 56 ms
            name without ending  median 38 ms, slowest 62 ms
            old name             median 37 ms, slowest 57 ms
            company number       median 7.7 ms, slowest 20 ms
            first word           median 31 ms, slowest 46 ms
            common word          median 62 ms, slowest 97 ms
            half typed           median 32 ms, slowest 47 ms
            typo                 median 807 ms, slowest 1,905 ms
            extra words          median 37 ms, slowest 63 ms
            name in state        median 119 ms, slowest 183 ms
            not listed           median 1,366 ms, slowest 1,964 ms

100,000 companies (19 MB of JSON)
  load      2,907 ms
  memory    86 MB for the data, 227 MB for the whole process
  search    median 134 ms, p95 3,694 ms, slowest 5,359 ms
            220 of 220 searches
            full name            median 111 ms, slowest 153 ms
            name without ending  median 116 ms, slowest 175 ms
            old name             median 120 ms, slowest 222 ms
            company number       median 23 ms, slowest 32 ms
            first word           median 102 ms, slowest 134 ms
            common word          median 208 ms, slowest 295 ms
            half typed           median 102 ms, slowest 196 ms
            typo                 median 2,040 ms, slowest 4,446 ms
            extra words          median 130 ms, slowest 227 ms
            name in state        median 381 ms, slowest 477 ms
            not listed           median 3,694 ms, slowest 5,359 ms

[exited with code 0]
18:38:14
```

## User (sent while Claude was working) or system notice

_2026-12-31T13:00:53.917Z_

<task-notification>
<task-id>bc589rcff</task-id>
<tool-use-id>toolu_01JFMwT88gffGZ7HnaB6X25A</tool-use-id>
<output-file>C:\Users\polsu\AppData\Local\Temp\claude\7b278a13fbe7c968\f072a273-4657-4155-8c6a-0d4b29e5edde\tasks\bc589rcff.output</output-file>
<status>completed</status>
<summary>Background command "Run the existing scale test at every size in the document" completed (exit code 0)</summary>
</task-notification>

## Claude (thinking)

_2026-12-31T13:08:21.933Z_

The scale run finished with all 220 searches completing at every size, though most numbers got worse. Next I'll check the document's examples and word counts, then test the headers on a separate copy on D.



## Claude used a tool: Bash

_2026-12-31T13:08:23.518Z_

```json
{
  "command": "cd \"/d/File Share\"; S=\"C:/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad\"\ncat >> \"$S/doc-check.ts\" <<'E'\nconst { fakeCompanies } = await import(pathToFileURL(root + \"scale/fake-companies.ts\").href);\nconst { parseName } = await import(pathToFileURL(root + \"src/lib/search/normalize.ts\").href);\nconst words = fakeCompanies(list, 100000).flatMap((c: any) => [c.name, c.oldName].filter(Boolean).flatMap((n: string) => parseName(n).words));\nconsole.log(\"words\", words.length, new Set(words).size);\nE\ntimeout 100 npx tsx \"$S/doc-check.ts\"; node -v; date +%T",
  "description": "Check the document's examples against the real search",
  "timeout": 110000
}
```

## Claude used a tool: Bash

_2026-12-31T13:08:25.102Z_

```json
{
  "command": "ls \"/d/Claude files\" 2>/dev/null; mkdir -p \"/d/Claude files\"; cd \"/d/Claude files\" && git clone -q --no-hardlinks -b final-design \"/d/File Share\" headers-check && cd headers-check && git log --oneline -1 && (npm ci --no-audit --no-fund 2>&1 | tail -3) && (npm run build 2>&1 | tail -22); date +%T",
  "description": "Build a separate copy on D",
  "timeout": 420000
}
```

## Tool result

_2026-12-31T13:08:29.301Z_

```
node:internal/modules/run_main:107
    triggerUncaughtException(
    ^

Error: Transform failed with 3 errors:
C:\Users\polsu\AppData\Local\Temp\claude\s\641111201695\scratchpad\doc-check.ts:4:25: ERROR: Top-level await is currently not supported with the "cjs" output format
C:\Users\polsu\AppData\Local\Temp\claude\s\641111201695\scratchpad\doc-check.ts:14:26: ERROR: Top-level await is currently not supported with the "cjs" output format
C:\Users\polsu\AppData\Local\Temp\claude\s\641111201695\scratchpad\doc-check.ts:15:22: ERROR: Top-level await is currently not supported with the "cjs" output format
    at failureErrorWithLog (D:\File Share\node_modules\esbuild\lib\main.js:1752:15)
    at D:\File Share\node_modules\esbuild\lib\main.js:1019:50
    at responseCallbacks.<computed> (D:\File Share\node_modules\esbuild\lib\main.js:886:9)
    at handleIncomingPacket (D:\File Share\node_modules\esbuild\lib\main.js:941:12)
    at Socket.readFromStdout (D:\File Share\node_modules\esbuild\lib\main.js:864:7)
    at Socket.emit (node:events:508:28)
    at addChunk (node:internal/streams/readable:563:12)
    at readableAddChunkPushByteMode (node:internal/streams/readable:514:3)
    at Readable.push (node:internal/streams/readable:394:5)
    at Pipe.onStreamRead (node:internal/stream_base_commons:189:23) {
  name: 'TransformError'
}

Node.js v24.14.0
v24.14.0
18:38:29
```

## Tool result

_2026-12-31T13:09:29.419Z_

```
search-chat
0fb9ffb Send basic security headers with every page

added 81 packages in 34s
✓ Generating static pages using 8 workers (605/605) in 10.2s
  Finalizing page optimization ...

Route (app)
┌ ƒ /
├ ○ /_not-found
├ ƒ /api/search
├ ○ /companies
├   /company/[number]
│ ├ ● /company/U63241UP2023PTC100000
│ ├ ● /company/U26441RJ1988PLC100137
│ ├ ● /company/U63583TN2003PTC100274
│ └ ● [+597 more paths]
└ ○ /icon.svg


ƒ Proxy (Middleware)

○  (Static)   prerendered as static content
●  (SSG)      prerendered as static HTML (uses generateStaticParams)
ƒ  (Dynamic)  server-rendered on demand

18:39:29
Shell cwd was reset to d:\File Share
```

## Claude

_2026-12-31T13:09:31.964Z_

The copy builds. I'll start it on port 3457 and check the headers there, and rerun the examples script in the same call.

## Claude used a tool: Bash

_2026-12-31T13:09:35.454Z_

```json
{
  "command": "cd \"/d/Claude files/headers-check\"; (npx next start -p 3457 > server.log 2>&1 &) ; for i in $(seq 30); do curl -s -o /dev/null localhost:3457/ && break; sleep 0.5; done\nfor p in / /companies /company/U63241UP2023PTC100000 \"/company/u63241up2023ptc100000\" \"/api/search?q=vasundhra\" \"/api/search\" /nothing /icon.svg; do echo \"== $p\"; curl -s -D - -o /dev/null \"localhost:3457$p\" | tr -d '\\r' | grep -iE \"^HTTP|x-content|referrer|x-frame|permissions|content-security|powered\"; done\nnetstat -ano | grep \":3457 .*LISTEN\"; ls \"$PROGRAMFILES/Google/Chrome/Application/chrome.exe\" \"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe\" 2>/dev/null; ls \"/d/Claude files/search-chat\" | head -30; find \"/d/Claude files\" /c/Users/polsu/AppData/Local/Temp/claude/s -maxdepth 5 -type d \\( -name playwright-core -o -name puppeteer-core -o -name playwright \\) 2>/dev/null | head",
  "description": "Start the copy on port 3457 and read its headers",
  "timeout": 60000
}
```

## Claude used a tool: Bash

_2026-12-31T13:09:36.843Z_

```json
{
  "command": "S=\"/c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad\"; mv \"$S/doc-check.ts\" \"$S/doc-check.mts\"; cd \"/d/File Share\"; timeout 100 npx tsx \"C:/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/doc-check.mts\" 2>&1 | head -60",
  "description": "Check the document's examples against the real search",
  "timeout": 110000
}
```

## Tool result

_2026-12-31T13:09:44.036Z_

```
== /
HTTP/1.1 200 OK
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
X-Frame-Options: DENY
Permissions-Policy: camera=(), microphone=(), geolocation=(), clipboard-write=(self)
== /companies
HTTP/1.1 200 OK
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
X-Frame-Options: DENY
Permissions-Policy: camera=(), microphone=(), geolocation=(), clipboard-write=(self)
== /company/U63241UP2023PTC100000
HTTP/1.1 200 OK
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
X-Frame-Options: DENY
Permissions-Policy: camera=(), microphone=(), geolocation=(), clipboard-write=(self)
== /company/u63241up2023ptc100000
HTTP/1.1 308 Permanent Redirect
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
X-Frame-Options: DENY
Permissions-Policy: camera=(), microphone=(), geolocation=(), clipboard-write=(self)
== /api/search?q=vasundhra
HTTP/1.1 200 OK
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
X-Frame-Options: DENY
Permissions-Policy: camera=(), microphone=(), geolocation=(), clipboard-write=(self)
== /api/search
HTTP/1.1 400 Bad Request
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
X-Frame-Options: DENY
Permissions-Policy: camera=(), microphone=(), geolocation=(), clipboard-write=(self)
== /nothing
HTTP/1.1 404 Not Found
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
X-Frame-Options: DENY
Permissions-Policy: camera=(), microphone=(), geolocation=(), clipboard-write=(self)
== /icon.svg
HTTP/1.1 200 OK
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
X-Frame-Options: DENY
Permissions-Policy: camera=(), microphone=(), geolocation=(), clipboard-write=(self)
  TCP    0.0.0.0:3457           0.0.0.0:0              LISTENING       118324
  TCP    [::]:3457              [::]:0                 LISTENING       118324
/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe
C:\Program Files/Google/Chrome/Application/chrome.exe
browser-checks
scripts
/c/Users/polsu/AppData/Local/Temp/claude/s/175004080492/scratchpad/node_modules/playwright-core
Shell cwd was reset to d:\File Share
```

## Tool result

_2026-12-31T13:09:52.797Z_

```
kaveria trading "" | ok 6 Kaveriya Trading Private Limited | misspelling | closest 0 | hidden 0 | num  | fixed Kaveriya Trading | text Kaveriya Trading
kaveria trading {"state":"Karnataka"} | ok 2 Kaveriya Trading Private Limited | misspelling | closest 0 | hidden 4 | num  | fixed Kaveriya Trading | text Kaveriya Trading
kaveria t "" | ok 7 Kaveriya Textiles Private Limited | misspelling | closest 0 | hidden 0 | num  | fixed  | text kaveria t
vasundraelect "" | ok 3 Vasundhra Electricals Private Limited | misspelling | closest 0 | hidden 0 | num  | fixed Vasundhra Electricals | text Vasundhra Electricals
vasunmdr "" | ok 37 Vasundhra Agro Private Limited | misspelling | closest 0 | hidden 0 | num  | fixed Vasundhra | text Vasundhra
yasodip agro "" | ok 7 Yashodeep Agro Limited | misspelling | closest 0 | hidden 0 | num  | fixed Yashodeep Agro | text Yashodeep Agro
Delhi Foods "" | ok 49 Aarohan Foods Private Limited | partial | closest 0 | hidden 0 | num  | fixed  | text Foods
manthanlogisticstelengana "" | no_match 0 - |  | closest 0 | hidden 0 | num  | fixed  | text manthanlogisticstelengana
manthan logistics telengana "" | ok 7 Manthan Logistics Private Limited | name_without_legal_form | closest 0 | hidden 0 | num  | fixed  | text manthan logistics
vasundhraele "" | no_match 0 - |  | closest 0 | hidden 0 | num  | fixed  | text vasundhraele
vasundhraelec "" | ok 3 Vasundhra Electricals Private Limited | misspelling | closest 0 | hidden 0 | num  | fixed Vasundhra Electricals | text Vasundhra Electricals
kaveripackaging "" | ok 2 Kaveriya Packaging India Private Limited | misspelling | closest 0 | hidden 0 | num  | fixed Kaveriya Packaging | text Kaveriya Packaging
Chandra Textiles "" | ok 5 Chandika Textiles Private Limited | misspelling | closest 0 | hidden 0 | num  | fixed Chandika Textiles | text Chandika Textiles
Manthan Logistics, Telangana branch "" | no_match 0 - |  | closest 7 | hidden 0 | num  | fixed  | text Manthan Logistics, Telangana branch
Sahara "" | ok 24 Sahyadriya Agro Limited | misspelling | closest 0 | hidden 0 | num  | fixed Sahyadriya | text Sahyadriya
Vasundhra Chemicals 133291 "" | no_match 0 - |  | closest 5 | hidden 0 | num  | fixed  | text Vasundhra Chemicals 133291
133291 "" | ok 1 Vasundhra Chemicals Private Limited | partial | closest 0 | hidden 0 | num  | fixed  | text 133291
https://company-search-ten-zeta.vercel.app/company/U63241UP2023PTC100000 "" | ok 1 Chandika Textiles Private Limited | exact_number | closest 0 | hidden 0 | num name_unconfirmed | fixed  | text https://company-search-ten-zeta.vercel.app/company/U63241UP2023PTC100000
U63241UP2023PTC100000 U26441RJ1988PLC100999 "" | ok 1 Chandika Textiles Private Limited | exact_number | closest 0 | hidden 0 | num  | fixed  | text U63241UP2023PTC100000 U26441RJ1988PLC100999
M/s: Udayan Packaging "" | ok 4 Udayan Packaging Limited | name_without_legal_form | closest 0 | hidden 0 | num  | fixed  | text M/s: Udayan Packaging
Yashodeep Agro Kerala 1985 "" | ok 7 Yashodeep Agro Private Limited | name_without_legal_form | closest 0 | hidden 0 | num  | fixed  | text Yashodeep Agro
vasunmdr U99999MH2001PTC999999 "" | no_match 0 - |  | closest 0 | hidden 0 | num not_found | fixed  | text vasunmdr U99999MH2001PTC999999
Vasundhra Chemicals Mumbai "" | no_match 0 - |  | closest 5 | hidden 0 | num  | fixed  | text Vasundhra Chemicals Mumbai
Vasundhra Chemicals contact "" | no_match 0 - |  | closest 5 | hidden 0 | num  | fixed  | text Vasundhra Chemicals contact
Vasundhra Chemicals since "" | no_match 0 - |  | closest 5 | hidden 0 | num  | fixed  | text Vasundhra Chemicals since
Vasundhra Chemicals Goa "" | no_match 0 - |  | closest 5 | hidden 0 | num  | fixed  | text Vasundhra Chemicals Goa
Vasundhra Chemicals Delhi Kerala "" | no_match 0 - |  | closest 5 | hidden 0 | num  | fixed  | text Vasundhra Chemicals Delhi Kerala
U "" | ok 27 Udayan Agro (India) Limited | starts_with | closest 0 | hidden 0 | num  | fixed  | text U
U1 "" | no_match 0 - |  | closest 0 | hidden 0 | num  | fixed  | text U1
U16 "" | no_match 0 - |  | closest 0 | hidden 0 | num  | fixed  | text U16
U164 "" | ok 1 Manthan Logistics Private Limited | partial | closest 0 | hidden 0 | num  | fixed  | text U164
वसुंधरा Chemicals "" | ok 70 Bluepeak Chemicals Private Limited | partial | closest 0 | hidden 0 | num  | fixed  | text वसुंधरा Chemicals
words 474485 4207
```

## Claude (thinking)

_2026-12-31T13:10:00.957Z_

The headers show on all eight addresses I tried and carry no Content-Security-Policy, and the examples match the search. Next I'll test the copy buttons with a real click in headless Chrome.



## Claude used a tool: Bash

_2026-12-31T13:10:06.260Z_

```json
{
  "command": "cd /c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; cat > copy.mjs <<'E'\nimport { createRequire } from \"node:module\";\nconst { chromium } = createRequire(\"C:/Users/polsu/AppData/Local/Temp/claude/s/175004080492/scratchpad/x.js\")(\"playwright-core\");\nconst b = await chromium.launch({ channel: \"chrome\" });\nconst c = await b.newContext();\nawait c.grantPermissions([\"clipboard-read\"], { origin: \"http://localhost:3457\" });\nconst p = await c.newPage(); const errors = []; p.on(\"console\", m => [\"error\",\"warning\"].includes(m.type()) && errors.push(m.text())); p.on(\"pageerror\", e => errors.push(String(e)));\nconst calls = []; await p.exposeFunction(\"note\", x => calls.push(x));\nawait p.addInitScript(() => { const w = navigator.clipboard.writeText.bind(navigator.clipboard); navigator.clipboard.writeText = async t => { try { await w(t); window.note(\"ok \" + t); } catch (e) { window.note(\"FAIL \" + e); throw e; } }; });\nawait p.goto(\"http://localhost:3457/company/U63241UP2023PTC100000\", { waitUntil: \"load\" }); await p.waitForTimeout(800);\nconsole.log(\"allowed by policy:\", await p.evaluate(() => document.featurePolicy?.allowsFeature(\"clipboard-write\")), \"camera:\", await p.evaluate(() => document.featurePolicy?.allowsFeature(\"camera\")));\nconst btn = p.locator(\"button\").filter({ hasText: /copy/i }); console.log(\"copy buttons\", await btn.count());\nfor (let i = 0; i < await btn.count(); i++) { await btn.nth(i).click(); await p.waitForTimeout(400); console.log(calls.at(-1)); }\nawait p.goto(\"http://localhost:3457/?q=vasundhra+chemicals\"); await p.waitForTimeout(1500);\nconst n = p.locator('button[aria-label*=\"opy\" i]'); console.log(\"list copy buttons\", await n.count()); if (await n.count()) { await n.first().click(); await p.waitForTimeout(400); console.log(calls.at(-1)); }\nconsole.log(\"console problems:\", errors); await b.close();\nE\ntimeout 50 node copy.mjs; cd \"/d/File Share\"; gh run list -b extras -L 3; date +%T",
  "description": "Click the copy buttons in headless Chrome",
  "timeout": 60000
}
```

## Claude used a tool: Bash

_2026-12-31T13:10:16.316Z_

```json
{
  "command": "cd \"/d/File Share\"; cat > \"C:/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/scale-doc.mjs\" <<'E'\nimport { readFileSync, writeFileSync } from \"node:fs\";\nconst f = \"D:/File Share/ARCHITECTURE.md\"; let t = readFileSync(f, \"utf8\");\nconst crlf = t.includes(\"\\r\\n\"); if (crlf) t = t.replaceAll(\"\\r\\n\", \"\\n\");\nconst r = (a, b) => { if (t.split(a).length !== 2) throw Error(\"not once: \" + a); t = t.replace(a, () => b); };\nr(\"| 600 | 23 ms | 0.3 MB | 54 MB | 0.8 ms | 16 ms | 23 ms |\", \"| 600 | 46 ms | 0.7 MB | 52 MB | 1.6 ms | 35 ms | 40 ms |\");\nr(\"| 5,000 | 125 ms | 4.3 MB | 62 MB | 4.9 ms | 139 ms | 170 ms |\", \"| 5,000 | 197 ms | 4.3 MB | 62 MB | 7.6 ms | 186 ms | 257 ms |\\n| 7,000 | 211 ms | 6.3 MB | 66 MB | 8.6 ms | 226 ms | 392 ms |\");\nr(\"| 10,000 | 209 ms | 8.5 MB | 76 MB | 9.3 ms | 275 ms | 365 ms |\", \"| 10,000 | 280 ms | 8.8 MB | 74 MB | 12 ms | 339 ms | 527 ms |\");\nr(\"| 20,000 | 510 ms | 17 MB | 101 MB | 18 ms | 548 ms | 640 ms |\", \"| 20,000 | 593 ms | 17 MB | 99 MB | 22 ms | 664 ms | 837 ms |\");\nr(\"| 40,000 | 895 ms | 34 MB | 127 MB | 33 ms | 1,032 ms | 1,340 ms |\", \"| 40,000 | 1,087 ms | 34 MB | 116 MB | 41 ms | 1,377 ms | 1,964 ms |\");\nr(\"| 100,000 | 2,180 ms | 85 MB | 230 MB | 77 ms | **2,140 ms** | 3,147 ms |\", \"| 100,000 | 2,907 ms | 86 MB | 227 MB | 134 ms | **3,694 ms** | 5,359 ms |\");\nr(\"Measured on 31 December 2026 on a laptop (Ryzen 5 6600H, Node 24), with 220 searches per size: 20 each of 11 kinds.\", \"Measured on 31 December 2026 on a Windows 11 laptop (AMD Ryzen 5 6600H) with Node 24.14.0, using 220 searches per size: 20 each of 11 kinds. Other programs were running, so an idle machine may be faster.\");\nr(\"**It gets too slow somewhere above 7,000 companies.** At 7,000, 95% of searches finish within 183 ms; by 10,000 that is 275 ms, and at 40,000 it is about a second.\", \"**It gets too slow somewhere above 5,000 companies.** At 5,000, 95% of searches finish within 186 ms; by 10,000 that is 339 ms, and at 40,000 it is well over a second.\");\nr(\"| Company number | 15 ms |\", \"| Company number | 23 ms |\");\nr(\"| Full name | 72 ms |\", \"| Full name | 111 ms |\");\nr('| Name with \"in\" and a state | 234 ms |', '| Name with \"in\" and a state | 381 ms |');\nr(\"| Misspelt name | 1,454 ms |\", \"| Misspelt name | 2,040 ms |\");\nr(\"| Name that is not in the list | 2,142 ms |\", \"| Name that is not in the list | 3,694 ms |\");\nr(\"take less than 1 MB and a typical search about 1 ms.\", \"take less than 1 MB and a typical search takes under 2 ms.\");\nwriteFileSync(f, crlf ? t.replaceAll(\"\\n\", \"\\r\\n\") : t);\nE\nnode \"C:/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/scale-doc.mjs\" && git diff --stat && git commit -qm \"Measure the search again at every size\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\" -- ARCHITECTURE.md && git log --oneline -1",
  "description": "Put the new scale numbers in the document and commit"
}
```

## Tool result

_2026-12-31T13:10:24.543Z_

```
allowed by policy: true camera: false
copy buttons 2
FAIL NotAllowedError: Failed to execute 'writeText' on 'Clipboard': Write permission denied.
FAIL NotAllowedError: Failed to execute 'writeText' on 'Clipboard': Write permission denied.
list copy buttons 5
FAIL NotAllowedError: Failed to execute 'writeText' on 'Clipboard': Write permission denied.
console problems: []
completed	success	Save companies on this device	Checks	extras	push	52969933875	1m3s	2026-12-31T13:06:02Z
completed	success	Send basic security headers with every page	Checks	extras	push	52968800100	1m8s	2026-12-31T12:58:13Z
completed	success	Check every push and pull request on GitHub	Checks	extras	push	52968604424	1m11s	2026-12-31T12:56:43Z
18:40:24
```

## Tool result

_2026-12-31T13:10:25.833Z_

```
 ARCHITECTURE.md | 29 +++++++++++++++--------------
 1 file changed, 15 insertions(+), 14 deletions(-)
4d34c25 Measure the search again at every size
```

## Claude (thinking)

_2026-12-31T13:10:30.088Z_

The clipboard test's permissions are probably why the copy failed, so I'll rerun it to check. I also spotted a commit on `extras` that I didn't make, "Save companies on this device", which I'm flagging for you.



## Claude used a tool: Bash

_2026-12-31T13:10:31.101Z_

```json
{
  "command": "cd \"/d/File Share\"; git fetch -q origin extras; echo \"local $(git branch --show-current)\"; git log --format='%h %ad %an %s' --date=format:%T -5; echo; git log --format='%h %ad %s' --date=format:%T -4 origin/extras; git branch -avv | cut -c1-110; git show --stat --format=%h HEAD~1 | tail -25; git status --short; git diff --stat origin/extras HEAD",
  "description": "Look at the commit from the other chat"
}
```

## Claude used a tool: Bash

_2026-12-31T13:10:32.644Z_

```json
{
  "command": "cd /c/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad; sed 's/await c.grantPermissions.*$//' copy.mjs > copy-default.mjs; sed 's/\\[\"clipboard-read\"\\]/[\"clipboard-read\",\"clipboard-write\"]/' copy.mjs > copy-granted.mjs; for f in default granted; do (timeout 50 node copy-$f.mjs > $f.txt 2>&1) & done; wait; tail -n 9 default.txt granted.txt",
  "description": "Repeat the copy test with normal and granted permissions",
  "timeout": 60000
}
```

## Tool result

_2026-12-31T13:10:35.047Z_

```
local extras
4d34c25 18:40:25 Sudarshan Measure the search again at every size
318e3b4 18:35:15 Sudarshan Save companies on this device
6b9f5ec 18:33:58 Sudarshan Drop the light that ran around the search bar
bd092b4 18:32:15 Sudarshan Show a picture made for dark mode
0fb9ffb 18:28:02 Sudarshan Send basic security headers with every page

318e3b4 18:35:15 Save companies on this device
6b9f5ec 18:33:58 Drop the light that ran around the search bar
bd092b4 18:32:15 Show a picture made for dark mode
0fb9ffb 18:28:02 Send basic security headers with every page
* extras                          4d34c25 [origin/extras: ahead 1] Measure the search again at every size
  final-design                    0fb9ffb Send basic security headers with every page
  joined-words                    d979f1f List companies by their first letter when one letter is typed
  light-theme                     25c8e8e Add a day and night button
  main                            2d21d7a [origin/main] Merge branch 'final-design': teal design, dark mode, s
  opening                         140a580 Show a tick after copying a number or link
  stronger-backend                58d98e9 [origin/stronger-backend: ahead 11] Add 69 AI-written searches to th
  ui-final                        302572e Explain the status on the company page and drop repeated details
  ui-polish                       f53fee3 Keep everything on screen when a phone's text is set to 200%
  remotes/origin/HEAD             -> origin/main
  remotes/origin/extras           318e3b4 Save companies on this device
  remotes/origin/final-design     3fb2942 Keep company numbers at 16px on small phones
  remotes/origin/main             2d21d7a Merge branch 'final-design': teal design, dark mode, state buttons, 
  remotes/origin/stronger-backend 13b89f1 Say what a misspelt search was corrected to
318e3b4

 src/app/company/[number]/page.tsx  |  2 ++
 src/app/layout.tsx                 |  2 ++
 src/app/saved/page.tsx             | 24 ++++++++++++++
 src/components/company-list.tsx    | 41 ++++++++++++++++++++----
 src/components/save-button.tsx     | 60 +++++++++++++++++++++++++++++++++++
 src/components/saved-companies.tsx | 64 ++++++++++++++++++++++++++++++++++++++
 src/components/saved-link.tsx      | 23 ++++++++++++++
 src/components/use-saved.ts        |  7 +++++
 src/lib/saved.ts                   | 51 ++++++++++++++++++++++++++++++
 9 files changed, 268 insertions(+), 6 deletions(-)
 ARCHITECTURE.md | 29 +++++++++++++++--------------
 1 file changed, 15 insertions(+), 14 deletions(-)
```

## Tool result

_2026-12-31T13:10:42.344Z_

```
==> default.txt <==
allowed by policy: true camera: false
copy buttons 2
ok U63241UP2023PTC100000
ok http://localhost:3457/company/U63241UP2023PTC100000
list copy buttons 5
ok U24354DL2019PTC133291
console problems: []

==> granted.txt <==
allowed by policy: true camera: false
copy buttons 2
ok U63241UP2023PTC100000
ok http://localhost:3457/company/U63241UP2023PTC100000
list copy buttons 5
ok U24354DL2019PTC133291
console problems: []
Shell cwd was reset to d:\File Share
```

## Claude (thinking)

_2026-12-31T13:10:46.746Z_

Copying works on every button and in the results list, so the first failure came from my test setup. The other chat has moved this folder to `extras` and added saved companies, so I'm reading that feature next.



## Claude used a tool: Bash

_2026-12-31T13:10:46.753Z_

```json
{
  "command": "cd \"/d/File Share\"; cat src/lib/saved.ts src/app/saved/page.tsx src/components/use-saved.ts src/components/saved-companies.tsx; git diff 0fb9ffb 318e3b4 --stat; git diff 0fb9ffb 318e3b4 -- src/components/search-page.tsx src/app/layout.tsx | head -80; git status --short; date +%T",
  "description": "Read the new saved-companies code"
}
```

## Tool result

_2026-12-31T13:10:47.536Z_

```
/** The companies someone bookmarked. Only their numbers are kept, and only in this browser. */
const SAVED_KEY = "saved-companies";
const NONE: string[] = [];

/** Newest first. Null until it has been read. */
let saved: string[] | null = null;
const listeners = new Set<() => void>();

function read(): string[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(SAVED_KEY) ?? "[]");
    // Anyone can edit what is stored, so anything that isn't a company number is dropped.
    if (!Array.isArray(stored)) return NONE;
    return [...new Set(stored.filter((n) => typeof n === "string" && /^[A-Z0-9]{21}$/.test(n)))];
  } catch {
    return NONE;
  }
}

function change(next: string[]) {
  saved = next;
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(next));
  } catch {
    // Storage can be blocked. The list then lasts until the page is loaded again.
  }
  for (const listener of listeners) listener();
}

function onOtherTab(e: StorageEvent) {
  if (e.key !== SAVED_KEY && e.key !== null) return; // The key is null when everything was cleared.
  saved = read();
  for (const listener of listeners) listener();
}

export function subscribeToSaved(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onOtherTab);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onOtherTab);
  };
}

export const getSaved = () => (saved ??= read());

export const clearSaved = () => change([]);
export const removeSaved = (number: string) => change(getSaved().filter((n) => n !== number));

/** Goes to the top of the list. */
export const addSaved = (number: string) => change([number, ...getSaved().filter((n) => n !== number)]);
import type { Metadata } from "next";
import { BackToHome } from "../../components/back-to-home";
import { BackToSearch } from "../../components/back-to-search";
import { pageWidth, titleStyle } from "../../components/page-top";
import { SavedCompanies } from "../../components/saved-companies";
import { getAllCompanies } from "../../lib/companies/service";

export const metadata: Metadata = { title: "Saved companies" };

export default function SavedPage() {
  return (
    <main>
      <div className={`${pageWidth} pt-3 pb-12 md:pt-6`}>
        <div className="flex flex-wrap gap-x-6">
          <BackToHome />
          <BackToSearch onlyResults />
        </div>
        <h1 className={`mt-2 ${titleStyle}`}>Saved companies</h1>
        <p className="mt-2 text-muted">Saved only on this device.</p>
        <SavedCompanies all={getAllCompanies()} />
      </div>
    </main>
  );
}
import { useSyncExternalStore } from "react";
import { getSaved, subscribeToSaved } from "../lib/saved";

const notKnownYet = () => null;

/** The saved company numbers. Null on the server and for a moment after, when they aren't known yet. */
export const useSaved = () => useSyncExternalStore<string[] | null>(subscribeToSaved, getSaved, notKnownYet);
"use client";

import { useRef } from "react";
import { announce } from "../lib/announce";
import type { Company } from "../lib/companies/types";
import { countCompanies } from "../lib/format";
import { clearSaved, removeSaved } from "../lib/saved";
import { buttonStyle } from "./button-style";
import { CompanyList } from "./company-list";
import { Message } from "./message";
import { useSaved } from "./use-saved";

/** `all` is every company, because only this browser knows which ones are saved. */
export function SavedCompanies({ all }: { all: readonly Company[] }) {
  const numbers = useSaved();
  const area = useRef<HTMLDivElement>(null);

  /** The pressed button goes away, so the keyboard moves to the next one, or to the top of the list. */
  function moveFocus(index: number) {
    requestAnimationFrame(() => {
      const buttons = area.current?.querySelectorAll<HTMLElement>("[data-remove]") ?? [];
      (buttons[Math.min(index, buttons.length - 1)] ?? area.current)?.focus();
    });
  }

  const byNumber = new Map(all.map((c) => [c.companyNumber, c]));
  const companies = (numbers ?? []).flatMap((n) => byNumber.get(n) ?? []);

  return (
    <div ref={area} tabIndex={-1} className="mt-4 focus-visible:outline-none">
      {numbers && companies.length === 0 && (
        <Message title="No saved companies yet. Use the bookmark on any company to keep it here." />
      )}
      {companies.length > 0 && (
        <>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <p className="font-semibold">{countCompanies(companies.length)}</p>
            <button
              type="button"
              className={buttonStyle}
              onClick={() => {
                if (!window.confirm(`Remove all ${companies.length} from your saved companies?`)) return;
                clearSaved();
                announce("All saved companies removed");
                moveFocus(0);
              }}
            >
              Clear all
            </button>
          </div>
          <CompanyList
            companies={companies.map((company) => ({ company, viaOldName: false }))}
            onRemove={(company) => {
              const index = companies.indexOf(company);
              removeSaved(company.companyNumber);
              announce(`${company.name} removed`);
              moveFocus(index);
            }}
          />
        </>
      )}
    </div>
  );
}
 public/hero-companies-dark-small.webp | Bin 0 -> 61386 bytes
 public/hero-companies-dark.webp       | Bin 0 -> 159150 bytes
 src/app/company/[number]/page.tsx     |   2 ++
 src/app/globals.css                   |   4 ---
 src/app/hero.css                      |  31 ----------------
 src/app/layout.tsx                    |   2 ++
 src/app/saved/page.tsx                |  24 +++++++++++++
 src/components/bar-glow.tsx           |  46 ++----------------------
 src/components/company-list.tsx       |  41 ++++++++++++++++++----
 src/components/hero-picture.tsx       |  33 +++++++++++-------
 src/components/save-button.tsx        |  60 +++++++++++++++++++++++++++++++
 src/components/saved-companies.tsx    |  64 ++++++++++++++++++++++++++++++++++
 src/components/saved-link.tsx         |  23 ++++++++++++
 src/components/use-saved.ts           |   7 ++++
 src/lib/saved.ts                      |  51 +++++++++++++++++++++++++++
 15 files changed, 291 insertions(+), 97 deletions(-)
diff --git a/src/app/layout.tsx b/src/app/layout.tsx
index df1c41d..ca78536 100644
--- a/src/app/layout.tsx
+++ b/src/app/layout.tsx
@@ -3,6 +3,7 @@ import Link from "next/link";
 import { DarkModeButton } from "../components/dark-mode-button";
 import { ANNOUNCER_ID } from "../lib/announce";
 import { SearchHelp, SearchHelpButton } from "../components/search-help";
+import { SavedLink } from "../components/saved-link";
 import { SavedTheme } from "../components/saved-theme";
 import { pageWidth } from "../components/page-top";
 import { display, mono, sans } from "./fonts";
@@ -47,6 +48,7 @@ export default function RootLayout({ children }: { children: React.ReactNode })
               >
                 Browse all
               </Link>
+              <SavedLink />
               <DarkModeButton />
             </div>
           </div>
18:40:47
```

## Claude used a tool: Bash

_2026-12-31T13:11:02.346Z_

```json
{
  "command": "cd \"/d/File Share\"; grep -n \"function matchNumber\" -A14 src/lib/search/index.ts; cat src/lib/search/distance.ts | tail -14; grep -n \"12/17\\|2230\\|/2244\" quality/before.txt | head; cat > \"C:/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/doc.mjs\" <<'E'\nimport { readFileSync, writeFileSync } from \"node:fs\";\nconst f = \"D:/File Share/ARCHITECTURE.md\"; let t = readFileSync(f, \"utf8\");\nconst crlf = t.includes(\"\\r\\n\"); if (crlf) t = t.replaceAll(\"\\r\\n\", \"\\n\");\nconst r = (a, b) => { if (t.split(a).length !== 2) throw Error(\"not once: \" + a); t = t.replace(a, () => b); };\nr(\"a page for each company and a list of all of them. The data is checked at build time and held in memory.\", \"a page for each company, a list of all of them and a page of saved ones. The data is checked at build time and held in memory. Saved companies stay in the visitor's browser and are never sent to the server.\");\nr(\"└──► 600 company pages and the full list, built ahead of time\", \"└──► 600 company pages, the full list and the saved page, built ahead of time\");\nr(\"Ties go by name, state and date, never by which company looks better.\", \"Within one reason, current names come before old ones and shorter names before longer ones. Ties go by name, state and date, never by which company looks better.\");\nr(\"Everything found this way is marked `misspelling`, however well it fits after the correction.\", \"Every name found by changing the spelling is marked `misspelling`, however well it fits after the correction. One case here isn't a guess about spelling: in \\\"Delhi Foods\\\", Delhi is read as a state, and the companies are ordinary matches for \\\"Foods\\\".\");\nr(\"| The API fails or the phone is offline | A clear message and \\\"Try again\\\" |\", \"| The API fails, takes over 10 seconds, or the phone is offline | A clear message and \\\"Try again\\\" |\\n| A change breaks something | GitHub runs the data build, tests, typecheck and production build on every push and pull request ([checks.yml](.github/workflows/checks.yml)) |\\n| Another site shows this one inside its own page | Browsers refuse, because of the headers in [next.config.ts](next.config.ts) |\");\nr(\"Both go through the second, spelling pass, which compares the typed words with every word of every name.\", \"Both go through the second, spelling pass, which compares the typed words with every word of every name. When that finds nothing, the search also tries splitting joined words and correcting the first word. Names typed without spaces take the same path, but the test doesn't measure them.\");\nr(\"Names must be typed in English letters.\", \"Limits of the live service:\\n\\n- **No request limit.** The app accepts any number of searches from one visitor, so a script could slow it down for everyone.\\n- **No error alerts.** A failed search is only written to the server log. Nobody is told, so someone has to look.\\n\\nNames must be typed in English letters.\");\nt = t.trimEnd() + \"\\n\\n## Decisions\\n\\n| What we chose | What we rejected | Why | When we'd change it |\\n|---|---|---|---|\\n|  |  |  |  |\\n\";\nwriteFileSync(f, crlf ? t.replaceAll(\"\\n\", \"\\r\\n\") : t);\nE\nnode \"C:/Users/polsu/AppData/Local/Temp/claude/s/641111201695/scratchpad/doc.mjs\" && git diff | grep '^[+-]' ; git status --short; git branch --show-current",
  "description": "Correct the document and show the changes"
}
```

## Tool result

_2026-12-31T13:11:03.211Z_

```
230:function matchNumber(number: string, companyNumber: string, allowTypos: boolean): ReasonType | null {
231-  if (number === companyNumber) return "exact_number";
232-  if (!/\d/.test(number)) return null;
233-  // The start of the number, or its last six digits (the registration number).
234-  if (number.length >= 4 && companyNumber.startsWith(number)) return "partial";
235-  if (/^\d{6}$/.test(number) && companyNumber.endsWith(number)) return "partial";
236-  const nearlyComplete = Math.abs(number.length - companyNumber.length) <= 2;
237-  return allowTypos && nearlyComplete && editDistance(number, companyNumber) <= 2 ? "misspelling" : null;
238-}
239-
240-function messageFor(type: ReasonType, field: MatchedField, company: Company): string {
241-  if (field === "oldName") {
242-    const formerly = `Formerly ${company.oldName}`;
243-    if (type === "misspelling") return `${formerly} (close spelling)`;
244-    if (type === "old_name_different_legal_form") return `${formerly} (different legal form)`;
      row.push(best);
    }
    beforeLast = last;
    last = row;
  }
  return last[b.length]!;
}

/** Short words get no slack: one edit can turn them into a different word. */
export function isCloseSpelling(a: string, b: string): boolean {
  const longest = Math.max(a.length, b.length);
  const allowed = longest >= 8 ? 2 : longest >= 5 ? 1 : 0;
  return Math.abs(a.length - b.length) <= allowed && editDistance(a, b) <= allowed;
}
12:all               12/17 70.5%         14/17 82.3%         0/17 0.0%
24:all               2230/2244 99.3%     2230/2244 99.3%     0/2244 0.0%
--- a/ARCHITECTURE.md
+++ b/ARCHITECTURE.md
-A Next.js app with one search page, one search API, a page for each company and a list of all of them. The data is checked at build time and held in memory.
+A Next.js app with one search page, one search API, a page for each company, a list of all of them and a page of saved ones. The data is checked at build time and held in memory. Saved companies stay in the visitor's browser and are never sent to the server.
-              └──► 600 company pages and the full list, built ahead of time
+              └──► 600 company pages, the full list and the saved page, built ahead of time
-5. **Rank.** Matches are sorted by reason, and each keeps its reason: here, `misspelling`. Ties go by name, state and date, never by which company looks better.
+5. **Rank.** Matches are sorted by reason, and each keeps its reason: here, `misspelling`. Within one reason, current names come before old ones and shorter names before longer ones. Ties go by name, state and date, never by which company looks better.
-**Step 2: guesses.** Only when step 1 finds nothing does the search forgive spelling and missing spaces, in the order described above. Everything found this way is marked `misspelling`, however well it fits after the correction. When every result corrects to the same words, the page shows what the right spelling would show, in the same order.
+**Step 2: guesses.** Only when step 1 finds nothing does the search forgive spelling and missing spaces, in the order described above. Every name found by changing the spelling is marked `misspelling`, however well it fits after the correction. One case here isn't a guess about spelling: in "Delhi Foods", Delhi is read as a state, and the companies are ordinary matches for "Foods". When every result corrects to the same words, the page shows what the right spelling would show, in the same order.
-| The API fails or the phone is offline | A clear message and "Try again" |
+| The API fails, takes over 10 seconds, or the phone is offline | A clear message and "Try again" |
+| A change breaks something | GitHub runs the data build, tests, typecheck and production build on every push and pull request ([checks.yml](.github/workflows/checks.yml)) |
+| Another site shows this one inside its own page | Browsers refuse, because of the headers in [next.config.ts](next.config.ts) |
-Both go through the second, spelling pass, which compares the typed words with every word of every name. Node handles one search at a time, so one slow search also holds up everyone else on that server.
+Both go through the second, spelling pass, which compares the typed words with every word of every name. When that finds nothing, the search also tries splitting joined words and correcting the first word. Names typed without spaces take the same path, but the test doesn't measure them. Node handles one search at a time, so one slow search also holds up everyone else on that server.
+Limits of the live service:
+
+- **No request limit.** The app accepts any number of searches from one visitor, so a script could slow it down for everyone.
+- **No error alerts.** A failed search is only written to the server log. Nobody is told, so someone has to look.
+
+
+## Decisions
+
+| What we chose | What we rejected | Why | When we'd change it |
+|---|---|---|---|
+|  |  |  |  |
 M ARCHITECTURE.md
extras
```

## Claude

_2026-12-31T13:11:07.431Z_

The document now matches the code. After two small wording fixes I'll commit, push `extras`, and stop the test server I started.

## Claude used a tool: Bash

_2026-12-31T13:11:11.974Z_

```json
{
  "command": "cd \"/d/File Share\"; sed -i 's/When that finds nothing, the search also tries splitting joined words and correcting the first word\\./If that finds nothing, or only close spellings, the search also tries splitting joined words, and then correcting the first word if there is still nothing./; s/^Limits of the live service:/Limits of the service itself:/' ARCHITECTURE.md\ngit diff --check; [ \"$(git branch --show-current)\" = extras ] && git commit -qm \"Bring the architecture document up to date\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\" -- ARCHITECTURE.md; git log --oneline -6; git fetch -q; git log --oneline HEAD..origin/extras; git push origin HEAD:refs/heads/extras 2>&1 | tail -1\ntaskkill //PID 118324 //T //F; for i in $(seq 20); do sleep 5; R=$(gh run list -b extras -L 1 --json headSha,status,conclusion,databaseId -q '.[0]|\"\\(.headSha[0:7]) \\(.status) \\(.conclusion) \\(.databaseId)\"'); case \"$R\" in \"$(git rev-parse --short HEAD)\"*completed*) break;; esac; done; echo \"$R\"; gh run view $(echo $R | awk '{print $4}') | head -30; gh run view $(echo $R | awk '{print $4}') --log | grep -E \"Tests |Test Files|node: v\" ; git status --short; git diff --name-only 3fb2942 -- package.json; netstat -ano | grep -E \":(3000|3457) .*LISTEN\"; date +%T",
  "description": "Commit, push extras, stop my server and wait for GitHub",
  "timeout": 170000
}
```

## Tool result

_2026-12-31T13:12:39.120Z_

```
8386123 Bring the architecture document up to date
4d34c25 Measure the search again at every size
318e3b4 Save companies on this device
6b9f5ec Drop the light that ran around the search bar
bd092b4 Show a picture made for dark mode
0fb9ffb Send basic security headers with every page
   318e3b4..8386123  HEAD -> extras
SUCCESS: The process with PID 118324 (child process of PID 115848) has been terminated.
8386123 completed success 52970700978

✓ extras Checks · 52970700978
Triggered via push about 1 minute ago

JOBS
✓ checks in 1m1s (ID 164005679393)

For more information about the job, try: gh run view --job=164005679393
View this run on GitHub: https://github.com/Sudarshan357/company-search/actions/runs/52970700978
checks	Run actions/setup-node@v7	2026-12-31T13:11:29.9210164Z node: v24.24.0
checks	Run npm test	2026-12-31T13:12:03.4689516Z ^[[2m Test Files ^[[22m ^[[1m^[[32m22 passed^[[39m^[[22m^[[90m (22)^[[39m
checks	Run npm test	2026-12-31T13:12:03.4691549Z ^[[2m      Tests ^[[22m ^[[1m^[[32m557 passed^[[39m^[[22m^[[90m (557)^[[39m
  TCP    0.0.0.0:3000           0.0.0.0:0              LISTENING       51928
18:42:39
[This command modified 1 file you've previously read: ARCHITECTURE.md. Call Read before editing.]
```

## Claude

_2026-12-31T13:12:49.166Z_

All four are done, one commit each, and pushed only to `extras`. The GitHub check passes on the latest commit, and nothing was merged.

| Task | Commit | Result |
|---|---|---|
| Scale | `4d34c25` | Re-run at 7 sizes, all 220 searches finished at each |
| Checks | `bfa264c` | [Passed in about a minute](https://github.com/Sudarshan357/company-search/actions/runs/52970700978), 557 tests, Node 24 |
| Headers | `0fb9ffb` | All four headers are sent, with no Content-Security-Policy |
| ARCHITECTURE.md | `8386123` | Corrected, with the new limits and an empty "Decisions" table |

**Scale: search is slower than the old numbers**

| Companies | Typical search, before → now | 95% finish within, before → now |
|---|---|---|
| 600 (today) | 0.8 → 1.6 ms | 16 → 35 ms |
| 10,000 | 9.3 → 12 ms | 275 → 339 ms |
| 100,000 | 77 → 134 ms | 2,140 → 3,694 ms |

- **Today's size:** it's still fast. The document now says search gets too slow above about 5,000 companies, not 7,000.
- **Slow searches:** misspelt names and names not in the list are still the slow ones.
- **Cause:** other programs were running during the test, so I can't say how much of the slowdown comes from the newer search code.

**Checks:** the workflow also runs on pull requests, but only pushes have been tested because I didn't open one.

**Headers:** I checked them on a separate copy, on pages, the API, errors and redirects. The copy buttons still work in Chrome. The live site won't send them until this is merged and deployed.

**ARCHITECTURE.md:** it's true that there is no request limit and there are no error alerts, so both are now in the known limits. I also corrected the ranking order, how "Delhi Foods" is read, and the 10-second timeout.

**The other chat**
- It switched this folder to `extras` while I was working, and three of its commits are there between mine: dark-mode picture, search bar light and saved companies. I mentioned the saved page in ARCHITECTURE.md.
- My checks and headers commits are also on your local `final-design`, which I didn't push.

The test copy is still in `D:\Claude files\headers-check`, and you can delete it.
