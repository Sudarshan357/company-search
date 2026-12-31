import { parse } from "csv-parse/sync";
import type { Company } from "../src/lib/companies/types";
import type { SearchResult } from "../src/lib/search";
import { hasPhrase, plainName } from "./expected";

// Searches written by an AI, not by real people. They are always reported on their own,
// and with a stricter rule than the rest: the right companies must come before all others.

export interface AiWritten {
  id: string;
  search: string;
  variation: string;
  name: string;
  count: number;
  first: string[];
  oldBelow: string[];
}

/** Where the suggested names under "Closest names" are good enough. */
const CLOSEST_IS_ENOUGH = new Set(["Q066"]);

const numbers = (cell: string) => cell.split(/\s+/).filter(Boolean);

export function readAiWritten(file: string): AiWritten[] {
  const rows = parse(file, { bom: true, columns: true, skip_empty_lines: true }) as Record<string, string>[];
  return rows.map((r) => ({
    id: r.id!,
    search: r.search!,
    variation: r.variation!,
    name: r.expected_first_company_name!,
    count: Number(r.companies_with_that_name),
    first: numbers(r.expected_first_company_numbers!),
    oldBelow: numbers(r.old_name_matches_below!),
  }));
}

/** Compares the expected answers with companies.csv. Nothing is searched. */
export function checkAiWritten(rows: AiWritten[], companies: Company[]): string[] {
  const byNumber = new Map(companies.map((c) => [c.companyNumber, c]));
  const withoutEnding = (name: string) => plainName(name).replace(/( private)?( limited)?$/, "");
  const difference = (a: string[], b: string[]) => a.filter((n) => !b.includes(n));
  return rows.flatMap((r) => {
    const problems: string[] = [];
    const unknown = [...r.first, ...r.oldBelow].filter((n) => !byNumber.has(n));
    if (unknown.length > 0) problems.push(`not in companies.csv: ${unknown.join(" ")}`);
    if (new Set([...r.first, ...r.oldBelow]).size !== r.first.length + r.oldBelow.length) problems.push("a number is repeated");
    if (r.first.length !== r.count) problems.push(`says ${r.count} companies but lists ${r.first.length}`);

    const isName = companies.some((c) => plainName(c.name) === plainName(r.name));
    const phrase = isName ? r.name : r.search;
    const holds = (name: string | null) =>
      name !== null && (isName ? plainName(name) === plainName(phrase) : hasPhrase(name, phrase));
    const current = companies.filter((c) => holds(c.name)).map((c) => c.companyNumber);
    const former = companies.filter((c) => holds(c.oldName) && !holds(c.name)).map((c) => c.companyNumber);
    const compare = (label: string, listed: string[], found: string[]) => {
      const missing = difference(found, listed);
      const extra = difference(listed, found);
      if (missing.length > 0) problems.push(`${label}: missing ${missing.join(" ")}`);
      if (extra.length > 0) problems.push(`${label}: does not fit ${extra.join(" ")}`);
    };
    compare("first", r.first, current);
    compare("old names", r.oldBelow, former);

    if (isName) {
      const typedIsListed = companies.some((c) => plainName(c.name) === plainName(r.search));
      if (typedIsListed && plainName(r.search) !== plainName(r.name)) problems.push("the typed name is another listed company");
      const otherEnding = companies.filter(
        (c) => c.oldName && !holds(c.oldName) && withoutEnding(c.oldName) === withoutEnding(r.name),
      );
      for (const c of otherEnding) {
        problems.push(`note: ${c.companyNumber} was "${c.oldName}", the same name with another ending`);
      }
    }
    return problems.map((p) => `${r.id} ${r.search}: ${p}`);
  });
}

export interface AiOutcome extends AiWritten {
  problems: string[];
  viaClosest: boolean;
}

export function judge(row: AiWritten, result: SearchResult): AiOutcome {
  const shown = result.matches.map((m) => m.company.companyNumber);
  const problems: string[] = [];
  const missing = row.first.filter((n) => !shown.includes(n));
  if (shown.length === 0) problems.push("nothing found");
  else if (missing.length > 0) problems.push(`missing ${missing.join(" ")}`);

  const last = Math.max(...row.first.map((n) => shown.indexOf(n)));
  const before = result.matches.slice(0, last + 1).filter((m) => !row.first.includes(m.company.companyNumber));
  if (before.length > 0) {
    const { company } = before[0]!;
    problems.push(`${before.length} other listed above a right one, such as ${company.name}, ${company.companyNumber}`);
  }
  for (const number of shown.length > 0 ? row.oldBelow : []) {
    const at = shown.indexOf(number);
    if (at < 0) problems.push(`old name ${number} not shown`);
    else {
      if (at < last) problems.push(`old name ${number} is not below the right ones`);
      const { field, message } = result.matches[at]!.reason;
      if (field !== "oldName" || !message.startsWith("Formerly")) problems.push(`old name ${number} is not labelled "Formerly"`);
    }
  }
  const closest = result.closest.map((c) => c.company.companyNumber);
  const viaClosest = problems.length > 0 && CLOSEST_IS_ENOUGH.has(row.id) && row.first.every((n) => closest.includes(n));
  return { ...row, problems: viaClosest ? [] : problems, viaClosest };
}
