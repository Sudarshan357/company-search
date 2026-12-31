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

The AI chats for this project are in [ai-chats](ai-chats). The Claude Code chats were exported by a script from the saved chat files, and the ChatGPT chats with a chat exporter. The prompts, replies and mistakes are as they happened. Private details, such as personal file lists and account names, were cut and marked "[personal details removed]". Pictures are marked "not included".
