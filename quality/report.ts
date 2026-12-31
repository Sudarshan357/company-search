import { readFileSync } from "node:fs";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import type { Company } from "../src/lib/companies/types";
import { createSearch } from "../src/lib/search";
import { checkAiWritten, judge, readAiWritten } from "./ai-written";
import { LIKELIHOODS, readHandWritten, TYPES, type Expectation } from "./expected";
import { generateSearches } from "./generated";

// npm run quality              measures the search and lists every failure
// npm run quality -- --check   only checks the expected answers against companies.csv; nothing is searched

/** What the page shows before "Show more". */
const FIRST_PAGE = 20;
const WANTED = 40;

const companies = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
const handWritten = readHandWritten(readFileSync("quality/hand-written.txt", "utf8"), companies);
const aiWritten = readAiWritten(readFileSync("quality/ai-written-searches-expected.csv", "utf8"));
const describe = (c: Company) =>
  `${c.companyNumber}  ${c.name}${c.oldName ? ` (formerly ${c.oldName})` : ""}, ${c.state}`;

if (process.argv.includes("--check")) {
  for (const { query, type, likelihood, right, alsoFine } of handWritten) {
    const others = [...alsoFine].filter((c) => !right.has(c)).length;
    console.log(`\n${query}  [${type}, ${likelihood}]`);
    console.log(right.size > 0 ? [...right].map((c) => `  ${describe(c)}`).join("\n") : "  nothing");
    if (others > 0) console.log(`  also fine: ${others} more`);
  }
  console.log(`\n${handWritten.length} hand-written searches, all readable. The goal is at least ${WANTED}.`);
  const doubts = checkAiWritten(aiWritten, companies);
  console.log(`\n${aiWritten.length} AI-written searches, ${doubts.length} remarks about the expected answers`);
  for (const doubt of doubts) console.log(`  ${doubt}`);
  process.exit();
}

interface Outcome extends Expectation {
  first: boolean;
  topFive: boolean;
  wrong: Company[];
  problems: string[];
}

const search = createSearch(companies);

function run(expected: Expectation): Outcome {
  const { matches } = search(expected.query);
  const shown = matches.map((m) => m.company);
  const { right, alsoFine } = expected;
  // "Also fine" means fine next to the right one. Without it, they only mislead.
  const isRightShown = shown.some((c) => right.has(c));
  const wrong = shown.filter((c) => !right.has(c) && !(isRightShown && alsoFine.has(c)));
  const problems: string[] = [];

  const page = new Set(shown.slice(0, FIRST_PAGE));
  const missing = [...right].filter((c) => !page.has(c));
  const position = shown.findIndex((c) => right.has(c));
  if (right.size > 0) {
    if (shown.length === 0) problems.push("nothing found");
    else if (missing.length > 0) problems.push(`${missing.length} of ${right.size} right companies not on the first page`);
    if (position > 0) problems.push(`first right company is number ${position + 1}`);
  }
  if (wrong.length > 0) problems.push(`${wrong.length} wrong, such as ${wrong[0]!.name}`);

  // These are all spelled right, so the page must not say it corrected them.
  const isSpelledRight = expected.type !== "typo" && expected.type !== "company number";
  if (isSpelledRight && right.size > 0 && matches[0]?.reason.type === "misspelling") {
    problems.push("called a spelling correction");
  }

  const allShown = missing.length === 0;
  return {
    ...expected,
    first: right.size === 0 ? shown.length === 0 : allShown && position === 0,
    topFive: right.size === 0 ? shown.length === 0 : allShown && position < 5,
    wrong,
    problems,
  };
}

const share = (part: number, whole: number) =>
  whole === 0 ? "-" : `${part}/${whole} ${(Math.floor((part / whole) * 1000) / 10).toFixed(1)}%`;

function table(title: string, outcomes: Outcome[]) {
  const row = (cells: string[]) => console.log(cells.map((c, i) => c.padEnd(i === 0 ? 18 : 20)).join("").trimEnd());
  const count = (list: Outcome[], test: (o: Outcome) => boolean) => share(list.filter(test).length, list.length);
  console.log(`\n${title}`);
  row(["type", "right one first", "right one in top 5", "wrong one shown"]);
  for (const type of [...TYPES, "all"]) {
    const list = outcomes.filter((o) => type === "all" || o.type === type);
    row([type, count(list, (o) => o.first), count(list, (o) => o.topFive), count(list, (o) => o.wrong.length > 0)]);
  }
}

const outcomes = [...handWritten, ...generateSearches(companies)].map(run);
const byHand = outcomes.filter((o) => o.source === "hand-written");
const generated = outcomes.filter((o) => o.source !== "hand-written");
table(`HAND-WRITTEN (${byHand.length} of at least ${WANTED})`, byHand);
table(`GENERATED (${generated.length})`, generated);
console.log(`
"Right" needs every right company on the first page, so identical names count only when all are shown.
For no-match, "right" means nothing was shown.`);

const failures = outcomes.filter((o) => o.problems.length > 0);
console.log(`\nFAILURES (${failures.length} of ${outcomes.length})`);
for (const likelihood of LIKELIHOODS) {
  for (const source of new Set(outcomes.map((o) => o.source))) {
    const inRule = outcomes.filter((o) => o.source === source && o.likelihood === likelihood);
    const failed = inRule.filter((o) => o.problems.length > 0);
    if (failed.length === 0) continue;
    console.log(`\n${likelihood} | ${source} | ${failed.length} of ${inRule.length} failed`);
    for (const o of failed) console.log(`  ${o.query}  ->  ${o.problems.join("; ")}`);
  }
}

const judged = aiWritten.map((row) => judge(row, search(row.search)));
const passed = judged.filter((o) => o.problems.length === 0);
console.log(`
AI-WRITTEN (${judged.length}, not written by real people, and not counted above)
A search passes only if every expected company is shown, before all others, with old names below them.`);
console.log(`passed ${share(passed.length, judged.length)}`);
for (const variation of new Set(judged.map((o) => o.variation))) {
  const own = judged.filter((o) => o.variation === variation);
  console.log(`  ${variation.padEnd(38)}${share(own.filter((o) => o.problems.length === 0).length, own.length)}`);
}
for (const o of judged.filter((o) => o.viaClosest)) console.log(`  ${o.id} passed through "Closest names"`);
console.log(`\nAI-WRITTEN FAILURES (${judged.length - passed.length} of ${judged.length})`);
for (const o of judged.filter((o) => o.problems.length > 0)) console.log(`  ${o.id} ${o.search}  ->  ${o.problems.join("; ")}`);
