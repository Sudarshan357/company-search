import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { createSearch } from "../src/lib/search";

const companies = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
const search = createSearch(companies);

describe("mistakes real people make", () => {
  it.each([
    ["Vasundhara Chemicals", /^Vasundhra Chemicals /, 5, "misspelling"],
    ["Kaveriya Infrastructure", /^Kaveriya Infra /, 2, "misspelling"],
    ["Falcon Logistics", /^Falconry Logistics /, 4, "partial"],
    ["Sahyadriya Health Care", /^Sahyadriya Healthcare /, 3, "misspelling"],
    ["Logistics Manthan", /^Manthan Logistics /, 7, "partial"],
    ["Yashodeep Healthcare India", /^Yashodeep Healthcare \(?India\)? /, 3, "name_without_legal_form"],
  ])("%s", (typed, name, count, reason) => {
    const { matches } = search(typed);
    expect(matches).toHaveLength(count);
    for (const m of matches) {
      expect(m.company.name).toMatch(name);
      expect(m.reason.type).toBe(reason);
    }
  });

  it("Yashodeep Healthcare India includes the (India) spelling", () => {
    const names = search("Yashodeep Healthcare India").matches.map((m) => m.company.name);
    expect(names).toContain("Yashodeep Healthcare (India) Private Limited");
  });
});

describe("closest names: suggestions, never matches", () => {
  it("Kaveriya Traders suggests the Kaveriya Trading companies", () => {
    const r = search("Kaveriya Traders");
    expect(r).toMatchObject({ status: "no_match", matches: [] });
    expect(r.closest).toHaveLength(6);
    expect(r.closest.map((c) => c.company.name)).toEqual([
      ...Array(5).fill("Kaveriya Trading Private Limited"),
      "Kaveriya Trading India Private Limited",
    ]);
  });

  it("works when the first word is misspelt too", () => {
    expect(search("Kaveria Traders").closest).toHaveLength(6);
  });

  it("offers everything with that first word when the rest fits nothing", () => {
    const { closest } = search("Kaveriya Airlines");
    expect(closest.length).toBeGreaterThan(6);
    for (const c of closest) {
      expect(c.viaOldName ? c.company.oldName : c.company.name).toMatch(/^Kaveriya /);
    }
  });

  it.each(["Zomato Trading", "Zomato", "Trading Zomato", "Blue Star", "Lotus Herbals", "Tata Steels"])(
    "%s suggests nothing",
    (q) => expect(search(q)).toMatchObject({ status: "no_match", matches: [], closest: [] }),
  );

  it("respects filters and counts what they hide", () => {
    const r = search("Kaveriya Traders", { state: "Tamil Nadu" });
    expect(r.closest).toHaveLength(1);
    expect(r.hiddenByFilters).toBe(5);
  });

  it("is empty whenever there are real matches", () => {
    expect(search("Kaveriya Trading").closest).toEqual([]);
  });
});

describe("shared-name counts", () => {
  it("counts companies with the searched name, even ones a filter hides", () => {
    const r = search("Vasundhra Chemicals Private Limited", { state: "Delhi" });
    expect(r.matches).toHaveLength(1);
    expect(r.exactNameCount).toBe(5);
    expect(r.hiddenByFilters).toBe(4);
  });

  it("counts former holders separately", () => {
    expect(search("Udayan Healthcare Limited")).toMatchObject({ exactNameCount: 2, formerNameCount: 1 });
    expect(search("Rangoliya Steels Pvt Ltd")).toMatchObject({ exactNameCount: 0, formerNameCount: 3 });
  });
});
