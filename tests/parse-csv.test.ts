import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";

const HEADER = "company_number,name,old_name,state,incorporated,status,paid_up_capital_inr";
const GOOD = "U24354DL2019PTC133291,Vasundhra Chemicals Private Limited,,Delhi,2019-01-15,Active,41000000";
const parse = (...rows: string[]) => parseCompaniesCsv([HEADER, ...rows].join("\n"));

describe("CSV validation", () => {
  it("accepts all 600 rows of the real file", () => {
    expect(parseCompaniesCsv(readFileSync("companies.csv", "utf8"))).toHaveLength(600);
  });

  it("turns a row into a company, with a blank old name as null", () => {
    expect(parse(GOOD)).toEqual([{
      companyNumber: "U24354DL2019PTC133291",
      name: "Vasundhra Chemicals Private Limited",
      oldName: null,
      state: "Delhi",
      incorporated: "2019-01-15",
      status: "Active",
      paidUpCapitalInr: 41000000,
    }]);
  });

  it.each([
    ["malformed number", GOOD.replace("U24354", "X24354"), /company_number/],
    ["blank name", GOOD.replace("Vasundhra Chemicals Private Limited", ""), /name/],
    ["unknown state", GOOD.replace("Delhi", "Dehli"), /state/],
    ["state that disagrees with the number", GOOD.replace("Delhi", "Kerala"), /state/],
    ["impossible date", GOOD.replace("2019-01-15", "2019-02-30"), /incorporated/],
    ["year that disagrees with the number", GOOD.replace("2019-01-15", "2018-01-15"), /incorporated/],
    ["unknown status", GOOD.replace("Active", "Closed"), /status/],
    ["negative capital", GOOD.replace("41000000", "-1"), /paid_up_capital_inr/],
    ["blank capital", GOOD.replace("41000000", ""), /paid_up_capital_inr/],
    ["legal form that disagrees with the number", GOOD.replace("Private Limited", "Limited"), /name/],
    ["stray spaces", GOOD.replace("Active", "Active "), /status/],
  ])("rejects %s and gives the line", (_, row, message) => {
    expect(() => parse(row)).toThrow(message);
    expect(() => parse(row)).toThrow(/line 2/);
  });

  it("rejects duplicate numbers, missing columns, wrong headers and an empty file", () => {
    expect(() => parse(GOOD, GOOD)).toThrow(/line 3.*duplicate/);
    expect(() => parse("U24354DL2019PTC133291,Only Name")).toThrow();
    expect(() => parseCompaniesCsv("a,b\n1,2")).toThrow(/header/);
    expect(() => parseCompaniesCsv(HEADER)).toThrow(/no companies/);
  });

  it("reports every bad row at once", () => {
    const bad = GOOD.replace("Active", "Closed");
    expect(() => parse(bad, bad.replace("133291", "133292"))).toThrow(/line 2[\s\S]*line 3/);
  });
});
