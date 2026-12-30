import type { Company, State, Status } from "../companies/types";
import { editDistance, isCloseSpelling } from "./distance";
import {
  fitsBrand,
  isRelatedWord,
  matchesAllWords,
  startsOrMisspellsWord,
  startsWord,
} from "./match-words";
import { MAX_QUERY_LENGTH } from "./limits";
import { compact, parseName, type ParsedName } from "./normalize";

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
] as const;

export type ReasonType = (typeof REASON_ORDER)[number];
export type MatchedField = "companyNumber" | "name" | "oldName";

export interface MatchReason {
  type: ReasonType;
  field: MatchedField;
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
  /** Only on no_match, and only when the distinctive first word fits. */
  closest: ClosestName[];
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

const fullName = (n: ParsedName) => n.words.join(" ");
const joined = (n: ParsedName) => n.base.replaceAll(" ", "");

function matchName(q: Query, name: ParsedName, isOld: boolean, allowTypos: boolean): ReasonType | null {
  if (q.base === name.base) {
    if (q.form === name.form) return isOld ? "exact_old_name" : "exact_name";
    if (q.form === null) return isOld ? "exact_old_name" : "name_without_legal_form";
    return isOld ? "old_name_different_legal_form" : "different_legal_form";
  }
  const typed = q.base.split(" ");
  if (matchesAllWords(typed, name.words, startsWord)) return "partial";
  if (!allowTypos) return null;
  if (matchesAllWords(typed, name.words, startsOrMisspellsWord)) return "misspelling";
  // Spacing slips: "blue peak infra", "kaveriyatrading".
  if (isCloseSpelling(joined(q), joined(name))) return "misspelling";
  for (let i = 0; i + 1 < typed.length; i++) {
    const pair = typed[i]! + typed[i + 1]!;
    // The joined pair must be spelled right, or "chandik ago" would match every Chandika.
    const test: typeof startsWord = (word, target, isLast) =>
      word === pair ? word === target : startsOrMisspellsWord(word, target, isLast);
    if (matchesAllWords(typed.toSpliced(i, 2, pair), name.words, test)) return "misspelling";
  }
  return null;
}

function matchNumber(q: Query, companyNumber: string, allowTypos: boolean): ReasonType | null {
  if (q.number === companyNumber) return "exact_number";
  if (!/\d/.test(q.number)) return null;
  // The start of the number, or its last six digits (the registration number).
  if (q.number.length >= 4 && companyNumber.startsWith(q.number)) return "partial";
  if (/^\d{6}$/.test(q.number) && companyNumber.endsWith(q.number)) return "partial";
  const nearlyComplete = Math.abs(q.number.length - companyNumber.length) <= 2;
  return allowTypos && nearlyComplete && editDistance(q.number, companyNumber) <= 2
    ? "misspelling"
    : null;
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
    case "exact_name": return "Exact name";
    case "name_without_legal_form": return "Same name";
    case "different_legal_form": return "Same name, different legal form";
    case "misspelling": return "Close spelling";
    default: return "Name contains your words";
  }
}

function bestReason(q: Query, entry: Entry, allowTypos: boolean): MatchReason | null {
  const { company, current, old } = entry;
  const found: [ReasonType | null, MatchedField][] = [
    [matchName(q, current, false, allowTypos), "name"],
    [old && matchName(q, old, true, allowTypos), "oldName"],
    [matchNumber(q, company.companyNumber, allowTypos), "companyNumber"],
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

  function findAll(q: Query, text: string): Match[] {
    const scan = (allowTypos: boolean) =>
      entries.flatMap((entry) => {
        const reason = bestReason(q, entry, allowTypos);
        return reason ? [{ entry, reason }] : [];
      });

    // Spelling is only forgiven when nothing matches as typed.
    let found = scan(false);
    if (found.length === 0) found = scan(true);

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

  return function search(text: string, filters: Filters = {}): SearchResult {
    const nothing = (status: SearchStatus, extra: Partial<SearchResult> = {}): SearchResult => ({
      status,
      matches: [],
      closest: [],
      hiddenByFilters: 0,
      exactNameCount: 0,
      nameWithoutFormCount: 0,
      formerNameCount: 0,
      unknownWords: [],
      ...extra,
    });

    if (!text.trim()) return nothing("empty");
    if (text.length > MAX_QUERY_LENGTH) return nothing("too_long");
    const q: Query = { ...parseName(text), number: compact(text) };
    if (q.words.length === 0) return nothing("no_searchable_text");
    if (!q.base || q.base.length < 2) return nothing("too_general");

    const passesFilters = ({ company }: { company: Company }) =>
      (!filters.state || company.state === filters.state) &&
      (!filters.status || company.status === filters.status);

    const all = findAll(q, text);
    if (all.length === 0) {
      const isKnown = (typed: string) =>
        [...vocabulary].some((word) => startsOrMisspellsWord(typed, word, false));
      const allClosest = findClosest(q);
      const closest = allClosest.filter(passesFilters);
      return nothing("no_match", {
        closest,
        hiddenByFilters: allClosest.length - closest.length,
        unknownWords: q.base.split(" ").filter((w) => !isKnown(w)),
      });
    }

    const matches = all.filter(passesFilters);
    const count = (type: ReasonType) => all.filter((m) => m.reason.type === type).length;
    return nothing(matches.length > 0 ? "ok" : "filtered_out", {
      matches,
      hiddenByFilters: all.length - matches.length,
      exactNameCount: count("exact_name"),
      nameWithoutFormCount: count("name_without_legal_form"),
      formerNameCount: count("exact_old_name"),
    });
  };
}
