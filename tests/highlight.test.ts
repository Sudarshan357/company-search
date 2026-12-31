import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { matchedWords } from "../src/lib/highlight";
import { createSearch } from "../src/lib/search";

const companies = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
const search = createSearch(companies);

const marked = (typed: string, name: string) => {
  const words = name.split(" ");
  return matchedWords([typed], name)
    .map((i) => words[i])
    .join(" ");
};

describe("matched words", () => {
  it.each([
    ["Udayan Healthcare Limited", "Udayan Healthcare Private Limited", "Udayan Healthcare"],
    ["vasu", "Vasundhra Chemicals Private Limited", "Vasundhra"],
    ["foods aarohan", "Aarohan Foods Private Limited", "Aarohan Foods"],
    ["kaveria trading", "Kaveriya Trading Private Limited", "Kaveriya Trading"],
    ["kaveriyatrading", "Kaveriya Trading Private Limited", "Kaveriya Trading"],
    ["blue peak infra", "Bluepeak Infra Private Limited", "Bluepeak Infra"],
    ["manthan l", "Manthan Logistics Limited", "Manthan Logistics"],
    ["orchidale india", "Orchidale Electricals (India) Private Limited", "Orchidale (India)"],
    ["trading", "Kaveriya Trading India Private Limited", "Trading"],
    ["Zomato", "Kaveriya Trading Private Limited", ""],
  ])("%s marks the right words of %s", (typed, name, expected) => {
    expect(marked(typed, name)).toBe(expected);
  });

  it.each(["Pvt Ltd", "private limited", "(P) Ltd."])("marks the ending when only %s was typed", (typed) => {
    expect(marked(typed, "Kaveriya Trading Private Limited")).toBe("Private Limited");
  });

  it("uses the first text that fits", () => {
    const name = "Manthan Logistics Private Limited";
    expect(matchedWords(["Zomato", "manthan"], name)).toEqual([0]);
  });

  // If the search's rules change and these do not follow, this is what notices.
  const queries = [
    "Vasundhra Chemicals",
    "Foods in Delhi",
    "Delhi Foods",
    "Yashodeep Agro 1985",
    "vasundraelect",
    "fods indelhi",
    "manthanlogistics",
    "yashodeepagro delhi2015",
    "Udaan",
    "kaveria trading",
    "kaveri packaging",
    "The Manthan Logistics",
    "Chandra Textiles",
    "blue peak",
    "infrastructure",
    "M/s Udayan Healthcare Pvt Ltd",
    "vasundhra p",
    "manthannn",
    "agro",
  ];
  it.each(queries)("%s: every company found by its name has a marked word, never the ending", (query) => {
    const { matches, searchedText } = search(query);
    expect(matches.length).toBeGreaterThan(0);
    for (const { company, reason } of matches.filter((m) => m.reason.field === "name")) {
      const words = matchedWords([searchedText], company.name).map((i) => company.name.split(" ")[i]);
      expect(words.length, `${company.name}: ${reason.type}`).toBeGreaterThan(0);
      expect(words).not.toContain("Private");
      expect(words).not.toContain("Limited");
    }
  });
});
