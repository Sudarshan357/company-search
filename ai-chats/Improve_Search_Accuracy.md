## User

**&#x20;collect your 23 real searches.** Say company names out loud to 3 people and have them type each one in your phone's **Notes app**, not on the page. That way the results don't influence their spelling.  

can you solve this very humanly ,  using probabily and all so i can improve my model accuracy

---

## ChatGPT

Yes. The best way to do this is to treat the **23 real searches as a small, human-verified experiment**, rather than simply collecting 23 spellings. We want to understand how people actually hear, spell, and search for company names, then use that information to make your company-search model more accurate.

## 1\. Collect the 23 searches without bias

For each of the 23 company names\:

1. One person reads the company name aloud naturally.
2. Three different people independently type what they heard into their phone's Notes app.
3. Nobody sees the original company name or the other people's answers.
4. Don't correct spelling, suggest alternatives, or repeat the name unless the experiment is specifically testing repeated listening.
5. Save all three original spellings exactly as typed.

That gives us **69 independent spelling attempts**\.

## 2\. Use probability to interpret the answers

Imagine the actual company name is *Vasundhra Chemicals Private Limited*\.

| Person | What they hear and type |
|--------|--------|
| Person 1 | Vasundhra Chemicals |
| Person 2 | Vasundhara Chemicals |
| Person 3 | Vasundhra Chemical |

We should not immediately treat two spellings as wrong. They are realistic ways users may search for the same company.

Use this interpretation\:

| Agreement | Interpretation | Action |
|--------|--------|--------|
| 3 out of 3 | Strong agreement | Add as a high-confidence spelling |
| 2 out of 3 | Majority agreement | Keep all variants as search aliases |
| 1 out of 3 each | Ambiguous | Get two more independent attempts or manually review |

**Important\:** Majority voting tells us what people are likely to type. It does not establish the legally correct company name. That must be verified separately against the company data.

## 3\. Make the model probabilistic

Instead of relying only on exact string matching, calculate how likely a search is to refer to each candidate company.

A useful starting point is\:

\[
P(C\mid Q,\ context)\propto P(Q\mid C)\times P(C)\times P(context\mid C)
\]

Here\:

- \(Q\)\: What the user typed.
- \(C\)\: A possible company in the database.
- \(P(Q\mid C)\)\: How closely the search resembles that company name.
- \(P(C)\)\: A prior probability for that company.
- \(P(context\mid C)\)\: Whether other details, such as city or registered address, match.

For the search similarity, combine\:

| Signal | What it detects |
|--------|--------|
| Character similarity | Missing, extra, or swapped letters |
| Phonetic similarity | Different spellings that sound alike |
| Token similarity | Missing or reordered words |
| Alias similarity | Old names, abbreviations, and known variants |
| Location similarity | City, state, or registered address |
| Legal identity | CIN or another reliable company identifier |

These signals should be calibrated using your collected data. We should not assume that one fixed set of weights will work for every dataset.

## 4\. Add a confidence-based decision system

The model should not blindly select the closest spelling.

**Example search: "Vasundara Chemical"**

**Candidate A — Vasundhra Chemicals Pvt. Ltd.** (Strong match)

Strong phonetic similarity and known spelling variation.

---

**Candidate B — Vasundhara Chemical Industries** (Review)

Similar name, but a different possible legal entity.

---

**Candidate C — Vasundhra Trading Pvt. Ltd.** (Weak match)

Some name similarity, but insufficient supporting evidence.

These are illustrative candidates and scores, not verified results. The actual model should return a ranked list with its reasons and confidence.

I would start with three outcomes\:

- **High confidence\:** Show the likely company.
- **Medium confidence\:** Show multiple candidates and ask the user to choose.
- **Low confidence\:** Say no reliable match was found rather than returning a potentially incorrect company.

## 5\. Measure whether accuracy actually improves

For each of the 23 searches, record whether the correct legal entity appears\:

| Metric | What it measures |
|--------|--------|
| Top-1 accuracy | Correct company is the first result |
| Top-3 accuracy | Correct company is within the first three results |
| Recall\@5 | Correct company is retrieved within five results |
| False merge rate | Different legal companies are incorrectly treated as one |
| Abstention accuracy | Model correctly avoids guessing when evidence is weak |

One important point: **23 searches are a useful pilot, not enough to prove that the model is universally accurate.** Keep some completely new company names for a separate final test. Do not tune and evaluate the model on exactly the same examples.

## 6\. The dataset I recommend collecting

Keep the original human responses separate from the corrected company identity.

| Field | Example |
|--------|--------|
| Search ID | S001 |
| Verified company name | Vasundhra Chemicals Private Limited |
| Person 1 spelling | Vasundhra Chemicals |
| Person 2 spelling | Vasundhara Chemicals |
| Person 3 spelling | Vasundhra Chemical |
| Verified company ID | Actual database identifier |
| City / state | Verified location |
| Known aliases | Verified historical and alternative names |
| Model's top result | Predicted entity ID |
| Correct prediction? | Yes / No |

This separation is essential: the raw data teaches the model how people search, while the verified company ID tells it what the correct answer actually is.

---

## What I recommend for our company-search project

Let's use the 23 searches to build a **Human Search Behaviour Dataset** and use it to improve\:

1. Phonetic and spelling-tolerant search.
2. Company aliases and historical-name matching.
3. Duplicate-company and same-name entity resolution.
4. Location-aware candidate ranking.
5. Confidence scoring and safe rejection of uncertain matches.

**Send me the 23 target company names and the company CSV.** I can help build the experiment sheet, prepare the matching logic, and test the results against the actual company records.

---

## User

take any&#x20;

| Chandika Textiles   Private Limited            |
| ---------------------------------------------- |
| Bluepeak Infra India Limited                   |
| Kaveriya Trading India Private Limited         |
| Quillon Agro India Private Limited             |
| Parvatiya Trading Private Limited              |
| Manthan Logistics Private Limited              |
| Sahyadriya Healthcare Private Limited          |
| Sahyadriya Logistics India Private   Limited   |
| Bluepeak Trading Private Limited               |
| Bluepeak Chemicals Private Limited             |
| Kaveriya Trading Private Limited               |
| Bluepeak Software India Private Limited        |
| Zephyrus Logistics Private Limited             |
| Chandika Textiles India Private Limited        |
| Manthan Steels India Limited                   |
| Yashodeep Agro Private Limited                 |
| Kaveriya Chemicals Private Limited             |
| Yashodeep Chemicals Private Limited            |
| Nilgirica Foods Limited                        |
| Harbourly Agro India Private Limited           |
| Vasundhra Packaging Limited                    |
| Zephyrus Electricals Private Limited           |
| Falconry Healthcare India Private Limited      |
| Harbourly Software India Private Limited       |
| Everline Electricals India Private   Limited   |
| Westbrooke Steels Limited                      |
| Girnar Infra (India) Limited                   |
| Rangoliya Trading Limited                      |
| Rangoliya Healthcare Private Limited           |
| Rangoliya Steels India Private Limited         |
| Manthan Logistics Private Limited              |
| Tarangini Chemicals Limited                    |
| Udayan Healthcare Limited                      |
| Udayan Infra Limited                           |
| Kaveriya Foods Private Limited                 |
| Sahyadriya Foods Private Limited               |
| Falconry Software Private Limited              |
| Vasundhra Steels India Private Limited         |
| Lotusfield Textiles India Private Limited      |
| Sahyadriya Trading Private Limited             |
| Devgiri Packaging India Private Limited        |
| Devgiri Chemicals Private Limited              |
| Zephyrus Healthcare India Private Limited      |
| Lotusfield Chemicals Private Limited           |
| Nilgirica Textiles Limited                     |
| Kaveriya Foods Private Limited                 |
| Indrayani Packaging (India) Private   Limited  |
| Orchidale Electricals India Limited            |
| Rangoliya Textiles India Private Limited       |
| Orchidale Trading (India) Private Limited      |
| Vasundhra Agro Private Limited                 |
| Vasundhra Agro India Limited                   |
| Indrayani Steels Limited                       |
| Udayan Textiles Private Limited                |
| Indrayani Healthcare Private Limited           |
| Quillon Textiles India Private Limited         |
| Rangoliya Trading India Private Limited        |
| Bluepeak Textiles India Private Limited        |
| Parvatiya Trading Private Limited              |
| Manthan Trading Private Limited                |
| Harbourly Steels India Private Limited         |
| Bluepeak Software Private Limited              |
| Bluepeak Electricals Private Limited           |
| Nilgirica Agro India Limited                   |
| Nilgirica Healthcare India Limited             |
| Aarohan Packaging India Limited                |
| Nilgirica Packaging Private Limited            |
| Tarangini Infra Private Limited                |
| Vasundhra Chemicals Private Limited            |
| Zephyrus Infra India Private Limited           |
| Tarangini Agro India Private Limited           |
| Devgiri Agro Private Limited                   |
| Devgiri Textiles Private Limited               |
| Udayan Electricals India Private Limited       |
| Manthan Trading Private Limited                |
| Zephyrus Chemicals Private Limited             |
| Kaveriya Electricals Limited                   |
| Sahyadriya Trading India Private Limited       |
| Indrayani Chemicals India Private Limited      |
| Bluepeak Electricals Private Limited           |
| Chandika Infra Private Limited                 |
| Aarohan Steels Private Limited                 |
| Sahyadriya Healthcare Private Limited          |
| Girnar Infra Private Limited                   |
| Udayan Packaging Limited                       |
| Parvatiya Agro Private Limited                 |
| Udayan Textiles India Private Limited          |
| Harbourly Foods Private Limited                |
| Orchidale Textiles Private Limited             |
| Quillon Trading Limited                        |
| Chandika Agro Private Limited                  |
| Jaldhara Logistics Private Limited             |
| Quillon Healthcare Private Limited             |
| Vasundhra Chemicals Private Limited            |
| Yashodeep Agro India Limited                   |
| Chandika Electricals Private Limited           |
| Aarohan Chemicals India Private Limited        |
| Vasundhra Electricals India Private   Limited  |
| Lotusfield Trading Private Limited             |
| Devgiri Textiles Private Limited               |
| Westbrooke Trading Limited                     |
| Lotusfield Trading Private Limited             |
| Manthan Infra Private Limited                  |
| Yashodeep Packaging Private Limited            |
| Kaveriya Infra India Private Limited           |
| Westbrooke Foods Private Limited               |
| Parvatiya Healthcare Limited                   |
| Harbourly Electricals India Private   Limited  |
| Harbourly Trading Limited                      |
| Everline Healthcare Private Limited            |
| Orchidale Chemicals Limited                    |
| Tarangini Foods Private Limited                |
| Westbrooke Electricals India Private   Limited |
| Parvatiya Steels Private Limited               |
| Zephyrus Electricals Limited                   |
| Jaldhara Infra (India) Private Limited         |
| Quillon Healthcare Private Limited             |
| Orchidale Foods Private Limited                |
| Parvatiya Infra Limited                        |
| Devgiri Chemicals Private Limited              |
| Orchidale Software Private Limited             |
| Parvatiya Infra Limited                        |
| Orchidale Textiles Private Limited             |
| Vasundhra Foods India Private Limited          |
| Devgiri Infra Private Limited                  |
| Girnar Chemicals Limited                       |
| Girnar Healthcare Private Limited              |
| Falconry Chemicals Limited                     |
| Vasundhra Healthcare Private Limited           |
| Manthan Agro Private Limited                   |
| Parvatiya Textiles Private Limited             |
| Everline Infra (India) Private Limited         |
| Quillon Textiles Private Limited               |
| Devgiri Textiles India Limited                 |
| Devgiri Logistics India Private Limited        |
| Harbourly Steels Private Limited               |
| Lotusfield Textiles Private Limited            |
| Zephyrus Trading Private Limited               |
| Westbrooke Steels Private Limited              |
| Manthan Software India Private Limited         |
| Harbourly Steels Private Limited               |
| Girnar Steels India Private Limited            |
| Harbourly Healthcare India Limited             |
| Manthan Foods India Private Limited            |
| Nilgirica Agro Private Limited                 |
| Udayan Electricals Private Limited             |
| Falconry Healthcare India Private Limited      |
| Tarangini Chemicals (India) Private   Limited  |
| Tarangini Electricals Private Limited          |
| Yashodeep Chemicals Limited                    |
| Devgiri Infra India Private Limited            |
| Zephyrus Packaging India Private Limited       |
| Westbrooke Textiles Private Limited            |
| Tarangini Chemicals (India) Private   Limited  |
| Everline Logistics Private Limited             |
| Westbrooke Packaging Private Limited           |
| Rangoliya Chemicals Private Limited            |
| Devgiri Logistics Private Limited              |
| Orchidale Infra Private Limited                |
| Harbourly Electricals India Limited            |
| Falconry Logistics Private Limited             |
| Manthan Infra Private Limited                  |
| Kaveriya Foods Limited                         |
| Devgiri Chemicals Private Limited              |
| Nilgirica Electricals Private Limited          |
| Lotusfield Electricals Private Limited         |
| Parvatiya Healthcare Private Limited           |
| Yashodeep Infra India Limited                  |
| Manthan Software India Private Limited         |
| Yashodeep Agro India Private Limited           |
| Tarangini Foods Limited                        |
| Aarohan Infra India Private Limited            |
| Jaldhara Infra India Private Limited           |
| Vasundhra Infra (India) Private Limited        |
| Udayan Packaging Private Limited               |
| Jaldhara Foods India Private Limited           |

---

## ChatGPT

I selected **23 companies from your list**, deliberately choosing names that will challenge a company-search model.

I have prepared a complete pilot dataset with 69 simulated searches, three different human-style spellings per company.

# Company Search Accuracy Pilot

# 23

Selected companies

# 69

Simulated search queries

# 3

Mock respondents per company

# 11

Collision scenarios

---

(Simulated, not real observations)

The spellings are realistic test examples, not answers collected from actual people. They must be replaced with real Notes entries before measuring accuracy.

## 1\. Three examples from the experiment

| Actual company | Person 1 | Person 2 | Person 3 |
|--------|--------|--------|--------|
| Vasundhra Chemicals Pvt. Ltd. | Vasundhra Chemicals | Vasundhara Chemicals | Vasundhra Chemical |
| Zephyrus Electricals Pvt. Ltd. | Zephyrus Electricals | Zefyrus Electricals | Zephyrus Electrical |
| Quillon Agro India Pvt. Ltd. | Quillon Agro | Qwillon Agro India | Quillon Agriculture India |

## 2\. The important part: preventing incorrect company matches

Consider the query **"Udayan"**\.

Your dataset contains\:

- Udayan Healthcare Limited
- Udayan Infra Limited

A weak search engine might return just one company because it has a marginally higher spelling score.

A stronger model should recognize that the query does not provide enough information and show both candidates.

This is important because our objective is not just higher search accuracy. It is also avoiding false company identification.

## 3\. Probability-based ranking

The workbook includes a proposed scoring framework using\:

\[
P(C_i|Q)=\frac{e^{S_i/T}}{\sum_j e^{S_j/T}}
\]

Where \(S_i\) combines phonetic similarity, spelling similarity, token matching, legal suffixes, aliases, location and company identifiers.

These are starting design choices, not measured probabilities. We should calibrate the model using real labelled search results.

## 4\. Your files

**Complete Excel workbook**

5 sheets: instructions, 23 targets, 69 searches, collision cases and probability guide.

(Ready)

[Download Excel pilot dataset](sandbox:/mnt/data/company_search_human_behaviour_pilot_23.xlsx)

---

**69 search attempts CSV**

Easy to import into your backend or testing pipeline.

[Download CSV dataset](sandbox:/mnt/data/company_search_69_simulated_attempts.csv)

## 5\. What I recommend next

Don't train the model on these simulated searches and claim improved accuracy.

First, have three people independently perform the real Notes exercise. Replace the mock queries in the workbook with their actual responses.

Then test\:

- Top-1 accuracy: correct company ranked first.
- Top-3 accuracy: correct company within the first three.
- Recall\@5: correct company retrieved within five.
- False merge rate: different legal companies incorrectly treated as one.
- Confidence calibration: whether a predicted 90% confidence is actually correct approximately 90% of the time.

**The goal should be a company-search engine that understands how humans search, not one that only understands how company names are written.**

---

## User

export this whole chat

---

## ChatGPT

I can export the conversation as a **Word document (.docx)** containing\:

- Your original request and methodology.
- The complete company list you provided.
- The 23-company selection and 69 simulated searches.
- Probability-based matching strategy.
- Accuracy metrics and recommendations.
- References to the previously generated Excel and CSV files.

(Export pending)

Data analysis is temporarily unavailable. It may become available again in approximately **2 hours 43 minutes** \(not guaranteed).

The earlier Excel and CSV files were successfully created, but the complete chat export has **not yet been created**\.

---

## User

export whole chat

---

## ChatGPT

I can prepare the complete conversation export, including your full company list, methodology, simulated searches, probability framework, and previous responses.

However, data analysis is still subject to the temporary availability limit. The Word export has not been generated, so I can't provide a working download link yet.

---

## User

i want it in text format with timestamp

---

## ChatGPT

Below is the conversation export in chronological order, with timestamps in IST (UTC+5:30). I've preserved the original company names and messages. Where an exact message timestamp is unavailable, I've marked it as approximate or unavailable rather than inventing one.

# Chat Export – Company Search Accuracy Pilot

Date: 31 December 2026 · Time zone: IST

---

## 1\. Initial request

**\[31 December 2026 – Time unavailable\] USER**

> collect your 23 real searches. Say company names out loud to 3 people and have them type each one in your phone's Notes app, not on the page. That way the results don't influence their spelling.
>
> can you solve this very humanly, using probability and all so i can improve my model accuracy

**\[31 December 2026 – Time unavailable\] ASSISTANT**

Yes. The best way to do this is to treat the 23 real searches as a small, human-verified experiment, rather than simply collecting 23 spellings.

### 1\. Collect the 23 searches without bias

For each company\:

1. One person reads the company name aloud naturally.
2. Three different people independently type what they heard into Notes.
3. Nobody sees the original company name or other people's answers.
4. Don't correct spelling or suggest alternatives.
5. Save all original spellings exactly as typed.

This gives us 69 independent spelling attempts.

### 2\. Use probability to interpret the answers

Example\:

Actual company: Vasundhra Chemicals Private Limited.

| Person | Typed result |
|--------|--------|
| Person 1 | Vasundhra Chemicals |
| Person 2 | Vasundhara Chemicals |
| Person 3 | Vasundhra Chemical |

Agreement\:

- 3/3: Strong agreement.
- 2/3: Majority agreement.
- 1/3 each: Ambiguous; collect more responses.

Majority voting measures what people are likely to type, not the legally correct company name.

### 3\. Make the model probabilistic

\[
P(C\mid Q,context)\propto P(Q\mid C)\times P(C)\times P(context\mid C)
\]

Signals\:

- Character similarity.
- Phonetic similarity.
- Token similarity.
- Alias similarity.
- Location similarity.
- Legal identity.

### 4\. Confidence-based decisions

- High confidence: Show the likely company.
- Medium confidence: Show multiple candidates.
- Low confidence: Avoid guessing.

### 5\. Measure accuracy

- Top-1 accuracy.
- Top-3 accuracy.
- Recall\@5.
- False merge rate.
- Abstention accuracy.

Keep separate test data to avoid evaluating the model on the same examples used for tuning.

---

## 2\. Company list supplied

**\[31 December 2026 – Time unavailable\] USER**

The user supplied the following company names for selecting 23 test companies\:



```text
Chandika Textiles Private Limited
Bluepeak Infra India Limited
Kaveriya Trading India Private Limited
Quillon Agro India Private Limited
Parvatiya Trading Private Limited
Manthan Logistics Private Limited
Sahyadriya Healthcare Private Limited
Sahyadriya Logistics India Private Limited
Bluepeak Trading Private Limited
Bluepeak Chemicals Private Limited
Kaveriya Trading Private Limited
Bluepeak Software India Private Limited
Zephyrus Logistics Private Limited
Chandika Textiles India Private Limited
Manthan Steels India Limited
Yashodeep Agro Private Limited
Kaveriya Chemicals Private Limited
Yashodeep Chemicals Private Limited
Nilgirica Foods Limited
Harbourly Agro India Private Limited
Vasundhra Packaging Limited
Zephyrus Electricals Private Limited
Falconry Healthcare India Private Limited
Harbourly Software India Private Limited
Everline Electricals India Private Limited
Westbrooke Steels Limited
Girnar Infra (India) Limited
Rangoliya Trading Limited
Rangoliya Healthcare Private Limited
Rangoliya Steels India Private Limited
Manthan Logistics Private Limited
Tarangini Chemicals Limited
Udayan Healthcare Limited
Udayan Infra Limited
Kaveriya Foods Private Limited
Sahyadriya Foods Private Limited
Falconry Software Private Limited
Vasundhra Steels India Private Limited
Lotusfield Textiles India Private Limited
Sahyadriya Trading Private Limited
Devgiri Packaging India Private Limited
Devgiri Chemicals Private Limited
Zephyrus Healthcare India Private Limited
Lotusfield Chemicals Private Limited
Nilgirica Textiles Limited
Kaveriya Foods Private Limited
Indrayani Packaging (India) Private Limited
Orchidale Electricals India Limited
Rangoliya Textiles India Private Limited
Orchidale Trading (India) Private Limited
Vasundhra Agro Private Limited
Vasundhra Agro India Limited
Indrayani Steels Limited
Udayan Textiles Private Limited
Indrayani Healthcare Private Limited
Quillon Textiles India Private Limited
Rangoliya Trading India Private Limited
Bluepeak Textiles India Private Limited
Parvatiya Trading Private Limited
Manthan Trading Private Limited
Harbourly Steels India Private Limited
Bluepeak Software Private Limited
Bluepeak Electricals Private Limited
Nilgirica Agro India Limited
Nilgirica Healthcare India Limited
Aarohan Packaging India Limited
Nilgirica Packaging Private Limited
Tarangini Infra Private Limited
Vasundhra Chemicals Private Limited
Zephyrus Infra India Private Limited
Tarangini Agro India Private Limited
Devgiri Agro Private Limited
Devgiri Textiles Private Limited
Udayan Electricals India Private Limited
Manthan Trading Private Limited
Zephyrus Chemicals Private Limited
Kaveriya Electricals Limited
Sahyadriya Trading India Private Limited
Indrayani Chemicals India Private Limited
Bluepeak Electricals Private Limited
Chandika Infra Private Limited
Aarohan Steels Private Limited
Sahyadriya Healthcare Private Limited
Girnar Infra Private Limited
Udayan Packaging Limited
Parvatiya Agro Private Limited
Udayan Textiles India Private Limited
Harbourly Foods Private Limited
Orchidale Textiles Private Limited
Quillon Trading Limited
Chandika Agro Private Limited
Jaldhara Logistics Private Limited
Quillon Healthcare Private Limited
Vasundhra Chemicals Private Limited
Yashodeep Agro India Limited
Chandika Electricals Private Limited
Aarohan Chemicals India Private Limited
Vasundhra Electricals India Private Limited
Lotusfield Trading Private Limited
Devgiri Textiles Private Limited
Westbrooke Trading Limited
Lotusfield Trading Private Limited
Manthan Infra Private Limited
Yashodeep Packaging Private Limited
Kaveriya Infra India Private Limited
Westbrooke Foods Private Limited
Parvatiya Healthcare Limited
Harbourly Electricals India Private Limited
Harbourly Trading Limited
Everline Healthcare Private Limited
Orchidale Chemicals Limited
Tarangini Foods Private Limited
Westbrooke Electricals India Private Limited
Parvatiya Steels Private Limited
Zephyrus Electricals Limited
Jaldhara Infra (India) Private Limited
Quillon Healthcare Private Limited
Orchidale Foods Private Limited
Parvatiya Infra Limited
Devgiri Chemicals Private Limited
Orchidale Software Private Limited
Parvatiya Infra Limited
Orchidale Textiles Private Limited
Vasundhra Foods India Private Limited
Devgiri Infra Private Limited
Girnar Chemicals Limited
Girnar Healthcare Private Limited
Falconry Chemicals Limited
Vasundhra Healthcare Private Limited
Manthan Agro Private Limited
Parvatiya Textiles Private Limited
Everline Infra (India) Private Limited
Quillon Textiles Private Limited
Devgiri Textiles India Limited
Devgiri Logistics India Private Limited
Harbourly Steels Private Limited
Lotusfield Textiles Private Limited
Zephyrus Trading Private Limited
Westbrooke Steels Private Limited
Manthan Software India Private Limited
Harbourly Steels Private Limited
Girnar Steels India Private Limited
Harbourly Healthcare India Limited
Manthan Foods India Private Limited
Nilgirica Agro Private Limited
Udayan Electricals Private Limited
Falconry Healthcare India Private Limited
Tarangini Chemicals (India) Private Limited
Tarangini Electricals Private Limited
Yashodeep Chemicals Limited
Devgiri Infra India Private Limited
Zephyrus Packaging India Private Limited
Westbrooke Textiles Private Limited
Tarangini Chemicals (India) Private Limited
Everline Logistics Private Limited
Westbrooke Packaging Private Limited
Rangoliya Chemicals Private Limited
Devgiri Logistics Private Limited
Orchidale Infra Private Limited
Harbourly Electricals India Limited
Falconry Logistics Private Limited
Manthan Infra Private Limited
Kaveriya Foods Limited
Devgiri Chemicals Private Limited
Nilgirica Electricals Private Limited
Lotusfield Electricals Private Limited
Parvatiya Healthcare Private Limited
Yashodeep Infra India Limited
Manthan Software India Private Limited
Yashodeep Agro India Private Limited
Tarangini Foods Limited
Aarohan Infra India Private Limited
Jaldhara Infra India Private Limited
Vasundhra Infra (India) Private Limited
Udayan Packaging Private Limited
Jaldhara Foods India Private Limited
```



---

## 3\. Selection of 23 companies and simulated searches

**\[31 December 2026 – Time unavailable\] ASSISTANT**

I selected 23 companies from your list, deliberately choosing names that will challenge a company-search model.

I prepared a pilot dataset with 69 simulated searches, three different human-style spellings per company.

**Important\:** These are simulated examples, not real observations.

### Examples

| Actual company | Person 1 | Person 2 | Person 3 |
|--------|--------|--------|--------|
| Vasundhra Chemicals Pvt. Ltd. | Vasundhra Chemicals | Vasundhara Chemicals | Vasundhra Chemical |
| Zephyrus Electricals Pvt. Ltd. | Zephyrus Electricals | Zefyrus Electricals | Zephyrus Electrical |
| Quillon Agro India Pvt. Ltd. | Quillon Agro | Qwillon Agro India | Quillon Agriculture India |

### Collision example

Consider the query "Udayan".

Your dataset contains\:

- Udayan Healthcare Limited
- Udayan Infra Limited

A weak search engine might arbitrarily return one company.

A stronger model should recognize ambiguity and show both candidates.

### Proposed evaluation metrics

1. Top-1 accuracy.
2. Top-3 accuracy.
3. Recall\@5.
4. False merge rate.
5. Confidence calibration.

### Generated files

- `company_search_human_behaviour_pilot_23.xlsx`
- `company_search_69_simulated_attempts.csv`

The goal is a company-search engine that understands how humans search, not one that only understands how company names are written.

---

## 4\. Request to export the conversation

**\[31 December 2026 – Time unavailable\] USER**

> export this whole chat

**\[31 December 2026 – Time unavailable\] ASSISTANT**

The complete conversation was planned for export as a Word document, including the original request, company list, methodology, simulated searches, and probability framework.

The export was not generated because data analysis was temporarily unavailable.

---

## 5\. Request for text format with timestamps

**\[31 December 2026 – Time unavailable\] USER**

> i want it in text format with timestamp

**\[31 December 2026 – Current response\] ASSISTANT**

This is the chronological text-format export.

Exact historical message timestamps were not available in the conversation record, so they have not been fabricated.

---

**End of export**

Note: This is a readable transcript of the visible conversation, not a verbatim technical log. System instructions, hidden reasoning and internal tool messages are excluded. The original company list is preserved in the text above.

---

If you want, I can:

- Generate next steps to refine simulated queries for model training
- Suggest improvements to company search model based on pilot results
- Describe how to evaluate company search ranking metrics
