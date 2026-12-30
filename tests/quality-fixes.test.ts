import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { noticeFor } from "../src/lib/notice";
import { createSearch, type Filters } from "../src/lib/search";

const search = createSearch(parseCompaniesCsv(readFileSync("companies.csv", "utf8")));
const respond = (query: string, filters?: Filters) => {
  const r = search(query, filters);
  return { ...r, query, total: r.matches.length, closestTotal: r.closest.length };
};
/** "Name, state year" for the first few results. */
const top = (query: string, count: number) =>
  search(query)
    .matches.slice(0, count)
    .map(({ company: c }) => `${c.name}, ${c.state} ${c.incorporated.slice(0, 4)}`);

describe('"in" right before a state', () => {
  it("shows the plain name before the India one", () => {
    expect(top("Chandika Textiles in Uttar Pradesh", 2)).toEqual([
      "Chandika Textiles Private Limited, Uttar Pradesh 2023",
      "Chandika Textiles India Private Limited, Uttar Pradesh 2022",
    ]);
  });

  it("finds Foods in Delhi", () => {
    expect(top("Foods in Delhi", 1)).toEqual(["Aarohan Foods Private Limited, Delhi 2003"]);
  });

  it("is not a spelling correction", () => {
    const r = respond("Aarohan Steels in Delhi");
    expect(r.matches[0]!.reason.type).toBe("name_without_legal_form");
    expect(r.matches[0]!.company.state).toBe("Delhi");
    expect(noticeFor(r)?.title).not.toContain("Showing results for");
  });

  it.each([
    ["Foods in Tamil Nadu", "Foods Tamil Nadu"],
    ["Foods in TN", "Foods TN"],
    ["Foods in Karnataka", "Foods Karnataka"],
    ["in Delhi", "Delhi"],
  ])("%s gives the same answer as %s", (withIn, without) => {
    const plain = search(without);
    expect(search(withIn).matches).toEqual(plain.matches);
    expect(search(withIn).stateInText).toEqual(plain.stateInText);
  });

  it("still means the start of India anywhere else", () => {
    const { matches } = search("Chandika Textiles in");
    expect(matches.map((m) => m.company.name)).toEqual(Array(2).fill("Chandika Textiles India Private Limited"));
    expect(search("in Zomato Delhi").matches).toEqual([]);
  });
});

describe('"companies" is an extra word, like "company"', () => {
  it("textile companies in Kerala: the 5 Textiles companies there come first", () => {
    const r = search("textile companies in Kerala");
    expect(r.matches.slice(0, 5).map((m) => [m.company.state, m.reason.field])).toEqual(
      Array(5).fill(["Kerala", "name"]),
    );
    expect(r.matches.slice(0, 5).every((m) => m.company.name.includes("Textiles"))).toBe(true);
    expect(r.stateInText).toEqual({ state: "Kerala", inState: 6, filterState: null });
    expect(r.ignoredWords).toEqual(["companies"]);
  });

  it("companies in Delhi lists the 70 there", () => {
    expect(search("companies in Delhi").matches).toHaveLength(70);
  });

  it.each(["companies", "Zomato companies"])("%s finds nothing", (q) => {
    expect(search(q).matches).toEqual([]);
  });
});
