import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { createSearch } from "../src/lib/search";

const search = createSearch(parseCompaniesCsv(readFileSync("companies.csv", "utf8")));
const found = (q: string) =>
  search(q).matches.map(({ company: c }) => `${c.name}, ${c.state} ${c.incorporated.slice(0, 4)}`);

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
