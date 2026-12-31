import type { Company } from "../src/lib/companies/types";

// This file looks companies up its own way and must never import the search code.
// Otherwise the report would only show that the search agrees with itself.

export const TYPES = [
  "exact name",
  "old name",
  "company number",
  "typo",
  "extra words",
  "state words",
  "identical names",
  "no-match",
] as const;
export const LIKELIHOODS = ["high", "medium", "low"] as const;

export type SearchType = (typeof TYPES)[number];
export type Likelihood = (typeof LIKELIHOODS)[number];

export interface Expectation {
  query: string;
  type: SearchType;
  likelihood: Likelihood;
  /** Every one of these must be on the first page. Empty when nothing should be found. */
  right: Set<Company>;
  /** May be shown too. Anything else is a wrong company. */
  alsoFine: Set<Company>;
  /** "hand-written", or the rule that made this search. */
  source: string;
}

/** "Pvt. Ltd" and "Private Limited" are the same ending; brackets do not matter. */
export const plainName = (name: string) =>
  name
    .toLowerCase()
    .replace(/[().,]/g, " ")
    .replace(/\bpvt\b/g, "private")
    .replace(/\bltd\b/g, "limited")
    .replace(/\s+/g, " ")
    .trim();

export const hasPhrase = (name: string | null, phrase: string) =>
  name !== null && ` ${plainName(name)} `.includes(` ${plainName(phrase)} `);

/** Reads "Yashodeep Agro @ Delhi @ 2015; old: Foods". The top of hand-written.txt explains it. */
function select(companies: Company[], text: string): Set<Company> {
  const found = text.split(";").flatMap((group) => {
    const [name, ...limits] = group.split("@").map((part) => part.trim());
    const isOld = name!.startsWith("old:");
    const phrase = name!.replace(/^old:/, "").trim();
    if (!phrase) return [];
    return companies.filter(
      (c) =>
        (c.companyNumber === phrase || hasPhrase(isOld ? c.oldName : c.name, phrase)) &&
        limits.every((l) => c.state === l || c.companyNumber.slice(8, 12) === l),
    );
  });
  return new Set(found);
}

export function readHandWritten(file: string, companies: Company[]): Expectation[] {
  const found: Expectation[] = [];
  const problems: string[] = [];
  file.split(/\r?\n/).forEach((line, i) => {
    if (!line.trim() || line.startsWith("#")) return;
    const problem = (text: string) => problems.push(`Line ${i + 1}: ${text}`);
    const [query = "", type = "", likelihood = "", right = "", fine = ""] = line.split("|").map((c) => c.trim());
    if (!query) problem("no search");
    if (!TYPES.includes(type as SearchType)) problem(`unknown type "${type}"`);
    if (!LIKELIHOODS.includes(likelihood as Likelihood)) problem(`unknown likelihood "${likelihood}"`);
    const expected = { right: new Set<Company>(), alsoFine: select(companies, fine) };
    if (right !== "nothing") {
      const count = /^(.*)\((\d+)\)$/.exec(right);
      if (!count) return problem('end the right companies with how many there are, like "(5)", or write "nothing"');
      expected.right = select(companies, count[1]!);
      if (expected.right.size === 0 || expected.right.size !== Number(count[2])) {
        problem(`expected ${count[2]} right companies, but companies.csv has ${expected.right.size}`);
      }
    }
    found.push({
      query,
      type: type as SearchType,
      likelihood: likelihood as Likelihood,
      ...expected,
      source: "hand-written",
    });
  });
  if (problems.length > 0) throw new Error(`quality/hand-written.txt\n${problems.join("\n")}`);
  return found;
}
