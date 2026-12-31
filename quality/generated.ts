import type { Company } from "../src/lib/companies/types";
import { hasPhrase, plainName, type Expectation, type Likelihood, type SearchType } from "./expected";

/** At most this many searches per rule, spread evenly over the list. */
const PER_RULE = 100;

const baseOf = (name: string) => plainName(name).replace(/( private)?( limited)?$/, "");
const capitals = (text: string) => text.replace(/\b[a-z]/g, (letter) => letter.toUpperCase());

/** Real companies that are not in the list, and nonsense. */
const NOT_LISTED = [
  "Zomato", "Infosys", "Tata Steels", "Reliance", "Wipro", "Flipkart", "Godrej", "Bajaj Electricals",
  "Havells", "Britannia Foods", "Apollo Healthcare", "Cipla", "Paytm", "Swiggy", "Mahindra Logistics",
  "Adani Infra", "Raymond Textiles", "Dabur", "Haldiram Foods", "Larsen and Toubro", "Zoho Software",
  "Amul", "Blue Star", "Patanjali Foods", "Sun Chemicals", "Asian Paints", "New Bharat Trading",
  "Shree Ganesh Traders", "Om Sai Packaging", "asdfgh", "aaaaaa", "qwerty", "xyz", "test", "12345",
];

function sample<T>(items: T[]): T[] {
  if (items.length <= PER_RULE) return items;
  return Array.from({ length: PER_RULE }, (_, i) => items[Math.floor((i * items.length) / PER_RULE)]!);
}

const dropLetter = (word: string, seed: number) => {
  const at = 1 + (seed % (word.length - 2));
  return word.slice(0, at) + word.slice(at + 1);
};
const swapLetters = (word: string, seed: number) => {
  const at = 1 + (seed % (word.length - 3));
  return word.slice(0, at) + word[at + 1] + word[at] + word.slice(at + 2);
};

export function generateSearches(companies: Company[]): Expectation[] {
  const group = (names: (c: Company) => string | null) => {
    const groups = new Map<string, Company[]>();
    for (const c of companies) {
      const name = names(c);
      if (name) groups.set(name, [...(groups.get(name) ?? []), c]);
    }
    return groups;
  };
  const byBase = group((c) => baseOf(c.name));
  const byFull = group((c) => plainName(c.name));
  const byOldBase = group((c) => c.oldName && baseOf(c.oldName));
  const byOldFull = group((c) => c.oldName && plainName(c.oldName));

  /** A name with every one of these words is a fair result, whatever else is in it. */
  const withWordsOf = (base: string) =>
    new Set(
      companies.filter((c) =>
        [c.name, c.oldName].some((name) => base.split(" ").every((word) => hasPhrase(name, word))),
      ),
    );

  const all: Expectation[] = [];
  function rule<T>(
    source: string,
    type: SearchType,
    likelihood: Likelihood,
    items: T[],
    make: (item: T, seed: number) => { query: string; right: Company[]; base?: string; alsoFine?: Company[] },
  ) {
    sample(items).forEach((item, seed) => {
      const { query, right, base, alsoFine } = make(item, seed);
      const fine = base ? withWordsOf(base) : new Set(alsoFine);
      all.push({ query, type, likelihood, right: new Set(right), alsoFine: fine, source });
    });
  }

  const bases = [...byBase];
  const single = (groups: Map<string, Company[]>) => [...groups].filter(([, held]) => held.length === 1);
  const shared = (groups: Map<string, Company[]>) => [...groups].filter(([, held]) => held.length > 1);

  rule("full name", "exact name", "high", single(byFull), ([, right]) => ({
    query: right[0]!.name, right, base: baseOf(right[0]!.name),
  }));
  rule("name without its ending", "exact name", "high", single(byBase), ([base, right]) => ({ query: base, right, base }));

  // Where a current company has the same name, it is meant just as well: see "identical names".
  rule("old name", "old name", "high", [...byOldFull].filter(([name]) => !byBase.has(baseOf(name))), ([name, right]) => ({
    query: right[0]!.oldName!, right, base: baseOf(name),
  }));

  const byNumber = (start: string) => companies.filter((c) => c.companyNumber.startsWith(start));
  rule("full number", "company number", "high", companies, (c) => ({ query: c.companyNumber, right: [c] }));
  rule("number with spaces, small letters", "company number", "medium", companies, (c) => ({
    query: c.companyNumber.toLowerCase().replace(/^(.{6})(.{6})/, "$1 $2 "), right: [c],
  }));
  rule("number cut short by two", "company number", "medium", companies, ({ companyNumber: n }) => ({
    query: n.slice(0, -2), right: byNumber(n.slice(0, -2)),
  }));
  rule("number with one wrong digit", "company number", "medium", companies, (c, seed) => {
    const at = 15 + (seed % 6);
    const wrong = (Number(c.companyNumber[at]) + 5) % 10;
    // Nobody has this number. The close one is only suggested: see tests/suggestions.test.ts.
    return { query: c.companyNumber.slice(0, at) + wrong + c.companyNumber.slice(at + 1), right: [] };
  });

  const misspell = (edit: (words: string[], seed: number) => string[]) =>
    ([base, right]: [string, Company[]], seed: number) => ({ query: edit(base.split(" "), seed).join(" "), right, base });
  rule("a letter missing in the first word", "typo", "high", bases,
    misspell(([first, ...rest], seed) => [dropLetter(first!, seed), ...rest]));
  rule("two letters swapped in the first word", "typo", "medium", bases,
    misspell(([first, ...rest], seed) => [swapLetters(first!, seed), ...rest]));
  rule("a letter missing in the second word", "typo", "medium", bases.filter(([base]) => base.split(" ")[1]!.length > 4),
    misspell(([first, second, ...rest], seed) => [first!, dropLetter(second!, seed), ...rest]));
  rule("a letter missing in both words", "typo", "low", bases.filter(([base]) => base.split(" ")[1]!.length > 4),
    misspell(([first, second, ...rest], seed) => [dropLetter(first!, seed), dropLetter(second!, seed + 1), ...rest]));

  for (const [pattern, likelihood] of [
    ["M/s *", "high"], ["The *", "medium"], ["* active", "medium"], ["find *", "low"], ["* company details", "medium"],
  ] as const) {
    rule(pattern, "extra words", likelihood, bases, ([base, right]) => ({
      query: pattern.replace("*", capitals(base)), right, base,
    }));
  }

  const inState = [...group((c) => `${baseOf(c.name)}|${c.state}`)];
  for (const [pattern, likelihood] of [
    ["* STATE", "high"], ["*, STATE", "medium"], ["* in STATE", "high"], ["STATE *", "medium"],
  ] as const) {
    rule(pattern, "state words", likelihood, inState, ([, right]) => {
      const base = baseOf(right[0]!.name);
      return { query: pattern.replace("*", capitals(base)).replace("STATE", right[0]!.state), right, base };
    });
  }

  rule("full name held by several", "identical names", "high", shared(byFull), ([, right]) => ({
    query: right[0]!.name, right, base: baseOf(right[0]!.name),
  }));
  rule("name without its ending, held by several", "identical names", "high", shared(byBase), ([base, right]) => ({
    query: base, right, base,
  }));
  rule("name of one company, old name of another", "identical names", "high",
    [...byOldBase].filter(([base]) => byBase.has(base)), ([base, former]) => ({
      query: capitals(base), right: [...byBase.get(base)!, ...former], base,
    }));

  rule("not in the list", "no-match", "medium", NOT_LISTED, (query) => ({ query, right: [] }));
  rule("not in the list, with a state", "no-match", "low", NOT_LISTED.slice(0, 29), (name, seed) => ({
    query: `${name} ${companies[seed]!.state}`, right: [],
  }));
  return all;
}
