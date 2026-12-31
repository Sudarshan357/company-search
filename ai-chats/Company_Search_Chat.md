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
3. Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.  
4. A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.  
  
Without the AI chats and the video, the project is not reviewed.  
  
## The video: show us your project, as you would in a live interview  
  
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.  
  
  
  
We’d like to hear the story of your project:  
  
- What you built. Open the page and use it, the way a customer would.  
- How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.  
- The decisions you made. What did you choose, and why? What did you decide against?  
- How you steered the AI. What did you ask for, and where did you have to change its direction?  
- What the AI got wrong. Show us a real example.  
- How you fixed it. How did you notice, and what did you do?  
  
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.  
  
If you read from a script, we can’t take your project forward, because we can’t tell what you understand.  
  
## The next round: live, with your AI tools  
  
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.  
  
## What we look at  
  
- Does it work? We’ll search for misspelt names, old names and near-twins.  
- Is it well designed? Would a first-time visitor understand it and enjoy it?  
- How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.  
- Do you understand what you built? Can you explain it simply?

## 1 · ChatGPT

This is a very good placement opportunity, and I would approach it differently from a normal college mini-project.  
  
Our goal should be to build something that looks like an actual FileSure product, not just a search bar connected to a CSV.  
  
FileSure has explicitly said that they will assess how you use AI, how you validate its output, your architecture, functionality and design. So we need to demonstrate all five.  
  
I suggest we build this as a polished, production-style application with a strong search engine underneath it.  
  
1. Understanding the assignment  
  
The application needs to solve one central problem:  
  
A user might search for a company using:  
  
Its exact registered name.  
  
An incomplete name.  
  
A misspelled name.  
  
Its previous/old company name.  
  
Its company registration number (CIN).  
  
A name that is very similar to another company.  
  
And the application should still find the correct company.  
  
For example:  
  
User searches  
  
	  
  
Expected behaviour  
  
  
  
  
Reliance Industires  
  
	  
  
Find Reliance Industries  
  
  
  
  
Tata Motors  
  
	  
  
Find Tata Motors  
  
  
  
  
Old company name  
  
	  
  
Find the company under its current name  
  
  
  
  
CIN number  
  
	  
  
Find the exact company  
  
  
  
  
Completely unrelated text  
  
	  
  
Show a useful no-results state  
  
It also needs:  
  
State filters.  
  
Active/inactive status filters.  
  
Clear result information.  
  
Responsive desktop and mobile layouts.  
  
2. My recommended technology stack  
  
I recommend React because it will let us build a polished interface quickly and demonstrate frontend engineering skills.  
  
Frontend  
  
React + Vite  
  
TypeScript  
  
Tailwind CSS  
  
Lucide icons  
  
Search engine  
  
Fuse.js for fuzzy matching.  
  
Exact CIN matching.  
  
Current-name and former-name matching.  
  
Ranking and relevance scoring.  
  
Data  
  
Provided CSV dataset.  
  
Parse CSV into structured records.  
  
Client-side search for 600 companies.  
  
No unnecessary backend or database.  
  
Deployment  
  
GitHub for source code.  
  
Vercel for public hosting.  
  
Important: With only 600 records, we don't need a complicated backend. A well-designed client-side search system is sufficient. The important part is search accuracy and ranking.  
  
3. The design I want us to build  
  
The application should feel like a premium financial intelligence platform.  
  
   
Visual direction: clean enterprise search, strong typography, restrained colours and excellent information hierarchy.  
  
Proposed interface:  
  
A. Main search experience  
  
FileSure logo and navigation.  
  
Large search heading: "Find any Indian company."  
  
Search input with placeholder: "Search by company name, CIN or previous name..."  
  
Search suggestions and recent searches.  
  
Search button and clear button.  
  
B. Search results  
  
Each company result should show:  
  
Registered company name.  
  
CIN / registration number.  
  
Company status.  
  
State and registered office.  
  
Former company name, where available.  
  
A relevance indicator when the match is approximate.  
  
C. Filters  
  
State dropdown.  
  
Company status.  
  
Clear all filters.  
  
Result count.  
  
D. Important edge cases  
  
We must deliberately test:  
  
Empty search.  
  
One-character search.  
  
Misspelled company names.  
  
Very long search input.  
  
Exact CIN.  
  
Old company names.  
  
Two companies with almost identical names.  
  
No matching companies.  
  
Filters with zero results.  
  
4. Search engine architecture  
  
This is probably the most important technical part of the assignment.  
  
I don't want us to simply use Fuse.js and accept its first result. We should create a small search pipeline.  
  
User enters search query  
  
Example: Reliance Industires  
  
Query normalization  
  
Lowercase, trim spaces, normalize punctuation  
  
Search multiple fields  
  
Current name, former name, CIN  
  
Matching and ranking  
  
Exact match → prefix match → fuzzy match  
  
Apply state and status filters  
  
Ranked company results  
  
We should also ensure that searching a CIN gives priority to an exact CIN match over a fuzzy name match.  
  
5. How we'll maximize the assessment score  
  
Assessment  
  
	  
  
Our strategy  
  
  
  
  
AI steering – 35  
  
	  
  
Document prompts, evaluate outputs, catch AI mistakes and show corrections.  
  
  
  
  
Architecture – 20  
  
	  
  
Separate search logic, data handling, filters and UI components.  
  
  
  
  
Functionality – 20  
  
	  
  
Test spelling errors, old names, CIN and filters.  
  
  
  
  
Presentation – 15  
  
	  
  
Strong live demonstration and clear explanation.  
  
  
  
  
Design – 10  
  
	  
  
Premium responsive enterprise interface.  
  
One particularly important requirement: Do not manufacture an AI mistake for the video. We should actually document a mistake made during development, how we detected it and how we corrected it.  
  
6. Our development roadmap  
  
Dataset inspection  
  
Understand all 600 records, column names, missing values, old names, CIN formats and duplicates.  
  
Search engine  
  
Implement exact matching, fuzzy matching, ranking and filters.  
  
Frontend  
  
Build the complete FileSure interface, including responsive layouts and empty states.  
  
Testing  
  
Create a test suite with realistic misspellings, near-twins, old names and invalid queries.  
  
Deployment  
  
Push everything to GitHub and deploy through Vercel.  
  
Submission preparation  
  
Export actual AI conversations, record the demonstration and prepare submission links.  
  
7. First thing I need from you  
  
I tried accessing the CSV directly, but the download endpoint wasn't accessible from my side.  
  
Please download the original dataset and upload companies.csv here.  
  
Download the official FileSure company dataset  
  
Once you upload it, I'll inspect the actual schema and build our search logic around the real data rather than making assumptions.  
  
My recommendation: Let's build this properly, test it against the exact evaluation scenarios and make sure you understand every major architectural decision. The live AI-assisted modification round is just as important as the initial submission.

**Links**

- <https://www.getapp.com.au/software/2084633/whali?utm_source=chatgpt.com>
- <https://careers.filesure.in/public/data/companies.csv?utm_source=chatgpt.com>

## 2 · You

[https://github.com/AB-1817/Prospect](https://github.com/AB-1817/Prospect) analyse my this project

## 2 · ChatGPT

I've reviewed your repository: AB-1817/Prospect on GitHub.  
  
My first impression: Prospect is a considerably more ambitious engineering project than a typical placement portfolio project. It demonstrates something that is particularly relevant to FileSure: extracting information from official documents, verifying facts, tracking evidence and preventing AI-generated inaccuracies.  
  
There is also a very useful opportunity here: we can reuse some of the engineering principles from Prospect when building your FileSure company search, without unnecessarily copying its architecture.  
  
1. What exactly is Prospect?  
  
PROSPECT  
  
Public repository  
   
  
IPO Intelligence & Appraisal System  
  
A system that processes IPO offer documents and converts them into:  
  
IPO Working Excel file.  
  
Investment Committee (IC) Note.  
  
Exception Report.  
  
Audit Trail.  
  
Team Outliers  
AUreka 2026  
Use Case 2 – Round 3  
  
Source: Prospect repository README.   
GitHub  
  
The most interesting part isn't the document extraction itself.  
  
It's the principle behind the application:  
  
AI proposes information. Deterministic code verifies it. Humans make decisions.  
  
For financial and legal applications, this is a very strong engineering philosophy.  
  
2. What I found particularly impressive  
  
Based on the repository documentation, these are the strongest engineering decisions.  
  
A. Evidence-backed AI extraction  
  
Prospect doesn't simply ask an LLM to read a 554-page prospectus and return financial numbers.  
  
Instead:  
  
It identifies relevant document pages.  
  
AI proposes values from those pages.  
  
The verification engine checks the quoted sentence.  
  
It checks whether the figure actually appears in that sentence.  
  
It checks the table coordinates, row, column, period and accounting basis.  
  
Only verified values can enter the final output.  
  
This is a much stronger approach than trusting the model's confidence score.  
  
For example, the README describes a case where ₹727.57 million was incorrectly associated with FY2026 even though the source page identified it as FY2025. The system rejects the incorrect association.   
GitHub  
  
B. Deterministic verification  
  
This is probably the strongest architectural feature.  
  
AI extraction  
  
Proposes a financial figure and evidence  
  
Verification engine  
  
Checks source, sentence, page and table cell  
  
Verified  
  
Allowed into outputs  
  
Rejected  
  
Sent for review  
  
This prevents an AI model from silently introducing unsupported financial numbers.  
  
C. Audit trail and accountability  
  
The README describes:  
  
SHA-256 document identification.  
  
Hash-chained audit events.  
  
User-specific actions.  
  
Reviewer and approver roles.  
  
Two-person release approval.  
  
Evidence and policy hashes attached to releases.  
  
It also refuses to let a reviewer approve their own work.  
  
This shows that you have considered not just the happy path, but also accountability and misuse.   
GitHub  
  
D. Testing discipline  
  
The README reports:  
  
753  
  
Tests passed  
  
Reported in README  
59  
  
API routes  
  
Reported in README  
62  
  
Catalogue fields  
  
10  
  
Workspace screens  
  
These are repository-reported figures, not independently verified test results. Nevertheless, the documented approach of maintaining a human-annotated gold set is excellent.   
GitHub  
  
3. How Prospect compares with FileSure  
  
This is where your existing project becomes particularly useful for the placement assignment.  
  
Engineering concept  
  
	  
  
Prospect  
  
	  
  
FileSure search  
  
  
  
  
Data processing  
  
	  
  
Prospectus and filings  
  
	  
  
Company CSV  
  
  
  
  
Search/retrieval  
  
	  
  
Relevant page routing  
  
	  
  
Fuzzy company search  
  
  
  
  
AI involvement  
  
	  
  
Extracts candidate facts  
  
	  
  
Not necessary for basic search  
  
  
  
  
Verification  
  
	  
  
Page and cell verification  
  
	  
  
Validate CIN and company records  
  
  
  
  
Conflict handling  
  
	  
  
Disagreeing financial sources  
  
	  
  
Similar company names  
  
  
  
  
Auditability  
  
	  
  
Evidence and event trail  
  
	  
  
Explain why a result matched  
  
  
  
  
Human intervention  
  
	  
  
Reviewer/approver  
  
	  
  
User selects the correct company  
  
What I would reuse  
  
Deterministic first, AI second: Don't use an LLM for something that can be solved reliably with string matching.  
  
Explicit match reasons: Tell users whether a result matched through its registered name, previous name or CIN.  
  
Separate business logic: Keep search algorithms independent of the interface.  
  
Test against a gold set: Prepare known search queries and expected results, then measure whether the search engine finds the right company.  
  
Never hide uncertainty: If two companies are similar, display both instead of pretending the first result is definitely correct.  
  
For example:  
  
Search results  
  
2 matches  
  
ABC Technologies Private Limited  
  
Exact CIN match  
  
Maharashtra · Active  
  
Matched using company registration number.  
  
ABC Technology Solutions Limited  
  
Similar name  
  
Karnataka · Active  
  
Matched using approximate company-name similarity.  
Illustrative interface only, not actual dataset records.  
  
This is the kind of detail that can make your FileSure submission stand out.  
  
4. Areas I would improve in Prospect  
  
I like the engineering direction, but there are some things I would investigate before calling it production-ready.  
  
Area  
  
	  
  
My assessment  
  
  
  
  
Architecture  
  
	  
  
Strong separation of extraction, verification and decision-making, as documented.  
  
  
  
  
Reliability  
  
	  
  
Strong verification philosophy; needs independent testing of actual extraction quality.  
  
  
  
  
Security  
  
	  
  
Role separation and session-based identity are good design choices.  
  
  
  
  
Usability  
  
	  
  
Ten workspace screens could create complexity for first-time users.  
  
  
  
  
Deployment  
  
	  
  
Free-tier backend sleeping affects the first-use experience.  
  
  
  
  
Maintainability  
  
	  
  
Large scope makes documentation, module boundaries and regression tests especially important.  
  
Three things I would pay attention to  
  
1. Authentication and demo access  
  
The README explains that the hosted deployment enables DEMO_ROLES=true, allowing reviewers to select a role without a password. This is acceptable for a controlled prototype, but not a production authentication model.  
  
2. Public repository and sensitive data  
  
There is a potentially important inconsistency worth checking: the README describes the repository as private and warns about confidential documents, but the GitHub repository is currently publicly accessible.  
  
It also contains a prospect.db file. I would inspect its contents, Git history, and whether it contains any sensitive or personal information. Don't assume that .gitignore protects files already committed.  
  
3. Model extraction accuracy  
  
The README is transparent that the demo's gold-set-seeded run does not establish actual model extraction accuracy. That's good engineering honesty.  
  
I would want an independent test set, containing documents and figures not used to create the annotations, before making claims about extraction accuracy.   
GitHub  
+1  
  
5. My overall assessment  
Prospect  
Strong portfolio project  
  
My qualitative assessment based on the public repository and its documentation  
  
Dimension  
  
	  
  
Assessment  
  
  
  
  
Problem complexity  
  
	  
  
Excellent  
  
  
  
  
System architecture  
  
	  
  
Very strong  
  
  
  
  
AI engineering approach  
  
	  
  
Excellent  
  
  
  
  
Data integrity  
  
	  
  
Very strong  
  
  
  
  
Testing methodology  
  
	  
  
Very strong on paper  
  
  
  
  
Product usability  
  
	  
  
Needs hands-on evaluation  
  
  
  
  
Production readiness  
  
	  
  
Further security and deployment review needed  
  
Biggest strength: You haven't treated AI as an unquestionable source of truth. You've built controls around it.  
  
One limitation of this review: I've inspected the public repository page and README, not independently executed the application, reviewed every source file or run the reported tests. So this is an architectural and documentation review, not a full code audit.  
  
Useful links:  
  
GitHub repository  
  
Live Prospect application  
  
Evaluation methodology  
  
6. How I would use this for your FileSure placement  
  
I would not rebuild Prospect or try to squeeze its entire architecture into a three-hour assignment.  
  
Instead, I'd demonstrate that you understand the difference between two engineering problems:  
  
Prospect: AI-assisted extraction with strict evidence verification.  
  
FileSure: High-quality company discovery with deterministic search and ranking.  
  
The common theme is accuracy, explainability and trust.  
  
And I think this is a strong story to demonstrate in your interview.  
  
One thing I want to understand before we proceed  
  
Was Prospect developed primarily by you, or was it a team project where you handled particular modules?  
  
I'm asking because I want to help you prepare to explain its architecture, your individual contribution, and the technical decisions confidently in the FileSure interview.

**Links**

- <https://github.com/AB-1817/Prospect?utm_source=chatgpt.com>
- <https://shikshannivesh.com/product?utm_source=chatgpt.com>
- <https://prospect-nine-phi.vercel.app/?utm_source=chatgpt.com>
- <https://github.com/AB-1817/Prospect/blob/main/EVALUATION.md?utm_source=chatgpt.com>

## 3 · You

just identify what technology or solving technique from this can be helpfull in our project also a=sharing one [https://github.com/saksham1326/Amazon-ML-Challenge-MahaRudra](https://github.com/saksham1326/Amazon-ML-Challenge-MahaRudra)

## 3 · ChatGPT

Worked for 26s  
  
I've now compared both repositories. The Amazon ML Challenge – MahaRudra repository is especially relevant because its core problem, Business Entity Resolution, is closely related to FileSure's company discovery problem.  
  
There are several techniques worth borrowing. We don't need to copy the entire ML architecture.  
  
1. What we should take from each project  
A. Prospect — reliability and verification  
  
Open Prospect repository  
  
Technology / technique  
  
	  
  
How we can use it  
  
  
  
  
RapidFuzz  
  
	  
  
Fuzzy matching for misspelled company names.  
  
  
  
  
Pydantic  
  
	  
  
Validate and structure company records if we use FastAPI.  
  
  
  
  
Deterministic verification  
  
	  
  
Ensure CIN matches are exact and valid.  
  
  
  
  
Gold dataset  
  
	  
  
Maintain expected search queries and correct results.  
  
  
  
  
Separation of layers  
  
	  
  
Keep search, ranking, filtering and UI independent.  
  
  
  
  
Explicit exception handling  
  
	  
  
Show meaningful no-result and ambiguous-result states.  
  
One particularly valuable idea is Prospect's gold set: it tests the system against manually verified expected answers, rather than assuming that successful execution means correct results.   
GitHub  
+3  
  
B. Amazon ML Challenge — MahaRudra  
  
Open MahaRudra repository  
  
This contains techniques directly relevant to our search engine.  
  
1. Name normalization  
  
Convert variations into a standard format before comparing.  
  
Example:  
  
Different inputs  
  
ABC Technologies Pvt. Ltd.  
ABC TECHNOLOGIES PRIVATE LIMITED  
ABC Technologies Pvt Ltd  
  
Normalized representation  
  
abc technologies  
  
This makes different representations easier to compare.  
  
2. Inverted index / candidate generation  
  
Instead of checking every record for every search operation, index distinctive words and retrieve companies sharing those words.  
  
Example query: Tata Motors  
  
Candidate words: tata, motors.  
  
This is useful when the company database grows significantly.  
  
3. Multiple matching signals  
  
The Amazon project calculates 36 features for candidate pairs and uses XGBoost to score them.  
  
For FileSure, we can use a simpler scoring system:  
  
CIN exact match.  
  
Registered-name similarity.  
  
Previous-name similarity.  
  
Token similarity.  
  
Character-level similarity.  
  
4. Confidence thresholds  
  
The project uses validation-selected thresholds rather than accepting every possible match.  
  
For us, this means weak matches should not be presented as definite results.  
  
5. Preserve unmatched records  
  
The solution explicitly supports records with no matches instead of forcing a potentially incorrect match.  
  
The repository reports an XGBoost model using 36 features, candidate generation through an inverted index, and held-out validation with 99.14% precision. These are reported competition results, not expected FileSure performance.   
GitHub  
+1  
  
2. My recommended FileSure architecture  
  
I would combine the strongest ideas from both projects:  
  
CSV – 600 company records  
  
Normalization  
  
Clean names, legal suffixes, CIN and previous names  
  
Candidate retrieval  
  
Exact matches, token index and fuzzy matching  
  
Ranking engine  
  
Combine matching signals and calculate relevance  
  
Filters  
  
State and company status  
  
Search results with match explanations  
  
3. Technology selection  
  
Here is what I recommend actually using:  
  
Technology  
  
	  
  
Decision  
  
  
  
  
React + Vite + TypeScript  
  
	  
  
Use  
  
  
  
  
Tailwind CSS  
  
	  
  
Use  
  
  
  
  
RapidFuzz  
  
	  
  
Use if Python backend  
  
  
  
  
Fuse.js  
  
	  
  
Use if browser-only  
  
  
  
  
FastAPI  
  
	  
  
Optional  
  
  
  
  
XGBoost  
  
	  
  
Skip initially  
  
  
  
  
Vector database / embeddings  
  
	  
  
Unnecessary  
  
  
  
  
LLM-based search  
  
	  
  
Unnecessary  
  
Why skip XGBoost? We have only 600 records and don't have a labelled training dataset for learning match probabilities. A deterministic weighted ranking engine will be easier to build, debug and explain.  
  
4. The feature I particularly want to implement  
  
Explainable search results.  
  
Don't just show a company and a percentage.  
  
Show the actual reason it appeared:  
  
Company search  
  
Example  
  
Reliance Industires  
  
Reliance Industries Limited  
  
Strong name match  
  
Maharashtra · Active · CIN: Example CIN  
  
Matched through approximate spelling similarity  
  
Reliance Industrial Solutions Limited  
  
Similar name  
  
Different registered company  
  
Matched through shared name tokens  
  
Illustrative records, not actual CSV entries.  
  
This will make the search more understandable and prevent users from confusing similarly named companies.  
  
My final recommendation  
  
Use:  
  
Prospect's philosophy: deterministic verification, test datasets and explainability.  
  
MahaRudra's algorithms: normalization, inverted indexing, candidate retrieval, multi-signal ranking and confidence thresholds.  
  
Our own implementation: a lightweight, responsive React company search with no unnecessary ML infrastructure.  
  
The second repository is the biggest technical inspiration for the search engine. The first gives us the reliability philosophy.  
  
Next, the most important step is to inspect the actual 600-company CSV and build a search benchmark before choosing the final weights for the ranking engine. That way, we can demonstrate measurable search accuracy rather than simply claiming that fuzzy search works.

**Links**

- <https://github.com/AB-1817/Prospect?utm_source=chatgpt.com>
- <https://github.com/saksham1326/Amazon-ML-Challenge-MahaRudra?utm_source=chatgpt.com>

## 4 · You

want we want is to make backend more stronger , complete the criteria of company and making it one more level up from expected

## 4 · ChatGPT

Worked for 39s  
  
Then I would change our approach. Rather than building a simple fuzzy-search website, let's build a proper Company Intelligence & Discovery Backend with an intelligent search engine.  
  
I agree that we should aim above the assignment requirements. But the extra sophistication should be in the backend's data integrity, matching accuracy, company profiles, explainability and testing—not unnecessary AI features.  
  
I would take:  
  
Prospect: reliability, validation, auditability and evidence-based data handling.  
  
MahaRudra: entity resolution, candidate generation, normalization and multi-signal matching.  
  
FileSure: company discovery, complete company records and an excellent search experience.  
  
1. The upgraded project  
Proposed project direction  
FileSure Company Intelligence  
  
Company Discovery & Entity Resolution Platform  
  
An intelligent backend that identifies companies across variations in names, previous identities and registration numbers, maintains validated company records and provides explainable search results.  
  
Data integrity  
  
Validated company records  
  
Entity resolution  
  
Intelligent matching  
  
Verification  
  
Controlled data quality  
  
Company intelligence  
  
Detailed company profiles  
2. Backend architecture I recommend  
  
I would use a Python backend rather than keeping everything in the browser.  
  
Layer  
  
	  
  
Technology  
  
	  
  
Responsibility  
  
  
  
  
API  
  
	  
  
FastAPI  
  
	  
  
REST API and request handling  
  
  
  
  
Validation  
  
	  
  
Pydantic  
  
	  
  
Data contracts and validation  
  
  
  
  
Database  
  
	  
  
PostgreSQL  
  
	  
  
Company records and aliases  
  
  
  
  
ORM  
  
	  
  
SQLAlchemy  
  
	  
  
Database management  
  
  
  
  
Migrations  
  
	  
  
Alembic  
  
	  
  
Database version management  
  
  
  
  
Matching  
  
	  
  
RapidFuzz  
  
	  
  
Fuzzy name matching  
  
  
  
  
Candidate retrieval  
  
	  
  
Inverted index  
  
	  
  
Retrieve promising candidates  
  
  
  
  
Testing  
  
	  
  
Pytest  
  
	  
  
Search and API validation  
  
  
  
  
Frontend  
  
	  
  
React + TypeScript  
  
	  
  
Search and company profiles  
  
We can add PostgreSQL's pg_trgm extension for indexed similarity searching. This gives us a database-level candidate retrieval option as the dataset grows.  
  
The important distinction: the backend should be modular, not a single giant search function.  
  
3. Company records: make the backend understand the entire company  
  
This is where I want to go beyond a normal search assignment.  
  
Instead of storing only a name and CIN, we should create a proper company data model.  
  
Proposed company profile  
  
Category  
  
	  
  
Fields  
  
  
  
  
Identity  
  
	  
  
CIN, legal name, previous names  
  
  
  
  
Registration  
  
	  
  
Incorporation date, ROC, registration number  
  
  
  
  
Classification  
  
	  
  
Company type, company category, company subcategory  
  
  
  
  
Location  
  
	  
  
State, registered office, PIN code  
  
  
  
  
Legal status  
  
	  
  
Active, inactive, strike-off or other supplied status  
  
  
  
  
History  
  
	  
  
Previous names, name-change information if available  
  
  
  
  
Metadata  
  
	  
  
Source, import date, last updated, record validation status  
  
Important: These are proposed profile fields, not claims that all of them exist in the CSV. We must preserve every field supplied by FileSure, and only populate additional fields when supported by actual data. We must not manufacture MCA information for fictional companies.  
  
Add a data completeness engine  
  
Every company record should have an internal quality report.  
  
For example:  
  
Company record quality  
  
Illustrative  
92%  
  
Available fields  
  
11 / 12  
  
Company identity Valid  
  
CIN Valid  
  
Previous names Checked  
  
Registered office Missing  
  
This score would be calculated from the available source fields, not used to imply that unavailable information is incorrect.  
  
This is a useful feature for a company-information platform.  
  
4. Entity resolution engine — our biggest technical differentiator  
  
Borrow the strongest approach from MahaRudra, but simplify the model for 600 records.  
  
MahaRudra retrieves candidates through an inverted index, calculates 36 matching features and uses XGBoost to score pairs.   
GitHub  
  
We can create a more suitable search-ranking pipeline:  
  
Matching signal  
  
	  
  
Example  
  
  
  
  
CIN exact  
  
	  
  
Exact registration number  
  
  
  
  
Legal name exact  
  
	  
  
Exact registered name  
  
  
  
  
Previous name  
  
	  
  
Search against old name  
  
  
  
  
Normalized name  
  
	  
  
Differences in punctuation and legal suffixes  
  
  
  
  
Token similarity  
  
	  
  
Different word order  
  
  
  
  
Character similarity  
  
	  
  
Spelling mistakes  
  
  
  
  
Prefix similarity  
  
	  
  
Incomplete company names  
  
  
  
  
State and status  
  
	  
  
Additional filtering, not identity proof  
  
Crucial design decision: An exact CIN match must never be outranked by a fuzzy name match.  
  
We should also distinguish between a similarity score and a genuine probability of a correct match. We should not display a 95% confidence claim unless it has been calibrated and validated.  
  
5. Backend APIs  
  
I would build a proper REST API instead of embedding search logic into React.  
  
Endpoint  
  
	  
  
Function  
  
  
  
  
GET /api/v1/companies/search  
  
	  
  
Intelligent search  
  
  
  
  
GET /api/v1/companies/{cin}  
  
	  
  
Full company profile  
  
  
  
  
GET /api/v1/companies/{cin}/history  
  
	  
  
Previous names and available history  
  
  
  
  
GET /api/v1/filters  
  
	  
  
States and statuses  
  
  
  
  
GET /api/v1/analytics/overview  
  
	  
  
Dataset statistics  
  
  
  
  
GET /health  
  
	  
  
Application health  
  
  
  
  
GET /ready  
  
	  
  
Database readiness  
  
  
  
  
GET /api/v1/admin/data-quality  
  
	  
  
Data-quality report  
  
For example:  
  
http  
GET /api/v1/companies/search  
    ?q=reliance%20industires  
    &state=Maharashtra  
    &status=Active  
    &limit=20  
    &offset=0  
  
The response should contain:  
  
json  
{  
  "query": "reliance industires",  
  "total": 1,  
  "results": [  
    {  
      "cin": "SOURCE_CIN",  
      "legal_name": "SOURCE_COMPANY_NAME",  
      "status": "Active",  
      "state": "Maharashtra",  
      "match_type": "FUZZY_NAME",  
      "matched_field": "legal_name",  
      "match_reasons": [  
        "Minor spelling difference"  
      ],  
      "similarity_score": 94.2  
    }  
  ]  
}  
  
Values here illustrate the response structure, not actual CSV records.  
  
6. Additional backend capabilities that will make it stand out  
  
I would add these six capabilities:  
  
1. Smart CSV ingestion  
  
Validate incoming rows, detect duplicates, preserve raw values and report rejected records. Make imports idempotent.  
  
2. Data provenance  
  
Track which source file and row produced each record, along with dataset version and import timestamp.  
  
3. Similar-company detection  
  
Identify near-twins and show distinguishing information instead of silently merging them.  
  
4. Data integrity checks  
  
Validate CIN uniqueness and format, required fields, status values and inconsistent records. Quarantine invalid rows.  
  
5. Search evaluation dashboard  
  
Measure precision@5, recall@5, mean reciprocal rank, zero-result behaviour and search latency against known test cases.  
  
6. Operational monitoring  
  
Structured logs, request IDs, error handling, database health and API response-time monitoring.  
  
7. Final proposed architecture  
  
React + TypeScript  
  
Search UI · Filters · Company profiles · Analytics  
  
FastAPI REST API  
  
Validation · Routing · Pagination · Error handling  
  
Entity Resolution  
  
Normalization · Candidate generation · Ranking  
  
Data Quality  
  
Validation · Provenance · Integrity  
  
PostgreSQL  
  
Companies · Aliases · Import batches · Search indexes  
  
Automated test and evaluation suite  
  
Pytest · Gold dataset · Search metrics · Regression tests  
8. What we should NOT add  
  
Even though we're aiming above the expected level, I would deliberately avoid:  
  
LLM-based company-name matching.  
  
Vector databases and embeddings.  
  
XGBoost without a properly labelled training set.  
  
Microservices and unnecessary Redis infrastructure.  
  
Fetching invented company information from external sources.  
  
These will consume development time without necessarily improving the result.  
  
9. Our implementation priorities  
  
Priority  
  
	  
  
Module  
  
	  
  
Importance  
  
  
  
  
P0  
  
	  
  
CSV ingestion and company schema  
  
	  
  
Essential  
  
  
  
  
P0  
  
	  
  
Search and entity resolution  
  
	  
  
Essential  
  
  
  
  
P0  
  
	  
  
Company profile APIs  
  
	  
  
Essential  
  
  
  
  
P0  
  
	  
  
State/status filters  
  
	  
  
Essential  
  
  
  
  
P1  
  
	  
  
Similar-company detection  
  
	  
  
Differentiator  
  
  
  
  
P1  
  
	  
  
Data quality and provenance  
  
	  
  
Differentiator  
  
  
  
  
P1  
  
	  
  
Search benchmark and metrics  
  
	  
  
Differentiator  
  
  
  
  
P2  
  
	  
  
Analytics and operational monitoring  
  
	  
  
Extra polish  
  
My strongest recommendation: Build the backend around a proper company data model and entity-resolution engine. Make the frontend a client of that backend, not the place where all the intelligence lives.  
  
One thing remains before we finalize the schema: the actual companies.csv. Upload it here so we can identify every original column, determine which additional company-profile fields are genuinely supported, and design the database without inventing information.

## 5 · You

this is the type of data company provided

## 5 · ChatGPT

Worked for 46s  
  
Perfect. This changes how we should design the backend. We now have a much clearer picture of the actual dataset FileSure will evaluate.  
  
The important thing is that our backend must understand company identity, historical names, legal status and financial metadata—not just search company names.  
  
From your screenshot, the CSV contains exactly seven columns:  
  
1. Actual dataset structure  
  
Column  
  
	  
  
Meaning  
  
	  
  
Example  
  
  
  
  
company_number  
  
	  
  
Company identification number (CIN format)  
  
	  
  
U63241UP2023PTC100000  
  
  
  
  
name  
  
	  
  
Current registered company name  
  
	  
  
Chandika Textiles Private Limited  
  
  
  
  
old_name  
  
	  
  
Previous name supplied in dataset  
  
	  
  
Everline Foods Pvt Ltd  
  
  
  
  
state  
  
	  
  
Registered state  
  
	  
  
Uttar Pradesh  
  
  
  
  
incorporated  
  
	  
  
Incorporation date  
  
	  
  
22-07-2023  
  
  
  
  
status  
  
	  
  
Company status  
  
	  
  
Strike Off  
  
  
  
  
paid_up_capital_inr  
  
	  
  
Paid-up capital in rupees  
  
	  
  
14200000  
  
Some example status values visible are:  
  
Active  
  
Strike Off  
  
Amalgamated  
  
Under Liquidation  
  
We must inspect the complete CSV before assuming these are the only four statuses.  
  
An important observation  
  
The old_name field is particularly important.  
  
For example, your screenshot shows:  
  
Current name: Quillon Agro India Private Limited  
  
Old name: Everline Foods Pvt Ltd  
  
We should preserve exactly what FileSure supplied rather than attempting to infer whether a name change is genuine or whether it is a synthetic test association.  
  
This means our search engine must search both fields independently.  
  
2. The database should be designed around these actual fields  
  
I recommend PostgreSQL with a structured company table and an import-history table.  
  
Main companies table  
sql  
CREATE TABLE companies (  
    id BIGSERIAL PRIMARY KEY,  
  
    company_number VARCHAR(21) UNIQUE NOT NULL,  
  
    name TEXT NOT NULL,  
    name_normalized TEXT NOT NULL,  
  
    old_name TEXT,  
    old_name_normalized TEXT,  
  
    state VARCHAR(100) NOT NULL,  
    incorporated DATE NOT NULL,  
  
    status VARCHAR(50) NOT NULL,  
  
    paid_up_capital_inr BIGINT NOT NULL,  
  
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,  
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP  
);  
  
This preserves the original names while providing normalized fields for searching.  
  
I would also introduce:  
  
import_batches  
  
Tracks the CSV filename, import date, records processed, records rejected and dataset version.  
  
company_name_aliases  
  
Stores alternative company names linked to the company number. Initially, we populate it from old_name. This allows multiple previous names to be supported later without changing the search architecture.  
  
company_data_issues  
  
Tracks missing fields, invalid dates, duplicate CINs and other data-quality issues.  
  
One important decision: duplicate company names must be allowed. Different companies can have similar or even identical names. The company number is our unique identifier.  
  
3. Data validation engine  
  
This is where I would borrow heavily from Prospect.  
  
Before inserting any record, validate it.  
  
Field  
  
	  
  
Validation  
  
  
  
  
Company number  
  
	  
  
Required, uppercase, CIN-format validation  
  
  
  
  
Name  
  
	  
  
Required, trimmed, non-empty  
  
  
  
  
Old name  
  
	  
  
Optional, empty becomes NULL  
  
  
  
  
State  
  
	  
  
Required, normalized spacing  
  
  
  
  
Incorporation date  
  
	  
  
Strictly parse DD-MM-YYYY  
  
  
  
  
Status  
  
	  
  
Preserve supplied value; validate against discovered dataset values  
  
  
  
  
Paid-up capital  
  
	  
  
Non-negative integer in INR  
  
The CIN check should be a structural format check, not a claim that the number has been verified with MCA.  
  
Import pipeline  
  
Original CSV  
  
Schema and type validation  
  
Valid records  
  
Rejected records  
  
Normalization and duplicate detection  
  
PostgreSQL  
  
Import report should show inserted, updated, skipped and rejected row counts.  
  
I would make imports idempotent: importing the same file twice should not create duplicate company records.  
  
4. Make search substantially smarter  
  
Our search engine should understand all three identity fields:  
  
company_number  
  
name  
  
old_name  
  
The matching process should work as follows.  
  
Priority  
  
	  
  
Matching method  
  
  
  
  
1  
  
	  
  
Exact company number  
  
  
  
  
2  
  
	  
  
Exact current name  
  
  
  
  
3  
  
	  
  
Exact previous name  
  
  
  
  
4  
  
	  
  
Normalized current-name match  
  
  
  
  
5  
  
	  
  
Normalized previous-name match  
  
  
  
  
6  
  
	  
  
Prefix and token matching  
  
  
  
  
7  
  
	  
  
Fuzzy spelling matching  
  
For fuzzy matching, use RapidFuzz.  
  
For candidate retrieval, we can initially scan the 600 company records directly. This is simple and reliable. Keep the retrieval interface modular so we can introduce PostgreSQL pg_trgm or an inverted index when the dataset grows.  
  
Important matching examples  
  
Query  
  
	  
  
Expected result  
  
  
  
  
Chandika Textiles  
  
	  
  
Current name  
  
  
  
  
Chandkia Textiles  
  
	  
  
Fuzzy current-name match  
  
  
  
  
Everline Foods Pvt Ltd  
  
	  
  
Previous-name match  
  
  
  
  
U63241UP2023PTC100000  
  
	  
  
Exact CIN match  
  
  
  
  
Bluepeak  
  
	  
  
Multiple relevant companies  
  
  
  
  
RandomXYZ123  
  
	  
  
No results  
  
The engine should also return a match_reason, so we know exactly why each result appeared.  
  
5. Turn the seven fields into useful company intelligence  
  
Although we only have seven source columns, we can present more useful information through legitimate derived fields.  
  
Information  
  
	  
  
How obtained  
  
  
  
  
Company age  
  
	  
  
Current date minus incorporation date  
  
  
  
  
Incorporation year  
  
	  
  
Extracted from incorporation date  
  
  
  
  
Capital in lakhs/crores  
  
	  
  
Converted from INR  
  
  
  
  
Company status category  
  
	  
  
Derived from supplied status, without losing original status  
  
  
  
  
Has previous name  
  
	  
  
Whether old_name is populated  
  
  
  
  
Searchable identities  
  
	  
  
Current name + previous name + CIN  
  
  
  
  
Data completeness  
  
	  
  
Presence of expected source fields  
  
For example, ₹1,42,00,000 can be displayed as ₹1.42 crore.  
  
But we must not mistake paid-up capital for company revenue, valuation or net worth.  
  
The company profile should display every supplied field, not pretend to have directors, addresses, financial statements or filings that are absent from the dataset.  
  
6. Backend APIs we should expose  
  
I would organize the endpoints like this:  
  
Endpoint  
  
	  
  
Purpose  
  
  
  
  
GET /api/v1/companies/search  
  
	  
  
Search by name, old name or company number  
  
  
  
  
GET /api/v1/companies/{company_number}  
  
	  
  
Full company profile  
  
  
  
  
GET /api/v1/companies/{company_number}/aliases  
  
	  
  
Current and previous names  
  
  
  
  
GET /api/v1/filters  
  
	  
  
Dynamically retrieve states and statuses  
  
  
  
  
GET /api/v1/analytics/overview  
  
	  
  
Dataset statistics  
  
  
  
  
GET /api/v1/admin/data-quality  
  
	  
  
Dataset validation report  
  
  
  
  
POST /api/v1/admin/import  
  
	  
  
Controlled CSV import  
  
  
  
  
GET /health  
  
	  
  
API health  
  
  
  
  
GET /ready  
  
	  
  
Database readiness  
  
The filters should be dynamically generated from the dataset, not hardcoded.  
  
Also, don't reduce the four visible statuses to just Active and Inactive. Preserve the actual status, including Amalgamated and Under Liquidation.  
  
7. What will make our backend genuinely impressive?  
  
I want us to establish a measurable quality benchmark.  
  
For example, create a test dataset containing:  
  
Test category  
  
	  
  
Test cases  
  
  
  
  
Exact name  
  
	  
  
50  
  
  
  
  
Misspelled names  
  
	  
  
50  
  
  
  
  
Previous names  
  
	  
  
All available old names  
  
  
  
  
CIN searches  
  
	  
  
50  
  
  
  
  
Similar company names  
  
	  
  
50  
  
  
  
  
State filtering  
  
	  
  
Multiple states  
  
  
  
  
Status filtering  
  
	  
  
Every discovered status  
  
  
  
  
Invalid queries  
  
	  
  
30  
  
  
  
  
Very long input  
  
	  
  
10  
  
We will measure:  
  
Precision@5: Are the top five results relevant?  
  
Recall@5: Did the correct company appear within the top five?  
  
MRR: How high does the correct result rank?  
  
Zero-result accuracy: Does the application correctly identify searches with no match?  
  
Response latency: How quickly does the API return results?  
  
We should create expected answers manually from the CSV, rather than letting the search engine generate its own evaluation answers.  
  
8. Final technology stack  
  
Recommended final stack  
  
Selected direction  
  
Component  
  
	  
  
Technology  
  
  
  
  
Frontend  
  
	  
  
React + TypeScript  
  
  
  
  
UI  
  
	  
  
Tailwind CSS  
  
  
  
  
Backend  
  
	  
  
Python FastAPI  
  
  
  
  
Validation  
  
	  
  
Pydantic  
  
  
  
  
Database  
  
	  
  
PostgreSQL  
  
  
  
  
ORM  
  
	  
  
SQLAlchemy  
  
  
  
  
Migrations  
  
	  
  
Alembic  
  
  
  
  
Search  
  
	  
  
RapidFuzz  
  
  
  
  
Candidate indexing  
  
	  
  
PostgreSQL pg_trgm  
  
  
  
  
Testing  
  
	  
  
Pytest  
  
  
  
  
API documentation  
  
	  
  
Swagger / OpenAPI  
  
  
  
  
Deployment  
  
	  
  
Vercel + Render  
  
My final vision  
  
We should build three distinct products within one application:  
  
   
  
1. Company Discovery  
  
Highly accurate search, previous names, CIN lookup and advanced filters.  
  
   
  
2. Company Intelligence Profile  
  
Complete presentation of all seven supplied fields, derived information and identity history.  
  
   
  
3. Data Quality & Search Intelligence  
  
Import validation, data provenance, similar-company detection, search metrics and dataset analytics.  
  
One constraint: The provided CSV is our source of truth. We can make the application significantly more sophisticated, but we must not display directors, financial statements, addresses or MCA filings as available data unless another legitimate source provides them.  
  
My next recommendation is to get the actual companies.csv file uploaded, not just its screenshot. We can then inspect all 600 records, discover every status and state, check old-name patterns, identify duplicates and build the exact database schema and search benchmark around the real dataset.

## 6 · You

generate a final report of what we are going to make

## 6 · ChatGPT

Worked for 4m 34s  
Report created  
  
I've prepared an 8-page project report covering our final FileSure implementation plan.  
  
Download the report  
  
FileSure Company Intelligence & Discovery  
  
DOCX · 8 pages · Editable project report  
  
Download Final Project Report⁠  
  
The report includes:  
  
Project vision and objectives.  
  
Actual seven-column company data model.  
  
Backend architecture and technology stack.  
  
Entity resolution and intelligent ranking.  
  
CSV validation and data integrity.  
  
REST API specifications.  
  
Search evaluation and testing.  
  
Deployment, priorities and acceptance criteria.  
  
Key architectural decision: FastAPI + Pydantic + RapidFuzz with a modular, validated data layer. PostgreSQL and ML-based ranking remain future upgrades rather than unnecessary dependencies for 600 records.  
  
This is our proposed implementation blueprint, not a claim that the application has already been built.

## 7 · You

have you added the git links and what are in taking from what the final architecture the PS criteria , we want database stronger , one level up from criteria mention all in very detail

## 7 · ChatGPT

You're right. The earlier 8-page report was not detailed enough for the direction we're taking. It needs a proper technical architecture and explicit reference to both GitHub projects.  
  
I attempted to generate the revised DOCX, but the data analysis capability is currently unavailable. It may become available again in approximately 24 hours; that is an estimate, not a guarantee. The revised report has not been created, and the earlier report remains unchanged.  
  
Here is exactly what the revised report will cover.  
  
Required additions to the final report  
1. GitHub reference projects and adopted techniques  
  
Prospect — AB-1817  
  
Open GitHub repository  
  
We will adopt:  
  
Deterministic validation.  
  
Data provenance and audit trails.  
  
Separation of business logic.  
  
Explicit handling of missing and invalid data.  
  
Automated verification rules.  
  
Amazon ML Challenge — MahaRudra  
  
Open GitHub repository  
  
We will adopt:  
  
Name normalization.  
  
Inverted-index candidate generation.  
  
Multi-signal similarity scoring.  
  
Confidence thresholds.  
  
Precision-oriented matching.  
  
Benchmark-based evaluation.  
  
2. Stronger database architecture  
  
The report will include the complete PostgreSQL schema:  
  
companies  
  
company_names  
  
import_batches  
  
import_row_issues  
  
company_data_quality  
  
It will explain primary keys, foreign keys, unique constraints, indexes, transactions, migrations, duplicate handling, idempotent imports and database backup strategy.  
  
3. Complete FileSure assessment mapping  
  
All five assessment categories will be explicitly mapped to implementation features and evidence:  
  
Assessment  
  
	  
  
Points  
  
	  
  
Planned demonstration  
  
  
  
  
AI steering  
  
	  
  
35  
  
	  
  
AI prompts, corrections and exported conversations  
  
  
  
  
Architecture  
  
	  
  
20  
  
	  
  
Modular backend, database and search engine  
  
  
  
  
Functionality  
  
	  
  
20  
  
	  
  
All search and filtering requirements  
  
  
  
  
Presentation  
  
	  
  
15  
  
	  
  
Working product and interview video  
  
  
  
  
Design  
  
	  
  
10  
  
	  
  
Responsive enterprise interface  
  
4. Final backend architecture  
  
React + TypeScript  
  
FastAPI + Pydantic  
  
Entity Resolution  
  
Normalization, candidate retrieval, ranking  
  
Data Integrity  
  
Validation, imports, provenance  
  
SQLAlchemy + PostgreSQL  
  
Pytest + Search Benchmark  
  
5. Additional sections  
  
The revised report will also cover:  
  
Detailed API contracts.  
  
Complete CSV ingestion lifecycle.  
  
Search-ranking methodology.  
  
Company profile and derived information.  
  
Data quality and integrity dashboard.  
  
Security and operational monitoring.  
  
Test cases and evaluation metrics.  
  
Deployment architecture.  
  
Repository folder structure.  
  
Implementation priorities.  
  
Interview demonstration plan.  
  
Explicit distinction between required and additional features.  
  
One important decision remains unchanged: We will not add XGBoost, an LLM or a vector database just to make the architecture look advanced. We will build a stronger database and explainable search engine first.  
  
The final report should be our actual engineering blueprint—detailed enough that another developer could understand the system and implement it without guessing.  
  
If you want, I can:  
  
Outline a plan for CSV import and data validation  
Design the entity resolution search ranking pipeline  
Specify backend API endpoints with example usage

**Links**

- <https://github.com/AB-1817/Prospect?utm_source=chatgpt.com>
- <https://github.com/saksham1326/Amazon-ML-Challenge-MahaRudra?utm_source=chatgpt.com>
