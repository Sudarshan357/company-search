import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { createSearch } from "../src/lib/search";

const companies = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
const search = createSearch(companies);
const CIN = "U16488TG1997PTC100685"; // Manthan Logistics Private Limited, Telangana

describe("an unknown company number is never a match", () => {
  it.each([
    "U16488TG1997PTC100686",
    "u16488tg1997ptc100686",
    "CIN: U16488TG1997PTC100686",
    "U16488-TG-1997-PTC-100686",
    "U16488 TG 1997 PTC 100686",
    "U16488 TG 1997 PTC 1006855", // one digit too many, in pieces
  ])("%s: only a suggestion", (q) => {
    const r = search(q);
    expect(r).toMatchObject({ status: "no_match", matches: [], numberCheck: { problem: "not_found" } });
    expect(r.closest.map((c) => c.company.companyNumber)).toContain(CIN);
  });

  // Every sixth company, so this stays quick.
  it("a company's number with its last digit changed matches nothing", () => {
    const known = new Set(companies.map((c) => c.companyNumber));
    for (const { companyNumber } of companies.filter((_, i) => i % 6 === 0)) {
      const wrong = companyNumber.slice(0, -1) + ((Number(companyNumber.at(-1)) + 1) % 10);
      if (known.has(wrong)) continue;
      const r = search(wrong);
      expect(r.matches).toEqual([]);
      expect(r.closest.map((c) => c.company.companyNumber)).toContain(companyNumber);
    }
  });

  it("beside another company's name, only that name matches", () => {
    const r = search("Vasundhra Chemicals U16488TG1997PTC100686");
    expect(new Set(r.matches.map((m) => m.company.name))).toEqual(new Set(["Vasundhra Chemicals Private Limited"]));
  });

  it("says when a filter hides the suggestion", () => {
    expect(search("U16488TG1997PTC100686", { state: "Delhi" })).toMatchObject({ closest: [], hiddenByFilters: 1 });
  });

  it.each(["U16488-TG-1997-PTC-100685", "U16488–TG–1997–PTC–100685", "U16488/TG/1997/PTC/100685"])(
    "%s: right, however it is separated",
    (q) => {
      const { matches } = search(q);
      expect(matches.map((m) => [m.company.companyNumber, m.reason.type])).toEqual([[CIN, "exact_number"]]);
    },
  );
});

describe("did you mean", () => {
  it.each([
    ["Kaveriya Traders", "Kaveriya Trading"],
    ["Kaveria Traders Pvt Ltd", "Kaveriya Trading"],
    ["Kaveriya Traders, Delhi", "Kaveriya Trading"],
    ["Kaveriya Airlines", null],
    ["Shree Ganesh Traders", null],
    ["Zomato", null],
  ])("%s: %s", (q, expected) => {
    const r = search(q);
    expect(r).toMatchObject({ status: "no_match", matches: [], didYouMean: expected });
    if (expected) expect(search(expected).status).toBe("ok");
  });

  it("is not offered when something matches", () => {
    expect(search("Kaveriya Trading").didYouMean).toBeNull();
  });
});

describe("which office is left out", () => {
  it.each([
    "Manthan Logistics, Telangana branch",
    "Manthan Logistics Telangana branch office",
    "Manthan Logistics head office, Telangana",
    "Manthan Logistics Regd. Office Telangana",
    "Manthan Logistics, TG branch",
  ])("%s", (q) => {
    const r = search(q);
    expect(r.stateInText?.state).toBe("Telangana");
    expect(r.matches[0]!.company.state).toBe("Telangana");
    expect(r.matches.map((m) => m.company)).toEqual(search("Manthan Logistics Telangana").matches.map((m) => m.company));
    expect(r.ignoredWords.length).toBeGreaterThan(0);
  });

  it.each(["branch", "head office"])("%s alone finds nothing", (q) => {
    expect(search(q).matches).toEqual([]);
  });
});
