import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { noticeFor } from "../src/lib/notice";
import { createSearch, type Filters } from "../src/lib/search";

const search = createSearch(parseCompaniesCsv(readFileSync("companies.csv", "utf8")));
const ids = (q: string) => search(q).matches.map((m) => m.company.companyNumber);
const names = (q: string) =>
  search(q).matches.map((m) => (m.reason.field === "oldName" ? m.company.oldName : m.company.name));
const notice = (query: string, filters?: Filters) => {
  const r = search(query, filters);
  return noticeFor({ ...r, query, total: r.matches.length, closestTotal: r.closest.length });
};

describe("joined words that found nothing before", () => {
  it.each([
    ["vasundraelect", "vasundra elect", 3, "Vasundhra Electricals"],
    ["VasundraElect", "vasundra elect", 3, "Vasundhra Electricals"],
    ["kaveriyatradingpvtltd", "kaveriya trading pvt ltd", 6, "Kaveriya Trading Private Limited"],
    [
      "kaveriatradingprivatelimited",
      "kaveria trading private limited",
      6,
      "Kaveriya Trading Private Limited",
    ],
    [
      "aarohaninfraindiaprivatelimited",
      "aarohan infra india private limited",
      2,
      "Aarohan Infra India Private Limited",
    ],
    ["manthanlogis", "manthan logis", 7, "Manthan Logistics"],
    ["everlinefoodspvtltd", "everline foods pvt ltd", 1, "Everline Foods Private Limited"],
  ])("%s finds what “%s” finds", (joined, spaced, count, title) => {
    expect(ids(joined)).toEqual(ids(spaced));
    expect(ids(joined)).toHaveLength(count);
    expect(notice(joined)?.title).toBe(`Showing results for “${title}”`);
    expect(notice(joined)?.detail).toContain(`No company matches “${joined}” as typed.`);
  });

  it("is never called an exact match", () => {
    for (const q of ["vasundraelect", "kaveriyatradingpvtltd", "everlinefoodspvtltd"]) {
      const r = search(q);
      expect(r.matches.length).toBeGreaterThan(0);
      for (const m of r.matches) expect(m.reason.type).toBe("misspelling");
      expect(r.exactNameCount + r.nameWithoutFormCount + r.formerNameCount).toBe(0);
    }
  });

  it("shows the words that were split in bold", () => {
    expect(notice("vasundraelect")?.corrected).toEqual([
      { text: "Vasundhra", corrected: true },
      { text: "Electricals", corrected: true },
    ]);
  });

  it("says when it is an old name", () => {
    expect(names("everlinefoodspvtltd")).toEqual(["Everline Foods Pvt Ltd"]);
    expect(notice("everlinefoodspvtltd")?.detail).toContain("is an old name.");
  });

  it("still reads a state typed after it", () => {
    const r = search("vasundraelect kerala");
    expect(r.stateInText?.state).toBe("Kerala");
    expect(r.matches).toHaveLength(3);
  });

  it("still says when filters hide the results", () => {
    const states = new Set(search("vasundraelect").matches.map((m) => m.company.state));
    const elsewhere = (["Delhi", "Gujarat", "Kerala", "Karnataka"] as const).find((s) => !states.has(s))!;
    expect(search("vasundraelect", { state: elsewhere })).toMatchObject({
      status: "filtered_out",
      hiddenByFilters: 3,
    });
  });
});

describe("joined words that already worked", () => {
  it.each([
    ["vasundhraelectricals", 1, /^Vasundhra Electricals /],
    ["manthanlogistics", 6, /^Manthan Logistics /],
    ["manthanlogistic", 6, /^Manthan Logistics /],
    ["mantanlogistics", 6, /^Manthan Logistics /],
    ["everlinefoods", 1, /^Everline Foods /],
    ["yashodeepagro delhi", 5, /^Yashodeep Agro /],
  ])("%s: still %i", (q, count, name) => {
    expect(names(q)).toHaveLength(count);
    for (const n of names(q)) expect(n).toMatch(name);
  });
});

describe("a part that is not in the list finds nothing", () => {
  it.each([
    "zomatotrading",
    "zomatofoods",
    "zomatofoodspvtltd",
    "swiggylogistics",
    "tradingzomato",
    "vasundhrazomato",
    "vasundhraairlines",
    // Only the last word can be unfinished.
    "vasuelectricals",
    // Not "infras tar", for Tarangini Infra: three letters fit by chance.
    "infrastar",
    // Not "jaldha" in Rajasthan.
    "jaldharamanthan",
    "zomatotr",
    "privatelimited",
    "asdfghjklqwerty",
    "a".repeat(140),
  ])("%s", (q) => expect(search(q).matches).toEqual([]));
});
