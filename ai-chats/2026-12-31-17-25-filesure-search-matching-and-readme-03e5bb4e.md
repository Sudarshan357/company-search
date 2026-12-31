# FileSure search matching and README

## User

_2026-12-31T17:25:41.294Z_

<ide_opened_file>The user opened the file d:\File Share\quality\report.ts in the IDE. This may or may not be related to the current task.</ide_opened_file>

## User

_2026-12-31T17:25:41.294Z_



<pasted_content id="4321">
Here's what to add besides the video and AI chats, most important first:

Don't show an unknown number as a match. Searching U16488TG1997PTC100686 (one digit off) currently returns Manthan Logistics as a match. Show it under "Closest names (not a match)" instead, because your README says "A weak guess is never a match".

Handle "Traders" vs "Trading". Kaveriya Traders currently finds nothing. Either count it as a close spelling, or show a clear "Did you mean Kaveriya Trading?".

Add a "How I used AI" section to the README. List 3–5 moments where you corrected the AI: what it got wrong, how you noticed, and what you changed. Link each one to the chat file. This counts toward the biggest category (35 points).

Fix "17 of at least 40" in the quality report. Either add the remaining hand-written test cases or change the wording, so it doesn't look unfinished.

Ignore filler words such as "branch", "office" and "head office". Manthan Logistics, Telangana branch currently finds nothing.

Add screenshots to the README: desktop, phone, a no-match search and a near-twin comparison. Design and presentation together are worth 25 points, and reviewers skim the README first.

Add a short "Try these searches" list at the top of the README for each thing FileSure says they'll test: a misspelt name, an old name, near-twins and a company number. Your README already has a table; make sure it covers all four.

Accept a pasted number with a dash, such as U16488-TG-1997-PTC-100685, if it doesn't work already. cynxtl handles it, and it's common when people copy from documents.

Check the live site on a real phone before submitting: the filters, the no-match message and very long input. FileSure judges how it works on a phone as well as a laptop.

Push everything and redeploy, then open the live link in a private window to confirm it opens without signing in and shows the latest version.
</pasted_content id="4321">


## Claude

_2026-12-31T17:25:43.739Z_

I'll start with the repo, the README and the saved note about `main`, then work down the list.

## Claude used a tool: Bash

_2026-12-31T17:25:44.997Z_

```json
{
  "command": "cd \"/d/File Share\"; cat /c/Users/polsu/.claude/projects/d--File-Share/memory/main-is-frozen.md; git ls-files | grep -v -E '\\.(ico|svg)$' | head -150; git log --oneline | wc -l; git branch -avv; git remote -v; cat package.json; wc -l README.md quality/* lib/* 2>/dev/null",
  "description": "Survey the repository, branches and saved note"
}
```

## Claude used a tool: Bash

_2026-12-31T17:25:45.518Z_

```json
{
  "command": "cd \"/d/File Share\"; cat README.md",
  "description": "Read the README"
}
```

## Claude used a tool: Bash

_2026-12-31T17:25:45.924Z_

```json
{
  "command": "cd \"/d/File Share\"; cat quality/report.ts",
  "description": "Read the quality report script"
}
```

## Tool result (error)

_2026-12-31T17:25:51.016Z_

```
Exit code 1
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
.gitattributes
.github/workflows/checks.yml
.gitignore
ARCHITECTURE.md
PS.md
README.md
ai-chats/2026-12-30-19-50-company-search-page-for-cas-and-lawyers-998892fb.md
ai-chats/2026-12-31-07-56-git-worktree-for-ui-final-f4a65395.md
ai-chats/2026-12-31-11-03-fuzzy-search-spelling-correction-f072a273.md
ai-chats/2026-12-31-12-21-cloudflare-temporary-link-0caa8121.md
ai-chats/2026-12-31-16-24-chat-agent-ad.md
ai-chats/Improve_Search_Accuracy.md
companies.csv
next.config.ts
package-lock.json
package.json
postcss.config.mjs
public/hero-companies-dark-small.webp
public/hero-companies-dark.webp
public/hero-companies-small.webp
public/hero-companies.webp
quality/after.txt
quality/ai-written-searches-expected.csv
quality/ai-written.ts
quality/before-stricter.txt
quality/before.txt
quality/corrected-order-changes.txt
quality/expected.ts
quality/generated.ts
quality/hand-written.txt
quality/joined-words-changes.txt
quality/report.ts
scale/fake-companies.ts
scale/measure-one.ts
scale/run.ts
scripts/build-data.ts
src/app/api/search/route.ts
src/app/bookmark.css
src/app/companies/page.tsx
src/app/company/[number]/not-found.tsx
src/app/company/[number]/page.tsx
src/app/fonts.ts
src/app/globals.css
src/app/hero.css
src/app/layout.tsx
src/app/not-found.tsx
src/app/opening.css
src/app/page.tsx
src/app/saved/page.tsx
src/components/all-companies.tsx
src/components/back-to-home.tsx
src/components/back-to-search.tsx
src/components/bar-glow.tsx
src/components/button-style.ts
src/components/company-list.tsx
src/components/company-number.tsx
src/components/copy-button.tsx
src/components/copy-number-button.tsx
src/components/dark-mode-button.tsx
src/components/examples.tsx
src/components/filter.tsx
src/components/hero-picture.tsx
src/components/home-start.tsx
src/components/message.tsx
src/components/not-found-search.tsx
src/components/opening.tsx
src/components/page-top.tsx
src/components/results.tsx
src/components/save-button.tsx
src/components/saved-companies.tsx
src/components/saved-link.tsx
src/components/saved-theme.tsx
src/components/search-help.tsx
src/components/search-page.tsx
src/components/state-buttons.tsx
src/components/status-label.tsx
src/components/use-same-name-states.ts
src/components/use-saved.ts
src/components/use-search.ts
src/fonts/LICENSE.txt
src/fonts/anek-latin-700.woff2
src/fonts/ibm-plex-mono-400.woff2
src/fonts/ibm-plex-sans-400.woff2
src/fonts/ibm-plex-sans-600.woff2
src/lib/announce.ts
src/lib/api/search-request.ts
src/lib/api/search-response.ts
src/lib/companies/a-to-z.ts
src/lib/companies/parse-csv.ts
src/lib/companies/service.ts
src/lib/companies/types.ts
src/lib/copy.ts
src/lib/differences.ts
src/lib/focus-search.ts
src/lib/format.ts
src/lib/highlight.ts
src/lib/last-search.ts
src/lib/notice.ts
src/lib/same-name-states.ts
src/lib/saved.ts
src/lib/search/correct-first-word.ts
src/lib/search/distance.ts
src/lib/search/extra-words.ts
src/lib/search/extract-numbers.ts
src/lib/search/index.ts
src/lib/search/limits.ts
src/lib/search/match-words.ts
src/lib/search/name-mentions.ts
src/lib/search/normalize.ts
src/lib/search/related.ts
src/lib/search/repeated-letters.ts
src/lib/search/split-words.ts
src/lib/theme.ts
src/proxy.ts
tests/address-words.test.ts
tests/api.test.ts
tests/copy-button.test.ts
tests/correct-first-word.test.ts
tests/highlight.test.ts
tests/joined-words.test.ts
tests/legal-slips.test.ts
tests/notice.test.ts
tests/parse-csv.test.ts
tests/pasted-text.test.ts
tests/proxy.test.ts
tests/quality-fixes.test.ts
tests/real-typing.test.ts
tests/related.test.ts
tests/same-name-states.test.ts
tests/search-fixes.test.ts
tests/search-help.test.ts
tests/search.test.ts
tests/single-letter.test.ts
tests/spelling.test.ts
tests/state-first.test.ts
tests/theme.test.ts
tsconfig.json
82
* extras                          b24e38f [origin/extras: ahead 2] Keep the AI chats out of the stylesheet
  final-design                    0fb9ffb Send basic security headers with every page
  joined-words                    d979f1f List companies by their first letter when one letter is typed
  light-theme                     25c8e8e Add a day and night button
  main                            2a65588 [origin/main] Merge branch 'extras': saved companies, dark picture, clearer differences and GitHub checks
  opening                         140a580 Show a tick after copying a number or link
  stronger-backend                58d98e9 [origin/stronger-backend: ahead 11] Add 69 AI-written searches to the quality report as their own group
  ui-final                        302572e Explain the status on the company page and drop repeated details
  ui-polish                       f53fee3 Keep everything on screen when a phone's text is set to 200%
  remotes/origin/HEAD             -> origin/main
  remotes/origin/extras           8e8588f Record the main decisions and what was rejected
  remotes/origin/final-design     3fb2942 Keep company numbers at 16px on small phones
  remotes/origin/main             2a65588 Merge branch 'extras': saved companies, dark picture, clearer differences and GitHub checks
  remotes/origin/stronger-backend 13b89f1 Say what a misspelt search was corrected to
origin	https://github.com/Sudarshan357/company-search.git (fetch)
origin	https://github.com/Sudarshan357/company-search.git (push)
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
   64 README.md
   32 quality/after.txt
   70 quality/ai-written-searches-expected.csv
  108 quality/ai-written.ts
   79 quality/before-stricter.txt
   54 quality/before.txt
   69 quality/corrected-order-changes.txt
   91 quality/expected.ts
  143 quality/generated.ts
   52 quality/hand-written.txt
  127 quality/joined-words-changes.txt
  127 quality/report.ts
 1016 total
```

## Tool result

_2026-12-31T17:25:51.203Z_

````
# Company search

Find an Indian company by name, old name or company number, and be sure it is the right one.

**Live:** https://company-search-ten-zeta.vercel.app

Built for FileSure's take-home project ([the brief](PS.md)). The 600 companies in `companies.csv` are made up, and 308 of them share their exact name with at least one other. So the page never quietly picks one: it shows every match, says why it matched, and puts the details that tell them apart side by side.

## What it does

- **Search** by name, old name or company number. Spelling mistakes, missing spaces and pasted text are fine.
- **Narrow down** with a state or year typed after the name, or with the filters. The page says when a filter hides matches.
- **Say how sure it is:** "5 companies have this exact name", or "Showing results for **Kaveriya** Trading" when it corrected the spelling.
- **Compare** on each company's page: similar companies are listed with the differences underlined.
- **Saved companies:** bookmark any company and find it again on the Saved page. Only the company numbers are kept, in your own browser, so they don't follow you to another device.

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

- The search is quick for up to about 5,000 companies. Above that, misspelt and unknown names get too slow. [ARCHITECTURE.md](ARCHITECTURE.md#how-far-this-design-goes) has the measurements and what to change first.
- A misspelt state joined to a name is not read: `manthanlogisticstelengana` finds nothing. With the spaces it works.
- Words like "branch" are not ignored, so `Manthan Logistics, Telangana branch` only suggests the closest names.
- A real but different word can count as a close spelling: `Chandra Textiles` finds Chandika Textiles, labelled as such.
- A few unlisted names that look like a listed one are corrected to it, such as Sahara to Sahyadriya. The page never shows them as an exact match.
- Smaller problems, such as six digits typed beside a name, are listed in [ARCHITECTURE.md](ARCHITECTURE.md#known-limits).
- Names must be in English letters, and the CSV has no dates for name changes.

## AI chats

The AI chats for this project are in [ai-chats](ai-chats). The Claude Code chats were exported by a script from the saved chat files, and the ChatGPT chat with a chat exporter. The prompts, replies and mistakes are as they happened. Private details, such as personal file lists and account names, were cut and marked "[personal details removed]". Pictures are marked "not included".
````

## Tool result

_2026-12-31T17:25:51.218Z_

```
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
```

## Claude used a tool: Bash

_2026-12-31T17:25:54.822Z_

```json
{
  "command": "cd \"/d/File Share\"; git status --short; git log --oneline -8; git log --oneline main..extras; git worktree list; cat src/lib/search/index.ts src/lib/search/limits.ts src/lib/search/extra-words.ts src/lib/search/extract-numbers.ts src/lib/search/normalize.ts",
  "description": "Read the core search code and branch state"
}
```

## Claude used a tool: Bash

_2026-12-31T17:25:55.975Z_

```json
{
  "command": "cd \"/d/File Share\"; cat src/lib/search/match-words.ts src/lib/search/correct-first-word.ts src/lib/search/name-mentions.ts src/lib/search/related.ts src/lib/search/distance.ts src/lib/api/search-response.ts src/lib/companies/service.ts",
  "description": "Read the matching helpers and API response code"
}
```

## Claude used a tool: Bash

_2026-12-31T17:25:56.972Z_

```json
{
  "command": "cd \"/d/File Share\"; cat ARCHITECTURE.md PS.md; cat quality/hand-written.txt; cat .github/workflows/checks.yml; ls -la . ai-chats",
  "description": "Read the architecture notes, brief and hand-written searches"
}
```

## Claude used a tool: Bash

_2026-12-31T17:25:58.031Z_

```json
{
  "command": "cd \"/d/File Share\"; grep -rnE \"PTC|U[0-9]{5}\" tests/*.ts | head -60; cat src/components/results.tsx src/components/search-help.tsx src/components/search-page.tsx src/components/examples.tsx",
  "description": "Read number tests and the results components"
}
```

## Tool result

_2026-12-31T17:25:59.041Z_

```
<persisted-output>
Output too large (39.2KB). Full output saved to: C:\Users\polsu\.claude\projects\d--File-Share\03e5bb4e-7895-46ee-9ad1-264bf3d91498\tool-results\b36ibg6qi.txt

Preview (first 2KB):
b24e38f Keep the AI chats out of the stylesheet
2e4f0ec Add the AI chats
8e8588f Record the main decisions and what was rejected
3c9cc80 Add saved companies and the size limit to the README
d647c62 Underline the details that differ
fb1eef2 Fill the bookmark when a company is saved
8386123 Bring the architecture document up to date
4d34c25 Measure the search again at every size
b24e38f Keep the AI chats out of the stylesheet
2e4f0ec Add the AI chats
D:/File Share b24e38f [extras]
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
...
</persisted-output>
```

## Tool result

_2026-12-31T17:25:59.464Z_

```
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
```

## Tool result

_2026-12-31T17:25:59.677Z_

```
<persisted-output>
Output too large (31KB). Full output saved to: C:\Users\polsu\.claude\projects\d--File-Share\03e5bb4e-7895-46ee-9ad1-264bf3d91498\tool-results\b49un3gh3.txt

Preview (first 2KB):
tests/address-words.test.ts:25:    expect(search("U24354DL2019PTC133291 New Delhi")).toMatchObject({ numberCheck: null, stateCheck: null });
tests/address-words.test.ts:26:    expect(search("U16488TG1997PTC100685 New Delhi").stateCheck).toEqual({ typed: "Delhi", actual: "Telangana" });
tests/api.test.ts:20:      company: { companyNumber: "U91543WB1991PTC100411" },
tests/copy-button.test.ts:33:    expect(await copyText("U24354DL2019PTC133291")).toBe(true);
tests/copy-button.test.ts:34:    expect(writeText).toHaveBeenCalledWith("U24354DL2019PTC133291");
tests/notice.test.ts:21:    ["U24354DL2019PTC133219", "No company has this number, showing the closest one"],
tests/notice.test.ts:25:    ["U24354DL2019PTC133291", null],
tests/parse-csv.test.ts:6:const GOOD = "U24354DL2019PTC133291,Vasundhra Chemicals Private Limited,,Delhi,2019-01-15,Active,41000000";
tests/parse-csv.test.ts:16:      companyNumber: "U24354DL2019PTC133291",
tests/parse-csv.test.ts:27:    ["malformed number", GOOD.replace("U24354", "X24354"), /company_number/],
tests/parse-csv.test.ts:45:    expect(() => parse("U24354DL2019PTC133291,Only Name")).toThrow();
tests/pasted-text.test.ts:11:const CIN = "U16488TG1997PTC100685"; // Manthan Logistics Private Limited, Telangana, formerly Harbourly Electricals
tests/pasted-text.test.ts:26:    "U16488 TG 1997 PTC 100685",
tests/pasted-text.test.ts:27:    "CIN: U16488-TG-1997-PTC-100685",
tests/pasted-text.test.ts:81:    const r = search("Vasundhra Chemicals U99999ZZ2019PTC999999");
tests/pasted-text.test.ts:87:    expect(numbers("Vasundhra Chemicals CIN U24354DL2019PTC133219")).toEqual(["U24354DL2019PTC133291"]);
tests/pasted-text.test.ts:91:    expect(numbers(`${CIN}, U24354DL2019PTC133291`)).toHaveLength(2);
tests/proxy.test.ts:9:  expect(location("/company/u24354dl2019ptc133291")).toBe("http://localhost/company/U24354DL2019PTC133291");
tests/proxy.test.ts:12:it.each(["/company/U24354DL2019PTC133291", "/company/nonsense", "/company/%3Cscript%3E"])(
...
</persisted-output>
```

## Tool result

_2026-12-31T17:26:00.164Z_

````
# Architecture

A Next.js app with one search page, one search API, a page for each company, a list of all of them and a page of saved ones. The data is checked at build time and held in memory. Saved companies stay in the visitor's browser and are never sent to the server.

```
companies.csv
   │  build: check every row, stop on any error
   ▼
companies.json ──► search module ──► /api/search ──► search page
              └──► 600 company pages, the full list and the saved page, built ahead of time
```

## One search, from start to finish

Someone types **"kaveria trading"** and picks **Karnataka**.

1. **Page** ([search-page.tsx](src/components/search-page.tsx), [use-search.ts](src/components/use-search.ts)). It waits for a 200 ms pause in typing, cancels any older request, and calls `/api/search?q=kaveria+trading&state=Karnataka`. The same search goes into the page address, so reload, back and sharing work.
2. **API** ([route.ts](src/app/api/search/route.ts), [search-request.ts](src/lib/api/search-request.ts)). It checks the input: some text or a filter, at most 150 characters, and a state and status from the known lists. Bad input gets a 400 with a readable message. There is no search logic here.
3. **Clean the text** ([extract-numbers.ts](src/lib/search/extract-numbers.ts), [normalize.ts](src/lib/search/normalize.ts)). A company number anywhere in the text would be pulled out and looked up; there is none here. Letters become lower case, punctuation goes, "Pvt Ltd" becomes "private limited", and that ending is separated from the name.
4. **Match** ([search/index.ts](src/lib/search/index.ts)). The text is compared with every company's number, name and old name. No name fits "kaveria trading" as typed, so a second pass allows small spelling mistakes: one letter in words of five to seven letters, two in longer ones, none in shorter ones. "kaveria" is one letter from "kaveriya", so six companies match.
5. **Rank.** Matches are sorted by reason, and each keeps its reason: here, `misspelling`. Within one reason, current names come before old ones and shorter names before longer ones. Ties go by name, state and date, never by which company looks better.
6. **Filter.** Karnataka leaves two companies. The other four are counted, not forgotten.
7. **Page.** Every match corrects to the same words, so it says "Showing results for **Kaveriya** Trading", lists the two companies, and adds "Your filters are hiding 4 matches".

Opening one goes to `/company/<number>`. [related.ts](src/lib/search/related.ts) finds companies with the same or a similar name, and warns if the company's old name now belongs to someone else.

**When step 4 finds nothing as typed,** the search tries again in a fixed order and says what it changed. It leaves out a state, status, year or words like "The" ([extra-words.ts](src/lib/search/extra-words.ts)), then forgives spelling, then reads a first word such as "Delhi" as a state, then shortens repeated letters. If there is still nothing, or only close spellings, it splits joined words such as "vasundraelect" ([split-words.ts](src/lib/search/split-words.ts)). Every part must then be in the name found, or be a full state name. Last of all, it corrects the first word if one company's first word is clearly the closest, so "vasunmdr" finds Vasundhra, or if one clearly sounds the same, so "yasodip agro" finds Yashodeep Agro ([correct-first-word.ts](src/lib/search/correct-first-word.ts)).

## Two-step search

**Step 1: real matches.** The search first looks for names that fit without changing any spelling. They are listed in a fixed order: exact name, the same name without its ending, the same name with a different ending, the same for old names, then names that only contain the words. If anything is found, the search stops there, so a guess is never mixed in with real matches. Extra words such as "The" may be left out in this step. If a state or year was typed, its companies move to the top.

**Step 2: guesses.** Only when step 1 finds nothing does the search forgive spelling and missing spaces, in the order described above. Every name found by changing the spelling is marked `misspelling`, however well it fits after the correction. One case here isn't a guess about spelling: in "Delhi Foods", Delhi is read as a state, and the companies are ordinary matches for "Foods". When every result corrects to the same words, the page shows what the right spelling would show, in the same order.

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
| The API fails, takes over 10 seconds, or the phone is offline | A clear message and "Try again" |
| A change breaks something | GitHub runs the data build, tests, typecheck and production build on every push and pull request ([checks.yml](.github/workflows/checks.yml)) |
| Another site shows this one inside its own page | Browsers refuse, because of the headers in [next.config.ts](next.config.ts) |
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
| 600 | 46 ms | 0.7 MB | 52 MB | 1.6 ms | 35 ms | 40 ms |
| 5,000 | 197 ms | 4.3 MB | 62 MB | 7.6 ms | 186 ms | 257 ms |
| 7,000 | 211 ms | 6.3 MB | 66 MB | 8.6 ms | 226 ms | 392 ms |
| 10,000 | 280 ms | 8.8 MB | 74 MB | 12 ms | 339 ms | 527 ms |
| 20,000 | 593 ms | 17 MB | 99 MB | 22 ms | 664 ms | 837 ms |
| 40,000 | 1,087 ms | 34 MB | 116 MB | 41 ms | 1,377 ms | 1,964 ms |
| 100,000 | 2,907 ms | 86 MB | 227 MB | 134 ms | **3,694 ms** | 5,359 ms |

Measured on 31 December 2026 on a mid-range laptop with Windows 11 and Node 24.14.0, using 220 searches per size: 20 each of 11 kinds. Other programs were running, so an idle machine may be faster. This is the search alone, without the network. The live server will differ.

**It gets too slow somewhere above 5,000 companies.** At 5,000, 95% of searches finish within 186 ms; by 10,000 that is 339 ms, and at 40,000 it is well over a second. The median hides this, because only two kinds of search are slow:

| At 100,000 companies | Median |
|---|---|
| Company number | 23 ms |
| Full name | 111 ms |
| Name with "in" and a state | 381 ms |
| Misspelt name | 2,040 ms |
| Name that is not in the list | 3,694 ms |

Both go through the second, spelling pass, which compares the typed words with every word of every name. If that finds nothing, or only close spellings, the search also tries splitting joined words, and then correcting the first word if there is still nothing. Names typed without spaces take the same path, but the test doesn't measure them. Node handles one search at a time, so one slow search also holds up everyone else on that server.

**What I would change, in order.** None of this is built.

1. **Compare each different word once.** The 100,000 companies have 474,485 words in their names, but only 4,207 different ones. Find which of those are close to the typed word, then look up the companies that use them. This removes the main cost and keeps the rules and the ranking.
2. **Look up exact names and company numbers directly** instead of scanning for them.
3. **Move the data out of memory** once loading takes too long for the first visitor after a server starts.

## Why there is no database

The whole list is 61 KB and changes only when the site is rebuilt. Held in memory, 600 companies take less than 1 MB and a typical search takes under 2 ms. A database would add a network call, a password to protect and something else that can fail, and would find nothing more.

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

Limits of the service itself:

- **No request limit.** The app accepts any number of searches from one visitor, so a script could slow it down for everyone.
- **No error alerts.** A failed search is only written to the server log. Nobody is told, so someone has to look.

Names must be typed in English letters. The CSV has no dates for name changes, so the page can say "Formerly X" but not when.

## Decisions

| What we chose | What we rejected | Why | When we'd change it |
|---|---|---|---|
| Fixed ranking rules | A similarity score | Anyone can explain the order | If real searches show the rules putting the wrong company first |
| Search in memory | A database or search library | The list is 61 KB and changes only on a rebuild | Above about 5,000 companies, or with daily updates |
| Show every company with the same name | Picking the most likely one | 308 of 600 share a name, so a quiet guess could be wrong | If we knew more, such as the city or a director |
| Correct spelling only when nothing matches as typed | Always mixing in close spellings | Exact matches stay clear | If people often miss companies because of this |
| Keep saved companies in the browser | Accounts and sign-in | No personal data to protect | If people need their list on several devices |
| Our own search rules | RAG, vector search or machine learning | We need the exact company, not a similar one, and we have no real searches to train on | When we have real search history |
| State and status filters | Year and capital filters | A year already works in the search box, and capital is for checking a company, not finding it | If users ask to browse by year or size |
# Company search

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Thursday, 31 December at 11:59 pm India time**.

## The task: build a company search

People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

- Find companies by name, old name or company number, even with a spelling mistake
- Show enough to tell two similar companies apart
- Filter by state and status
- Make it clear when nothing matches, and what to try next

[**Download the company list (CSV)**](https://careers.filesure.in/public/data/companies.csv)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll search for misspelt names, old names and near-twins.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?
# Searches written the way a real person would type them, one per line:
#
#   search | type | how likely | right companies | also fine to show
#
# type        exact name, old name, company number, typo, extra words, state words,
#             identical names, no-match
# how likely  high, medium or low: would a CA, lawyer or business owner type this?
# right       Every company the person could mean, then how many that is, in brackets.
#             All of them must be on the first page, with one of them on top.
#             Write "nothing" when no company should be shown.
# also fine   Companies that may be listed too. Anything else shown is a wrong company.
#
# To name companies, use a company number, or words from the current name:
#   Kaveriya Trading                  every current name with these words side by side
#   Kaveriya Trading Private Limited  leaves out "Kaveriya Trading India Private Limited"
#   old: Everline Foods               looks in old names instead
#   Yashodeep Agro @ Delhi @ 2015     only in this state, only from this year
#   Foods; old: Foods                 a semicolon adds another group
#
# Take the answer from companies.csv, not from what the search shows.
# Check the file without running the search: npm run quality -- --check

# Three examples
kaveria trading | typo | high | Kaveriya Trading Private Limited (5) | Kaveriya Trading
Vasundhra Chemicals, Delhi | state words | high | Vasundhra Chemicals @ Delhi (1) | Vasundhra Chemicals; old: Vasundhra Chemicals
Zomato | no-match | medium | nothing |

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
name: Checks

on:
  push:
  pull_request:

permissions:
  contents: read

jobs:
  checks:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          # The version in "engines", so there is one place to change it.
          node-version-file: package.json
          cache: npm
      - run: npm ci
      - run: npm run build:data
      - run: npm test
      # Writes the Next.js types that a fresh copy doesn't have yet.
      - run: npx next typegen
      - run: npm run typecheck
      - run: npm run build
.:
total 1361
drwxr-xr-x 1 polsu 197609      0 Dec 31 22:52 .
drwxr-xr-x 1 polsu 197609      0 Dec 31 18:15 ..
drwxr-xr-x 1 polsu 197609      0 Dec 31 22:55 .git
-rw-r--r-- 1 polsu 197609     19 Dec 31 02:16 .gitattributes
drwxr-xr-x 1 polsu 197609      0 Dec 31 18:26 .github
-rw-r--r-- 1 polsu 197609    169 Dec 31 02:20 .gitignore
drwxr-xr-x 1 polsu 197609      0 Dec 31 17:20 .next
-rw-r--r-- 1 polsu 197609   1028 Dec 31 02:19 AGENTS.md
-rw-r--r-- 1 polsu 197609  15343 Dec 31 19:14 ARCHITECTURE.md
-rw-r--r-- 1 polsu 197609   5043 Dec 31 02:16 PS.md
-rw-r--r-- 1 polsu 197609   4291 Dec 31 22:53 README.md
drwxr-xr-x 1 polsu 197609      0 Dec 31 22:52 ai-chats
-rw-r--r-- 1 polsu 197609  61117 Dec 31 02:47 companies.csv
-rw-r--r-- 1 polsu 197609 748308 Dec 31 16:28 company-search-final-design.html
-rw-r--r-- 1 polsu 197609 133502 Dec 31 15:29 company-search-light-theme.html
-rw-r--r-- 1 polsu 197609    295 Dec 31 02:20 next-env.d.ts
-rw-r--r-- 1 polsu 197609    645 Dec 31 18:26 next.config.ts
drwxr-xr-x 1 polsu 197609      0 Dec 31 02:48 node_modules
-rw-r--r-- 1 polsu 197609 116346 Dec 31 12:48 package-lock.json
-rw-r--r-- 1 polsu 197609    960 Dec 31 12:48 package.json
-rw-r--r-- 1 polsu 197609     60 Dec 31 02:16 postcss.config.mjs
drwxr-xr-x 1 polsu 197609      0 Dec 31 18:31 public
drwxr-xr-x 1 polsu 197609      0 Dec 31 17:33 quality
drwxr-xr-x 1 polsu 197609      0 Dec 31 12:48 scale
drwxr-xr-x 1 polsu 197609      0 Dec 31 17:17 screenshots
drwxr-xr-x 1 polsu 197609      0 Dec 31 02:16 scripts
drwxr-xr-x 1 polsu 197609      0 Dec 31 16:32 src
drwxr-xr-x 1 polsu 197609      0 Dec 31 17:30 tests
-rw-r--r-- 1 polsu 197609    743 Dec 31 02:16 tsconfig.json
-rw-r--r-- 1 polsu 197609 218384 Dec 31 17:41 tsconfig.tsbuildinfo

ai-chats:
total 3876
drwxr-xr-x 1 polsu 197609       0 Dec 31 22:52 .
drwxr-xr-x 1 polsu 197609       0 Dec 31 22:52 ..
-rw-r--r-- 1 polsu 197609 2949009 Dec 31 22:42 2026-12-30-19-50-company-search-page-for-cas-and-lawyers-998892fb.md
-rw-r--r-- 1 polsu 197609   20505 Dec 31 22:42 2026-12-31-07-56-git-worktree-for-ui-final-f4a65395.md
-rw-r--r-- 1 polsu 197609  759314 Dec 31 22:42 2026-12-31-11-03-fuzzy-search-spelling-correction-f072a273.md
-rw-r--r-- 1 polsu 197609   40499 Dec 31 22:42 2026-12-31-12-21-cloudflare-temporary-link-0caa8121.md
-rw-r--r-- 1 polsu 197609  149512 Dec 31 22:42 2026-12-31-16-24-chat-agent-ad.md
-rw-r--r-- 1 polsu 197609   31138 Dec 31 22:52 Improve_Search_Accuracy.md
````

## Claude

_2026-12-31T17:26:02.265Z_

It's about 22:55 and the brief's deadline is 23:59, so I'll do the search fixes first. Numbers with dashes are already covered by a test.

## Claude used a tool: Read

_2026-12-31T17:26:03.183Z_

```json
{
  "file_path": "C:\\Users\\polsu\\.claude\\projects\\d--File-Share\\03e5bb4e-7895-46ee-9ad1-264bf3d91498\\tool-results\\b36ibg6qi.txt",
  "allow_large": true
}
```

## Tool result

_2026-12-31T17:26:03.463Z_

```
1	b24e38f Keep the AI chats out of the stylesheet
2	2e4f0ec Add the AI chats
3	8e8588f Record the main decisions and what was rejected
4	3c9cc80 Add saved companies and the size limit to the README
5	d647c62 Underline the details that differ
6	fb1eef2 Fill the bookmark when a company is saved
7	8386123 Bring the architecture document up to date
8	4d34c25 Measure the search again at every size
9	b24e38f Keep the AI chats out of the stylesheet
10	2e4f0ec Add the AI chats
11	D:/File Share b24e38f [extras]
12	import type { Company, State, Status } from "../companies/types";
13	import { correctBySound, correctFirstWord } from "./correct-first-word";
14	import { editDistance, isCloseSpelling } from "./distance";
15	import { extractNumbers } from "./extract-numbers";
16	import { findStateNames, removeExtraWords } from "./extra-words";
17	import {
18	  fitsBrand,
19	  isRelatedWord,
20	  pairWords,
21	  startsOrMisspellsWord,
22	  startsWord,
23	  type LegalGuess,
24	} from "./match-words";
25	import { findMentions } from "./name-mentions";
26	import { MAX_QUERY_LENGTH } from "./limits";
27	import { compact, LEGAL_WORDS, parseName, type ParsedName } from "./normalize";
28	import { shortenRepeats } from "./repeated-letters";
29	import { createSplitter } from "./split-words";
30	
31	/** Best first. This order is the ranking. */
32	export const REASON_ORDER = [
33	  "exact_number",
34	  "exact_name",
35	  "name_without_legal_form",
36	  "different_legal_form",
37	  "exact_old_name",
38	  "old_name_different_legal_form",
39	  "partial",
40	  "misspelling",
41	  "fits_filters",
42	  "starts_with",
43	] as const;
44	
45	export type ReasonType = (typeof REASON_ORDER)[number];
46	export type MatchedField = "companyNumber" | "name" | "oldName";
47	
48	export interface MatchReason {
49	  type: ReasonType;
50	  /** Null when there was no text, only filters. */
51	  field: MatchedField | null;
52	  /** Plain words for the page to show. */
53	  message: string;
54	}
55	
56	export interface Match {
57	  company: Company;
58	  reason: MatchReason;
59	  /** How many companies, including this one, have exactly this name today. */
60	  sameNameCount: number;
61	}
62	
63	/** Offered when nothing matched. Kept apart from Match so it can never pass for one. */
64	export interface ClosestName {
65	  company: Company;
66	  /** True when it is the old name, not the current one, that is close. */
67	  viaOldName: boolean;
68	  sameNameCount: number;
69	}
70	
71	export type SearchStatus =
72	  | "ok"
73	  | "empty"
74	  | "no_searchable_text"
75	  | "too_general"
76	  | "too_long"
77	  | "no_match"
78	  | "filtered_out";
79	
80	export interface SearchResult {
81	  status: SearchStatus;
82	  matches: Match[];
83	  /** Only on no_match, and only when the distinctive first word fits. */
84	  closest: ClosestName[];
85	  /** Set when only one letter was typed, as a capital. */
86	  startsWith: string | null;
87	  /** Matches (or closest names) that the state or status filter removed. */
88	  hiddenByFilters: number;
89	  /** Companies whose current name is exactly what was typed, before filters. */
90	  exactNameCount: number;
91	  /** The same, when the legal ending was not typed: "Vasundhra Chemicals". */
92	  nameWithoutFormCount: number;
93	  /** Companies that used to have the typed name, before filters. */
94	  formerNameCount: number;
95	  /** On no_match: typed words that resemble nothing in the data. */
96	  unknownWords: string[];
97	  /** The text actually matched, after leaving out a state or filler words. */
98	  searchedText: string;
99	  /** Filler words that had to be left out to find anything, as typed. */
100	  ignoredWords: string[];
101	  /** A state typed with the name. Its companies are listed first. */
102	  stateInText: StateInText | null;
103	  /** A year typed after the name. Companies registered that year are listed first. */
104	  yearInText: YearInText | null;
105	  /** Matches from the typed year that the state or status filter removed. */
106	  yearHiddenByFilters: number;
107	  /** Set when there is something to say about a company number in the text. */
108	  numberCheck: NumberCheck | null;
109	  /** Set when a state typed next to a company number is not that company's state. */
110	  stateCheck: StateCheck | null;
111	  /** Set when spelling was forgiven and every result corrects to the same words. */
112	  correctedTo: Correction | null;
113	  /** A status that was left out of the name, unless the Status filter already asks for it. */
114	  statusInText: Status | null;
115	}
116	
117	export interface CorrectedWord {
118	  text: string;
119	  /** False when the word was typed right, or only half typed. */
120	  corrected: boolean;
121	}
122	
123	export interface Correction {
124	  /** In the company's own order and capitals. */
125	  words: CorrectedWord[];
126	  /** How many of the results have these words in an old name, not the current one. */
127	  oldName: "all" | "some" | "none";
128	}
129	
130	export interface StateCheck {
131	  typed: State;
132	  actual: State;
133	}
134	
135	export interface StateInText {
136	  state: State;
137	  /** How many of the matches are in that state, before filters. */
138	  inState: number;
139	  /** The state filter, when it disagrees with the typed state. The filter wins. */
140	  filterState: State | null;
141	}
142	
143	export interface YearInText {
144	  year: string;
145	  /** How many of the matches are from that year, after filters. */
146	  inYear: number;
147	}
148	
149	export interface NumberCheck {
150	  number: string;
151	  /** The rest of the text. Empty when only a number was typed. */
152	  name: string;
153	  /**
154	   * "name_differs": the text names another company. "name_unconfirmed": it names no
155	   * company we know. "old_name" is not a mistake: it is what the company was called.
156	   */
157	  problem: "not_found" | "name_differs" | "name_unconfirmed" | "old_name";
158	}
159	
160	export interface Filters {
161	  state?: State;
162	  status?: Status;
163	}
164	
165	interface Entry {
166	  company: Company;
167	  current: ParsedName;
168	  old: ParsedName | null;
169	  sameNameCount: number;
170	}
171	
172	interface Query extends ParsedName {
173	  number: string;
174	}
175	
176	interface NameSearch {
177	  matches: Match[];
178	  searchedText: string;
179	  query: Query;
180	  state: State | null;
181	  status: Status | null;
182	  year: string | null;
183	  ignored: string[];
184	  /** Words that were changed to find anything: repeated letters shortened, joined words split. */
185	  changed: string[];
186	}
187	
188	interface NumberSearch {
189	  matches: Match[];
190	  numberCheck: NumberCheck | null;
191	  stateCheck: StateCheck | null;
192	}
193	
194	const toQuery = (text: string): Query => ({ ...parseName(text), number: compact(text) });
195	const passes = (company: Company, { state, status }: Filters) =>
196	  (!state || company.state === state) && (!status || company.status === status);
197	const joined = (n: ParsedName) => n.base.replaceAll(" ", "");
198	
199	function matchName(
200	  q: Query,
201	  name: ParsedName,
202	  isOld: boolean,
203	  allowTypos: boolean,
204	  legalGuess: LegalGuess,
205	): ReasonType | null {
206	  if (q.base === name.base) {
207	    if (q.form === name.form) return isOld ? "exact_old_name" : "exact_name";
208	    if (q.form === null) return isOld ? "exact_old_name" : "name_without_legal_form";
209	    return isOld ? "old_name_different_legal_form" : "different_legal_form";
210	  }
211	  const typed = q.base.split(" ");
212	  if (pairWords(typed, name.words, startsWord, legalGuess)) return "partial";
213	  return allowTypos && pairMisspelt(typed, name, legalGuess) ? "misspelling" : null;
214	}
215	
216	interface Misspelt {
217	  /** The positions in the name that the typed words stand for. */
218	  positions: number[];
219	  /** The words only fit once a space was moved. */
220	  respaced: boolean;
221	}
222	
223	function pairMisspelt(typed: string[], name: ParsedName, legalGuess: LegalGuess): Misspelt | null {
224	  const pairs = pairWords(typed, name.words, startsOrMisspellsWord, legalGuess);
225	  if (pairs) return { positions: pairs, respaced: false };
226	  // Spacing slips: "blue peak infra", "kaveriyatrading".
227	  if (isCloseSpelling(typed.join(""), joined(name))) {
228	    return { positions: name.base.split(" ").map((_, i) => i), respaced: true };
229	  }
230	  for (let i = 0; i + 1 < typed.length; i++) {
231	    const pair = typed[i]! + typed[i + 1]!;
232	    // The joined pair must be spelled right, or "chandik ago" would match every Chandika.
233	    const test: typeof startsWord = (word, target, isLast) =>
234	      word === pair ? word === target : startsOrMisspellsWord(word, target, isLast);
235	    const merged = pairWords(typed.toSpliced(i, 2, pair), name.words, test, legalGuess);
236	    if (merged) return { positions: merged, respaced: true };
237	  }
238	  return null;
239	}
240	
241	function matchNumber(number: string, companyNumber: string, allowTypos: boolean): ReasonType | null {
242	  if (number === companyNumber) return "exact_number";
243	  if (!/\d/.test(number)) return null;
244	  // The start of the number, or its last six digits (the registration number).
245	  if (number.length >= 4 && companyNumber.startsWith(number)) return "partial";
246	  if (/^\d{6}$/.test(number) && companyNumber.endsWith(number)) return "partial";
247	  const nearlyComplete = Math.abs(number.length - companyNumber.length) <= 2;
248	  return allowTypos && nearlyComplete && editDistance(number, companyNumber) <= 2 ? "misspelling" : null;
249	}
250	
251	function messageFor(type: ReasonType, field: MatchedField, company: Company): string {
252	  if (field === "oldName") {
253	    const formerly = `Formerly ${company.oldName}`;
254	    if (type === "misspelling") return `${formerly} (close spelling)`;
255	    if (type === "old_name_different_legal_form") return `${formerly} (different legal form)`;
256	    return formerly;
257	  }
258	  if (field === "companyNumber") {
259	    if (type === "exact_number") return "Exact company number";
260	    if (type === "partial") return "Part of the company number";
261	    return "Close to this company number, not an exact match";
262	  }
263	  switch (type) {
264	    case "exact_name":
265	      return "Exact name";
266	    case "name_without_legal_form":
267	      return "Same name";
268	    case "different_legal_form":
269	      return "Same name, different legal form";
270	    case "misspelling":
271	      return "Close spelling";
272	    default:
273	      return "Name contains your words";
274	  }
275	}
276	
277	function bestReason(q: Query, entry: Entry, allowTypos: boolean, legalGuess: LegalGuess): MatchReason | null {
278	  const { company, current, old } = entry;
279	  const found: [ReasonType | null, MatchedField][] = [
280	    [matchName(q, current, false, allowTypos, legalGuess), "name"],
281	    [old && matchName(q, old, true, allowTypos, legalGuess), "oldName"],
282	    [matchNumber(q.number, company.companyNumber, allowTypos), "companyNumber"],
283	  ];
284	  let best: MatchReason | null = null;
285	  for (const [type, field] of found) {
286	    // Strictly better only, so a current name wins a tie with an old name.
287	    if (type && (!best || REASON_ORDER.indexOf(type) < REASON_ORDER.indexOf(best.type))) {
288	      best = { type, field, message: messageFor(type, field, company) };
289	    }
290	  }
291	  return best;
292	}
293	
294	/** The name that was matched, as written in the list. */
295	const matchedName = ({ company, reason }: Pick<Match, "company" | "reason">) =>
296	  reason.field === "oldName" ? company.oldName! : company.name;
297	
298	const tieBreak = (c: Company) => [c.name, c.state, c.incorporated, c.companyNumber].join("|");
299	
300	export function createSearch(companies: readonly Company[]) {
301	  const nameCounts = new Map<string, number>();
302	  for (const { name } of companies) nameCounts.set(name, (nameCounts.get(name) ?? 0) + 1);
303	
304	  const entries: Entry[] = companies.map((company) => ({
305	    company,
306	    current: parseName(company.name),
307	    old: company.oldName ? parseName(company.oldName) : null,
308	    sameNameCount: nameCounts.get(company.name)!,
309	  }));
310	  const vocabulary = new Set(entries.flatMap((e) => [...e.current.words, ...(e.old?.words ?? [])]));
311	
312	  const splitJoinedWords = createSplitter(vocabulary);
313	
314	  const allNames = entries.flatMap((e) => (e.old ? [e.current, e.old] : [e.current]));
315	  const firstWords = new Set(allNames.map((n) => n.words[0]!));
316	  const allBases = [...new Set(allNames.map((n) => n.base))].map((base) => base.split(" "));
317	
318	  /** Best reason per company. Spelling slips are only forgiven when asked. */
319	  function findAll(q: Query, text: string, allowTypos: boolean): Match[] {
320	    const scan = (legalGuess: LegalGuess) =>
321	      entries.flatMap((entry) => {
322	        const reason = bestReason(q, entry, allowTypos, legalGuess);
323	        return reason ? [{ entry, reason }] : [];
324	      });
325	    // "manthan l" means Logistics before it means Limited.
326	    let found = scan("after_name");
327	    if (found.length === 0) found = scan("always");
328	
329	    const typedName = text.trim().toLowerCase();
330	    // Lower sorts first. After the reason, prefer current names, then the closest
331	    // wording. Ties go by name, state and date, never by which company looks "better".
332	    const sortKey = ({ entry, reason }: (typeof found)[number]) => {
333	      const name = reason.field === "oldName" ? entry.old! : entry.current;
334	      return [
335	        REASON_ORDER.indexOf(reason.type),
336	        reason.field === "oldName" ? 1 : 0,
337	        entry.company.name.toLowerCase() === typedName ? 0 : 1,
338	        name.base.split(" ").length,
339	        q.form === null || q.form === name.form ? 0 : 1,
340	      ];
341	    };
342	    return found
343	      .map((f) => ({ ...f, key: sortKey(f) }))
344	      .sort((a, b) => {
345	        const i = a.key.findIndex((value, n) => value !== b.key[n]);
346	        if (i >= 0) return a.key[i]! - b.key[i]!;
347	        return tieBreak(a.entry.company) < tieBreak(b.entry.company) ? -1 : 1;
348	      })
349	      .map(({ entry, reason }) => ({
350	        company: entry.company,
351	        reason,
352	        sameNameCount: entry.sameNameCount,
353	      }));
354	  }
355	
356	  function findClosest(q: Query): ClosestName[] {
357	    const [brand, ...others] = q.base.split(" ");
358	    const scored = entries.flatMap(({ company, current, old, sameNameCount }) => {
359	      const viaOldName = !fitsBrand(brand!, current.words[0]!);
360	      const name = viaOldName ? old : current;
361	      if (!name || !fitsBrand(brand!, name.words[0]!)) return [];
362	      const related = others.filter((o) => name.words.slice(1).some((w) => isRelatedWord(o, w))).length;
363	      const length = name.base.split(" ").length;
364	      return [{ closest: { company, viaOldName, sameNameCount }, related, length }];
365	    });
366	    const most = Math.max(0, ...scored.map((s) => s.related));
367	    return scored
368	      .filter((s) => s.related === most)
369	      .sort(
370	        (a, b) =>
371	          Number(a.closest.viaOldName) - Number(b.closest.viaOldName) ||
372	          a.length - b.length ||
373	          (tieBreak(a.closest.company) < tieBreak(b.closest.company) ? -1 : 1),
374	      )
375	      .map((s) => s.closest);
376	  }
377	
378	  const browse = (filters: Filters): Match[] =>
379	    entries
380	      .filter((e) => passes(e.company, filters))
381	      .sort((a, b) => (tieBreak(a.company) < tieBreak(b.company) ? -1 : 1))
382	      .map(({ company, sameNameCount }) => ({
383	        company,
384	        sameNameCount,
385	        reason: { type: "fits_filters", field: null, message: "Fits your filters" },
386	      }));
387	
388	  /** Names in use today only, so the list reads like an index. */
389	  const browseLetter = (letter: string): Match[] =>
390	    browse({})
391	      .filter((m) => m.company.name.toUpperCase().startsWith(letter))
392	      .map((m) => ({
393	        ...m,
394	        reason: { type: "starts_with", field: "name", message: `Starts with ${letter}` },
395	      }));
396	
397	  /** Before filters. Returns a status when the text has nothing to search for. */
398	  function findByName(text: string): NameSearch | SearchStatus {
399	    const asTyped = findSpelled(text);
400	    if (typeof asTyped === "string" || asTyped.matches.length > 0) return asTyped;
401	    return findChanged(shortenRepeats(text)) ?? asTyped;
402	  }
403	
404	  /** The first of these rewritten texts that finds a name. */
405	  function findChanged(rewritten: { text: string; words: string[] }[]): NameSearch | null {
406	    for (const { text, words } of rewritten) {
407	      const found = findSpelled(text);
408	      if (typeof found === "string" || found.matches.length === 0 || found.searchedText === "") continue;
409	      // However well it fits now, it was not typed that way.
410	      const matches = found.matches.map((m): Match => {
411	        const field = m.reason.field ?? "name";
412	        const message = messageFor("misspelling", field, m.company);
413	        return { ...m, reason: { type: "misspelling", field, message } };
414	      });
415	      return { ...found, matches, changed: words };
416	    }
417	    return null;
418	  }
419	
420	  /** Every part has to be in the name, so "ramanthan" is never taken for Rajasthan. */
421	  function findSplit(text: string): NameSearch | null {
422	    for (const split of splitJoinedWords(text)) {
423	      const found = findChanged([split]);
424	      const parts = parseName(split.words.join(" ")).words;
425	      const readsState = !split.state || found?.state === split.state;
426	      if (found && readsState && parts.every((part) => found.query.words.includes(part))) return found;
427	    }
428	    return null;
429	  }
430	
431	  /** The last try before "no match": the first word corrected, the rest as typed. */
432	  function findCorrected(text: string, query: Query): NameSearch | null {
433	    const typed = query.base.split(" ")[0]!;
434	    const words = [correctFirstWord(typed, firstWords), correctBySound(typed, firstWords)];
435	    const isTyped = new RegExp(`\\b${typed}\\b`, "i");
436	    return findChanged(
437	      words.flatMap((word) => (word ? [{ text: text.replace(isTyped, word), words: [word] }] : [])),
438	    );
439	  }
440	
441	  /** The words every result corrects to, or null when they differ. */
442	  function findCorrectedWords({ matches, query, changed }: NameSearch): CorrectedWord[] | null {
443	    const isSpelling = ({ reason }: Match) =>
444	      reason.type === "misspelling" && reason.field !== "companyNumber";
445	    if (matches.length === 0 || !matches.every(isSpelling)) return null;
446	
447	    const typed = query.base.split(" ");
448	    const results = matches.map(({ company, reason }) => {
449	      const written = matchedName({ company, reason });
450	      const name = parseName(written);
451	      const display = written.replace(/[()]/g, "").split(" ");
452	      const fit = pairMisspelt(typed, name, "after_name") ?? pairMisspelt(typed, name, "always");
453	      if (!fit) return [];
454	      return fit.positions
455	        .sort((a, b) => a - b)
456	        .filter((i) => !LEGAL_WORDS.has(name.words[i]!))
457	        .map((i): CorrectedWord => {
458	          const word = name.words[i]!;
459	          const typedRight = typed.some(
460	            (t) => (fit.respaced ? word === t : word.startsWith(t)) && !changed.includes(t),
461	          );
462	          return { text: display[i]!, corrected: !typedRight };
463	        });
464	    });
465	    const first = results[0]!;
466	    const same = (words: CorrectedWord[]) => words.map((w) => w.text.toLowerCase()).join(" ");
467	    return first.length === 0 || results.some((words) => same(words) !== same(first)) ? null : first;
468	  }
469	
470	  /** What the correct spelling finds, in the same order. Without this, "agto" misses some of "agro". */
471	  function findAsCorrected(found: NameSearch, words: CorrectedWord[]): NameSearch {
472	    const text = [...words.map((w) => w.text), found.query.form ?? ""].join(" ").trim();
473	    const right = findChanged([{ text, words: found.changed }]);
474	    return right ? { ...found, matches: right.matches, searchedText: text } : found;
475	  }
476	
477	  /** What the page says about the correction. */
478	  function describeCorrection(corrected: CorrectedWord[], { matches, query }: NameSearch): Correction {
479	    // A typed ending is only repeated when it is true of every result.
480	    const allHaveIt = matches.every((m) => parseName(matchedName(m)).form === query.form);
481	    const ending = allHaveIt ? query.form : null;
482	    const endingWords = (ending?.split(" ") ?? []).map((w) => ({
483	      text: w[0]!.toUpperCase() + w.slice(1),
484	      corrected: false,
485	    }));
486	    const viaOldName = matches.filter((m) => m.reason.field === "oldName").length;
487	    return {
488	      words: [...corrected, ...endingWords],
489	      oldName: viaOldName === 0 ? "none" : viaOldName === matches.length ? "all" : "some",
490	    };
491	  }
492	
493	  function findSpelled(text: string): NameSearch | SearchStatus {
494	    const found = findWithoutExtras(text);
495	    if (typeof found === "string" || found.matches.length > 0) return found;
496	    // "Delhi Foods": nothing has that name, so read Delhi as a state after all.
497	    const extras = removeExtraWords(text, true);
498	    const query = toQuery(extras.text);
499	    if (!extras.state || query.base.length < 2) return found;
500	    for (const allowTypos of [false, true]) {
501	      const matches = findAll(query, extras.text, allowTypos);
502	      if (matches.length > 0) return { ...extras, matches, searchedText: extras.text, query, changed: [] };
503	    }
504	    return found;
505	  }
506	
507	  function findWithoutExtras(text: string): NameSearch | SearchStatus {
508	    const typed = toQuery(text);
509	    if (typed.words.length === 0) return "no_searchable_text";
510	    if (typed.base.length < 2) return "too_general";
511	
512	    const extras = removeExtraWords(text);
513	    const trimmed = toQuery(extras.text);
514	    const hasExtras = extras.state !== null || extras.ignored.length > 0;
515	
516	    // The text as typed always comes first, so extra words are only dropped when needed,
517	    // and spelling is only forgiven when nothing matches without it.
518	    for (const allowTypos of [false, true]) {
519	      const matches = findAll(typed, text, allowTypos);
520	      if (matches.length > 0) {
521	        return {
522	          matches,
523	          searchedText: text,
524	          query: typed,
525	          state: null,
526	          status: null,
527	          year: null,
528	          ignored: [],
529	          changed: [],
530	        };
531	      }
532	      if (!hasExtras || trimmed.base.length < 2) continue;
533	      const looser = findAll(trimmed, extras.text, allowTypos);
534	      if (looser.length > 0) {
535	        return { ...extras, matches: looser, searchedText: extras.text, query: trimmed, changed: [] };
536	      }
537	    }
538	    if (trimmed.base.length < 2) {
539	      if (!extras.state) {
540	        // Only a status or year was typed ("Active"), so there was no name to find.
541	        const hasOther = extras.status !== null || /\d/.test(text);
542	        return hasOther
543	          ? { ...extras, matches: [], searchedText: text, query: typed, changed: [] }
544	          : "too_general";
545	      }
546	      return {
547	        ...extras,
548	        matches: browse({ state: extras.state }),
549	        searchedText: "",
550	        query: trimmed,
551	        changed: [],
552	      };
553	    }
554	    return { ...extras, matches: [], searchedText: extras.text, query: trimmed, changed: [] };
555	  }
556	
557	  /** Is this text the company's name today, its old name, or neither? */
558	  function whichName(text: string, { company }: Match): "current" | "old" | null {
559	    const { current, old } = entries.find((e) => e.company === company)!;
560	    const typed = [toQuery(text), toQuery(removeExtraWords(text).text)];
561	    const mentions = findMentions(text, allBases);
562	    const fits = (name: ParsedName) =>
563	      typed.some((q) => {
564	        const type = q.base ? matchName(q, name, false, true, "always") : "exact_name";
565	        return type !== null && type !== "different_legal_form";
566	      }) ||
567	      // Or the full name is somewhere inside longer text, such as an invoice line.
568	      mentions.some((m) => m.base === name.base && (m.form === null || m.form === name.form));
569	    if (fits(current)) return "current";
570	    return old && fits(old) ? "old" : null;
571	  }
572	
573	  /** A full name in the text that belongs to a company other than `own`, or used to. */
574	  function otherNameIn(text: string, own: Match[]): string | null {
575	    const ownNames = own.flatMap(({ company }) => {
576	      const { current, old } = entries.find((e) => e.company === company)!;
577	      return old ? [current, old] : [current];
578	    });
579	    const other = findMentions(text, allBases).find(
580	      ({ base, form }) =>
581	        !ownNames.some((n) => n.base === base) ||
582	        // The same words with another ending count only if such a company exists.
583	        allNames.some((n) => n.base === base && n.form === form),
584	    );
585	    return other ? `${other.base} ${other.form ?? ""}`.trim() : null;
586	  }
587	
588	  /** For text with a company number in it. The number decides; the name is checked against it. */
589	  function findByNumber(numbers: string[], rest: string): NumberSearch {
590	    const byNumber = (allowTypos: boolean) =>
591	      entries.flatMap(({ company, sameNameCount }): Match[] => {
592	        const types = numbers.map((n) => matchNumber(n, company.companyNumber, allowTypos));
593	        const type = (["exact_number", "partial", "misspelling"] as const).find((t) => types.includes(t));
594	        if (!type) return [];
595	        const message = messageFor(type, "companyNumber", company);
596	        return [{ company, sameNameCount, reason: { type, field: "companyNumber", message } }];
597	      });
598	    const number = numbers[0]!;
599	    const hasName = toQuery(rest).words.length > 0;
600	    // Right as far as it goes: the whole number, or the start of it.
601	    const certain = byNumber(false);
602	    const found = certain.length > 0 ? certain : byNumber(true);
603	    const names = hasName ? found.map((m) => whichName(rest, m)) : [];
604	    const nameFits = !hasName || names.some((n) => n !== null);
605	    const otherName = nameFits ? null : otherNameIn(rest, found);
606	
607	    if (certain.length > 0) {
608	      const only = certain.length === 1 ? certain[0]! : null;
609	      const typedStates = only ? findStateNames(rest) : [];
610	      const stateCheck =
611	        only && typedStates.length > 0 && !typedStates.includes(only.company.state)
612	          ? { typed: typedStates[0]!, actual: only.company.state }
613	          : null;
614	      const answer = (problem: NumberCheck["problem"] | null): NumberSearch => ({
615	        matches: certain,
616	        numberCheck: problem && { number, name: rest, problem },
617	        stateCheck,
618	      });
619	      if (nameFits || numbers.length > 1) return answer(only && names[0] === "old" ? "old_name" : null);
620	      if (!otherName) return answer("name_unconfirmed");
621	      return { ...answer("name_differs"), matches: withNameMatches(certain, rest, otherName) };
622	    }
623	    return {
624	      matches: found.length > 0 && nameFits ? found : withNameMatches(found, rest, otherName),
625	      numberCheck: { number, name: rest, problem: "not_found" },
626	      stateCheck: null,
627	    };
628	  }
629	
630	  /** The number and the name disagree, so show both sides and let the person decide. */
631	  function withNameMatches(byNumber: Match[], rest: string, otherName: string | null): Match[] {
632	    const listed = new Set(byNumber.map((m) => m.company));
633	    const search = (text: string) => {
634	      const found = toQuery(text).words.length > 0 ? findByName(text) : null;
635	      return found && typeof found === "object" ? found.matches : [];
636	    };
637	    let byName = search(rest);
638	    if (byName.length === 0 && otherName) byName = search(otherName);
639	    const rank = (m: Match) => (listed.has(m.company) ? -1 : REASON_ORDER.indexOf(m.reason.type));
640	    return [...byNumber, ...byName.filter((m) => !listed.has(m.company))].sort((x, y) => rank(x) - rank(y));
641	  }
642	
643	  return function search(text: string, filters: Filters = {}): SearchResult {
644	    const result = (status: SearchStatus, extra: Partial<SearchResult> = {}): SearchResult => ({
645	      status,
646	      matches: [],
647	      closest: [],
648	      startsWith: null,
649	      hiddenByFilters: 0,
650	      exactNameCount: 0,
651	      nameWithoutFormCount: 0,
652	      formerNameCount: 0,
653	      unknownWords: [],
654	      searchedText: text.trim(),
655	      ignoredWords: [],
656	      stateInText: null,
657	      yearInText: null,
658	      yearHiddenByFilters: 0,
659	      numberCheck: null,
660	      stateCheck: null,
661	      correctedTo: null,
662	      statusInText: null,
663	      ...extra,
664	    });
665	    /** Applies the filters and fills in the counts. `all` is every match before filters. */
666	    const answer = (all: Match[], extra: Partial<SearchResult>) => {
667	      const matches = all.filter((m) => passes(m.company, filters));
668	      const count = (type: ReasonType) => all.filter((m) => m.reason.type === type).length;
669	      return result(matches.length > 0 ? "ok" : all.length > 0 ? "filtered_out" : "no_match", {
670	        matches,
671	        hiddenByFilters: all.length - matches.length,
672	        exactNameCount: count("exact_name"),
673	        nameWithoutFormCount: count("name_without_legal_form"),
674	        formerNameCount: count("exact_old_name"),
675	        ...extra,
676	      });
677	    };
678	
679	    if (!text.trim()) {
680	      if (!filters.state && !filters.status) return result("empty");
681	      const matches = browse(filters);
682	      return result(matches.length > 0 ? "ok" : "no_match", { matches });
683	    }
684	    if (text.length > MAX_QUERY_LENGTH) return result("too_long");
685	    if (/^[a-z]$/i.test(text.trim())) {
686	      const letter = text.trim().toUpperCase();
687	      return answer(browseLetter(letter), { startsWith: letter, searchedText: letter });
688	    }
689	
690	    const { numbers, rest } = extractNumbers(text);
691	    if (numbers.length > 0) {
692	      const { matches, numberCheck, stateCheck } = findByNumber(numbers, rest);
693	      return answer(matches, { numberCheck, stateCheck });
694	    }
695	
696	    let found = findByName(rest || text);
697	    if (typeof found === "string") return result(found);
698	    // A missing space must not change what is found, so the split text replaces a guess.
699	    // Anything that fits as typed stays as it is.
700	    if (found.matches.every((m) => m.reason.type === "misspelling")) {
701	      found = findSplit(rest || text) ?? found;
702	    }
703	    if (found.matches.length === 0) found = findCorrected(rest || text, found.query) ?? found;
704	    const corrected = findCorrectedWords(found);
705	    if (corrected) found = findAsCorrected(found, corrected);
706	    const { matches, query, searchedText, state, status, year, ignored } = found;
707	
708	    if (matches.length === 0) {
709	      const isKnown = (typed: string) =>
710	        [...vocabulary].some((word) => startsOrMisspellsWord(typed, word, false));
711	      const allClosest = findClosest(query);
712	      const closest = allClosest.filter((c) => passes(c.company, filters));
713	      return result("no_match", {
714	        closest,
715	        hiddenByFilters: allClosest.length - closest.length,
716	        unknownWords: query.base.split(" ").filter((w) => !isKnown(w)),
717	      });
718	    }
719	
720	    // A typed state or year is a hint, not a filter: its companies move up, and the rest stay.
721	    const isInState = (m: Match) => m.company.state === state;
722	    const inState = state ? matches.filter(isInState) : [];
723	    const isInYear = (m: Match) => year !== null && m.company.incorporated.startsWith(year);
724	    const place = (m: Match) => (state && !isInState(m) ? 2 : 0) + (year && !isInYear(m) ? 1 : 0);
725	    const ordered = [...matches].sort((a, b) => place(a) - place(b));
726	    const inYear = matches.filter(isInYear);
727	    const shownInYear = inYear.filter((m) => passes(m.company, filters)).length;
728	    return answer(ordered, {
729	      yearHiddenByFilters: inYear.length - shownInYear,
730	      searchedText,
731	      ignoredWords: ignored,
732	      yearInText: year ? { year, inYear: shownInYear } : null,
733	      correctedTo: corrected && describeCorrection(corrected, found),
734	      statusInText: status === filters.status ? null : status,
735	      stateInText: state && {
736	        state,
737	        inState: inState.length,
738	        filterState: filters.state && filters.state !== state ? filters.state : null,
739	      },
740	    });
741	  };
742	}
743	/** The longest name in the data is 45 characters. */
744	export const MAX_QUERY_LENGTH = 150;
745	import { STATE_CODES, type State, type Status } from "../companies/types";
746	import { isCloseSpelling } from "./distance";
747	import { LEGAL_WORDS, parseName } from "./normalize";
748	
749	/** Words people add around a name. None is used in a name in the list. */
750	const FILLER = new Set(["the", "messrs", "messers", "ms", "co", "company", "companies", "and"]);
751	
752	const STATES = [
753	  ...(Object.keys(STATE_CODES) as State[]).map((state) => ({ state, plain: state.toLowerCase().replace(" ", "") })),
754	  // The city, which people type for the state.
755	  { state: "Delhi" as const, plain: "newdelhi" },
756	].map((s) => ({ ...s, code: STATE_CODES[s.state].toLowerCase() }));
757	
758	const STATUS_WORDS = new Map<string, Status>([
759	  ["active", "Active"],
760	  ["amalgamated", "Amalgamated"],
761	  ["strikeoff", "Strike Off"],
762	  ["struckoff", "Strike Off"],
763	  ["underliquidation", "Under Liquidation"],
764	]);
765	
766	const plain = (words: string[]) => words.join("").toLowerCase().replace(/[^a-z0-9]/g, "");
767	
768	type Place = "start" | "middle" | "end";
769	
770	function readState(words: string[], place: Place): State | null {
771	  const typed = plain(words);
772	  const match = STATES.find(
773	    (s) =>
774	      typed === s.plain ||
775	      isCloseSpelling(typed, s.plain) ||
776	      // In the middle, a code could be anything. Only the last word can be half typed.
777	      (place !== "middle" && typed === s.code) ||
778	      (place === "end" && typed.length >= 3 && typed !== "new" && s.plain.startsWith(typed)),
779	  );
780	  return match?.state ?? null;
781	}
782	
783	/**
784	 * States written out in full, misspellings included. Codes are left out: next to a
785	 * company number, "UP" or "KA" may well mean something else.
786	 */
787	export function findStateNames(text: string): State[] {
788	  const words = text.split(/[^a-z]+/i).filter(Boolean);
789	  const found = words.flatMap((_, i) =>
790	    [1, 2].flatMap((size) => (i + size <= words.length ? (readState(words.slice(i, i + size), "middle") ?? []) : [])),
791	  );
792	  return [...new Set(found)];
793	}
794	
795	export interface WithoutExtras {
796	  /** What is left, as typed. */
797	  text: string;
798	  state: State | null;
799	  status: Status | null;
800	  /** A year after the name, unless it looks like part of a company number. */
801	  year: string | null;
802	  /** Everything left out except the state, as typed and in order. */
803	  ignored: string[];
804	}
805	
806	interface Word {
807	  text: string;
808	  index: number;
809	}
810	
811	/**
812	 * "Find Manthan Logistics, Telangana, Active" -> "Manthan Logistics" + Telangana + Active.
813	 * A state at the start of a longer text may be part of a name, so it is only taken as a
814	 * state when `stateFirst` is set.
815	 */
816	export function removeExtraWords(text: string, stateFirst = false): WithoutExtras {
817	  const words: Word[] = text
818	    .split(/[\s,;()]+/)
819	    .filter((w) => /[a-z0-9]/i.test(w))
820	    .map((w, index) => ({ text: w, index }));
821	  const ignored: Word[] = [];
822	  /** Takes `size` words out at `at` and remembers them as one. */
823	  const leaveOut = (at: number, size: number) => {
824	    const removed = words.splice(at, size);
825	    ignored.push({ text: removed.map((w) => w.text).join(" "), index: removed[0]!.index });
826	  };
827	  const plainAt = (at: number, size: number) =>
828	    at >= 0 && at + size <= words.length ? plain(words.slice(at, at + size).map((w) => w.text)) : "";
829	
830	  /** "U20269 DL 1985" and "PTC 1985" are pieces of a company number, not years. */
831	  const isInNumber = (at: number) => {
832	    const before = STATES.some((s) => s.code === plainAt(at - 1, 1)) ? at - 2 : at - 1;
833	    return /\d|^p[tl]c$/.test(plainAt(before, 1));
834	  };
835	
836	  let status: Status | null = null;
837	  let lastYear: Word | null = null;
838	  for (let i = 0; i < words.length; ) {
839	    const size = [2, 1].find((n) => STATUS_WORDS.has(plainAt(i, n)));
840	    if (size) {
841	      status ??= STATUS_WORDS.get(plainAt(i, size))!;
842	      leaveOut(i, size);
843	    } else if (/^(19|20)\d\d$/.test(plainAt(i, 1))) {
844	      lastYear = isInNumber(i) ? null : words[i]!;
845	      leaveOut(i, 1);
846	    } else i++;
847	  }
848	  if (plainAt(0, 1) === "find") leaveOut(0, 1);
849	  if (plainAt(words.length - 2, 2) === "companydetails") leaveOut(words.length - 2, 2);
850	
851	  let state: State | null = null;
852	  for (let i = 0; i < (stateFirst ? 1 : words.length) && !state; i++) {
853	    for (const size of [2, 1]) {
854	      if (i + size > words.length || (i === 0 && size !== words.length && !stateFirst)) continue;
855	      const group = words.slice(i, i + size).map((w) => w.text);
856	      // Not "in Karnataka" as a misspelt "Karnataka": "in" is dealt with below.
857	      if (size === 2 && plainAt(i, 1) === "in") continue;
858	      // "Gujarat, India": the country after a state says nothing about the name.
859	      const beforeIndia = i > 0 && i + size === words.length - 1 && plainAt(i + size, 1) === "india";
860	      const isEnd = i + size === words.length || beforeIndia;
861	      state = readState(group, isEnd ? "end" : i === 0 ? "start" : "middle");
862	      if (state) {
863	        if (beforeIndia) leaveOut(i + size, 1);
864	        // "Foods in Delhi". Anywhere else, "in" may be the start of India.
865	        const hasIn = plainAt(i - 1, 1) === "in";
866	        words.splice(hasIn ? i - 1 : i, hasIn ? size + 1 : size);
867	        break;
868	      }
869	    }
870	  }
871	  // "Yashodeep Agro in 1985", once nothing but extra words comes after the name.
872	  const yearWord = lastYear && words.every((w) => w.index < lastYear.index) ? lastYear : null;
873	  const last = words.length - 1;
874	  if (yearWord && plainAt(last, 1) === "in" && words[last]!.index === yearWord.index - 1) words.pop();
875	
876	  for (let i = 0; i < words.length; ) {
877	    if (FILLER.has(plainAt(i, 1))) leaveOut(i, 1);
878	    else i++;
879	  }
880	
881	  // "Udayan Healthcare Limited India": here India is a place, not part of the name.
882	  const parsed = parseName(words.map((w) => w.text).join(" ")).words;
883	  if (parsed.at(-1) === "india" && LEGAL_WORDS.has(parsed.at(-2) ?? "")) leaveOut(words.length - 1, 1);
884	
885	  return {
886	    text: words.map((w) => w.text).join(" "),
887	    state,
888	    status,
889	    year: yearWord && plain([yearWord.text]),
890	    ignored: ignored.sort((a, b) => a.index - b.index).map((w) => w.text),
891	  };
892	}
893	import { compact } from "./normalize";
894	
895	// L/U, 5 digits, state, year, PTC or similar, 6 digits, with any spaces or dashes between.
896	const run = (part: string, times: number) => `(?:[\\s.-]*${part}){${times}}`;
897	const COMPANY_NUMBER = new RegExp(
898	  `(?<![A-Z0-9])[LU]${run("\\d", 5)}${run("[A-Z]", 2)}${run("\\d", 4)}${run("[A-Z]", 3)}${run("\\d", 6)}(?![A-Z0-9])`,
899	  "gi",
900	);
901	const LABEL =
902	  /\b(?:corporate identi(?:ty|fication) number|company (?:number|no)|cin)\b(?:\s*(?:number|no)\b)?[\s.:#-]*/gi;
903	
904	/** One long word that is mostly digits: a company number with a slip in it. */
905	function looksLikeNumber(word: string): boolean {
906	  const plain = compact(word);
907	  return /^[A-Z0-9]{19,23}$/.test(plain) && (plain.match(/\d/g)?.length ?? 0) >= 9;
908	}
909	
910	/** "Manthan Logistics (CIN: U16488TG1997PTC100685)" -> the number, and the rest */
911	export function extractNumbers(text: string): { numbers: string[]; rest: string } {
912	  const numbers: string[] = [];
913	  const take = (found: string) => {
914	    numbers.push(compact(found));
915	    return " ";
916	  };
917	  let rest = text.replace(/\bcin(?=[lu]\d)/gi, " ").replace(LABEL, " ").replace(COMPANY_NUMBER, take);
918	  if (numbers.length === 0) {
919	    rest = rest.replace(/\S+/g, (word) => (looksLikeNumber(word) ? take(word) : word));
920	  }
921	  return { numbers: [...new Set(numbers)], rest: rest.replace(/\s+/g, " ").trim() };
922	}
923	import { isCloseSpelling } from "./distance";
924	
925	export type LegalForm = "private limited" | "limited";
926	
927	export interface ParsedName {
928	  /** All words, lower case, with abbreviations spelled out. */
929	  words: string[];
930	  /** The words without the legal ending: "kaveriya trading". */
931	  base: string;
932	  form: LegalForm | null;
933	}
934	
935	export const LEGAL_WORDS = new Set(["private", "limited"]);
936	
937	const SHORT_FORMS = new Map([
938	  ...["pvt", "prvt", "pvte", "pte", "pvrt", "prv"].map((w) => [w, "private"] as const),
939	  ...["ltd", "ldt", "lmt", "lmtd", "ltdd", "lt", "limt", "litd", "lts"].map((w) => [w, "limited"] as const),
940	]);
941	
942	/** Legal words are the same everywhere, so their misspellings are always safe to fix. */
943	function fixLegalWord(word: string): string {
944	  const known = SHORT_FORMS.get(word);
945	  if (known) return known;
946	  for (const legal of LEGAL_WORDS) if (isCloseSpelling(word, legal)) return legal;
947	  return word;
948	}
949	
950	/** "Kaveriya Trading (P) Ltd." -> kaveriya trading + private limited */
951	export function parseName(text: string): ParsedName {
952	  const words = text
953	    .normalize("NFKD")
954	    .replace(/[\u0300-\u036f]/g, "") // accents
955	    .toLowerCase()
956	    .replace(/^\s*m\/s\b/, " ") // "M/s Kaveriya Trading"
957	    .replace(/[^a-z0-9]+/g, " ")
958	    .replace(/\bpvt(ltd|l td)\b/g, "private limited")
959	    .trim()
960	    .split(" ")
961	    .filter(Boolean)
962	    .map(fixLegalWord)
963	    // "P Ltd", "Priv Ltd"
964	    .map((word, i, all) => (all[i + 1] === "limited" && "private".startsWith(word) ? "private" : word));
965	
966	  const baseWords = [...words];
967	  let form: LegalForm | null = null;
968	  if (baseWords.at(-1) === "limited") {
969	    baseWords.pop();
970	    form = "limited";
971	  }
972	  if (baseWords.at(-1) === "private") {
973	    baseWords.pop();
974	    form = "private limited";
975	  }
976	  return { words, base: baseWords.join(" "), form };
977	}
978	
979	/** Company numbers are compared without spaces or punctuation. */
980	export const compact = (text: string) => text.toUpperCase().replace(/[^A-Z0-9]/g, "");
981	
```

## Claude used a tool: Read

_2026-12-31T17:26:03.920Z_

```json
{
  "file_path": "C:\\Users\\polsu\\.claude\\projects\\d--File-Share\\03e5bb4e-7895-46ee-9ad1-264bf3d91498\\tool-results\\b49un3gh3.txt",
  "allow_large": true
}
```

## Tool result

_2026-12-31T17:26:04.530Z_

```
1	tests/address-words.test.ts:25:    expect(search("U24354DL2019PTC133291 New Delhi")).toMatchObject({ numberCheck: null, stateCheck: null });
2	tests/address-words.test.ts:26:    expect(search("U16488TG1997PTC100685 New Delhi").stateCheck).toEqual({ typed: "Delhi", actual: "Telangana" });
3	tests/api.test.ts:20:      company: { companyNumber: "U91543WB1991PTC100411" },
4	tests/copy-button.test.ts:33:    expect(await copyText("U24354DL2019PTC133291")).toBe(true);
5	tests/copy-button.test.ts:34:    expect(writeText).toHaveBeenCalledWith("U24354DL2019PTC133291");
6	tests/notice.test.ts:21:    ["U24354DL2019PTC133219", "No company has this number, showing the closest one"],
7	tests/notice.test.ts:25:    ["U24354DL2019PTC133291", null],
8	tests/parse-csv.test.ts:6:const GOOD = "U24354DL2019PTC133291,Vasundhra Chemicals Private Limited,,Delhi,2019-01-15,Active,41000000";
9	tests/parse-csv.test.ts:16:      companyNumber: "U24354DL2019PTC133291",
10	tests/parse-csv.test.ts:27:    ["malformed number", GOOD.replace("U24354", "X24354"), /company_number/],
11	tests/parse-csv.test.ts:45:    expect(() => parse("U24354DL2019PTC133291,Only Name")).toThrow();
12	tests/pasted-text.test.ts:11:const CIN = "U16488TG1997PTC100685"; // Manthan Logistics Private Limited, Telangana, formerly Harbourly Electricals
13	tests/pasted-text.test.ts:26:    "U16488 TG 1997 PTC 100685",
14	tests/pasted-text.test.ts:27:    "CIN: U16488-TG-1997-PTC-100685",
15	tests/pasted-text.test.ts:81:    const r = search("Vasundhra Chemicals U99999ZZ2019PTC999999");
16	tests/pasted-text.test.ts:87:    expect(numbers("Vasundhra Chemicals CIN U24354DL2019PTC133219")).toEqual(["U24354DL2019PTC133291"]);
17	tests/pasted-text.test.ts:91:    expect(numbers(`${CIN}, U24354DL2019PTC133291`)).toHaveLength(2);
18	tests/proxy.test.ts:9:  expect(location("/company/u24354dl2019ptc133291")).toBe("http://localhost/company/U24354DL2019PTC133291");
19	tests/proxy.test.ts:12:it.each(["/company/U24354DL2019PTC133291", "/company/nonsense", "/company/%3Cscript%3E"])(
20	tests/quality-fixes.test.ts:108:        "U49764DL2015PTC170829",
21	tests/quality-fixes.test.ts:109:        "U20269DL1985PTC126715",
22	tests/quality-fixes.test.ts:133:    "U20269DL1985PTC126715",
23	tests/quality-fixes.test.ts:134:    "U20269 DL 1985 PTC 126715",
24	tests/quality-fixes.test.ts:135:    "U20269DL1985",
25	tests/quality-fixes.test.ts:136:    "U20269 DL 1985",
26	tests/quality-fixes.test.ts:138:    "Yashodeep Agro U20269 DL 1985",
27	tests/quality-fixes.test.ts:139:    "Yashodeep Agro PTC 1985",
28	tests/quality-fixes.test.ts:140:    "Yashodeep Agro U20269DL1985PTC126715",
29	tests/quality-fixes.test.ts:166:    expect(search("Yashodeep Agro in PTC 1985").yearInText).toBeNull();
30	tests/related.test.ts:13:    const { similar } = related(byNumber("U24354DL2019PTC133291"));
31	tests/related.test.ts:23:    const { similar } = related(byNumber("U20269DL1985PTC126715")); // Yashodeep Agro Private Limited
32	tests/related.test.ts:31:    const { similar } = related(byNumber("U42279DL2015PLC104384")); // Udayan Healthcare Limited
33	tests/related.test.ts:49:    const { oldNameNowUsedBy } = related(byNumber("U26088TG2021PTC126852")); // formerly Everline Steels
34	tests/related.test.ts:56:    const { oldNameNowUsedBy } = related(byNumber("U52469TN2007PTC116303"));
35	tests/related.test.ts:58:    expect(related(byNumber("U99924WB1995PTC116988")).oldNameNowUsedBy).toHaveLength(3);
36	tests/related.test.ts:68:    const a = byNumber("U80156RJ2000PTC102055"); // Rajasthan, 2000, Active
37	tests/related.test.ts:69:    const b = byNumber("U88446RJ1997PTC180419"); // Rajasthan, 1997, Active
38	tests/search-fixes.test.ts:9:const CIN = "U16488TG1997PTC100685"; // Manthan Logistics Private Limited, Telangana, formerly Harbourly Electricals
39	tests/search-fixes.test.ts:19:  it.each(["U16488TG1997PTC10068", "U16488TG1997PTC1006", "CIN: U16488TG1997PTC10068", "Manthan Logistics U16488TG1997PTC10068"])(
40	tests/search-fixes.test.ts:127:    const from1997 = "U16488TG1997PTC100685";
41	tests/search-help.test.ts:18:    expect(reason("U86586MH2014PLC102740")).toBe("exact_number");
42	tests/search.test.ts:50:    const { matches } = search("U24354DL2019PTC133291");
43	tests/search.test.ts:142:    const { matches } = search("U24354DL2019PTC133219");
44	tests/search.test.ts:152:    "U99999ZZ2019PTC999999", "constructor", "__proto__",
45	tests/search.test.ts:184:    expect(r.matches.map((m) => m.company.companyNumber)).toEqual(["U80190KA2024PTC165760"]);
46	tests/spelling.test.ts:143:    expect(notice("U24354DL2019PTC133219")?.title).toBe("No company has this number, showing the closest one");
47	tests/spelling.test.ts:144:    expect(search("U24354DL2019PTC133219").correctedTo).toBeNull();
48	import Link from "next/link";
49	import { Fragment } from "react";
50	import type { SearchResponse } from "../lib/api/search-response";
51	import { countCompanies } from "../lib/format";
52	import { matchedWords } from "../lib/highlight";
53	import { CORRECTED_TITLE, noticeFor, readingNote, type Notice } from "../lib/notice";
54	import type { Company, State } from "../lib/companies/types";
55	import type { ReasonType } from "../lib/search";
56	import { buttonStyle, mainButtonStyle } from "./button-style";
57	import { CompanyList, type ListedCompany } from "./company-list";
58	import { Examples } from "./examples";
59	import { Message } from "./message";
60	
61	const GROUP_TITLES: Record<ReasonType, string> = {
62	  exact_number: "Exact company number",
63	  exact_name: "Exact name",
64	  name_without_legal_form: "Same name",
65	  different_legal_form: "Same name, different legal form",
66	  exact_old_name: "Used to have this name",
67	  old_name_different_legal_form: "Used to have this name, different legal form",
68	  partial: "Contains what you typed",
69	  misspelling: "Close spelling",
70	  fits_filters: "A to Z",
71	  starts_with: "A to Z",
72	};
73	
74	/** Matches per page. */
75	export const PAGE_SIZE = 20;
76	const MORE_STEP = 40;
77	const CLOSEST_SHOWN = 5;
78	
79	interface Group {
80	  title: string;
81	  type: ReasonType;
82	  companies: ListedCompany[];
83	}
84	
85	/** Matches arrive ranked, so each group is already one unbroken run. */
86	function groupMatches({
87	  matches,
88	  stateInText,
89	  yearInText,
90	  numberCheck,
91	  searchedText,
92	}: SearchResponse): Group[] {
93	  // Next to a company number, the name is what is left of the text.
94	  const typedNames = numberCheck ? [numberCheck.name, searchedText] : [searchedText];
95	  // With a typed state or year, its companies come first and get their own headings.
96	  const typedState = stateInText?.state;
97	  const isMixed = new Set(matches.map((m) => m.company.state === typedState)).size > 1;
98	  const typedYear = yearInText?.year;
99	  const isInYear = (c: Company) => c.incorporated.slice(0, 4) === typedYear;
100	  const isYearMixed = new Set(matches.map((m) => isInYear(m.company))).size > 1;
101	  const groups = new Map<string, Group>();
102	  for (const { company, reason, sameNameCount } of matches) {
103	    const place = !isMixed ? "" : company.state === typedState ? `, in ${typedState}` : ", in other states";
104	    const year = !isYearMixed ? "" : isInYear(company) ? `, registered in ${typedYear}` : ", other years";
105	    const title = GROUP_TITLES[reason.type] + place + year;
106	    const group = groups.get(title) ?? { title, type: reason.type, companies: [] };
107	    const viaOldName = reason.field === "oldName" || numberCheck?.problem === "old_name";
108	    const isNameMatch = reason.field === "name" && reason.type !== "starts_with";
109	    group.companies.push({
110	      company,
111	      sameNameCount,
112	      viaOldName,
113	      matchedWords: isNameMatch ? matchedWords(typedNames, company.name) : [],
114	    });
115	    groups.set(title, group);
116	  }
117	  return [...groups.values()];
118	}
119	
120	interface HiddenNoteProps {
121	  count: number;
122	  noun: string;
123	  centered?: boolean;
124	  onClear: () => void;
125	}
126	
127	function HiddenNote({ count, noun, centered, onClear }: HiddenNoteProps) {
128	  if (count === 0) return null;
129	  return (
130	    <div className={`mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 ${centered ? "justify-center" : ""}`}>
131	      <p>
132	        Your filters are hiding {count} {count === 1 ? noun : noun === "match" ? "matches" : `${noun}s`}.
133	      </p>
134	      <button type="button" onClick={onClear} className={buttonStyle}>
135	        Clear filters
136	      </button>
137	    </div>
138	  );
139	}
140	
141	/** The typed state and the State filter disagree. The filter wins, but never silently. */
142	function StateConflict({ data, onState }: Pick<ResultsProps, "data" | "onState">) {
143	  const typed = data.stateInText;
144	  if (!typed?.filterState) return null;
145	  return (
146	    <div className="mb-4 rounded-card bg-warning px-4 py-3.5 text-on-warning md:px-5">
147	      <h2 className="text-lg font-semibold">
148	        You typed {typed.state}, but the State filter is set to {typed.filterState}
149	      </h2>
150	      <p className="mt-0.5">
151	        The filter is being used, so only {typed.filterState} is shown. {typed.state} has{" "}
152	        {countCompanies(typed.inState)} that match.
153	      </p>
154	      <button type="button" onClick={() => onState(typed.state)} className={`mt-3 mb-1 ${buttonStyle}`}>
155	        Use {typed.state} instead
156	      </button>
157	    </div>
158	  );
159	}
160	
161	/** Says how the text was read, whenever part of it was not used as a name. */
162	function ReadingNote({ data }: { data: SearchResponse }) {
163	  const note = readingNote(data);
164	  return note && <p className="mt-4">{note}</p>;
165	}
166	
167	function NoticeTitle({ title, corrected }: Notice) {
168	  if (!corrected) return <h2 className="text-lg font-semibold break-words">{title}</h2>;
169	  return (
170	    <h2 className="text-lg font-normal break-words">
171	      {CORRECTED_TITLE} “
172	      {corrected.map((word, i) => (
173	        <Fragment key={i}>
174	          {i > 0 && " "}
175	          {word.corrected ? <strong className="font-semibold">{word.text}</strong> : word.text}
176	        </Fragment>
177	      ))}
178	      ”
179	    </h2>
180	  );
181	}
182	
183	function ShowMore({ shown, total, onMore }: { shown: number; total: number; onMore: () => void }) {
184	  if (shown >= total) return null;
185	  return (
186	    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
187	      <button type="button" onClick={onMore} className={buttonStyle}>
188	        Show more
189	      </button>
190	      <p className="text-muted">
191	        Showing {shown} of {total}
192	      </p>
193	    </div>
194	  );
195	}
196	
197	function NoMatch({ data, limit, companies, onClear, onLimit, onExample }: ResultsProps) {
198	  // Suggestions are long shots, so show a few until asked for the rest.
199	  const showAll = limit > PAGE_SIZE;
200	  const closest = showAll ? data.closest : data.closest.slice(0, CLOSEST_SHOWN);
201	  const rest = data.closestTotal - closest.length;
202	  return (
203	    <>
204	      <Message title={`No company matches “${data.query}”`}>
205	        <p>Type only the first word, try an old name, or use the 21-character company number.</p>
206	        <HiddenNote centered count={data.hiddenByFilters} noun="close name" onClear={onClear} />
207	        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-4">
208	          <Link href="/companies" prefetch={false} className={mainButtonStyle}>
209	            Browse all {companies} companies
210	          </Link>
211	          <Examples onSearch={onExample} className="justify-center" />
212	        </div>
213	      </Message>
214	      {closest.length > 0 && (
215	        <>
216	          <CompanyList dashed title="Closest names (not a match)" companies={closest} />
217	          {rest > 0 && (
218	            <button
219	              type="button"
220	              onClick={() => onLimit(Math.max(data.closestTotal, PAGE_SIZE + 1))}
221	              className={`mt-5 ${buttonStyle}`}
222	            >
223	              Show the other {rest}
224	            </button>
225	          )}
226	        </>
227	      )}
228	    </>
229	  );
230	}
231	
232	interface ResultsProps {
233	  data: SearchResponse;
234	  limit: number;
235	  hasFilters: boolean;
236	  /** How many companies there are to browse. */
237	  companies: number;
238	  onExample: (text: string) => void;
239	  onClear: () => void;
240	  onLimit: (limit: number) => void;
241	  onState: (state: State) => void;
242	  /** Goes between the notice and the lists. */
243	  stateButtons: React.ReactNode;
244	}
245	
246	export function Results(props: ResultsProps) {
247	  const { data, limit, hasFilters, onClear, onLimit, onState, stateButtons } = props;
248	  switch (data.status) {
249	    case "no_match":
250	      if (data.startsWith) {
251	        return (
252	          <Message
253	            title={`No company name starts with ${data.startsWith}. Keep typing or try another letter.`}
254	          />
255	        );
256	      }
257	      return <NoMatch {...props} />;
258	    case "no_searchable_text":
259	      return <Message title="Type a name in English letters, or a company number." />;
260	    case "too_general":
261	      return <Message title="Add the company’s own name to search." />;
262	    case "filtered_out":
263	      return (
264	        <>
265	          <StateConflict data={data} onState={onState} />
266	          <div className="mb-4 empty:hidden">{stateButtons}</div>
267	          <Message title="Nothing matches with these filters">
268	            <HiddenNote centered count={data.hiddenByFilters} noun="match" onClear={onClear} />
269	          </Message>
270	        </>
271	      );
272	  }
273	
274	  const notice = noticeFor(data);
275	  const isBrowsing = data.matches[0]?.reason.type === "fits_filters";
276	  const foundText = data.startsWith
277	    ? `${data.total === 1 ? "starts" : "start"} with ${data.startsWith}`
278	    : isBrowsing
279	      ? "in this list"
280	      : "found";
281	  // The notice already counts these, so their rows need not repeat it.
282	  const nameHolders = data.exactNameCount || data.nameWithoutFormCount;
283	  const countedInNotice = (type: ReasonType, companies: ListedCompany[]) =>
284	    (type === "exact_name" || type === "name_without_legal_form") &&
285	    companies.every((c) => c.sameNameCount === nameHolders);
286	  return (
287	    <>
288	      <StateConflict data={data} onState={onState} />
289	      {notice ? (
290	        <div
291	          className={`rounded-card px-4.5 py-3.5 md:px-5 ${notice.warning ? "bg-warning text-on-warning" : "bg-notice"}`}
292	        >
293	          <NoticeTitle {...notice} />
294	          {notice.detail && <p className="mt-0.5 break-words">{notice.detail}</p>}
295	        </div>
296	      ) : (
297	        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
298	          <h2 className="text-xl font-semibold">
299	            {countCompanies(data.total)} {foundText}
300	          </h2>
301	          {isBrowsing && hasFilters && (
302	            <button type="button" onClick={onClear} className={buttonStyle}>
303	              Clear filters
304	            </button>
305	          )}
306	        </div>
307	      )}
308	      {stateButtons}
309	      <ReadingNote data={data} />
310	      <HiddenNote count={data.hiddenByFilters} noun="match" onClear={onClear} />
311	      {groupMatches(data).map(({ title, type, companies }, i) => (
312	        <CompanyList
313	          key={title}
314	          title={title}
315	          showColumns={i === 0}
316	          companies={
317	            countedInNotice(type, companies)
318	              ? companies.map((c) => ({ ...c, sameNameCount: undefined }))
319	              : companies
320	          }
321	        />
322	      ))}
323	      <ShowMore shown={data.matches.length} total={data.total} onMore={() => onLimit(limit + MORE_STEP)} />
324	    </>
325	  );
326	}
327	"use client";
328	
329	import type { MouseEvent } from "react";
330	import { mainButtonStyle } from "./button-style";
331	
332	const ID = "search-help";
333	
334	/** Every sentence is checked against the real search in tests/search-help.test.ts. */
335	export const STEPS = [
336	  ["Type what you know.", "A name, an old name, part of a name or a company number."],
337	  [
338	    "We look for a real match first.",
339	    "Exact names come first. When two match equally well, the current name comes before the old one. Old names are marked Formerly.",
340	  ],
341	  [
342	    "If nothing matches, we check for mistakes.",
343	    "We correct spelling and missing spaces, and tell you when we do.",
344	  ],
345	  [
346	    "Check before you pick.",
347	    "Different companies can share a name. Compare the state, year and company number.",
348	  ],
349	] as const;
350	export const TIP = "Add a state or year to see those companies first, like Yashodeep Agro 1985.";
351	
352	export function SearchHelpButton({ className }: { className: string }) {
353	  return (
354	    <button
355	      type="button"
356	      aria-haspopup="dialog"
357	      onClick={() => (document.getElementById(ID) as HTMLDialogElement).showModal()}
358	      className={`min-h-12 items-center gap-2 font-semibold text-accent underline-offset-4 hover:underline ${className}`}
359	    >
360	      <svg
361	        aria-hidden
362	        viewBox="0 0 24 24"
363	        className="size-4.75 fill-none stroke-current stroke-2 max-md:hidden"
364	        strokeLinecap="round"
365	        strokeLinejoin="round"
366	      >
367	        <circle cx="12" cy="12" r="9" />
368	        <path d="M9 10a3 3 0 1 1 4 3c-1 0-1 1-1 2M12 18v0" />
369	      </svg>
370	      Search help
371	    </button>
372	  );
373	}
374	
375	/** Once in the layout. The browser handles Esc, and gives the focus back to the button. */
376	export function SearchHelp() {
377	  // The words are in a box inside, so only a press outside lands on the dialog itself.
378	  const closeFromOutside = (e: MouseEvent<HTMLDialogElement>) => {
379	    if (e.target === e.currentTarget) e.currentTarget.close();
380	  };
381	  return (
382	    <dialog
383	      id={ID}
384	      aria-labelledby={`${ID}-title`}
385	      onClick={closeFromOutside}
386	      className="m-auto w-[min(35rem,calc(100vw-2rem))] overscroll-contain rounded-[1.25rem] bg-page text-ink backdrop:bg-backdrop"
387	    >
388	      <div className="p-5 md:p-8">
389	        <h2 id={`${ID}-title`} className="mb-4 text-2xl font-semibold md:text-[1.625rem]">
390	          How search works
391	        </h2>
392	        <ol className="mb-4 list-decimal space-y-3 pl-5.5">
393	          {STEPS.map(([start, rest]) => (
394	            <li key={start}>
395	              <strong className="font-semibold">{start}</strong> {rest}
396	            </li>
397	          ))}
398	        </ol>
399	        <p className="mb-5 rounded-xl bg-notice px-4 py-3">{TIP}</p>
400	        <form method="dialog">
401	          <button type="submit" className={mainButtonStyle}>
402	            Close
403	          </button>
404	        </form>
405	      </div>
406	    </dialog>
407	  );
408	}
409	"use client";
410	
411	import { useSearchParams } from "next/navigation";
412	import { useEffect, useRef, useState } from "react";
413	import { STATE_CODES, STATUSES, type Company } from "../lib/companies/types";
414	import { recallLimit, rememberLimit, rememberPageParams, toPageParams } from "../lib/last-search";
415	import { MAX_QUERY_LENGTH } from "../lib/search/limits";
416	import { takeSearchFocus } from "../lib/focus-search";
417	import { BackToHome } from "./back-to-home";
418	import { BarGlow } from "./bar-glow";
419	import { buttonStyle, mainButtonStyle } from "./button-style";
420	import { Examples } from "./examples";
421	import { Filter } from "./filter";
422	import { HeroPicture } from "./hero-picture";
423	import { HomeStart } from "./home-start";
424	import { Message } from "./message";
425	import { pageWidth } from "./page-top";
426	import { PAGE_SIZE, Results } from "./results";
427	import { StateButtons } from "./state-buttons";
428	import { useSameNameStates } from "./use-same-name-states";
429	import { useSearch } from "./use-search";
430	
431	const STATES = Object.keys(STATE_CODES);
432	
433	/** The search in an address. A link can carry anything, so unknown filters are dropped. */
434	function readSearch(address: Pick<URLSearchParams, "get">) {
435	  const readFilter = (name: string, allowed: readonly string[]) => {
436	    const value = address.get(name) ?? "";
437	    return allowed.includes(value) ? value : "";
438	  };
439	  return {
440	    text: address.get("q") ?? "",
441	    state: readFilter("state", STATES),
442	    status: readFilter("status", STATUSES),
443	  };
444	}
445	
446	function SearchIcon({ className }: { className: string }) {
447	  return (
448	    // The opening ends on whichever of these the screen size shows.
449	    <svg
450	      data-search-icon
451	      aria-hidden
452	      viewBox="0 0 24 24"
453	      className={`size-6 fill-none stroke-2 ${className}`}
454	    >
455	      <circle cx="10" cy="10" r="6.5" />
456	      <path d="m15 15 6 6" strokeLinecap="round" />
457	    </svg>
458	  );
459	}
460	
461	interface SearchPageProps {
462	  companies: number;
463	  states: number;
464	  /** The first companies from A to Z, for the home page. */
465	  first: Company[];
466	}
467	
468	export function SearchPage({ companies, states, first }: SearchPageProps) {
469	  // The address holds the search, so reload, back and shared links all restore it.
470	  const address = useSearchParams();
471	  const [text, setText] = useState(() => readSearch(address).text);
472	  const [state, setState] = useState(() => readSearch(address).state);
473	  const [status, setStatus] = useState(() => readSearch(address).status);
474	  const pageParams = toPageParams({ text, state, status });
475	  const [limit, setLimit] = useState(() => recallLimit(pageParams) ?? PAGE_SIZE);
476	  // Results opened from a link start with the small top. Typing never changes it, so the box stays put.
477	  const [compact, setCompact] = useState(pageParams !== "");
478	  const input = useRef<HTMLInputElement>(null);
479	  const { view, retry } = useSearch({ text, state, status, limit });
480	  const sameNameStates = useSameNameStates(view, state, status);
481	
482	  const tooLong = text.trim().length > MAX_QUERY_LENGTH;
483	  useEffect(() => {
484	    if (tooLong) return;
485	    // Shorter than the search pause, so the address is right before results show.
486	    const timer = setTimeout(() => {
487	      window.history.replaceState(null, "", pageParams ? `?${pageParams}` : window.location.pathname);
488	      rememberPageParams(pageParams);
489	    }, 150);
490	    return () => clearTimeout(timer);
491	  }, [pageParams, tooLong]);
492	
493	  useEffect(() => {
494	    if (pageParams) rememberLimit(pageParams, limit);
495	  }, [pageParams, limit]);
496	
497	  // Letters typed before this page was ready are in the box, but not in the state yet.
498	  useEffect(() => {
499	    const typedEarly = input.current?.value;
500	    if (typedEarly) setText(typedEarly);
501	    if (takeSearchFocus()) input.current?.focus();
502	  }, []);
503	
504	  // After "Back to home", the browser's Back and Forward move between searches on this same page.
505	  useEffect(() => {
506	    function restore() {
507	      if (window.location.pathname !== "/") return;
508	      const search = readSearch(new URLSearchParams(window.location.search));
509	      const params = toPageParams(search);
510	      setText(search.text);
511	      setState(search.state);
512	      setStatus(search.status);
513	      setLimit(recallLimit(params) ?? PAGE_SIZE);
514	      setCompact(params !== "");
515	    }
516	    window.addEventListener("popstate", restore);
517	    return () => window.removeEventListener("popstate", restore);
518	  }, []);
519	
520	  function searchFor(value: string) {
521	    setText(value);
522	    setLimit(PAGE_SIZE);
523	  }
524	  function filterByState(value: string) {
525	    setState(value);
526	    setLimit(PAGE_SIZE);
527	  }
528	  function clearFilters() {
529	    setState("");
530	    setStatus("");
531	    setLimit(PAGE_SIZE);
532	  }
533	
534	  /** A new step in the browser's history, so Back returns to these results. */
535	  function goHome() {
536	    window.history.replaceState(null, "", `/?${pageParams}`); // It may still be waiting to be written.
537	    window.history.pushState(null, "", "/");
538	    searchFor("");
539	    clearFilters();
540	    setCompact(false);
541	    window.scrollTo(0, 0);
542	    input.current?.focus({ preventScroll: true });
543	  }
544	
545	  const { phase, data } = view;
546	  const announcement =
547	    phase === "done" && data ? (data.total > 0 ? `${data.total} found` : "No matches") : "";
548	
549	  return (
550	    <main>
551	      <div data-search-area className={`glow ${compact ? "[--glow-end:100%]" : ""}`}>
552	        <div className={`relative ${pageWidth} ${compact ? "py-4 md:py-6" : "pt-6 pb-2 md:pt-14 xl:pb-0"}`}>
553	          <h1
554	            className={
555	              compact
556	                ? "sr-only"
557	                : "font-display text-4xl leading-10 font-bold tracking-[-0.02em] text-title min-[24rem]:text-[2.5rem] md:text-[4rem] md:leading-16"
558	            }
559	          >
560	            Find the right company
561	          </h1>
562	          {!compact && (
563	            <p className="mt-2 mb-4 text-soft md:mb-6 md:text-xl md:leading-8">
564	              Search by name, old name or company number
565	            </p>
566	          )}
567	
568	          {/* One glass bar on a wide screen. On a phone the filters sit under it. */}
569	          <form
570	            role="search"
571	            className={`md:glass md:relative md:flex md:h-18 md:items-center md:rounded-2xl md:pr-2 md:pl-5 ${compact ? "" : "xl:max-w-[44rem]"}`}
572	            onSubmit={(e) => {
573	              e.preventDefault();
574	              input.current?.blur(); // puts the phone keyboard away
575	              if (pageParams) setCompact(true);
576	            }}
577	          >
578	            <div className="glass flex h-16 items-center rounded-2xl pr-1.75 max-md:relative md:contents">
579	              <BarGlow />
580	              <SearchIcon className="hidden shrink-0 stroke-accent md:block" />
581	              <div className="relative h-full min-w-0 flex-1">
582	                <label htmlFor="q" className="sr-only">
583	                  Company name, old name or company number
584	                </label>
585	                {/* The room for Clear is always kept, so typing never changes the box. */}
586	                <input
587	                  ref={input}
588	                  id="q"
589	                  type="text"
590	                  enterKeyHint="search"
591	                  autoComplete="off"
592	                  autoCorrect="off"
593	                  autoCapitalize="off"
594	                  spellCheck={false}
595	                  placeholder=" "
596	                  value={text}
597	                  onChange={(e) => searchFor(e.target.value)}
598	                  className="peer size-full rounded-2xl bg-transparent pr-16 pl-4 text-lg focus-visible:outline-none md:pl-3.5 md:text-[1.1875rem]"
599	                />
600	                {/* A real placeholder would be cut off with large text. This shows only while the box is empty. */}
601	                <span
602	                  data-hint
603	                  aria-hidden
604	                  className="pointer-events-none invisible absolute inset-y-0 right-1 left-4 flex items-center text-lg leading-none text-muted select-none peer-placeholder-shown:visible md:left-3.5 md:text-[1.1875rem]"
605	                >
606	                  <span>
607	                    Try Vasundhra Chemicals
608	                    <span className={`hidden ${compact ? "xl:inline" : ""}`}> or a company number</span>
609	                  </span>
610	                </span>
611	                {text && (
612	                  <button
613	                    type="button"
614	                    onClick={() => {
615	                      searchFor("");
616	                      input.current?.focus();
617	                    }}
618	                    className="absolute inset-y-2 right-1 min-w-14 rounded-xl px-2 font-semibold text-accent hover:bg-notice focus-visible:-outline-offset-3"
619	                  >
620	                    Clear
621	                  </button>
622	                )}
623	              </div>
624	              <button
625	                type="submit"
626	                aria-label="Search"
627	                className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent hover:opacity-90 md:hidden"
628	              >
629	                <SearchIcon className="stroke-on-accent" />
630	              </button>
631	            </div>
632	            <div className="mt-3 flex flex-col gap-3 min-[20rem]:flex-row md:contents">
633	              <Filter
634	                label="State"
635	                className="flex-5"
636	                all="All states"
637	                options={STATES}
638	                value={state}
639	                onChange={filterByState}
640	              />
641	              <Filter
642	                label="Status"
643	                className="flex-6" // "Under Liquidation" needs the room on a phone.
644	                all="All statuses"
645	                options={STATUSES}
646	                value={status}
647	                onChange={(v) => {
648	                  setStatus(v);
649	                  setLimit(PAGE_SIZE);
650	                }}
651	              />
652	            </div>
653	            <button type="submit" className={`ml-1 min-h-14 px-6! max-md:hidden ${mainButtonStyle}`}>
654	              Search
655	            </button>
656	          </form>
657	          {!compact && (
658	            <>
659	              <Examples onSearch={searchFor} className="mt-4 max-md:hidden xl:pb-12" />
660	              {/* Below a wide screen it makes way for the results. It sits under the box, so nothing above moves. */}
661	              <HeroPicture
662	                className={`mx-auto mt-3 aspect-[320/217] w-80 max-w-full xl:absolute xl:right-2 xl:bottom-6 xl:m-0 xl:aspect-auto xl:h-80 xl:w-118 ${pageParams ? "max-xl:hidden" : ""}`}
663	              />
664	              {pageParams && <div className="h-4 xl:hidden" />}
665	            </>
666	          )}
667	        </div>
668	      </div>
669	
670	      <p role="status" className="sr-only">
671	        {announcement}
672	      </p>
673	
674	      <div className={`${pageWidth} pt-5.5 pb-12 md:pt-10`} aria-busy={phase === "loading"}>
675	        {pageParams && (
676	          <div className="-mt-3 mb-1.5 md:-mt-5 md:mb-2">
677	            <BackToHome onHome={goHome} />
678	          </div>
679	        )}
680	        {phase === "idle" && (
681	          <HomeStart
682	            onSearch={searchFor}
683	            first={first}
684	            companies={companies}
685	            states={states}
686	            hasExamples={!compact}
687	          />
688	        )}
689	        {phase === "too_long" && (
690	          <Message
691	            title={`That’s too long to be a company name. Keep it under ${MAX_QUERY_LENGTH} characters.`}
692	          />
693	        )}
694	        {phase === "error" && (
695	          <div role="alert">
696	            <Message title={view.errorMessage ?? "Something went wrong."}>
697	              <button type="button" onClick={retry} className={`mt-3 ${buttonStyle}`}>
698	                Try again
699	              </button>
700	            </Message>
701	          </div>
702	        )}
703	        {phase === "loading" && !data && <p className="text-muted">Searching…</p>}
704	        {data && (phase === "done" || phase === "loading") && (
705	          <div className={phase === "loading" ? "opacity-50 transition-opacity delay-200" : ""}>
706	            <Results
707	              data={data}
708	              limit={limit}
709	              onClear={clearFilters}
710	              onState={filterByState}
711	              stateButtons={<StateButtons states={sameNameStates} selected={state} onState={filterByState} />}
712	              hasFilters={Boolean(state || status)}
713	              companies={companies}
714	              onExample={(example) => {
715	                // A filter that is still set could hide what the example is there to show.
716	                clearFilters();
717	                searchFor(example);
718	              }}
719	              onLimit={(next) => {
720	                // While a new search loads, these buttons still belong to the old one.
721	                if (data.query === text.trim()) setLimit(next);
722	              }}
723	            />
724	          </div>
725	        )}
726	      </div>
727	    </main>
728	  );
729	}
730	const EXAMPLES = [
731	  ["Vasundhra Chemicals", "Five companies share this name"],
732	  ["kaveria trading", "Spelling mistakes are fine"],
733	  ["Everline Foods", "Old names work too"],
734	  ["Yashodeep Agro 1985", "Add a year or state to narrow it down"],
735	] as const;
736	
737	/** Searches to tap, each showing something the search can do. */
738	export function Examples({
739	  onSearch,
740	  className = "",
741	}: {
742	  onSearch: (text: string) => void;
743	  className?: string;
744	}) {
745	  return (
746	    <section aria-label="Try an example" className={`flex flex-wrap items-center gap-2 ${className}`}>
747	      <p aria-hidden className="text-muted">
748	        Try
749	      </p>
750	      <ul className="contents">
751	        {EXAMPLES.map(([example, what]) => (
752	          <li key={example}>
753	            {/* Easy to tap: the area reaches a little past the edge. */}
754	            <button
755	              type="button"
756	              title={what}
757	              onClick={() => onSearch(example)}
758	              className="relative rounded-full border border-pale bg-sheet px-3.5 py-1.25 font-semibold text-accent after:absolute after:-inset-1.25 hover:bg-hover"
759	            >
760	              {example}
761	              <span className="sr-only">. {what}</span>
762	            </button>
763	          </li>
764	        ))}
765	      </ul>
766	    </section>
767	  );
768	}
769	
```

## Claude used a tool: Bash

_2026-12-31T17:26:05.322Z_

```json
{
  "command": "cd \"/d/File Share\"; cat src/lib/notice.ts tests/notice.test.ts tests/pasted-text.test.ts tests/quality-fixes.test.ts; grep -rnE \"closestTotal|[Cc]losest|exact_number\" src tests --include=*.ts --include=*.tsx | grep -v \"src/lib/search/index.ts\"; ls screenshots",
  "description": "Read notice code, related tests and closest-name usage"
}
```

## Claude used a tool: Bash

_2026-12-31T17:26:06.359Z_

```json
{
  "command": "cd \"/d/File Share\"; date; (npm test 2>&1 | tail -15); cut -d, -f2 companies.csv | tail -n +2 | tr ' ' '\\n' | sort | uniq -c | sort -rn",
  "description": "Run the baseline tests and count words in company names"
}
```

## Tool result

_2026-12-31T17:26:07.479Z_

```
<persisted-output>
Output too large (32KB). Full output saved to: C:\Users\polsu\.claude\projects\d--File-Share\03e5bb4e-7895-46ee-9ad1-264bf3d91498\tool-results\b48h5a6bc.txt

Preview (first 2KB):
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
...
</persisted-output>
```

## Tool result

_2026-12-31T17:26:27.651Z_

```
Thu Dec 31 22:56:09 IST 2026
> company-search@0.1.0 test
> vitest run


 RUN  v5.1.2 D:/File Share


 Test Files  22 passed (22)
      Tests  557 passed (557)
   Start at  22:56:15
   Duration  11.35s (tests 85%, import 12%, transform 2%, worker 1%)

    Isolate  22 workers spawned · ~741ms startup each (spawn + environment, per file)
             at least ~741ms faster with isolate: false — reuses workers across files instead of one per file

    600 Limited
    506 Private
    191 India
     65 Chemicals
     61 Steels
     60 Textiles
     54 Agro
     53 Healthcare
     48 Trading
     48 Packaging
     48 Electricals
     47 Infra
     41 Foods
     38 Software
     37 Logistics
     31 Vasundhra
     30 Yashodeep
     29 Orchidale
     29 Devgiri
     28 Parvatiya
     28 Indrayani
     27 Udayan
     27 Manthan
     27 Kaveriya
     27 Harbourly
     26 Quillon
     24 Bluepeak
     23 Tarangini
     23 Everline
     22 Zephyrus
     22 Westbrooke
     22 Sahyadriya
     22 Lotusfield
     22 Girnar
     20 Jaldhara
     20 Falconry
     20 Chandika
     20 (India)
     19 Rangoliya
     17 Aarohan
     15 Nilgirica
```

## Claude used a tool: Bash

_2026-12-31T17:26:31.232Z_

```json
{
  "command": "cd \"/d/File Share\"; sed -n 40,200p src/lib/notice.ts; echo =====; sed -n 1,60p tests/notice.test.ts; echo =====; sed -n 1,110p tests/pasted-text.test.ts",
  "description": "Read the notice code and pasted-number tests"
}
```

## Claude used a tool: Bash

_2026-12-31T17:26:32.815Z_

```json
{
  "command": "cd \"/d/File Share\"; grep -rnE \"closestTotal|[Cc]losest\" src tests --include=*.ts --include=*.tsx | grep -v \"src/lib/search/index.ts\" | cut -c1-170; ls screenshots; sed -n 130,165p tests/search.test.ts; grep -rniE \"traders|branch|office\" src tests quality/*.csv quality/*.ts scale | cut -c1-200; cat src/app/api/search/route.ts",
  "description": "Find closest-name usage and existing coverage of traders and branch"
}
```

## Claude used a tool: Bash

_2026-12-31T17:26:33.973Z_

```json
{
  "command": "cd \"/d/File Share\"; cd ai-chats; for f in *; do echo \"== $f\"; grep -nE \"^#{1,3} \" \"$f\" | cut -c1-120 | head -8; done; grep -nE \"^#+ .*(User|You|Human|Prompt)\" *.md | wc -l",
  "description": "Look at the structure of the AI chat files"
}
```

## Tool result

_2026-12-31T17:26:34.023Z_

```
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
=====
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
=====
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { GET } from "../src/app/api/search/route";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { noticeFor } from "../src/lib/notice";
import { createSearch } from "../src/lib/search";
import { parseName } from "../src/lib/search/normalize";

const companies = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
const search = createSearch(companies);
const CIN = "U16488TG1997PTC100685"; // Manthan Logistics Private Limited, Telangana, formerly Harbourly Electricals
const numbers = (q: string) => search(q).matches.map((m) => m.company.companyNumber);
const title = (q: string) => {
  const r = search(q);
  return noticeFor({ ...r, query: q, total: r.matches.length, closestTotal: 0 })?.title;
};

describe("company numbers inside pasted text", () => {
  it.each([
    `CIN: ${CIN}`,
    `CIN ${CIN}`,
    `cin:${CIN.toLowerCase()}`,
    `CIN No. ${CIN}.`,
    `(${CIN})`,
    `Company number: ${CIN}`,
    "U16488 TG 1997 PTC 100685",
    "CIN: U16488-TG-1997-PTC-100685",
    `Manthan Logistics Private Limited ${CIN}`,
    `Manthan Logistics Pvt. Ltd. (CIN: ${CIN})`,
    `${CIN} - Manthan Logistics`,
    `${CIN}, manthn logistics, Telangana`,
    `${CIN}.`,
    `${CIN.toLowerCase()}.`,
    `u16488 tg1997 ptc100685.`,
    `cin ${CIN.toLowerCase()}.`,
  ])("%s", (q) => {
    const r = search(q);
    expect(r.matches.map((m) => m.company.companyNumber)).toEqual([CIN]);
    expect(r.matches[0]!.reason.type).toBe("exact_number");
    expect(r.numberCheck?.problem ?? null).toBeNull();
  });

  it.each(["Harbourly Electricals", "Harbourly Electricals Pvt. Ltd.", "harborly electricals"])(
    "%s + its number: no warning, says Formerly",
    (oldName) => {
      const q = `${oldName} ${CIN}`;
      const r = search(q);
      expect(r.matches.map((m) => m.company.companyNumber)).toEqual([CIN]);
      expect(r.numberCheck?.problem).toBe("old_name");
      const notice = noticeFor({ ...r, query: q, total: 1, closestTotal: 0 })!;
      expect(notice.title).toBe("Formerly Harbourly Electricals Private Limited");
      expect(notice.warning).toBeFalsy();
    },
  );

  it("every old name with its number is accepted without a warning", () => {
    for (const c of companies.filter((c) => c.oldName)) {
      const r = search(`${c.oldName} ${c.companyNumber}`);
      expect(r.matches.map((m) => m.company)).toEqual([c]);
      expect(r.numberCheck?.problem).toBe("old_name");
    }
  });

  it("warns when the name belongs to another company, and shows both", () => {
    const q = `Vasundhra Chemicals Private Limited ${CIN}`;
    const r = search(q);
    expect(r.numberCheck).toMatchObject({ number: CIN, problem: "name_differs" });
    expect(r.matches[0]!.company.companyNumber).toBe(CIN);
    expect(r.matches.slice(1).map((m) => m.company.name)).toEqual(
      Array(5).fill("Vasundhra Chemicals Private Limited"),
    );
    expect(title(q)).toBe("The name and number don’t match");
  });

  it("warns when the legal form differs, but not when the other name is unknown", () => {
    expect(search(`Zomato ${CIN}`).numberCheck?.problem).toBe("name_unconfirmed");
    expect(search(`Manthan Logistics Limited ${CIN}`).numberCheck?.problem).toBe("name_differs");
  });

  it("falls back to the name when no company has the number", () => {
    const r = search("Vasundhra Chemicals U99999ZZ2019PTC999999");
    expect(r.numberCheck?.problem).toBe("not_found");
    expect(r.matches).toHaveLength(5);
  });

  it("finds a mistyped number next to its right name", () => {
    expect(numbers("Vasundhra Chemicals CIN U24354DL2019PTC133219")).toEqual(["U24354DL2019PTC133291"]);
  });

  it("finds every number when several are pasted", () => {
    expect(numbers(`${CIN}, U24354DL2019PTC133291`)).toHaveLength(2);
  });

  it("works for every company as 'name CIN: number'", () => {
    for (const c of companies) {
      const r = search(`${c.name}, CIN: ${c.companyNumber}`);
      expect(r.matches.map((m) => m.company)).toEqual([c]);
      expect(r.numberCheck?.problem ?? null).toBeNull();
    }
  });
});

describe("filters without any text", () => {
  it("lists every company in the state, A to Z", () => {
    const r = search("", { state: "Karnataka" });
    expect(r.status).toBe("ok");
    expect(r.matches).toHaveLength(62);
    const names = r.matches.map((m) => m.company.name);
    expect(names).toEqual([...names].sort());
    expect(r.matches[0]!.reason.type).toBe("fits_filters");
```

## Tool result

_2026-12-31T17:26:34.329Z_

```
src/app/api/search/route.ts:18:      closestTotal: result.closest.length,
src/app/api/search/route.ts:20:      closest: result.closest.slice(0, limit),
src/components/not-found-search.tsx:25:                Search below to find the closest number, or type the name instead.
src/components/results.tsx:153:  const closest = showAll ? data.closest : data.closest.slice(0, CLOSEST_SHOWN);
src/components/results.tsx:154:  const rest = data.closestTotal - closest.length;
src/components/results.tsx:167:      {closest.length > 0 && (
src/components/results.tsx:169:          <CompanyList dashed title="Closest names (not a match)" companies={closest} />
src/components/results.tsx:173:              onClick={() => onLimit(Math.max(data.closestTotal, PAGE_SIZE + 1))}
src/lib/api/search-response.ts:9:  closestTotal: number;
src/lib/notice.ts:125:      ? { title: "No company has this number, showing the closest one" }
src/lib/search/correct-first-word.ts:17: * "vasundhra". Null unless the first letter is right and one word is clearly the closest.
src/lib/search/correct-first-word.ts:22:  let closest: string[] = [];
src/lib/search/correct-first-word.ts:27:    if (edits < fewest) closest = [];
src/lib/search/correct-first-word.ts:29:    closest.push(word);
src/lib/search/correct-first-word.ts:31:  return closest.length === 1 ? closest[0]! : null;
src/lib/search/correct-first-word.ts:48: * unless one word is clearly the closest, with one mistake at most besides the sounds.
src/lib/search/related.ts:4:/** Closest first. "similar" differs only by legal ending or the word India. */
tests/api.test.ts:41:  it("keeps closest names out of matches", async () => {
tests/api.test.ts:43:    expect(body).toMatchObject({ status: "no_match", matches: [], total: 0, closestTotal: 6 });
tests/api.test.ts:44:    expect(body.closest).toHaveLength(6);
tests/correct-first-word.test.ts:12:  return noticeFor({ ...r, query, total: r.matches.length, closestTotal: r.closest.length });
tests/correct-first-word.test.ts:42:  it("keeps the closest names when the corrected text finds nothing", () => {
tests/correct-first-word.test.ts:45:    expect(r.closest).toHaveLength(6);
tests/joined-words.test.ts:15:  return noticeFor({ ...r, query, total: r.matches.length, closestTotal: r.closest.length });
tests/notice.test.ts:11:  return noticeFor({ ...r, query, total: r.matches.length, closestTotal: 0 })?.title ?? null;
tests/notice.test.ts:21:    ["U24354DL2019PTC133219", "No company has this number, showing the closest one"],
tests/pasted-text.test.ts:15:  return noticeFor({ ...r, query: q, total: r.matches.length, closestTotal: 0 })?.title;
tests/pasted-text.test.ts:50:      const notice = noticeFor({ ...r, query: q, total: 1, closestTotal: 0 })!;
tests/pasted-text.test.ts:210:  it("still suggests closest names after ignoring words", () => {
tests/pasted-text.test.ts:211:    expect(search("The Kaveriya Traders").closest).toHaveLength(6);
tests/pasted-text.test.ts:217:    (q) => expect(search(q)).toMatchObject({ status: "no_match", matches: [], closest: [] }),
tests/quality-fixes.test.ts:10:  return { ...r, query, total: r.matches.length, closestTotal: r.closest.length };
tests/real-typing.test.ts:32:describe("closest names: suggestions, never matches", () => {
tests/real-typing.test.ts:36:    expect(r.closest).toHaveLength(6);
tests/real-typing.test.ts:37:    expect(r.closest.map((c) => c.company.name)).toEqual([
tests/real-typing.test.ts:44:    expect(search("Kaveria Traders").closest).toHaveLength(6);
tests/real-typing.test.ts:48:    const { closest } = search("Kaveriya Airlines");
tests/real-typing.test.ts:49:    expect(closest.length).toBeGreaterThan(6);
tests/real-typing.test.ts:50:    for (const c of closest) {
tests/real-typing.test.ts:57:    (q) => expect(search(q)).toMatchObject({ status: "no_match", matches: [], closest: [] }),
tests/real-typing.test.ts:62:    expect(r.closest).toHaveLength(1);
tests/real-typing.test.ts:67:    expect(search("Kaveriya Trading").closest).toEqual([]);
tests/search-fixes.test.ts:12:  return { ...r, query, total: r.matches.length, closestTotal: r.closest.length };
tests/single-letter.test.ts:49:        closest: [],
tests/spelling.test.ts:10:  return noticeFor({ ...r, query, total: r.matches.length, closestTotal: r.closest.length });
tests/spelling.test.ts:143:    expect(notice("U24354DL2019PTC133219")?.title).toBe("No company has this number, showing the closest one");
tests/state-first.test.ts:10:  return stateNote({ ...r, query, total: r.matches.length, closestTotal: r.closest.length });
tests/state-first.test.ts:58:    expect(search(q)).toMatchObject({ status: "no_match", matches: [], closest: [] });
after
before
copy
copy-live
final-design
laptop-1-home.png
laptop-2-old-name-with-number.png
laptop-3-name-number-mismatch.png
laptop-4-state-in-text.png
laptop-5-state-conflict.png
laptop-6-filter-only.png
laptop-7-company.png
light-theme
opening
phone-1-home.png
phone-2-old-name-with-number.png
phone-3-name-number-mismatch.png
phone-4-state-in-text.png
phone-5-state-conflict.png
phone-6-filter-only.png
phone-7-company.png
rounder
ui-final
    expect(names("Udayan Healthcare Priv")).toHaveLength(2);
    expect(names("Udayan Healthcare Lim").length).toBeGreaterThanOrEqual(4);
  });

  it("finds a misspelt old name and still says Formerly", () => {
    const { matches } = search("evrline foods");
    expect(matches).toHaveLength(1);
    expect(matches[0]!.reason.type).toBe("misspelling");
    expect(matches[0]!.reason.message).toContain("Formerly Everline Foods Pvt Ltd");
  });

  it("flags a mistyped company number as close, not exact", () => {
    const { matches } = search("U24354DL2019PTC133219");
    expect(matches).toHaveLength(1);
    expect(matches[0]!.reason.type).toBe("misspelling");
  });
});

describe("no weak guesses", () => {
  it.each([
    "Infosys", "Tata Steels", "Reliance", "Flipkart", "Wipro", "Paytm", "Swiggy",
    "Kaveriya Airlines", "Mahindra Logistics", "Sunrise Foods Private Limited",
    "U99999ZZ2019PTC999999", "constructor", "__proto__",
  ])("%s: no match", (q) => {
    expect(search(q)).toMatchObject({ status: "no_match", matches: [] });
  });

  it.each([
    ["chandik ago", /^Chandika Agro /],
    ["nilgiric ago", /^Nilgirica Agro /],
  ])("%s: a typo in both words never drops a word", (q, expected) => {
    const { matches } = search(q);
    expect(matches.length).toBeGreaterThan(0);
    for (const { company, reason } of matches) {
      expect(reason.field === "oldName" ? company.oldName : company.name).toMatch(expected);
    }
src/lib/search/match-words.ts:66:/** Same root: "traders" and "trading" share their first four letters. */
tests/api.test.ts:42:    const { body } = await get(params({ q: "Kaveriya Traders" }));
tests/correct-first-word.test.ts:43:    const r = search("Kaveria Traders");
tests/pasted-text.test.ts:211:    expect(search("The Kaveriya Traders").closest).toHaveLength(6);
tests/real-typing.test.ts:33:  it("Kaveriya Traders suggests the Kaveriya Trading companies", () => {
tests/real-typing.test.ts:34:    const r = search("Kaveriya Traders");
tests/real-typing.test.ts:44:    expect(search("Kaveria Traders").closest).toHaveLength(6);
tests/real-typing.test.ts:61:    const r = search("Kaveriya Traders", { state: "Tamil Nadu" });
quality/generated.ts:16:  "Shree Ganesh Traders", "Om Sai Packaging", "asdfgh", "aaaaaa", "qwerty", "xyz", "test", "12345",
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
```

## Tool result

_2026-12-31T17:26:35.477Z_

```
== 2026-12-30-19-50-company-search-page-for-cas-and-lawyers-998892fb.md
1:# Company search page for CAs and lawyers
3:## User
9:## Claude
15:## User
50:## Claude used a tool: PowerShell
61:## Tool result
70:# Company search
80:## The task: build a company search
== 2026-12-31-07-56-git-worktree-for-ui-final-f4a65395.md
1:# Git worktree for ui-final
3:## User
9:## User
26:## Claude
32:## Claude used a tool: Bash
43:## Claude used a tool: Bash
54:## Tool result
160:## Tool result
== 2026-12-31-11-03-fuzzy-search-spelling-correction-f072a273.md
1:# Fuzzy search spelling correction
3:## User
9:## User
50:## Claude used a tool: Bash
61:## Tool result
212:## Claude used a tool: Bash
223:## Claude used a tool: Bash
234:## Claude used a tool: Bash
== 2026-12-31-12-21-cloudflare-temporary-link-0caa8121.md
1:# Cloudflare temporary link
3:## User
9:## User
15:## Claude
21:## Claude used a tool: PowerShell
32:## Claude used a tool: Bash
43:## Tool result
127:## Tool result
== 2026-12-31-16-24-chat-agent-ad.md
1:# agent-ade7624c06deb7366.jsonl
3:## User
9:## Claude used a tool: WebFetch
20:## Claude used a tool: WebFetch
31:## Tool result
50:# Use Claude Code in VS Code
157:## Install the VS Code extension
173:### Prerequisites
== Improve_Search_Accuracy.md
1:## User
9:## ChatGPT
13:## 1\. Collect the 23 searches without bias
25:## 2\. Use probability to interpret the answers
47:## 3\. Make the model probabilistic
78:## 4\. Add a confidence-based decision system
108:## 5\. Measure whether accuracy actually improves
122:## 6\. The dataset I recommend collecting
126
```

## Claude

_2026-12-31T17:26:59.779Z_

Everything passes today: 557 tests in 11 s. The search changes come first; at the same time I'm pulling your own messages out of the chats, so the AI section uses real moments.

## Claude used a tool: Bash

_2026-12-31T17:27:19.014Z_

```json
{
  "command": "cd \"/d/File Share\"; cat > /tmp/edit.py <<'EOF'\nimport re,io\ndef sub(path, pairs):\n    s=io.open(path,encoding='utf8',newline='').read()\n    crlf='\\r\\n' in s; s=s.replace('\\r\\n','\\n')\n    for a,b in pairs:\n        assert s.count(a)==1,(path,s.count(a),a[:70])\n        s=s.replace(a,b)\n    io.open(path,'w',encoding='utf8',newline='').write(s.replace('\\n','\\r\\n') if crlf else s)\n\nsub('src/lib/search/extra-words.ts',[\n('\"company\", \"companies\", \"and\"]);','\"company\", \"companies\", \"and\"]);\\n\\n/** Which office someone means says nothing about the name. The longest is tried first. */\\nconst OFFICE = new Set([\"headoffice\", \"registeredoffice\", \"regdoffice\", \"branchoffice\", \"branch\", \"office\"]);'),\n('  let state: State | null = null;\\n  for (let i = 0; i < (stateFirst','  // Before the state is read, so \"Telangana branch\" ends in a state.\\n  for (let i = 0; i < words.length; ) {\\n    const size = [2, 1].find((n) => OFFICE.has(plainAt(i, n)));\\n    if (size) leaveOut(i, size);\\n    else i++;\\n  }\\n\\n  let state: State | null = null;\\n  for (let i = 0; i < (stateFirst'),\n])\nsub('src/lib/search/index.ts',[\n('  /** Only on no_match, and only when the distinctive first word fits. */\\n  closest: ClosestName[];',\n '  /** Only on no_match, when the distinctive first word fits or the company number is close. */\\n  closest: ClosestName[];\\n  /** On no_match: a real name whose every word is close to a typed one, as \"Trading\" is to \"Traders\". */\\n  didYouMean: string | null;'),\n('interface NumberSearch {\\n  matches: Match[];','interface NumberSearch {\\n  matches: Match[];\\n  /** Companies with a number close to an unknown one. Suggestions, never matches. */\\n  closest: ClosestName[];'),\n('[matchNumber(q.number, company.companyNumber, allowTypos), \"companyNumber\"]','// A number that is only close is a suggestion, so it is never found here.\\n    [matchNumber(q.number, company.companyNumber, false), \"companyNumber\"]'),\n('  const browse = (filters: Filters): Match[] =>',\n'''  /** The name to offer when every typed word has a related one: \"Kaveriya Traders\" -> \"Kaveriya Trading\". */\n  function findDidYouMean(q: Query, closest: ClosestName[]): string | null {\n    const typed = q.base.split(\" \");\n    if (typed.length < 2) return null;\n    const names = closest.map(({ company, viaOldName }) => parseName(viaOldName ? company.oldName! : company.name));\n    const fits = names.filter(({ base }) => {\n      const words = base.split(\" \");\n      return words.length === typed.length && typed.slice(1).every((t, i) => isRelatedWord(t, words[i + 1]!));\n    });\n    const bases = new Set(fits.map((n) => n.base));\n    if (bases.size !== 1) return null;\n    return [...bases][0]!.replace(/\\\\b[a-z]/g, (letter) => letter.toUpperCase());\n  }\n\n  const closeToNumber = (numbers: string[]): ClosestName[] =>\n    entries\n      .filter((e) => numbers.some((n) => matchNumber(n, e.company.companyNumber, true) === \"misspelling\"))\n      .map(({ company, sameNameCount }) => ({ company, viaOldName: false, sameNameCount }));\n\n  const browse = (filters: Filters): Match[] =>'''),\n('''        matches: certain,\n        numberCheck: problem''','''        matches: certain,\n        closest: [],\n        numberCheck: problem'''),\n('''    return {\n      matches: found.length > 0 && nameFits ? found : withNameMatches(found, rest, otherName),\n      numberCheck''','''    // A number that is only close needs the right name beside it to count as a match.\n    const isConfirmed = found.length > 0 && hasName && nameFits;\n    return {\n      matches: isConfirmed ? found : withNameMatches([], rest, otherName),\n      closest: closeToNumber(numbers),\n      numberCheck'''),\n('      closest: [],\\n      startsWith: null,','      closest: [],\\n      didYouMean: null,\\n      startsWith: null,'),\n('''      const { matches, numberCheck, stateCheck } = findByNumber(numbers, rest);\n      return answer(matches, { numberCheck, stateCheck });''','''      const { matches, closest, numberCheck, stateCheck } = findByNumber(numbers, rest);\n      return matches.length > 0 ? answer(matches, { numberCheck, stateCheck }) : suggest(closest, { numberCheck });'''),\n('''    if (!text.trim()) {\n      if (!filters.state''','''    /** Nothing matched, so offer what is close, apart from the matches. */\n    const suggest = (all: ClosestName[], extra: Partial<SearchResult>) => {\n      const closest = all.filter((c) => passes(c.company, filters));\n      return result(\"no_match\", { closest, hiddenByFilters: all.length - closest.length, ...extra });\n    };\n\n    if (!text.trim()) {\n      if (!filters.state'''),\n('''      const allClosest = findClosest(query);\n      const closest = allClosest.filter((c) => passes(c.company, filters));\n      return result(\"no_match\", {\n        closest,\n        hiddenByFilters: allClosest.length - closest.length,\n''','''      // Pieces of a company number with a slip in one: \"U16488 TG 1997 PTC 10068\".\n      const number = compact(rest || text);\n      const closeNumbers = closeToNumber([number]);\n      if (closeNumbers.length > 0) {\n        return suggest(closeNumbers, { numberCheck: { number, name: \"\", problem: \"not_found\" } });\n      }\n      const closest = findClosest(query);\n      return suggest(closest, {\n        didYouMean: findDidYouMean(query, closest),\n'''),\n])\nsub('src/components/results.tsx',[\n('function NoMatch({ data, limit, companies, onClear, onLimit, onExample }','function NoMatch({ data, limit, companies, onClear, onLimit, onExample, onSuggestion }'),\n('''        <p>Type only the first word, try an old name, or use the 21-character company number.</p>\n''','''        {data.didYouMean && (\n          <p className=\"mb-2 text-lg\">\n            Did you mean{\" \"}\n            <button\n              type=\"button\"\n              onClick={() => onSuggestion(data.didYouMean!)}\n              className=\"relative font-semibold text-accent underline underline-offset-4 after:absolute after:-inset-2.5\"\n            >\n              {data.didYouMean}\n            </button>\n            ?\n          </p>\n        )}\n        {data.numberCheck ? (\n          <p>No company has this number. Check each letter and digit, or search by name.</p>\n        ) : (\n          <p>Type only the first word, try an old name, or use the 21-character company number.</p>\n        )}\n'''),\n('  onExample: (text: string) => void;\\n','  onExample: (text: string) => void;\\n  /** Searches for a suggested name and keeps the filters. */\\n  onSuggestion: (text: string) => void;\\n'),\n])\nsub('src/components/search-page.tsx',[('              onLimit={(next)','              onSuggestion={searchFor}\\n              onLimit={(next)')])\nsub('quality/report.ts',[('const WANTED = 40;\\n',''),(' hand-written searches, all readable. The goal is at least ${WANTED}.`',' hand-written searches, all readable.`'),('(${byHand.length} of at least ${WANTED})','(${byHand.length})')])\nEOF\ncp /tmp/edit.py .git/edit-tmp.py; python .git/edit-tmp.py && rm .git/edit-tmp.py; git diff --stat\nnpx tsc --noEmit | head & npx vitest run 2>&1 | grep -vE \"✓\" | tail -90 & wait",
  "description": "Apply the search, page and report changes, then typecheck and test"
}
```

## Claude used a tool: Bash

_2026-12-31T17:27:21.973Z_

```json
{
  "command": "cd \"/d/File Share/ai-chats\"; D=\"C:/Users/polsu/AppData/Local/Temp/claude/s/335975216670/scratchpad\"; mkdir -p \"$D\"; python - \"$D\" <<'EOF'\nimport re,glob,sys,io\nout=io.open(sys.argv[1]+'/user.txt','w',encoding='utf8')\nfor f in sorted(glob.glob('*.md')):\n    L=io.open(f,encoding='utf8').read().split('\\n'); i=0\n    out.write('\\n#### '+f+'\\n')\n    while i<len(L):\n        if L[i].strip()=='## User':\n            j=i+1\n            while j<len(L) and not re.match(r'## (User|Claude|Tool result|ChatGPT)',L[j]): j+=1\n            t=' '.join(x.strip() for x in L[i+1:j] if x.strip())\n            out.write(f'[{i+1}] {t[:420]}\\n'); i=j\n        else: i+=1\nEOF\nwc \"$D/user.txt\"; cut -c1-430 \"$D/user.txt\" | head -c 29000",
  "description": "List the user's own messages from each chat with line numbers"
}
```

## Claude used a tool: Bash

_2026-12-31T17:27:23.989Z_

```json
{
  "command": "cd \"/d/File Share\"; ls -a | head -40; ls node_modules/.bin | grep -iE \"playwright|puppeteer|vercel\"; ls \"/c/Program Files/Google/Chrome/Application/chrome.exe\" \"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe\"; ls .vercel 2>/dev/null; which vercel gh; gh api repos/Sudarshan357/company-search/deployments --jq '.[0:5][]|[.ref,.sha[0:7],.environment,.created_at]|@tsv'; curl -s -m 15 \"https://company-search-ten-zeta.vercel.app/api/search?q=U16488TG1997PTC100686\" | head -c 400",
  "description": "Check browsers, deployment history and the live site"
}
```

## Tool result

_2026-12-31T17:27:45.107Z_

```
 quality/report.ts              |  5 ++--
 src/components/results.tsx     | 23 ++++++++++++++--
 src/components/search-page.tsx |  1 +
 src/lib/search/extra-words.ts  | 10 +++++++
 src/lib/search/index.ts        | 59 +++++++++++++++++++++++++++++++++++-------
 5 files changed, 83 insertions(+), 15 deletions(-)

 RUN  v5.1.2 D:/File Share

 ❯ tests/notice.test.ts (18 tests | 1 failed) 372ms
   ❯ the notice above the results (13)
     × U24354DL2019PTC133219: No company has this number, showing the closest one 98ms
 ❯ tests/search.test.ts (42 tests | 1 failed) 4978ms
   ❯ names as people type them (14)
     × flags a mistyped company number as close, not exact 110ms
 ❯ tests/spelling.test.ts (39 tests | 1 failed) 5620ms
   ❯ 9. company number typos keep their messages (1)
     × does not call them spelling corrections 68ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  tests/notice.test.ts > the notice above the results > U24354DL2019PTC133219: No company has this number, showing the closest one
AssertionError: expected null to be 'No company has this number, showing t…' // Object.is equality

- Expected:
"No company has this number, showing the closest one"

+ Received:
null

 ❯ tests/notice.test.ts:27:58
     25|     ["U24354DL2019PTC133291", null],
     26|     ["Manthan", null],
     27|   ])("%s: %s", (query, expected) => expect(title(query)).toBe(expected…
       |                                                          ^
     28|
     29|   it("still counts twins that a filter hides", () => {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  tests/search.test.ts > names as people type them > flags a mistyped company number as close, not exact
AssertionError: expected [] to have a length of 1 but got +0

- Expected
+ Received

- 1
+ 0

 ❯ tests/search.test.ts:143:21
    141|   it("flags a mistyped company number as close, not exact", () => {
    142|     const { matches } = search("U24354DL2019PTC133219");
    143|     expect(matches).toHaveLength(1);
       |                     ^
    144|     expect(matches[0]!.reason.type).toBe("misspelling");
    145|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  tests/spelling.test.ts > 9. company number typos keep their messages > does not call them spelling corrections
AssertionError: expected undefined to be 'No company has this number, showing t…' // Object.is equality

- Expected:
"No company has this number, showing the closest one"

+ Received:
undefined

 ❯ tests/spelling.test.ts:143:52
    141| describe("9. company number typos keep their messages", () => {
    142|   it("does not call them spelling corrections", () => {
    143|     expect(notice("U24354DL2019PTC133219")?.title).toBe("No company ha…
       |                                                    ^
    144|     expect(search("U24354DL2019PTC133219").correctedTo).toBeNull();
    145|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  3 failed | 19 passed (22)
      Tests  3 failed | 554 passed (557)
   Start at  22:57:30
   Duration  14.86s (tests 83%, import 12%, transform 4%, worker 1%)

    Isolate  22 workers spawned · ~843ms startup each (spawn + environment, per file)
             at least ~843ms faster with isolate: false — reuses workers across files instead of one per file
```

## Tool result

_2026-12-31T17:27:46.774Z_

```
  103  3755 26342 C:/Users/polsu/AppData/Local/Temp/claude/s/335975216670/scratchpad/user.txt

#### 2026-12-30-19-50-company-search-page-for-cas-and-lawyers-998892fb.md
[3] _2026-12-30T19:50:28.381Z_ hi
[15] _2026-12-30T20:13:01.063Z_ Hey, I'm building a company search page for CAs, lawyers and business owners. They type in a company name and need to be sure they've picked the right company, not just one with a similar name. Before anything else, please read PS.md and companies.csv. PS.md is the problem statement and companies.csv is the data. I went through the data, and the big thing I noticed is that a name alone isn'
[602] _2026-12-30T20:26:23.181Z_ <pasted_content id="81e8"> Use these examples instead, and check them against the CSV: - Vasundhra Chemicals Private Limited is 5 different companies. - Udayan Healthcare Limited is the current name of 2 companies (Delhi, Uttar Pradesh) and the old name of Vasundhra Packaging Limited (Maharashtra). Your plan is approved, and we stay with Next.js. My decisions: - Every company gets its own p
[1084] _2026-12-30T20:33:45.491Z_ <ide_opened_file>The user opened the file d:\File Share\package-lock.json in the IDE. This may or may not be related to the current task.</ide_opened_file>
[1090] _2026-12-30T20:33:45.491Z_ <pasted_content id="81e8"> Good work. Keep decisions 1, 2, 3 and 5 as they are. Change decision 4. "Kaveriya Traders" should not be a dead end. Show the Kaveriya Trading companies under "Closest names", clearly marked as not a match. Do this only when the distinctive first word fits, so "Zomato Trading" still finds nothing. Your 2,400 typos were random letters. Real people make different mi
[1921] _2026-12-30T20:45:18.026Z_ <pasted_content id="81e8"> Go for the company pages. - Clicking a result opens a page with all details, a button to copy the company number, and a shareable link. - Going back keeps my search and filters. - Show "Companies with the same or similar name" and highlight what differs: state, year, status, capital. - If an old name now belongs to another company, say so and link to that company.
[2984] _2026-12-30T21:04:10.286Z_ <ide_opened_file>The user opened the file c:\Users\polsu\AppData\Local\Temp\claude\s\175004080492\scratchpad\phone-company.png in the IDE. This may or may not be related to the current task.</ide_opened_file>
[2990] _2026-12-30T21:04:10.286Z_ you push on git
[3096] _2026-12-30T21:05:02.959Z_ keep git pvt for now
[3138] _2026-12-30T21:13:06.010Z_ <pasted_content id="81e8"> Pasted CINs fail. CIN: U16488TG1997PTC100685 says "No company matches", although that company exists. A name plus a CIN fails too. Pull the CIN out of the text, and warn if the name doesn't match it. Filters do nothing when the search box is empty. Choosing "Karnataka" alone shows no companies. List the filtered companies instead. Extra words break the search. Man
[4224] _2026-12-30T21:21:16.183Z_ <pasted_content id="81e8"> While fixing these four, cover these cases too and add a test for each: - "Harbourly Electricals U16488TG1997PTC100685" must not show a mismatch warning. That is the company's old name, so say "Formerly". - A pasted CIN should work in small letters, with spaces, or with a full stop after it. - A state name in the search should rank that state's companies first, no
[4527] _2026-12-30T21:25:25.604Z_ i have done it public , now push
[4582] _2026-12-30T21:30:52.535Z_ <pasted_content id="81e8"> Fix these search problems and improve how spelling corrections are shown. Keep the ranking and all other results the same. First show me your plan, the files you'll change and any rule you think is risky. Wait for my OK. Then do Part A, run the tests and commit, before starting Part B. For each item, write a failing test first, then fix it. PART A: SEARCH FIXES 1.
[4778] _2026-12-30T21:33:54.789Z_ <pasted_content id="81e8"> OK to all three recommendations, with two changes: 1. Risk 4: a full name counts with or without its legal ending. "Harbourly Trading U16488TG1997PTC100685" must still warn. "Vasundhra U16488TG1997PTC100685" must not. A misspelt or partial version of the CIN company's own name must still count as a match, as it does now. 2. Risk 6: when a status is left out, say: 
[5542] _2026-12-30T21:35:58.237Z_ [Request interrupted by user]
[5548] _2026-12-30T21:36:02.053Z_ continue
[5756] _2026-12-30T21:42:46.876Z_ <pasted_content id="81e8"> Part A looks good. I checked it in the browser. Push it to GitHub. Then start Part B with the rules and safeguards we agreed: - Only retry repeated letters if the shortened word has at least 4 letters, so "aaaaaa" still finds nothing. - Use the company's own word order in the title. - Keep the "Close spelling" heading. - Update the "kaveria trading" test, and no o
[7041] _2026-12-30T21:50:58.230Z_ <command-name>/autocompact</command-name> <command-message>autocompact</command-message> <command-args>auto all</command-args>
[7049] _2026-12-30T21:53:52.979Z_ Run npm test and npm run build. If both pass, push main to GitHub, including Part B (13b89f1). Tag that commit v1 and push the tag. Then create a branch called "stronger-backend" from it and push the branch. From now on, don't touch main until I say so.
[7202] _2026-12-30T21:55:13.195Z_ <pasted_content id="81e8"> Tag the current version v1. Create a branch called "stronger-backend". Don't touch or push main. Do these three parts one at a time. After each part: run all tests, commit, show me the results and stop. PART 1: Fix state-first searches A state at the start should work the same as a state at the end. - "Delhi Foods" shows Aarohan Foods Private Limited, the only cur
[8658] _2026-12-30T21:59:15.785Z_ <pasted_content id="81e8"> Yes, remove "Delhi Foods" from that list and commit. Make sure a test still checks that it shows Aarohan Foods first. Then start Part 2. Add these to the hand-written searches, and don't fix anything yet: - "Foods in Delhi", "textile companies in Kerala", "Manthan Logistics, Telangana branch" - "Kaveri Trading", "Vasundhara Agro", "Sahyadri Foods", "Nilgiri Textil
[9291] _2026-12-30T22:04:04.150Z_ <pasted_content id="81e8"> Approved. Save the current report as the "before" numbers, then make three fixes, one commit each: 1. Ignore "in" only right before a state. "Chandika Textiles in Uttar Pradesh" must show Chandika Textiles Private Limited (2023) first, then Chandika Textiles India (2022). Your report accepted a wrong result here, so tighten that expected answer too. "Aarohan Steel
[10085] _2026-12-31T06:13:16.602Z_ <pasted_content id="81e8"> Yes to both. 1. Update those two tests: the 1997 company first, the rest in their usual order. 2. Ignore "in" right before a year at the end. "Yashodeep Agro in 1985" must show the Delhi 1985 company first. Only say "none was registered that year" after checking every company that matches the name. Add tests for both. All tests must pass. Commit, then do Part 3, t
[10903] _2026-12-31T06:34:09.199Z_ <pasted_content id="81e8"> Read quality/ai-written-searches-expected.csv. These 69 searches were written by an AI, not real people, so report them as their own group called "AI-written". Don't mix them with my hand-written or real searches. A search passes only if every company in expected_first_company_numbers is shown, and they come before all others. Companies in old_name_matches_below m
[11026] _2026-12-31T06:36:43.926Z_ ai-written-searches-expected.csv
[11336] _2026-12-31T06:44:17.285Z_ <ide_opened_file>The user opened the file d:\File Share\ai-written-searches-expected.csv.csv in the IDE. This may or may not be related to the current task.</ide_opened_file>
[11342] _2026-12-31T06:44:17.285Z_ ai-written-searches-expected 2
[11650] _2026-12-31T06:49:51.992Z_ Good. Leave Q067 to Q069 as they are. Delete the two original CSV files from the project's main folder, but keep quality/ai-written-searches-expected.csv. Now start the UI work on a new branch called "ui-polish": before screenshots, the 5 biggest design problems, and one proposed design. No design code until I say OK. <pasted_content id="81e8"> Create a branch called "ui-polish" from strong
[12844] _2026-12-31T06:53:00.973Z_ <ide_opened_file>The user opened the file d:\File Share\companies.csv in the IDE. This may or may not be related to the current task.</ide_opened_file>
[12850] _2026-12-31T06:53:00.973Z_ <pasted_content id="81e8"> Approved, including keeping paid-up capital last and quiet. Make these changes: 1. Put "Searching 600 companies in 10 states" in small text under the search box, not in the footer. 2. Add one small panel to the home page, "How to read a company number", using U24354DL2019PTC133291 split into its parts with a short plain meaning for each. Beside the examples on a l
[15502] _2026-12-31T07:17:01.923Z_ <ide_opened_file>The user opened the file d:\File Share\screenshots\after\laptop-1-home.png in the IDE. This may or may not be related to the current task.</ide_opened_file>
[15508] _2026-12-31T07:17:01.923Z_ <pasted_content id="81e8"> Yes. Merge ui-polish into main, run all tests, tag it v2, then push main and the tags. When Vercel finishes, test the live site, not localhost: - "Foods in Delhi", "Yashodeep Agro in 1985" and "kaveria trading" - a pasted CIN - Karnataka and Active with an empty search box - open a company, copy its number and go back - a shared company link opened directly - a wr
[15843] _2026-12-31T07:26:51.153Z_ https://company-search-ten-zeta.vercel.app/
[16013] _2026-12-31T07:29:17.561Z_ <pasted_content id="81e8"> I found a bug on the live site. "vasundra elect" correctly finds the 3 Vasundhra Electricals companies, but "vasundraelect" (no space) says no company matches. First show me what these return now, before fixing anything: - "vasundhraelectricals", "vasundraelect" - "manthanlogistics", "manthanlogistic", "mantanlogistics" - "everlinefoods" (an old name) - "kaveriyat
[18459] _2026-12-31T07:49:01.659Z_ <ide_opened_file>The user opened the file d:\File Share\src\app\layout.tsx in the IDE. This may or may not be related to the current task.</ide_opened_file>
[18465] _2026-12-31T07:49:01.659Z_ <pasted_content id="81e8"> Also: - Don't merge yet. - Fix "vasundhraelectricals": a search with missing spaces must show the same companies, in the same order, as the one with correct spaces. It should show all 3, and "manthanlogistics" should show all 7. You may change results for joined-word searches only. List every one that changes. - Use full state names only, never two-letter codes, w
[18932] _2026-12-31T08:06:24.512Z_ <pasted_content id="81e8"> Good. Your table doesn't mention some things I asked for. Show me the result now, and the result with correct spacing or spelling, for: - "fods indelhi", "textiles inkerala", "steelsgujarat" - "yashodeep agro1985", "yashodeepagro delhi2015" - "man than logistics" - "foods in dehli", "textiles karnatka", "steels gujrat" - "zomato indelhi" (must find nothing) Also t
[19923] _2026-12-31T08:16:35.258Z_ <ide_opened_file>The user opened the file d:\File Share\screenshots\after\phone-7-letter-C.png in the IDE. This may or may not be related to the current task.</ide_opened_file>
[19929] _2026-12-31T08:16:35.258Z_ <pasted_content id="81e8"> Merge joined-words into main, run all tests, tag it v3, then push main and the tags. When Vercel finishes, check these on the live site: "vasundraelect" shows 3, "fods indelhi" shows Aarohan Foods in Delhi first, "C" shows 20. Tell me if anything differs from localhost, and stop if it does. If all is fine, create a branch called "ui-final" from main and make these
[21311] _2026-12-31T08:35:31.357Z_ <ide_opened_file>The user opened the file d:\File Share\screenshots\ui-final\after\laptop-6-focus-on-blue.png in the IDE. This may or may not be related to the current task.</ide_opened_file>
[21317] _2026-12-31T08:35:31.357Z_ <pasted_content id="81e8"> Yes. Merge ui-final into main, run all tests, tag it v4, push main and the tags, and check the live site matches localhost. Then, on a new branch called "opening", add a short opening animation to the home page only: 1. The screen starts deep ink blue (#12305C). A white line draws a simple magnifying glass in the centre. 2. "Company search" appears beside it, with
[22726] _2026-12-31T09:13:04.953Z_ <pasted_content id="81e8"> On the "opening" branch, make these small look changes. One commit, no search or API changes. 1. Add placeholder text inside the search box. Laptop: "Try Vasundhra Chemicals or a company number". Phone: "Try Vasundhra Chemicals". Use grey #55606B, and make sure it isn't cut off at 360px. Keep the label above the box as it is. 2. The placeholder disappears when som
[24904] _2026-12-31T09:27:43.867Z_ <pasted_content id="81e8"> Yes. Do these in order and stop if anything fails. STEP 1: Copy buttons, on "opening", one commit. - After "Copy number" or "Copy link" works, show a tick and "Copied" for 2 seconds, then go back to normal. - The button must not change width. - Screen readers hear "Company number copied" or "Link copied". - If copying the number fails, say "Couldn't copy. Select t
[28661] _2026-12-31T09:46:21.433Z_ Create a branch called "light-theme" from main. Open company-search-light-theme.html and take screenshots of it. That's the approved design. Rebuild it with our own components, and don't commit the mockup. Don't change the search, ranking or API, and keep every message, feature and screen reader label we have now. 1. Match the colours, spacing, drawing, state tiles and status labels on ever
[29266] _2026-12-31T09:59:57.917Z_ done added
[32335] _2026-12-31T10:59:00.088Z_ <ide_opened_file>The user opened the file c:\Users\polsu\AppData\Local\Temp\claude\s\175004080492\scratchpad\lt\s1.png in the IDE. This may or may not be related to the current task.</ide_opened_file>
[32341] _2026-12-31T10:59:00.088Z_ <pasted_content id="81e8"> Open company-search-final-design.html in a browser, in light and dark, on laptop and phone sizes. It's the final approved design and replaces all earlier mockups and theme instructions. Rebuild it with our own components on a branch called "final-design", created from main. If "light-theme" has useful finished work, start from that branch instead and tell me. RULE
[35356] _2026-12-31T11:10:07.986Z_ [Request interrupted by user for tool use]
[35362] _2026-12-31T11:10:15.270Z_ <ide_opened_file>The user opened the file c:\Users\polsu\AppData\Local\Temp\claude\s\175004080492\scratchpad\fd\L.png in the IDE. This may or may not be related to the current task.</ide_opened_file>
[35368] _2026-12-31T11:10:15.270Z_ Continue
[36334] _2026-12-31T11:55:39.772Z_ <pasted_content id="81e8"> Add these to Stage 2, one commit each: 1. After a search, show a "Back to home" link with a left arrow above the results, on every results, no-match and browse page. It clears the search and filters, returns to the home page and puts the cursor in the search box. Also make sure the logo goes home from every page. The browser's Back button must keep working as it d
[38077] _2026-12-31T12:37:33.662Z_ [Request interrupted by user for tool use]
[38083] _2026-12-31T12:37:36.623Z_ <ide_opened_file>The user opened the file c:\Users\polsu\AppData\Local\Temp\claude\s\175004080492\scratchpad\s2\g.png in the IDE. This may or may not be related to the current task.</ide_opened_file>
[38089] _2026-12-31T12:37:36.623Z_ <pasted_content id="81e8"> I stopped you because time is short. Don't start anything new. 1. Run git status and git log --oneline -10. In a few lines, tell me: which items are committed (state buttons, copy buttons, Search help, Back to home, glow), and what is half-finished. 2. If the half-finished item needs less than 10 minutes, finish it. If not, save it as a patch file outside the proj
[38430] _2026-12-31T12:45:57.539Z_ so all is pushed to git ?
[38489] _2026-12-31T12:50:55.274Z_ Yes, merge. Merge final-design into main, run npm test, npm run typecheck and npm run build, tag it v6, and push main and the tag. When Vercel is ready, check that https://company-search-ten-zeta.vercel.app shows the new design, and that "Manthan Logistics Private Limited", "vasunmdr" and one company page work there. If anything is badly broken, tell me straight away. Then list which of the
[38897] _2026-12-31T12:58:44.315Z_ <ide_opened_file>The user opened the file c:\Users\polsu\AppData\Local\Temp\claude\s\175004080492\scratchpad\live\s.png in the IDE. This may or may not be related to the current task.</ide_opened_file>
[38903] _2026-12-31T12:58:44.315Z_ <pasted_content id="81e8"> v6 is live, thank you. Work fast: you have until 7:20 pm. SETUP Create a branch called "extras" from main, or use it if it exists. Don't switch branches after that. Chat 2 may work in this same folder on ARCHITECTURE.md, the GitHub workflow and the Next.js config, so don't touch those files. Commit only your own files, by name. No search or API changes. BUILD, one
[42024] _2026-12-31T13:11:57.094Z_ <ide_opened_file>The user opened the file d:\File Share\company-search-light-theme.html in the IDE. This may or may not be related to the current task.</ide_opened_file>
[42030] _2026-12-31T13:11:57.094Z_ <pasted_content id="81e8"> One small change on "extras", one commit. Commit only your own files by name. Chat 2 is still working, so don't switch branches or touch its files. Improve the Save bookmark, on results and the company page: 1. When someone saves, the bookmark fills with teal from the bottom to the top, like liquid, over 300ms, and stays full. The icon gives one small bounce, up t
[42435] _2026-12-31T13:20:19.559Z_ <pasted_content id="81e8"> Also fix the "Highlighted" details on the company page, under "Companies with the same or similar name". One commit, look only: 1. Status: remove the square box behind the label. When the status differs, put a thin 2px teal ring around the label, following its rounded shape, with a 2px gap. 2. State, registered date and capital: replace the solid box with a 2px te
[42714] _2026-12-31T13:32:01.287Z_ <ide_opened_file>The user opened the file d:\File Share\company-search-final-design.html in the IDE. This may or may not be related to the current task.</ide_opened_file>
[42720] _2026-12-31T13:32:01.287Z_ <pasted_content id="81e8"> Chat 2 is finished. This is the final version. Check that nothing is uncommitted and that the Decisions table in ARCHITECTURE.md is filled in. Then merge extras into main, run npm test, npm run typecheck and npm run build, tag it v7, and push main and the tag. When Vercel is ready, check https://company-search-ten-zeta.vercel.app: home in light and dark, one searc
[43208] _2026-12-31T13:44:28.222Z_ <pasted_content id="81e8"> Yes. Add your five Decisions rows, plus these two: | Our own search rules | RAG, vector search or machine learning | We need the exact company, not a similar one, and we have no real searches to train on | When we have real search history | | State and status filters | Year and capital filters | A year already works in the search box, and capital is for checking a
[43356] _2026-12-31T16:24:37.278Z_ <ide_opened_file>The user opened the file d:\File Share\quality\report.ts in the IDE. This may or may not be related to the current task.</ide_opened_file>
[43362] _2026-12-31T16:24:37.278Z_ How do I export this whole conversation, unedited, as a Markdown file? Tell me the exact steps for this chat and for my older Claude Code chats in this project. Don't rewrite or summarise any chat. ## Automatic summary (added by Claude Code) _2026-12-31T14:41:29.742Z_ <artifact-content-authored-by-others/> The summarized conversation included Artifact content written by people other than yo

#### 2026-12-31-07-56-git-worktree-for-ui-final-f4a65395.md
[3] _2026-12-31T07:56:54.587Z_ <ide_opened_file>The user opened the file d:\File Share\src\app\layout.tsx in the IDE. This may or may not be related to the current task.</ide_opened_file>
[9] _2026-12-31T07:56:54.587Z_ <pasted_content id="aa4b"> Another Claude Code session is working in this folder on the branch "joined-words". Don't edit, switch branches or run git commands that change anything in this folder. Create a separate copy with git worktree at D:\company-search-ui, on a new branch called "ui-final", starting from main. If "ui-final" already exists, tell me and stop. Install what it needs there,
[402] _2026-12-31T08:05:02.328Z_ Stop the app on port 3001. If D:\company-search-ui has no changes or new commits, remove that worktree and delete the "ui-final" branch. If there is any work in it, don't delete anything and tell me.

#### 2026-12-31-11-03-fuzzy-search-spelling-correction-f072a273.md
[3] _2026-12-31T11:03:40.655Z_ <ide_opened_file>The user opened the file c:\Users\polsu\AppData\Local\Temp\claude\s\175004080492\scratchpad\lt\s1.png in the IDE. This may or may not be related to the current task.</ide_opened_file>
[9] _2026-12-31T11:03:40.655Z_ <pasted_content id="55ee"> Another Claude Code chat is working on the frontend in this same folder right now. We share the folder and the branch, so follow these rules strictly: RULES - Stay on the current branch. Never use git switch, checkout, stash, reset, restore, clean, rebase, merge, pull or push. - Edit only the search files (src/lib/search, src/lib/companies), search tests, the qual
[3465] _2026-12-31T11:13:40.023Z_ <ide_opened_file>The user opened the file c:\Users\polsu\AppData\Local\Temp\claude\s\175004080492\scratchpad\fd\L.png in the IDE. This may or may not be related to the current task.</ide_opened_file>
[3471] _2026-12-31T11:13:40.023Z_ <pasted_content id="55ee"> Accepted, including 37 for "vasunmdr" and the 2-mistake limit. Two last document changes, with no code changes: 1. README.md: remove the line saying "chsdik" finds nothing. 2. In the known limits in README.md and ARCHITECTURE.md, add: "A few unlisted names that look like a listed one are corrected to it, such as Sahara to Sahyadriya. The page always says no compan
[4100] _2026-12-31T11:15:42.620Z_ Yes. Change that sentence in both files to: "The page never shows them as an exact match." Commit only those two files by name, then stop. No more work in this chat.
[4142] _2026-12-31T11:37:39.565Z_ <pasted_content id="55ee"> Act as a strict tester trying to break the search. REPORT ONLY: don't change, create or commit any file in this project. The other chat is working in this folder, so don't switch branches, run the build, or start, stop or use the server on port 3000. Put any test script in the system temp folder and delete it at the end. Call the search code directly. Try at least
[5651] _2026-12-31T11:50:29.361Z_ <pasted_content id="55ee"> Great report. Fix 1, 2, 3, 5 and 6 only. We still share this folder with the frontend chat, so the same rules apply: stay on the current branch, edit only search files, their tests, the quality folder, README.md and ARCHITECTURE.md, commit only your own files by name, no build, and don't touch the port 3000 server. One commit each, in this order: 1. Ignore "India"
[6457] _2026-12-31T12:15:30.859Z_ <ide_opened_file>The user opened the file c:\Users\polsu\AppData\Local\Temp\claude\s\175004080492\scratchpad\s2\g.png in the IDE. This may or may not be related to the current task.</ide_opened_file>
[6463] _2026-12-31T12:15:30.859Z_ The search chat is finished and closed, so you're the only one working in this folder now. Its last commits are search fixes I approved. Finish the item you're on, commit it, and tell me what's done and what's left from: state buttons, copy buttons, Search help, Back to home link, search box glow. You have until 6 pm. If you need to drop something, drop the glow first, then the copy buttons
[7990] _2026-12-31T12:40:29.960Z_ [Request interrupted by user]
[7996] _2026-12-31T12:41:37.900Z_ i told use just shift the data ou added in C drive now to D Drive not the whoole C drive to D , Roll back all and just keep claude , project files in D
[8116] _2026-12-31T12:55:27.242Z_ <ide_opened_file>The user opened the file c:\Users\polsu\AppData\Local\Temp\claude\s\175004080492\scratchpad\live\s.png in the IDE. This may or may not be related to the current task.</ide_opened_file>
[8122] _2026-12-31T12:55:27.242Z_ <pasted_content id="55ee"> Another chat may be working on the frontend in this same folder. Stay on the branch that's checked out. If it's main, create a branch called "extras". Never stash, reset, restore, rebase, merge or touch the port 3000 server. Commit only your own files, by name. Don't edit components, styles or search code. Push only "extras". No changes to search results, ranking,

#### 2026-12-31-12-21-cloudflare-temporary-link-0caa8121.md
[3] _2026-12-31T12:21:02.087Z_ <ide_opened_file>The user opened the file c:\Users\polsu\AppData\Local\Temp\claude\s\175004080492\scratchpad\s2\g.png in the IDE. This may or may not be related to the current task.</ide_opened_file>
[9] _2026-12-31T12:21:02.087Z_ can you make a temprory link of cloudflare ?
[437] _2026-12-31T12:30:49.958Z_ error ocuured

#### 2026-12-31-16-24-chat-agent-ad.md
[3] _2026-12-31T16:24:53.012Z_ Read https://code.claude.com/docs/en/commands and https://code.claude.com/docs/en/vs-code . Answer: (1) what exactly does /export do, its arguments, and output format? (2) is /export available in the VS Code extension's chat panel, or only the CLI terminal? (3) how do you resume an older or VS Code conversation in the CLI (claude --resume)? Quote the relevant sentences.

#### Improve_Search_Accuracy.md
[1] **&#x20;collect your 23 real searches.** Say company names out loud to 3 people and have them type each one in your phone's **Notes app**, not on the page. That way the results don't influence their spelling. can you solve this very humanly ,  using probabily and all so i can improve my model accuracy ---
[157] take any&#x20; | Chandika Textiles   Private Limited            | | ---------------------------------------------- | | Bluepeak Infra India Limited                   | | Kaveriya Trading India Private Limited         | | Quillon Agro India Private Limited             | | Parvatiya Trading Private Limited              | | Manthan Logistics Private Limited              | | Sahyadriya Healthcare Private Limited         
[442] export this whole chat ---
[467] export whole chat ---
[481] i want it in text format with timestamp ---
```

## Tool result

_2026-12-31T17:27:49.637Z_

```
.
..
.git
.gitattributes
.github
.gitignore
.next
AGENTS.md
ARCHITECTURE.md
PS.md
README.md
ai-chats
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
/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe
/c/Program Files/Google/Chrome/Application/chrome.exe
/c/Users/polsu/AppData/Roaming/npm/vercel
/c/Program Files/GitHub CLI/gh
{"status":"ok","matches":[{"company":{"companyNumber":"U16488TG1997PTC100685","name":"Manthan Logistics Private Limited","oldName":"Harbourly Electricals Private Limited","state":"Telangana","incorporated":"1997-10-23","status":"Active","paidUpCapitalInr":42900000},"sameNameCount":5,"reason":{"type":"misspelling","field":"companyNumber","message":"Close to this company number, not an exact match"}
```

## Claude

_2026-12-31T17:27:53.427Z_

Only three tests fail, and each one asserts the old behaviour you asked to change. I'll update those, add tests for the new behaviour, and read the best chat moments in full.

## Claude used a tool: Bash

_2026-12-31T17:28:10.844Z_

```json
{
  "command": "cd \"/d/File Share\"; python - <<'EOF'\nimport io\ndef sub(path, pairs):\n    s=io.open(path,encoding='utf8',newline='').read()\n    crlf='\\r\\n' in s; s=s.replace('\\r\\n','\\n')\n    for a,b in pairs:\n        assert s.count(a)==1,(path,a[:60]); s=s.replace(a,b)\n    io.open(path,'w',encoding='utf8',newline='').write(s.replace('\\n','\\r\\n') if crlf else s)\nsub('tests/notice.test.ts',[('[\"U24354DL2019PTC133219\", \"No company has this number, showing the closest one\"]','[\"Vasundhra Chemicals U24354DL2019PTC133219\", \"No company has this number, showing the closest one\"]')])\nsub('tests/search.test.ts',[('''  it(\"flags a mistyped company number as close, not exact\", () => {\n    const { matches } = search(\"U24354DL2019PTC133219\");\n    expect(matches).toHaveLength(1);\n    expect(matches[0]!.reason.type).toBe(\"misspelling\");\n''','''  it(\"only suggests the company when its number is mistyped\", () => {\n    const { status, matches, closest } = search(\"U24354DL2019PTC133219\");\n    expect({ status, matches }).toEqual({ status: \"no_match\", matches: [] });\n    expect(closest.map((c) => c.company.companyNumber)).toEqual([\"U24354DL2019PTC133291\"]);\n''')])\nsub('tests/spelling.test.ts',[('''    expect(notice(\"U24354DL2019PTC133219\")?.title).toBe(\"No company has this number, showing the closest one\");\n    expect(search(\"U24354DL2019PTC133219\").correctedTo).toBeNull();''','''    const q = \"Vasundhra Chemicals U24354DL2019PTC133219\";\n    expect(notice(q)?.title).toBe(\"No company has this number, showing the closest one\");\n    expect(search(q).correctedTo).toBeNull();''')])\nio.open('tests/suggestions.test.ts','w',encoding='utf8',newline='\\n').write('''import { readFileSync } from \"node:fs\";\nimport { describe, expect, it } from \"vitest\";\nimport { parseCompaniesCsv } from \"../src/lib/companies/parse-csv\";\nimport { createSearch } from \"../src/lib/search\";\n\nconst companies = parseCompaniesCsv(readFileSync(\"companies.csv\", \"utf8\"));\nconst search = createSearch(companies);\nconst CIN = \"U16488TG1997PTC100685\"; // Manthan Logistics Private Limited, Telangana\n\ndescribe(\"an unknown company number is never a match\", () => {\n  it.each([\n    \"U16488TG1997PTC100686\",\n    \"u16488tg1997ptc100686\",\n    \"CIN: U16488TG1997PTC100686\",\n    \"U16488-TG-1997-PTC-100686\",\n    \"U16488 TG 1997 PTC 100686\",\n    \"U16488 TG 1997 PTC 1006855\", // one digit too many, in pieces\n  ])(\"%s: only a suggestion\", (q) => {\n    const r = search(q);\n    expect(r).toMatchObject({ status: \"no_match\", matches: [], numberCheck: { problem: \"not_found\" } });\n    expect(r.closest.map((c) => c.company.companyNumber)).toContain(CIN);\n  });\n\n  it(\"no company's number with its last digit changed matches anything\", () => {\n    const known = new Set(companies.map((c) => c.companyNumber));\n    for (const { companyNumber } of companies) {\n      const wrong = companyNumber.slice(0, -1) + ((Number(companyNumber.at(-1)) + 1) % 10);\n      if (known.has(wrong)) continue;\n      const r = search(wrong);\n      expect(r.matches).toEqual([]);\n      expect(r.closest.map((c) => c.company.companyNumber)).toContain(companyNumber);\n    }\n  });\n\n  it(\"beside another company's name, only that name matches\", () => {\n    const r = search(\"Vasundhra Chemicals U16488TG1997PTC100686\");\n    expect(new Set(r.matches.map((m) => m.company.name))).toEqual(new Set([\"Vasundhra Chemicals Private Limited\"]));\n  });\n\n  it(\"says when a filter hides the suggestion\", () => {\n    expect(search(\"U16488TG1997PTC100686\", { state: \"Delhi\" })).toMatchObject({ closest: [], hiddenByFilters: 1 });\n  });\n\n  it.each([\"U16488-TG-1997-PTC-100685\", \"U16488–TG–1997–PTC–100685\", \"U16488/TG/1997/PTC/100685\"])(\n    \"%s: right, however it is separated\",\n    (q) => {\n      const { matches } = search(q);\n      expect(matches.map((m) => [m.company.companyNumber, m.reason.type])).toEqual([[CIN, \"exact_number\"]]);\n    },\n  );\n});\n\ndescribe(\"did you mean\", () => {\n  it.each([\n    [\"Kaveriya Traders\", \"Kaveriya Trading\"],\n    [\"Kaveria Traders Pvt Ltd\", \"Kaveriya Trading\"],\n    [\"Kaveriya Traders, Delhi\", \"Kaveriya Trading\"],\n    [\"Kaveriya Airlines\", null],\n    [\"Shree Ganesh Traders\", null],\n    [\"Zomato\", null],\n  ])(\"%s: %s\", (q, expected) => {\n    const r = search(q);\n    expect(r).toMatchObject({ status: \"no_match\", matches: [], didYouMean: expected });\n    if (expected) expect(search(expected).status).toBe(\"ok\");\n  });\n\n  it(\"is not offered when something matches\", () => {\n    expect(search(\"Kaveriya Trading\").didYouMean).toBeNull();\n  });\n});\n\ndescribe(\"which office is left out\", () => {\n  it.each([\n    \"Manthan Logistics, Telangana branch\",\n    \"Manthan Logistics Telangana branch office\",\n    \"Manthan Logistics head office, Telangana\",\n    \"Manthan Logistics Regd. Office Telangana\",\n    \"Manthan Logistics, TG branch\",\n  ])(\"%s\", (q) => {\n    const r = search(q);\n    expect(r.stateInText?.state).toBe(\"Telangana\");\n    expect(r.matches[0]!.company.state).toBe(\"Telangana\");\n    expect(r.matches.map((m) => m.company)).toEqual(search(\"Manthan Logistics Telangana\").matches.map((m) => m.company));\n    expect(r.ignoredWords.length).toBeGreaterThan(0);\n  });\n\n  it.each([\"branch\", \"head office\"])(\"%s alone finds nothing\", (q) => {\n    expect(search(q).matches).toEqual([]);\n  });\n});\n''')\nEOF\nF=$(ls tests/*.test.ts | awk 'NR%2'); G=$(ls tests/*.test.ts | awk 'NR%2==0')\n(npx vitest run $F 2>&1 | grep -E \"×|Error:|Tests|^[-+] |❯ tests\" | head -60) & (npx vitest run $G 2>&1 | grep -E \"×|Error:|Tests|^[-+] |❯ tests\" | head -60) & (npx tsc --noEmit | head; echo tsc done) & (npm run -s quality > \"C:/Users/polsu/AppData/Local/Temp/claude/s/335975216670/scratchpad/q.txt\" 2>&1; head -32 \"C:/Users/polsu/AppData/Local/Temp/claude/s/335975216670/scratchpad/q.txt\"; tail -12 \"C:/Users/polsu/AppData/Local/Temp/claude/s/335975216670/scratchpad/q.txt\") & wait",
  "description": "Update tests and run halves of the suite, typecheck and quality report in parallel"
}
```

## Claude used a tool: Bash

_2026-12-31T17:28:12.072Z_

```json
{
  "command": "cd \"/d/File Share/ai-chats\"; A=2026-12-30-19-50*.md; for l in 1090 3138 9291 16013 18465; do echo \"######## $l\"; sed -n \"$l,$((l+55))p\" $A | cut -c1-900 | awk 'NR>1 && /^## Claude/{exit}{print}'; done",
  "description": "Read five correction messages in full"
}
```

## Claude used a tool: Bash

_2026-12-31T17:28:13.096Z_

```json
{
  "command": "cd \"/d/File Share\"; git log --reverse --format='%h %ad %s' --date=format:'%d %H:%M' | cat; cat quality/after.txt | head -20; grep -n \"hand-written\\|17\\b\" ARCHITECTURE.md | head",
  "description": "List commits to match against the chat moments"
}
```

## Tool result

_2026-12-31T17:28:44.545Z_

```
tsc done
      Tests  148 passed (148)
 ❯ tests/suggestions.test.ts (26 tests | 1 failed) 10506ms
     × no company's number with its last digit changed matches anything 9450ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
TestTimeoutError: Test timed out in 5000ms.
 ❯ tests/suggestions.test.ts:24:3
      Tests  1 failed | 434 passed (435)

HAND-WRITTEN (17)
type              right one first     right one in top 5  wrong one shown
exact name        -                   -                   -
old name          -                   -                   -
company number    -                   -                   -
typo              8/8 100.0%          8/8 100.0%          0/8 0.0%
extra words       2/2 100.0%          2/2 100.0%          0/2 0.0%
state words       5/5 100.0%          5/5 100.0%          0/5 0.0%
identical names   1/1 100.0%          1/1 100.0%          0/1 0.0%
no-match          1/1 100.0%          1/1 100.0%          0/1 0.0%
all               17/17 100.0%        17/17 100.0%        0/17 0.0%

GENERATED (2244)
type              right one first     right one in top 5  wrong one shown
exact name        200/200 100.0%      200/200 100.0%      0/200 0.0%
old name          23/23 100.0%        23/23 100.0%        0/23 0.0%
company number    300/400 75.0%       300/400 75.0%       0/400 0.0%
typo              400/400 100.0%      400/400 100.0%      0/400 0.0%
extra words       500/500 100.0%      500/500 100.0%      0/500 0.0%
state words       400/400 100.0%      400/400 100.0%      0/400 0.0%
identical names   257/257 100.0%      257/257 100.0%      0/257 0.0%
no-match          64/64 100.0%        64/64 100.0%        0/64 0.0%
all               2144/2244 95.5%     2144/2244 95.5%     0/2244 0.0%

"Right" needs every right company on the first page, so identical names count only when all are shown.
For no-match, "right" means nothing was shown.

FAILURES (100 of 2261)

medium | number with one wrong digit | 100 of 100 failed
  U63241UP2023PTC600000  ->  nothing found
  Added distinguishing token            6/6 100.0%
  Phonetic spelling                     13/13 100.0%
  Bracket removal + suffix abbreviation 1/1 100.0%
  Punctuation variation                 1/1 100.0%
  Expanded sector token                 1/1 100.0%
  Query truncation                      1/1 100.0%
  Changed legal suffix                  1/1 100.0%
  Semantic expansion                    1/1 100.0%
  Query shortening                      1/1 100.0%
  Q066 passed through "Closest names"

AI-WRITTEN FAILURES (0 of 69)
```

## Tool result

_2026-12-31T17:28:45.527Z_

```
######## 1090
## User

_2026-12-30T20:33:45.491Z_



<pasted_content id="81e8">
Good work. Keep decisions 1, 2, 3 and 5 as they are.

Change decision 4. "Kaveriya Traders" should not be a dead end. Show the Kaveriya Trading companies under "Closest names", clearly marked as not a match. Do this only when the distinctive first word fits, so "Zomato Trading" still finds nothing.

Your 2,400 typos were random letters. Real people make different mistakes, so add tests for these and show me what each one returns before you fix anything:
- "Vasundhara Chemicals" (common spelling)
- "Kaveriya Infrastructure" (long form of Infra)
- "Falcon Logistics" (shorter brand word)
- "Sahyadriya Health Care" (split word)
- "Logistics Manthan" (wrong order)
- "Yashodeep Healthcare India" (must also find the "(India)" version)

Then build steps 2 and 3: the search API and the results page, phone first, with state and status filters.
- Each result shows number, state, year, status and capital.
- Say "5 companies have this exact name" when names repeat.
- Say "No exact match, showing close spellings" for typos.
- Say when a filter is hiding matches.
- Handle empty, very long and no-match searches, and API errors.

Commit after each step. Run all tests, give me the local link, then stop so I can try it on my phone and laptop.
</pasted_content id="81e8">


######## 3138
## User

_2026-12-30T21:13:06.010Z_



<pasted_content id="81e8">
Pasted CINs fail. CIN: U16488TG1997PTC100685 says "No company matches", although that company exists. A name plus a CIN fails too. Pull the CIN out of the text, and warn if the name doesn't match it.
Filters do nothing when the search box is empty. Choosing "Karnataka" alone shows no companies. List the filtered companies instead.
Extra words break the search. Manthan Logistics Telangana, Pvt. Lmt and prvt ltd show "No company matches" with suggestions below. The Manthan Logistics shows no suggestions at all.
The home page looks plain. Presentation and design are worth 25 points together, so add a simple header and a line like "600 companies, 10 states".
</pasted_content id="81e8">


######## 9291
## User

_2026-12-30T22:04:04.150Z_



<pasted_content id="81e8">
Approved. Save the current report as the "before" numbers, then make three fixes, one commit each:

1. Ignore "in" only right before a state. "Chandika Textiles in Uttar Pradesh" must show Chandika Textiles Private Limited (2023) first, then Chandika Textiles India (2022). Your report accepted a wrong result here, so tighten that expected answer too. "Aarohan Steels in Delhi" must not say spelling correction.
2. Treat "companies" like "company". "textile companies in Kerala" shows the 5 Textiles companies there first.
3. A year at the end puts companies registered that year first and keeps the rest below, with a message. "Yashodeep Agro 1985" shows the Delhi 1985 company first. If no company matches the year, as in "Yashodeep Agro 1990", show them all and say so. A company number or part of one must not be read as a year.

Leave "branch" as it is and list it as a known limit.

Rerun all tests and the report. Show before and after side by side, and anything that got worse. Then stop. I'll add the remaining 23 searches myself.
</pasted_content id="81e8">


######## 16013
## User

_2026-12-31T07:29:17.561Z_



<pasted_content id="81e8">
I found a bug on the live site. "vasundra elect" correctly finds the 3 Vasundhra Electricals companies, but "vasundraelect" (no space) says no company matches.

First show me what these return now, before fixing anything:
- "vasundhraelectricals", "vasundraelect"
- "manthanlogistics", "manthanlogistic", "mantanlogistics"
- "everlinefoods" (an old name)
- "kaveriyatradingpvtltd"
- "yashodeepagro delhi"
- "zomatotrading", "zomatofoods"

Then fix it: only when the normal search finds nothing, try splitting a long word into two or more words and search again. Every part must fit a real word in the list, allowing for small typos or an unfinished last word.

Rules:
- "zomatotrading" and "zomatofoods" must still find nothing.
- Show it as "Showing results for ...", the same as other corrections, never as an exact match.
- Searches that already work must give exactly the same results. Compare old and new on the 3,259 searches, the quality report and the AI-written list.
- Check the speed hasn't got noticeably worse.

Add tests for all of these, commit on its own branch, show me before and after, and stop.
</pasted_content id="81e8">


######## 18465
## User

_2026-12-31T07:49:01.659Z_



<pasted_content id="81e8">
Also:
- Don't merge yet.
- Fix "vasundhraelectricals": a search with missing spaces must show the same companies, in the same order, as the one with correct spaces. It should show all 3, and "manthanlogistics" should show all 7. You may change results for joined-word searches only. List every one that changes.
- Use full state names only, never two-letter codes, when splitting.
- "manthan logisticspvtltd" gives the same results as "manthan logistics pvt ltd".
- If any part takes more than 30 minutes, leave it out and list it as a known limit.
Then run all tests, show me the table and stop.
</pasted_content id="81e8">
```

## Tool result

_2026-12-31T17:28:46.009Z_

```
37d4031 31 02:05 Step 1: CSV validation, search module and tests
bef3dcc 31 02:06 Suggest closest names, match long form of Infra, test realistic typing
bc9e97e 31 02:08 Step 2: search API with input validation and safe errors
a6f55c1 31 02:11 Step 3: results page with state and status filters
b609f69 31 02:22 Company pages, back to results, not-found pages, closest names limited to 5
d4b666e 31 02:26 README, architecture page and pinned Node version
4460ff6 31 02:48 Read company numbers in pasted text, list by filter alone, tolerate extra words
4d2ae6d 31 02:50 Header, home page with examples and states, notes on how text was read
c787810 31 02:54 Typed state ranks first, state conflicts and old names with a number explained, simpler home page
f9533e4 31 03:09 Search fixes: cut-off numbers, fairer name checks, extra words
13b89f1 31 03:20 Say what a misspelt search was corrected to
48242f0 31 03:28 Read a state typed first as a state, when nothing else matches
9f47146 31 03:30 Stop expecting "Delhi Foods" to find nothing
e23a9c7 31 03:31 List hand-written searches and their expected companies
702fc66 31 03:32 Add a search quality report
d43fdca 31 03:36 Save the quality report from before the three fixes
5307782 31 03:36 Ignore "in" right before a state
23febb6 31 03:37 Treat "companies" as an extra word, like "company"
fe131aa 31 03:40 Put companies from a year typed after the name first
fc80235 31 11:46 Ignore "in" right before a year at the end
ef5a565 31 11:58 Measure the search at 600 to 100,000 companies
58d98e9 31 12:15 Add 69 AI-written searches to the quality report as their own group
6ec3f29 31 12:28 Redesign the results page as a register sheet
d930cc8 31 12:30 Redesign the home page around the search box
06eb504 31 12:32 Redesign the company page to put status next to the name
8d1fc8c 31 12:36 Give the no-match, filter and error messages one clear box
f53fee3 31 12:41 Keep everything on screen when a phone's text is set to 200%
0415bb4 31 12:48 Merge the stronger search and the new design
ab6e2c5 31 13:16 Split words typed without a space when nothing else matches
293bf91 31 13:28 Make joined words find the same companies as spaced ones
87f7781 31 13:31 Keep the joined-word test short so it cannot slow the others
b119f8a 31 13:39 Read a state or year that is only missing a space beside it
9cf8662 31 13:40 Reword the note about old names in corrected results
d979f1f 31 13:44 List companies by their first letter when one letter is typed
6e7aed1 31 13:46 Merge joined words, single letters and clearer messages
47721b7 31 13:54 Make the search area deep blue and add a fourth example
7c32895 31 13:56 Give the no-match page something to tap
302572e 31 14:00 Explain the status on the company page and drop repeated details
10c56e8 31 14:05 Merge the final look: blue search area, no-match and company pages
1f268fb 31 14:36 Add a short opening to the home page
1bdfedb 31 14:55 Add a placeholder and rounder corners
140a580 31 15:03 Show a tick after copying a number or link
dcb6778 31 15:03 Merge branch 'opening': opening, rounder corners and copy feedback
91df8cf 31 15:25 Shorten the README and bring ARCHITECTURE.md up to date
502c87a 31 15:37 Give the home page the light theme
127302b 31 15:37 Match the opening to the light theme
20b11a5 31 15:37 Mark the matched words in the results
c741b6d 31 15:39 Give the browse page the light theme
620c619 31 15:39 Give the company page the light theme
0980bdf 31 15:39 Give the not found pages the light theme
2b15012 31 15:56 Keep rows readable with very large text on a phone
087bee9 31 15:57 Sort the companies only once for the home page
25c8e8e 31 16:18 Add a day and night button
548f0be 31 16:41 Correct a badly misspelt first word when nothing else is found
4d38690 31 16:44 Describe the two-step search and update the known limits
d7daeb6 31 16:45 Make the known limit about corrected names exact
8366ac8 31 17:19 Give every page the final design
d0151b2 31 17:25 Ignore India straight after a state
00d7a3f 31 17:26 Read New Delhi as Delhi
8c27c6a 31 17:28 Accept prv, lts, pvtl td and messers
2c822f4 31 17:28 Let people pick a state when companies share a name
a003a6c 31 17:29 Correct a first word spelled the way it sounds
c66aa96 31 17:30 Copy a company number from any list
c4fe069 31 17:31 Explain how the search works in a help panel
6cb646c 31 17:33 Add a way back to the home page above the results
a68b544 31 17:33 Show the same companies for a corrected name as for the right spelling
1895057 31 17:33 List the remaining search problems in the known limits
29d7d62 31 17:43 Make the search bar glow, more so when it is selected
3fb2942 31 18:07 Keep company numbers at 16px on small phones
bfa264c 31 18:26 Check every push and pull request on GitHub
0fb9ffb 31 18:28 Send basic security headers with every page
bd092b4 31 18:32 Show a picture made for dark mode
6b9f5ec 31 18:33 Drop the light that ran around the search bar
318e3b4 31 18:35 Save companies on this device
4d34c25 31 18:40 Measure the search again at every size
8386123 31 18:41 Bring the architecture document up to date
fb1eef2 31 18:46 Fill the bookmark when a company is saved
d647c62 31 18:51 Underline the details that differ
3c9cc80 31 19:03 Add saved companies and the size limit to the README
8e8588f 31 19:14 Record the main decisions and what was rejected
2e4f0ec 31 22:53 Add the AI chats
b24e38f 31 22:55 Keep the AI chats out of the stylesheet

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
71:| Hand-written (17) | 12 (70.5%) | 16 (94.1%) |
79:**How much to trust this.** The generated searches are made from the same list and test what I thought of, so 100% there does not mean real people always succeed. The hand-written ones are better evidence, but there are only 17. A third group of 69 searches was written by an AI. They all pass, and are counted apart because no real person typed them.
93:| 20,000 | 593 ms | 17 MB | 99 MB | 22 ms | 664 ms | 837 ms |
```

## Claude (thinking)

_2026-12-31T17:28:54.935Z_

The quality report flagged that its "one wrong digit" group still expects a match, so that expected answer needs to change under your new rule. I'm checking that group and the surrounding AI responses next.



## Claude used a tool: Bash

_2026-12-31T17:28:55.438Z_

```json
{
  "command": "cd \"/d/File Share\"; grep -n -B4 -A14 \"one wrong digit\" quality/generated.ts; sed -n 1,40p quality/expected.ts; grep -n \"wrong digit\" -r quality/*.txt ARCHITECTURE.md | head; sed -n 25,60p tests/quality-fixes.test.ts",
  "description": "Read how the report defines wrong-digit searches"
}
```

## Claude used a tool: Bash

_2026-12-31T17:28:57.685Z_

```json
{
  "command": "cd \"/d/File Share/ai-chats\"; A=$(ls 2026-12-30*.md); pr(){ awk -v a=$1 -v b=$2 'NR>=a&&NR<=b' \"$A\" | cut -c1-1100; }; lastclaude(){ n=$(awk -v m=$1 'NR<m && /^## Claude$/{x=NR} END{print x}' \"$A\"); echo \"######## reply at $n before $1\"; pr $n $(($1-1)) | head -${2:-45}; }; lastclaude 1084 40; lastclaude 9291 60; lastclaude 18459 50; lastclaude 18932 40; sed -n 18932,18965p \"$A\" | cut -c1-900; lastclaude 19923 45",
  "description": "Read the AI replies just before each correction"
}
```

## Claude used a tool: Bash

_2026-12-31T17:29:00.239Z_

```json
{
  "command": "cd \"/d/File Share\"; gh api repos/Sudarshan357/company-search --jq '[.default_branch,.visibility]'; gh api repos/Sudarshan357/company-search/commits/main/status --jq '.statuses[]|[.context,.state,.target_url]|@tsv'; gh auth status 2>&1 | grep -i \"logged in\"; git ls-remote origin extras main; ls \"$USERPROFILE/.claude/projects/\" | head -20; find . -name \"*.mjs\" -path \"*scratch*\" -not -path \"./node_modules/*\" | head; ls \"C:/Users/polsu/AppData/Local/Temp/claude/s/\" ; ls \"C:/Users/polsu/AppData/Local/Temp/claude/s/175004080492/scratchpad\" 2>/dev/null | grep -E \"\\.(mjs|js|ts|py)$\" | head -30",
  "description": "Check deployment status, remote branches and earlier screenshot scripts"
}
```

## Tool result

_2026-12-31T17:29:01.655Z_

```
88-  }));
89-  rule("number cut short by two", "company number", "medium", companies, ({ companyNumber: n }) => ({
90-    query: n.slice(0, -2), right: byNumber(n.slice(0, -2)),
91-  }));
92:  rule("number with one wrong digit", "company number", "medium", companies, (c, seed) => {
93-    const at = 15 + (seed % 6);
94-    const wrong = (Number(c.companyNumber[at]) + 5) % 10;
95-    return { query: c.companyNumber.slice(0, at) + wrong + c.companyNumber.slice(at + 1), right: [c] };
96-  });
97-
98-  const misspell = (edit: (words: string[], seed: number) => string[]) =>
99-    ([base, right]: [string, Company[]], seed: number) => ({ query: edit(base.split(" "), seed).join(" "), right, base });
100-  rule("a letter missing in the first word", "typo", "high", bases,
101-    misspell(([first, ...rest], seed) => [dropLetter(first!, seed), ...rest]));
102-  rule("two letters swapped in the first word", "typo", "medium", bases,
103-    misspell(([first, ...rest], seed) => [swapLetters(first!, seed), ...rest]));
104-  rule("a letter missing in the second word", "typo", "medium", bases.filter(([base]) => base.split(" ")[1]!.length > 4),
105-    misspell(([first, second, ...rest], seed) => [first!, dropLetter(second!, seed), ...rest]));
106-  rule("a letter missing in both words", "typo", "low", bases.filter(([base]) => base.split(" ")[1]!.length > 4),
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

  it("finds Foods in Delhi", () => {
    expect(top("Foods in Delhi", 1)).toEqual(["Aarohan Foods Private Limited, Delhi 2003"]);
  });

  it("is not a spelling correction", () => {
    const r = respond("Aarohan Steels in Delhi");
    expect(r.matches[0]!.reason.type).toBe("name_without_legal_form");
    expect(r.matches[0]!.company.state).toBe("Delhi");
    expect(noticeFor(r)?.title).not.toContain("Showing results for");
  });

  it.each([
    ["Foods in Tamil Nadu", "Foods Tamil Nadu"],
    ["Foods in TN", "Foods TN"],
    ["Foods in Karnataka", "Foods Karnataka"],
    ["in Delhi", "Delhi"],
  ])("%s gives the same answer as %s", (withIn, without) => {
    const plain = search(without);
    expect(search(withIn).matches).toEqual(plain.matches);
    expect(search(withIn).stateInText).toEqual(plain.stateInText);
  });

  it("still means the start of India anywhere else", () => {
    const { matches } = search("Chandika Textiles in");
    expect(matches.map((m) => m.company.name)).toEqual(Array(2).fill("Chandika Textiles India Private Limited"));
    expect(search("in Zomato Delhi").matches).toEqual([]);
  });
});

describe('"companies" is an extra word, like "company"', () => {
  it("textile companies in Kerala: the 5 Textiles companies there come first", () => {
    const r = search("textile companies in Kerala");
    expect(r.matches.slice(0, 5).map((m) => [m.company.state, m.reason.field])).toEqual(
      Array(5).fill(["Kerala", "name"]),
    );
```

## Tool result

_2026-12-31T17:29:03.080Z_

````
######## reply at 1053 before 1084
## Claude

_2026-12-30T20:32:45.893Z_

Step 1 is done: CSV validation, the search module and the tests. **All 57 tests pass**, including every case on your list, and the type-check is clean. I've stopped there, so there's no API or page yet.

## Your examples
Both are correct:
- **Vasundhra Chemicals Private Limited** is 5 different companies.
- **Udayan Healthcare Limited** is the current name of 2 companies (Delhi and Uttar Pradesh) and the old name of Vasundhra Packaging Limited (Maharashtra).

## What I built
- **[parse-csv.ts](src/lib/companies/parse-csv.ts)** checks every row, including that the state, year and legal form agree with the company number. All 600 rows pass. A bad row stops the data build and gives its line number.
- **[src/lib/search/](src/lib/search/index.ts)** is separate from any API. Each match returns its reason, such as "Formerly Everline Foods Pvt Ltd", and how many companies share that exact name.
- **[tests/](tests/search.test.ts)** has your cases plus extras, such as finding every company by number and every old name.

## What went wrong
- **A real bug:** "chandik ago" also returned Chandika Electricals, because the rule for split words ("blue peak") effectively dropped a word. I fixed it and added tests.
- **A mistake in my test:** I used "everlin" as a typo, but it's just the start of "Everline", so I corrected the test.

After the fix, I tried 2,400 names with random typos in one or both words. The right company was always found, and no wrong one was shown.

## Decisions for you
1. **Should an exact old name rank above a partial current name?** Your ranking says yes, but you also said old names go below current names. I followed the ranking, so "Rangoliya Steels Private Limited" shows three "Formerly" companies above Rangoliya Steels India. Within the same match type, current names come first.
2. **Are close spellings OK for real but different words?** "Chandra Textiles" shows Chandika Textiles, labelled "Close spelling". Being stricter would also miss real typos. I'd keep it and have the page say "No exact match, showing close spellings".
3. **Is "India" part of the name?** I assumed yes, so "Yashodeep Agro India" is a partial match for "Yashodeep Agro", not the same name.
4. **Is one wrong word enough for no match?** "Kaveriya Traders" finds nothing, but the search reports "traders" as the unknown word, so the page can suggest trying "Kaveriya".
5. **Is a near-miss company number OK?** One or two wrong characters still finds the company, labelled "not an exact match". The closest two numbers in the file differ by 5 characters, so it can't confuse two listed companies.

I'd keep all five as they are. Tell me what to change, or say go and I'll start step 2, the search API.

######## reply at 9237 before 9291
## Claude

_2026-12-30T22:02:44.250Z_

Part 2 is done: `npm run quality` ran 2,261 searches in about 23 seconds and found **19 failures, 5 of them among your searches**. I haven't changed the search. All 321 tests pass, including the check that "Delhi Foods" shows Aarohan Foods first.

I committed the expected answers (`e23a9c7`) before running any searches, though I'd already seen "Foods in Delhi" do badly in Part 1. Nothing is pushed, and `main` is untouched.

## Results
| Type | Your list: right first | Your list: in top 5 | Generated: right first and in top 5 |
|---|---|---|---|
| Exact name | none yet | none yet | 200/200 |
| Old name | none yet | none yet | 23/23 |
| Company number | none yet | none yet | 400/400 |
| Typo | 8/8 | 8/8 | 400/400 |
| Extra words | 1/2 | 2/2 | 500/500 |
| State words | **1/5** | **2/5** | 386/400 |
| Identical names | 1/1 | 1/1 | 257/257 |
| No-match | 1/1 | 1/1 | 64/64 |
| **All** | **12/17 (70%)** | **14/17 (82%)** | **2230/2244 (99.3%)** |

No search showed a wrong company, but that flatters it. "Chandika Textiles in Uttar Pradesh" shows only the two Chandika Textiles *India* companies, and the report counts those as acceptable.

Your list is the better guide, because the generated searches only cover patterns I thought of.

## All 19 failures, most likely first
The order is my judgement, not usage data.

| # | Search | What happens | Fix? |
|---|---|---|---|
| 1 | Foods in Delhi | Aarohan Foods in Delhi is missing | **Yes** |
| 2–15 | 14 generated "[name] in [state]" searches, listed below | The right company is missing | **Yes**, same cause |
| 16 | textile companies in Kerala | Nothing found | **Yes** |
| 17 | Yashodeep Agro 1985 | The 1985 company is second | **Yes** |
| 18 | Yashodeep Agro Delhi 2015 | The 2015 company is second | **Yes**, same fix as 17 |
| 19 | Manthan Logistics, Telangana branch | Nothing found, only "closest names" | **Leave** |

**The 14 generated searches:**
- **Uttar Pradesh:** Chandika Textiles, Sahyadriya Trading, Aarohan Logistics, Harbourly Textiles
- **Tamil Nadu:** Rangoliya Healthcare, Zephyrus Electricals, Indrayani Agro, Falconry Trading, Quillon Steels
- **Delhi:** Lotusfield Textiles, Parvatiya Healthcare, Girnar Textiles
- **West Bengal:** Parvatiya Agro, Yashodeep Foods

## Why I'd fix or leave them
- **"in" before a state (1–15): fix first.** "in" is read as the start of "India", so the right company disappears without warning. It should be ignored only right before a state. "Aarohan Steels in Delhi" passes the report, but the page wrongly calls it a spelling correction; the same fix should cover that.
- **"companies" (16): fix.** "company" is already ignored, but "companies" isn't. This search also needs the "in" fix.
- **Year (17, 18): fix.** The year is ignored, though it's what tells identical names apart. I'd list companies from that year first and keep the rest below, as with states. This changes the ranking, so it needs your approval.
- **"branch" (19): leave.** It's less common, and the page already suggests the 7 Manthan Logistics companies. Ignoring more words also raises the risk of dropping part of a real name.

## Your list is short of 40
`quality/hand-written.txt` has **17 of the 40** searches: your 14 plus 3 examples. The 23 still to add should include exact names, old names and company numbers, which have none yet. The format is explained at the top of the file, and `npm run quality -- --check` checks your answers against the CSV without searching.

I've stopped here, before any fixes or Part 3.

######## reply at 18421 before 18459
## Claude

_2026-12-31T07:46:12.834Z_

The bug is fixed: "vasundraelect" now finds the 3 Vasundhra Electricals companies. The fix is committed on its own branch, `joined-words` (`ab6e2c5`). It isn't pushed or merged, so the live site still has the bug.

## Before and after

| Search | Before (live site) | After |
|---|---|---|
| vasundraelect | **nothing** | **3**, Showing results for "Vasundhra Electricals" |
| kaveriyatradingpvtltd | **nothing** | **6**, Showing results for "Kaveriya Trading Private Limited" |
| vasundhraelectricals | 1 | same |
| manthanlogistics, manthanlogistic, mantanlogistics | 6 each | same |
| everlinefoods (old name) | 1, Quillon Agro India | same |
| yashodeepagro delhi | 5, Delhi first | same |
| zomatotrading, zomatofoods | nothing | nothing |

Screenshots of "vasundraelect": phone [before](screenshots/before/phone-6-vasundraelect.png) and [after](screenshots/after/phone-6-vasundraelect.png), laptop [before](screenshots/before/laptop-6-vasundraelect.png) and [after](screenshots/after/laptop-6-vasundraelect.png).

## How it works
It only runs when the normal search finds nothing. Every part must be a real word from the list, and all the parts must be in the same company name. I tightened two things after testing invented names:
- **An unfinished last word needs at least 4 letters.** With 3, "infrastar" found Tarangini Infra.
- **A part can't be read as a state.** "jaldharamanthan" had been read as "Jaldha" in Rajasthan.

## Checks
- **Old and new compared:** no differences in the 3,259 searches, or in the 2,330 from the quality report, your hand-written list and the AI-written list.
- **Tests:** all 393 pass, 32 of them new, and so do all 462 browser checks.
- **Speed:** typical searches are unchanged at about 3 ms, and searches that find nothing went from 10.5 to 10.8 ms. The fixed searches take about 12 ms, and the worst I could construct about 44 ms.

## Worth knowing
- **"vasundhraelectricals" shows only 1 company, while "vasundraelect" shows 3.** The full spelling already worked and misses the two "Vasundhra Electricals India" companies. I left it because you asked for working searches to stay exactly the same.
- **Unknown names close to a real one can still match.** "kaveripackaging" shows Kaveriya Packaging and "foodsblue" shows Bluepeak Foods, always as "Showing results for ...". Typing them with a space already finds the same companies.

I'd fix the first one too, because hiding two similar companies is what this search is meant to avoid. It would change the results of some searches that work today.

Do you want me to merge `joined-words` into `main` and push it now, and leave "vasundhraelectricals" as it is?

######## reply at 18894 before 18932
## Claude

_2026-12-31T08:01:49.680Z_

A search with missing spaces now shows the same companies, in the same order, as the spaced version. It's committed on `joined-words`, and nothing is merged or pushed.

| Search | Live now | On this branch | Same as with spaces |
|---|---|---|---|
| vasundhraelectricals | 1 | **3** | yes |
| vasundraelect | 0 | **3** | yes |
| manthanlogistics, manthanlogistic, mantanlogistics | 6 | **7** | yes |
| manthan logisticspvtltd | 0 | **7** | yes |
| kaveriyatradingpvtltd | 0 | **6** | yes |
| yashodeepagro delhi | 5 | **7** | yes |
| everlinefoods (old name) | 1 | 1 | yes |
| manthanlogisticstelangana | 0 | **7**, Telangana first | yes |
| foodsindelhi | 0 | **49**, Delhi first | yes |
| zomatotrading, zomatofoods | 0 | 0 | yes |

## What changes
- **Every changed name:** I typed all 394 names in the list, today's and old, without spaces. 121 now show more companies, and none lost a company. They are all listed in [joined-words-changes.txt](quality/joined-words-changes.txt).
- **Variations change too:** the same names joined with a typo, an unfinished last word, "pvtltd", a state or a year also change. I tested 11 patterns on those names, about 4,000 searches, and every one matched its spaced version. That file lists only the plain joined names.
- **Your other searches:** no differences in the 3,259 searches, the quality report or the AI-written list.
- **States:** only full, correctly spelled state names are split off. "manthanlogisticstg" isn't read as Telangana; "logisticstg" is treated as a typo of "logistics".

## Checks
- **Tests:** all 410 pass, four runs in a row. An older test timed out at first because one of my new tests was too heavy, so I shortened mine and left the old one alone.
- **Browser checks:** all 462 pass. One timed out while everything ran at once, then passed on a rerun.
- **Speed:** normal searches are unchanged. Joined ones take about 12 ms, up from about 5.

## Known limits
Nothing hit your 30-minute limit. These remain:
- An unfinished last word needs 4 letters: "vasundraele" finds nothing, while "vasundraelec" works.
- A misspelt state joined to a name isn't recognised.
- Unknown names close to a real one still match, such as "kaveripackaging" showing Kaveriya Packaging. The spaced version does the same.

I've stopped here. The live site keeps the bug until this branch is merged into `main` and deployed, so tell me when you want that done.

## User

_2026-12-31T08:06:24.512Z_



<pasted_content id="81e8">
Good. Your table doesn't mention some things I asked for. Show me the result now, and the result with correct spacing or spelling, for:
- "fods indelhi", "textiles inkerala", "steelsgujarat"
- "yashodeep agro1985", "yashodeepagro delhi2015"
- "man than logistics"
- "foods in dehli", "textiles karnatka", "steels gujrat"
- "zomato indelhi" (must find nothing)
Also tell me whether you changed "For some of these, it is an old name" to "Some of these companies used this name before."

Fix the ones that fail, commit, and show me the table. If a misspelt state is risky to fix, tell me why and list it as a known limit.

Then replace the "too short or too common" message for a single letter:
- One letter lists companies whose current name starts with it, A to Z, in the normal results list. Heading: "20 companies start with C".
- Capital and small letters give the same result. State and status filters and "Show more" work as usual.
- X has no companies, so say: "No company name starts with X. Keep typing or try another letter."
- For only common words, such as "the" or "private limited", say: "Add the company's own name to search."
- Two or more letters work exactly as they do now.
Check: C shows 20, V shows 31, N shows 15, X shows none. Also try one number, one symbol and a space.

Commit that separately, run all tests, show me and stop.
</pasted_content id="81e8">


## Claude used a tool: Bash

_2026-12-31T08:06:36.175Z_

```json
######## reply at 19874 before 19923
## Claude

_2026-12-31T08:15:00.608Z_

Three of your ten searches failed. All ten now give the right result, and typing one letter lists the companies that start with it. Everything is committed on `joined-words`; nothing is merged or pushed.

## The ten searches

| Search | Before this fix | Now | Correct version | Same companies and order |
|---|---|---|---|---|
| fods indelhi | **0** | **49**, Delhi first | foods in delhi: 49 | yes |
| textiles inkerala | 64, Kerala first | 64 | textiles in kerala: 64 | yes |
| steelsgujarat | 68, Gujarat first | 68 | steels gujarat: 68 | yes |
| yashodeep agro1985 | **0** | **7**, 1985 first | yashodeep agro 1985: 7 | yes |
| yashodeepagro delhi2015 | **0** | **7**, Delhi and 2015 first | yashodeep agro delhi 2015: 7 | yes |
| man than logistics | 7 | 7 | manthan logistics: 7 | yes |
| foods in dehli | 49, Delhi first | 49 | foods in delhi: 49 | yes |
| textiles karnatka | 64, Karnataka first | 64 | textiles karnataka: 64 | yes |
| steels gujrat | 68, Gujarat first | 68 | steels gujarat: 68 | yes |
| zomato indelhi | 0 | 0 | zomato in delhi: 0 | yes |

**Old-name wording:** no, I hadn't changed it. It now says "Some of these companies used this name before." Two older tests quoted the old sentence, so I updated that sentence in them and nothing else.

**Known limit:** a misspelt state works as its own word ("foods in dehli"), but not joined to a name ("foodsdehli"). I left that out because it's risky: when I allowed it earlier, "jaldharamanthan" was read as "Jaldha" in Rajasthan and showed 24 unrelated companies.

## One letter

| Typed | Result |
|---|---|
| C or c | "20 companies start with C" |
| V | "31 companies start with V", 20 shown, then "Show more" |
| N | "15 companies start with N" |
| X | "No company name starts with X. Keep typing or try another letter." |
| the, private limited | "Add the company's own name to search." |
| 5 | The same message as "the" |
| & | "Type a name in English letters, or a company number." (unchanged) |
| a space | The home page (unchanged) |

With a filter on, the heading counts only the companies shown, and a note says how many the filter is hiding.

Screenshots: C on [phone](screenshots/after/phone-7-letter-C.png) and [laptop](screenshots/after/laptop-7-letter-C.png), X on [phone](screenshots/after/phone-7-letter-X.png) and [laptop](screenshots/after/laptop-7-letter-X.png), "the" on [phone](screenshots/after/phone-7-letter-the.png) and [laptop](screenshots/after/laptop-7-letter-the.png).

## Checks
- **Tests:** all 439 pass.
- **Browser checks:** all 462 earlier ones pass, plus 96 new ones for single letters at 360, 390, 768 and 1440px.
````

## Tool result

_2026-12-31T17:29:08.575Z_

```
["main","public"]
Vercel	success	https://vercel.com/polsudarshan3657-3818s-projects/company-search/AHKjmFuVreyfwQokC5ax32xSjSak
  ✓ Logged in to github.com account Sudarshan357 (keyring)
  ✓ Logged in to github.com account [personal details removed] (keyring)
b24e38f459e015f1f0c442525739b114c8a06b99	refs/heads/extras
c227ef8f9eb0d8fad6f10f9f098fd8ab500e3b2d	refs/heads/main
[personal details removed]
d--File-Share
[personal details removed]
[personal details removed]
[personal details removed]
038988348208
066130822865
123999839608
175004080492
301928836717
335975216670
370135610981
603624354352
641111201695
997281957980
ad.mjs
att.mjs
c1.mjs
cmp.mjs
copy.mjs
copy2.mjs
crash.mjs
crop.mjs
diffp.mjs
diffself.mjs
dl.mjs
drawn.mjs
e2.mjs
e3.mjs
e4.mjs
e5.mjs
e6.mjs
e7.mjs
err.mjs
export-chats.mjs
film.mjs
film2.mjs
film3.mjs
filmfade.mjs
find.mjs
fix.mjs
gap.mjs
geo.mjs
hero.mjs
hero2.mjs
```

## Claude (thinking)

_2026-12-31T17:29:15.089Z_

GitHub's `main` differs from my local `main`, so I'll check that before pushing. I'm also fixing the report's expected answer and speeding up the slow test.



## Claude used a tool: Bash

_2026-12-31T17:29:23.157Z_

```json
{
  "command": "cd \"/d/File Share\"; git fetch origin 2>&1 | tail -3; git log --oneline --graph -6 origin/main; git merge-base --is-ancestor origin/extras origin/main && echo \"extras is inside origin/main\"; git diff --stat origin/main extras | tail -3\npython - <<'EOF'\nimport io\ndef sub(path, pairs):\n    s=io.open(path,encoding='utf8',newline='').read()\n    crlf='\\r\\n' in s; s=s.replace('\\r\\n','\\n')\n    for a,b in pairs:\n        assert s.count(a)==1,(path,a[:60]); s=s.replace(a,b)\n    io.open(path,'w',encoding='utf8',newline='').write(s.replace('\\n','\\r\\n') if crlf else s)\nsub('quality/generated.ts',[('    return { query: c.companyNumber.slice(0, at) + wrong + c.companyNumber.slice(at + 1), right: [c] };','    // Nobody has this number. The close one is only suggested: see tests/suggestions.test.ts.\\n    return { query: c.companyNumber.slice(0, at) + wrong + c.companyNumber.slice(at + 1), right: [] };')])\nsub('quality/report.ts',[('For no-match, \"right\" means nothing was shown.','When nothing should match, as with an unknown company number, \"right\" means nothing was shown.')])\nsub('quality/hand-written.txt',[('\\n# Add yours below this line\\n','\\n')])\nsub('tests/suggestions.test.ts',[('  it(\"no company\\'s number with its last digit changed matches anything\", () => {','  // Every sixth company, so this stays quick.\\n  it(\"a company\\'s number with its last digit changed matches nothing\", () => {'),\n('for (const { companyNumber } of companies) {','for (const { companyNumber } of companies.filter((_, i) => i % 6 === 0)) {')])\nsub('src/lib/search/index.ts',[('''  const closeToNumber = (numbers: string[]): ClosestName[] =>\n    entries\n      .filter((e) => numbers.some((n) => matchNumber(n, e.company.companyNumber, true) === \"misspelling\"))\n      .map(({ company, sameNameCount }) => ({ company, viaOldName: false, sameNameCount }));\n''','''  const closeToNumber = (number: string): ClosestName[] =>\n    entries\n      .filter((e) => matchNumber(number, e.company.companyNumber, true) === \"misspelling\")\n      .map(({ company, sameNameCount }) => ({ company, viaOldName: false, sameNameCount }));\n'''),('closeToNumber([number])','closeToNumber(number)'),\n('      closest: closeToNumber(numbers),','      closest: found.map(({ company, sameNameCount }) => ({ company, viaOldName: false, sameNameCount })),')])\nEOF\nS=\"C:/Users/polsu/AppData/Local/Temp/claude/s/335975216670/scratchpad\"\nF=$(ls tests/*.test.ts | awk 'NR%2'); G=$(ls tests/*.test.ts | awk 'NR%2==0')\n(npx vitest run $F 2>&1 | grep -E \"×|Error:|Tests|^[-+] \" | head -40) & (npx vitest run $G 2>&1 | grep -E \"×|Error:|Tests|^[-+] \" | head -40) & (npx tsc --noEmit | head; echo tsc done) & (npm run -s quality > \"$S/q.txt\" 2>&1; sed -n 1,40p \"$S/q.txt\"; tail -4 \"$S/q.txt\") & wait; git diff src/lib/search/index.ts | head -150",
  "description": "Compare remote main, fix the report's expectation and rerun every check in parallel"
}
```

## Claude used a tool: Bash

_2026-12-31T17:29:24.828Z_

```json
{
  "command": "P=\"C:/Users/polsu/AppData/Local/Temp/claude/s/175004080492/scratchpad\"; cat \"$P/export-chats.mjs\" | head -150; ls \"$P\" | grep -iE \"shot|package|node_modules|lib\"; head -40 \"$P/e7.mjs\"; ls -la --time-order=x \"C:/Users/polsu/.claude/projects/d--File-Share/\" 2>/dev/null; ls -lat \"C:/Users/polsu/.claude/projects/d--File-Share/\" | head",
  "description": "Look at the earlier chat export and screenshot scripts"
}
```

## Tool result

_2026-12-31T17:30:09.422Z_

```
*   c227ef8 Merge branch 'extras': the AI chats
|\  
| * b24e38f Keep the AI chats out of the stylesheet
| * 2e4f0ec Add the AI chats
* | 2a65588 Merge branch 'extras': saved companies, dark picture, clearer differences and GitHub checks
|\| 
| * 8e8588f Record the main decisions and what was rejected
| * 3c9cc80 Add saved companies and the size limit to the README
extras is inside origin/main
tsc done
      Tests  148 passed (148)
      Tests  435 passed (435)

HAND-WRITTEN (17)
type              right one first     right one in top 5  wrong one shown
exact name        -                   -                   -
old name          -                   -                   -
company number    -                   -                   -
typo              8/8 100.0%          8/8 100.0%          0/8 0.0%
extra words       2/2 100.0%          2/2 100.0%          0/2 0.0%
state words       5/5 100.0%          5/5 100.0%          0/5 0.0%
identical names   1/1 100.0%          1/1 100.0%          0/1 0.0%
no-match          1/1 100.0%          1/1 100.0%          0/1 0.0%
all               17/17 100.0%        17/17 100.0%        0/17 0.0%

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
When nothing should match, as with an unknown company number, "right" means nothing was shown.

FAILURES (0 of 2261)

AI-WRITTEN (69, not written by real people, and not counted above)
A search passes only if every expected company is shown, before all others, with old names below them.
passed 69/69 100.0%
  Exact transcription                   2/2 100.0%
  Legal suffix abbreviation             21/21 100.0%
  Singular/plural variation             9/9 100.0%
  Dropped distinguishing token          7/7 100.0%
  Word split + suffix abbreviation      1/1 100.0%
  Word split                            3/3 100.0%
  Added distinguishing token            6/6 100.0%
  Query shortening                      1/1 100.0%
  Q066 passed through "Closest names"

AI-WRITTEN FAILURES (0 of 69)
diff --git a/src/lib/search/index.ts b/src/lib/search/index.ts
index 13b354b..7588d87 100644
--- a/src/lib/search/index.ts
+++ b/src/lib/search/index.ts
@@ -69,8 +69,10 @@ export type SearchStatus =
 export interface SearchResult {
   status: SearchStatus;
   matches: Match[];
-  /** Only on no_match, and only when the distinctive first word fits. */
+  /** Only on no_match, when the distinctive first word fits or the company number is close. */
   closest: ClosestName[];
+  /** On no_match: a real name whose every word is close to a typed one, as "Trading" is to "Traders". */
+  didYouMean: string | null;
   /** Set when only one letter was typed, as a capital. */
   startsWith: string | null;
   /** Matches (or closest names) that the state or status filter removed. */
@@ -176,6 +178,8 @@ interface NameSearch {
 
 interface NumberSearch {
   matches: Match[];
+  /** Companies with a number close to an unknown one. Suggestions, never matches. */
+  closest: ClosestName[];
   numberCheck: NumberCheck | null;
   stateCheck: StateCheck | null;
 }
@@ -268,7 +272,8 @@ function bestReason(q: Query, entry: Entry, allowTypos: boolean, legalGuess: Leg
   const found: [ReasonType | null, MatchedField][] = [
     [matchName(q, current, false, allowTypos, legalGuess), "name"],
     [old && matchName(q, old, true, allowTypos, legalGuess), "oldName"],
-    [matchNumber(q.number, company.companyNumber, allowTypos), "companyNumber"],
+    // A number that is only close is a suggestion, so it is never found here.
+    [matchNumber(q.number, company.companyNumber, false), "companyNumber"],
   ];
   let best: MatchReason | null = null;
   for (const [type, field] of found) {
@@ -364,6 +369,25 @@ export function createSearch(companies: readonly Company[]) {
       .map((s) => s.closest);
   }
 
+  /** The name to offer when every typed word has a related one: "Kaveriya Traders" -> "Kaveriya Trading". */
+  function findDidYouMean(q: Query, closest: ClosestName[]): string | null {
+    const typed = q.base.split(" ");
+    if (typed.length < 2) return null;
+    const names = closest.map(({ company, viaOldName }) => parseName(viaOldName ? company.oldName! : company.name));
+    const fits = names.filter(({ base }) => {
+      const words = base.split(" ");
+      return words.length === typed.length && typed.slice(1).every((t, i) => isRelatedWord(t, words[i + 1]!));
+    });
+    const bases = new Set(fits.map((n) => n.base));
+    if (bases.size !== 1) return null;
+    return [...bases][0]!.replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
+  }
+
+  const closeToNumber = (number: string): ClosestName[] =>
+    entries
+      .filter((e) => matchNumber(number, e.company.companyNumber, true) === "misspelling")
+      .map(({ company, sameNameCount }) => ({ company, viaOldName: false, sameNameCount }));
+
   const browse = (filters: Filters): Match[] =>
     entries
       .filter((e) => passes(e.company, filters))
@@ -602,6 +626,7 @@ export function createSearch(companies: readonly Company[]) {
           : null;
       const answer = (problem: NumberCheck["problem"] | null): NumberSearch => ({
         matches: certain,
+        closest: [],
         numberCheck: problem && { number, name: rest, problem },
         stateCheck,
       });
@@ -609,8 +634,11 @@ export function createSearch(companies: readonly Company[]) {
       if (!otherName) return answer("name_unconfirmed");
       return { ...answer("name_differs"), matches: withNameMatches(certain, rest, otherName) };
     }
+    // A number that is only close needs the right name beside it to count as a match.
+    const isConfirmed = found.length > 0 && hasName && nameFits;
     return {
-      matches: found.length > 0 && nameFits ? found : withNameMatches(found, rest, otherName),
+      matches: isConfirmed ? found : withNameMatches([], rest, otherName),
+      closest: found.map(({ company, sameNameCount }) => ({ company, viaOldName: false, sameNameCount })),
       numberCheck: { number, name: rest, problem: "not_found" },
       stateCheck: null,
     };
@@ -634,6 +662,7 @@ export function createSearch(companies: readonly Company[]) {
       status,
       matches: [],
       closest: [],
+      didYouMean: null,
       startsWith: null,
       hiddenByFilters: 0,
       exactNameCount: 0,
@@ -665,6 +694,12 @@ export function createSearch(companies: readonly Company[]) {
       });
     };
 
+    /** Nothing matched, so offer what is close, apart from the matches. */
+    const suggest = (all: ClosestName[], extra: Partial<SearchResult>) => {
+      const closest = all.filter((c) => passes(c.company, filters));
+      return result("no_match", { closest, hiddenByFilters: all.length - closest.length, ...extra });
+    };
+
     if (!text.trim()) {
       if (!filters.state && !filters.status) return result("empty");
       const matches = browse(filters);
@@ -678,8 +713,8 @@ export function createSearch(companies: readonly Company[]) {
 
     const { numbers, rest } = extractNumbers(text);
     if (numbers.length > 0) {
-      const { matches, numberCheck, stateCheck } = findByNumber(numbers, rest);
-      return answer(matches, { numberCheck, stateCheck });
+      const { matches, closest, numberCheck, stateCheck } = findByNumber(numbers, rest);
+      return matches.length > 0 ? answer(matches, { numberCheck, stateCheck }) : suggest(closest, { numberCheck });
     }
 
     let found = findByName(rest || text);
@@ -697,11 +732,15 @@ export function createSearch(companies: readonly Company[]) {
     if (matches.length === 0) {
       const isKnown = (typed: string) =>
         [...vocabulary].some((word) => startsOrMisspellsWord(typed, word, false));
-      const allClosest = findClosest(query);
-      const closest = allClosest.filter((c) => passes(c.company, filters));
-      return result("no_match", {
-        closest,
-        hiddenByFilters: allClosest.length - closest.length,
+      // Pieces of a company number with a slip in one: "U16488 TG 1997 PTC 10068".
+      const number = compact(rest || text);
+      const closeNumbers = closeToNumber(number);
+      if (closeNumbers.length > 0) {
+        return suggest(closeNumbers, { numberCheck: { number, name: "", problem: "not_found" } });
+      }
+      const closest = findClosest(query);
+      return suggest(closest, {
+        didYouMean: findDidYouMean(query, closest),
         unknownWords: query.base.split(" ").filter((w) => !isKnown(w)),
       });
     }
```

## Tool result

_2026-12-31T17:30:10.745Z_

```
// Copies every saved Claude Code chat of this project into Markdown, word for word.
// Usage: node export-chats.mjs <output folder>
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
const src = path.join(os.homedir(), '.claude', 'projects', 'd--File-Share');
const out = process.argv[2];
if (!out) { console.error('Give an output folder.'); process.exit(1); }
fs.mkdirSync(out, { recursive: true });
const fence = (s, lang = '') => {
  const n = Math.max(3, ...[...s.matchAll(/`+/g)].map((m) => m[0].length + 1));
  return '`'.repeat(n) + lang + '\n' + s + '\n' + '`'.repeat(n);
};
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.jsonl') ? [path.join(d, e.name)] : []);
for (const f of walk(src)) {
  const rows = [], seen = new Set();
  let title = '', start = '', skipped = 0;
  const n = { user: 0, claude: 0, tools: 0, results: 0, images: 0, thinking: 0, queued: 0 };
  for (const l of fs.readFileSync(f, 'utf8').split('\n')) {
    if (!l) continue;
    let o; try { o = JSON.parse(l); } catch { skipped++; continue; }
    if (o.type === 'ai-title') title = o.aiTitle || title;
    if (o.uuid) { if (seen.has(o.uuid)) continue; seen.add(o.uuid); }
    const at = o.timestamp || '';
    const add = (who, body) => { start ||= at; rows.push(`## ${who}\n\n_${at}_\n\n${body}`); };
    if (o.type === 'attachment' && o.attachment?.type === 'queued_command') {
      const p = o.attachment.prompt;
      const t = typeof p === 'string' ? p : (p || []).map((x) => x.text ?? `[${x.type}]`).join('\n');
      n.queued++; add('User (sent while Claude was working) or system notice', t); continue;
    }
    if (o.type !== 'user' && o.type !== 'assistant') continue;
    const c = o.message?.content;
    const parts = typeof c === 'string' ? [{ type: 'text', text: c }] : c || [];
    for (const p of parts) {
      if (p.type === 'text') {
        if (o.type === 'assistant') { n.claude++; add('Claude', p.text); }
        else { const who = o.isCompactSummary ? 'Automatic summary (added by Claude Code)' : o.isMeta ? 'System' : 'User'; if (who === 'User') n.user++; add(who, p.text); }
      } else if (p.type === 'thinking') { if (p.thinking) { n.thinking++; add('Claude (thinking)', p.thinking); } }
      else if (p.type === 'tool_use') { n.tools++; add(`Claude used a tool: ${p.name}`, fence(JSON.stringify(p.input, null, 2), 'json')); }
      else if (p.type === 'tool_result') {
        n.results++;
        const t = typeof p.content === 'string' ? p.content : (p.content || []).map((x) => { if (x.type === 'image') n.images++; return x.text ?? `[${x.type} not included]`; }).join('\n');
        add(p.is_error ? 'Tool result (error)' : 'Tool result', fence(t));
      } else { if (p.type === 'image') n.images++; add(o.type, `[${p.type} not included]`); }
    }
  }
  const slug = (title || 'chat').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const name = `${start.slice(0, 16).replace(/[:T]/g, '-')}-${slug}-${path.basename(f, '.jsonl').slice(0, 8)}.md`;
  const text = `# ${title || path.basename(f)}\n\n` + rows.join('\n\n') + '\n';
  fs.writeFileSync(path.join(out, name), text);
  console.log(name, (Buffer.byteLength(text) / 1e6).toFixed(2) + ' MB', JSON.stringify(n), 'unreadable lines:', skipped);
}
node_modules
package-lock.json
package.json
shot.mjs
shots.mjs
shots2.mjs
import fs from "fs";let f,t;const open=x=>{f=x;t=fs.readFileSync(f,"utf8")},r=(a,b)=>{if(t.split(a).length!==2)throw Error(f+": "+a);t=t.replace(a,()=>b)},save=()=>fs.writeFileSync(f,t);
open("src/components/company-list.tsx");
const i=t.indexOf("/** `afterLabel` keeps"),j=t.indexOf("interface RowProps");if(i<0||j<0)throw 1;
t=t.slice(0,i)+`/**
 * Marks a fact that differs: a line under text, a ring around a status label. Neither takes any room,
 * so everything stays lined up with the other rows.
 */
function Different({ when, ring, children }: { when: boolean; ring?: boolean; children: React.ReactNode }) {
  if (!when) return children;
  return (
    <mark
      className={\`bg-transparent text-inherit \${ring ? "inline-block rounded-full outline-2 outline-offset-2 outline-accent" : differentStyle}\`}
    >
      {children}
      <span className="sr-only"> (different)</span>
    </mark>
  );
}

`+t.slice(j);
r(`export interface ListedCompany {`,`/** Text that differs from the company it is compared with. */
export const differentStyle = "font-semibold underline decoration-accent decoration-2 underline-offset-4";

export interface ListedCompany {`);
t=t.replaceAll("<Different afterLabel when","<Different when");
r(`<Different when={differing.has("status")}>`,`<Different ring when={differing.has("status")}>`);save();
open("src/app/company/[number]/page.tsx");
r(`import { CompanyList } from`,`import { CompanyList, differentStyle } from`);
r(`<mark className="rounded-sm bg-pale px-1.5 text-ink">Highlighted</mark>`,`<span className={differentStyle}>Underlined</span>`);save();
total 118272
-rw-r--r-- 1 polsu 197609   1266891 Dec 31 23:00 03e5bb4e-7895-46ee-9ad1-264bf3d91498.jsonl
-rw-r--r-- 1 polsu 197609 110202766 Dec 31 23:00 998892fb-db8c-4e79-9a3b-17b907b87760.jsonl
drwxr-xr-x 1 polsu 197609         0 Dec 31 22:55 03e5bb4e-7895-46ee-9ad1-264bf3d91498
drwxr-xr-x 1 polsu 197609         0 Dec 31 22:55 .
-rw-r--r-- 1 polsu 197609   8451118 Dec 31 18:42 f072a273-4657-4155-8c6a-0d4b29e5edde.jsonl
drwxr-xr-x 1 polsu 197609         0 Dec 31 18:27 f072a273-4657-4155-8c6a-0d4b29e5edde
-rw-r--r-- 1 polsu 197609    625281 Dec 31 18:23 0caa8121-a2c2-4789-a547-b40d1e55ea4d.jsonl
-rw-r--r-- 1 polsu 197609    545160 Dec 31 16:08 f4a65395-e9c4-47c3-8c57-15931f845d03.jsonl
drwxr-xr-x 1 polsu 197609         0 Dec 31 12:53 memory
```

## Claude

_2026-12-31T17:30:13.700Z_

583 tests pass and the report has 0 failures. I'll commit this, then build the site and check it in a browser at laptop and phone sizes.

## Claude used a tool: Bash

_2026-12-31T17:30:16.653Z_

```json
{
  "command": "cd \"/d/File Share\"; S=\"C:/Users/polsu/AppData/Local/Temp/claude/s/335975216670/scratchpad\"; cp \"$S/q.txt\" quality/after.txt; git add src tests quality && git commit -qF - <<'EOF'\nNever show an unknown number as a match, offer \"Did you mean\", ignore office words\n\n- A company number that is only close is now under \"Closest names (not a match)\",\n  unless the company's own name is typed beside it.\n- \"Kaveriya Traders\" offers \"Did you mean Kaveriya Trading?\".\n- \"branch\", \"office\", \"head office\" and \"registered office\" are left out.\n- The quality report no longer states a target that was never reached.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nEOF\ngit status --short; (netstat -ano | grep -E \":(3000|3123) .*LISTEN\"); (npm run build 2>&1 | tail -12); cat \"C:/Users/polsu/AppData/Local/Temp/claude/s/175004080492/scratchpad/package.json\"; head -30 \"C:/Users/polsu/AppData/Local/Temp/claude/s/175004080492/scratchpad/shots2.mjs\"",
  "description": "Commit the search work and make the production build"
}
```

## Tool result

_2026-12-31T17:30:53.311Z_

```
  TCP    0.0.0.0:3000           0.0.0.0:0              LISTENING       51928
│ ├ ● /company/U63583TN2003PTC100274
│ └ ● [+597 more paths]
├ ○ /icon.svg
└ ○ /saved


ƒ Proxy (Middleware)

○  (Static)   prerendered as static content
●  (SSG)      prerendered as static HTML (uses generateStaticParams)
ƒ  (Dynamic)  server-rendered on demand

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
import { chromium } from "playwright-core";
const out=process.argv[2];const b=await chromium.launch({channel:"msedge"});const base="http://localhost:3000";
for(const [size,o] of [["phone",{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:"reduce"}],["laptop",{viewport:{width:1440,height:900},reducedMotion:"reduce"}]]){
 const p=await(await b.newContext(o)).newPage();p.setDefaultTimeout(10000);
 for(const [n,u,wait] of [["1-home","/","Find the right company"],["2-vasundhra-chemicals","/?q=Vasundhra+Chemicals","5 companies have this exact name"],["3-udayan-healthcare-limited","/?q=Udayan+Healthcare+Limited","Used to have this name"],["4-no-match-zomato","/?q=Zomato","No company matches"],["5-company-page","/company/U86586MH2014PLC102740","Vasundhra Packaging Limited"]]){
  await p.goto(base+u);await p.getByText(wait).first().waitFor();await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
  await p.screenshot({path:`${out}/${size}-${n}.png`,fullPage:true});
  const m=await p.evaluate(()=>{const v=innerHeight;const small={},taps=[];for(const e of document.querySelectorAll("body *")){const r=e.getBoundingClientRect();if(!r.width||getComputedStyle(e).position==="absolute"&&r.width<2)continue;if([...e.childNodes].some(c=>c.nodeType===3&&c.textContent.trim())){const f=parseFloat(getComputedStyle(e).fontSize);if(f<16)small[f]=(small[f]??0)+1}if(e.matches("button,select,input,a")&&r.height<44&&!getComputedStyle(e,"::after").position.includes("absolute"))taps.push((e.innerText||e.tagName).slice(0,25)+" "+Math.round(r.height))}
   const li=document.querySelectorAll("main li");return{height:document.documentElement.scrollHeight,sideways:document.documentElement.scrollWidth-innerWidth,small,taps:[...new Set(taps)].slice(0,8),firstRow:li[0]&&Math.round(li[0].getBoundingClientRect().top),rowH:li[0]&&Math.round(li[0].getBoundingClientRect().height),rowsOnFirstScreen:[...li].filter(x=>x.getBoundingClientRect().bottom<=v).length}});
  console.log(size,n,JSON.stringify(m));
 }}
await b.close();
```

## Claude

_2026-12-31T17:30:56.632Z_

The build works. Port 3000 is in use by a server I didn't start, so I'll leave that alone and run mine on 3123.

## Claude used a tool: Bash

_2026-12-31T17:30:57.345Z_

```json
{
  "command": "cd \"/d/File Share\"; exec npx next start -p 3123",
  "description": "Serve the production build on port 3123",
  "run_in_background": true
}
```

## Claude used a tool: Bash

_2026-12-31T17:31:08.692Z_

```json
{
  "command": "cd \"/d/File Share\"; cat .gitignore; S=\"C:/Users/polsu/AppData/Local/Temp/claude/s/335975216670/scratchpad\"; mkdir -p \"$S/shots\"; cat > \"$S/check.mjs\" <<'EOF'\nimport { createRequire } from \"node:module\";\nconst require = createRequire(\"C:/Users/polsu/AppData/Local/Temp/claude/s/175004080492/scratchpad/package.json\");\nconst { chromium } = require(\"playwright-core\");\nconst base = process.argv[2], out = process.argv[3];\nconst b = await chromium.launch({ channel: \"msedge\" });\nconst phone = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: \"reduce\" };\nconst laptop = { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.5, reducedMotion: \"reduce\" };\nlet bad = 0;\nconst ok = (name, pass, extra = \"\") => { if (!pass) bad++; console.log(pass ? \"ok  \" : \"FAIL\", name, extra); };\nasync function run(size, opts) {\n  const p = await (await b.newContext(opts)).newPage(); p.setDefaultTimeout(10000);\n  const errors = []; p.on(\"pageerror\", (e) => errors.push(e.message));\n  const go = async (path, text) => { await p.goto(base + path); await p.getByText(text).first().waitFor(); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); };\n  const shot = (n, o = {}) => p.screenshot({ path: `${out}/${size}-${n}.png`, ...o });\n  const noSideways = async (n) => ok(`${size} ${n}: no sideways scroll`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));\n  await go(\"/\", \"Find the right company\"); await shot(\"home\"); await noSideways(\"home\");\n  await go(\"/?q=kaveria+trading\", \"Showing results for\"); await shot(\"typo\"); await noSideways(\"typo\");\n  await go(\"/?q=U16488TG1997PTC100686\", \"Closest names (not a match)\"); await shot(\"unknown-number\"); await noSideways(\"unknown number\");\n  ok(`${size} unknown number says no match`, await p.getByText(\"No company has this number\").isVisible());\n  await go(\"/?q=Kaveriya+Traders\", \"Did you mean\"); await shot(\"no-match\"); await noSideways(\"no-match\");\n  const btn = p.getByRole(\"button\", { name: \"Kaveriya Trading\", exact: true });\n  await (opts.hasTouch ? btn.tap() : btn.click());\n  await p.getByRole(\"heading\", { name: /companies|Kaveriya/ }).first().waitFor(); await p.waitForTimeout(800);\n  ok(`${size} suggestion searches`, (await p.locator(\"#q\").inputValue()) === \"Kaveriya Trading\" && p.url().includes(\"q=Kaveriya+Trading\"), p.url());\n  await go(\"/?q=Manthan+Logistics%2C+Telangana+branch\", \"Left out\"); await noSideways(\"branch\");\n  const sel = p.getByLabel(\"State\"); await go(\"/?q=Kaveriya+Trading\", \"Kaveriya Trading\");\n  await sel.selectOption(\"Karnataka\"); await p.getByText(\"Your filters are hiding\").waitFor(); await shot(\"filters\"); ok(`${size} State filter`, true);\n  await p.getByLabel(\"Status\").selectOption(\"Active\"); await p.waitForTimeout(700); ok(`${size} Status filter in address`, p.url().includes(\"status=Active\"));\n  await p.locator(\"#q\").fill(\"a very long company name \".repeat(400)); await p.getByText(\"too long to be a company name\").waitFor(); await noSideways(\"10,000 letters\"); await shot(\"too-long\");\n  await p.locator(\"#q\").fill(\"W\".repeat(150)); await p.getByText(\"No company matches\").waitFor(); await noSideways(\"150 letters without a space\");\n  await go(\"/company/U24354DL2019PTC133291\", \"same or similar name\"); await noSideways(\"company\"); \n  await p.getByRole(\"heading\", { name: /same or similar name/ }).evaluate((e) => window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 24)); await p.waitForTimeout(300); await shot(\"near-twins\");\n  ok(`${size} no page errors`, errors.length === 0, errors.join(\"|\"));\n}\nawait Promise.all([run(\"phone\", phone), run(\"laptop\", laptop)]);\nawait b.close(); console.log(bad, \"failed\"); \nEOF\nfor i in $(seq 20); do curl -s -o /dev/null localhost:3123 && break; sleep 0.5; done; node \"$S/check.mjs\" http://localhost:3123 \"$S/shots\"",
  "description": "Check laptop and phone sizes in a browser and take screenshots"
}
```

## Claude used a tool: Bash

_2026-12-31T17:31:11.135Z_

```json
{
  "command": "cd \"/d/File Share/ai-chats\"; A=$(ls 2026-12-30*.md); for q in \"pasted CIN\" \"Pasted\" \"one-line cause\" ; do :; done; awk 'NR>=3158&&NR<4224' \"$A\" | grep -n \"^## Claude$\" ; n=$(awk 'NR<4224 && /^## Claude$/{x=NR} END{print x}' \"$A\"); sed -n \"$n,$((n+40))p\" \"$A\" | cut -c1-700; n=$(awk 'NR<10085 && /^## Claude$/{x=NR} END{print x}' \"$A\"); sed -n \"$n,$((n+40))p\" \"$A\" | cut -c1-600; n=$(awk 'NR<1921 && /^## Claude$/{x=NR} END{print x}' \"$A\"); sed -n \"$n,$((n+35))p\" \"$A\" | cut -c1-600",
  "description": "Read what changed after each correction"
}
```

## Tool result

_2026-12-31T17:31:11.172Z_

```
Command running in background with ID: bls45j599. Output is being written to: C:\Users\polsu\AppData\Local\Temp\claude\7b278a13fbe7c968\03e5bb4e-7895-46ee-9ad1-264bf3d91498\tasks\bls45j599.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains d:\File Share; directory changes made by the backgrounded command do not apply to subsequent commands.
```

## Tool result (error)

_2026-12-31T17:31:29.934Z_

```
Exit code 1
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
ok   laptop home: no sideways scroll 
ok   phone home: no sideways scroll 
ok   phone typo: no sideways scroll 
ok   laptop typo: no sideways scroll 
ok   phone unknown number: no sideways scroll 
ok   laptop unknown number: no sideways scroll 
ok   phone unknown number says no match 
ok   laptop unknown number says no match 
ok   laptop no-match: no sideways scroll 
ok   phone no-match: no sideways scroll 
ok   laptop suggestion searches http://localhost:3123/?q=Kaveriya+Trading
ok   phone suggestion searches http://localhost:3123/?q=Kaveriya+Trading
ok   phone branch: no sideways scroll 
ok   laptop branch: no sideways scroll 
node:internal/modules/run_main:107
    triggerUncaughtException(
    ^

locator.selectOption: Error: strict mode violation: getByLabel('State') resolved to 2 elements:
    1) <select id="_R_6dinnb_" class="h-12 w-full appearance-none rounded-xl border border-pale pr-[calc(16px+0.625rem)] pl-3 text-ellipsis text-ink md:field-sizing-content md:border-0 md:pr-9 md:pl-3.75 bg-sheet md:bg-transparent">…</select> aka getByLabel('State', { exact: true })
    2) <div role="group" class="mt-4 flex flex-wrap gap-2" aria-label="Companies with this name, by state">…</div> aka getByRole('group', { name: 'Companies with this name, by' })

Call log:
[2m  - waiting for getByLabel('State')[22m

    at run (C:\Users\polsu\AppData\Local\Temp\claude\s\335975216670\scratchpad\check.mjs:27:13)
    at async file:///C:/Users/polsu/AppData/Local/Temp/claude/s/335975216670/scratchpad/check.mjs:35:1 {
  log: [ "  - waiting for getByLabel('State')" ]
}

Node.js v24.14.0
```

## Tool result

_2026-12-31T17:31:30.985Z_

```
322:## Claude
523:## Claude
620:## Claude
683:## Claude
726:## Claude
754:## Claude
887:## Claude
1001:## Claude
1033:## Claude
## Claude

_2026-12-30T21:20:16.351Z_

All four problems are fixed and committed on your laptop, but **not pushed to GitHub yet**. All 176 tests pass, 51 of them new for these problems, and so do the browser checks at phone and laptop sizes.

## What changed
1. **Pasted CINs**
   - `CIN: U16488TG1997PTC100685` now finds the company, with or without the name around it. I tested all 600 companies as "name, CIN: number".
   - If the name and number don't match, a yellow warning says so and both sides are listed. "Limited" typed for a "Private Limited" company also counts as a mismatch.
2. **Filters alone**
   - Choosing Karnataka lists its 62 companies, A to Z. Status works the same way, alone or combined.
3. **Extra words**
   - **State:** "Manthan Logistics Telangana" shows the two in Telangana, with a button to show the other 5. If you've also set the State filter, the filter wins.
   - **Legal endings:** "Pvt. Lmt" and "prvt ltd" now count as Private Limited.
   - **Filler words:** "The Manthan Logistics" finds all 7 and says it left out "The".
4. **Design**
   - Every page now has a dark header with "600 companies, 10 states", counted from the data.
   - The home page has example searches and a "Browse by state" list with counts.
   - I also added a footer saying the companies are made up.

## Good to know
- **Only known extra words are dropped:** states, and words like "The" and "& Co". A city, as in "Manthan Logistics Hyderabad", still gives no match, with Manthan Logistics under "Closest names".
- **"Delhi Foods" finds nothing.** A state typed first is treated as part of the name, so it doesn't list every Foods company in Delhi.

Try it at http://localhost:3000, or http://192.168.0.109:3000 on your phone.

## Your GitHub repo is public again
I set it to private earlier, and I haven't changed it since. If that was you, it's what your brief needs. If not, tell me and I'll make it private again.

If Vercel is connected, pushing will also update your live site. Your `ai-chats` folder still needs adding before 11:59 pm tonight.

Want me to push these two commits to `Sudarshan357/company-search` on GitHub, while it's public?

## User

_2026-12-30T21:21:16.183Z_



<pasted_content id="81e8">
## Claude

_2026-12-30T22:11:40.647Z_

All three fixes are in, one commit each, and failures in the report fell from **44 to 1**. The one left is "branch", as you decided. **Two existing tests now conflict with the year rule and need your decision.** Nothing is pushed, and `main` is untouched.

## Before and after
The stricter report shows the old search was worse than I told you: 44 failures, not 19. The extra 25 were "[name] in [state]" searches wrongly called spelling corrections. Both columns below use the stricter rules.

| | Before | After |
|---|---|---|
| **Your 17 searches:** right company first | 12 (70%) | **16 (94%)** |
| Right company in the top 5 | 14 (82%) | **16 (94%)** |
| Wrong company shown | 1 | **0** |
| **2,244 generated searches:** right company first | 2,230 (99.3%) | **2,244 (100%)** |
| Wrong company shown | 14 | **0** |
| **All failures** | **44** | **1** |

The 100% only covers patterns I generated, so your 23 searches will be the better test.

## Your examples
| Search | Result |
|---|---|
| Chandika Textiles in Uttar Pradesh | Private Limited (2023) first, then India (2022) |
| Aarohan Steels in Delhi | Delhi company first, no spelling correction |
| textile companies in Kerala | The 5 Textiles companies there first |
| Yashodeep Agro 1985 | Delhi 1985 first, and the page says why |
| Yashodeep Agro 1990 | All 7 shown, and the page says none was registered that year |
| Yashodeep Agro Delhi 2015 | Delhi 2015 first |

If both a state and a year are typed, the state comes first. Company numbers and pieces of them, such as "U20269 DL 1985", are not read as years.

## Checks
- **`npm test`:** 351 passed, **2 failed**
- **`npm run typecheck`:** no errors
- **Same 3,259 searches, old against new:** 0 different
- **Browser, phone and laptop:** 225 passed, 0 failed

**The two failing tests** are "Manthan Logistics 1997" and "Find Manthan Logistics Active 1997 company details", both in `tests/search-fixes.test.ts`. They expect a year not to change the order; now the 1997 company comes first. I left them unchanged.

## What got worse
## Claude

_2026-12-30T20:41:13.721Z_

The search API and results page are ready for you to try. **All 112 tests pass**, and so did every check I ran in a real browser at phone and laptop sizes. I haven't tested on an actual phone.

- **Laptop:** http://localhost:3000
- **Phone, on the same Wi-Fi:** http://192.168.0.109:3000

The links work while this session is open and the laptop is awake. If they stop, run `npm run build` and then `npm start` in the project folder.

## Your changes
- **Realistic typing:** five of your six searches already worked. Only "Kaveriya Infrastructure" found nothing, and it now finds both Kaveriya Infra companies as close spellings.
- **"Kaveriya Traders":** it says nothing matched, then lists the 6 Kaveriya Trading companies in a dashed box titled "Closest names (not a match)". "Zomato Trading" still finds nothing.

## Things to try
1. **"Vasundhra Chemicals", then filter to Delhi:** it still says 5 companies have this exact name, and that the filter is hiding 4.
2. **"Udayan Healthcare Limited":** three groups, with the old-name match highlighted.
3. **"kaveria trading":** shows the close-spellings message.
4. **Turn off Wi-Fi and search:** you should get a clear message and a "Try again" button.

## What to know
- **Results don't open anything yet.** Company pages, with the copyable number and shareable link, come next.
- **"Kaveriya Airlines" suggests every Kaveriya company,** because the first word fits but nothing else does. I think that's useful, but it's a long list.
- **Part of a brand word must be most of it to get suggestions.** "Falcon" is close enough to Falconry, but "Blue Star" doesn't suggest Bluepeak.
- **I fixed a filter label problem** that would have made the page harder to use with a screen reader.

## Fix before you push to GitHub
Your git email has no "@" in it (`[personal details removed]`), so GitHub won't link these commits to your account. Send me the right address, and I can correct it and the four commits so far; they only exist on your laptop.

I've stopped here. Tell me what you'd change after trying it, or say go for the company pages.

## User

_2026-12-30T20:45:18.026Z_
```

## Claude

_2026-12-31T17:31:32.606Z_

That failure was my script's selector, not the page: "State" matched two elements. I'll fix it and rerun.

## Claude used a tool: Bash

_2026-12-31T17:31:34.055Z_

```json
{
  "command": "S=\"C:/Users/polsu/AppData/Local/Temp/claude/s/335975216670/scratchpad\"; sed -i 's/getByLabel(\"State\")/getByLabel(\"State\", { exact: true })/; s/getByLabel(\"Status\")/getByLabel(\"Status\", { exact: true })/' \"$S/check.mjs\"; node \"$S/check.mjs\" http://localhost:3123 \"$S/shots\" 2>&1 | grep -v \"^ok\"; ls -la \"$S/shots\"; date",
  "description": "Rerun the browser checks with exact labels"
}
```

## Tool result

_2026-12-31T17:31:49.868Z_

```
0 failed
total 3708
drwxr-xr-x 1 polsu 197609      0 Dec 31 23:01 .
drwxr-xr-x 1 polsu 197609      0 Dec 31 23:01 ..
-rw-r--r-- 1 polsu 197609 210769 Dec 31 23:01 laptop-filters.png
-rw-r--r-- 1 polsu 197609 817944 Dec 31 23:01 laptop-home.png
-rw-r--r-- 1 polsu 197609 162405 Dec 31 23:01 laptop-near-twins.png
-rw-r--r-- 1 polsu 197609 207310 Dec 31 23:01 laptop-no-match.png
-rw-r--r-- 1 polsu 197609 154891 Dec 31 23:01 laptop-too-long.png
-rw-r--r-- 1 polsu 197609 250025 Dec 31 23:01 laptop-typo.png
-rw-r--r-- 1 polsu 197609 214779 Dec 31 23:01 laptop-unknown-number.png
-rw-r--r-- 1 polsu 197609 196318 Dec 31 23:01 phone-filters.png
-rw-r--r-- 1 polsu 197609 663910 Dec 31 23:01 phone-home.png
-rw-r--r-- 1 polsu 197609 139491 Dec 31 23:01 phone-near-twins.png
-rw-r--r-- 1 polsu 197609 189385 Dec 31 23:01 phone-no-match.png
-rw-r--r-- 1 polsu 197609 156086 Dec 31 23:01 phone-too-long.png
-rw-r--r-- 1 polsu 197609 196827 Dec 31 23:01 phone-typo.png
-rw-r--r-- 1 polsu 197609 195371 Dec 31 23:01 phone-unknown-number.png
Thu Dec 31 23:01:49 IST 2026
```

## Claude

_2026-12-31T17:31:51.019Z_

All browser checks pass. Now I'll look at the pictures themselves.

## Claude used a tool: Read

_2026-12-31T17:31:51.539Z_

```json
{
  "file_path": "C:\\Users\\polsu\\AppData\\Local\\Temp\\claude\\s\\335975216670\\scratchpad\\shots\\laptop-home.png"
}
```

## Tool result

_2026-12-31T17:31:51.612Z_

```
[image not included]
```

## Claude used a tool: Read

_2026-12-31T17:31:52.112Z_

```json
{
  "file_path": "C:\\Users\\polsu\\AppData\\Local\\Temp\\claude\\s\\335975216670\\scratchpad\\shots\\phone-no-match.png"
}
```

## Tool result

_2026-12-31T17:31:52.153Z_

```
[image not included]
```

## Claude used a tool: Read

_2026-12-31T17:31:52.638Z_

```json
{
  "file_path": "C:\\Users\\polsu\\AppData\\Local\\Temp\\claude\\s\\335975216670\\scratchpad\\shots\\laptop-unknown-number.png"
}
```

## Tool result

_2026-12-31T17:31:52.674Z_

```
[image not included]
```

## Claude used a tool: Read

_2026-12-31T17:31:53.212Z_

```json
{
  "file_path": "C:\\Users\\polsu\\AppData\\Local\\Temp\\claude\\s\\335975216670\\scratchpad\\shots\\laptop-near-twins.png"
}
```

## Tool result

_2026-12-31T17:31:53.272Z_

```
[image not included]
```

## Claude used a tool: Read

_2026-12-31T17:31:53.691Z_

```json
{
  "file_path": "C:\\Users\\polsu\\AppData\\Local\\Temp\\claude\\s\\335975216670\\scratchpad\\shots\\phone-typo.png"
}
```

## Tool result

_2026-12-31T17:31:53.736Z_

```
[image not included]
```

## Claude

_2026-12-31T17:32:12.197Z_

The pages look right, so next are the README, its pictures and the architecture notes. The five AI moments come from your own messages in the chats, matched to the commits that followed.

## Claude used a tool: Bash

_2026-12-31T17:32:34.584Z_

```json
{
  "command": "cd \"/d/File Share\"; S=\"C:/Users/polsu/AppData/Local/Temp/claude/s/335975216670/scratchpad\"; mkdir -p docs\ncat > \"$S/twins.mjs\" <<'EOF'\nimport { createRequire } from \"node:module\";\nconst { chromium } = createRequire(\"C:/Users/polsu/AppData/Local/Temp/claude/s/175004080492/scratchpad/package.json\")(\"playwright-core\");\nconst b = await chromium.launch({ channel: \"msedge\" });\nconst p = await (await b.newContext({ viewport: { width: 1280, height: 1400 }, deviceScaleFactor: 1.5, reducedMotion: \"reduce\" })).newPage();\nawait p.goto(\"http://localhost:3123/company/U24354DL2019PTC133291\"); await p.evaluate(() => document.fonts.ready);\nconst y = await p.getByRole(\"heading\", { name: /same or similar name/ }).evaluate((e) => e.getBoundingClientRect().top + scrollY);\nawait p.screenshot({ path: process.argv[2], fullPage: true, clip: { x: 0, y: y - 24, width: 1280, height: 500 } });\nawait b.close();\nEOF\nnode \"$S/twins.mjs\" \"$S/shots/twins.png\"\npython - \"$S/shots\" <<'EOF'\nimport sys\nfrom PIL import Image\nfor a,b,w in [(\"laptop-home\",\"desktop\",1600),(\"phone-typo\",\"phone\",780),(\"laptop-no-match\",\"no-match\",1600),(\"twins\",\"near-twins\",1600)]:\n    i=Image.open(f\"{sys.argv[1]}/{a}.png\").convert(\"RGB\")\n    if i.width>w: i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS)\n    i.save(f\"docs/{b}.webp\",quality=86,method=6)\nEOF\nls -la docs\npython - <<'EOF'\nimport io\ndef sub(path, pairs):\n    s=io.open(path,encoding='utf8',newline='').read()\n    crlf='\\r\\n' in s; s=s.replace('\\r\\n','\\n')\n    for a,b in pairs:\n        assert s.count(a)==1,(path,s.count(a),a[:60]); s=s.replace(a,b)\n    io.open(path,'w',encoding='utf8',newline='').write(s.replace('\\n','\\r\\n') if crlf else s)\nM=\"ai-chats/2026-12-30-19-50-company-search-page-for-cas-and-lawyers-998892fb.md\"\ns=io.open('README.md',encoding='utf8').read().replace('\\r\\n','\\n')\nt0=s.index('| Try | What it shows |'); t1=s.index('## Run and test it')\nold_table=s[t0:t1]\nsub('README.md',[\n(old_table,''),\n('**Live:** https://company-search-ten-zeta.vercel.app\\n','''**Live:** https://company-search-ten-zeta.vercel.app\n\n## Try these searches\n\n| What to test | Search | What you should see |\n|---|---|---|\n| A misspelt name | [`kaveria trading`](https://company-search-ten-zeta.vercel.app/?q=kaveria+trading) | \"Showing results for **Kaveriya** Trading\" |\n| An old name | [`Everline Foods`](https://company-search-ten-zeta.vercel.app/?q=Everline+Foods) | The company that used to have this name |\n| Near-twins | [`Vasundhra Chemicals`](https://company-search-ten-zeta.vercel.app/?q=Vasundhra+Chemicals) | Five companies with one name. Open one to compare them |\n| A company number | [`U16488-TG-1997-PTC-100685`](https://company-search-ten-zeta.vercel.app/?q=U16488-TG-1997-PTC-100685) | The exact company, with or without the dashes |\n| A number nobody has | [`U16488TG1997PTC100686`](https://company-search-ten-zeta.vercel.app/?q=U16488TG1997PTC100686) | No match, with the closest one marked as not a match |\n| A name that isn't listed | [`Kaveriya Traders`](https://company-search-ten-zeta.vercel.app/?q=Kaveriya+Traders) | No match, and \"Did you mean Kaveriya Trading?\" |\n\n## Screenshots\n\n![Home page on a laptop, with the search box, filters and the list of companies](docs/desktop.webp)\n\n**Near-twins:** five companies share this name, so the details that differ are underlined.\n\n![Four other companies called Vasundhra Chemicals Private Limited, with state, date and capital underlined](docs/near-twins.webp)\n\n**No match:** the page says so, and suggests what to try next.\n\n![Search for Kaveriya Traders: no company matches, did you mean Kaveriya Trading](docs/no-match.webp)\n\n**On a phone:** a corrected spelling.\n\n<img src=\"docs/phone.webp\" width=\"300\" alt=\"Search for kaveria trading on a phone, showing results for Kaveriya Trading\">\n\n## About it\n'''),\n('Those companies come first and the rest stay below.\\n','Those companies come first and the rest stay below.\\n'),\n('It goes under \"Closest names (not a match)\".','It goes under \"Closest names (not a match)\". The same is true of a company number that is one digit off.'),\n('- Words like \"branch\" are not ignored, so `Manthan Logistics, Telangana branch` only suggests the closest names.\\n',''),\n('## AI chats\\n',f'''## How I used AI\n\nI built this with Claude Code: I set the rules, it wrote the code, and I checked the results. These are five times I had to correct it. Times are as written in the chat file, in UTC.\n\n1. **Its test typos were not real ones.** It reported that 2,400 names with random typos were all found. People don't make random typos, so I gave it six realistic searches, such as \"Vasundhara Chemicals\" and \"Sahyadriya Health Care\". \"Kaveriya Infrastructure\" found nothing. That was fixed, and all six became tests. [Main chat]({M}), 30 Dec, 20:33\n2. **Pasted company numbers failed.** Its tests passed, but `CIN: U16488TG1997PTC100685` said \"No company matches\" although the company exists. Now the number is picked out of any text, and the page warns when the name beside it belongs to another company. [Main chat]({M}), 30 Dec, 21:13\n3. **Its quality report was too kind.** For \"Chandika Textiles in Uttar Pradesh\" the right company was missing, yet the report counted the search as fine. I had the expected answers made stricter. The old search then had 44 failures, not 19, and three fixes brought that to 1. [Main chat]({M}), 30 Dec, 22:04\n4. **A missing space broke the search, and the first fix was not enough.** On the live site, \"vasundraelect\" found nothing. After the fix, \"vasundhraelectricals\" still showed 1 company where the spaced name shows 3. I set a rule: a missing space must never change the results. [Main chat]({M}), 31 Dec, 07:29 and 07:49\n5. **Its summary left out checks I had asked for.** The table looked complete, but some of my searches weren't in it. I asked for those ten by name, and three of them failed, such as \"yashodeep agro1985\". They were fixed. [Main chat]({M}), 31 Dec, 08:06\n\n## AI chats\n'''),\n])\nsub('ARCHITECTURE.md',[\n('A company number follows the same idea: the number as typed first, then the closest number with at most two mistakes.',\n 'A company number is stricter. If nobody has the number, the page says so. A number with at most two mistakes goes under \"Closest names (not a match)\", and counts as a match only when that company\\'s own name is typed beside it.'),\n('| The company number was close | \"No company has this number, showing the closest one\" |',\n '| Nobody has the company number | \"No company matches\" it, with a close number under \"Closest names (not a match)\" |\\n| The same, with the right name beside it | \"No company has this number, showing the closest one\" |\\n| Every word is related to a real name, as in `Kaveriya Traders` | \"Did you mean Kaveriya Trading?\" |'),\n('It leaves out a state, status, year or words like \"The\"','It leaves out a state, status, year or words like \"The\" and \"branch\"'),\n('| Hand-written (17) | 12 (70.5%) | 16 (94.1%) |','| Hand-written (17) | 12 (70.5%) | 17 (100%) |'),\n('| All failures | 19 | 1 |','| All failures | 19 | 0 |'),\n('The one failure left is \"Manthan Logistics, Telangana branch\".','The last failure was \"Manthan Logistics, Telangana branch\", fixed by leaving out words such as \"branch\" and \"head office\".\\n\\nOne expected answer changed later. 100 generated searches have a company number with one wrong digit. They used to pass when the closest company was shown as a match. Now they pass only when nothing is.'),\n('| `Manthan Logistics, Telangana branch` | No match, only the closest names | Ignoring more words risks dropping part of a real name |\\n',''),\n])\nEOF\ngrep -n \"Three fixes\\|100% there\" ARCHITECTURE.md; git diff README.md | grep \"^[-+]\" | cut -c1-160 | head -90",
  "description": "Make README pictures and update the README and architecture notes"
}
```

## Claude used a tool: Bash

_2026-12-31T17:32:36.497Z_

```json
{
  "command": "cd \"/d/File Share/ai-chats\"; for t in 2026-12-30T20:33 2026-12-30T21:13 2026-12-30T22:04 2026-12-31T07:29 2026-12-31T07:49 2026-12-31T08:06; do grep -c \"_$t\" 2026-12-30*.md; done; cd ..; git show bef3dcc --stat | tail -5; for w in \"Vasundhara Chemicals\" \"Kaveriya Infrastructure\" \"Falcon Logistics\" \"Sahyadriya Health Care\" \"Logistics Manthan\" \"Yashodeep Healthcare India\"; do echo \"$w: $(grep -l \"$w\" tests/*.ts | tr '\\n' ' ')\"; done",
  "description": "Verify the times and claims used in the AI section"
}
```

## Tool result

_2026-12-31T17:32:45.532Z_

```
total 312
drwxr-xr-x 1 polsu 197609      0 Dec 31 23:02 .
drwxr-xr-x 1 polsu 197609      0 Dec 31 23:02 ..
-rw-r--r-- 1 polsu 197609 117280 Dec 31 23:02 desktop.webp
-rw-r--r-- 1 polsu 197609  62424 Dec 31 23:02 near-twins.webp
-rw-r--r-- 1 polsu 197609  64748 Dec 31 23:02 no-match.webp
-rw-r--r-- 1 polsu 197609  63426 Dec 31 23:02 phone.webp
77:Three fixes made the difference: "in" before a state ("Foods in Delhi") was read as the start of "India", a year did not put its companies first, and "textile companies in Kerala" found nothing. One of them exposed a gap in the report itself, which had accepted wrong companies when the right one was missing. Counted the stricter way used today, the old search had 44 failures, not 19.
83:**How much to trust this.** The generated searches are made from the same list and test what I thought of, so 100% there does not mean real people always succeed. The hand-written ones are better evidence, but there are only 17. A third group of 69 searches was written by an AI. They all pass, and are counted apart because no real person typed them.
--- a/README.md
+++ b/README.md
+## Try these searches
+
+| What to test | Search | What you should see |
+|---|---|---|
+| A misspelt name | [`kaveria trading`](https://company-search-ten-zeta.vercel.app/?q=kaveria+trading) | "Showing results for **Kaveriya** Trading" |
+| An old name | [`Everline Foods`](https://company-search-ten-zeta.vercel.app/?q=Everline+Foods) | The company that used to have this name |
+| Near-twins | [`Vasundhra Chemicals`](https://company-search-ten-zeta.vercel.app/?q=Vasundhra+Chemicals) | Five companies with one name. Open one to compare t
+| A company number | [`U16488-TG-1997-PTC-100685`](https://company-search-ten-zeta.vercel.app/?q=U16488-TG-1997-PTC-100685) | The exact company, with or withou
+| A number nobody has | [`U16488TG1997PTC100686`](https://company-search-ten-zeta.vercel.app/?q=U16488TG1997PTC100686) | No match, with the closest one marked 
+| A name that isn't listed | [`Kaveriya Traders`](https://company-search-ten-zeta.vercel.app/?q=Kaveriya+Traders) | No match, and "Did you mean Kaveriya Tradin
+
+## Screenshots
+
+![Home page on a laptop, with the search box, filters and the list of companies](docs/desktop.webp)
+
+**Near-twins:** five companies share this name, so the details that differ are underlined.
+
+![Four other companies called Vasundhra Chemicals Private Limited, with state, date and capital underlined](docs/near-twins.webp)
+
+**No match:** the page says so, and suggests what to try next.
+
+![Search for Kaveriya Traders: no company matches, did you mean Kaveriya Trading](docs/no-match.webp)
+
+**On a phone:** a corrected spelling.
+
+<img src="docs/phone.webp" width="300" alt="Search for kaveria trading on a phone, showing results for Kaveriya Trading">
+
+## About it
+
-| Try | What it shows |
-|---|---|
-| `Vasundhra Chemicals` | Five companies with one name |
-| `Udayan Healthcare Limited` | Companies with this name today, then one that used to have it |
-| `kaveria trading` | A spelling mistake |
-| `Yashodeep Agro 1985` | A year that puts the right company first |
-| `CIN: U16488TG1997PTC100685` | A pasted company number |
-| `Kaveriya Traders` | No match, with the closest names marked as not a match |
-
-- **A weak guess is never a match.** It goes under "Closest names (not a match)".
+- **A weak guess is never a match.** It goes under "Closest names (not a match)". The same is true of a company number that is one digit off.
-- Words like "branch" are not ignored, so `Manthan Logistics, Telangana branch` only suggests the closest names.
+## How I used AI
+
+I built this with Claude Code: I set the rules, it wrote the code, and I checked the results. These are five times I had to correct it. Times are as written in
+
+1. **Its test typos were not real ones.** It reported that 2,400 names with random typos were all found. People don't make random typos, so I gave it six reali
+2. **Pasted company numbers failed.** Its tests passed, but `CIN: U16488TG1997PTC100685` said "No company matches" although the company exists. Now the number 
+3. **Its quality report was too kind.** For "Chandika Textiles in Uttar Pradesh" the right company was missing, yet the report counted the search as fine. I ha
+4. **A missing space broke the search, and the first fix was not enough.** On the live site, "vasundraelect" found nothing. After the fix, "vasundhraelectrical
+5. **Its summary left out checks I had asked for.** The table looked complete, but some of my searches weren't in it. I asked for those ten by name, and three 
+
```

## Tool result

_2026-12-31T17:32:47.544Z_

```
4
1
3
9
6
5
 package.json                  |    9 +-
 src/lib/search/index.ts       |   79 +-
 src/lib/search/match-words.ts |   21 +-
 tests/real-typing.test.ts     |   80 ++
 6 files changed, 1870 insertions(+), 214 deletions(-)
Vasundhara Chemicals: tests/real-typing.test.ts 
Kaveriya Infrastructure: tests/real-typing.test.ts tests/spelling.test.ts 
Falcon Logistics: tests/real-typing.test.ts tests/spelling.test.ts 
Sahyadriya Health Care: tests/real-typing.test.ts 
Logistics Manthan: tests/real-typing.test.ts 
Yashodeep Healthcare India: tests/pasted-text.test.ts tests/real-typing.test.ts
```

## Claude

_2026-12-31T17:32:53.476Z_

One fairness fix first: in moment 3 the AI had mentioned the flaw itself, so the README should say so. Then I'll commit and push `extras`, and GitHub will run the full checks.

## Claude used a tool: Bash

_2026-12-31T17:32:56.112Z_

```json
{
  "command": "cd \"/d/File Share\"; python - <<'EOF'\nimport io\ns=io.open('README.md',encoding='utf8',newline='').read()\na='yet the report counted the search as fine. I had'\nassert s.count(a)==1\nio.open('README.md','w',encoding='utf8',newline='').write(s.replace(a,'yet the report counted the search as fine. It mentioned this below its scores but had not fixed it, so I had'))\nEOF\nsed -n '/## How I used AI/,/## AI chats/p' README.md; git add README.md ARCHITECTURE.md docs; git status --short; git commit -qF - <<'EOF'\nAdd searches to try, screenshots and how I used AI to the README\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nEOF\ngit push origin extras 2>&1 | tail -2; sleep 5; gh run list --branch extras --limit 1 --json databaseId,status,headSha",
  "description": "Commit the documents and push the extras branch"
}
```

## Tool result

_2026-12-31T17:33:07.329Z_

```
## How I used AI

I built this with Claude Code: I set the rules, it wrote the code, and I checked the results. These are five times I had to correct it. Times are as written in the chat file, in UTC.

1. **Its test typos were not real ones.** It reported that 2,400 names with random typos were all found. People don't make random typos, so I gave it six realistic searches, such as "Vasundhara Chemicals" and "Sahyadriya Health Care". "Kaveriya Infrastructure" found nothing. That was fixed, and all six became tests. [Main chat](ai-chats/2026-12-30-19-50-company-search-page-for-cas-and-lawyers-998892fb.md), 30 Dec, 20:33
2. **Pasted company numbers failed.** Its tests passed, but `CIN: U16488TG1997PTC100685` said "No company matches" although the company exists. Now the number is picked out of any text, and the page warns when the name beside it belongs to another company. [Main chat](ai-chats/2026-12-30-19-50-company-search-page-for-cas-and-lawyers-998892fb.md), 30 Dec, 21:13
3. **Its quality report was too kind.** For "Chandika Textiles in Uttar Pradesh" the right company was missing, yet the report counted the search as fine. It mentioned this below its scores but had not fixed it, so I had the expected answers made stricter. The old search then had 44 failures, not 19, and three fixes brought that to 1. [Main chat](ai-chats/2026-12-30-19-50-company-search-page-for-cas-and-lawyers-998892fb.md), 30 Dec, 22:04
4. **A missing space broke the search, and the first fix was not enough.** On the live site, "vasundraelect" found nothing. After the fix, "vasundhraelectricals" still showed 1 company where the spaced name shows 3. I set a rule: a missing space must never change the results. [Main chat](ai-chats/2026-12-30-19-50-company-search-page-for-cas-and-lawyers-998892fb.md), 31 Dec, 07:29 and 07:49
5. **Its summary left out checks I had asked for.** The table looked complete, but some of my searches weren't in it. I asked for those ten by name, and three of them failed, such as "yashodeep agro1985". They were fixed. [Main chat](ai-chats/2026-12-30-19-50-company-search-page-for-cas-and-lawyers-998892fb.md), 31 Dec, 08:06

## AI chats
M  ARCHITECTURE.md
M  README.md
A  docs/desktop.webp
A  docs/near-twins.webp
A  docs/no-match.webp
A  docs/phone.webp
To https://github.com/Sudarshan357/company-search.git
   b925883..7c0196e  extras -> extras
[{"databaseId":53009168328,"headSha":"7c0196eeb72daafc3a8bd4e38cfbec1756e81723","status":"in_progress"}]
```

## Claude

_2026-12-31T17:33:10.329Z_

GitHub says `extras` was at `b925883` before my push, but it was at `b24e38f` when I checked earlier. I need to know who moved it before I touch `main`.

## Claude used a tool: Bash

_2026-12-31T17:33:11.896Z_

```json
{
  "command": "cd \"/d/File Share\"; git fetch origin; git log --graph --format='%h %an %cd %s' --date=format:%H:%M:%S -8 --all; echo; git reflog -12 --date=format:%H:%M:%S; echo; git reflog show origin/extras --date=format:%H:%M:%S | head -5; git show --stat b925883 | head -30; ls .git/hooks | grep -v sample; gh run list --limit 4 --json databaseId,status,conclusion,headBranch,headSha,createdAt",
  "description": "Trace where the unexpected remote commit came from"
}
```

## Tool result

_2026-12-31T17:33:14.664Z_

```
* 7c0196e Sudarshan 23:02:57 Add searches to try, screenshots and how I used AI to the README
* c2380a0 Sudarshan 23:00:17 Never show an unknown number as a match, offer "Did you mean", ignore office words
| *   4a61e7b Sudarshan 23:00:07 Merge branch 'extras': the ChatGPT planning chat
| |\  
| |/  
|/|   
* | b925883 Sudarshan 23:00:06 Add the ChatGPT planning chat
| *   c227ef8 Sudarshan 22:56:36 Merge branch 'extras': the AI chats
| |\  
| |/  
|/|   
* | b24e38f Sudarshan 22:55:25 Keep the AI chats out of the stylesheet
* | 2e4f0ec Sudarshan 22:53:21 Add the AI chats
| *   2a65588 Sudarshan 19:14:56 Merge branch 'extras': saved companies, dark picture, clearer differences and GitHub checks
| |\  
| |/  
|/|   

7c0196e HEAD@{23:02:57}: commit: Add searches to try, screenshots and how I used AI to the README
c2380a0 HEAD@{23:00:17}: commit: Never show an unknown number as a match, offer "Did you mean", ignore office words
b925883 HEAD@{23:00:06}: commit: Add the ChatGPT planning chat
b24e38f HEAD@{22:55:25}: commit: Keep the AI chats out of the stylesheet
2e4f0ec HEAD@{22:53:21}: commit: Add the AI chats
8e8588f HEAD@{19:14:55}: commit: Record the main decisions and what was rejected
3c9cc80 HEAD@{19:03:12}: commit: Add saved companies and the size limit to the README
d647c62 HEAD@{18:51:48}: commit: Underline the details that differ
fb1eef2 HEAD@{18:46:43}: commit: Fill the bookmark when a company is saved
8386123 HEAD@{18:41:16}: commit: Bring the architecture document up to date
4d34c25 HEAD@{18:40:25}: commit: Measure the search again at every size
318e3b4 HEAD@{18:35:15}: commit: Save companies on this device

7c0196e refs/remotes/origin/extras@{23:03:00}: update by push
b925883 refs/remotes/origin/extras@{23:00:10}: update by push
b24e38f refs/remotes/origin/extras@{22:56:41}: update by push
8e8588f refs/remotes/origin/extras@{22:35:24}: update by push
d647c62 refs/remotes/origin/extras@{18:52:07}: update by push
commit b925883bc0ef4d1fe1d21ab36adaffa0613fa125
Author: Sudarshan <213588438+Sudarshan357@users.noreply.github.com>
Date:   Thu Dec 31 23:00:06 2026 +0530

    Add the ChatGPT planning chat
    
    Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>

 README.md                       |    2 +-
 ai-chats/Company_Search_Chat.md | 2983 +++++++++++++++++++++++++++++++++++++++
 2 files changed, 2984 insertions(+), 1 deletion(-)
[{"conclusion":"","createdAt":"2026-12-31T17:33:01Z","databaseId":53009168328,"headBranch":"extras","headSha":"7c0196eeb72daafc3a8bd4e38cfbec1756e81723","status":"in_progress"},{"conclusion":"success","createdAt":"2026-12-31T17:30:11Z","databaseId":53008738923,"headBranch":"main","headSha":"4a61e7be7d1b0e5152b40a0c8abd64f9f5739699","status":"completed"},{"conclusion":"success","createdAt":"2026-12-31T17:30:11Z","databaseId":53008738641,"headBranch":"extras","headSha":"b925883bc0ef4d1fe1d21ab36adaffa0613fa125","status":"completed"},{"conclusion":"success","createdAt":"2026-12-31T17:26:42Z","databaseId":53008241692,"headBranch":"main","headSha":"c227ef8f9eb0d8fad6f10f9f098fd8ab500e3b2d","status":"completed"}]
```

## Claude (thinking)

_2026-12-31T17:33:20.092Z_

Another chat in this folder merged your ChatGPT planning chat into `main` at 23:00, so I'm holding off on switching branches while it's active. I'm now checking what that chat says about the five moments for my AI section.



## Claude used a tool: Bash

_2026-12-31T17:33:21.067Z_

```json
{
  "command": "cd \"/d/File Share\"; git show b925883 -- README.md | grep \"^[-+]\"; grep -nE \"^#+ (User|ChatGPT|Prompt|Response|You)|^\\*\\*(User|You|ChatGPT)\" ai-chats/Company_Search_Chat.md | head -60; grep -nE \"random|vasundraelect|vasundhraelectricals|Pasted CIN|Chandika Textiles in|table doesn.t mention|2,400\" ai-chats/Company_Search_Chat.md | cut -c1-260 | head -40",
  "description": "Search the ChatGPT planning chat for the five moments"
}
```

## Claude used a tool: Bash

_2026-12-31T17:33:21.875Z_

```json
{
  "command": "cd \"/d/File Share\"; timeout 100 gh run watch 53009168328 --exit-status --interval 5 2>&1 | tail -4; gh run view 53009168328 --json status,conclusion",
  "description": "Wait for GitHub's checks on the extras branch"
}
```

## Tool result

_2026-12-31T17:33:22.350Z_

```
--- a/README.md
+++ b/README.md
-The AI chats for this project are in [ai-chats](ai-chats). The Claude Code chats were exported by a script from the saved chat files, and the ChatGPT chat with a chat exporter. The prompts, replies and mistakes are as they happened. Private details, such as personal file lists and account names, were cut and marked "[personal details removed]". Pictures are marked "not included".
+The AI chats for this project are in [ai-chats](ai-chats). The Claude Code chats were exported by a script from the saved chat files, and the ChatGPT chats with a chat exporter. The prompts, replies and mistakes are as they happened. Private details, such as personal file lists and account names, were cut and marked "[personal details removed]". Pictures are marked "not included".
```

## Tool result

_2026-12-31T17:33:40.129Z_

```
  ✓ Run npm run build
  ✓ Post Run actions/setup-node@v7
  ✓ Post Run actions/checkout@v7
  ✓ Complete job
{"conclusion":"success","status":"completed"}
```

## Claude

_2026-12-31T17:33:41.950Z_

GitHub's checks pass. The planning chat didn't match any of my searches, so I'll look at its format to be sure.

## Claude used a tool: Bash

_2026-12-31T17:33:43.453Z_

```json
{
  "command": "cd \"/d/File Share\"; f=ai-chats/Company_Search_Chat.md; wc \"$f\"; head -c 2500 \"$f\"; echo; echo ....; grep -niE \"claude code|vasundra|typo|prompt\" \"$f\" | cut -c1-220 | head -50; git status --short; git fetch -q origin; git log -1 --format=%h origin/main; git merge-base --is-ancestor extras origin/main && echo merged || echo \"not merged\"",
  "description": "Inspect the planning chat and the current state of main"
}
```

## Tool result

_2026-12-31T17:33:45.086Z_

```
 2983  6505 54182 ai-chats/Company_Search_Chat.md
# Company Search Project Strategy

[Shared conversation](https://chatgpt.com/share/6b368d6e-45ec-83ec-bc80-f9334956037c)

## 1 · You

See i want to build a project for placment slecteion they have gave me proper PS and wanted to solve   
  
# Company search  
  
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.  
  
FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.  
  
Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.  
  
There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by Thursday, 31 December at 11:59 pm India time.  
  
## The task: build a company search  
  
People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:  
  
- Find companies by name, old name or company number, even with a spelling mistake  
- Show enough to tell two similar companies apart  
- Filter by state and status  
- Make it clear when nothing matches, and what to try next  
  
[Download the company list (CSV)](https://careers.filesure.in/public/data/companies.csv)  
  
  
  
Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).  
  
  
  
How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:  
  
- How clear and pleasant it is to use, the first time, with no instructions  
- Layout, typography, spacing and colour  
- How it looks and works on a phone as well as on a laptop  
- What it shows when the input is empty, wrong, or very long  
  
## What to send  
  
1. Live link to the page. It must open for anyone, without signing in.  
2. Code repository. A public GitHub link, with all your code pushed.  
3. Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to se
....
15:Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what yo
39:- Layout, typography, spacing and colour  
47:3. Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.m
79:- How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.  
222:Visual direction: clean enterprise search, strong typography, restrained colours and excellent information hierarchy.  
329:Document prompts, evaluate outputs, catch AI mistakes and show corrections.  
2870:AI prompts, corrections and exported conversations  
4a61e7b
not merged
```

## Claude (thinking)

_2026-12-31T17:33:47.990Z_

It covers planning only, so the five moments stand. I'm naming ChatGPT in that section's opening line, then merging into `main` without switching branches, since the live site deploys from there.



## Claude used a tool: Bash

_2026-12-31T17:33:52.140Z_

```json
{
  "command": "cd \"/d/File Share\"; set -e\npython - <<'EOF'\nimport io\ns=io.open('README.md',encoding='utf8',newline='').read()\na='I built this with Claude Code: I set the rules, it wrote the code, and I checked the results.'\nassert s.count(a)==1\nio.open('README.md','w',encoding='utf8',newline='').write(s.replace(a,'I planned this with ChatGPT and built it with Claude Code: I set the rules, it wrote the code, and I checked the results.').replace('five times I had to correct it.','five times I had to correct Claude.'))\nEOF\n[ \"$(git branch --show-current)\" = extras ]\ngit commit -q README.md -F - <<'EOF'\nName both AI tools in the README\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nEOF\ngit push -q origin extras; git fetch -q origin\nT=$(git merge-tree --write-tree origin/main extras); [ \"$T\" = \"$(git rev-parse extras^{tree})\" ] && echo \"merged files equal extras exactly\"\nM=$(git commit-tree \"$T\" -p origin/main -p extras -F - <<'EOF'\nMerge branch 'extras': unknown numbers never match, \"Did you mean\", README with screenshots\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nEOF\n)\ngit push origin \"$M:refs/heads/main\" 2>&1 | tail -1\nfor i in $(seq 18); do s=$(gh api repos/Sudarshan357/company-search/commits/$M/status --jq '.state+\" \"+(.statuses|length|tostring)'); case \"$s\" in \"success \"[1-9]*|failure*|error*) break;; esac; sleep 5; done; echo \"Vercel: $s\"",
  "description": "Merge extras into main, push it and wait for the Vercel deployment"
}
```

## Tool result

_2026-12-31T17:35:03.955Z_

```
merged files equal extras exactly
   4a61e7b..685f217  685f21703c209f78d4fa6dc6c8734050f0641f36 -> main
Vercel: success 1
```

## Claude

_2026-12-31T17:35:05.505Z_

Vercel has deployed it. Now I'll run the same browser checks on the live site in a fresh, signed-out browser, and test the README links as well.

## Claude used a tool: Bash

_2026-12-31T17:35:09.950Z_

```json
{
  "command": "S=\"C:/Users/polsu/AppData/Local/Temp/claude/s/335975216670/scratchpad\"; L=https://company-search-ten-zeta.vercel.app; mkdir -p \"$S/live\"\n(node \"$S/check.mjs\" $L \"$S/live\" 2>&1 | sort | uniq -c | grep -E \"FAIL|failed|Error|ok\" | awk '/FAIL|failed|Error/{print} / ok /{n++} END{print n\" ok\"}') &\n(for q in kaveria+trading Everline+Foods Vasundhra+Chemicals U16488-TG-1997-PTC-100685 U16488TG1997PTC100686 Kaveriya+Traders Manthan+Logistics%2C+Telangana+branch; do curl -s -m 20 \"$L/api/search?q=$q\" | node -e 'const r=JSON.parse(require(\"fs\").readFileSync(0));console.log(process.argv[1],\"|\",r.status,\"| matches\",r.total,\"| closest\",r.closestTotal,\"|\",r.matches[0]?.reason.type??\"-\",\"|\",r.didYouMean??\"-\")' $q; done) &\n(cd \"/d/File Share\"; for p in docs/desktop.webp docs/near-twins.webp docs/no-match.webp docs/phone.webp ai-chats/2026-12-30-19-50-company-search-page-for-cas-and-lawyers-998892fb.md; do echo \"$(curl -s -m 30 -o /dev/null -w '%{http_code}' \"https://github.com/Sudarshan357/company-search/blob/main/$p\") $p\"; done; gh run list --branch main --limit 1 --json status,conclusion,headSha --jq '.[0]') &\nwait; date",
  "description": "Check the live site, the README searches and the GitHub links signed out"
}
```

## Claude used a tool: Bash

_2026-12-31T17:35:10.624Z_

```json
{
  "command": "netstat -ano | grep -E \":3123 .*LISTEN\"",
  "description": "Find my own test server on port 3123"
}
```

## Claude used a tool: ToolSearch

_2026-12-31T17:35:10.825Z_

```json
{
  "query": "select:TaskStop"
}
```

## Tool result

_2026-12-31T17:35:35.109Z_

```
200 docs/desktop.webp
kaveria+trading | ok | matches 6 | closest 0 | misspelling | -
200 docs/near-twins.webp
Everline+Foods | ok | matches 1 | closest 0 | exact_old_name | -
200 docs/no-match.webp
Vasundhra+Chemicals | ok | matches 5 | closest 0 | name_without_legal_form | -
200 docs/phone.webp
U16488-TG-1997-PTC-100685 | ok | matches 1 | closest 0 | exact_number | -
U16488TG1997PTC100686 | no_match | matches 0 | closest 1 | - | -
200 ai-chats/2026-12-30-19-50-company-search-page-for-cas-and-lawyers-998892fb.md
Kaveriya+Traders | no_match | matches 0 | closest 6 | - | Kaveriya Trading
{"conclusion":"success","headSha":"685f21703c209f78d4fa6dc6c8734050f0641f36","status":"completed"}
Manthan+Logistics%2C+Telangana+branch | ok | matches 7 | closest 0 | name_without_legal_form | -
      1 0 failed
26 ok
Thu Dec 31 23:05:34 IST 2026
```

## Tool result

_2026-12-31T17:35:35.646Z_

```
  TCP    0.0.0.0:3123           0.0.0.0:0              LISTENING       116660
  TCP    [::]:3123              [::]:0                 LISTENING       116660
```

## Tool result

_2026-12-31T17:35:35.663Z_

```
[tool_reference not included]
```

## Claude used a tool: TaskStop

_2026-12-31T17:35:37.559Z_

```json
{
  "task_id": "bls45j599"
}
```

## Tool result

_2026-12-31T17:35:37.699Z_

```
{"message":"Successfully stopped task: bls45j599 (cd \"/d/File Share\"; exec npx next start -p 3123)","task_id":"bls45j599","task_type":"local_bash","command":"cd \"/d/File Share\"; exec npx next start -p 3123"}
```

## Claude used a tool: Bash

_2026-12-31T17:35:38.127Z_

```json
{
  "command": "sleep 1; netstat -ano | grep -E \":3123 .*LISTEN\" || echo \"3123 is free\"; cd \"/d/File Share\"; git status -sb | head -5",
  "description": "Confirm my test server stopped and the tree is clean"
}
```

## Tool result

_2026-12-31T17:35:39.559Z_

```
  TCP    0.0.0.0:3123           0.0.0.0:0              LISTENING       116660
  TCP    [::]:3123              [::]:0                 LISTENING       116660
## extras...origin/extras
```

## Claude

_2026-12-31T17:35:41.381Z_

The task stopped, but its server process is still running. I'll confirm it's mine and stop it.

## Claude used a tool: PowerShell

_2026-12-31T17:35:42.917Z_

```json
{
  "command": "$p = Get-CimInstance Win32_Process -Filter \"ProcessId=116660\"; $p.CommandLine; if ($p.CommandLine -match 'next' -and $p.CommandLine -match '3123') { Stop-Process -Id 116660 -Force -Confirm:$false; Start-Sleep 1 }; if (Get-NetTCPConnection -LocalPort 3123 -State Listen -ErrorAction SilentlyContinue) { 'still listening' } else { '3123 is free' }; exit 0",
  "description": "Stop my leftover test server on port 3123"
}
```

## Tool result

_2026-12-31T17:35:51.091Z_

```
"node"   "D:\File Share\node_modules\.bin\\..\next\dist\bin\next" start -p 3123
3123 is free
```

## Claude

_2026-12-31T17:35:57.686Z_

Everything on your list is live except the check on a real phone, which only you can do. All 583 tests and GitHub's checks pass. The [live site](https://company-search-ten-zeta.vercel.app) opens in a signed-out browser and shows the new version.

| Item | Result |
|---|---|
| Unknown number | `U16488TG1997PTC100686` now says no match, with Manthan Logistics under "Closest names (not a match)". It still counts as a match, labelled as the closest number, if the right name is typed beside it. |
| Traders / Trading | Shows "Did you mean Kaveriya Trading?", which you can tap. I didn't count it as a close spelling, because it's a different word. |
| "branch", "office", "head office" | Ignored. The Telangana search shows all 7 Manthan Logistics companies, Telangana first. |
| Number with dashes | Already worked; I added more tests. |
| "17 of at least 40" | Now just says 17. I didn't write the missing 23, because they'd be AI searches labelled as hand-written. |
| README | Has "Try these searches" (all four kinds), four screenshots and "How I used AI". |

The quality report now has 0 failures. I also changed one of its rules: 100 searches with a wrong digit used to pass when the closest company was shown as a match, and now pass only when nothing is. [ARCHITECTURE.md](ARCHITECTURE.md) says so.

**Before 11:59 pm:**
1. **Read "How I used AI" in the [README](README.md).** I wrote it in your voice from your chat messages. Change anything that isn't how you remember it, because they may ask you about it.
2. **Try the live site on your phone:** the filters, `Kaveriya Traders` and a very long input. These passed at phone size in a desktop browser, but that isn't a real phone.
3. **Export this chat into `ai-chats`.** It isn't there yet, and the brief asks for every conversation. Remove private details first, as you did with the others.
4. **Send the video** along with your links. Without it, they won't review the project.

I pushed to `main` because the live site deploys from it. Another chat was also committing in this folder around 11 pm; its work is included, but don't let two chats edit at once now.

## User

_2026-12-31T17:37:16.505Z_

<ide_opened_file>The user opened the file c:\Users\polsu\AppData\Local\Temp\claude\s\335975216670\scratchpad\shots\laptop-near-twins.png in the IDE. This may or may not be related to the current task.</ide_opened_file>

## User

_2026-12-31T17:37:16.505Z_

make md file of it and push in ai chats\

## Claude

_2026-12-31T17:37:20.648Z_

I'll export this chat word for word with the same script as the others, then check it for private details before anything goes public.

## Claude used a tool: Bash

_2026-12-31T17:37:25.498Z_

```json
{
  "command": "cd \"/d/File Share\"; S=\"C:/Users/polsu/AppData/Local/Temp/claude/s/335975216670/scratchpad\"; O=\"C:/Users/polsu/AppData/Local/Temp/claude/s/175004080492/scratchpad\"\nsed \"s#^for (const f of walk(src)) {#for (const f of walk(src).filter((x) => path.basename(x).startsWith('03e5bb4e'))) {#\" \"$O/export-chats.mjs\" > \"$S/export-one.mjs\"; rm -rf \"$S/export\"; node \"$S/export-one.mjs\" \"$S/export\"\nf=$(ls \"$S\"/export/*.md); wc \"$f\"; grep -n \"^## User\" \"$f\"\necho \"--- private?\"; grep -noiE \"[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}|[personal details removed]|polsudarshan[a-z0-9-]*|(gh[pousr]_|sk-|github_pat_)[A-Za-z0-9_-]+|192\\.168\\.[0-9.]+|d--[A-Za-z-]+|(password|secret|api.?key) *[:=] *\\S+\" \"$f\" | cut -d: -f2- | sort | uniq -c | sort -rn | head -50\necho \"--- how earlier exports were cut\"; grep -hoE \".{0,90}\\[personal details removed\\].{0,40}\" ai-chats/*.md | sort | uniq -c | sort -rn | head -25\necho \"--- already public in the other chats\"; for w in polsu [personal details removed] polsudarshan 'd--T' '192\\.168'; do echo \"$w $(grep -ohE \"$w\" ai-chats/2026*.md | wc -l)\"; done; git status -sb; git fetch -q; git log -1 --format=%h origin/main",
  "description": "Export this chat outside the repository and scan it for private details"
}
```
