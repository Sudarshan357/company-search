# Company search

Find an Indian company by name, old name or company number, and be sure it is the right one.

Many companies share a name: in this list of 600 made-up companies, 308 have exactly the same name as at least one other. Some old names now belong to a different company. So the page never quietly picks one. It shows every match, says why each one matched, and puts the details that tell them apart side by side.

## What it does

- **Search** by current name, old name or company number, spelling mistakes included.
- **Paste** a company number with or without the name around it. The page warns if the name and number belong to different companies.
- **Filter** by state and status, or browse with a filter alone. The page says when a filter is hiding matches.
- **List by letter:** typing one letter lists every company that starts with it.
- **Say how sure it is**, for example "5 companies have this exact name" or "Showing results for **Kaveriya** Trading" when it corrected the spelling.
- **Suggest, without pretending.** If nothing matches but the main word fits, it lists "Closest names (not a match)".
- **Show each company on its own page**, with a number to copy, a link to share, and similar companies with the differences highlighted.

Some searches to try:

| Search | What it shows |
|---|---|
| `Vasundhra Chemicals` | Five companies with one name |
| `Udayan Healthcare Limited` | Current names first, then a company that used to have the name |
| `kaveria trading` | A spelling mistake |
| `Everline Foods` | A match on an old name |
| `CIN: U16488TG1997PTC100685` | A pasted company number |
| `Manthan Logistics Telangana` | A state typed with the name |
| `Delhi Foods` | A state typed first |
| `Yashodeep Agro 1985` | A year typed after the name |
| `Kaveriya Traders` | No match, with suggestions |
| `Zomato` | No match, and nothing to suggest |

## Run it

You need Node.js 24.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm test` | Checks the CSV, then runs all tests |
| `npm run typecheck` | Checks the types |
| `npm run quality` | Measures how often a search shows the right company, and lists every failure |
| `npm run scale` | Measures speed and memory with up to 100,000 made-up companies (about 3 minutes) |
| `npm run build` | Checks the CSV and makes the production build |
| `npm start` | Serves the production build |

There are no environment variables, accounts or databases to set up.

To change the data, edit `companies.csv` and rebuild. If a row is invalid, the build stops and gives the line number.

## Main decisions

- **Ranking follows fixed rules, not a score.** The order is exact number, exact name, same name with another legal form, exact old name, partial match, close spelling. Anyone can explain why one result is above another.
- **"Pvt Ltd" equals "Private Limited", but "Limited" does not.** They are different kinds of company.
- **Spelling is forgiven only when nothing matches as typed,** and by one or two letters per word at most. Every word typed must fit. Words typed without a space ("vasundraelect") find the same companies as with the space, and every part must be a real word from the list.
- **Extra words are dropped only when nothing matches with them,** and only known ones: a state, a status, a year, or words like "The", "find" and "company details". The page says what it left out.
- **A typed state is a hint, not a filter.** Its companies come first and the rest stay below. If it disagrees with the State filter, the filter wins and the page says so. A state typed first ("Delhi Foods") counts as a state only when nothing matches the full text.
- **A year typed after the name works the same way.** Companies registered that year come first. If both are typed, the state comes before the year.
- **When a name and number disagree, the page shows both** and leaves the choice to the person. It warns only if the text names another company in the list. Otherwise it says it could not confirm the name.
- **Companies with the same name are listed by state and date.** The page does not guess which one is "better".
- **No database.** The CSV is 61 KB, so it is searched in memory. See [ARCHITECTURE.md](ARCHITECTURE.md) for what changes at full scale.
- **The search is our own small module, not a library.** General fuzzy search lets common words like "Foods" and "Private Limited" outweigh the word that matters.

## Known limits

- The CSV has no name-change dates, so the page can say "Formerly X" but not when.
- Names must be typed in English letters.
- A real but different word can count as a close spelling: "Chandra Textiles" finds Chandika Textiles, labelled as a close spelling.
- Words like "branch" are not ignored: "Manthan Logistics, Telangana branch" finds no match and only suggests the closest names. Ignoring more words risks dropping part of a real name.
