import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { stateNote } from "../src/lib/notice";
import { createSearch, type Filters } from "../src/lib/search";

const search = createSearch(parseCompaniesCsv(readFileSync("companies.csv", "utf8")));
const note = (query: string, filters?: Filters) => {
  const r = search(query, filters);
  return stateNote({ ...r, query, total: r.matches.length, closestTotal: r.closest.length });
};
const first = (query: string, count: number) =>
  search(query)
    .matches.slice(0, count)
    .map((m) => [m.company.name, m.company.state]);

describe("a state typed before the name", () => {
  it("Delhi Foods: the only current Foods company in Delhi comes first", () => {
    const { matches, stateInText } = search("Delhi Foods");
    expect(first("Delhi Foods", 1)).toEqual([["Aarohan Foods Private Limited", "Delhi"]]);
    expect(matches.filter((m) => m.company.state === "Delhi")).toHaveLength(1);
    expect(stateInText).toEqual({ state: "Delhi", inState: 1, filterState: null });
  });

  it("Kerala Textiles: 5 current names in Kerala, then the old name, then other states", () => {
    const { matches } = search("Kerala Textiles");
    expect(first("Kerala Textiles", 5)).toEqual([
      ["Girnar Textiles Private Limited", "Kerala"],
      ["Jaldhara Textiles Private Limited", "Kerala"],
      ["Rangoliya Textiles Private Limited", "Kerala"],
      ["Everline Textiles India Private Limited", "Kerala"],
      ["Manthan Textiles India Private Limited", "Kerala"],
    ]);
    expect(matches[5]).toMatchObject({
      company: { oldName: "Quillon Textiles Private Limited", state: "Kerala" },
      reason: { field: "oldName" },
    });
    expect(matches.slice(6).map((m) => m.company.state)).not.toContain("Kerala");
  });

  it.each([
    ["Delhi Foods", "Foods Delhi"],
    ["Kerala Textiles", "Textiles Kerala"],
    ["Tamil Nadu Foods", "Foods Tamil Nadu"],
    ["TN Foods", "Foods TN"],
    ["Dehli Foods", "Foods Dehli"],
    ["Telangana Manthan Logistics Pvt Ltd", "Manthan Logistics Pvt Ltd Telangana"],
    ["Telangana mantan logistix", "mantan logistix Telangana"],
    ["find Delhi Foods", "find Foods Delhi"],
    ["Delhi Zomato", "Zomato Delhi"],
  ])("%s gives the same answer as %s", (start, end) => {
    const { searchedText: _, ...atStart } = search(start);
    const { searchedText: __, ...atEnd } = search(end);
    expect({ ...atStart, unknownWords: [] }).toEqual({ ...atEnd, unknownWords: [] });
  });

  it.each(["Zomato Delhi", "Delhi Zomato"])("%s finds nothing", (q) => {
    expect(search(q)).toMatchObject({ status: "no_match", matches: [], closest: [] });
  });

  it("Delhi alone lists the 70 companies in Delhi", () => {
    const { matches } = search("Delhi");
    expect(matches).toHaveLength(70);
    expect(matches.every((m) => m.company.state === "Delhi")).toBe(true);
  });

  it("is part of the name when the full text matches a company", () => {
    const csv = readFileSync("companies.csv", "utf8").replace("Aarohan Steels Private Limited", "Delhi Foods Private Limited");
    const { matches, stateInText } = createSearch(parseCompaniesCsv(csv))("Delhi Foods");
    expect(matches.map((m) => m.company.name)).toEqual(["Delhi Foods Private Limited"]);
    expect(stateInText).toBeNull();
  });
});

describe("telling the user the state was used", () => {
  it.each([
    ["Delhi Foods", "You typed Delhi, so companies there come first. Other states are listed below them."],
    ["Delhi Manthan Logistics", "You typed Delhi, but none of these is there."],
    ["Delhi", "You typed Delhi, so only companies there are listed."],
    ["Foods", null],
  ])("%s", (q, text) => {
    expect(note(q)).toBe(text);
  });

  it("leaves a disagreement with the filter to its own message", () => {
    expect(note("Delhi Foods", { state: "Kerala" })).toBeNull();
    expect(search("Delhi Foods", { state: "Kerala" }).stateInText?.filterState).toBe("Kerala");
  });
});
