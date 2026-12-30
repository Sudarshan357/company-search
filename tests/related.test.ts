import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { differences } from "../src/lib/differences";
import { createRelated } from "../src/lib/search/related";

const companies = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
const related = createRelated(companies);
const byNumber = (n: string) => companies.find((c) => c.companyNumber === n)!;

describe("same or similar names", () => {
  it("lists all other companies with the same name", () => {
    const { similar } = related(byNumber("U24354DL2019PTC133291"));
    expect(similar.map((s) => [s.company.state, s.relation])).toEqual([
      ["Karnataka", "same_name"],
      ["Kerala", "same_name"],
      ["Tamil Nadu", "same_name"],
      ["Telangana", "same_name"],
    ]);
  });

  it("puts the same name first, then other legal forms and India variants", () => {
    const { similar } = related(byNumber("U20269DL1985PTC126715")); // Yashodeep Agro Private Limited
    expect(similar.map((s) => s.relation)).toEqual([
      "same_name", "same_name", "same_name", "similar_name", "similar_name", "similar_name",
    ]);
    expect(similar[3]!.company.name).toBe("Yashodeep Agro Limited");
  });

  it("includes a company that used to have this name", () => {
    const { similar } = related(byNumber("U42279DL2015PLC104384")); // Udayan Healthcare Limited
    expect(similar.at(-1)).toMatchObject({
      company: { name: "Vasundhra Packaging Limited" },
      relation: "former_name",
    });
  });

  it("never lists a company against itself, or twice", () => {
    for (const c of companies) {
      const numbers = related(c).similar.map((s) => s.company.companyNumber);
      expect(numbers).not.toContain(c.companyNumber);
      expect(new Set(numbers).size).toBe(numbers.length);
    }
  });
});

describe("old names that now belong to someone else", () => {
  it("finds the company using the name today", () => {
    const { oldNameNowUsedBy } = related(byNumber("U26088TG2021PTC126852")); // formerly Everline Steels
    expect(oldNameNowUsedBy.map((c) => [c.name, c.state])).toEqual([
      ["Everline Steels Private Limited", "Maharashtra"],
    ]);
  });

  it("treats Pvt Ltd as Private Limited, and lists every holder", () => {
    const { oldNameNowUsedBy } = related(byNumber("U52469TN2007PTC116303"));
    expect(oldNameNowUsedBy.map((c) => c.name)).toEqual(["Udayan Chemicals Private Limited"]);
    expect(related(byNumber("U99924WB1995PTC116988")).oldNameNowUsedBy).toHaveLength(3);
  });

  it("applies to exactly 53 companies in the file", () => {
    expect(companies.filter((c) => related(c).oldNameNowUsedBy.length > 0)).toHaveLength(53);
  });
});

describe("what differs", () => {
  it("names only the facts that differ", () => {
    const a = byNumber("U80156RJ2000PTC102055"); // Rajasthan, 2000, Active
    const b = byNumber("U88446RJ1997PTC180419"); // Rajasthan, 1997, Active
    expect([...differences(a, b)].sort()).toEqual(["capital", "year"]);
    expect(differences(a, a).size).toBe(0);
  });
});
