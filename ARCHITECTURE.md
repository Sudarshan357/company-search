# Architecture

A Next.js app: one search page, one search API and one page per company. The data is checked at build time and held in memory.

```
companies.csv
   │  build: check every row, stop on any error
   ▼
companies.json ──► search module ──► /api/search ──► search page
              └──► 600 company pages, built ahead of time
```

## One search, from input to result

Someone types **"kaveria trading"** and picks **Karnataka**.

1. **Page** ([search-page.tsx](src/components/search-page.tsx), [use-search.ts](src/components/use-search.ts)). It waits for a 200 ms pause in typing, cancels any older request, and calls `/api/search?q=kaveria+trading&state=Karnataka`. The same search goes into the page address, so reload, back and sharing work.
2. **API** ([route.ts](src/app/api/search/route.ts), [search-request.ts](src/lib/api/search-request.ts)). It checks the input: some text or a filter, at most 150 characters, state and status from the known lists. Bad input gets a 400 with a readable message. The route contains no search logic.
3. **Clean the text** ([extract-numbers.ts](src/lib/search/extract-numbers.ts), [normalize.ts](src/lib/search/normalize.ts)). A company number anywhere in the text is pulled out and looked up directly; there is none here. Lower case, no punctuation, "Pvt Ltd" becomes "private limited", and the legal ending is separated from the name.
4. **Match** ([search/index.ts](src/lib/search/index.ts)). Every company's number, name and old name is compared. Nothing contains "kaveria", so a second pass allows small spelling mistakes. "kaveria" is one letter from "kaveriya", so six companies match. If the text had included a state or a word like "The", [extra-words.ts](src/lib/search/extra-words.ts) would have tried again without it. Joined words ("vasundraelect") are split by [split-words.ts](src/lib/search/split-words.ts) and searched again, so a missing space never changes which companies are shown. Every part must be in the name found, or be a full state name.
5. **Rank.** Matches are sorted by reason, and each keeps its reason: here, `misspelling`.
6. **Filter.** Karnataka leaves two companies. The other four are counted, not forgotten.
7. **Page.** It shows "Showing results for **Kaveriya** Trading", because every match corrects to the same words, then the two companies, and "Your filters are hiding 4 matches".

Opening one goes to `/company/<number>`. [related.ts](src/lib/search/related.ts) finds companies with similar names, and warns if the company's old name now belongs to someone else.

## What could go wrong

| Problem | What handles it |
|---|---|
| Bad data | The build stops and lists every bad row by line number |
| A slow answer arrives after a newer search | Older requests are cancelled |
| The API fails or the phone is offline | A clear message and "Try again" |
| A pasted name and number disagree | A warning, with both companies shown |
| A weak guess looks like a match | Suggestions are a separate field in the API, with their own label and style |
| A mistyped company link | A 404 page with a search box, already filled in |

Tests cover the CSV checks, the search rules, the API, the notices and the similar-name logic. Some run over all 600 companies: each must be found by its number, by its full name and by its old name.

## How far this design goes

Every search checks every company, so the work grows with the list. `npm run scale` measures it with made-up companies, in the same proportions as the real list. They are written to a temporary folder and deleted, so they never reach the repo or the live site.

| Companies | Load | Memory for the data | Whole process | Median search | p95 search | Slowest |
|---|---|---|---|---|---|---|
| 600 | 35 ms | 0.7 MB | 59 MB | 1.0 ms | 20 ms | 29 ms |
| 5,000 | 163 ms | 4.5 MB | 67 MB | 5.3 ms | 135 ms | 247 ms |
| 10,000 | 254 ms | 8.8 MB | 79 MB | 10 ms | 285 ms | 380 ms |
| 20,000 | 503 ms | 17 MB | 104 MB | 21 ms | 557 ms | 850 ms |
| 100,000 | 2,501 ms | 86 MB | 233 MB | 88 ms | **2,501 ms** | 2,994 ms |

Measured on 31 December 2026 on a laptop (Ryzen 5 6600H, Node 24), with 220 searches per size: 20 each of 11 kinds. This is the search alone, without the network. Load is reading the JSON and preparing the search. The live server will differ.

**It gets too slow at about 7,000 companies,** where p95 passes 200 ms. At about 40,000 it passes a second. The median hides this, because only two kinds of search are slow:

| At 100,000 companies | Median |
|---|---|
| Company number | 17 ms |
| Full name | 84 ms |
| Name with "in" and a state | 260 ms |
| Misspelt name | 1,600 ms |
| Name that is not in the list | 2,501 ms |

Both go through the second, spelling pass, which compares the typed words with every word of every name. Node handles one search at a time, so one slow search also holds up everyone else on that server.

**What I would change, in order.** None of this is built.

1. **Compare each different word once.** The 100,000 companies have 474,485 words in their names, but only 4,207 different ones. Find which of those are close to the typed word, then look up the companies that use them. This removes the main cost and keeps the rules and the ranking.
2. **Look up exact names and company numbers directly** instead of scanning for them.
3. **Load time** becomes the next limit: 2.5 seconds at 100,000 is a long wait for the first visitor after a server starts. That is the point to move the data out of memory, as below.

## What would change for FileSure's full register

For the full register, holding everything in memory stops making sense:

- **Storage and search:** a database holds the records, and a search index (OpenSearch, or PostgreSQL with trigram matching) finds perhaps 200 candidates. The ranking rules here then order those, so results stay explainable.
- **Counts:** "5 companies have this exact name" must come from an indexed query on the cleaned name, not from the candidates, or it could be wrong.
- **Data updates:** new filings arrive as a stream of changes. Bad records are set aside and reported instead of stopping everything.
- **Company pages:** built on first visit and cached, then refreshed when the record changes.
- **Data model:** a company can have several old names, each with dates, and LLPs have a different number format. Today's checks accept only what is in this CSV.
- **Operations:** rate limits on the API, monitoring, and a log of searches that found nothing, to improve matching.

The page and the API's request and response could stay much as they are. The search module is the part to replace, and its tests describe what the replacement must do.
