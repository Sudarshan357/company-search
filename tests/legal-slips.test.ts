import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { createSearch } from "../src/lib/search";

const search = createSearch(parseCompaniesCsv(readFileSync("companies.csv", "utf8")));
const ids = (q: string) => search(q).matches.map((m) => m.company.companyNumber);

describe("more ways to mistype what surrounds a name", () => {
  it.each(["prv ltd", "pvt lts", "pvtl td", "Prv. Lts."])("%s means Private Limited", (ending) => {
    expect(ids(`Manthan Logistics ${ending}`)).toHaveLength(7);
    expect(ids(`Manthan Logistics ${ending}`)).toEqual(ids("Manthan Logistics Pvt Ltd"));
    expect(search(`Manthan Logistics ${ending}`).exactNameCount).toBe(5);
  });

  it("leaves out Messers, as it does Messrs", () => {
    expect(ids("Messers Udayan Packaging")).toHaveLength(4);
    expect(ids("Messers Udayan Packaging")).toEqual(ids("Messrs Udayan Packaging"));
  });
});
