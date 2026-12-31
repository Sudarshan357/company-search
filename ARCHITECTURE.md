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

**When step 4 finds nothing as typed,** the search tries again in a fixed order and says what it changed. It leaves out a state, status, year or words like "The" and "branch" ([extra-words.ts](src/lib/search/extra-words.ts)), then forgives spelling, then reads a first word such as "Delhi" as a state, then shortens repeated letters. If there is still nothing, or only close spellings, it splits joined words such as "vasundraelect" ([split-words.ts](src/lib/search/split-words.ts)). Every part must then be in the name found, or be a full state name. Last of all, it corrects the first word if one company's first word is clearly the closest, so "vasunmdr" finds Vasundhra, or if one clearly sounds the same, so "yasodip agro" finds Yashodeep Agro ([correct-first-word.ts](src/lib/search/correct-first-word.ts)).

## Two-step search

**Step 1: real matches.** The search first looks for names that fit without changing any spelling. They are listed in a fixed order: exact name, the same name without its ending, the same name with a different ending, the same for old names, then names that only contain the words. If anything is found, the search stops there, so a guess is never mixed in with real matches. Extra words such as "The" may be left out in this step. If a state or year was typed, its companies move to the top.

**Step 2: guesses.** Only when step 1 finds nothing does the search forgive spelling and missing spaces, in the order described above. Every name found by changing the spelling is marked `misspelling`, however well it fits after the correction. One case here isn't a guess about spelling: in "Delhi Foods", Delhi is read as a state, and the companies are ordinary matches for "Foods". When every result corrects to the same words, the page shows what the right spelling would show, in the same order.

A company number is stricter. If nobody has the number, the page says so. A number with at most two mistakes goes under "Closest names (not a match)", and counts as a match only when that company's own name is typed beside it.

**Why it is automatic.** Someone who mistypes a name should not have to notice the mistake, or press "Did you mean", to see the company. It is safe because it only happens when the other choice is an empty page, and because the page says so.

**How the page tells the user:**

| What happened | What the page says |
|---|---|
| Every result corrects to the same words | "Showing results for **Vasundhra**", with the corrected words in bold, then: No company matches "vasunmdr" as typed |
| The results correct to different names, as with `kaveria t` | "No exact match, showing close spellings" |
| Nobody has the company number | "No company matches" it, with a close number under "Closest names (not a match)" |
| The same, with the right name beside it | "No company has this number, showing the closest one" |
| Every word is related to a real name, as in `Kaveriya Traders` | "Did you mean Kaveriya Trading?" |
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
| Hand-written (17) | 12 (70.5%) | 17 (100%) |
| Generated from the list (2,244) | 2,230 (99.3%) | 2,244 (100%) |
| All failures | 19 | 0 |

Three fixes made the difference: "in" before a state ("Foods in Delhi") was read as the start of "India", a year did not put its companies first, and "textile companies in Kerala" found nothing. One of them exposed a gap in the report itself, which had accepted wrong companies when the right one was missing. Counted the stricter way used today, the old search had 44 failures, not 19.

The last failure was "Manthan Logistics, Telangana branch", fixed by leaving out words such as "branch" and "head office".

One expected answer changed later. 100 generated searches have a company number with one wrong digit. They used to pass when the closest company was shown as a match. Now they pass only when nothing is.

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
