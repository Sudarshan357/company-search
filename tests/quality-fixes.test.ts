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
