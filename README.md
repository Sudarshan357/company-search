# Company search

Find an Indian company by name, old name or company number, and be sure it is the right one.

**Live:** https://company-search-ten-zeta.vercel.app

## Try these searches

| What to test | Search | What you should see |
|---|---|---|
| A misspelt name | [`kaveria trading`](https://company-search-ten-zeta.vercel.app/?q=kaveria+trading) | "Showing results for **Kaveriya** Trading" |
| An old name | [`Everline Foods`](https://company-search-ten-zeta.vercel.app/?q=Everline+Foods) | The company that used to have this name |
| Near-twins | [`Vasundhra Chemicals`](https://company-search-ten-zeta.vercel.app/?q=Vasundhra+Chemicals) | Five companies with one name. Open one to compare them |
| A company number | [`U16488-TG-1997-PTC-100685`](https://company-search-ten-zeta.vercel.app/?q=U16488-TG-1997-PTC-100685) | The exact company, with or without the dashes |
| A number nobody has | [`U16488TG1997PTC100686`](https://company-search-ten-zeta.vercel.app/?q=U16488TG1997PTC100686) | No match, with the closest one marked as not a match |
| A name that isn't listed | [`Kaveriya Traders`](https://company-search-ten-zeta.vercel.app/?q=Kaveriya+Traders) | No match, and "Did you mean Kaveriya Trading?" |

## Screenshots

![Home page on a laptop, with the search box, filters and the list of companies](docs/desktop.webp)

**Near-twins:** five companies share this name, so the details that differ are underlined.

![Four other companies called Vasundhra Chemicals Private Limited, with state, date and capital underlined](docs/near-twins.webp)

**No match:** the page says so, and suggests what to try next.

![Search for Kaveriya Traders: no company matches, did you mean Kaveriya Trading](docs/no-match.webp)

**On a phone:** a corrected spelling.

<img src="docs/phone.webp" width="300" alt="Search for kaveria trading on a phone, showing results for Kaveriya Trading">

## About it

Built for FileSure's take-home project ([the brief](PS.md)). The 600 companies in `companies.csv` are made up, and 308 of them share their exact name with at least one other. So the page never quietly picks one: it shows every match, says why it matched, and puts the details that tell them apart side by side.

## What it does

- **Search** by name, old name or company number. Spelling mistakes, missing spaces and pasted text are fine.
- **Narrow down** with a state or year typed after the name, or with the filters. The page says when a filter hides matches.
- **Say how sure it is:** "5 companies have this exact name", or "Showing results for **Kaveriya** Trading" when it corrected the spelling.
- **Compare** on each company's page: similar companies are listed with the differences underlined.
- **Saved companies:** bookmark any company and find it again on the Saved page. Only the company numbers are kept, in your own browser, so they don't follow you to another device.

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
- **A weak guess is never a match.** It goes under "Closest names (not a match)". The same is true of a company number that is one digit off.
- **A typed state or year is a hint.** Those companies come first and the rest stay below.
- **If a name and number disagree, show both** and let the person decide.
- **No database and no search library.** The list is 61 KB, so a small search module checks it in memory.

[ARCHITECTURE.md](ARCHITECTURE.md) follows one search from start to finish, with the measurements and what would change for a full register.

## Known limits

- The search is quick for up to about 5,000 companies. Above that, misspelt and unknown names get too slow. [ARCHITECTURE.md](ARCHITECTURE.md#how-far-this-design-goes) has the measurements and what to change first.
- A misspelt state joined to a name is not read: `manthanlogisticstelengana` finds nothing. With the spaces it works.
- A real but different word can count as a close spelling: `Chandra Textiles` finds Chandika Textiles, labelled as such.
- A few unlisted names that look like a listed one are corrected to it, such as Sahara to Sahyadriya. The page never shows them as an exact match.
- Smaller problems, such as six digits typed beside a name, are listed in [ARCHITECTURE.md](ARCHITECTURE.md#known-limits).
- Names must be in English letters, and the CSV has no dates for name changes.

## How I used AI

I planned this with ChatGPT and built it with Claude Code: I set the rules, it wrote the code, and I checked the results. These are five times I had to correct Claude. Times are as written in the chat file, in UTC.

1. **Its test typos were not real ones.** It reported that 2,400 names with random typos were all found. People don't make random typos, so I gave it six realistic searches, such as "Vasundhara Chemicals" and "Sahyadriya Health Care". "Kaveriya Infrastructure" found nothing. That was fixed, and all six became tests. [Main chat](ai-chats/2026-12-30-19-50-company-search-page-for-cas-and-lawyers-998892fb.md), 30 Dec, 20:33
2. **Pasted company numbers failed.** Its tests passed, but `CIN: U16488TG1997PTC100685` said "No company matches" although the company exists. Now the number is picked out of any text, and the page warns when the name beside it belongs to another company. [Main chat](ai-chats/2026-12-30-19-50-company-search-page-for-cas-and-lawyers-998892fb.md), 30 Dec, 21:13
3. **Its quality report was too kind.** For "Chandika Textiles in Uttar Pradesh" the right company was missing, yet the report counted the search as fine. It mentioned this below its scores but had not fixed it, so I had the expected answers made stricter. The old search then had 44 failures, not 19, and three fixes brought that to 1. [Main chat](ai-chats/2026-12-30-19-50-company-search-page-for-cas-and-lawyers-998892fb.md), 30 Dec, 22:04
4. **A missing space broke the search, and the first fix was not enough.** On the live site, "vasundraelect" found nothing. After the fix, "vasundhraelectricals" still showed 1 company where the spaced name shows 3. I set a rule: a missing space must never change the results. [Main chat](ai-chats/2026-12-30-19-50-company-search-page-for-cas-and-lawyers-998892fb.md), 31 Dec, 07:29 and 07:49
5. **Its summary left out checks I had asked for.** The table looked complete, but some of my searches weren't in it. I asked for those ten by name, and three of them failed, such as "yashodeep agro1985". They were fixed. [Main chat](ai-chats/2026-12-30-19-50-company-search-page-for-cas-and-lawyers-998892fb.md), 31 Dec, 08:06

## AI chats

The AI chats for this project are in [ai-chats](ai-chats). The Claude Code chats were exported by a script from the saved chat files, and the ChatGPT chats with a chat exporter. The prompts, replies and mistakes are as they happened. Private details, such as personal file lists and account names, were cut and marked "[personal details removed]". Pictures are marked "not included".
