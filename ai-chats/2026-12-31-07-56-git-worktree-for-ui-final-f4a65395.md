# Git worktree for ui-final

## User

_2026-12-31T07:56:54.587Z_

<ide_opened_file>The user opened the file d:\File Share\src\app\layout.tsx in the IDE. This may or may not be related to the current task.</ide_opened_file>

## User

_2026-12-31T07:56:54.587Z_



<pasted_content id="aa4b">
Another Claude Code session is working in this folder on the branch "joined-words". Don't edit, switch branches or run git commands that change anything in this folder.

Create a separate copy with git worktree at D:\company-search-ui, on a new branch called "ui-final", starting from main. If "ui-final" already exists, tell me and stop. Install what it needs there, use port 3001, and do all your work only in that folder.

Don't touch the search or API files. Don't merge or push.

When the copy is ready and all tests pass there, stop and wait for my design instructions.
</pasted_content id="aa4b">


## Claude

_2026-12-31T07:56:57.076Z_

I'll check first, using read-only commands, whether the branch or folder already exists and what the project needs.

## Claude used a tool: Bash

_2026-12-31T07:56:59.376Z_

```json
{
  "command": "cd \"/d/File Share\"; echo \"--branches\"; git branch -a -vv; echo \"--worktrees\"; git worktree list; echo \"--target\"; ls -la /d/company-search-ui 2>&1; echo \"--files on main\"; git ls-tree --name-only main; echo \"--package.json\"; git show main:package.json; echo \"--ignored\"; git --no-optional-locks status --short --ignored; echo \"--env names\"; for f in .env*; do [ -f \"$f\" ] && echo \"$f\" && sed 's/=.*/=<hidden>/' \"$f\"; done; echo \"--port 3001\"; netstat -ano | grep \":3001 \"; node -v; cat \"/c/Users/polsu/.claude/projects/d--File-Share/memory/main-is-frozen.md\"",
  "description": "Check branches, worktrees, target folder and project setup"
}
```

## Claude used a tool: Bash

_2026-12-31T07:56:59.857Z_

```json
{
  "command": "cd \"/d/File Share\"; git show main:README.md",
  "description": "Read the README on main"
}
```

## Tool result

_2026-12-31T07:57:03.228Z_

```
--branches
* joined-words                    ab6e2c5 Split words typed without a space when nothing else matches
  main                            0415bb4 [origin/main] Merge the stronger search and the new design
  stronger-backend                58d98e9 [origin/stronger-backend: ahead 11] Add 69 AI-written searches to the quality report as their own group
  ui-polish                       f53fee3 Keep everything on screen when a phone's text is set to 200%
  remotes/origin/HEAD             -> origin/main
  remotes/origin/main             0415bb4 Merge the stronger search and the new design
  remotes/origin/stronger-backend 13b89f1 Say what a misspelt search was corrected to
--worktrees
D:/File Share ab6e2c5 [joined-words]
--target
ls: cannot access '/d/company-search-ui': No such file or directory
--files on main
.gitattributes
.gitignore
ARCHITECTURE.md
PS.md
README.md
companies.csv
next.config.ts
package-lock.json
package.json
postcss.config.mjs
quality
scale
scripts
src
tests
tsconfig.json
--package.json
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
--ignored
 M ARCHITECTURE.md
 M README.md
 M src/lib/search/index.ts
 M src/lib/search/split-words.ts
 M tests/joined-words.test.ts
?? quality/joined-words-changes.txt
!! .next/
!! AGENTS.md
!! next-env.d.ts
!! node_modules/
!! screenshots/
!! src/data/
!! tsconfig.tsbuildinfo
--env names
--port 3001
v24.14.0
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
```

## Tool result

_2026-12-31T07:57:03.565Z_

````
# Company search

Find an Indian company by name, old name or company number, and be sure it is the right one.

Many companies share a name: in this list of 600 made-up companies, 308 have exactly the same name as at least one other. Some old names now belong to a different company. So the page never quietly picks one. It shows every match, says why each one matched, and puts the details that tell them apart side by side.

## What it does

- **Search** by current name, old name or company number, spelling mistakes included.
- **Paste** a company number with or without the name around it. The page warns if the name and number belong to different companies.
- **Filter** by state and status, or browse with a filter alone. The page says when a filter is hiding matches.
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
- **Spelling is forgiven only when nothing matches as typed,** and by one or two letters per word at most. Every word typed must fit.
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
````

## Claude

_2026-12-31T07:57:06.047Z_

Neither the branch nor the folder exists yet, so I'll create the copy and install.

## Claude used a tool: Bash

_2026-12-31T07:57:07.253Z_

```json
{
  "command": "cd \"/d/File Share\" && git worktree add -b ui-final \"D:/company-search-ui\" main && cd /d/company-search-ui && npm ci 2>&1 | tail -15; echo \"--state\"; git branch --show-current; git log -1 --oneline; git status --short",
  "description": "Create the ui-final worktree from main and install packages",
  "timeout": 600000
}
```

## Tool result

_2026-12-31T07:58:37.629Z_

```
Preparing worktree (new branch 'ui-final')
HEAD is now at 0415bb4 Merge the stronger search and the new design

added 81 packages, and audited 88 packages in 1m

19 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
--state
ui-final
0415bb4 Merge the stronger search and the new design
Shell cwd was reset to d:\File Share
```

## Claude

_2026-12-31T07:58:42.602Z_

The copy is ready at the same commit as main. Both the tests and the type check start by rebuilding the data, so I'll build it once and then run the two side by side.

## Claude used a tool: Bash

_2026-12-31T07:58:44.850Z_

```json
{
  "command": "cd /d/company-search-ui || exit 1\nL=\"/c/Users/polsu/AppData/Local/Temp/claude/s/066130822865/scratchpad\"; mkdir -p \"$L\"\nnpm run build:data 2>&1 | tail -5 || exit 1\n( time npm test --ignore-scripts ) >\"$L/test.log\" 2>&1 & T=$!\n( time npm run typecheck --ignore-scripts ) >\"$L/types.log\" 2>&1 & C=$!\nwait $T; echo \"tests exit $?\"; wait $C; echo \"typecheck exit $?\"\necho \"--tests\"; tail -45 \"$L/test.log\"; echo \"--types\"; tail -25 \"$L/types.log\"\necho \"--state\"; git status --short; netstat -ano | grep \":3001 \"",
  "description": "Build data once, then run tests and type check in parallel",
  "timeout": 600000
}
```

## Tool result

_2026-12-31T07:59:05.184Z_

```
> company-search@0.1.0 build:data
> tsx scripts/build-data.ts

Checked 600 companies and wrote src/data/companies.json
tests exit 0
typecheck exit 0
--tests

> company-search@0.1.0 test
> vitest run


 RUN  v5.1.2 D:/company-search-ui


 Test Files  12 passed (12)
      Tests  361 passed (361)
   Start at  13:28:51
   Duration  13.07s (tests 71%, transform 15%, import 13%, worker 1%)


real	0m16.638s
user	0m0.229s
sys	0m0.243s
--types

> company-search@0.1.0 typecheck
> tsc --noEmit


real	0m3.285s
user	0m0.229s
sys	0m0.213s
--state
```

## Claude

_2026-12-31T07:59:07.014Z_

Everything passes. Now I'll start the app on port 3001 and check that it answers.

## Claude used a tool: Bash

_2026-12-31T07:59:07.924Z_

```json
{
  "command": "cd /d/company-search-ui && npm run dev -- -p 3001",
  "description": "Start the dev server on port 3001 in the new copy",
  "run_in_background": true
}
```

## Claude used a tool: Bash

_2026-12-31T07:59:09.839Z_

```json
{
  "command": "curl -s -o /dev/null --retry 20 --retry-delay 1 --retry-connrefused --max-time 60 -w \"home %{http_code} in %{time_total}s\\n\" http://localhost:3001/\ncurl -s --max-time 30 \"http://localhost:3001/?q=Everline+Foods\" | grep -o \"Everline Foods\" | sort | uniq -c\ncd /d/company-search-ui; echo \"--copy\"; git status --short; git branch --show-current\ncd \"/d/File Share\"; echo \"--original\"; git branch --show-current; git log -1 --oneline; git --no-optional-locks status --short",
  "description": "Check the app responds and both folders are in the expected state",
  "timeout": 120000
}
```

## Tool result

_2026-12-31T07:59:10.047Z_

```
Command running in background with ID: bo17ln1ei. Output is being written to: C:\Users\polsu\AppData\Local\Temp\claude\7b278a13fbe7c968\f4a65395-e9c4-47c3-8c57-15931f845d03\tasks\bo17ln1ei.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains d:\File Share; directory changes made by the backgrounded command do not apply to subsequent commands.
```

## Tool result

_2026-12-31T07:59:25.146Z_

```
home 200 in 10.694799s
      2 Everline Foods
--copy
ui-final
--original
joined-words
293bf91 Make joined words find the same companies as spaced ones
```

## Claude

_2026-12-31T07:59:29.105Z_

The separate copy is ready at `D:\company-search-ui`, on the new branch `ui-final`, and all 361 tests pass there. The type check passes too.

- **Starting point:** it matches `main` exactly (commit 0415bb4). No files have been changed, and nothing has been merged or pushed.
- **App:** it's running at http://localhost:3001. The home page loads, and a test search for "Everline Foods" shows that company. To start it again later, run `npm run dev -- -p 3001` in that folder.
- **Original folder:** I only used it to create the copy. It's still on `joined-words`, where the other session has since committed its work (293bf91). That commit isn't in `ui-final`.

I'll work only in the new folder and leave the search and API files alone. I'm ready for your design instructions.

## User

_2026-12-31T08:05:02.328Z_

Stop the app on port 3001. If D:\company-search-ui has no changes or new commits, remove that worktree and delete the "ui-final" branch. If there is any work in it, don't delete anything and tell me.

## Claude

_2026-12-31T08:05:04.970Z_

I'll load the tool that stops the app, and check the copy for any work at the same time.

## Claude used a tool: ToolSearch

_2026-12-31T08:05:05.264Z_

```json
{
  "query": "select:TaskStop"
}
```

## Tool result

_2026-12-31T08:05:05.271Z_

```
[tool_reference not included]
```

## Claude used a tool: Bash

_2026-12-31T08:05:07.501Z_

```json
{
  "command": "cd /d/company-search-ui || exit 1; echo \"--branch\"; git branch --show-current; echo \"--status incl. ignored\"; git status --short --ignored; echo \"--commits not on main\"; git log --oneline main..ui-final; git rev-parse main ui-final; echo \"--reflog\"; git reflog show ui-final; echo \"--stash\"; git stash list; echo \"--hidden flags\"; git ls-files -v | grep -v '^H'; echo \"--worktrees\"; git worktree list; echo \"--ignored contents\"; ls -la . src/data; echo \"--port\"; netstat -ano | grep \":3001 \"",
  "description": "Check the copy for changes, commits and ignored files"
}
```

## Tool result

_2026-12-31T08:05:10.084Z_

```
--branch
ui-final
--status incl. ignored
!! .next/
!! AGENTS.md
!! next-env.d.ts
!! node_modules/
!! src/data/
!! tsconfig.tsbuildinfo
--commits not on main
0415bb410e687d5ec3cbc02bbba6667ab896d92a
0415bb410e687d5ec3cbc02bbba6667ab896d92a
--reflog
0415bb4 ui-final@{0}: branch: Created from main
--stash
--hidden flags
--worktrees
D:/File Share        87f7781 [joined-words]
D:/company-search-ui 0415bb4 [ui-final]
--ignored contents
.:
total 462
drwxr-xr-x 1 polsu 197609      0 Dec 31 13:29 .
drwxr-xr-x 1 polsu 197609      0 Dec 31 13:27 ..
-rw-r--r-- 1 polsu 197609     55 Dec 31 13:27 .git
-rw-r--r-- 1 polsu 197609     19 Dec 31 13:27 .gitattributes
-rw-r--r-- 1 polsu 197609    169 Dec 31 13:27 .gitignore
drwxr-xr-x 1 polsu 197609      0 Dec 31 13:29 .next
-rw-r--r-- 1 polsu 197609   1028 Dec 31 13:29 AGENTS.md
-rw-r--r-- 1 polsu 197609   6474 Dec 31 13:27 ARCHITECTURE.md
-rw-r--r-- 1 polsu 197609   4977 Dec 31 13:27 PS.md
-rw-r--r-- 1 polsu 197609   4721 Dec 31 13:27 README.md
-rw-r--r-- 1 polsu 197609  61117 Dec 31 13:27 companies.csv
-rw-r--r-- 1 polsu 197609    303 Dec 31 13:29 next-env.d.ts
-rw-r--r-- 1 polsu 197609    123 Dec 31 13:27 next.config.ts
drwxr-xr-x 1 polsu 197609      0 Dec 31 13:29 node_modules
-rw-r--r-- 1 polsu 197609 116346 Dec 31 13:27 package-lock.json
-rw-r--r-- 1 polsu 197609    960 Dec 31 13:27 package.json
-rw-r--r-- 1 polsu 197609     60 Dec 31 13:27 postcss.config.mjs
drwxr-xr-x 1 polsu 197609      0 Dec 31 13:27 quality
drwxr-xr-x 1 polsu 197609      0 Dec 31 13:27 scale
drwxr-xr-x 1 polsu 197609      0 Dec 31 13:27 scripts
drwxr-xr-x 1 polsu 197609      0 Dec 31 13:28 src
drwxr-xr-x 1 polsu 197609      0 Dec 31 13:27 tests
-rw-r--r-- 1 polsu 197609    743 Dec 31 13:27 tsconfig.json
-rw-r--r-- 1 polsu 197609 202595 Dec 31 13:28 tsconfig.tsbuildinfo

src/data:
total 120
drwxr-xr-x 1 polsu 197609      0 Dec 31 13:28 .
drwxr-xr-x 1 polsu 197609      0 Dec 31 13:28 ..
-rw-r--r-- 1 polsu 197609 120863 Dec 31 13:29 companies.json
--port
  TCP    0.0.0.0:3001           0.0.0.0:0              LISTENING       93928
  TCP    [::]:3001              [::]:0                 LISTENING       93928
Shell cwd was reset to d:\File Share
```

## Claude

_2026-12-31T08:05:12.088Z_

There's no work in the copy: no changes, no new commits, only generated files. I'll stop the app now.

## Claude used a tool: TaskStop

_2026-12-31T08:05:12.325Z_

```json
{
  "task_id": "bo17ln1ei"
}
```

## Tool result

_2026-12-31T08:05:12.386Z_

```
{"message":"Successfully stopped task: bo17ln1ei (cd /d/company-search-ui && npm run dev -- -p 3001)","task_id":"bo17ln1ei","task_type":"local_bash","command":"cd /d/company-search-ui && npm run dev -- -p 3001"}
```

## Claude used a tool: Bash

_2026-12-31T08:05:18.193Z_

```json
{
  "command": "sleep 2; if netstat -ano | grep \":3001 \" | grep LISTENING; then echo \"STILL RUNNING - nothing removed\"; powershell -NoProfile -Command \"Get-CimInstance Win32_Process -Filter 'ProcessId=93928' | Select-Object ProcessId,ParentProcessId,CommandLine | Format-List\"; exit 0; fi\necho \"port 3001 free\"\ncd \"/d/File Share\" && [ -z \"$(git -C /d/company-search-ui status --short)\" ] && [ \"$(git rev-parse ui-final)\" = \"$(git rev-parse main)\" ] && git worktree remove \"D:/company-search-ui\" && git branch -d ui-final\necho \"exit $?\"; git worktree list; git branch; ls -d /d/company-search-ui 2>&1",
  "description": "Confirm the app stopped, then remove the clean worktree and its branch",
  "timeout": 120000
}
```

## Tool result (error)

_2026-12-31T08:05:30.424Z_

```
Exit code 2
port 3001 free
Deleted branch ui-final (was 0415bb4).
exit 0
D:/File Share 87f7781 [joined-words]
* joined-words
  main
  stronger-backend
  ui-polish
ls: cannot access '/d/company-search-ui': No such file or directory
```

## Claude

_2026-12-31T08:05:32.775Z_

The app on port 3001 is stopped, and both the `D:\company-search-ui` worktree and the `ui-final` branch are gone.

I checked before deleting. There were no changed files and no new commits, and the branch was still identical to `main`. The only extras were generated files, such as installed packages and build output.

Your original folder is still on `joined-words`, and `main` hasn't changed.
