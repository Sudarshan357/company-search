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
  /** Only on no_match, when the distinctive first word fits or the company number is close. */
  closest: ClosestName[];
  /** On no_match: a real name whose every word is close to a typed one, as "Trading" is to "Traders". */
  didYouMean: string | null;
  /** Set when only one letter was typed, as a capital. */
  startsWith: string | null;
  /** Matches (or closest names) that the state or status filter removed. */
  hiddenByFilters: number;
  /** Companies whose current name is exactly what was typed, before filters. */
  exactNameCount: number;
  /** The same, when the legal ending was not typed: "Vasundhra Chemicals". */
  nameWithoutFormCount: number;
  /** Companies that used to have the typed name, before filters. */
  formerNameCount: number;
  /** On no_match: typed words that resemble nothing in the data. */
  unknownWords: string[];
  /** The text actually matched, after leaving out a state or filler words. */
  searchedText: string;
  /** Filler words that had to be left out to find anything, as typed. */
  ignoredWords: string[];
  /** A state typed with the name. Its companies are listed first. */
  stateInText: StateInText | null;
  /** A year typed after the name. Companies registered that year are listed first. */
  yearInText: YearInText | null;
  /** Matches from the typed year that the state or status filter removed. */
  yearHiddenByFilters: number;
  /** Set when there is something to say about a company number in the text. */
  numberCheck: NumberCheck | null;
  /** Set when a state typed next to a company number is not that company's state. */
  stateCheck: StateCheck | null;
  /** Set when spelling was forgiven and every result corrects to the same words. */
  correctedTo: Correction | null;
  /** A status that was left out of the name, unless the Status filter already asks for it. */
  statusInText: Status | null;
}

export interface CorrectedWord {
  text: string;
  /** False when the word was typed right, or only half typed. */
  corrected: boolean;
}

export interface Correction {
  /** In the company's own order and capitals. */
  words: CorrectedWord[];
  /** How many of the results have these words in an old name, not the current one. */
  oldName: "all" | "some" | "none";
}

export interface StateCheck {
  typed: State;
  actual: State;
}

export interface StateInText {
  state: State;
  /** How many of the matches are in that state, before filters. */
  inState: number;
  /** The state filter, when it disagrees with the typed state. The filter wins. */
  filterState: State | null;
}

export interface YearInText {
  year: string;
  /** How many of the matches are from that year, after filters. */
  inYear: number;
}

export interface NumberCheck {
  number: string;
  /** The rest of the text. Empty when only a number was typed. */
  name: string;
  /**
   * "name_differs": the text names another company. "name_unconfirmed": it names no
   * company we know. "old_name" is not a mistake: it is what the company was called.
   */
  problem: "not_found" | "name_differs" | "name_unconfirmed" | "old_name";
}

export interface Filters {
  state?: State;
  status?: Status;
}

interface Entry {
  company: Company;
  current: ParsedName;
  old: ParsedName | null;
  sameNameCount: number;
}

interface Query extends ParsedName {
  number: string;
}

interface NameSearch {
  matches: Match[];
  searchedText: string;
  query: Query;
  state: State | null;
  status: Status | null;
  year: string | null;
  ignored: string[];
  /** Words that were changed to find anything: repeated letters shortened, joined words split. */
  changed: string[];
}

interface NumberSearch {
  matches: Match[];
  /** Companies with a number close to an unknown one. Suggestions, never matches. */
  closest: ClosestName[];
  numberCheck: NumberCheck | null;
  stateCheck: StateCheck | null;
}

const toQuery = (text: string): Query => ({ ...parseName(text), number: compact(text) });
const passes = (company: Company, { state, status }: Filters) =>
  (!state || company.state === state) && (!status || company.status === status);
const joined = (n: ParsedName) => n.base.replaceAll(" ", "");

function matchName(
  q: Query,
  name: ParsedName,
  isOld: boolean,
  allowTypos: boolean,
  legalGuess: LegalGuess,
): ReasonType | null {
  if (q.base === name.base) {
    if (q.form === name.form) return isOld ? "exact_old_name" : "exact_name";
    if (q.form === null) return isOld ? "exact_old_name" : "name_without_legal_form";
    return isOld ? "old_name_different_legal_form" : "different_legal_form";
  }
  const typed = q.base.split(" ");
  if (pairWords(typed, name.words, startsWord, legalGuess)) return "partial";
  return allowTypos && pairMisspelt(typed, name, legalGuess) ? "misspelling" : null;
}

interface Misspelt {
  /** The positions in the name that the typed words stand for. */
  positions: number[];
  /** The words only fit once a space was moved. */
  respaced: boolean;
}

function pairMisspelt(typed: string[], name: ParsedName, legalGuess: LegalGuess): Misspelt | null {
  const pairs = pairWords(typed, name.words, startsOrMisspellsWord, legalGuess);
  if (pairs) return { positions: pairs, respaced: false };
  // Spacing slips: "blue peak infra", "kaveriyatrading".
  if (isCloseSpelling(typed.join(""), joined(name))) {
    return { positions: name.base.split(" ").map((_, i) => i), respaced: true };
  }
  for (let i = 0; i + 1 < typed.length; i++) {
    const pair = typed[i]! + typed[i + 1]!;
    // The joined pair must be spelled right, or "chandik ago" would match every Chandika.
    const test: typeof startsWord = (word, target, isLast) =>
      word === pair ? word === target : startsOrMisspellsWord(word, target, isLast);
    const merged = pairWords(typed.toSpliced(i, 2, pair), name.words, test, legalGuess);
    if (merged) return { positions: merged, respaced: true };
  }
  return null;
}

function matchNumber(number: string, companyNumber: string, allowTypos: boolean): ReasonType | null {
  if (number === companyNumber) return "exact_number";
  if (!/\d/.test(number)) return null;
  // The start of the number, or its last six digits (the registration number).
  if (number.length >= 4 && companyNumber.startsWith(number)) return "partial";
  if (/^\d{6}$/.test(number) && companyNumber.endsWith(number)) return "partial";
  const nearlyComplete = Math.abs(number.length - companyNumber.length) <= 2;
  return allowTypos && nearlyComplete && editDistance(number, companyNumber) <= 2 ? "misspelling" : null;
}

function messageFor(type: ReasonType, field: MatchedField, company: Company): string {
  if (field === "oldName") {
    const formerly = `Formerly ${company.oldName}`;
    if (type === "misspelling") return `${formerly} (close spelling)`;
    if (type === "old_name_different_legal_form") return `${formerly} (different legal form)`;
    return formerly;
  }
  if (field === "companyNumber") {
    if (type === "exact_number") return "Exact company number";
    if (type === "partial") return "Part of the company number";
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
    // A number that is only close is a suggestion, so it is never found here.
    [matchNumber(q.number, company.companyNumber, false), "companyNumber"],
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

  /** The name to offer when every typed word has a related one: "Kaveriya Traders" -> "Kaveriya Trading". */
  function findDidYouMean(q: Query, closest: ClosestName[]): string | null {
    const typed = q.base.split(" ");
    if (typed.length < 2) return null;
    const names = closest.map(({ company, viaOldName }) => parseName(viaOldName ? company.oldName! : company.name));
    const fits = names.filter(({ base }) => {
      const words = base.split(" ");
      return words.length === typed.length && typed.slice(1).every((t, i) => isRelatedWord(t, words[i + 1]!));
    });
    const bases = new Set(fits.map((n) => n.base));
    if (bases.size !== 1) return null;
    return [...bases][0]!.replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
  }

  const closeToNumber = (number: string): ClosestName[] =>
    entries
      .filter((e) => matchNumber(number, e.company.companyNumber, true) === "misspelling")
      .map(({ company, sameNameCount }) => ({ company, viaOldName: false, sameNameCount }));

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
        closest: [],
        numberCheck: problem && { number, name: rest, problem },
        stateCheck,
      });
      if (nameFits || numbers.length > 1) return answer(only && names[0] === "old" ? "old_name" : null);
      if (!otherName) return answer("name_unconfirmed");
      return { ...answer("name_differs"), matches: withNameMatches(certain, rest, otherName) };
    }
    // A number that is only close needs the right name beside it to count as a match.
    const isConfirmed = found.length > 0 && hasName && nameFits;
    return {
      matches: isConfirmed ? found : withNameMatches([], rest, otherName),
      closest: found.map(({ company, sameNameCount }) => ({ company, viaOldName: false, sameNameCount })),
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
      didYouMean: null,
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

    /** Nothing matched, so offer what is close, apart from the matches. */
    const suggest = (all: ClosestName[], extra: Partial<SearchResult>) => {
      const closest = all.filter((c) => passes(c.company, filters));
      return result("no_match", { closest, hiddenByFilters: all.length - closest.length, ...extra });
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
      const { matches, closest, numberCheck, stateCheck } = findByNumber(numbers, rest);
      return matches.length > 0 ? answer(matches, { numberCheck, stateCheck }) : suggest(closest, { numberCheck });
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
      // Pieces of a company number with a slip in one: "U16488 TG 1997 PTC 10068".
      const number = compact(rest || text);
      const closeNumbers = closeToNumber(number);
      if (closeNumbers.length > 0) {
        return suggest(closeNumbers, { numberCheck: { number, name: "", problem: "not_found" } });
      }
      const closest = findClosest(query);
      return suggest(closest, {
        didYouMean: findDidYouMean(query, closest),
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
