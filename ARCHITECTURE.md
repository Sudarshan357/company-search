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
4. **Match** ([search/index.ts](src/lib/search/index.ts)). Every company's number, name and old name is compared. Nothing contains "kaveria", so a second pass allows small spelling mistakes. "kaveria" is one letter from "kaveriya", so six companies match. If the text had included a state or a word like "The", [extra-words.ts](src/lib/search/extra-words.ts) would have tried again without it.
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

## What would change for FileSure's full register

Checking every row on every search is fine for 600 companies, but the work grows with the list. For the full register:

- **Storage and search:** a database holds the records, and a search index (OpenSearch, or PostgreSQL with trigram matching) finds perhaps 200 candidates. The ranking rules here then order those, so results stay explainable.
- **Counts:** "5 companies have this exact name" must come from an indexed query on the cleaned name, not from the candidates, or it could be wrong.
- **Data updates:** new filings arrive as a stream of changes. Bad records are set aside and reported instead of stopping everything.
- **Company pages:** built on first visit and cached, then refreshed when the record changes.
- **Data model:** a company can have several old names, each with dates, and LLPs have a different number format. Today's checks accept only what is in this CSV.
- **Operations:** rate limits on the API, monitoring, and a log of searches that found nothing, to improve matching.

The page and the API's request and response could stay much as they are. The search module is the part to replace, and its tests describe what the replacement must do.
