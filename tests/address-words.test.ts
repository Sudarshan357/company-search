import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { createSearch } from "../src/lib/search";

const search = createSearch(parseCompaniesCsv(readFileSync("companies.csv", "utf8")));
const found = (q: string) =>
  search(q).matches.map(({ company: c }) => `${c.name}, ${c.state} ${c.incorporated.slice(0, 4)}`);

describe("New Delhi is read as Delhi", () => {
  it.each([
    ["vasundhra chemicals new delhi", "vasundhra chemicals delhi"],
    ["new delhi vasundhra chemicals", "delhi vasundhra chemicals"],
    ["Vasundhra Chemicals, New Delhi, India", "vasundhra chemicals delhi"],
    ["vasundhra chemicals newdelhi", "vasundhra chemicals delhi"],
    ["foods in new delhi", "foods in delhi"],
    ["new delhi", "delhi"],
  ])("%s gives the same companies as %s", (typed, same) => {
    expect(found(typed)[0]).toContain(", Delhi ");
    expect(found(typed)).toEqual(found(same));
    expect(search(typed).stateInText).toEqual(search(same).stateInText);
  });

  it("beside a company number it agrees with Delhi, and disagrees with another state", () => {
    expect(search("U24354DL2019PTC133291 New Delhi")).toMatchObject({ numberCheck: null, stateCheck: null });
    expect(search("U16488TG1997PTC100685 New Delhi").stateCheck).toEqual({ typed: "Delhi", actual: "Telangana" });
  });

  it("does not read the word new alone as Delhi", () => {
    for (const q of ["new", "vasundhra new", "New Manthan Logistics"]) expect(found(q)).toEqual([]);
  });
});

describe("India after a state is the country, not part of the name", () => {
  it("shows the company in that state first", () => {
    expect(found("Rangoliya Healthcare, Tamil Nadu, India")[0]).toBe(
      "Rangoliya Healthcare Private Limited, Tamil Nadu 1987",
    );
    const udayan = found("Udayan Packaging, Gujarat, India");
    expect(udayan).toHaveLength(4);
    expect(udayan[0]).toContain(", Gujarat ");
  });

  it.each([
    ["Udayan Packaging, Gujarat, India", "Udayan Packaging, Gujarat"],
    ["Chandika Textiles UP India", "Chandika Textiles UP"],
    ["Yashodeep Agro, Delhi, India 2015", "Yashodeep Agro, Delhi 2015"],
  ])("%s gives the same companies as %s", (typed, same) => expect(found(typed)).toEqual(found(same)));

  it("is still part of the name anywhere else", () => {
    expect(found("Rangoliya Healthcare India")).toEqual(["Rangoliya Healthcare India Private Limited, Telangana 2009"]);
    expect(found("Rangoliya Healthcare India, Tamil Nadu")).toEqual(found("Rangoliya Healthcare India"));
  });
});
